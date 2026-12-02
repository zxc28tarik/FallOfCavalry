import { isCurrentEventsModalOpen, renderCurrentEventsModal } from '../ui/modals.js';
import * as CONST from '../constants.js';
import { getWeatherTint } from '../systems/weather.js';
import { renderLegacyWorldOverlays } from '../rendering/legacy-world-overlays.js';
import { renderWeatherOverlay } from '../rendering/weather-layer.js';
import { screenToWorldPrecise } from '../rendering/dimetric/projection.js';
import { drawDimetricWireframe, runWireframeRoundTripSuite } from '../rendering/dimetric/wireframe.js';
import { buildDimetricCameraConfig } from '../rendering/dimetric/view-config.js';
import { AnchorSpatialIndex } from '../rendering/dimetric/anchor-spatial-index.js';
import { renderDimetricAtmosphereOverlay, resolveDimetricAtmosphere } from '../rendering/dimetric/atmosphere-layer.js';
import { renderDimetricWorldOverlays } from '../rendering/dimetric/world-overlays.js';
import { _dk, _lt, _ellipse, _factionData, _drawFactionSymbol, _drawCavalrySilhouette, _mbLabel, _nowMs } from '../rendering/world-render-helpers.js';

export function getCachedWorldFeatureSets(map) {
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

export function renderMap() {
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

export function renderDimetricWireframeOverlay(ctx, camera) {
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

export function renderWorldOverlays(ctx, camera) {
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
