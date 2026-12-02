import * as CONST from '../constants.js';
import { FLAGS } from '../world/map-data.js';
import { isKnownWorldTile, isCurrentlyVisibleWorldTile } from './world-knowledge-model.js';

function blendChannel(base, tint, mix) {
  return Math.round((base * (1 - mix)) + (tint * mix));
}

function buildOwnerColorIndex(factionColors = {}) {
  const byOwnerId = new Map();
  if (!factionColors || typeof factionColors !== 'object') return byOwnerId;
  for (const entry of Object.values(factionColors)) {
    const ownerId = Number(entry?.ownerId);
    const rgb = Array.isArray(entry?.rgb) ? entry.rgb : null;
    if (!Number.isInteger(ownerId) || ownerId <= 0 || !rgb || rgb.length < 3) continue;
    byOwnerId.set(ownerId, {
      r: Math.max(0, Math.min(255, Number(rgb[0]) || 0)),
      g: Math.max(0, Math.min(255, Number(rgb[1]) || 0)),
      b: Math.max(0, Math.min(255, Number(rgb[2]) || 0)),
    });
  }
  return byOwnerId;
}

export function ensureBaseCanvas(map, mapData, plotWidth, plotHeight, force = false) {
    const mapRef = mapData || map;
    const fog = mapData?.fog instanceof Uint8Array ? mapData.fog : map?.fog instanceof Uint8Array ? map.fog : null;
    const vision = this.game?.worldManager?.fogOfWar;
    const visionRevision = vision?.revision ?? null;
    if (
      !force
      && this.cache.mapRef === mapRef
      && this.cache.fogRef === fog
      && this.cache.visionRef === vision
      && this.cache.visionRevision === visionRevision
      && this.cache.plotWidth === plotWidth
      && this.cache.plotHeight === plotHeight
      && this.cache.baseCanvas
    ) {
      return;
    }

    const offscreen = typeof document !== 'undefined' && typeof document.createElement === 'function'
      ? document.createElement('canvas')
      : null;
    if (!offscreen) return;

    offscreen.width = plotWidth;
    offscreen.height = plotHeight;
    const ctx = offscreen.getContext('2d', { willReadFrequently: true });
    if (!ctx) return;

    const image = ctx.createImageData(plotWidth, plotHeight);
    const data = image.data;
    const flags = mapData?.flags instanceof Uint16Array ? mapData.flags : null;
    const politicalOwnerMap = map?.politicalOwnerMap instanceof Uint8Array
      ? map.politicalOwnerMap
      : mapData?.politicalOwnerMap instanceof Uint8Array
        ? mapData.politicalOwnerMap
        : null;
    const ownerColors = buildOwnerColorIndex(mapData?.factionColors || map?.factionColors || {});

    for (let py = 0; py < plotHeight; py += 1) {
      const ty = Math.max(0, Math.min(map.height - 1, Math.floor((py / plotHeight) * map.height)));
      for (let px = 0; px < plotWidth; px += 1) {
        const tx = Math.max(0, Math.min(map.width - 1, Math.floor((px / plotWidth) * map.width)));
        const index = (ty * map.width) + tx;
        let r = 90;
        let g = 126;
        let b = 66;

        const level = fog ? fog[index] : 2;
        const ownerId = isCurrentlyVisibleWorldTile(level) && politicalOwnerMap ? politicalOwnerMap[index] : 0;
        const ownerColor = ownerId > 0 ? ownerColors.get(ownerId) : null;
        if (ownerColor) {
          r = blendChannel(r, ownerColor.r, 0.58);
          g = blendChannel(g, ownerColor.g, 0.58);
          b = blendChannel(b, ownerColor.b, 0.58);
        }

        if (flags && (flags[index] & FLAGS.FOREST)) {
          r = Math.max(28, Math.round(r * 0.62));
          g = Math.max(54, Math.round(g * 0.74));
          b = Math.max(24, Math.round(b * 0.58));
        }

        if (!isKnownWorldTile(level)) {
          r = 16; g = 18; b = 20;
        } else if (level === 1) {
          r = Math.round(r * .55); g = Math.round(g * .55); b = Math.round(b * .55);
        }
        const di = (py * plotWidth + px) * 4;
        data[di] = r;
        data[di + 1] = g;
        data[di + 2] = b;
        data[di + 3] = 255;
      }
    }

    ctx.putImageData(image, 0, 0);
    this.cache.mapRef = mapRef;
    this.cache.fogRef = fog;
    this.cache.visionRef = vision;
    this.cache.visionRevision = visionRevision;
    this.cache.plotWidth = plotWidth;
    this.cache.plotHeight = plotHeight;
    this.cache.baseCanvas = offscreen;
}

export function drawCameraRect(ctx, map, plotWidth, plotHeight, pad) {
    const game = this.game;
    const camera = game?.worldManager?.getCameraSafe?.();
    if (!camera || !game?.canvas) return;

    const tileSize = Math.max(1, Number(CONST.WORLD?.TILE_SIZE) || 32);
    const mapWorldW = Math.max(1, map.width * tileSize);
    const mapWorldH = Math.max(1, map.height * tileSize);
    const viewW = game.canvas.width / camera.zoom;
    const viewH = game.canvas.height / camera.zoom;

    const rx = pad + ((camera.x / mapWorldW) * plotWidth);
    const ry = pad + ((camera.y / mapWorldH) * plotHeight);
    const rw = Math.max(2, (viewW / mapWorldW) * plotWidth);
    const rh = Math.max(2, (viewH / mapWorldH) * plotHeight);

    ctx.save();
    ctx.strokeStyle = 'rgba(255, 230, 168, 0.92)';
    ctx.lineWidth = Math.max(1, Math.round((Number(globalThis.devicePixelRatio) || 1) * 1.4));
    ctx.strokeRect(rx, ry, rw, rh);
    ctx.restore();
}

export function drawPlayerMarker(ctx, map, plotWidth, plotHeight, pad) {
    const player = this.game?.playerParty;
    if (!player) return;
    const tileSize = Math.max(1, Number(CONST.WORLD?.TILE_SIZE) || 32);
    const mapWorldW = Math.max(1, map.width * tileSize);
    const mapWorldH = Math.max(1, map.height * tileSize);
    const px = pad + ((player.x / mapWorldW) * plotWidth);
    const py = pad + ((player.y / mapWorldH) * plotHeight);

    ctx.save();
    ctx.fillStyle = 'rgba(217, 69, 51, 0.98)';
    ctx.strokeStyle = 'rgba(255, 235, 193, 0.96)';
    ctx.lineWidth = Math.max(1, Math.round((Number(globalThis.devicePixelRatio) || 1) * 1.2));
    ctx.beginPath();
    ctx.arc(px, py, Math.max(3, Math.round((Number(globalThis.devicePixelRatio) || 1) * 3.2)), 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    ctx.restore();
}
