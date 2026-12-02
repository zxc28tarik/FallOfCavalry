import * as CONST from '../../constants.js';
import { finite, clampInt, defaultCanvasFactory, hasCtxMethod, safeCtxSave, safeCtxRestore, rgbCss, normalizeGroundStylePreset, biomeBaseLayerRgb, resolveBiomeBasePixelsPerTile } from './terrain-palette.js';

import { buildTerrainCell, drawTerrainCellBase } from './terrain-cell-painter.js';

export class DimetricBiomeBaseLayer {
  constructor({
    canvasFactory = defaultCanvasFactory,
  } = {}) {
    this.canvasFactory = typeof canvasFactory === 'function' ? canvasFactory : defaultCanvasFactory;
    this.canvas = null;
    this.pixelsPerTile = 1;
    this.byteSize = 0;
    this.buildCount = 0;
    this._mapRef = null;
    this._mapWidth = 0;
    this._mapHeight = 0;
    this._groundStylePreset = 'classic';
    this._groundSpriteVariants = null;
    this._biomes = null;
    this._resolveBiomeAt = null;
  }

  configure({
    map,
    mapWidth,
    mapHeight,
    resolveBiomeAt,
    groundStylePreset = 'classic',
    groundSpriteVariants = null,
  } = {}) {
    const safeWidth = Math.max(1, Math.floor(finite(mapWidth ?? map?.width, 1)));
    const safeHeight = Math.max(1, Math.floor(finite(mapHeight ?? map?.height, 1)));
    const safePreset = normalizeGroundStylePreset(groundStylePreset);
    const safeGroundSprites = groundSpriteVariants && typeof groundSpriteVariants === 'object' ? groundSpriteVariants : null;
    const needsRebuild = this._mapRef !== map
      || this._mapWidth !== safeWidth
      || this._mapHeight !== safeHeight
      || this._groundStylePreset !== safePreset
      || this._groundSpriteVariants !== safeGroundSprites
      || !this.canvas;

    if (!needsRebuild) return this;
    this._mapRef = map;
    this._mapWidth = safeWidth;
    this._mapHeight = safeHeight;
    this._groundStylePreset = safePreset;
    this._groundSpriteVariants = safeGroundSprites;
    this._biomes = map?.biomes instanceof Uint8Array ? map.biomes : null;
    this._resolveBiomeAt = typeof resolveBiomeAt === 'function' ? resolveBiomeAt : null;
    this.pixelsPerTile = resolveBiomeBasePixelsPerTile(safeWidth, safeHeight);
    this.canvas = this._buildCanvas({
      map,
      mapWidth: safeWidth,
      mapHeight: safeHeight,
      resolveBiomeAt,
      groundStylePreset: safePreset,
    });
    this.byteSize = this.canvas ? this.canvas.width * this.canvas.height * 4 : 0;
    this.buildCount += 1;
    return this;
  }

  drawVisible(ctx, camera, {
    visible,
    view,
    worldToScreen,
  } = {}) {
    if (!ctx || !camera || !this.canvas || !visible || !view?.config || typeof worldToScreen !== 'function') return false;
    if (!hasCtxMethod(ctx, 'drawImage')) return false;
    const minX = clampInt(visible.minX, 0, this._mapWidth - 1);
    const minY = clampInt(visible.minY, 0, this._mapHeight - 1);
    const maxX = clampInt(visible.maxX, 0, this._mapWidth - 1);
    const maxY = clampInt(visible.maxY, 0, this._mapHeight - 1);
    if (maxX < minX || maxY < minY) return false;

    safeCtxSave(ctx);
    if ('imageSmoothingEnabled' in ctx) ctx.imageSmoothingEnabled = false;
    this._drawVisibleDiamonds(ctx, camera, { visible, view, worldToScreen });
    safeCtxRestore(ctx);
    return true;
  }

  getStats() {
    return {
      width: this.canvas?.width || 0,
      height: this.canvas?.height || 0,
      pixelsPerTile: this.pixelsPerTile,
      byteSize: this.byteSize,
      buildCount: this.buildCount,
      groundStylePreset: this._groundStylePreset,
    };
  }

