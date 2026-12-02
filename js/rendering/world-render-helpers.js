import * as CONST from '../constants.js';
import { TERRAIN as MAP_TERRAIN } from '../world/map-data.js';
import { resolveDimetricNatureVariant } from '../rendering/dimetric/nature-layer.js';
import { drawMainGroundRegion } from '../rendering/main-ground-texture.js';
import { drawDimetricTreeBillboard } from '../rendering/dimetric/tree-billboard-assets.js';

// ══════════════════════════════════════════════════════════════════════════
// Mount & Blade style overworld helpers (module scope)
// ══════════════════════════════════════════════════════════════════════════

function _dk(hex, amt = 0.44) {
  try {
    const c = parseInt(hex.replace('#',''), 16);
    const f = 1 - amt;
    return `rgb(${Math.round((c>>16)*f)},${Math.round(((c>>8)&0xff)*f)},${Math.round((c&0xff)*f)})`;
  } catch { return '#333'; }
}

function _lt(hex, amt = 0.30) {
  try {
    const c = parseInt(hex.replace('#',''), 16);
    const r = Math.min(255, Math.round((c>>16) + 255*amt));
    const g = Math.min(255, Math.round(((c>>8)&0xff) + 255*amt));
    const b = Math.min(255, Math.round((c&0xff) + 255*amt));
    return `rgb(${r},${g},${b})`;
  } catch { return '#ccc'; }
}

function _ellipse(ctx, x, y, radiusX, radiusY, rotation, startAngle, endAngle) {
  if (typeof ctx.ellipse === 'function') {
    ctx.ellipse(x, y, radiusX, radiusY, rotation, startAngle, endAngle);
    return;
  }
  if (typeof ctx.arc === 'function') {
    ctx.arc(x, y, Math.max(radiusX, radiusY), startAngle, endAngle);
  }
}

function _snap(v, step = 1) {
  return Math.round(v / step) * step;
}

function _terrainNoise(x, y, seed = 0) {
  const n = Math.sin((x * 12.9898) + (y * 78.233) + seed * 31.337) * 43758.5453;
  return n - Math.floor(n);
}

function _clampByte(v) {
  return Math.max(0, Math.min(255, Math.round(v)));
}

function _rgb(rgb, alpha = 1) {
  const r = _clampByte(rgb[0]);
  const g = _clampByte(rgb[1]);
  const b = _clampByte(rgb[2]);
  if (alpha >= 0.999) return `rgb(${r},${g},${b})`;
  return `rgba(${r},${g},${b},${Math.max(0, Math.min(1, alpha)).toFixed(3)})`;
}

function _shade(rgb, delta) {
  return [
    _clampByte(rgb[0] + delta),
    _clampByte(rgb[1] + delta),
    _clampByte(rgb[2] + delta),
  ];
}

function mbGroundTile(ctx, px, py, T, _biome, txArg, tyArg) {
  const tx = Number.isFinite(txArg) ? txArg : Math.floor(px / T);
  const ty = Number.isFinite(tyArg) ? tyArg : Math.floor(py / T);
  drawMainGroundRegion(ctx, px, py, T, T, '#365b22', tx * T, ty * T);
}

function terrainIdToBiome(terrainId) {
  switch (terrainId) {
    case MAP_TERRAIN.WATER: return CONST.BIOME.SEA;
    case MAP_TERRAIN.SHORE: return CONST.BIOME.SHORE;
    case MAP_TERRAIN.FOREST: return CONST.BIOME.FOREST;
    case MAP_TERRAIN.MOUNTAIN: return CONST.BIOME.MOUNTAIN;
    case MAP_TERRAIN.SNOW: return CONST.BIOME.SNOW;
    case MAP_TERRAIN.GRASS:
    default:
      return CONST.BIOME.PLAINS;
  }
}

