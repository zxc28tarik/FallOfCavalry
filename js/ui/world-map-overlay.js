import * as CONST from '../constants.js';
import { safeClass, safeText } from '../shared/dom-canvas.js';
import { DialogFocus } from './ui-primitives.js';
import { ensureBaseCanvas, drawCameraRect, drawPlayerMarker } from './world-map-painter.js';

function clamp01(value) {
  return Math.max(0, Math.min(1, Number(value) || 0));
}

function setCanvasSize(canvas, width, height) {
  if (!canvas) return { width: 0, height: 0, dpr: 1 };
  const cssWidth = Math.max(120, Math.floor(width));
  const cssHeight = Math.max(120, Math.floor(height));
  const dpr = Math.max(1, Math.min(2, Number(globalThis.devicePixelRatio) || 1));
  const realWidth = Math.max(1, Math.floor(cssWidth * dpr));
  const realHeight = Math.max(1, Math.floor(cssHeight * dpr));
  if (canvas.width !== realWidth) canvas.width = realWidth;
  if (canvas.height !== realHeight) canvas.height = realHeight;
  if (canvas.style) {
    canvas.style.width = `${cssWidth}px`;
    canvas.style.height = `${cssHeight}px`;
  }
  return { width: realWidth, height: realHeight, dpr };
}

function resolveMapData(game) {
  const map = game?.state?.map || null;
  if (!map) return { map: null, mapData: null };
  const mapData = map.mapData || map.__mapData || game?.state?.mapData || null;
  return { map, mapData };
}

export class WorldMapOverlay {
  constructor(state) {
    this.state = state;
    this.game = null;
    this.visible = false;
    this.elements = {
      overlay: null,
      canvas: null,
      closeBtn: null,
      toggleBtn: null,
      summary: null,
      footer: null,
    };
    this.cache = {
      mapRef: null,
      plotWidth: 0,
      plotHeight: 0,
      baseCanvas: null,
      fogRef: null,
      visionRef: null,
      visionRevision: null,
    };
    this.lastPlotRect = null;
    this.listenersBound = false;
  }

  bind(game, elements = {}) {
    this.game = game || null;
    this.elements = {
      ...this.elements,
      ...elements,
    };

    if (this.listenersBound) return;
    if (this.elements.overlay) this.dialogFocus = new DialogFocus(this.elements.overlay);

    if (this.elements.toggleBtn) {
      this.elements.toggleBtn.addEventListener('click', () => this.toggle());
    }
    if (this.elements.closeBtn) {
      this.elements.closeBtn.addEventListener('click', () => this.toggle(false));
    }
    if (this.elements.overlay) {
      this.elements.overlay.addEventListener('click', (event) => {
        if (event?.target === this.elements.overlay) this.toggle(false);
      });
    }
    if (this.elements.canvas) {
      this.elements.canvas.addEventListener('click', (event) => this.handleCanvasClick(event));
    }
    this.listenersBound = true;
  }

  isVisible() {
    return this.visible;
  }

  setLauncherVisible(isVisible) {
    safeClass(this.elements.toggleBtn, isVisible ? 'remove' : 'add', 'hidden');
  }

  toggle(force = null) {
    const nextVisible = typeof force === 'boolean' ? force : !this.visible;
    this.visible = nextVisible;
    safeClass(this.elements.overlay, nextVisible ? 'remove' : 'add', 'hidden');
    this.setLauncherVisible(!nextVisible && this.state?.mode === 'map');
    if (nextVisible) {
      this.game?.input?.reset?.();
      this.render(true);
      this.dialogFocus?.enter(this.elements.closeBtn);
    } else this.dialogFocus?.leave();
    return this.visible;
  }

