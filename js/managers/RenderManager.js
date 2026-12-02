/**
 * RenderManager — Phase 7
 * Canvas render methods extracted from main.js (renderStart, renderEncounter,
 * renderCity, renderDebugInfo, renderWorldTerrain, renderMap, renderWorldOverlays).
 * renderBattle() stays as a delegation wrapper in main.js.
 */

import { isCurrentEventsModalOpen, renderCurrentEventsModal } from '../ui/modals.js';
import * as CONST from '../constants.js';
import * as utils from '../utils.js';
import { getWeatherTint } from '../systems/weather.js';
import { renderLegacyWorldTerrain } from '../rendering/legacy-world-terrain-renderer.js';
import { aiLabel, drawLordBanner, drawPlayerBanner, kindToFaction, renderLegacyWorldOverlays } from '../rendering/legacy-world-overlays.js';
import { renderWeatherOverlay } from '../rendering/weather-layer.js';
import SpriteLoader from '../rendering/sprite-loader.js';
import { screenToWorldPrecise, worldToScreen } from '../rendering/dimetric/projection.js';
import { drawDimetricWireframe, runWireframeRoundTripSuite } from '../rendering/dimetric/wireframe.js';
import { sortByScreenBottomY } from '../rendering/dimetric/depth-sort.js';
import { buildDimetricCameraConfig, resolveDimetricPropStyleProfile, resolveDimetricWireframeEnabled, resolveProjectionMode } from '../rendering/dimetric/view-config.js';
import { computeDimetricVisibleTileBounds, DimetricBiomeBaseLayer, DimetricTerrainChunkCache } from '../rendering/dimetric/terrain-chunk-cache.js';
import { AnchorSpatialIndex } from '../rendering/dimetric/anchor-spatial-index.js';
import { renderDimetricTerrainScene } from '../rendering/dimetric/terrain-scene-renderer.js';
import { DimetricPerformanceManager } from '../rendering/dimetric/performance-manager.js';
import { buildDimetricBuildingMetrics, drawDimetricBuildingPrimitive } from '../rendering/dimetric/structure-primitives.js';
import { getBuildingDef } from '../data/building-defs.js';
import { resolveWallVariant } from '../rendering/dimetric/wall-auto-tile.js';
import { createRiverBands, createRoadBands, drawCrossingMarker, drawPolylineBands, pathIntersectsTileBounds, projectTilePath } from '../rendering/dimetric/path-layer.js';
import { getDimetricWaterShimmerStrength, getDimetricWaterShimmerStride, renderDimetricAtmosphereOverlay, resolveDimetricAtmosphere } from '../rendering/dimetric/atmosphere-layer.js';
import { drawDimetricUnitSprite, estimateDimetricUnitBodyBounds, getDimetricUnitAnimState, getDimetricUnitDetailLevel, getDimetricUnitFrameIndex, resolveDimetricUnitDirection } from '../rendering/dimetric/unit-sprite.js';
import { resolveDimetricNatureVariant, sampleDimetricGroundDecal } from '../rendering/dimetric/nature-layer.js';
import { getDimetricAmbientParticleBudget, getDimetricWeatherParticleBudget, sampleDimetricSmokePuff, sampleDimetricWeatherParticle } from '../rendering/dimetric/ambient-particles.js';
import { renderDimetricAmbientParticles, renderDimetricWaterShimmer } from '../rendering/dimetric/effects-renderer.js';
import { getMainGroundSpriteVariants, loadMainGroundTextures } from '../rendering/main-ground-texture.js';
import { loadDimetricTreeBillboards } from '../rendering/dimetric/tree-billboard-assets.js';
import { renderDimetricWorldOverlays } from '../rendering/dimetric/world-overlays.js';
import { _dk, _lt, _ellipse, _snap, _terrainNoise, mbGroundTile, terrainIdToBiome, _factionData, _drawFactionSymbol, _drawCavalrySilhouette, _mbLabel, mbForestTile, mbMountainTile, _drawScreenDiamond, _worldToTileCoord, _rectsOverlap, _nowMs, _getDimetricLodLevel, _applyDimetricLodBias, _drawDimetricForestGlyph, _drawDimetricGroundDecalGlyph, _drawDimetricMountainGlyph, _drawDimetricPropBillboard } from '../rendering/world-render-helpers.js';

