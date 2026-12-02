import * as CONST from '../../constants.js';
import { screenToWorld } from './projection.js';
import { finite, clampInt, defaultCanvasFactory, normalizeGroundStylePreset } from './terrain-palette.js';
import { buildTerrainCell, drawTerrainCellBase } from './terrain-cell-painter.js';

export { biomeBaseRgb, biomeBaseLayerRgb, resolveBiomeBasePixelsPerTile } from './terrain-palette.js';
export { DimetricBiomeBaseLayer } from './biome-base-layer.js';
export { resolveBiomeTextureStyle, drawCellTexture, computeCoastlineMask } from './terrain-cell-painter.js';

function chunkKey(chunkX, chunkY) {
  return `${chunkX},${chunkY}`;
}

export const DIMETRIC_TERRAIN_MAX_CACHE_BYTES = Number(CONST.DIMETRIC?.TERRAIN_MAX_CACHE_BYTES)
  || (96 * 1024 * 1024);

export function computeDimetricVisibleTileBounds({
  camera,
  canvas,
  config,
  mapWidth,
  mapHeight,
  paddingTiles = 2,
} = {}) {
  if (!camera || !canvas || !config) return null;
  const width = Math.max(1, Math.floor(finite(mapWidth, 1)));
  const height = Math.max(1, Math.floor(finite(mapHeight, 1)));
  const zoom = Math.max(0.01, finite(camera.zoom, 1));
  const pad = Math.max(
    finite(config.tileW, 64),
    finite(config.tileH, 32),
  ) * Math.max(0, finite(paddingTiles, 2));
  const corners = [
    { x: -pad, y: -pad },
    { x: finite(canvas.width, 1) + pad, y: -pad },
    { x: finite(canvas.width, 1) + pad, y: finite(canvas.height, 1) + pad },
    { x: -pad, y: finite(canvas.height, 1) + pad },
  ];

  let minX = Infinity;
  let minY = Infinity;
  let maxX = -Infinity;
  let maxY = -Infinity;
  for (const corner of corners) {
    const world = screenToWorld(corner.x, corner.y, camera, config, 0);
    minX = Math.min(minX, world.tileX);
    minY = Math.min(minY, world.tileY);
    maxX = Math.max(maxX, world.tileX);
    maxY = Math.max(maxY, world.tileY);
  }

  const tilePad = Math.max(1, Math.ceil((pad / zoom) / Math.max(1, finite(config.tileH, 32))));
  return {
    minX: clampInt(Math.floor(minX) - tilePad, 0, width - 1),
    minY: clampInt(Math.floor(minY) - tilePad, 0, height - 1),
    maxX: clampInt(Math.ceil(maxX) + tilePad, 0, width - 1),
    maxY: clampInt(Math.ceil(maxY) + tilePad, 0, height - 1),
  };
}

export class DimetricTerrainChunkCache {
  constructor({
    chunkSize = 16,
    maxCacheBytes = DIMETRIC_TERRAIN_MAX_CACHE_BYTES,
    groundStylePreset = 'classic',
    groundSpriteVariants = null,
    canvasFactory = defaultCanvasFactory,
  } = {}) {
    this.chunkSize = Math.max(4, Math.floor(finite(chunkSize, 16)));
    this.maxCacheBytes = Math.max(1, Math.floor(finite(maxCacheBytes, DIMETRIC_TERRAIN_MAX_CACHE_BYTES)));
    this._groundStylePreset = normalizeGroundStylePreset(groundStylePreset);
    this._groundSpriteVariants = groundSpriteVariants && typeof groundSpriteVariants === 'object'
      ? groundSpriteVariants
      : null;
    this.canvasFactory = typeof canvasFactory === 'function' ? canvasFactory : defaultCanvasFactory;
    this._chunks = new Map();
    this._tick = 0;
    this._totalBytes = 0;
    this._visibleKeys = new Set();
    this._frameBuildLimit = 4;
    this._frameBuilds = 0;
    this._frameBuildSkips = 0;
    this._budgetBlockedThisFrame = false;
    this._mapRef = null;
    this._tileW = 64;
    this._tileH = 32;
  }

  clear() {
    this._chunks.clear();
    this._tick = 0;
    this._totalBytes = 0;
    this._frameBuilds = 0;
    this._frameBuildSkips = 0;
  }

  beginFrame({
    visibleKeys = null,
    frameBuildLimit = 4,
  } = {}) {
    this._visibleKeys = visibleKeys instanceof Set
      ? new Set(visibleKeys)
      : new Set(Array.isArray(visibleKeys) ? visibleKeys : []);
    this._frameBuildLimit = Math.max(1, Math.min(4, Math.floor(finite(frameBuildLimit, 4))));
    this._frameBuilds = 0;
    this._frameBuildSkips = 0;
    this._budgetBlockedThisFrame = false;
  }

