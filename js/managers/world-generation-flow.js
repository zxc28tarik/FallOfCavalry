import * as CONST from '../constants.js';
import WorldGenerator from '../world/world-generator.js';
import FogOfWar from '../world/fog-of-war.js';
import { MapData, TERRAIN } from '../world/map-data.js';
import { LegacyMapView } from '../world/legacy-map-view.js';
import WorldMapAssetLoader from '../world/world-map-asset-loader.js';
import { assignInitialSettlementOwners } from '../systems/factions.js';

// No asset-backed world remains; procedural map generation is the default.
const worldMapManifest = Object.freeze({ files: {}, tileCount: 0 });

const WORLD_GEN_REVISION = '2026-05-03-typed-mapdata-v1-deterministic-settlements';
const WORLD_ASSET_REVISION = 'historical-asset-world-removed';

export function resolveMapSource() {
    if (typeof window !== 'undefined' && window.location?.href) {
      const requested = new URL(window.location.href).searchParams.get('world');
      if (requested === 'procedural' || requested === 'asset') return requested;
    }
    return CONST.WORLD?.MAP_SOURCE || 'asset';
}

export function createAssetLoader() {
    const progressByAsset = new Map();
    const totals = {
      owner: Number(worldMapManifest.files?.owner?.bytes) || Number(worldMapManifest.tileCount) || 0,
      terrain: Number(worldMapManifest.files?.terrain?.bytes) || Number(worldMapManifest.tileCount) || 0,
    };
    return new WorldMapAssetLoader({
      onProgress: ({ assetName, loaded, total }) => {
        progressByAsset.set(assetName, {
          loaded: Number(loaded) || 0,
          total: Number(total) || 0,
        });
        let loadedTotal = 0;
        let expectedTotal = 0;
        for (const [name, entry] of progressByAsset.entries()) {
          loadedTotal += entry.loaded;
          expectedTotal += entry.total || totals[name?.replace('.bin', '')] || 0;
        }
        expectedTotal = Math.max(expectedTotal, totals.owner + totals.terrain);
        const percent = expectedTotal > 0 ? (loadedTotal / expectedTotal) * 80 : 0;
        this.game?.gameFlowManager?.setMapLoadingProgress?.(Math.min(80, percent), `${assetName} yukleniyor`);
      },
      onLog: (message, detail) => {
        if (detail !== undefined) console.info(message, detail);
        else console.info(message);
      },
    });
}

export function buildLegacyMapView(mapData, seed) {
    return new LegacyMapView(mapData, {
      settlements: mapData.settlements,
      factionZones: mapData.factionZones,
      rivers: mapData.rivers,
      roads: mapData.roads,
      forests: mapData.forests,
      mountains: mapData.mountains,
      crossings: mapData.crossings,
      biomes: mapData.biomes,
      pois: mapData.pois,
      politicalOwnerIds: mapData.politicalOwnerIds,
      politicalOwnerMap: mapData.politicalOwnerMap,
      assetMetadata: mapData.assetMetadata,
      seed,
    });
}

export function finalizeGeneratedMap(mapData, mapView, normalizedSeed, revision) {
    this.world.state.map = mapView;
    // Runtime convenience only; SaveManager must not serialize mapData wholesale.
    this.world.state.mapData = mapData;

    if (!Array.isArray(this.world.state.map.factionZones) || this.world.state.map.factionZones.length === 0) {
      this.world.state.map.factionZones = this.buildFactionZonesFromSettlements(this.world.state.map);
    }

    this.game?.ensureFactionState?.();
    assignInitialSettlementOwners(this.world.state, { playerFactionId: CONST.FACTION.ID.PLAYER });

    if (!(this.world.state.map.biomes instanceof Uint8Array) || this.world.state.map.biomes.length !== this.world.state.map.width * this.world.state.map.height) {
      const fallbackBiomes = new Uint8Array(this.world.state.map.width * this.world.state.map.height);
      for (let idx = 0; idx < mapData.count; idx++) {
        const terrainId = mapData.terrain[idx];
        if (terrainId === TERRAIN.WATER) fallbackBiomes[idx] = CONST.BIOME.SEA;
        else if (terrainId === TERRAIN.SHORE) fallbackBiomes[idx] = CONST.BIOME.SHORE;
        else if (terrainId === TERRAIN.MOUNTAIN) fallbackBiomes[idx] = CONST.BIOME.MOUNTAIN;
        else if (terrainId === TERRAIN.SNOW) fallbackBiomes[idx] = CONST.BIOME.SNOW;
        else if (terrainId === TERRAIN.FOREST) fallbackBiomes[idx] = CONST.BIOME.FOREST;
        else fallbackBiomes[idx] = CONST.BIOME.PLAINS;
      }
      this.world.state.map.biomes = fallbackBiomes;
      mapData.biomes = fallbackBiomes;
    }

    this.world._crossingSet = new Set((this.world.state.map.crossings || []).map((p) => `${p.x},${p.y}`));
    this.world.ensureBuildingSystem?.({
      map: this.world.state.map,
      reset: true,
    });
    this.rebuildMovementMasks();

    this.world._worldSeedCache = normalizedSeed;
    this.world._worldGenRevision = revision;
    this.world.fogOfWar = new FogOfWar(mapData.width, mapData.height, this.world.state.map.fog);
    if (this.shouldUseFogOfWar(mapData)) {
      this.updateFogFromPlayer();
    } else if (mapData.fog instanceof Uint8Array) {
      mapData.fog.fill(2);
    }
    return this.world.state.map;
}