export class RenderManager {
  constructor(gameState) {
    this.state = gameState;
    this.game = null;
    this.dimetricTerrainMode = 'tile';
    const projection = resolveProjectionMode(Boolean(CONST.DIMETRIC?.USE_DIMETRIC), {
      allowLegacyUrlOverride: Boolean(this.state?.devMode),
      allowLegacyRuntime: Boolean(this.state?.devMode),
    });
    this.useDimetric = Boolean(projection?.dimetricEnabled);
    this.projectionMode = projection?.mode || (this.useDimetric ? 'dimetric' : 'legacy_topdown');
    this.projectionSource = projection?.source || 'default';
    this.dimetricPropStyleProfile = resolveDimetricPropStyleProfile('classic', {
      allowUrlOverride: Boolean(this.state?.devMode),
    });
    this.dimetricWireframeEnabled = resolveDimetricWireframeEnabled(
      Boolean(CONST.DIMETRIC?.DEBUG_WIREFRAME_ENABLED),
      { allowUrlOverride: Boolean(this.state?.devMode) },
    );
    this.dimetricOverlayState = null;
    this.dimetricRoundTrip = null;
    this.dimetricLastRoundTripAt = 0;
    this.dimetricTerrainCache = new DimetricTerrainChunkCache({
      chunkSize: Number(CONST.DIMETRIC?.TERRAIN_CHUNK_SIZE) || 16,
      maxCacheBytes: Number(CONST.DIMETRIC?.TERRAIN_MAX_CACHE_BYTES) || (96 * 1024 * 1024),
    });
    this.dimetricBiomeBaseLayer = new DimetricBiomeBaseLayer();
    this.dimetricPerformance = new DimetricPerformanceManager({
      startLevel: 0,
      adjustCooldownFrames: 120,
    });
    this.dimetricQualityProfile = this.dimetricPerformance.getQualityProfile();
    this.dimetricAverageFps = this.dimetricPerformance.getAverageFps();
    this.dimetricLastFrameMs = 1000 / 60;
    this.worldFeatureIndexCache = {
      mapRef: null,
      mapWidth: -1,
      forestLen: -1,
      mountainLen: -1,
      forestRef: null,
      mountainRef: null,
      forestSet: new Set(),
      mountainSet: new Set(),
      forestIndex: null,
      mountainIndex: null,
    };
    this.dimetricLodLevel = 'full';
    this.dimetricVisibleForestCount = 0;
    this.dimetricVisibleMountainCount = 0;
    this.dimetricChunkBuildsThisFrame = 0;
    this.dimetricActorVisualState = new Map();
    this.dimetricAmbientLastCount = 0;
    this.dimetricOverviewLastStride = 0;
    this.dimetricOverviewForestLastCount = 0;
    this.dimetricStageTelemetry = [];
    this.loadSpriteAssetsPromise = null;
    void loadDimetricTreeBillboards();
  }

