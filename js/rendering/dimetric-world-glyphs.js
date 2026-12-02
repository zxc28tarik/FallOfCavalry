import { resolveDimetricNatureVariant } from '../rendering/dimetric/nature-layer.js';
import { drawDimetricTreeBillboard } from '../rendering/dimetric/tree-billboard-assets.js';
import { _ellipse, _snap, _terrainNoise, _clampByte, _rgb, _shade } from './world-render-primitives.js';

export function _drawDimetricForestGlyph(ctx, cx, cy, tileW, tileH, fogLevel, tx, ty, variant = null) {
  const fogMul = fogLevel === 1 ? 0.62 : 1.0;
  const noise = _terrainNoise(tx * 0.91, ty * 1.13, 4411);
  const v = variant && variant.kind === 'forest'
    ? variant
    : resolveDimetricNatureVariant({ kind: 'forest', tx, ty, fogLevel });
  const scale = (0.92 + noise * 0.25) * (Number.isFinite(v?.scale) ? Math.max(0.78, Math.min(1.32, Number(v.scale))) : 1.0);
  const trunkH = tileH * 0.55 * scale;
  const crownW = tileW * 0.56 * scale;
  const crownH = tileH * 1.45 * scale;
  const baseY = cy + tileH * 0.38;
  const lean = Number.isFinite(v?.lean) ? Math.max(-0.14, Math.min(0.14, Number(v.lean))) : 0;
  const crownBias = Number.isFinite(v?.crownBias) ? Math.max(-0.20, Math.min(0.20, Number(v.crownBias))) : 0;
  const tint = Number.isFinite(v?.tint) ? Math.max(-0.18, Math.min(0.18, Number(v.tint))) : 0;
  const trunkX = cx - tileW * 0.05 + (tileW * lean * 0.28);
  const isBroadleaf = v?.family === 'broadleaf';

  ctx.save();
  ctx.fillStyle = `rgba(0,0,0,${0.22 * fogMul})`;
  ctx.beginPath();
  _ellipse(
    ctx,
    cx + tileW * (0.08 + lean * 0.15),
    baseY + tileH * 0.03,
    tileW * 0.26 * scale,
    tileH * 0.13 * scale,
    0,
    0,
    Math.PI * 2,
  );
  ctx.fill();

  ctx.fillStyle = `rgb(${Math.round((78 + tint * 26) * fogMul)},${Math.round((58 + tint * 12) * fogMul)},${Math.round((36 - tint * 6) * fogMul)})`;
  ctx.fillRect(
    _snap(trunkX, 1),
    _snap(baseY - trunkH * 0.92, 1),
    _snap(tileW * 0.10, 1),
    _snap(trunkH, 1),
  );

  if (isBroadleaf) {
    const foliageBase = [
      52 + (tint * 16),
      88 + (tint * 21),
      41 + (tint * 10),
    ];
    const lobes = [
      { dx: -0.24, dy: -0.74, rx: 0.36, ry: 0.28, shade: 8 },
      { dx: 0.00, dy: -0.96, rx: 0.42, ry: 0.31, shade: 14 },
      { dx: 0.28, dy: -0.72, rx: 0.33, ry: 0.27, shade: 6 },
      { dx: -0.02, dy: -0.58, rx: 0.48, ry: 0.30, shade: -4 },
    ];
    for (const lobe of lobes) {
      ctx.fillStyle = `rgb(${_clampByte((foliageBase[0] + lobe.shade) * fogMul)},${_clampByte((foliageBase[1] + lobe.shade) * fogMul)},${_clampByte((foliageBase[2] + lobe.shade) * fogMul)})`;
      ctx.beginPath();
      _ellipse(
        ctx,
        cx + tileW * (lobe.dx + (lean * 0.18)),
        baseY + crownH * lobe.dy,
        crownW * lobe.rx,
        crownH * lobe.ry,
        0,
        0,
        Math.PI * 2,
      );
      ctx.fill();
    }
  } else {
    const tiers = [
      { y: -0.18 + crownBias * 0.16, w: 1.0, h: 1.0, shade: 0 },
      { y: -0.54 + crownBias * 0.08, w: 0.80, h: 0.84, shade: 6 },
      { y: -0.86 + crownBias * 0.04, w: 0.61, h: 0.72, shade: 11 },
    ];
    for (const tier of tiers) {
      const yy = baseY - (crownH * tier.y * -1);
      const w = crownW * tier.w;
      const h = crownH * 0.34 * tier.h;
      const g = Math.round((82 + tier.shade + tint * 24) * fogMul);
      const r = Math.round((34 + (tier.shade * 0.36) + tint * 10) * fogMul);
      const b = Math.round((28 + (tier.shade * 0.30) + tint * 5) * fogMul);
      ctx.fillStyle = `rgb(${r},${g},${b})`;
      ctx.beginPath();
      ctx.moveTo(_snap(cx + tileW * lean * 0.16, 1), _snap(yy - h, 1));
      ctx.lineTo(_snap(cx + w + tileW * lean * 0.20, 1), _snap(yy + h * 0.1, 1));
      ctx.lineTo(_snap(cx - w + tileW * lean * 0.12, 1), _snap(yy + h * 0.1, 1));
      ctx.closePath();
      ctx.fill();
      ctx.fillStyle = `rgba(${Math.round((120 + tint * 20) * fogMul)},${Math.round((152 + tint * 24) * fogMul)},${Math.round((92 + tint * 14) * fogMul)},0.24)`;
      ctx.beginPath();
      ctx.moveTo(_snap(cx - w * 0.64 + tileW * lean * 0.10, 1), _snap(yy + h * 0.02, 1));
      ctx.lineTo(_snap(cx - w * 0.08 + tileW * lean * 0.12, 1), _snap(yy - h * 0.42, 1));
      ctx.lineTo(_snap(cx - w * 0.02 + tileW * lean * 0.12, 1), _snap(yy + h * 0.06, 1));
      ctx.closePath();
      ctx.fill();
    }
  }
  ctx.restore();
}

