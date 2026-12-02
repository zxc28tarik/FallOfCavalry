import * as CONST from '../constants.js';
import FogOfWar from '../world/fog-of-war.js';
import { MapData } from '../world/map-data.js';

export function rebuildMovementMasks() {
    const map = this.world.state?.map;
    if (!map || !Number.isFinite(map.width) || !Number.isFinite(map.height)) {
      this.world._roadMask = null;
      this.world._riverMask = null;
      return;
    }

    const mapSize = Math.max(0, map.width * map.height);
    this.world._roadMask = new Uint8Array(mapSize);
    this.world._riverMask = new Uint8Array(mapSize);

    (map.roads || []).forEach((road) => {
      (road?.path || []).forEach((point) => {
        if (!point) return;
        const ix = point.y * map.width + point.x;
        if (ix >= 0 && ix < this.world._roadMask.length) this.world._roadMask[ix] = 1;
      });
    });

    (map.rivers || []).forEach((river) => {
      (river || []).forEach((point) => {
        if (!point) return;
        const ix = point.y * map.width + point.x;
        if (ix >= 0 && ix < this.world._riverMask.length) this.world._riverMask[ix] = 1;
      });
    });
}

export function updateFogFromPlayer() {
    const map = this.world.state?.map;
    const player = this.game?.playerParty;
    if (!map || !player) return;
    const mapData = map?.mapData || map?.__mapData || this.world.state?.mapData;
    if (!(mapData instanceof MapData) || mapData.count <= 0) return;
    if (!this.shouldUseFogOfWar(mapData)) {
      if (mapData.fog instanceof Uint8Array && mapData._assetFogRevealed !== true) {
        mapData.fog.fill(2);
        mapData._assetFogRevealed = true;
      }
      return;
    }

    if (!(map.fog instanceof Uint8Array) || map.fog.length !== map.width * map.height) {
      mapData.fog = new Uint8Array(map.width * map.height);
    }

    if (!this.world.fogOfWar || this.world.fogOfWar.width !== map.width || this.world.fogOfWar.height !== map.height || this.world.fogOfWar.data !== map.fog) {
      this.world.fogOfWar = new FogOfWar(map.width, map.height, map.fog);
    }

    const tileSize = CONST.WORLD.TILE_SIZE;
    const px = Math.floor(player.x / tileSize);
    const py = Math.floor(player.y / tileSize);
    this.world.fogOfWar.updateVision(px, py, 6);
}

export function getMovementContextAt(x, y) {
    const map = this.world.state?.map;
    if (!map) {
      return { onRoad: false, onRiver: false, onCrossing: false, blocked: false, speedMult: CONST.GAME.OFFROAD_SPEED_MULT, encounterMult: CONST.GAME.ENCOUNTER_CHANCE_OFFROAD, terrainLabel: 'Arazi: normal' };
    }

    const { tx, ty } = this.world.getTilePosition(x, y);
    if (tx < 0 || ty < 0 || tx >= map.width || ty >= map.height) {
      return { onRoad: false, onRiver: false, onCrossing: false, blocked: false, speedMult: CONST.GAME.OFFROAD_SPEED_MULT, encounterMult: CONST.GAME.ENCOUNTER_CHANCE_OFFROAD, terrainLabel: 'Arazi: normal' };
    }

    const idx = ty * map.width + tx;
    const onRoad = Boolean(this.world._roadMask?.[idx]);
    const onRiver = Boolean(this.world._riverMask?.[idx]);
    const onCrossing = this.world._crossingSet?.has?.(`${tx},${ty}`) || false;
    const blocked = onRiver && !onCrossing && Boolean(CONST.GAME.RIVER_BLOCK_NON_CROSSING);

    let speedMult = onRoad ? CONST.GAME.ROAD_SPEED_MULT : CONST.GAME.OFFROAD_SPEED_MULT;
    if (onRiver && !onCrossing && !CONST.GAME.RIVER_BLOCK_NON_CROSSING) {
      speedMult *= CONST.GAME.RIVER_CROSSING_PENALTY_MULT;
    }

    const encounterMult = onRoad ? CONST.GAME.ENCOUNTER_CHANCE_ROAD : CONST.GAME.ENCOUNTER_CHANCE_OFFROAD;

    let terrainLabel = onRoad ? `Yol: +%${Math.round((CONST.GAME.ROAD_SPEED_MULT - 1) * 100)}` : 'Arazi: normal';
    if (onRiver && onCrossing) terrainLabel = 'Geçit: köprü/ford';
    if (onRiver && !onCrossing) terrainLabel = CONST.GAME.RIVER_BLOCK_NON_CROSSING ? 'Nehir: geçiş yok' : 'Nehir: ağır geçiş';

    return { onRoad, onRiver, onCrossing, blocked, speedMult, encounterMult, terrainLabel };
}

