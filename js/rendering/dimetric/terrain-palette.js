import * as CONST from '../../constants.js';

export function finite(value, fallback = 0) {
  return Number.isFinite(value) ? Number(value) : fallback;
}

export function clampInt(value, min, max) {
  return Math.max(min, Math.min(max, Math.floor(finite(value, min))));
}

export function defaultCanvasFactory(width, height) {
  if (typeof globalThis !== 'undefined' && typeof globalThis.OffscreenCanvas !== 'undefined') {
    return new globalThis.OffscreenCanvas(width, height);
  }
  if (typeof document !== 'undefined' && typeof document.createElement === 'function') {
    const canvas = document.createElement('canvas');
    canvas.width = width;
    canvas.height = height;
    return canvas;
  }
  return null;
}

export function hasCtxMethod(ctx, name) {
  return Boolean(ctx && typeof ctx[name] === 'function');
}

export function safeCtxSave(ctx) {
  if (hasCtxMethod(ctx, 'save')) ctx.save();
}

export function safeCtxRestore(ctx) {
  if (hasCtxMethod(ctx, 'restore')) ctx.restore();
}

export function safeCtxClip(ctx) {
  if (hasCtxMethod(ctx, 'clip')) ctx.clip();
}

export function drawDiamondPath(ctx, cx, cy, halfW, halfH) {
  ctx.beginPath();
  ctx.moveTo(cx, cy - halfH);
  ctx.lineTo(cx + halfW, cy);
  ctx.lineTo(cx, cy + halfH);
  ctx.lineTo(cx - halfW, cy);
  ctx.closePath();
}

function toRgb(hex, fallback = [110, 135, 90]) {
  if (typeof hex !== 'string') return fallback;
  const value = hex.trim().replace('#', '');
  if (!/^[0-9a-f]{6}$/i.test(value)) return fallback;
  const int = Number.parseInt(value, 16);
  return [
    (int >> 16) & 0xff,
    (int >> 8) & 0xff,
    int & 0xff,
  ];
}

export function shadeColor(rgb, delta) {
  return [
    Math.max(0, Math.min(255, Math.round(rgb[0] + delta))),
    Math.max(0, Math.min(255, Math.round(rgb[1] + delta))),
    Math.max(0, Math.min(255, Math.round(rgb[2] + delta))),
  ];
}

export function rgbCss(rgb, alpha = 1) {
  if (alpha >= 0.999) return `rgb(${rgb[0]},${rgb[1]},${rgb[2]})`;
  return `rgba(${rgb[0]},${rgb[1]},${rgb[2]},${Math.max(0, Math.min(1, alpha)).toFixed(3)})`;
}

export function terrainNoise(tx, ty) {
  const n = Math.sin((tx * 12.9898) + (ty * 78.233) + 19.17) * 43758.5453;
  return n - Math.floor(n);
}

const GROUND_STYLE_PRESETS = Object.freeze({
  stronghold: Object.freeze({
    SEA: [57, 94, 124],
    SHORE: [158, 135, 82],
    PLAINS: [91, 139, 57],
    FOREST: [55, 99, 42],
    HILLS: [128, 111, 70],
    MOUNTAIN: [114, 103, 82],
    SNOW: [210, 216, 219],
  }),
  classic: Object.freeze({
    SEA: [52, 103, 139],
    SHORE: [181, 156, 88],
    PLAINS: [91, 151, 58],
    FOREST: [46, 104, 43],
    HILLS: [139, 119, 72],
    MOUNTAIN: [116, 105, 86],
    SNOW: [224, 232, 236],
  }),
});

export function normalizeGroundStylePreset(raw) {
  const value = String(raw || 'classic').trim().toLowerCase();
  return value === 'classic' ? 'classic' : 'stronghold';
}

export function biomeBaseRgb(biome, preset = 'classic') {
  const style = GROUND_STYLE_PRESETS[normalizeGroundStylePreset(preset)] || GROUND_STYLE_PRESETS.stronghold;
  const BIOME = CONST.BIOME || {};
  if (biome === BIOME.SEA) return style.SEA;
  if (biome === BIOME.SHORE) return style.SHORE;
  if (biome === BIOME.FOREST) return style.FOREST;
  if (biome === BIOME.HILLS) return style.HILLS;
  if (biome === BIOME.MOUNTAIN) return style.MOUNTAIN;
  if (biome === BIOME.SNOW) return style.SNOW;
  if (biome === BIOME.PLAINS) return style.PLAINS;
  const fallback = CONST.BIOME_COLORS?.[biome];
  if (fallback) return toRgb(fallback, style.PLAINS);
  return style.PLAINS;
}

export function biomeBaseLayerRgb(biome, preset = 'classic', tx = 0, ty = 0) {
  const base = biomeBaseRgb(biome, preset);
  return shadeColor(base, (terrainNoise(tx, ty) - 0.5) * 14);
}

export function resolveBiomeBasePixelsPerTile(mapWidth, mapHeight) {
  const tiles = Math.max(0, Math.floor(finite(mapWidth, 0)) * Math.floor(finite(mapHeight, 0)));
  return tiles > 4000000 ? 1 : 2;
}