export function _drawDimetricGroundDecalGlyph(ctx, cx, cy, tileW, tileH, fogLevel, decal = null) {
  if (!ctx || !decal) return;
  const alpha = Math.max(0.16, Math.min(0.82, Number(decal.alpha) || 0.42)) * (fogLevel === 1 ? 0.66 : 1.0);
  const scale = Math.max(0.22, Math.min(0.90, Number(decal.scale) || 0.42));
  const ox = tileW * (Number.isFinite(decal.offsetX) ? decal.offsetX : 0);
  const oy = tileH * (Number.isFinite(decal.offsetY) ? decal.offsetY : 0);
  const tone = Math.max(-0.20, Math.min(0.20, Number(decal.tone) || 0));
  const baseX = cx + ox;
  const baseY = cy + tileH * (0.34 + oy / Math.max(1, tileH));
  const type = String(decal.type || 'grass_tuft');

  const stone = [114 + tone * 40, 122 + tone * 36, 128 + tone * 34];
  const grass = [86 + tone * 22, 121 + tone * 22, 58 + tone * 18];
  const dry = [126 + tone * 22, 112 + tone * 18, 76 + tone * 16];
  const flower = [176 + tone * 24, 112 + tone * 18, 142 + tone * 20];

  ctx.save();
  ctx.globalAlpha *= alpha;
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';

  if (type === 'stone_chip' || type === 'drift') {
    const w = tileW * (0.14 + scale * 0.20);
    const h = tileH * (0.10 + scale * 0.16);
    ctx.fillStyle = _rgb(stone, 0.92);
    ctx.beginPath();
    ctx.moveTo(_snap(baseX - w * 0.54, 1), _snap(baseY + h * 0.06, 1));
    ctx.lineTo(_snap(baseX - w * 0.08, 1), _snap(baseY - h * 0.44, 1));
    ctx.lineTo(_snap(baseX + w * 0.48, 1), _snap(baseY - h * 0.08, 1));
    ctx.lineTo(_snap(baseX + w * 0.22, 1), _snap(baseY + h * 0.42, 1));
    ctx.closePath();
    ctx.fill();
  } else if (type === 'frost_patch') {
    const w = tileW * (0.12 + scale * 0.24);
    const h = tileH * (0.10 + scale * 0.18);
    ctx.fillStyle = `rgba(${_clampByte(188 + tone * 22)},${_clampByte(210 + tone * 18)},${_clampByte(228 + tone * 16)},0.85)`;
    ctx.beginPath();
    _ellipse(ctx, baseX, baseY, w, h, 0, 0, Math.PI * 2);
    ctx.fill();
  } else if (type === 'flower_patch') {
    const petalR = Math.max(1, tileH * (0.05 + scale * 0.09));
    const spread = Math.max(1, tileW * (0.04 + scale * 0.10));
    ctx.fillStyle = _rgb(flower, 0.84);
    for (let i = 0; i < 4; i += 1) {
      const a = (Math.PI * 2 * i) / 4;
      ctx.beginPath();
      _ellipse(
        ctx,
        baseX + Math.cos(a) * spread,
        baseY + Math.sin(a) * spread * 0.75,
        petalR,
        petalR * 0.82,
        0,
        0,
        Math.PI * 2,
      );
      ctx.fill();
    }
    ctx.fillStyle = 'rgba(245,222,112,0.82)';
    ctx.beginPath();
    _ellipse(ctx, baseX, baseY, petalR * 0.58, petalR * 0.58, 0, 0, Math.PI * 2);
    ctx.fill();
  } else if (type === 'reed') {
    const h = tileH * (0.18 + scale * 0.42);
    const w = tileW * 0.03;
    ctx.strokeStyle = _rgb(grass, 0.86);
    ctx.lineWidth = Math.max(1, w);
    for (let i = -1; i <= 1; i += 1) {
      ctx.beginPath();
      ctx.moveTo(_snap(baseX + i * tileW * 0.04, 1), _snap(baseY + tileH * 0.06, 1));
      ctx.lineTo(_snap(baseX + i * tileW * 0.02 + tileW * 0.03, 1), _snap(baseY - h, 1));
      ctx.stroke();
    }
  } else {
    const isLeaf = type === 'leaf_litter' || type === 'moss_patch';
    const color = isLeaf ? grass : dry;
    const widthMul = type === 'moss_patch' ? 0.28 : 0.22;
    const heightMul = type === 'moss_patch' ? 0.16 : 0.12;
    ctx.fillStyle = _rgb(color, 0.82);
    ctx.beginPath();
    _ellipse(
      ctx,
      baseX,
      baseY,
      tileW * (widthMul + scale * 0.12),
      tileH * (heightMul + scale * 0.08),
      0,
      0,
      Math.PI * 2,
    );
    ctx.fill();
    if (!isLeaf) {
      ctx.strokeStyle = _rgb(_shade(color, 14), 0.90);
      ctx.lineWidth = Math.max(1, tileW * 0.03);
      ctx.beginPath();
      ctx.moveTo(_snap(baseX - tileW * 0.04, 1), _snap(baseY + tileH * 0.02, 1));
      ctx.lineTo(_snap(baseX, 1), _snap(baseY - tileH * (0.08 + scale * 0.16), 1));
      ctx.lineTo(_snap(baseX + tileW * 0.04, 1), _snap(baseY + tileH * 0.02, 1));
      ctx.stroke();
    }
  }

  ctx.restore();
}

