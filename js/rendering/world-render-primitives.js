

export function _dk(hex, amt = 0.44) {
  try {
    const c = parseInt(hex.replace('#',''), 16);
    const f = 1 - amt;
    return `rgb(${Math.round((c>>16)*f)},${Math.round(((c>>8)&0xff)*f)},${Math.round((c&0xff)*f)})`;
  } catch { return '#333'; }
}

export function _lt(hex, amt = 0.30) {
  try {
    const c = parseInt(hex.replace('#',''), 16);
    const r = Math.min(255, Math.round((c>>16) + 255*amt));
    const g = Math.min(255, Math.round(((c>>8)&0xff) + 255*amt));
    const b = Math.min(255, Math.round((c&0xff) + 255*amt));
    return `rgb(${r},${g},${b})`;
  } catch { return '#ccc'; }
}

export function _ellipse(ctx, x, y, radiusX, radiusY, rotation, startAngle, endAngle) {
  if (typeof ctx.ellipse === 'function') {
    ctx.ellipse(x, y, radiusX, radiusY, rotation, startAngle, endAngle);
    return;
  }
  if (typeof ctx.arc === 'function') {
    ctx.arc(x, y, Math.max(radiusX, radiusY), startAngle, endAngle);
  }
}

export function _snap(v, step = 1) {
  return Math.round(v / step) * step;
}

export function _terrainNoise(x, y, seed = 0) {
  const n = Math.sin((x * 12.9898) + (y * 78.233) + seed * 31.337) * 43758.5453;
  return n - Math.floor(n);
}

export function _clampByte(v) {
  return Math.max(0, Math.min(255, Math.round(v)));
}

export function _rgb(rgb, alpha = 1) {
  const r = _clampByte(rgb[0]);
  const g = _clampByte(rgb[1]);
  const b = _clampByte(rgb[2]);
  if (alpha >= 0.999) return `rgb(${r},${g},${b})`;
  return `rgba(${r},${g},${b},${Math.max(0, Math.min(1, alpha)).toFixed(3)})`;
}

export function _shade(rgb, delta) {
  return [
    _clampByte(rgb[0] + delta),
    _clampByte(rgb[1] + delta),
    _clampByte(rgb[2] + delta),
  ];
}

export function _drawScreenDiamond(ctx, cx, cy, halfW, halfH) {
  ctx.beginPath();
  ctx.moveTo(cx, cy - halfH);
  ctx.lineTo(cx + halfW, cy);
  ctx.lineTo(cx, cy + halfH);
  ctx.lineTo(cx - halfW, cy);
  ctx.closePath();
}

export function _worldToTileCoord(worldCoord, tileSize) {
  const safeTileSize = Math.max(1, Number.isFinite(tileSize) ? tileSize : 32);
  return (Number.isFinite(worldCoord) ? worldCoord : 0) / safeTileSize - 0.5;
}

export function _rectsOverlap(a, b) {
  if (!a || !b) return false;
  return a.x < b.x + b.w
    && a.x + a.w > b.x
    && a.y < b.y + b.h
    && a.y + a.h > b.y;
}

export function _nowMs() {
  if (typeof performance !== 'undefined' && typeof performance.now === 'function') return performance.now();
  return Date.now();
}

const _DIMETRIC_LOD_ORDER = Object.freeze(['full', 'reduced']);

export function _getDimetricLodLevel(zoom) {
  const z = Number.isFinite(zoom) ? Number(zoom) : 1;
  if (z >= 0.60) return 'full';
  return 'reduced';
}

export function _applyDimetricLodBias(baseLod, bias = 0) {
  const baseIdx = _DIMETRIC_LOD_ORDER.indexOf(baseLod);
  const safeBase = baseIdx >= 0 ? baseIdx : 0;
  const safeBias = Math.max(0, Math.floor(Number.isFinite(bias) ? bias : 0));
  const idx = Math.max(0, Math.min(_DIMETRIC_LOD_ORDER.length - 1, safeBase + safeBias));
  return _DIMETRIC_LOD_ORDER[idx];
}