  init(game) {
    this.game = game;
    const manifestOverride = this.state?.devMode && typeof window !== 'undefined'
      ? (new URL(window.location.href).searchParams.get('manifest') || '').trim()
      : '';
    const projection = resolveProjectionMode(Boolean(CONST.DIMETRIC?.USE_DIMETRIC), {
      allowLegacyUrlOverride: Boolean(this.state?.devMode),
      allowLegacyRuntime: Boolean(this.state?.devMode),
    });
    this.useDimetric = Boolean(projection?.dimetricEnabled);
    this.projectionMode = projection?.mode || (this.useDimetric ? 'dimetric' : 'legacy_topdown');
    this.projectionSource = projection?.source || 'default';
    this.dimetricPropStyleProfile = resolveDimetricPropStyleProfile('classic', {
      allowUrlOverride: Boolean(this.state?.devMode),
    });
    this.dimetricWireframeEnabled = resolveDimetricWireframeEnabled(
      Boolean(CONST.DIMETRIC?.DEBUG_WIREFRAME_ENABLED),
      { allowUrlOverride: Boolean(this.state?.devMode) },
    );
    if (!this.useDimetric) {
      utils.warnOnce(
        'render:legacy_topdown_active',
        '[RenderManager] Legacy top-down renderer is active (explicit override or config).',
      );
    }
    const manifestUrl = manifestOverride || null;
    this.game.spriteLoader = this.game.spriteLoader || new SpriteLoader(manifestUrl, {
      devMode: this.state?.devMode,
      manifestData: manifestOverride ? null : {},
      warnOnce: utils.warnOnce,
      devLog: utils.devLog,
    });
  }

  getCachedWorldFeatureSets(map) {
    if (!map) {
      return {
        forestSet: new Set(),
        mountainSet: new Set(),
        forestIndex: null,
        mountainIndex: null,
      };
    }
    const forests = Array.isArray(map.forests) ? map.forests : [];
    const mountains = Array.isArray(map.mountains) ? map.mountains : [];
    const mapWidth = Math.max(1, Math.floor(Number(map.width) || 1));
    const cache = this.worldFeatureIndexCache;
    const needsRebuild = cache.mapRef !== map
      || cache.mapWidth !== mapWidth
      || cache.forestLen !== forests.length
      || cache.mountainLen !== mountains.length
      || cache.forestRef !== forests
      || cache.mountainRef !== mountains;

    if (needsRebuild) {
      cache.mapRef = map;
      cache.mapWidth = mapWidth;
      cache.forestLen = forests.length;
      cache.mountainLen = mountains.length;
      cache.forestRef = forests;
      cache.mountainRef = mountains;
      cache.forestSet = new Set(forests.map((f) => (f.y * mapWidth) + f.x));
      cache.mountainSet = new Set(mountains.map((m) => (m.y * mapWidth) + m.x));
      cache.forestIndex = new AnchorSpatialIndex(forests, 'forest', 64);
      cache.mountainIndex = new AnchorSpatialIndex(mountains, 'mountain', 64);
    }

    return {
      forestSet: cache.forestSet,
      mountainSet: cache.mountainSet,
      forestIndex: cache.forestIndex,
      mountainIndex: cache.mountainIndex,
    };
  }

  // ─── 7A: Simple render screens ──────────────────────────────────────────────

  renderStart() {
    const g = this.game;
    if (!g.ctx || !g.canvas) return;
    g.ctx.fillStyle = '#000';
    g.ctx.fillRect(0, 0, g.canvas.width, g.canvas.height);
    g.ctx.fillStyle = '#fff';
    g.ctx.font = '48px "Cinzel", serif';
    g.ctx.textAlign = 'center';
    g.ctx.fillText('FallOfCavalry', g.canvas.width / 2, g.canvas.height / 2);
    g.ctx.font = '24px "Crimson Text", serif';
    g.ctx.fillText('Select your faction to begin', g.canvas.width / 2, g.canvas.height / 2 + 60);
  }

  renderEncounter() {
    const g = this.game;
    if (!g.ctx || !g.canvas) return;

    g.ctx.fillStyle = '#171717';
    g.ctx.fillRect(0, 0, g.canvas.width, g.canvas.height);

    const enemyId = this.state?.encounter?.enemyId ?? 'unknown';
    g.ctx.fillStyle = '#ffffff';
    g.ctx.textAlign = 'center';
    g.ctx.font = '40px Arial';
    g.ctx.fillText('Encounter!', g.canvas.width / 2, g.canvas.height / 2 - 20);
    g.ctx.font = '22px Arial';
    g.ctx.fillText(`Enemy: ${enemyId}`, g.canvas.width / 2, g.canvas.height / 2 + 18);
    g.ctx.font = '18px Arial';
    g.ctx.fillText('F = Battle Prep, C = Continue', g.canvas.width / 2, g.canvas.height / 2 + 56);
    if (isCurrentEventsModalOpen()) {
      const currentEvents = g.gameFlowManager.refreshCurrentEventsSummary(this.state?.day ?? 1);
      renderCurrentEventsModal({ events: currentEvents, currentDay: this.state?.day ?? 1 });
    }
    g.hudManager?.update?.();
  }

