/**
 * RenderManager — Phase 7
 * Canvas render methods extracted from main.js (renderStart, renderEncounter,
 * renderCity, renderDebugInfo, renderWorldTerrain, renderMap, renderWorldOverlays).
 * renderBattle() stays as a delegation wrapper in main.js.
 */

import * as CONST from '../constants.js';
import * as utils from '../utils.js';
import SpriteLoader from '../rendering/sprite-loader.js';
import { resolveDimetricPropStyleProfile, resolveDimetricWireframeEnabled, resolveProjectionMode } from '../rendering/dimetric/view-config.js';
import { DimetricTerrainChunkCache } from '../rendering/dimetric/terrain-chunk-cache.js';
import { DimetricBiomeBaseLayer } from '../rendering/dimetric/biome-base-layer.js';
import { DimetricPerformanceManager } from '../rendering/dimetric/performance-manager.js';
import { loadDimetricTreeBillboards } from '../rendering/dimetric/tree-billboard-assets.js';
import { getCachedWorldFeatureSets, renderMap, renderDimetricWireframeOverlay, renderWorldOverlays } from './render-map-flow.js';
import { renderDimetricWorldOverlays, renderDimetricWaterShimmer, renderDimetricAmbientParticles, renderDimetricWorldTerrain, renderWorldTerrain } from './render-terrain-flow.js';
import { loadSpriteAssets, reloadSpriteAssets } from './render-assets.js';
import { renderStart, renderEncounter, renderCity, renderDebugInfo } from './render-screen-ui.js';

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
    return getCachedWorldFeatureSets.call(this, map);
  }

  // ─── 7A: Simple render screens ──────────────────────────────────────────────

  renderStart() {
    return renderStart.call(this);
  }

  renderEncounter() {
    return renderEncounter.call(this);
  }

  renderCity() {
    return renderCity.call(this);
  }

  // ─── 7C: Map orchestrator + world overlays ──────────────────────────────────

  renderMap() {
    return renderMap.call(this);
  }

  renderDimetricWireframeOverlay(ctx, camera) {
    return renderDimetricWireframeOverlay.call(this, ctx, camera);
  }

  renderWorldOverlays(ctx, camera) {
    return renderWorldOverlays.call(this, ctx, camera);
  }

  // ─── 7B: World terrain ──────────────────────────────────────────────────────

  renderDimetricWorldOverlays(ctx, camera) {
    return renderDimetricWorldOverlays.call(this, ctx, camera);
  }

  renderDimetricWaterShimmer(ctx, camera, config, options = {}) {
    return renderDimetricWaterShimmer.call(this, ctx, camera, config, options);
  }

  renderDimetricAmbientParticles(ctx, camera, options = {}) {
    return renderDimetricAmbientParticles.call(this, ctx, camera, options);
  }

  renderDimetricWorldTerrain(ctx, camera, options = {}) {
    return renderDimetricWorldTerrain.call(this, ctx, camera, options);
  }

  renderWorldTerrain(ctx, camera) {
    return renderWorldTerrain.call(this, ctx, camera);
  }

  // ─── 7A: Debug overlay ──────────────────────────────────────────────────────

  renderDebugInfo() {
    return renderDebugInfo.call(this);
  }

  // ─── Phase 12C: Sprite loading ────────────────────────────────────────────────

  async loadSpriteAssets() {
    return loadSpriteAssets.call(this);
  }

  async reloadSpriteAssets() {
    return reloadSpriteAssets.call(this);
  }
}


