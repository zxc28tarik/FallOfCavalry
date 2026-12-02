import { isCurrentEventsModalOpen, renderCurrentEventsModal } from '../ui/modals.js';

export function renderStart() {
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

export function renderEncounter() {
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

export function renderCity() {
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

export function renderDebugInfo() {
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
