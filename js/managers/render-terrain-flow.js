import * as CONST from '../constants.js';
import { renderLegacyWorldTerrain } from '../rendering/legacy-world-terrain-renderer.js';
import { aiLabel, drawLordBanner, drawPlayerBanner, kindToFaction } from '../rendering/legacy-world-overlays.js';
import { worldToScreen } from '../rendering/dimetric/projection.js';
import { sortByScreenBottomY } from '../rendering/dimetric/depth-sort.js';
import { buildDimetricCameraConfig } from '../rendering/dimetric/view-config.js';
import { computeDimetricVisibleTileBounds } from '../rendering/dimetric/terrain-chunk-cache.js';
import { renderDimetricTerrainScene } from '../rendering/dimetric/terrain-scene-renderer.js';
import { buildDimetricBuildingMetrics, drawDimetricBuildingPrimitive } from '../rendering/dimetric/structure-primitives.js';
import { getBuildingDef } from '../data/building-defs.js';
import { resolveWallVariant } from '../rendering/dimetric/wall-auto-tile.js';
import { createRiverBands, createRoadBands, drawCrossingMarker, drawPolylineBands, pathIntersectsTileBounds, projectTilePath } from '../rendering/dimetric/path-layer.js';
import { getDimetricWaterShimmerStrength, getDimetricWaterShimmerStride } from '../rendering/dimetric/atmosphere-layer.js';
import { drawDimetricUnitSprite, estimateDimetricUnitBodyBounds, getDimetricUnitAnimState, getDimetricUnitDetailLevel, getDimetricUnitFrameIndex, resolveDimetricUnitDirection } from '../rendering/dimetric/unit-sprite.js';
import { resolveDimetricNatureVariant, sampleDimetricGroundDecal } from '../rendering/dimetric/nature-layer.js';
import { getDimetricAmbientParticleBudget, getDimetricWeatherParticleBudget, sampleDimetricSmokePuff, sampleDimetricWeatherParticle } from '../rendering/dimetric/ambient-particles.js';
import { renderDimetricAmbientParticles as drawAmbientParticles, renderDimetricWaterShimmer as drawWaterShimmer } from '../rendering/dimetric/effects-renderer.js';
import { getMainGroundSpriteVariants } from '../rendering/main-ground-texture.js';
import { renderDimetricWorldOverlays as drawDimetricWorldOverlays } from '../rendering/dimetric/world-overlays.js';
import { _dk, _lt, _ellipse, _snap, _terrainNoise, _drawScreenDiamond, _worldToTileCoord, _rectsOverlap, _nowMs, _getDimetricLodLevel, _applyDimetricLodBias } from '../rendering/world-render-primitives.js';
import { mbGroundTile, terrainIdToBiome, _factionData, _drawFactionSymbol, _drawCavalrySilhouette, _mbLabel, mbForestTile, mbMountainTile } from '../rendering/legacy-world-glyphs.js';
import { _drawDimetricForestGlyph, _drawDimetricGroundDecalGlyph, _drawDimetricMountainGlyph, _drawDimetricPropBillboard } from '../rendering/dimetric-world-glyphs.js';

export function renderDimetricWorldOverlays(ctx, camera) {
    drawDimetricWorldOverlays(ctx, camera, {
      buildDimetricCameraConfig,
      canvas: this.game?.canvas,
      dimetric: CONST.DIMETRIC,
      game: this.game,
      getBuildingDef,
      map: this.state?.map,
      tileSize: CONST.WORLD?.TILE_SIZE,
      world: CONST.WORLD,
      worldToScreen,
      worldToTileCoord: _worldToTileCoord,
    });
  }

export function renderDimetricWaterShimmer(ctx, camera, config, {
    minX,
    minY,
    maxX,
    maxY,
    width,
    height,
    resolveBiomeAt,
    fog,
    qualityProfile,
    timeMs,
  } = {}) {
    return drawWaterShimmer(ctx, camera, config, {
      biome: CONST.BIOME,
      dimetric: CONST.DIMETRIC,
      fog,
      getDimetricWaterShimmerStrength,
      getDimetricWaterShimmerStride,
      height,
      maxX,
      maxY,
      minX,
      minY,
      qualityProfile,
      resolveBiomeAt,
      timeMs,
      width,
      worldToScreen,
    });
  }

export function renderDimetricAmbientParticles(ctx, camera, {
    settlementQueue,
    buildingQueue,
    screenTileW,
    screenTileH,
    lodLevel,
    qualityProfile,
    timeMs,
    weatherState,
    viewConfig,
    minX,
    minY,
    maxX,
    maxY,
    fog,
    mapWidth,
  } = {}) {
    if (CONST.DIMETRIC?.ENABLE_WEATHER_EFFECTS !== true) return 0;
    return drawAmbientParticles(ctx, camera, {
      buildingQueue,
      dimetric: CONST.DIMETRIC,
      ellipse: _ellipse,
      fog,
      getDimetricAmbientParticleBudget,
      getDimetricWeatherParticleBudget,
      lodLevel,
      mapWidth,
      maxX,
      maxY,
      minX,
      minY,
      qualityProfile,
      sampleDimetricSmokePuff,
      sampleDimetricWeatherParticle,
      screenTileH,
      screenTileW,
      settlementQueue,
      timeMs,
      viewConfig,
      weatherState,
      worldToScreen,
    });
  }