// ─── Faction data: [primaryColor, secondaryColor, shadowColor] ───────────
const _FACTION = {
  ottoman:      ['#CC1520', '#FFFFFF', '#7a000d'],
  hre:          ['#FFD700', '#1a1a1a', '#a08a00'],
  polish:       ['#CC0033', '#FFFFFF', '#880022'],
  spanish:      ['#AA151B', '#F1BF00', '#770010'],
  venice:       ['#003399', '#C6A227', '#001860'],
  russia:       ['#9BA978', '#2F3D24', '#5e6a44'],
  france:       ['#597AA8', '#F0E7C0', '#2f4c78'],
  england:      ['#8FA45F', '#F4E7C0', '#566a36'],
  sweden:       ['#D7A544', '#1b4f90', '#94702a'],
  portugal:     ['#6FA15F', '#F7E7B0', '#44693a'],
  denmark:      ['#C66F50', '#F4E6C8', '#833d2d'],
  safavid:      ['#4F9B84', '#F1D58A', '#286252'],
  bandit:       ['#3a0f0f', '#cccccc', '#200a0a'],
  free_company: ['#1a4a8a', '#e8c44c', '#0a2050'],
  aurelian:     ['#7a1818', '#d4af37', '#400808'],
  valen:        ['#1e3d5e', '#c0a860', '#0a1e30'],
  broken:       ['#3d2610', '#c87828', '#1a1005'],
};
function _factionData(fid) { return _FACTION[fid] || _FACTION.bandit; }
/** Draw faction-specific heraldic symbol at (cx,cy) with given size. */
function _drawFactionSymbol(ctx, fid, cx, cy, sz) {
  const [prim, sec] = _factionData(fid);
  const sym = { ottoman:'crescent', hre:'eagle', polish:'eaglePL',
                spanish:'cross', venice:'lion', russia:'eagle',
                france:'cross', england:'cross', sweden:'cross',
                portugal:'cross', denmark:'cross', safavid:'crescent',
                bandit:'skull' }[fid] || 'wolf';
  ctx.save();
  ctx.lineCap = 'round'; ctx.lineJoin = 'round';

  if (sym === 'crescent') {
    // Ottoman: white crescent + star
    ctx.fillStyle = sec;
    ctx.beginPath(); ctx.arc(cx, cy, sz*0.40, 0, Math.PI*2); ctx.fill();
    ctx.fillStyle = prim;
    ctx.beginPath(); ctx.arc(cx+sz*0.17, cy-sz*0.07, sz*0.31, 0, Math.PI*2); ctx.fill();
    ctx.fillStyle = sec;
    const sa = sz*0.12;
    ctx.beginPath();
    for (let i=0;i<5;i++){const a=(i*4*Math.PI/5)-Math.PI/2;const x=cx+sz*0.50+Math.cos(a)*sa;const y=cy-sz*0.17+Math.sin(a)*sa;i===0?ctx.moveTo(x,y):ctx.lineTo(x,y);}
    ctx.closePath(); ctx.fill();

  } else if (sym === 'eagle' || sym === 'eaglePL') {
    // HRE / Polish: eagle silhouette
    ctx.strokeStyle = sec; ctx.lineWidth = sz*0.09;
    ctx.beginPath();
    ctx.moveTo(cx-sz*0.46, cy+sz*0.06);
    ctx.quadraticCurveTo(cx-sz*0.20, cy-sz*0.30, cx, cy-sz*0.02);
    ctx.quadraticCurveTo(cx+sz*0.20, cy-sz*0.30, cx+sz*0.46, cy+sz*0.06);
    ctx.stroke();
    ctx.fillStyle = sec;
    ctx.beginPath(); _ellipse(ctx, cx, cy+sz*0.08, sz*0.10, sz*0.20, 0, 0, Math.PI*2); ctx.fill();
    ctx.beginPath(); ctx.arc(cx, cy-sz*0.12, sz*0.09, 0, Math.PI*2); ctx.fill();
    if (sym === 'eaglePL') {
      ctx.strokeStyle = '#FFD700'; ctx.lineWidth = sz*0.07;
      ctx.beginPath(); ctx.arc(cx, cy-sz*0.21, sz*0.12, Math.PI, Math.PI*2); ctx.stroke();
    }

  } else if (sym === 'cross') {
    // Spanish: bold cross
    ctx.fillStyle = sec;
    ctx.fillRect(cx-sz*0.08, cy-sz*0.40, sz*0.16, sz*0.80);
    ctx.fillRect(cx-sz*0.36, cy-sz*0.12, sz*0.72, sz*0.16);

  } else if (sym === 'lion') {
    // Venice: lion head
    ctx.fillStyle = sec;
    ctx.beginPath(); _ellipse(ctx, cx, cy+sz*0.06, sz*0.26, sz*0.18, 0, 0, Math.PI*2); ctx.fill();
    ctx.beginPath(); ctx.arc(cx+sz*0.20, cy-sz*0.10, sz*0.15, 0, Math.PI*2); ctx.fill();
    ctx.strokeStyle = sec; ctx.lineWidth = sz*0.10;
    ctx.beginPath(); ctx.arc(cx+sz*0.20, cy-sz*0.10, sz*0.24, 2.8, 0.4); ctx.stroke();

  } else if (sym === 'skull') {
    // Bandit: skull
    ctx.fillStyle = sec;
    ctx.beginPath(); _ellipse(ctx, cx, cy-sz*0.05, sz*0.30, sz*0.28, 0, 0, Math.PI*2); ctx.fill();
    ctx.fillStyle = prim;
    ctx.beginPath(); ctx.arc(cx-sz*0.12, cy-sz*0.07, sz*0.09, 0, Math.PI*2); ctx.fill();
    ctx.beginPath(); ctx.arc(cx+sz*0.12, cy-sz*0.07, sz*0.09, 0, Math.PI*2); ctx.fill();
    ctx.fillStyle = sec;
    for (let i=0;i<3;i++) ctx.fillRect(cx-sz*0.19+i*sz*0.19, cy+sz*0.14, sz*0.12, sz*0.16);

  } else {
    // Wolf head (all player factions)
    ctx.fillStyle = sec;
    ctx.beginPath();
    ctx.moveTo(cx-sz*0.42, cy+sz*0.10);
    ctx.lineTo(cx-sz*0.28, cy-sz*0.16);
    ctx.lineTo(cx-sz*0.08, cy-sz*0.11);
    ctx.lineTo(cx+sz*0.08, cy-sz*0.11);
    ctx.lineTo(cx+sz*0.28, cy-sz*0.16);
    ctx.lineTo(cx+sz*0.42, cy+sz*0.10);
    ctx.lineTo(cx+sz*0.25, cy+sz*0.26);
    ctx.lineTo(cx,         cy+sz*0.20);
    ctx.lineTo(cx-sz*0.25, cy+sz*0.26);
    ctx.closePath(); ctx.fill();
    // Ears
    ctx.beginPath();
    ctx.moveTo(cx-sz*0.28,cy-sz*0.16); ctx.lineTo(cx-sz*0.38,cy-sz*0.40); ctx.lineTo(cx-sz*0.14,cy-sz*0.20); ctx.closePath(); ctx.fill();
    ctx.beginPath();
    ctx.moveTo(cx+sz*0.28,cy-sz*0.16); ctx.lineTo(cx+sz*0.38,cy-sz*0.40); ctx.lineTo(cx+sz*0.14,cy-sz*0.20); ctx.closePath(); ctx.fill();
    // Eyes (faction primary color)
    ctx.fillStyle = prim;
    ctx.beginPath(); ctx.arc(cx-sz*0.14, cy+sz*0.01, sz*0.065, 0, Math.PI*2); ctx.fill();
    ctx.beginPath(); ctx.arc(cx+sz*0.14, cy+sz*0.01, sz*0.065, 0, Math.PI*2); ctx.fill();
  }
  ctx.restore();
}