  configure({
    map,
    tileW = 64,
    tileH = 32,
    chunkSize = this.chunkSize,
    maxCacheBytes = this.maxCacheBytes,
    groundStylePreset = this._groundStylePreset,
    groundSpriteVariants = this._groundSpriteVariants,
  } = {}) {
    const safeTileW = Math.max(2, finite(tileW, 64));
    const safeTileH = Math.max(2, finite(tileH, 32));
    const safeChunkSize = Math.max(4, Math.floor(finite(chunkSize, this.chunkSize)));
    const safeMaxCacheBytes = Math.max(1, Math.floor(finite(maxCacheBytes, this.maxCacheBytes)));
    const safeGroundPreset = normalizeGroundStylePreset(groundStylePreset);
    const safeGroundSprites = groundSpriteVariants && typeof groundSpriteVariants === 'object'
      ? groundSpriteVariants
      : null;
    const needsReset = this._mapRef !== map
      || this._tileW !== safeTileW
      || this._tileH !== safeTileH
      || this.chunkSize !== safeChunkSize
      || this.maxCacheBytes !== safeMaxCacheBytes
      || this._groundStylePreset !== safeGroundPreset
      || this._groundSpriteVariants !== safeGroundSprites;
    if (needsReset) this.clear();
    this._mapRef = map;
    this._tileW = safeTileW;
    this._tileH = safeTileH;
    this.chunkSize = safeChunkSize;
    this.maxCacheBytes = safeMaxCacheBytes;
    this._groundStylePreset = safeGroundPreset;
    this._groundSpriteVariants = safeGroundSprites;
  }

  getChunk({
    chunkX,
    chunkY,
    mapWidth,
    mapHeight,
    resolveBiomeAt,
  } = {}) {
    if (!this._mapRef || typeof resolveBiomeAt !== 'function') return null;
    const key = chunkKey(chunkX, chunkY);
    const cached = this._chunks.get(key);
    if (cached) {
      cached.lastUsed = ++this._tick;
      return cached;
    }
    if (this._frameBuilds >= this._frameBuildLimit) {
      this._frameBuildSkips += 1;
      return null;
    }
    if (this._budgetBlockedThisFrame) {
      this._frameBuildSkips += 1;
      return null;
    }
    const safeChunkX = Math.floor(finite(chunkX, 0));
    const safeChunkY = Math.floor(finite(chunkY, 0));
    const safeMapWidth = Math.max(1, Math.floor(finite(mapWidth, 1)));
    const safeMapHeight = Math.max(1, Math.floor(finite(mapHeight, 1)));
    const estimatedBytes = this._estimateChunkByteSize({
      chunkX: safeChunkX,
      chunkY: safeChunkY,
      mapWidth: safeMapWidth,
      mapHeight: safeMapHeight,
    });
    if (estimatedBytes > this.maxCacheBytes) {
      this._frameBuildSkips += 1;
      return null;
    }
    this._evictIfNeeded(estimatedBytes);
    if (this._totalBytes + estimatedBytes > this.maxCacheBytes) {
      this._budgetBlockedThisFrame = true;
      this._frameBuildSkips += 1;
      return null;
    }
    const built = this._buildChunk({
      chunkX: safeChunkX,
      chunkY: safeChunkY,
      mapWidth: safeMapWidth,
      mapHeight: safeMapHeight,
      resolveBiomeAt,
    });
    if (!built) return null;
    built.byteSize = Math.max(0, Math.floor(finite(built.width, 0) * finite(built.height, 0) * 4));
    if (built.byteSize > this.maxCacheBytes) {
      this._frameBuildSkips += 1;
      return null;
    }
    built.lastUsed = ++this._tick;
    this._chunks.set(key, built);
    this._totalBytes += built.byteSize;
    this._frameBuilds += 1;
    this._evictIfNeeded();
    if (this._totalBytes > this.maxCacheBytes) {
      const inserted = this._chunks.get(key);
      this._chunks.delete(key);
      this._totalBytes = Math.max(0, this._totalBytes - (Number(inserted?.byteSize) || 0));
      this._budgetBlockedThisFrame = true;
      this._frameBuildSkips += 1;
      return null;
    }
    return built;
  }

  getStats() {
    return {
      chunkCount: this._chunks.size,
      chunkSize: this.chunkSize,
      maxCacheBytes: this.maxCacheBytes,
      totalBytes: this._totalBytes,
      cacheMB: this._totalBytes / (1024 * 1024),
      maxCacheMB: this.maxCacheBytes / (1024 * 1024),
      chunkBuildsThisFrame: this._frameBuilds,
      chunkBuildSkipsThisFrame: this._frameBuildSkips,
      groundStylePreset: this._groundStylePreset,
      groundSpritesEnabled: Boolean(this._groundSpriteVariants),
    };
  }