  renderCity() {
    const g = this.game;
    if (!g.ctx || !g.canvas) return;
    g.ctx.fillStyle = '#2a2a2a';
    g.ctx.fillRect(0, 0, g.canvas.width, g.canvas.height);
    g.ctx.fillStyle = '#fff';
    g.ctx.font = '28px Arial';
    g.ctx.textAlign = 'center';
    g.ctx.fillText('City Services', g.canvas.width / 2, g.canvas.height / 2 - 12);
    g.ctx.font = '16px Arial';
    g.ctx.fillText('R Recruit  T Market  H Healer  |  E/Esc leave city', g.canvas.width / 2, g.canvas.height / 2 + 18);
    g.worldManager.updateTransientUIState();
  }

  // ─── 7C: Map orchestrator + world overlays ──────────────────────────────────

  renderMap() {
    const g = this.game;
    if (!g.ctx || !g.canvas) return;
    const frameStartMs = _nowMs();
    const stageBreakdown = {};
    let stageMarkMs = frameStartMs;
    const markStage = (stageName) => {
      if (!this.useDimetric || typeof stageName !== 'string' || !stageName) return;
      const now = _nowMs();
      stageBreakdown[stageName] = Math.max(0, now - stageMarkMs);
      stageMarkMs = now;
    };
    const camera = g.worldManager.getCameraSafe();
    g.worldManager.clampCameraToWorld();
    g.ctx.imageSmoothingEnabled = false;
    g.ctx.fillStyle = '#1a1a1a';
    g.ctx.fillRect(0, 0, g.canvas.width, g.canvas.height);
    if (this.useDimetric) {
      this.dimetricQualityProfile = this.dimetricPerformance.getQualityProfile();
    }

    if (this.useDimetric) {
      this.renderWorldTerrain(g.ctx, camera);
      this.renderWorldOverlays(g.ctx, camera);
    } else {
      g.ctx.save();
      g.ctx.scale(camera.zoom, camera.zoom);
      g.ctx.translate(-camera.x, -camera.y);

      this.renderWorldTerrain(g.ctx, camera);
      this.renderWorldOverlays(g.ctx, camera);

      g.ctx.restore();
    }
    markStage('world');

    if (this.useDimetric && this.dimetricWireframeEnabled) {
      this.renderDimetricWireframeOverlay(g.ctx, camera);
    } else if (this.useDimetric) {
      this.dimetricOverlayState = null;
      this.dimetricRoundTrip = null;
    }

    const weatherEffectsEnabled = CONST.DIMETRIC?.ENABLE_WEATHER_EFFECTS === true;
    if (this.useDimetric && weatherEffectsEnabled && CONST.DIMETRIC?.ATMOSPHERE_ENABLED !== false) {
      const weatherState = g.uiManager?.weatherState || this.state?.weatherState || null;
      const atmosphere = resolveDimetricAtmosphere(weatherState, {
        qualityLevel: this.dimetricQualityProfile?.level,
      });
      renderDimetricAtmosphereOverlay(g.ctx, g.canvas.width, g.canvas.height, atmosphere);
    }

    // Weather visual passes are intentionally disabled by ENABLE_WEATHER_EFFECTS=false.
    if (weatherEffectsEnabled) {
      const weatherTint = getWeatherTint(g.uiManager.weatherState || this.state?.weatherState, g.uiManager.getWeatherConfig());
      renderWeatherOverlay(g.ctx, g.canvas.width, g.canvas.height, weatherTint);
    }
    markStage('fx');

    if (g.followParty) {
      g.ctx.font = '12px Arial';
      g.ctx.textAlign = 'left';
      g.ctx.fillStyle = 'rgba(255,255,255,0.75)';
      g.ctx.fillText('Follow: ON (F)', 12, g.canvas.height - 12);
    }

    if (this.state?.debug?.enabled) {
      this.renderDebugInfo();
    }

    if (isCurrentEventsModalOpen()) {
      const currentEvents = g.gameFlowManager.refreshCurrentEventsSummary(this.state?.day ?? 1);
      renderCurrentEventsModal({ events: currentEvents, currentDay: this.state?.day ?? 1 });
    }
    g.hudManager?.update?.();
    markStage('ui');

    if (this.useDimetric) {
      const frameMs = Math.max(0.01, _nowMs() - frameStartMs);
      this.dimetricLastFrameMs = frameMs;
      this.dimetricPerformance.recordFrameMs(frameMs);
      this.dimetricPerformance.recordFrameBreakdown(stageBreakdown);
      this.dimetricStageTelemetry = this.dimetricPerformance.getStageTelemetry(3);
      this.dimetricAverageFps = this.dimetricPerformance.getAverageFps();
      this.dimetricQualityProfile = this.dimetricPerformance.getQualityProfile();
    }
  }