export function getBiomeKeyAtTile(tx, ty) {
    const map = this.world.state?.map;
    if (!map || tx < 0 || ty < 0 || tx >= map.width || ty >= map.height) return null;
    const idx = ty * map.width + tx;
    const biome = map.biomes?.[idx];
    switch (biome) {
      case CONST.BIOME.FOREST: return 'FOREST';
      case CONST.BIOME.HILLS: return 'HILLS';
      case CONST.BIOME.MOUNTAIN: return 'MOUNTAIN';
      case CONST.BIOME.SNOW: return 'SNOW';
      case CONST.BIOME.SHORE: return 'SHORE';
      default: return 'PLAINS';
    }
}

export function getNearestSettlementAt(tx, ty) {
    const settlements = this.world.state?.map?.settlements || [];
    let nearest = null;
    let bestDist = Number.POSITIVE_INFINITY;
    for (const settlement of settlements) {
      const sx = Number.isFinite(settlement?.tx) ? settlement.tx : Math.floor(Number(settlement?.x ?? 0) / CONST.WORLD.TILE_SIZE);
      const sy = Number.isFinite(settlement?.ty) ? settlement.ty : Math.floor(Number(settlement?.y ?? 0) / CONST.WORLD.TILE_SIZE);
      const dist = Math.hypot((sx - tx), (sy - ty));
      if (dist < bestDist) {
        bestDist = dist;
        nearest = settlement;
      }
    }
    return nearest;
}

export function getNearestSettlementTierAt(tx, ty) {
    const settlements = this.world.state?.map?.settlements || [];
    let nearest = null;
    let bestDist = Number.POSITIVE_INFINITY;
    for (const settlement of settlements) {
      const sx = Number.isFinite(settlement?.tx) ? settlement.tx : Math.floor(Number(settlement?.x ?? 0) / CONST.WORLD.TILE_SIZE);
      const sy = Number.isFinite(settlement?.ty) ? settlement.ty : Math.floor(Number(settlement?.y ?? 0) / CONST.WORLD.TILE_SIZE);
      const dist = Math.hypot((sx - tx), (sy - ty));
      if (dist < bestDist) {
        bestDist = dist;
        nearest = settlement;
      }
    }
    return nearest ? this.game?.getSettlementTier?.(nearest) ?? 2 : 2;
}

export function findNearestCityId(x, y, radiusTiles = null) {
    const settlements = this.world.state?.map?.settlements || [];
    if (!settlements.length || !Number.isFinite(x) || !Number.isFinite(y)) return null;
    const tile = Number(CONST.WORLD.TILE_SIZE || 60);
    const maxTiles = Number(radiusTiles ?? (this.game?.getEffectiveTuning?.()?.FACTION_WAR?.FRONTLINE_RADIUS ?? CONST.FACTION_WAR.FRONTLINE_RADIUS));
    const maxDist = Math.max(1, maxTiles) * tile;
    let best = null;
    let bestDist = Number.POSITIVE_INFINITY;
    settlements.forEach((city) => {
      const dist = Math.hypot(Number(city?.x ?? 0) - x, Number(city?.y ?? 0) - y);
      if (dist <= maxDist && dist < bestDist) {
        best = city;
        bestDist = dist;
      }
    });
    return best?.id || null;
}

export function buildFactionZonesFromSettlements(map) {
    if (!map || !Array.isArray(map.settlements) || !Number.isFinite(map.width) || !Number.isFinite(map.height)) return [];
    const tileSize = Math.max(1, Number(CONST.WORLD.TILE_SIZE || 1));
    const boundsByOwner = new Map();
    for (const settlement of map.settlements) {
      const owner = settlement?.owner;
      if (!owner || owner === CONST.FACTION.ID.BANDIT || owner === CONST.FACTION.ID.PLAYER) continue;
      const tx = Number.isFinite(settlement?.tx) ? settlement.tx : Math.floor(Number(settlement?.x ?? 0) / tileSize);
      const ty = Number.isFinite(settlement?.ty) ? settlement.ty : Math.floor(Number(settlement?.y ?? 0) / tileSize);
      if (!Number.isFinite(tx) || !Number.isFinite(ty)) continue;

      const old = boundsByOwner.get(owner) || { minX: tx, minY: ty, maxX: tx, maxY: ty };
      old.minX = Math.min(old.minX, tx);
      old.minY = Math.min(old.minY, ty);
      old.maxX = Math.max(old.maxX, tx);
      old.maxY = Math.max(old.maxY, ty);
      boundsByOwner.set(owner, old);
    }

    const zones = [];
    boundsByOwner.forEach((b, owner) => {
      const spanX = Math.max(1, b.maxX - b.minX + 1);
      const spanY = Math.max(1, b.maxY - b.minY + 1);
      const pad = Math.max(6, Math.round(Math.max(spanX, spanY) * 0.16));
      const x0 = Math.max(0, b.minX - pad);
      const y0 = Math.max(0, b.minY - pad);
      const x1 = Math.min(map.width - 1, b.maxX + pad);
      const y1 = Math.min(map.height - 1, b.maxY + pad);
      zones.push({
        owner,
        x: x0,
        y: y0,
        w: Math.max(1, x1 - x0 + 1),
        h: Math.max(1, y1 - y0 + 1),
      });
    });

    return zones;
}