export function renderDimetricWorldTerrain(ctx, camera, {
    map,
    width,
    height,
    tileSize,
    fog,
  } = {}) {
    const g = this.game;
    if (!ctx || !camera || !map || !g?.canvas) return;

    const view = buildDimetricCameraConfig({
      camera,
      map,
      canvas: g.canvas,
      tileSize,
      tileW: CONST.DIMETRIC?.TILE_W,
      tileH: CONST.DIMETRIC?.TILE_H,
      elevationPx: CONST.DIMETRIC?.ELEVATION_PX,
    });
    if (!view?.config) return;

    const visible = computeDimetricVisibleTileBounds({
      camera,
      canvas: g.canvas,
      config: view.config,
      mapWidth: width,
      mapHeight: height,
      paddingTiles: 3,
    }) || {
      minX: 0,
      minY: 0,
      maxX: width - 1,
      maxY: height - 1,
    };
    const minX = visible.minX;
    const minY = visible.minY;
    const maxX = visible.maxX;
    const maxY = visible.maxY;
    const qualityProfile = this.dimetricQualityProfile || this.dimetricPerformance.getQualityProfile();
    const lodLevel = _applyDimetricLodBias(_getDimetricLodLevel(camera.zoom), qualityProfile?.lodBias);
    this.dimetricLodLevel = lodLevel;
    const baseChunkSize = Math.max(4, Math.floor(Number(CONST.DIMETRIC?.TERRAIN_CHUNK_SIZE) || 16));
    const terrainChunkSize = baseChunkSize;
    const terrainMaxCacheBytes = Math.max(1, Math.floor(Number(CONST.DIMETRIC?.TERRAIN_MAX_CACHE_BYTES) || (96 * 1024 * 1024)));
    const terrainChunkBuildLimit = this.dimetricPerformance?.getFrameChunkBuildLimit?.() || 4;
    const featureDensityScale = Math.max(0.2, Math.min(1.0, Number(qualityProfile?.featureDensityScale) || 1.0));
    const minimalMountainThreshold = Math.min(0.88, 0.60 + (1 - featureDensityScale) * 0.20);
    const decalsEnabled = CONST.DIMETRIC?.NATURE_DECALS_ENABLED !== false
      && CONST.WORLD?.WORLD_MAP_FORCE_SINGLE_GRASS_BIOME !== true;
    const maxDecals = Math.max(48, Math.floor(Number(CONST.DIMETRIC?.NATURE_DECAL_MAX) || 220));
    const stateTimeSec = Number(this.state?.timeSec);
    const timeMs = Number.isFinite(stateTimeSec) ? stateTimeSec * 1000 : _nowMs();

    const mapData = map?.mapData || map?.__mapData || this.state?.mapData || null;
    const biomes = map.biomes instanceof Uint8Array ? map.biomes : null;
    const terrain = mapData?.terrain instanceof Uint8Array ? mapData.terrain : null;
    const politicalOwnerMap = map?.politicalOwnerMap instanceof Uint8Array
      ? map.politicalOwnerMap
      : mapData?.politicalOwnerMap instanceof Uint8Array
        ? mapData.politicalOwnerMap
        : null;
    const politicalOwnerIds = Array.isArray(map?.politicalOwnerIds)
      ? map.politicalOwnerIds
      : Array.isArray(mapData?.politicalOwnerIds)
        ? mapData.politicalOwnerIds
        : [];
    const resolveBiomeAt = (x, y) => {
      if (x < 0 || y < 0 || x >= width || y >= height) return CONST.BIOME.SEA;
      const i = y * width + x;
      if (biomes) return biomes[i];
      if (terrain) return terrainIdToBiome(terrain[i]);
      return CONST.BIOME.PLAINS;
    };
    const resolvePoliticalOwnerAt = (x, y) => {
      if (!politicalOwnerMap || x < 0 || y < 0 || x >= width || y >= height) return null;
      return politicalOwnerIds[politicalOwnerMap[y * width + x]] || null;
    };

    const scene = renderDimetricTerrainScene(ctx, camera, {
      aiLabel,
      buildDimetricBuildingMetrics,
      camera,
      constants: CONST,
      createRiverBands,
      createRoadBands,
      decalsEnabled,
      dimetricActorVisualState: this.dimetricActorVisualState,
      drawCrossingMarker,
      drawDimetricBuildingPrimitive,
      drawDimetricForestGlyph: _drawDimetricForestGlyph,
      drawDimetricGroundDecalGlyph: _drawDimetricGroundDecalGlyph,
      drawDimetricMountainGlyph: _drawDimetricMountainGlyph,
      drawDimetricPropBillboard: _drawDimetricPropBillboard,
      drawDimetricUnitSprite,
      drawPolylineBands,
      drawScreenDiamond: _drawScreenDiamond,
      ellipse: _ellipse,
      estimateDimetricUnitBodyBounds,
      factionData: _factionData,
      featureDensityScale,
      fog,
      game: g,
      getBuildingDef,
      getCachedWorldFeatureSets: this.getCachedWorldFeatureSets.bind(this),
      getDimetricUnitAnimState,
      getDimetricUnitDetailLevel,
      getDimetricUnitFrameIndex,
      height,
      kindToFaction,
      lodLevel,
      map,
      maxDecals,
      maximalMountainThreshold: minimalMountainThreshold,
      maxX,
      maxY,
      minX,
      minY,
      groundSpriteVariants: getMainGroundSpriteVariants(),
      minimalMountainThreshold,
      mbLordBanner: (canvasCtx, x, y, tile, factionId, label, zoom) => drawLordBanner(canvasCtx, x, y, tile, factionId, label, zoom, {
        darken: _dk,
        drawCavalrySilhouette: _drawCavalrySilhouette,
        drawFactionSymbol: _drawFactionSymbol,
        ellipse: _ellipse,
        factionData: _factionData,
        label: _mbLabel,
        lighten: _lt,
      }),
      mbPlayerBanner: (canvasCtx, x, y, tile, zoom, playerFaction) => drawPlayerBanner(canvasCtx, x, y, tile, zoom, playerFaction, {
        darken: _dk,
        drawCavalrySilhouette: _drawCavalrySilhouette,
        drawFactionSymbol: _drawFactionSymbol,
        ellipse: _ellipse,
        factionData: _factionData,
        label: _mbLabel,
        lighten: _lt,
      }),
      pathIntersectsTileBounds,
      projectTilePath,
      propStyleProfile: this.dimetricPropStyleProfile,
      qualityProfile,
      rectsOverlap: _rectsOverlap,
      renderDimetricAmbientParticles: this.renderDimetricAmbientParticles.bind(this),
      renderDimetricWaterShimmer: this.renderDimetricWaterShimmer.bind(this),
      resolveBiomeAt,
      resolvePoliticalOwnerAt,
      resolveDimetricNatureVariant,
      resolveDimetricUnitDirection,
      resolveWallVariant,
      sampleDimetricGroundDecal,
      screenTileH: view.config.tileH * camera.zoom,
      screenTileW: view.config.tileW * camera.zoom,
      snap: _snap,
      sortByScreenBottomY,
      state: this.state,
      baseBiomeLayer: this.dimetricBiomeBaseLayer,
      terrainCache: this.dimetricTerrainCache,
      terrainChunkBuildLimit,
      terrainMaxCacheBytes,
      terrainChunkSize,
      terrainNoise: _terrainNoise,
      tileSize,
      timeMs,
      overviewStride: 1,
      view,
      visible,
      width,
      worldToScreen,
      worldToTileCoord: _worldToTileCoord,
    });
    this.dimetricAmbientLastCount = scene?.ambientCount || 0;
    this.dimetricActorVisualState = scene?.dimetricActorVisualState || this.dimetricActorVisualState;
    this.dimetricOverviewLastStride = 0;
    this.dimetricOverviewForestLastCount = 0;
    this.dimetricVisibleForestCount = Math.max(0, Math.floor(Number(scene?.visibleForestCount) || 0));
    this.dimetricVisibleMountainCount = Math.max(0, Math.floor(Number(scene?.visibleMountainCount) || 0));
    this.dimetricChunkBuildsThisFrame = Math.max(0, Math.floor(Number(scene?.chunkBuildsThisFrame) || 0));
}