  handleCanvasClick(event) {
    if (!this.visible || this.state?.mode !== 'map') return false;
    const canvas = this.elements.canvas;
    const plot = this.lastPlotRect;
    const game = this.game;
    const map = game?.state?.map;
    if (!canvas || !plot || !map || !game?.worldManager) return false;

    const rect = typeof canvas.getBoundingClientRect === 'function'
      ? canvas.getBoundingClientRect()
      : { left: 0, top: 0, width: canvas.width, height: canvas.height };
    const scaleX = rect.width > 0 ? canvas.width / rect.width : 1;
    const scaleY = rect.height > 0 ? canvas.height / rect.height : 1;
    const localX = ((event?.clientX ?? 0) - rect.left) * scaleX;
    const localY = ((event?.clientY ?? 0) - rect.top) * scaleY;

    if (
      localX < plot.x
      || localY < plot.y
      || localX > (plot.x + plot.width)
      || localY > (plot.y + plot.height)
    ) {
      return false;
    }

    const nx = clamp01((localX - plot.x) / Math.max(1, plot.width));
    const ny = clamp01((localY - plot.y) / Math.max(1, plot.height));
    const tileSize = Math.max(1, Number(CONST.WORLD?.TILE_SIZE) || 32);
    const camera = game.worldManager.getCameraSafe();
    const worldX = nx * (map.width * tileSize);
    const worldY = ny * (map.height * tileSize);
    const viewW = game.canvas.width / camera.zoom;
    const viewH = game.canvas.height / camera.zoom;

    camera.x = worldX - (viewW * 0.5);
    camera.y = worldY - (viewH * 0.5);
    game.followParty = false;
    game.worldManager.clampCameraToWorld();
    this.render(true);
    return true;
  }

  render(forceBase = false) {
    if (!this.visible) return false;
    const canvas = this.elements.canvas;
    const game = this.game;
    const { map, mapData } = resolveMapData(game);
    if (!canvas || !game || !map) return false;

    const sizing = setCanvasSize(canvas, canvas.clientWidth || 920, canvas.clientHeight || 580);
    const ctx = canvas.getContext('2d');
    if (!ctx) return false;

    ctx.save();
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.fillStyle = 'rgba(9, 7, 5, 0.96)';
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    const pad = Math.round(18 * sizing.dpr);
    const plotWidth = Math.max(1, canvas.width - (pad * 2));
    const plotHeight = Math.max(1, canvas.height - (pad * 2));
    this.lastPlotRect = { x: pad, y: pad, width: plotWidth, height: plotHeight };

    this.ensureBaseCanvas(map, mapData, plotWidth, plotHeight, forceBase);
    if (this.cache.baseCanvas) {
      ctx.imageSmoothingEnabled = false;
      ctx.drawImage(this.cache.baseCanvas, pad, pad, plotWidth, plotHeight);
    }

    ctx.strokeStyle = 'rgba(215,177,88,0.86)';
    ctx.lineWidth = Math.max(1, Math.round(2 * sizing.dpr));
    ctx.strokeRect(pad, pad, plotWidth, plotHeight);

    this.drawCameraRect(ctx, map, plotWidth, plotHeight, pad);
    this.drawPlayerMarker(ctx, map, plotWidth, plotHeight, pad);
    this.updateSummary(map);

    ctx.restore();
    return true;
  }

  ensureBaseCanvas(map, mapData, plotWidth, plotHeight, force = false) {
    return ensureBaseCanvas.call(this, map, mapData, plotWidth, plotHeight, force);
  }

  drawCameraRect(ctx, map, plotWidth, plotHeight, pad) {
    return drawCameraRect.call(this, ctx, map, plotWidth, plotHeight, pad);
  }

  drawPlayerMarker(ctx, map, plotWidth, plotHeight, pad) {
    return drawPlayerMarker.call(this, ctx, map, plotWidth, plotHeight, pad);
  }

  updateSummary(map) {
    const game = this.game;
    const camera = game?.worldManager?.getCameraSafe?.();
    const player = game?.playerParty;
    if (!camera || !map) return;

    const tileSize = Math.max(1, Number(CONST.WORLD?.TILE_SIZE) || 32);
    const playerTx = player ? Math.max(0, Math.min(map.width - 1, Math.floor(player.x / tileSize))) : 0;
    const playerTy = player ? Math.max(0, Math.min(map.height - 1, Math.floor(player.y / tileSize))) : 0;
    const summary = `Oyuncu: ${playerTx},${playerTy}   Zoom: x${camera.zoom.toFixed(2)}   Harita: ${map.width}x${map.height}`;
    const footer = 'Esc: kapat | Haritada tık: kamerayı ortala | Koyu: keşfedilmemiş; soluk: eski keşif (güncel sahiplik yok)';
    safeText(this.elements.summary, summary);
    safeText(this.elements.footer, footer);
  }
}

export default WorldMapOverlay;