export function shouldUseFogOfWar(mapData = null) {
    const activeMapData = mapData || this.world.state?.map?.mapData || this.world.state?.map?.__mapData || this.world.state?.mapData;
    return activeMapData?.assetMetadata?.mapSource !== 'ohm-1648';
}

export async function ensureWorldGenerated(seed) {
    if (!this.world.state) return null;

    const normalizedSeed = Number.isFinite(seed) ? seed : parseInt(String(seed || this.world.state.seed || 1337), 10) || 1337;
    const mapSource = this.resolveMapSource();
    const revision = mapSource === 'asset' ? WORLD_ASSET_REVISION : WORLD_GEN_REVISION;
    const existingMap = this.world.state?.map;
    const existingMapData = existingMap?.mapData || existingMap?.__mapData || this.world.state?.mapData;
    const hasExistingMapData = existingMapData instanceof MapData
      && existingMapData.width > 0
      && existingMapData.height > 0
      && existingMapData.count === existingMapData.width * existingMapData.height;
    const hasMatchingRevision = this.world._worldGenRevision === revision;
    const hasMatchingSeed = mapSource === 'asset' || this.world._worldSeedCache === normalizedSeed;
    if (hasExistingMapData && hasMatchingSeed && hasMatchingRevision) {
      this.world.state.mapData = existingMapData;
      if (!Array.isArray(this.world.state.map.factionZones) || this.world.state.map.factionZones.length === 0) {
        this.world.state.map.factionZones = this.buildFactionZonesFromSettlements(this.world.state.map);
      }
      this.game?.ensureFactionState?.();
      assignInitialSettlementOwners(this.world.state, { playerFactionId: CONST.FACTION.ID.PLAYER });
      if (this.world.state.map.fog instanceof Uint8Array) {
        this.world.fogOfWar = new FogOfWar(this.world.state.map.width, this.world.state.map.height, this.world.state.map.fog);
      }
      this.world._crossingSet = new Set((this.world.state.map.crossings || []).map((p) => `${p.x},${p.y}`));
      this.world.ensureBuildingSystem?.({
        map: this.world.state.map,
        reset: true,
      });
      this.rebuildMovementMasks();
      return this.world.state.map;
    }

    const tileSize = CONST.WORLD.TILE_SIZE;

    if (mapSource === 'asset') {
      try {
        this.assetLoader = this.assetLoader || this.createAssetLoader();
        this.game?.gameFlowManager?.setMapLoadingProgress?.(0, 'Harita assetleri yukleniyor');
        const loaded = await this.assetLoader.load();
        this.game?.gameFlowManager?.setMapLoadingProgress?.(90, 'MapData hazirlaniyor');
        const mapData = loaded.mapData;
        mapData.settlements = [];
        mapData.roads = [];
        mapData.rivers = [];
        mapData.crossings = [];
        mapData.seed = null;
        mapData.assetLoadMetrics = loaded.metrics;
        const mapView = this.buildLegacyMapView(mapData, null);
        mapView.assetLoadMetrics = loaded.metrics;
        this.game?.gameFlowManager?.setMapLoadingProgress?.(100, 'Harita hazir');
        return this.finalizeGeneratedMap(mapData, mapView, null, WORLD_ASSET_REVISION);
      } catch (error) {
        if (!CONST.WORLD?.ALLOW_PROCEDURAL_FALLBACK) throw error;
        console.error('[WorldGen] Asset map load failed; falling back to procedural world.', error);
      }
    }

    const generator = new WorldGenerator(normalizedSeed);
    const mapData = generator.generateMapData({
      chunkSize: 64,
      tileSize,
      settlementCoordMode: 'auto',
    });

    const settlements = (mapData.settlements || []).map((settlement, index) => {
      const tx = Number.isFinite(settlement.tx) ? settlement.tx : settlement.x;
      const ty = Number.isFinite(settlement.ty) ? settlement.ty : settlement.y;
      return {
        ...settlement,
        id: settlement.id ?? `settlement-${index + 1}`,
        tx,
        ty,
        x: tx * tileSize + tileSize * 0.5,
        y: ty * tileSize + tileSize * 0.5,
      };
    });
    mapData.settlements = settlements;

    const mapView = this.buildLegacyMapView(mapData, mapData.seed ?? normalizedSeed);
    return this.finalizeGeneratedMap(mapData, mapView, normalizedSeed, WORLD_GEN_REVISION);
}