/** Draw a single cavalry silhouette. */
function _drawCavalrySilhouette(ctx, x, y, s, horseC, riderC) {
  // Shadow
  ctx.fillStyle = 'rgba(0,0,0,0.18)';
  ctx.beginPath(); _ellipse(ctx, x+s*0.06, y+s*0.17, s*0.30, s*0.09, 0, 0, Math.PI*2); ctx.fill();
  // Horse body
  ctx.fillStyle = horseC;
  ctx.beginPath(); _ellipse(ctx, x, y+s*0.05, s*0.24, s*0.10, -0.12, 0, Math.PI*2); ctx.fill();
  ctx.beginPath(); _ellipse(ctx, x+s*0.22, y-s*0.03, s*0.09, s*0.07, 0.50, 0, Math.PI*2); ctx.fill();
  ctx.strokeStyle = horseC; ctx.lineWidth = s*0.040; ctx.lineCap = 'round';
  [-s*0.14, s*0.02].forEach(lx => {
    ctx.beginPath(); ctx.moveTo(x+lx, y+s*0.12); ctx.lineTo(x+lx-s*0.03, y+s*0.19); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(x+lx+s*0.08, y+s*0.11); ctx.lineTo(x+lx+s*0.11, y+s*0.19); ctx.stroke();
  });
  // Rider torso
  ctx.fillStyle = riderC;
  ctx.beginPath(); _ellipse(ctx, x+s*0.04, y-s*0.06, s*0.07, s*0.10, 0.12, 0, Math.PI*2); ctx.fill();
  // Helmet/head
  ctx.beginPath(); ctx.arc(x+s*0.06, y-s*0.17, s*0.065, 0, Math.PI*2); ctx.fill();
  // Spear
  ctx.strokeStyle = _lt(riderC, 0.15); ctx.lineWidth = s*0.022;
  ctx.beginPath(); ctx.moveTo(x+s*0.10, y-s*0.10); ctx.lineTo(x+s*0.20, y-s*0.34); ctx.stroke();
}