export function _drawDimetricMountainGlyph(ctx, cx, cy, tileW, tileH, fogLevel, mode, tx, ty, variant = null) {
  const fogMul = fogLevel === 1 ? 0.62 : 1.0;
  const noise = _terrainNoise(tx * 1.07, ty * 0.73, 7721);
  const v = variant && (variant.kind === 'mountain' || variant.kind === 'mountain_large')
    ? variant
    : resolveDimetricNatureVariant({ kind: mode === 'large' ? 'mountain_large' : 'mountain', tx, ty, fogLevel });
  const varScale = Number.isFinite(v?.scale) ? Math.max(0.88, Math.min(1.55, Number(v.scale))) : 1.0;
  const scale = (mode === 'large' ? 1.3 : 1.0) * (0.94 + noise * 0.2) * varScale;
  const skew = Number.isFinite(v?.skew) ? Math.max(-0.16, Math.min(0.16, Number(v.skew))) : 0;
  const tint = Number.isFinite(v?.tint) ? Math.max(-0.18, Math.min(0.18, Number(v.tint))) : 0;
  const baseY = cy + tileH * 0.56 * scale;
  const halfBase = tileW * 0.42 * scale;
  const skewPx = tileW * skew * 0.62;
  const apexY = cy - tileH * 1.28 * scale;
  const apexX = cx + skewPx * 0.45;
  const baseLeftX = cx - halfBase + skewPx;
  const baseRightX = cx + halfBase + skewPx;

  ctx.save();
  ctx.fillStyle = `rgb(${Math.round((78 + tint * 22) * fogMul)},${Math.round((88 + tint * 20) * fogMul)},${Math.round((102 + tint * 18) * fogMul)})`;
  ctx.beginPath();
  ctx.moveTo(_snap(baseLeftX, 1), _snap(baseY, 1));
  ctx.lineTo(_snap(apexX, 1), _snap(apexY, 1));
  ctx.lineTo(_snap(baseRightX, 1), _snap(baseY, 1));
  ctx.closePath();
  ctx.fill();

  ctx.fillStyle = `rgb(${Math.round((142 + tint * 16) * fogMul)},${Math.round((154 + tint * 14) * fogMul)},${Math.round((168 + tint * 12) * fogMul)})`;
  ctx.beginPath();
  ctx.moveTo(_snap(baseLeftX, 1), _snap(baseY, 1));
  ctx.lineTo(_snap(apexX, 1), _snap(apexY, 1));
  ctx.lineTo(_snap(baseLeftX + halfBase * 0.82, 1), _snap(baseY, 1));
  ctx.closePath();
  ctx.fill();

  ctx.fillStyle = `rgb(${Math.round((56 + tint * 14) * fogMul)},${Math.round((64 + tint * 12) * fogMul)},${Math.round((76 + tint * 10) * fogMul)})`;
  ctx.beginPath();
  ctx.moveTo(_snap(apexX + halfBase * 0.05, 1), _snap(baseY, 1));
  ctx.lineTo(_snap(apexX, 1), _snap(apexY, 1));
  ctx.lineTo(_snap(baseRightX, 1), _snap(baseY, 1));
  ctx.closePath();
  ctx.fill();

  const snowAlpha = Math.max(0, Math.min(0.78, Number.isFinite(v?.snow) ? Number(v.snow) : 0.36));
  if (snowAlpha > 0.03 && fogLevel > 0) {
    const alpha = Math.max(0.14, Math.min(0.72, (fogLevel === 1 ? 0.50 : 0.78) * snowAlpha));
    ctx.fillStyle = `rgba(236,244,255,${alpha.toFixed(3)})`;
    ctx.beginPath();
    ctx.moveTo(_snap(apexX - halfBase * 0.10, 1), _snap(apexY + tileH * 0.34 * scale, 1));
    ctx.lineTo(_snap(apexX, 1), _snap(apexY, 1));
    ctx.lineTo(_snap(apexX + halfBase * 0.16, 1), _snap(apexY + tileH * 0.26 * scale, 1));
    ctx.closePath();
    ctx.fill();
  }
  ctx.restore();
}

export function _drawDimetricPropBillboard(ctx, options = {}) {
  if (options?.kind !== 'FOREST') return false;
  return drawDimetricTreeBillboard(ctx, options);
}