  renderDimetricWireframeOverlay(ctx, camera) {
    const g = this.game;
    const map = this.state?.map;
    if (!ctx || !camera || !g?.canvas || !map) return;

    const view = buildDimetricCameraConfig({
      camera,
      map,
      canvas: g.canvas,
      tileSize: CONST.WORLD?.TILE_SIZE,
      tileW: CONST.DIMETRIC?.TILE_W,
      tileH: CONST.DIMETRIC?.TILE_H,
      elevationPx: CONST.DIMETRIC?.ELEVATION_PX,
    });
    if (!view?.config) return;

    const mapWidth = view.mapWidth;
    const mapHeight = view.mapHeight;
    const gridSize = Math.max(4, Math.floor(Number(CONST.DIMETRIC?.DEBUG_WIREFRAME_SIZE) || 16));
    const half = Math.floor(gridSize * 0.5);
    const anchorTileX = view.anchorTileX;
    const anchorTileY = view.anchorTileY;
    const startTileX = Math.max(0, Math.min(mapWidth - 1, anchorTileX - half));
    const startTileY = Math.max(0, Math.min(mapHeight - 1, anchorTileY - half));
    const anchorWorldX = view.anchorWorldX;
    const anchorWorldY = view.anchorWorldY;

    const highlightTile = (() => {
      const mouseX = Number.isFinite(g.input?.mouse?.x) ? g.input.mouse.x : 0;
      const mouseY = Number.isFinite(g.input?.mouse?.y) ? g.input.mouse.y : 0;
      const picked = screenToWorldPrecise(mouseX, mouseY, camera, view.config, 0);
      return {
        x: Math.max(0, Math.min(mapWidth - 1, picked.tileX)),
        y: Math.max(0, Math.min(mapHeight - 1, picked.tileY)),
      };
    })();

    const overlayState = drawDimetricWireframe(ctx, camera, {
      tileW: Number(CONST.DIMETRIC?.TILE_W) || 64,
      tileH: Number(CONST.DIMETRIC?.TILE_H) || 32,
      elevationPx: Number(CONST.DIMETRIC?.ELEVATION_PX) || 24,
      startTileX,
      startTileY,
      size: gridSize,
      anchorTileX,
      anchorTileY,
      anchorWorldX,
      anchorWorldY,
      lineColor: `rgba(248, 221, 129, ${Number(CONST.DIMETRIC?.DEBUG_WIREFRAME_ALPHA) || 0.9})`,
      centerColor: 'rgba(255, 120, 120, 0.95)',
      highlightTile,
    });
    this.dimetricOverlayState = overlayState;

    const now = typeof performance !== 'undefined' ? performance.now() : Date.now();
    if (overlayState && (now - this.dimetricLastRoundTripAt) > 1000) {
      this.dimetricLastRoundTripAt = now;
      this.dimetricRoundTrip = runWireframeRoundTripSuite({
        startTileX,
        startTileY,
        size: gridSize,
        camera,
        config: overlayState.config,
      });
    }
  }