function _mbLabel(ctx, cx, cy, text, zoom, color='rgba(255,248,200,0.95)') {
  if (!text) return;
  const fs = Math.max(8, Math.round(10 / zoom));
  ctx.save();
  ctx.font = `bold ${fs}px 'Cinzel', serif`;
  ctx.textAlign = 'center';
  const tw = ctx.measureText(text).width;
  const pad = fs * 0.4;
  ctx.fillStyle = 'rgba(0,0,0,0.62)';
  ctx.beginPath();
  const rx = cx - tw/2 - pad, ry = cy - fs - pad*0.5, rw = tw+pad*2, rh = fs+pad;
  const r = fs*0.3;
  ctx.moveTo(rx+r,ry); ctx.lineTo(rx+rw-r,ry); ctx.arcTo(rx+rw,ry,rx+rw,ry+r,r);
  ctx.lineTo(rx+rw,ry+rh-r); ctx.arcTo(rx+rw,ry+rh,rx+rw-r,ry+rh,r);
  ctx.lineTo(rx+r,ry+rh); ctx.arcTo(rx,ry+rh,rx,ry+rh-r,r);
  ctx.lineTo(rx,ry+r); ctx.arcTo(rx,ry,rx+r,ry,r); ctx.closePath(); ctx.fill();
  ctx.fillStyle='rgba(0,0,0,0.72)'; ctx.fillText(text,cx+0.5,cy+0.5);
  ctx.fillStyle=color; ctx.fillText(text,cx,cy);
  ctx.restore();
}