  _evictIfNeeded(extraBytes = 0) {
    const neededBytes = Math.max(0, Math.floor(finite(extraBytes, 0)));
    while ((this._totalBytes + neededBytes) > this.maxCacheBytes) {
      let oldestKey = null;
      let oldestTick = Infinity;
      for (const [key, value] of this._chunks.entries()) {
        if (this._visibleKeys.has(key)) continue;
        if (value.lastUsed < oldestTick) {
          oldestTick = value.lastUsed;
          oldestKey = key;
        }
      }
      if (oldestKey === null) break;
      const evicted = this._chunks.get(oldestKey);
      this._totalBytes = Math.max(0, this._totalBytes - (Number(evicted?.byteSize) || 0));
      this._chunks.delete(oldestKey);
    }
  }

  _estimateChunkByteSize({
    chunkX,
    chunkY,
    mapWidth,
    mapHeight,
  }) {
    const startX = chunkX * this.chunkSize;
    const startY = chunkY * this.chunkSize;
    const endX = Math.min(mapWidth - 1, startX + this.chunkSize - 1);
    const endY = Math.min(mapHeight - 1, startY + this.chunkSize - 1);
    if (startX > endX || startY > endY) return 0;

    const halfW = this._tileW * 0.5;
    const halfH = this._tileH * 0.5;
    let minX = Infinity;
    let minY = Infinity;
    let maxX = -Infinity;
    let maxY = -Infinity;

    for (let ty = startY; ty <= endY; ty += 1) {
      for (let tx = startX; tx <= endX; tx += 1) {
        const isoX = (tx - ty) * halfW;
        const isoY = (tx + ty) * halfH;
        minX = Math.min(minX, isoX - halfW);
        minY = Math.min(minY, isoY - halfH);
        maxX = Math.max(maxX, isoX + halfW);
        maxY = Math.max(maxY, isoY + halfH);
      }
    }

    const padding = 2;
    const width = Math.max(1, Math.ceil((maxX - minX) + (padding * 2) + 1));
    const height = Math.max(1, Math.ceil((maxY - minY) + (padding * 2) + 1));
    return width * height * 4;
  }

  _buildChunk({
    chunkX,
    chunkY,
    mapWidth,
    mapHeight,
    resolveBiomeAt,
  }) {
    const startX = chunkX * this.chunkSize;
    const startY = chunkY * this.chunkSize;
    const endX = Math.min(mapWidth - 1, startX + this.chunkSize - 1);
    const endY = Math.min(mapHeight - 1, startY + this.chunkSize - 1);
    if (startX > endX || startY > endY) return null;

    const halfW = this._tileW * 0.5;
    const halfH = this._tileH * 0.5;
    const cells = [];
    let minX = Infinity;
    let minY = Infinity;
    let maxX = -Infinity;
    let maxY = -Infinity;

    for (let ty = startY; ty <= endY; ty += 1) {
      for (let tx = startX; tx <= endX; tx += 1) {
        const isoX = (tx - ty) * halfW;
        const isoY = (tx + ty) * halfH;
        const biome = resolveBiomeAt(tx, ty);
        minX = Math.min(minX, isoX - halfW);
        minY = Math.min(minY, isoY - halfH);
        maxX = Math.max(maxX, isoX + halfW);
        maxY = Math.max(maxY, isoY + halfH);
        cells.push(buildTerrainCell({
          tx,
          ty,
          isoX,
          isoY,
          biome,
          mapWidth,
          mapHeight,
          resolveBiomeAt,
        }));
      }
    }
    if (cells.length === 0) return null;

    const padding = 2;
    const baseX = Math.floor(minX - padding);
    const baseY = Math.floor(minY - padding);
    const width = Math.max(1, Math.ceil((maxX - minX) + (padding * 2) + 1));
    const height = Math.max(1, Math.ceil((maxY - minY) + (padding * 2) + 1));
    const canvas = this.canvasFactory(width, height);
    const ctx = canvas?.getContext?.('2d');
    if (!canvas || !ctx) return null;
    if ('imageSmoothingEnabled' in ctx) ctx.imageSmoothingEnabled = false;
    const groundPreset = normalizeGroundStylePreset(this._groundStylePreset);

    cells.sort((a, b) => (a.isoY - b.isoY) || (a.isoX - b.isoX));
    for (const cell of cells) {
      const cx = cell.isoX - baseX;
      const cy = cell.isoY - baseY;
      drawTerrainCellBase(ctx, cell, cx, cy, halfW, halfH, {
        groundPreset,
        groundSpriteVariants: this._groundSpriteVariants,
        tileW: this._tileW,
        tileH: this._tileH,
      });
    }

    return {
      chunkX,
      chunkY,
      canvas,
      width,
      height,
      baseX,
      baseY,
    };
  }
}
