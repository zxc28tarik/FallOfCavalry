import * as CONST from '../constants.js';
import { TERRAIN as MAP_TERRAIN } from '../world/map-data.js';
import { drawMainGroundRegion } from '../rendering/main-ground-texture.js';
import { _lt, _ellipse, _snap } from './world-render-primitives.js';

export function mbGroundTile(ctx, px, py, T, _biome, txArg, tyArg) {
  const tx = Number.isFinite(txArg) ? txArg : Math.floor(px / T);
  const ty = Number.isFinite(tyArg) ? tyArg : Math.floor(py / T);
  drawMainGroundRegion(ctx, px, py, T, T, '#365b22', tx * T, ty * T);
}

export function terrainIdToBiome(terrainId) {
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
export function _factionData(fid) { return _FACTION[fid] || _FACTION.bandit; }
/** Draw faction-specific heraldic symbol at (cx,cy) with given size. */
export function _drawFactionSymbol(ctx, fid, cx, cy, sz) {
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
export function _drawCavalrySilhouette(ctx, x, y, s, horseC, riderC) {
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

export function _mbLabel(ctx, cx, cy, text, zoom, color='rgba(255,248,200,0.95)') {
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
export function mbForestTile(ctx, px, py, T, fogLevel, txArg, tyArg) {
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
export function mbMountainTile(ctx, px, py, T, fogLevel, txArg, tyArg, _mode = 'normal') {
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