/** Forest tile: fewer, clearer conifers with crisp shading. */
function mbForestTile(ctx, px, py, T, fogLevel, txArg, tyArg) {
  const f = fogLevel === 1 ? 0.58 : 1.0;
  const tx = Number.isFinite(txArg) ? txArg : Math.floor(px / T);
  const ty = Number.isFinite(tyArg) ? tyArg : Math.floor(py / T);

  const rand = (seed) => {
    const n = Math.sin((tx * 12.9898) + (ty * 78.233) + seed * 37.719) * 43758.5453;
    return n - Math.floor(n);
  };

  ctx.save();
  ctx.beginPath();
  ctx.rect(px, py, T, T);
  ctx.clip();

  ctx.fillStyle = `rgba(${Math.round(20 * f)},${Math.round(34 * f)},${Math.round(16 * f)},0.20)`;
  ctx.fillRect(px, py, T, T);

  const count = 2 + Math.floor(rand(1) * 3);
  const trees = [];
  for (let i = 0; i < count; i++) {
    trees.push({
      cx: _snap(px + T * (0.16 + rand(10 + i * 3) * 0.68), 1),
      cy: _snap(py + T * (0.22 + rand(11 + i * 3) * 0.62), 1),
      s: T * (0.29 + rand(12 + i * 3) * 0.13),
    });
  }
  trees.sort((a, b) => a.cy - b.cy);

  for (const tree of trees) {
    const cx = tree.cx;
    const cy = tree.cy;
    const s = tree.s;

    ctx.fillStyle = `rgba(0,0,0,${0.18 * f})`;
    ctx.beginPath();
    _ellipse(ctx, cx + s * 0.10, cy + s * 0.38, s * 0.50, s * 0.15, 0, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = `rgb(${Math.round(70 * f)},${Math.round(48 * f)},${Math.round(28 * f)})`;
    ctx.fillRect(_snap(cx - s * 0.07, 1), _snap(cy + s * 0.02, 1), _snap(s * 0.14, 1), _snap(s * 0.42, 1));

    const tiers = [
      { y: 0.03, w: 0.44, h: 0.33 },
      { y: -0.22, w: 0.34, h: 0.30 },
      { y: -0.43, w: 0.25, h: 0.26 },
    ];

    for (let j = 0; j < tiers.length; j++) {
      const t = tiers[j];
      const y = _snap(cy + s * t.y, 1);
      const w = _snap(s * t.w, 1);
      const h = _snap(s * t.h, 1);

      ctx.fillStyle = `rgb(${Math.round((20 + j * 5) * f)},${Math.round((56 + j * 7) * f)},${Math.round((24 + j * 6) * f)})`;
      ctx.beginPath();
      ctx.moveTo(_snap(cx, 1), _snap(y - h, 1));
      ctx.lineTo(_snap(cx + w, 1), _snap(y + h * 0.10, 1));
      ctx.lineTo(_snap(cx - w, 1), _snap(y + h * 0.10, 1));
      ctx.closePath();
      ctx.fill();

      ctx.fillStyle = `rgba(${Math.round((78 + j * 7) * f)},${Math.round((122 + j * 9) * f)},${Math.round((66 + j * 7) * f)},0.56)`;
      ctx.beginPath();
      ctx.moveTo(_snap(cx - w * 0.68, 1), _snap(y + h * 0.02, 1));
      ctx.lineTo(_snap(cx - w * 0.10, 1), _snap(y - h * 0.40, 1));
      ctx.lineTo(_snap(cx - w * 0.02, 1), _snap(y + h * 0.04, 1));
      ctx.closePath();
      ctx.fill();
    }
  }

  if (rand(77) > 0.58) {
    const bx = _snap(px + T * (0.14 + rand(78) * 0.62), 1);
    const by = _snap(py + T * (0.66 + rand(79) * 0.20), 1);
    const br = T * (0.06 + rand(80) * 0.05);
    ctx.fillStyle = `rgb(${Math.round(42 * f)},${Math.round(80 * f)},${Math.round(33 * f)})`;
    ctx.beginPath(); ctx.arc(bx, by, br, 0, Math.PI * 2); ctx.fill();
  }

  ctx.restore();
}

/** Mountain tile: sharper ridge silhouette and rock contrast. */
function mbMountainTile(ctx, px, py, T, fogLevel, txArg, tyArg, _mode = 'normal') {
  const f = fogLevel === 1 ? 0.58 : 1.0;
  const tx = Number.isFinite(txArg) ? txArg : Math.floor(px / T);
  const ty = Number.isFinite(tyArg) ? tyArg : Math.floor(py / T);

  const rand = (seed) => {
    const n = Math.sin((tx * 19.117) + (ty * 61.731) + seed * 23.171) * 37158.5453;
    return n - Math.floor(n);
  };
  const sx = (v) => _snap(v, 1);

  ctx.save();
  const base = py + T * 1.04;
  const jitter = (seed, mag) => (rand(seed) - 0.5) * mag * T;

  const ridge = [
    [sx(px + T * 0.02), sx(base)],
    [sx(px + T * 0.16), sx(py + T * 0.66 + jitter(5, 0.06))],
    [sx(px + T * 0.29), sx(py + T * 0.24 + jitter(6, 0.05))],
    [sx(px + T * 0.41), sx(py + T * 0.48 + jitter(7, 0.05))],
    [sx(px + T * 0.55), sx(py + T * -0.12 + jitter(8, 0.04))],
    [sx(px + T * 0.68), sx(py + T * 0.34 + jitter(9, 0.05))],
    [sx(px + T * 0.83), sx(py + T * 0.12 + jitter(10, 0.05))],
    [sx(px + T * 0.98), sx(base)],
  ];

  let apexIndex = 1;
  for (let i = 2; i < ridge.length - 1; i++) {
    if (ridge[i][1] < ridge[apexIndex][1]) apexIndex = i;
  }

  ctx.fillStyle = `rgb(${Math.round(82 * f)},${Math.round(88 * f)},${Math.round(99 * f)})`;
  ctx.beginPath();
  ctx.moveTo(ridge[0][0], ridge[0][1]);
  for (let i = 1; i < ridge.length; i++) ctx.lineTo(ridge[i][0], ridge[i][1]);
  ctx.closePath();
  ctx.fill();

  const apex = ridge[apexIndex];
  const leftRef = ridge[Math.max(1, apexIndex - 1)];
  const rightRef = ridge[Math.min(ridge.length - 2, apexIndex + 1)];
  const midBase = [sx(px + T * 0.58), sx(base)];

  ctx.fillStyle = `rgb(${Math.round(154 * f)},${Math.round(162 * f)},${Math.round(175 * f)})`;
  ctx.beginPath();
  ctx.moveTo(apex[0], apex[1]);
  ctx.lineTo(leftRef[0], leftRef[1]);
  ctx.lineTo(sx(px + T * 0.12), sx(base));
  ctx.lineTo(midBase[0], midBase[1]);
  ctx.closePath();
  ctx.fill();

  ctx.fillStyle = `rgb(${Math.round(56 * f)},${Math.round(62 * f)},${Math.round(72 * f)})`;
  ctx.beginPath();
  ctx.moveTo(apex[0], apex[1]);
  ctx.lineTo(rightRef[0], rightRef[1]);
  ctx.lineTo(sx(px + T * 0.92), sx(base));
  ctx.lineTo(midBase[0], midBase[1]);
  ctx.closePath();
  ctx.fill();

  if (rand(21) > 0.52) {
    const sx0 = sx(px + T * (0.70 + rand(22) * 0.12));
    const sy0 = sx(py + T * (0.18 + rand(23) * 0.10));
    const bw = T * (0.14 + rand(24) * 0.06);
    ctx.fillStyle = `rgb(${Math.round(72 * f)},${Math.round(78 * f)},${Math.round(89 * f)})`;
    ctx.beginPath();
    ctx.moveTo(sx0 - bw, base);
    ctx.lineTo(sx0 - bw * 0.18, sy0);
    ctx.lineTo(sx0 + bw * 0.86, base);
    ctx.closePath();
    ctx.fill();
  }

  ctx.strokeStyle = `rgba(${Math.round(42 * f)},${Math.round(48 * f)},${Math.round(58 * f)},0.82)`;
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.moveTo(apex[0], apex[1]);
  ctx.lineTo(sx(apex[0] - T * 0.05), sx(apex[1] + T * 0.20));
  ctx.lineTo(sx(apex[0] + T * 0.02), sx(apex[1] + T * 0.35));
  ctx.stroke();

  if (fogLevel === 2) {
    ctx.fillStyle = 'rgba(238,245,255,0.84)';
    ctx.beginPath();
    ctx.moveTo(sx(apex[0] - T * 0.12), sx(apex[1] + T * 0.16));
    ctx.lineTo(apex[0], apex[1]);
    ctx.lineTo(sx(apex[0] + T * 0.15), sx(apex[1] + T * 0.14));
    ctx.lineTo(sx(apex[0] + T * 0.03), sx(apex[1] + T * 0.22));
    ctx.lineTo(sx(apex[0] - T * 0.08), sx(apex[1] + T * 0.22));
    ctx.closePath();
    ctx.fill();
  }

  ctx.fillStyle = `rgba(0,0,0,${0.14 * f})`;
  ctx.beginPath();
  _ellipse(ctx, px + T * 0.58, py + T * 1.02, T * 0.52, T * 0.13, 0, 0, Math.PI * 2);
  ctx.fill();

  ctx.restore();
}

function _drawScreenDiamond(ctx, cx, cy, halfW, halfH) {
  ctx.beginPath();
  ctx.moveTo(cx, cy - halfH);
  ctx.lineTo(cx + halfW, cy);
  ctx.lineTo(cx, cy + halfH);
  ctx.lineTo(cx - halfW, cy);
  ctx.closePath();
}

function _worldToTileCoord(worldCoord, tileSize) {
  const safeTileSize = Math.max(1, Number.isFinite(tileSize) ? tileSize : 32);
  return (Number.isFinite(worldCoord) ? worldCoord : 0) / safeTileSize - 0.5;
}

function _rectsOverlap(a, b) {
  if (!a || !b) return false;
  return a.x < b.x + b.w
    && a.x + a.w > b.x
    && a.y < b.y + b.h
    && a.y + a.h > b.y;
}

function _nowMs() {
  if (typeof performance !== 'undefined' && typeof performance.now === 'function') return performance.now();
  return Date.now();
}

const _DIMETRIC_LOD_ORDER = Object.freeze(['full', 'reduced']);

function _getDimetricLodLevel(zoom) {
  const z = Number.isFinite(zoom) ? Number(zoom) : 1;
  if (z >= 0.60) return 'full';
  return 'reduced';
}

function _applyDimetricLodBias(baseLod, bias = 0) {
  const baseIdx = _DIMETRIC_LOD_ORDER.indexOf(baseLod);
  const safeBase = baseIdx >= 0 ? baseIdx : 0;
  const safeBias = Math.max(0, Math.floor(Number.isFinite(bias) ? bias : 0));
  const idx = Math.max(0, Math.min(_DIMETRIC_LOD_ORDER.length - 1, safeBase + safeBias));
  return _DIMETRIC_LOD_ORDER[idx];
}

function _computeVisibleTileCount(visible) {
  if (!visible) return 0;
  const spanX = Math.max(0, (Number(visible.maxX) - Number(visible.minX) + 1) || 0);
  const spanY = Math.max(0, (Number(visible.maxY) - Number(visible.minY) + 1) || 0);
  return spanX * spanY;
}

function _computeVisibleChunkCount(visible, chunkSize) {
  if (!visible) return 0;
  const safeChunk = Math.max(1, Math.floor(Number(chunkSize) || 1));
  const spanX = Math.max(0, (Number(visible.maxX) - Number(visible.minX) + 1) || 0);
  const spanY = Math.max(0, (Number(visible.maxY) - Number(visible.minY) + 1) || 0);
  return Math.ceil(spanX / safeChunk) * Math.ceil(spanY / safeChunk);
}

function _resolveAdaptiveTerrainChunkSize({
  visible,
  chunkBudget,
  baseChunkSize,
  maxChunkSize = 32,
} = {}) {
  const safeBase = Math.max(4, Math.floor(Number(baseChunkSize) || 16));
  const safeBudget = Math.max(1, Math.floor(Number(chunkBudget) || 1));
  const visibleChunks = _computeVisibleChunkCount(visible, safeBase);
  if (visibleChunks <= safeBudget) return safeBase;
  const scale = Math.max(1, Math.ceil(Math.sqrt(visibleChunks / safeBudget)));
  return Math.min(Math.max(safeBase, Math.floor(Number(maxChunkSize) || 32)), safeBase * scale);
}

function _resolveDimetricOverviewStride({
  zoom,
  visibleTileCount,
  visibleChunkCount,
  chunkBudget,
  previousStride = 0,
} = {}) {
  const safeZoom = Number.isFinite(zoom) ? Number(zoom) : 1;
  const safeVisible = Math.max(0, Math.floor(Number(visibleTileCount) || 0));
  const safeChunks = Math.max(0, Math.floor(Number(visibleChunkCount) || 0));
  const safeBudget = Math.max(1, Math.floor(Number(chunkBudget) || 1));
  const wasOverview = Math.max(0, Math.floor(Number(previousStride) || 0)) > 1;
  const overChunkBudget = safeChunks > (safeBudget * (wasOverview ? 2.0 : 2.6));
  const overTileBudget = safeVisible > (wasOverview ? 220000 : 300000);
  const forcedByZoom = safeZoom <= (wasOverview ? 0.18 : 0.14);
  if (!forcedByZoom && !overChunkBudget && !overTileBudget) return 1;
  const targetCells = safeZoom <= 0.08
    ? 3800
    : safeZoom <= 0.12
      ? 5600
      : safeZoom <= 0.18
        ? 7600
        : 9200;
  return Math.max(2, Math.ceil(Math.sqrt(Math.max(1, safeVisible) / targetCells)));
}

function _drawDimetricForestGlyph(ctx, cx, cy, tileW, tileH, fogLevel, tx, ty, variant = null) {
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

function _drawDimetricGroundDecalGlyph(ctx, cx, cy, tileW, tileH, fogLevel, decal = null) {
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

function _drawDimetricMountainGlyph(ctx, cx, cy, tileW, tileH, fogLevel, mode, tx, ty, variant = null) {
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

function _drawDimetricPropBillboard(ctx, options = {}) {
  if (options?.kind !== 'FOREST') return false;
  return drawDimetricTreeBillboard(ctx, options);
}

export { _dk, _lt, _ellipse, _snap, _terrainNoise, mbGroundTile, terrainIdToBiome, _factionData, _drawFactionSymbol, _drawCavalrySilhouette, _mbLabel, mbForestTile, mbMountainTile, _drawScreenDiamond, _worldToTileCoord, _rectsOverlap, _nowMs, _getDimetricLodLevel, _applyDimetricLodBias, _drawDimetricForestGlyph, _drawDimetricGroundDecalGlyph, _drawDimetricMountainGlyph, _drawDimetricPropBillboard };