  renderWorldOverlays(ctx, camera) {
    const g = this.game;
    if (!ctx || !camera || !g.playerParty) return;
    if (this.useDimetric) {
      this.renderDimetricWorldOverlays(ctx, camera);
      return;
    }
    renderLegacyWorldOverlays(ctx, camera, {
      constants: CONST,
      deps: {
        darken: _dk,
        drawCavalrySilhouette: _drawCavalrySilhouette,
        drawFactionSymbol: _drawFactionSymbol,
        ellipse: _ellipse,
        factionData: _factionData,
        label: _mbLabel,
        lighten: _lt,
      },
      game: g,
      qualityProfile: this.dimetricQualityProfile || this.dimetricPerformance.getQualityProfile(),
    });
  }

  // ─── 7B: World terrain ──────────────────────────────────────────────────────

  renderDimetricWorldOverlays(ctx, camera) {
    renderDimetricWorldOverlays(ctx, camera, {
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

  renderDimetricWaterShimmer(ctx, camera, config, {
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
    return renderDimetricWaterShimmer(ctx, camera, config, {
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

  renderDimetricAmbientParticles(ctx, camera, {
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
    return renderDimetricAmbientParticles(ctx, camera, {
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

  renderDimetricWorldTerrain(ctx, camera, {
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

  renderWorldTerrain(ctx, camera) {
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

  // ─── 7A: Debug overlay ──────────────────────────────────────────────────────

  renderDebugInfo() {
    const g = this.game;
    if (!this.state || !g.input) return;

    const lines = [
      `FPS: ${this.state.debug.fps.toFixed(0)}`,
      `Mode: ${this.state.mode}`,
      `Day: ${this.state.day}`,
      `Gold: ${this.state.player.gold}`,
      `Mouse: (${g.input.mouse.x.toFixed(0)}, ${g.input.mouse.y.toFixed(0)})`,
    ];

    if (this.useDimetric) {
      const overlay = this.dimetricOverlayState;
      const roundTrip = this.dimetricRoundTrip;
      const cacheStats = this.dimetricTerrainCache?.getStats?.();
      const featureCache = this.worldFeatureIndexCache;
      const perf = this.dimetricPerformance?.getTelemetry?.();
      lines.push(`Dimetric: ON`);
      lines.push(`Dimetric LOD: ${this.dimetricLodLevel || 'full'}`);
      lines.push(`Dimetric Terrain: ${this.dimetricTerrainMode || 'tile'}`);
      lines.push(`Dimetric Prop Style: ${this.dimetricPropStyleProfile || 'classic'}`);
      lines.push(`Dimetric Wireframe: ${this.dimetricWireframeEnabled ? 'ON' : 'OFF'}`);
      if (Array.isArray(this.dimetricStrongholdTreeSprites) && this.dimetricStrongholdTreeSprites.length > 0) {
        lines.push(`Dimetric SH Trees: ${this.dimetricStrongholdTreeSprites.length}`);
      }
      if (perf) {
        const qualityLabel = perf.effectiveLevel !== perf.level
          ? `Q${perf.effectiveLevel} (base Q${perf.level})`
          : `Q${perf.level}`;
        lines.push(`Dimetric Perf: ${qualityLabel} ${perf.avgFps.toFixed(1)}fps (${perf.avgMs.toFixed(2)}ms)`);
      }
      if (Number.isFinite(g.mouseTileX) && Number.isFinite(g.mouseTileY)) {
        lines.push(`Dimetric Tile: (${Math.floor(g.mouseTileX)}, ${Math.floor(g.mouseTileY)})`);
      }
      if (overlay) lines.push(`Dimetric Grid: ${overlay.startTileX},${overlay.startTileY} +${overlay.size}`);
      if (roundTrip) lines.push(`Dimetric RoundTrip MaxErr: ${roundTrip.maxError.toFixed(6)} (${roundTrip.samples})`);
      if (cacheStats) {
        const cacheMb = Number(cacheStats.cacheMB) || 0;
        const maxMb = Number(cacheStats.maxCacheMB) || 0;
        lines.push(`Dimetric Cache: ${cacheMb.toFixed(1)}/${maxMb.toFixed(0)} MB (${cacheStats.chunkCount} chunks)`);
        lines.push(`Dimetric Chunk Builds: ${Math.max(0, Math.floor(cacheStats.chunkBuildsThisFrame || 0))}`);
      }
      lines.push(`Visible Anchors: F${Math.max(0, Math.floor(this.dimetricVisibleForestCount || 0))} M${Math.max(0, Math.floor(this.dimetricVisibleMountainCount || 0))}`);
      lines.push(`Dimetric Ambient: ${Math.max(0, Math.floor(this.dimetricAmbientLastCount || 0))}`);
      const stageAverages = this.dimetricPerformance?.getStageAverages?.();
      if (stageAverages && Number.isFinite(stageAverages.world)) {
        lines.push(`World Stage: ${stageAverages.world.toFixed(2)}ms`);
      }
      if (Array.isArray(this.dimetricStageTelemetry) && this.dimetricStageTelemetry.length > 0) {
        const stageSummary = this.dimetricStageTelemetry
          .map((entry) => `${entry.stage}:${entry.avgMs.toFixed(2)}ms`)
          .join(' | ');
        lines.push(`Dimetric Stages: ${stageSummary}`);
      }
      if (featureCache?.mapRef) lines.push(`Feature Index: F${featureCache.forestSet.size} M${featureCache.mountainSet.size}`);
    } else {
      lines.push('Dimetric: OFF');
      lines.push(`Projection: ${this.projectionMode || 'legacy_topdown'}`);
      lines.push(`Projection Source: ${this.projectionSource || 'unknown'}`);
    }

    if (g.dom.debugOverlay) {
      const infoEl = g.dom.debugOverlay.querySelector?.('#debugInfo');
      if (infoEl) infoEl.textContent = lines.join('\n');
      else g.dom.debugOverlay.textContent = lines.join('\n');
    }
  }

  // ─── Phase 12C: Sprite loading ────────────────────────────────────────────────

  async loadSpriteAssets() {
    if (this.loadSpriteAssetsPromise) return this.loadSpriteAssetsPromise;
    const g = this.game;
    this.loadSpriteAssetsPromise = (async () => {
      const spritePromise = g?.spriteLoader && typeof g.spriteLoader.loadAll === 'function'
        ? g.spriteLoader.loadAll().then((manifest) => {
          const images = Object.keys(manifest?.images || {}).length;
          const atlases = Object.keys(manifest?.atlases || {}).length;
          const sprites = Object.keys(manifest?.sprites || {}).length;
          const anims = Object.keys(manifest?.anims || {}).length;
          return (images + atlases + sprites + anims) > 0;
        }).catch(() => false)
        : Promise.resolve(false);
      const [spriteReady] = await Promise.all([
        spritePromise,
        loadMainGroundTextures().catch(() => null),
      ]);
      if (spriteReady) {
        g.assetsReady = true;
      } else {
        if (this.state?.devMode) utils.devLog(this.state, '[Assets] Sprite pipeline disabled; using fallback rendering.');
        g.assetsReady = false;
      }
      return g.assetsReady;
    })();
    return this.loadSpriteAssetsPromise;
  }

  async reloadSpriteAssets() {
    const g = this.game;
    g.assetsReady = false;
    g.battleManager?.battleAnimPlayers?.clear();
    this.loadSpriteAssetsPromise = null;
    const ready = await this.loadSpriteAssets();
    this.dimetricTerrainCache?.clear?.();
    return ready;
  }
}