export function renderWorldTerrain(ctx, camera) {
    const g = this.game;
    const map = this.state?.map;
    const mapData = map?.mapData || map?.__mapData || this.state?.mapData || null;
    const hasTerrain = mapData?.terrain instanceof Uint8Array && mapData.terrain.length > 0;
    const hasBiomes = map?.biomes instanceof Uint8Array && map.biomes.length > 0;
    if (!map || (!hasTerrain && !hasBiomes)) return;

    const tileSize = CONST.WORLD.TILE_SIZE;
    const width = Number.isFinite(map.width) ? map.width : (Number.isFinite(mapData?.width) ? mapData.width : CONST.WORLD.MAP_WIDTH);
    const height = Number.isFinite(map.height) ? map.height : (Number.isFinite(mapData?.height) ? mapData.height : CONST.WORLD.MAP_HEIGHT);
    const fog = mapData?._assetFogRevealed === true
      ? null
      : (mapData?.fog instanceof Uint8Array ? mapData.fog : (map.fog instanceof Uint8Array ? map.fog : null));
    if (this.useDimetric) {
      this.renderDimetricWorldTerrain(ctx, camera, {
        map,
        width,
        height,
        tileSize,
        fog,
      });
      return;
    }
    renderLegacyWorldTerrain(ctx, camera, {
      constants: CONST,
      fog,
      game: g,
      getCachedWorldFeatureSets: this.getCachedWorldFeatureSets.bind(this),
      height,
      map,
      mbForestTile,
      mbGroundTile,
      mbMountainTile,
      state: this.state,
      terrainNoise: _terrainNoise,
      tileSize,
      width,
    });
}