  _buildCanvas({
    map,
    mapWidth,
    mapHeight,
    resolveBiomeAt,
    groundStylePreset,
  }) {
    const scale = this.pixelsPerTile;
    const canvas = this.canvasFactory(mapWidth * scale, mapHeight * scale);
    const ctx = canvas?.getContext?.('2d');
    if (!canvas || !ctx) return null;
    const biomes = map?.biomes instanceof Uint8Array ? map.biomes : null;
    const resolve = typeof resolveBiomeAt === 'function'
      ? resolveBiomeAt
      : (x, y) => biomes?.[(y * mapWidth) + x] ?? CONST.BIOME?.PLAINS;

    if (typeof ctx.createImageData === 'function' && typeof ctx.putImageData === 'function') {
      const image = ctx.createImageData(canvas.width, canvas.height);
      const data = image.data;
      for (let ty = 0; ty < mapHeight; ty += 1) {
        for (let tx = 0; tx < mapWidth; tx += 1) {
          const biome = biomes ? biomes[(ty * mapWidth) + tx] : resolve(tx, ty);
          const rgb = biomeBaseLayerRgb(biome, groundStylePreset, tx, ty);
          for (let py = 0; py < scale; py += 1) {
            for (let px = 0; px < scale; px += 1) {
              const idx = (((ty * scale + py) * canvas.width) + (tx * scale + px)) * 4;
              data[idx] = rgb[0];
              data[idx + 1] = rgb[1];
              data[idx + 2] = rgb[2];
              data[idx + 3] = 255;
            }
          }
        }
      }
      ctx.putImageData(image, 0, 0);
      return canvas;
    }

    for (let ty = 0; ty < mapHeight; ty += 1) {
      for (let tx = 0; tx < mapWidth; tx += 1) {
        const biome = biomes ? biomes[(ty * mapWidth) + tx] : resolve(tx, ty);
        ctx.fillStyle = rgbCss(biomeBaseLayerRgb(biome, groundStylePreset, tx, ty));
        ctx.fillRect(tx * scale, ty * scale, scale, scale);
      }
    }
    return canvas;
  }

  _resolveRgbAt(tx, ty) {
    const safeX = clampInt(tx, 0, this._mapWidth - 1);
    const safeY = clampInt(ty, 0, this._mapHeight - 1);
    const idx = (safeY * this._mapWidth) + safeX;
    const biome = this._biomes ? this._biomes[idx] : this._resolveBiomeAt?.(safeX, safeY);
    return biomeBaseLayerRgb(biome, this._groundStylePreset, safeX, safeY);
  }

  _resolveCellAt(tx, ty) {
    const safeX = clampInt(tx, 0, this._mapWidth - 1);
    const safeY = clampInt(ty, 0, this._mapHeight - 1);
    const idx = (safeY * this._mapWidth) + safeX;
    const biome = this._biomes ? this._biomes[idx] : this._resolveBiomeAt?.(safeX, safeY);
    const resolveBiomeAt = (x, y) => {
      if (x < 0 || y < 0 || x >= this._mapWidth || y >= this._mapHeight) return CONST.BIOME?.SEA;
      const i = (y * this._mapWidth) + x;
      return this._biomes ? this._biomes[i] : this._resolveBiomeAt?.(x, y);
    };
    return buildTerrainCell({
      tx: safeX,
      ty: safeY,
      isoX: 0,
      isoY: 0,
      biome,
      mapWidth: this._mapWidth,
      mapHeight: this._mapHeight,
      resolveBiomeAt,
    });
  }

  _drawVisibleDiamonds(ctx, camera, { visible, view, worldToScreen } = {}) {
    if (!hasCtxMethod(ctx, 'beginPath') || !hasCtxMethod(ctx, 'moveTo') || !hasCtxMethod(ctx, 'lineTo') || !hasCtxMethod(ctx, 'fill')) return;
    const halfW = finite(view?.config?.tileW, 64) * finite(camera?.zoom, 1) * 0.5;
    const halfH = finite(view?.config?.tileH, 32) * finite(camera?.zoom, 1) * 0.5;
    if (halfW <= 0 || halfH <= 0) return;
    const minX = clampInt(visible.minX, 0, this._mapWidth - 1);
    const minY = clampInt(visible.minY, 0, this._mapHeight - 1);
    const maxX = clampInt(visible.maxX, 0, this._mapWidth - 1);
    const maxY = clampInt(visible.maxY, 0, this._mapHeight - 1);
    for (let ty = minY; ty <= maxY; ty += 1) {
      for (let tx = minX; tx <= maxX; tx += 1) {
        const c = worldToScreen(tx, ty, camera, view.config, 0);
        const cx = finite(c?.x, 0);
        const cy = finite(c?.y, 0);
        const cell = this._resolveCellAt(tx, ty);
        drawTerrainCellBase(ctx, cell, cx, cy, halfW, halfH, {
          groundPreset: this._groundStylePreset,
          groundSpriteVariants: this._groundSpriteVariants,
          tileW: halfW * 2,
          tileH: halfH * 2,
        });
      }
    }
  }
}
