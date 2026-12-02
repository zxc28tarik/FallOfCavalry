import * as CONST from '../constants.js';
import * as utils from '../utils.js';
import { initializeGeneratedCityStates } from '../systems/city-state.js';
import { TERRAIN as MAP_TERRAIN } from './map-data.js';

export function placeSettlements(heightMap, terrain) {
    const all = [];
    const REF_MAP_W = 180;
    const REF_MAP_H = 120;
    const areaScale = (this.MAP_W * this.MAP_H) / (REF_MAP_W * REF_MAP_H);
    const linearScale = Math.sqrt(Math.max(0.01, areaScale));
    const spacingScale = utils.clamp(1 + Math.max(0, linearScale - 1) * 0.22, 1.0, 1.35);
    const localSpacingScale = 1 + (spacingScale - 1) * 0.6;
    const clusterRadiusScale = 1 + (spacingScale - 1) * 0.55;
    const countScale = 1 + Math.max(0, linearScale - 1) * 0.2;
    const edgePadding = Math.max(6, Math.round(6 * spacingScale * 0.7));
    const randomInset = Math.max(8, Math.round(8 * spacingScale * 0.65));

    const BASE_FACTION_CONFIG = [
      { id: CONST.FACTION.ID.OTTOMAN, cities: 6, forts: 30, villages: 100, ux: 136 / REF_MAP_W, uy: 78 / REF_MAP_H, inf: 1.52 },
      { id: CONST.FACTION.ID.RUSSIA,  cities: 5, forts: 22, villages: 92,  ux: 140 / REF_MAP_W, uy: 30 / REF_MAP_H, inf: 1.42 },
      { id: CONST.FACTION.ID.HRE,     cities: 5, forts: 20, villages: 80,  ux: 42 / REF_MAP_W,  uy: 54 / REF_MAP_H, inf: 1.22 },
      { id: CONST.FACTION.ID.FRANCE,  cities: 4, forts: 14, villages: 60,  ux: 48 / REF_MAP_W,  uy: 58 / REF_MAP_H, inf: 1.05 },
      { id: CONST.FACTION.ID.SPANISH, cities: 5, forts: 20, villages: 80,  ux: 34 / REF_MAP_W,  uy: 94 / REF_MAP_H, inf: 1.20 },
      { id: CONST.FACTION.ID.POLISH,  cities: 2, forts: 10, villages: 40,  ux: 72 / REF_MAP_W,  uy: 26 / REF_MAP_H, inf: 1.08 },
      { id: CONST.FACTION.ID.VENICE,  cities: 1, forts: 5,  villages: 20,  ux: 92 / REF_MAP_W,  uy: 96 / REF_MAP_H, inf: 0.84 },
      { id: CONST.FACTION.ID.ENGLAND, cities: 3, forts: 10, villages: 42,  ux: 28 / REF_MAP_W,  uy: 42 / REF_MAP_H, inf: 0.92 },
      { id: CONST.FACTION.ID.SWEDEN,  cities: 3, forts: 12, villages: 48,  ux: 96 / REF_MAP_W,  uy: 22 / REF_MAP_H, inf: 1.00 },
      { id: CONST.FACTION.ID.PORTUGAL, cities: 1, forts: 5, villages: 18, ux: 18 / REF_MAP_W, uy: 84 / REF_MAP_H, inf: 0.68 },
      { id: CONST.FACTION.ID.DENMARK, cities: 1, forts: 5,  villages: 20,  ux: 66 / REF_MAP_W,  uy: 34 / REF_MAP_H, inf: 0.72 },
      { id: CONST.FACTION.ID.SAFAVID, cities: 4, forts: 16, villages: 64,  ux: 156 / REF_MAP_W, uy: 74 / REF_MAP_H, inf: 1.10 },
    ];

    const scaleCount = (base, min = 1) => Math.max(min, Math.round(base * countScale));
    const allocateByWeights = (target, weights) => {
      const t = Math.max(0, Math.floor(target));
      if (!weights.length || t <= 0) return weights.map(() => 0);
      const safe = weights.map((w) => Math.max(0, Number(w) || 0));
      let sum = safe.reduce((acc, v) => acc + v, 0);
      if (sum <= 0) {
        for (let i = 0; i < safe.length; i++) safe[i] = 1;
        sum = safe.length;
      }
      const raw = safe.map((w) => (t * w) / sum);
      const out = raw.map((v) => Math.floor(v));
      const remain = t - out.reduce((acc, v) => acc + v, 0);
      if (remain > 0) {
        const order = raw
          .map((v, i) => ({ i, frac: v - out[i], w: safe[i] }))
          .sort((a, b) => (b.frac - a.frac) || (b.w - a.w) || (a.i - b.i));
        for (let k = 0; k < remain; k++) out[order[k % order.length].i] += 1;
      }
      return out;
    };
    const allocateWithMins = (target, weights, mins) => {
      let minVals = mins.map((m) => Math.max(0, Math.floor(Number(m) || 0)));
      let minSum = minVals.reduce((acc, v) => acc + v, 0);
      if (minSum > target) {
        minVals = mins.map(() => 0);
        minSum = 0;
      }
      const add = allocateByWeights(target - minSum, weights);
      return add.map((v, i) => v + minVals[i]);
    };

    const scaledFactionConfig = BASE_FACTION_CONFIG.map((fc) => ({
      id: fc.id,
      cities: scaleCount(fc.cities, 1),
      forts: scaleCount(fc.forts, 2),
      villages: scaleCount(fc.villages, 8),
      cx: Math.round(fc.ux * (this.MAP_W - 1)),
      cy: Math.round(fc.uy * (this.MAP_H - 1)),
      inf: fc.inf,
    }));

    const TARGET_SETTLEMENT_TOTAL = 800;
    const scaledFactionTotals = scaledFactionConfig.map((fc) => fc.cities + fc.forts + fc.villages);
    const targetFactionTotals = allocateByWeights(TARGET_SETTLEMENT_TOTAL, scaledFactionTotals);
    const FACTION_CONFIG = scaledFactionConfig.map((fc, idx) => {
      const [cities, forts, villages] = allocateWithMins(
        targetFactionTotals[idx],
        [fc.cities, fc.forts, fc.villages],
        [1, 1, 1],
      );
      return { ...fc, cities, forts, villages };
    });

    const settlementCountOverrides = {
      [CONST.FACTION.ID.VENICE]: { cities: 8, forts: 15, villages: 26 },
      [CONST.FACTION.ID.POLISH]: { cities: 3, forts: 15, villages: 80 },
      [CONST.FACTION.ID.PORTUGAL]: { cities: 2, forts: 6, villages: 18 },
      [CONST.FACTION.ID.DENMARK]: { cities: 2, forts: 6, villages: 18 },
    };
    for (const fc of FACTION_CONFIG) {
      const override = settlementCountOverrides[fc.id];
      if (!override) continue;
      fc.cities = override.cities;
      fc.forts = override.forts;
      fc.villages = override.villages;
    }

    const totalConfigured = FACTION_CONFIG.reduce((acc, fc) => acc + fc.cities + fc.forts + fc.villages, 0);
    const factionRatioById = new Map(
      FACTION_CONFIG.map((fc) => [fc.id, (fc.cities + fc.forts + fc.villages) / Math.max(1, totalConfigured)])
    );
    const zoneHints = {
      [CONST.FACTION.ID.PORTUGAL]: { cx: 0.12, cy: 0.66, aspect: 0.36 },
      [CONST.FACTION.ID.SPANISH]: { cx: 0.19, cy: 0.69, aspect: 1.04 },
      [CONST.FACTION.ID.FRANCE]: { cx: 0.29, cy: 0.55, aspect: 0.88 },
      [CONST.FACTION.ID.ENGLAND]: { cx: 0.21, cy: 0.38, aspect: 0.76 },
      [CONST.FACTION.ID.HRE]: { cx: 0.40, cy: 0.54, aspect: 0.86 },
      [CONST.FACTION.ID.VENICE]: { cx: 0.48, cy: 0.66, aspect: 0.36 },
      [CONST.FACTION.ID.POLISH]: { cx: 0.52, cy: 0.40, aspect: 1.28 },
      [CONST.FACTION.ID.SWEDEN]: { cx: 0.48, cy: 0.22, aspect: 0.82 },
      [CONST.FACTION.ID.DENMARK]: { cx: 0.38, cy: 0.32, aspect: 0.70 },
      [CONST.FACTION.ID.RUSSIA]: { cx: 0.74, cy: 0.28, aspect: 2.15 },
      [CONST.FACTION.ID.OTTOMAN]: { cx: 0.62, cy: 0.67, aspect: 1.72 },
      [CONST.FACTION.ID.SAFAVID]: { cx: 0.86, cy: 0.64, aspect: 0.86 },
    };
    const clamp01 = (v) => utils.clamp(v, 0, 1);
    const buildFactionZone = (fc) => {
      const ratio = utils.clamp(factionRatioById.get(fc.id) || 0.05, 0.02, 0.80);
      const hint = zoneHints[fc.id] || { cx: fc.cx / Math.max(1, this.MAP_W - 1), cy: fc.cy / Math.max(1, this.MAP_H - 1), aspect: 1.0 };
      const aspect = utils.clamp(hint.aspect || 1.0, 0.20, 4.00);

      let nw = Math.sqrt(ratio * aspect);
      let nh = ratio / Math.max(0.0001, nw);
      nw = utils.clamp(nw, 0.06, 0.95);
      nh = utils.clamp(nh, 0.06, 0.95);

      let nx = clamp01((hint.cx || 0.5) - nw * 0.5);
      let ny = clamp01((hint.cy || 0.5) - nh * 0.5);
      if (nx + nw > 1) nx = 1 - nw;
      if (ny + nh > 1) ny = 1 - nh;

      const x0 = Math.max(0, Math.min(this.MAP_W - 1, Math.floor(nx * this.MAP_W)));
      const y0 = Math.max(0, Math.min(this.MAP_H - 1, Math.floor(ny * this.MAP_H)));
      const x1 = Math.max(x0 + 1, Math.min(this.MAP_W - 1, Math.ceil((nx + nw) * this.MAP_W) - 1));
      const y1 = Math.max(y0 + 1, Math.min(this.MAP_H - 1, Math.ceil((ny + nh) * this.MAP_H) - 1));
      const cx = Math.round((x0 + x1) * 0.5);
      const cy = Math.round((y0 + y1) * 0.5);

      return { owner: fc.id, x0, y0, x1, y1, cx, cy };
    };
    const factionZones = FACTION_CONFIG.map((fc) => buildFactionZone(fc));
    const zoneByOwner = new Map(factionZones.map((z) => [z.owner, z]));
    this._lastFactionZones = factionZones.map((z) => ({
      owner: z.owner,
      x: z.x0,
      y: z.y0,
      w: Math.max(1, z.x1 - z.x0 + 1),
      h: Math.max(1, z.y1 - z.y0 + 1),
    }));

    const fcById = new Map(FACTION_CONFIG.map((fc) => [fc.id, fc]));
    const zoneScore = (x, y, zone, inf = 1) => {
      const dx = x < zone.x0 ? (zone.x0 - x) : x > zone.x1 ? (x - zone.x1) : 0;
      const dy = y < zone.y0 ? (zone.y0 - y) : y > zone.y1 ? (y - zone.y1) : 0;
      const outsideDist = Math.hypot(dx, dy);
      const spanX = Math.max(1, zone.x1 - zone.x0 + 1);
      const spanY = Math.max(1, zone.y1 - zone.y0 + 1);
      const centerDist = Math.hypot((x - zone.cx) / spanX, (y - zone.cy) / spanY);
      if (outsideDist > 0) return (outsideDist * 2.4 + centerDist * 7.0 + 2.2) / Math.max(0.5, inf);
      return (centerDist * 6.0) / Math.max(0.5, inf);
    };
    const computeTerritoryOwner = (x, y) => {
      const nx = x / Math.max(1, this.MAP_W - 1);
      const ny = y / Math.max(1, this.MAP_H - 1);

      if (ny >= 0.69 && nx >= 0.46 && nx <= 0.80) return CONST.FACTION.ID.OTTOMAN; // Arabia is Ottoman.
      if (ny >= 0.75 && nx >= 0.18 && nx <= 0.62) return CONST.FACTION.ID.OTTOMAN; // North African Ottoman belt.
      if (ny >= 0.53 && nx >= 0.78) return CONST.FACTION.ID.SAFAVID;
      if (ny <= 0.40 && nx >= 0.56) return CONST.FACTION.ID.RUSSIA;

      let best = null;
      let bestScore = Infinity;
      for (const zone of factionZones) {
        const fc = fcById.get(zone.owner);
        const score = zoneScore(x, y, zone, fc?.inf || 1);
        if (score < bestScore) {
          bestScore = score;
          best = zone.owner;
        }
      }
      return best;
    };

    const territoryOwners = new Array(this.MAP_W * this.MAP_H);
    for (let yy = 0; yy < this.MAP_H; yy++) {
      for (let xx = 0; xx < this.MAP_W; xx++) {
        territoryOwners[yy * this.MAP_W + xx] = computeTerritoryOwner(xx, yy);
      }
    }
    const terrainAt = (x, y) => {
      if (x < 0 || y < 0 || x >= this.MAP_W || y >= this.MAP_H) return MAP_TERRAIN.WATER;
      return this.terrainIdAt(terrain, y * this.MAP_W + x);
    };
    const isShoreTile = (x, y) => terrainAt(x, y) === MAP_TERRAIN.SHORE;
    const isLandTile = (x, y) => terrainAt(x, y) !== MAP_TERRAIN.WATER;

    const politicalOwnerIds = ['', ...FACTION_CONFIG.map((fc) => fc.id)];
    const politicalOwnerIndex = new Map(politicalOwnerIds.map((id, idx) => [id, idx]));
    const politicalOwnerMap = new Uint8Array(this.MAP_W * this.MAP_H);
    for (let i = 0; i < politicalOwnerMap.length; i++) {
      const owner = territoryOwners[i];
      politicalOwnerMap[i] = this.isWaterTerrainAt(terrain, i) ? 0 : (politicalOwnerIndex.get(owner) || 0);
    }
    this._lastPoliticalOwnerIds = politicalOwnerIds;
    this._lastPoliticalOwnerMap = politicalOwnerMap;
    const getTerritoryOwner = (x, y) => {
      if (x < 0 || y < 0 || x >= this.MAP_W || y >= this.MAP_H) return null;
      return territoryOwners[y * this.MAP_W + x];
    };

    const isInteriorTile = (x, y, owner, borderBuffer = 0) => {
      if (borderBuffer <= 0) return true;
      for (let dy = -borderBuffer; dy <= borderBuffer; dy++) {
        for (let dx = -borderBuffer; dx <= borderBuffer; dx++) {
          const nx = x + dx;
          const ny = y + dy;
          if (nx < 0 || ny < 0 || nx >= this.MAP_W || ny >= this.MAP_H) return false;
          if (getTerritoryOwner(nx, ny) !== owner) return false;
        }
      }
      return true;
    };

    const isGoodTile = (x, y, owner, _type, borderBuffer = 0) => {
      if (x < edgePadding || y < edgePadding || x >= this.MAP_W - edgePadding || y >= this.MAP_H - edgePadding) return false;
      if (!isLandTile(x, y)) return false;
      if (isShoreTile(x, y)) {
        const cardinals = [[1, 0], [-1, 0], [0, 1], [0, -1]];
        const landNeighbors = cardinals.filter(([dx, dy]) => {
          return isLandTile(x + dx, y + dy);
        }).length;
        if (landNeighbors < 3) return false;
      }
      if (getTerritoryOwner(x, y) !== owner) return false;
      if (!isInteriorTile(x, y, owner, borderBuffer)) return false;
      return true;
    };

    const CELL = Math.max(4, Math.round(4.5 * localSpacingScale));
    const spatialHash = new Map();
    const addToHash = (s) => {
      const k = `${Math.floor(s.x / CELL)},${Math.floor(s.y / CELL)}`;
      if (!spatialHash.has(k)) spatialHash.set(k, []);
      spatialHash.get(k).push(s);
    };

    const tooClose = (x, y, typeMinD, globalMinD, sameTypes, owner, enemyMinD = 0) => {
      const maxD = Math.max(typeMinD, globalMinD, enemyMinD);
      const cr = Math.ceil(maxD / CELL);
      const cx = Math.floor(x / CELL);
      const cy = Math.floor(y / CELL);
      for (let dy = -cr; dy <= cr; dy++) {
        for (let dx = -cr; dx <= cr; dx++) {
          const bucket = spatialHash.get(`${cx + dx},${cy + dy}`);
          if (!bucket) continue;
          for (const s of bucket) {
            const d = utils.distance(x, y, s.x, s.y);
            if (s.owner !== owner) {
              if (enemyMinD > 0 && d < enemyMinD) return true;
              continue;
            }
            if (d < (sameTypes.includes(s.type) ? typeMinD : globalMinD)) return true;
          }
        }
      }
      return false;
    };

    const CITY = CONST.SETTLEMENT.TYPE.CITY;
    const FORT = CONST.SETTLEMENT.TYPE.FORT;
    const VILLAGE = CONST.SETTLEMENT.TYPE.VILLAGE;
    const OTTOMAN = CONST.FACTION.ID.OTTOMAN;
    const HRE = CONST.FACTION.ID.HRE;
    const SPANISH = CONST.FACTION.ID.SPANISH;
    const POLISH = CONST.FACTION.ID.POLISH;
    const VENICE = CONST.FACTION.ID.VENICE;

    const factionSpreadTuning = {
      [SPANISH]: { city: 1.18, fort: 1.28, village: 1.42, radius: 1.16 },
      [VENICE]:  { city: 1.26, fort: 1.36, village: 1.60, radius: 1.30 },
    };
    const spacingBiasFor = (owner, type) => {
      const cfg = factionSpreadTuning[owner];
      if (!cfg) return 1;
      if (type === CITY) return cfg.city || 1;
      if (type === FORT) return cfg.fort || 1;
      return cfg.village || 1;
    };
    const radiusBiasFor = (owner, type) => {
      const cfg = factionSpreadTuning[owner];
      const base = cfg?.radius || 1;
      if (type === CITY) return Math.max(1, base);
      if (type === FORT) return Math.max(1, base * 1.04);
      return Math.max(1, base * 1.08);
    };
    const CORE_ANCHOR_CITY = 'city';
    const CORE_ANCHOR_INDEPENDENT_FORT = 'independent_fort';
    const coreAnchorMap = new Map();
    const ownerCoreAnchors = (owner) => {
      if (!coreAnchorMap.has(owner)) coreAnchorMap.set(owner, []);
      return coreAnchorMap.get(owner);
    };
    const addCoreAnchor = (owner, settlement, kind) => {
      if (!settlement || !kind) return;
      ownerCoreAnchors(owner).push({
        id: settlement.id,
        x: settlement.x,
        y: settlement.y,
        kind,
      });
    };
    const scaledAnchorConstraint = (constraint, factor = 1) => {
      if (!constraint) return null;
      const out = {};
      for (const [key, val] of Object.entries(constraint)) {
        if (!Number.isFinite(val)) continue;
        out[key] = Math.max(1, Math.round(val * factor));
      }
      return out;
    };
    const passesCoreAnchorConstraint = (owner, x, y, constraint, ignoreAnchorId = null) => {
      if (!constraint) return true;
      const anchors = ownerCoreAnchors(owner);
      for (const anchor of anchors) {
        if (ignoreAnchorId != null && anchor.id === ignoreAnchorId) continue;
        const minD = Number.isFinite(constraint[anchor.kind])
          ? constraint[anchor.kind]
          : Number(constraint.default || 0);
        if (!Number.isFinite(minD) || minD <= 0) continue;
        if (utils.distance(x, y, anchor.x, anchor.y) < minD) return false;
      }
      return true;
    };
    const forEachRingPoint = (cx, cy, radius, fn) => {
      const r = Math.max(0, Math.floor(radius));
      if (r === 0) {
        fn(Math.round(cx), Math.round(cy));
        return;
      }
      const ix = Math.round(cx);
      const iy = Math.round(cy);
      for (let dy = -r; dy <= r; dy++) {
        const dx = r - Math.abs(dy);
        fn(ix + dx, iy + dy);
        if (dx !== 0) fn(ix - dx, iy + dy);
      }
    };
    const buildSymmetricCandidates = (owner, count, density = 2.8, marginExtra = 0, jitter = 0.16) => {
      if (count <= 0) return [];
      const zone = zoneByOwner.get(owner);
      if (!zone) return [];
      const minX = Math.max(randomInset, zone.x0 + marginExtra);
      const maxX = Math.min(this.MAP_W - randomInset, zone.x1 - marginExtra);
      const minY = Math.max(randomInset, zone.y0 + marginExtra);
      const maxY = Math.min(this.MAP_H - randomInset, zone.y1 - marginExtra);
      if (minX > maxX || minY > maxY) return [];

      const spanX = Math.max(1, maxX - minX + 1);
      const spanY = Math.max(1, maxY - minY + 1);
      const targetCells = Math.max(count, Math.round(count * Math.max(1.2, density)));
      const aspect = spanX / Math.max(1, spanY);
      const cols = Math.max(1, Math.round(Math.sqrt(targetCells * Math.max(0.2, aspect))));
      const rows = Math.max(1, Math.ceil(targetCells / cols));
      const cellW = spanX / cols;
      const cellH = spanY / rows;
      const raw = [];
      for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
          const baseX = minX + (c + 0.5) * cellW;
          const baseY = minY + (r + 0.5) * cellH;
          const jx = (this.rand() * 2 - 1) * cellW * jitter;
          const jy = (this.rand() * 2 - 1) * cellH * jitter;
          const x = Math.round(utils.clamp(baseX + jx, minX, maxX));
          const y = Math.round(utils.clamp(baseY + jy, minY, maxY));
          raw.push({ x, y });
        }
      }

      const seen = new Set();
      const uniq = [];
      for (const p of raw) {
        const key = `${p.x},${p.y}`;
        if (seen.has(key)) continue;
        seen.add(key);
        uniq.push(p);
      }

      const q = [[], [], [], []];
      for (const p of uniq) {
        const qx = p.x < zone.cx ? 0 : 1;
        const qy = p.y < zone.cy ? 0 : 1;
        q[qx + qy * 2].push(p);
      }
      for (const bucket of q) {
        bucket.sort((a, b) => (a.y - b.y) || (a.x - b.x));
      }

      const ordered = [];
      while (q.some((bucket) => bucket.length > 0)) {
        for (let i = 0; i < q.length; i++) {
          if (q[i].length > 0) ordered.push(q[i].shift());
        }
      }
      return ordered;
    };
    const buildRadialCandidates = (anchor, count, minR, maxR) => {
      if (!anchor || count <= 0) return [];
      const out = [];
      const rings = Math.max(1, Math.ceil(Math.sqrt(count)));
      const band = Math.max(1, maxR - minR);
      const baseAngle = this.rand() * Math.PI * 2;
      for (let ring = 0; ring < rings; ring++) {
        const ringT = rings === 1 ? 0.5 : ring / Math.max(1, rings - 1);
        const radius = minR + band * (0.2 + 0.8 * ringT);
        const slots = Math.max(6, Math.ceil((count * 2.4) / rings) + ring * 2);
        for (let i = 0; i < slots; i++) {
          const angle = baseAngle + (Math.PI * 2 * i) / slots + (ring % 2 ? Math.PI / slots : 0);
          out.push({
            x: Math.round(anchor.x + Math.cos(angle) * radius),
            y: Math.round(anchor.y + Math.sin(angle) * radius),
          });
        }
      }
      return out;
    };
    const buildCityLatticeCandidates = (owner, count, marginExtra = 2) => {
      if (count <= 0) return [];
      const zone = zoneByOwner.get(owner);
      if (!zone) return [];

      const minX = Math.max(randomInset, zone.x0 + marginExtra);
      const maxX = Math.min(this.MAP_W - randomInset, zone.x1 - marginExtra);
      const minY = Math.max(randomInset, zone.y0 + marginExtra);
      const maxY = Math.min(this.MAP_H - randomInset, zone.y1 - marginExtra);
      if (minX > maxX || minY > maxY) return [];

      const spanX = Math.max(1, maxX - minX + 1);
      const spanY = Math.max(1, maxY - minY + 1);
      const aspect = spanX / Math.max(1, spanY);
      let best = null;
      for (let rows = 1; rows <= Math.max(1, count); rows++) {
        const cols = Math.ceil(count / rows);
        const gridAspect = cols / Math.max(1, rows);
        const overflow = cols * rows - count;
        const score = Math.abs(Math.log((gridAspect + 1e-6) / (aspect + 1e-6))) + overflow * 0.18;
        if (!best || score < best.score) best = { rows, cols, score };
      }
      const rows = best?.rows || 1;
      const cols = best?.cols || count;

      const full = [];
      for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
          const fx = (c + 1) / (cols + 1);
          const fy = (r + 1) / (rows + 1);
          const x = Math.round(minX + fx * (spanX - 1));
          const y = Math.round(minY + fy * (spanY - 1));
          full.push({ x, y });
        }
      }
      if (full.length <= count) return full;

      const picked = [];
      const step = full.length / count;
      for (let i = 0; i < count; i++) {
        const idx = Math.max(0, Math.min(full.length - 1, Math.floor((i + 0.5) * step)));
        picked.push(full[idx]);
      }
      return picked;
    };
    const estimateMinPointDistance = (points) => {
      if (!Array.isArray(points) || points.length < 2) return Infinity;
      let best = Infinity;
      for (let i = 0; i < points.length; i++) {
        for (let j = i + 1; j < points.length; j++) {
          const d = utils.distance(points[i].x, points[i].y, points[j].x, points[j].y);
          if (d < best) best = d;
        }
      }
      return best;
    };

    const distanceProfile = (owner, type) => {
      const base = type === CITY
        ? { typeMin: 8, globalMin: 2, sameTypes: [CITY] }
        : type === FORT
          ? { typeMin: 3, globalMin: 2, sameTypes: [CITY, FORT] }
          : { typeMin: 2, globalMin: 1, sameTypes: [CITY, FORT, VILLAGE] };
      const globalScale = 1 + (localSpacingScale - 1) * 0.35;
      const spreadBias = spacingBiasFor(owner, type);
      const typeScaled = base.typeMin * localSpacingScale * spreadBias;
      const globalScaled = base.globalMin * globalScale * (1 + (spreadBias - 1) * 0.65);
      return {
        typeMin: Math.max(type === CITY ? 6 : 2, Math.round(typeScaled)),
        globalMin: Math.max(1, Math.round(globalScaled)),
        sameTypes: base.sameTypes,
        borderBuffer: type === CITY ? 2 : 1,
        enemyMin: type === CITY
          ? Math.max(4, Math.round(3.0 * localSpacingScale * spreadBias))
          : type === FORT
            ? Math.max(3, Math.round(2.2 * localSpacingScale * spreadBias))
            : Math.max(2, Math.round(1.8 * localSpacingScale * spreadBias)),
      };
    };

    const placeNearby = (owner, type, anchor, count, minR, maxR) => {
      const profile = distanceProfile(owner, type);
      const radiusBias = radiusBiasFor(owner, type);
      const scaledMinR = Math.max(1, Math.round(minR * radiusBias));
      const scaledMaxR = Math.max(scaledMinR + 1, Math.round(maxR * radiusBias));
      const nearAttempts = Math.max(100, Math.round(100 * spacingScale * (1 + (radiusBias - 1) * 0.45)));
      const placed = [];
      const candidateSearchR = Math.max(2, Math.round(Math.min(7, (scaledMaxR - scaledMinR) * 0.45)));
      const radialCandidates = buildRadialCandidates(anchor, count, scaledMinR, scaledMaxR);
      const tryAt = (x, y, relax = 0) => {
        const borderBuffer = relax === 0 ? profile.borderBuffer : 0;
        if (!isGoodTile(x, y, owner, type, borderBuffer)) return null;
        const typeMin = Math.max(1, profile.typeMin - (relax >= 2 ? 2 : relax));
        const globalMin = Math.max(1, profile.globalMin - (relax >= 2 ? 2 : relax));
        const enemyMin = Math.max(1, Math.floor(profile.enemyMin * (relax === 0 ? 1 : relax === 1 ? 0.80 : 0.62)));
        if (tooClose(x, y, typeMin, globalMin, profile.sameTypes, owner, enemyMin)) return null;
        const s = this._makeSettlement(all.length, x, y, owner, type);
        all.push(s);
        addToHash(s);
        placed.push(s);
        return s;
      };
      const tryAround = (base, relax = 0) => {
        let out = null;
        for (let r = 0; r <= candidateSearchR && !out; r++) {
          forEachRingPoint(base.x, base.y, r, (x, y) => {
            if (out) return;
            const hit = tryAt(x, y, relax);
            if (hit) out = hit;
          });
        }
        return out;
      };

      for (const candidate of radialCandidates) {
        if (placed.length >= count) break;
        tryAround(candidate, 0);
      }
      if (placed.length < count) {
        for (const candidate of radialCandidates) {
          if (placed.length >= count) break;
          tryAround(candidate, 1);
        }
      }
      for (let n = placed.length; n < count; n++) {
        let ok = false;
        for (let a = 0; a < nearAttempts && !ok; a++) {
          const angle = this.rand() * Math.PI * 2;
          const r = scaledMinR + this.rand() * (scaledMaxR - scaledMinR);
          const x = Math.round(anchor.x + Math.cos(angle) * r);
          const y = Math.round(anchor.y + Math.sin(angle) * r);
          if (tryAt(x, y, 1)) ok = true;
        }
        if (!ok) {
          for (let a = 0; a < nearAttempts && !ok; a++) {
            const angle = this.rand() * Math.PI * 2;
            const r = scaledMinR + this.rand() * (scaledMaxR - scaledMinR);
            const x = Math.round(anchor.x + Math.cos(angle) * r);
            const y = Math.round(anchor.y + Math.sin(angle) * r);
            if (tryAt(x, y, 2)) ok = true;
          }
        }
      }
      return placed;
    };

    const placeRandom = (owner, type, count, options = null) => {
      const profile = distanceProfile(owner, type);
      const spreadBias = spacingBiasFor(owner, type);
      const attemptMult = Math.max(1, Number(options?.attemptMultiplier) || 1);
      const randomAttempts = Math.max(400, Math.round(400 * spacingScale * (1 + (spreadBias - 1) * 0.55) * attemptMult));
      const anchorConstraint = options?.anchorConstraint || null;
      const anchorConstraintRelaxed = scaledAnchorConstraint(anchorConstraint, 0.88);
      const anchorConstraintEmergency = scaledAnchorConstraint(anchorConstraint, 0.76);
      const placed = [];
      const candidateList = Array.isArray(options?.candidateList) ? options.candidateList : [];
      let candidateIndex = 0;
      const candidateSearchRadius = Math.max(1, Math.round(Number(options?.searchRadius) || Math.max(2, profile.typeMin * 0.7)));
      const zone = zoneByOwner.get(owner);
      const pickCandidate = () => {
        if (zone && this.rand() < 0.86) {
          const minX = Math.max(randomInset, zone.x0);
          const maxX = Math.min(this.MAP_W - randomInset, zone.x1);
          const minY = Math.max(randomInset, zone.y0);
          const maxY = Math.min(this.MAP_H - randomInset, zone.y1);
          if (minX <= maxX && minY <= maxY) {
            return {
              x: this.randInt(minX, maxX),
              y: this.randInt(minY, maxY),
            };
          }
        }
        return {
          x: this.randInt(randomInset, this.MAP_W - randomInset),
          y: this.randInt(randomInset, this.MAP_H - randomInset),
        };
      };
      const tryPlaceAt = (x, y, relaxLevel = 0) => {
        const borderBuffer = relaxLevel === 0 ? profile.borderBuffer : 0;
        const activeConstraint = relaxLevel === 0
          ? anchorConstraint
          : relaxLevel === 1
            ? anchorConstraintRelaxed
            : anchorConstraintEmergency;
        if (!isGoodTile(x, y, owner, type, borderBuffer)) return null;
        if (!passesCoreAnchorConstraint(owner, x, y, activeConstraint)) return null;
        const typeMin = Math.max(1, profile.typeMin - (relaxLevel >= 2 ? 2 : relaxLevel));
        const globalMin = Math.max(1, profile.globalMin - (relaxLevel >= 2 ? 2 : relaxLevel));
        const enemyMin = Math.max(1, Math.floor(profile.enemyMin * (relaxLevel === 0 ? 1 : relaxLevel === 1 ? 0.70 : 0.62)));
        if (tooClose(x, y, typeMin, globalMin, profile.sameTypes, owner, enemyMin)) return null;
        const s = this._makeSettlement(all.length, x, y, owner, type);
        all.push(s);
        addToHash(s);
        if (options?.registerAnchorKind) addCoreAnchor(owner, s, options.registerAnchorKind);
        placed.push(s);
        return s;
      };
      const tryAroundCandidate = (base, relaxLevel = 0) => {
        let out = null;
        for (let r = 0; r <= candidateSearchRadius && !out; r++) {
          forEachRingPoint(base.x, base.y, r, (x, y) => {
            if (out) return;
            const hit = tryPlaceAt(x, y, relaxLevel);
            if (hit) out = hit;
          });
        }
        return out;
      };
      for (let n = 0; n < count; n++) {
        let ok = false;
        while (!ok && candidateIndex < candidateList.length) {
          const base = candidateList[candidateIndex++];
          if (!base) continue;
          if (tryAroundCandidate(base, 0) || tryAroundCandidate(base, 1)) ok = true;
        }
        for (let a = 0; a < randomAttempts && !ok; a++) {
          const pick = pickCandidate();
          const x = pick.x;
          const y = pick.y;
          if (tryPlaceAt(x, y, 0)) ok = true;
        }
        if (!ok) {
          for (let a = 0; a < randomAttempts && !ok; a++) {
            const pick = pickCandidate();
            const x = pick.x;
            const y = pick.y;
            if (tryPlaceAt(x, y, 1)) ok = true;
          }
        }
        if (!ok) {
          const emergencyAttempts = Math.max(randomAttempts, Math.round(randomAttempts * 1.55));
          for (let a = 0; a < emergencyAttempts && !ok; a++) {
            const pick = pickCandidate();
            const x = pick.x;
            const y = pick.y;
            if (tryPlaceAt(x, y, 2)) ok = true;
          }
        }
      }
      return placed;
    };
    const placeCitiesOnLattice = (owner, count, providedCandidates = null) => {
      const candidates = Array.isArray(providedCandidates) && providedCandidates.length > 0
        ? providedCandidates
        : buildCityLatticeCandidates(owner, count, 2);
      const placed = [];
      const canUse = (x, y) => {
        if (x < 0 || y < 0 || x >= this.MAP_W || y >= this.MAP_H) return false;
        return isLandTile(x, y);
      };
      const placeCity = (x, y) => {
        const s = this._makeSettlement(all.length, x, y, owner, CITY);
        all.push(s);
        addToHash(s);
        addCoreAnchor(owner, s, CORE_ANCHOR_CITY);
        placed.push(s);
      };
      const claimBestPoint = (base) => {
        if (canUse(base.x, base.y)) return { x: base.x, y: base.y };
        for (let r = 1; r <= 6; r++) {
          let found = null;
          forEachRingPoint(base.x, base.y, r, (x, y) => {
            if (found) return;
            if (!canUse(x, y)) return;
            found = { x, y };
          });
          if (found) return found;
        }
        // Keep exact lattice intent if no nearby land was found.
        return {
          x: Math.max(0, Math.min(this.MAP_W - 1, base.x)),
          y: Math.max(0, Math.min(this.MAP_H - 1, base.y)),
        };
      };
      for (const base of candidates) {
        if (placed.length >= count) break;
        const point = claimBestPoint(base);
        placeCity(point.x, point.y);
      }
      if (placed.length < count) {
        const missing = count - placed.length;
        const fallbackCandidates = buildSymmetricCandidates(owner, missing, 4.0, 1, 0.12);
        const supplemented = placeRandom(owner, CITY, missing, {
          registerAnchorKind: CORE_ANCHOR_CITY,
          attemptMultiplier: 2.0,
          candidateList: fallbackCandidates,
          searchRadius: 4,
        });
        for (const s of supplemented) placed.push(s);
      }
      return placed;
    };
    const placeIndependentFortsOnLattice = (owner, count, anchorConstraint = null, providedCandidates = null) => {
      const profile = distanceProfile(owner, FORT);
      const candidates = Array.isArray(providedCandidates) && providedCandidates.length > 0
        ? providedCandidates
        : buildCityLatticeCandidates(owner, count, 1);
      const placed = [];
      const tryFortAt = (x, y, relaxLevel = 0) => {
        const borderBuffer = relaxLevel === 0 ? profile.borderBuffer : 0;
        const activeConstraint = relaxLevel === 0
          ? anchorConstraint
          : relaxLevel === 1
            ? scaledAnchorConstraint(anchorConstraint, 0.90)
            : scaledAnchorConstraint(anchorConstraint, 0.78);
        if (!isGoodTile(x, y, owner, FORT, borderBuffer)) return null;
        if (!passesCoreAnchorConstraint(owner, x, y, activeConstraint)) return null;
        const typeMin = Math.max(2, profile.typeMin - (relaxLevel >= 2 ? 2 : relaxLevel));
        const globalMin = Math.max(1, profile.globalMin - (relaxLevel >= 2 ? 2 : relaxLevel));
        const enemyMin = Math.max(1, Math.floor(profile.enemyMin * (relaxLevel === 0 ? 1 : relaxLevel === 1 ? 0.78 : 0.64)));
        if (tooClose(x, y, typeMin, globalMin, profile.sameTypes, owner, enemyMin)) return null;
        const s = this._makeSettlement(all.length, x, y, owner, FORT);
        all.push(s);
        addToHash(s);
        addCoreAnchor(owner, s, CORE_ANCHOR_INDEPENDENT_FORT);
        placed.push(s);
        return s;
      };
      const tryAround = (base, relaxLevel = 0, maxR = 0) => {
        let out = null;
        for (let r = 0; r <= maxR && !out; r++) {
          forEachRingPoint(base.x, base.y, r, (x, y) => {
            if (out) return;
            const hit = tryFortAt(x, y, relaxLevel);
            if (hit) out = hit;
          });
        }
        return out;
      };
      for (const base of candidates) {
        if (placed.length >= count) break;
        if (tryAround(base, 0, 2)) continue;
        if (tryAround(base, 1, 6)) continue;
        tryAround(base, 2, 12);
      }
      if (placed.length < count) {
        const missing = count - placed.length;
        const fallbackCandidates = buildSymmetricCandidates(owner, missing, 3.8, 1, 0.12);
        const supplemented = placeRandom(owner, FORT, missing, {
          anchorConstraint: scaledAnchorConstraint(anchorConstraint, 0.66),
          registerAnchorKind: CORE_ANCHOR_INDEPENDENT_FORT,
          attemptMultiplier: 1.9,
          candidateList: fallbackCandidates,
          searchRadius: 4,
        });
        for (const s of supplemented) placed.push(s);
      }
      return placed;
    };

    const R_NEAR_MIN = Math.max(3, Math.round(5 * clusterRadiusScale));
    const R_NEAR_MAX = Math.max(R_NEAR_MIN + 1, Math.round(9 * clusterRadiusScale));
    const R_MIDNEAR_MIN = Math.max(R_NEAR_MIN + 1, Math.round(9 * clusterRadiusScale));
    const R_MIDNEAR_MAX = Math.max(R_MIDNEAR_MIN + 1, Math.round(13 * clusterRadiusScale));
    const R_MID_MIN = Math.max(R_MIDNEAR_MIN + 1, Math.round(13 * clusterRadiusScale));
    const R_MID_MAX = Math.max(R_MID_MIN + 1, Math.round(17 * clusterRadiusScale));
    const R_MIDPLUS_MIN = Math.max(R_MID_MIN + 1, Math.round(17 * clusterRadiusScale));
    const R_MIDPLUS_MAX = Math.max(R_MIDPLUS_MIN + 1, Math.round(21 * clusterRadiusScale));
    const RANDOMIZE_ALL_SETTLEMENTS = true;

    const fillMissingRandom = (owner, type, remaining, options = null) => {
      if (remaining <= 0) return 0;
      const zone = zoneByOwner.get(owner);
      const pickInt = (_min, _max) => {
        const min = Number.isFinite(options?.minOverride) ? options.minOverride : _min;
        const max = Number.isFinite(options?.maxOverride) ? options.maxOverride : _max;
        return this.randInt(min, max);
      };
      let added = 0;
      const emergencyAttempts = Math.max(2000, remaining * 800);
      for (let i = 0; i < emergencyAttempts && added < remaining; i++) {
        const x = zone
          ? pickInt(Math.max(0, zone.x0), Math.min(this.MAP_W - 1, zone.x1))
          : pickInt(0, this.MAP_W - 1);
        const y = zone
          ? pickInt(Math.max(0, zone.y0), Math.min(this.MAP_H - 1, zone.y1))
          : pickInt(0, this.MAP_H - 1);
        if (!isLandTile(x, y)) continue;
        if (getTerritoryOwner(x, y) !== owner) continue;
        const s = this._makeSettlement(all.length, x, y, owner, type);
        all.push(s);
        addToHash(s);
        added++;
      }
      return added;
    };

    if (RANDOMIZE_ALL_SETTLEMENTS) {
      for (const fc of FACTION_CONFIG) {
        const forceZoneRandom = fc.id === SPANISH || fc.id === VENICE;
        if (forceZoneRandom) {
          fillMissingRandom(fc.id, CITY, fc.cities);
          fillMissingRandom(fc.id, FORT, fc.forts);
          fillMissingRandom(fc.id, VILLAGE, fc.villages);
          continue;
        }

        const placedCities = placeRandom(fc.id, CITY, fc.cities);
        const placedForts = placeRandom(fc.id, FORT, fc.forts);
        const placedVillages = placeRandom(fc.id, VILLAGE, fc.villages);

        const missingCity = fc.cities - placedCities.length;
        const missingFort = fc.forts - placedForts.length;
        const missingVillage = fc.villages - placedVillages.length;

        if (missingCity > 0) fillMissingRandom(fc.id, CITY, missingCity);
        if (missingFort > 0) fillMissingRandom(fc.id, FORT, missingFort);
        if (missingVillage > 0) fillMissingRandom(fc.id, VILLAGE, missingVillage);
      }

      all.forEach((s, i) => { s.id = i; });
      initializeGeneratedCityStates(all);
      return all;
    }

    const ownerCoreGapFactor = {
      [VENICE]: 0.76,
      [POLISH]: 0.92,
    };
    const coreGapScale = (owner, base) => {
      const factor = Number(ownerCoreGapFactor[owner] || 1);
      return Math.max(8, Math.round(base * factor));
    };
    const cityVsIndependentFortBase = Math.max(R_MID_MAX + 6, Math.round(20 * clusterRadiusScale));
    const independentFortCoreBase = Math.max(R_MIDNEAR_MAX + 6, Math.round(16 * clusterRadiusScale));

    for (const fc of FACTION_CONFIG) {
      const connectedFortIds = new Set();
      const cityCandidates = buildCityLatticeCandidates(fc.id, fc.cities, 2);
      const cityLatticeMinDist = estimateMinPointDistance(cityCandidates);
      const effectiveCityFortGap = Math.min(
        coreGapScale(fc.id, cityVsIndependentFortBase),
        Math.max(7, Math.round(cityLatticeMinDist * 0.66)),
      );
      placeCitiesOnLattice(fc.id, fc.cities, cityCandidates);
      const cities = all.filter((s) => s.owner === fc.id && s.type === CITY);

      const markConnected = (list) => {
        for (const fort of list) connectedFortIds.add(fort.id);
      };
      const placeCityLinkedForts = (city, count, minR, maxR) => {
        const forts = placeNearby(fc.id, FORT, city, count, minR, maxR);
        markConnected(forts);
        return forts.length;
      };
      const placeVillagesAround = (anchor, count, minR, maxR) => {
        if (count <= 0) return 0;
        const villages = placeNearby(fc.id, VILLAGE, anchor, count, minR, maxR);
        return villages.length;
      };

      let remainingForts = fc.forts;

      if (fc.id === OTTOMAN) {
        for (const city of cities) {
          if (remainingForts <= 0) break;
          const got = placeCityLinkedForts(city, Math.min(2, remainingForts), R_MIDNEAR_MIN, R_MIDNEAR_MAX);
          remainingForts -= got;
        }
        let guard = 0;
        while (remainingForts > 0 && cities.length > 0 && guard < remainingForts * 12) {
          const city = cities[this.randInt(0, cities.length - 1)];
          const got = placeCityLinkedForts(city, 1, R_MIDNEAR_MIN, R_MID_MAX);
          if (got > 0) remainingForts -= got;
          guard++;
        }
      } else if (fc.id === HRE || fc.id === SPANISH) {
        for (const city of cities) {
          if (remainingForts <= 0) break;
          const got = placeCityLinkedForts(city, Math.min(3, remainingForts), R_MIDNEAR_MIN, R_MID_MAX);
          remainingForts -= got;
        }
      } else if (fc.id === VENICE) {
        const cityList = [...cities].sort((a, b) => a.id - b.id);
        for (let i = 0; i < cityList.length && remainingForts > 0; i++) {
          const city = cityList[i];
          if (i < 7) {
            const nearGot = placeCityLinkedForts(city, 1, R_NEAR_MIN, R_NEAR_MAX);
            remainingForts -= nearGot;
            if (remainingForts <= 0) break;
            const midGot = placeCityLinkedForts(city, 1, R_MIDNEAR_MIN, R_MIDNEAR_MAX);
            remainingForts -= midGot;
          } else {
            const oneGot = placeCityLinkedForts(city, 1, R_MIDNEAR_MIN, R_MIDNEAR_MAX);
            remainingForts -= oneGot;
          }
        }
      } else if (fc.id === POLISH) {
        // Polish cities intentionally do not get linked forts.
      }

      if (remainingForts > 0) {
        const independentFortConstraint = {
          [CORE_ANCHOR_CITY]: effectiveCityFortGap,
          [CORE_ANCHOR_INDEPENDENT_FORT]: coreGapScale(fc.id, independentFortCoreBase),
          default: coreGapScale(fc.id, independentFortCoreBase),
        };
        const independentFortCandidates = buildCityLatticeCandidates(fc.id, remainingForts, 1);
        placeIndependentFortsOnLattice(fc.id, remainingForts, independentFortConstraint, independentFortCandidates);
      }

      const forts = all.filter((s) => s.owner === fc.id && s.type === FORT);
      const unconnectedForts = forts.filter((f) => !connectedFortIds.has(f.id));

      let remainingVillages = fc.villages;
      const consumeVillageBudget = (placedCount) => {
        remainingVillages = Math.max(0, remainingVillages - placedCount);
      };

      if (fc.id === OTTOMAN) {
        for (const city of cities) {
          if (remainingVillages <= 0) break;
          consumeVillageBudget(placeVillagesAround(city, Math.min(4, remainingVillages), R_NEAR_MIN, R_NEAR_MAX));
          if (remainingVillages <= 0) break;
          consumeVillageBudget(placeVillagesAround(city, Math.min(4, remainingVillages), R_MIDNEAR_MIN, R_MIDNEAR_MAX));
        }
        for (const fort of unconnectedForts) {
          if (remainingVillages <= 0) break;
          consumeVillageBudget(placeVillagesAround(fort, Math.min(3, remainingVillages), R_NEAR_MIN, R_NEAR_MAX));
          if (remainingVillages <= 0) break;
          consumeVillageBudget(placeVillagesAround(fort, Math.min(3, remainingVillages), R_MIDNEAR_MIN, R_MIDNEAR_MAX));
        }
      } else if (fc.id === HRE || fc.id === SPANISH) {
        for (const city of cities) {
          if (remainingVillages <= 0) break;
          consumeVillageBudget(placeVillagesAround(city, Math.min(2, remainingVillages), R_NEAR_MIN, R_NEAR_MAX));
          if (remainingVillages <= 0) break;
          consumeVillageBudget(placeVillagesAround(city, Math.min(3, remainingVillages), R_MIDNEAR_MIN, R_MIDNEAR_MAX));
        }
        for (const fort of unconnectedForts) {
          if (remainingVillages <= 0) break;
          consumeVillageBudget(placeVillagesAround(fort, Math.min(4, remainingVillages), R_NEAR_MIN, R_NEAR_MAX));
          if (remainingVillages <= 0) break;
          consumeVillageBudget(placeVillagesAround(fort, Math.min(5, remainingVillages), R_MIDNEAR_MIN, R_MIDNEAR_MAX));
        }
      } else if (fc.id === VENICE) {
        // Villages are distributed randomly inside Venetian territory.
      } else if (fc.id === POLISH) {
        for (const city of cities) {
          if (remainingVillages <= 0) break;
          consumeVillageBudget(placeVillagesAround(city, Math.min(5, remainingVillages), R_NEAR_MIN, R_NEAR_MAX));
          if (remainingVillages <= 0) break;
          consumeVillageBudget(placeVillagesAround(city, Math.min(8, remainingVillages), R_MIDNEAR_MIN, R_MIDNEAR_MAX));
          if (remainingVillages <= 0) break;
          consumeVillageBudget(placeVillagesAround(city, Math.min(5, remainingVillages), R_MID_MIN, R_MIDPLUS_MAX));
        }

        const fortVillageCount = new Map(unconnectedForts.map((fort) => [fort.id, 0]));
        for (const fort of unconnectedForts) {
          if (remainingVillages <= 0) break;
          const got = placeVillagesAround(fort, 1, R_NEAR_MIN, R_NEAR_MAX);
          if (got > 0) {
            consumeVillageBudget(got);
            fortVillageCount.set(fort.id, (fortVillageCount.get(fort.id) || 0) + got);
          }
        }
        let guard = 0;
        while (remainingVillages > 0 && guard < 4000) {
          const candidates = unconnectedForts.filter((fort) => (fortVillageCount.get(fort.id) || 0) < 3);
          if (!candidates.length) break;
          const fort = candidates[this.randInt(0, candidates.length - 1)];
          const got = placeVillagesAround(fort, 1, R_NEAR_MIN, R_NEAR_MAX);
          if (got > 0) {
            consumeVillageBudget(got);
            fortVillageCount.set(fort.id, (fortVillageCount.get(fort.id) || 0) + got);
          }
          guard++;
        }
      }

      if (remainingVillages > 0) {
        const leftoverVillageCandidates = buildSymmetricCandidates(fc.id, remainingVillages, 4.2, 0, 0.20);
        placeRandom(fc.id, VILLAGE, remainingVillages, {
          candidateList: leftoverVillageCandidates,
          attemptMultiplier: 1.18,
          searchRadius: Math.max(2, Math.round(R_NEAR_MIN * 0.55)),
        });
      }
    }

    all.forEach((s, i) => { s.id = i; });
    initializeGeneratedCityStates(all);
    return all;
}

export function determineSettlementType(index) {
    if (index < 3) return CONST.SETTLEMENT.TYPE.CITY;
    if (index < 10) return CONST.SETTLEMENT.TYPE.TOWN;
    return CONST.SETTLEMENT.TYPE.VILLAGE;
}

export function _makeSettlement(id, x, y, owner, type) {
    const popRanges = {
      [CONST.SETTLEMENT.TYPE.CITY]:    [8000, 30000],
      [CONST.SETTLEMENT.TYPE.FORT]:    [200,  1200],
      [CONST.SETTLEMENT.TYPE.VILLAGE]: [50,   600],
      [CONST.SETTLEMENT.TYPE.TOWN]:    [1000, 5000],
    };
    const garRanges = {
      [CONST.SETTLEMENT.TYPE.CITY]:    [150, 400],
      [CONST.SETTLEMENT.TYPE.FORT]:    [40,  150],
      [CONST.SETTLEMENT.TYPE.VILLAGE]: [5,   25],
      [CONST.SETTLEMENT.TYPE.TOWN]:    [50,  120],
    };
    const [pMin, pMax] = popRanges[type] || [100, 1000];
    const [gMin, gMax] = garRanges[type] || [20, 80];
    return {
      id,
      x,
      y,
      name: this.generateSettlementName(owner, type),
      type,
      owner,
      population: this.randInt(pMin, pMax),
      garrison:   this.randInt(gMin, gMax),
      buildings:  [],
      taxRate:    CONST.SETTLEMENT.BASE_TAX_RATE,
      loyalty:    100,
    };
}

export function generateSettlementName(faction, type) {
    const data = {
      ottoman: {
        city:    ['İstanbul','Edirne','Bursa','Konya','Sivas','Ankara','Trabzon','Kastamonu','Erzurum','Diyarbakır'],
        fortPre: ['Ak','Kara','Rum','İnce','Büyük','Kızıl','Sultan','Göz','Taş','Demir','Sarı','Boz','Tunç','Ok','Kuş'],
        fortSuf: ['Hisar','Kale','Burcu','Kalesi','Hisarı','Burç','Kapı'],
        vilPre:  ['Kızıl','Kara','Ak','Sarı','Yeşil','Boz','Dere','Tepe','Çayır','Taş','Su','Kurt','Doğan','Yıldız','Çiçek','Bağ','Yeni','Eski','Uzun','Geniş','Kavak','Söğüt','Çam','Ardıç','Meşe'],
        vilSuf:  ['köy','pınar','bağ','alan','dere','çay','ova','tepe','yurt','dağı','lı','lar','başı','önü','altı'],
      },
      hre: {
        city:    ['Wien','Augsburg','Nürnberg','Regensburg','Salzburg','Innsbruck','Graz','Linz','Passau','Breslau'],
        fortPre: ['Hohen','Stein','Burg','Fels','Eisen','Falken','Rauen','Kron','Wald','Schwarz','Weiß','Rot','Alt','Neu','Hoch'],
        fortSuf: ['burg','stein','fels','berg','eck','thurn','au','wacht','mark','thor'],
        vilPre:  ['Klein','Groß','Alt','Neu','Ober','Unter','Mittel','Hinter','Langen','Birken','Eichen','Buchen','Weiden','Linden','Tannen','Rohr','Grün','Wald','Berg','Bach','Braun','Weißen','Roten','Guten','Alten'],
        vilSuf:  ['bach','dorf','heim','hausen','feld','berg','au','kirchen','mühle','hofen','tal','thal','reuth','rode','leben'],
      },
      polish: {
        city:    ['Kraków','Lwów','Poznań','Gdańsk','Wilno','Lublin','Bydgoszcz','Toruń','Płock','Sandomierz'],
        fortPre: ['Zamek','Góra','Ostrów','Kras','Lan','Bąk','Śniad','Oleś','Jan','Wiesz','Wiśn','Łańc','Kamień','Czar','Biał'],
        fortSuf: ['iec','ów','nica','no','sko','ek','ka','ec','owice','owiec'],
        vilPre:  ['Mało','Biał','Czerwon','Zielon','Star','Now','Kościel','Zarąb','Bor','Dębow','Lipow','Sobol','Czarn','Staw','Łąk','Sreb','Złot','Buk','Ryb','Wołk','Dąb','Grab','Olch','Wierz','Jasion'],
        vilSuf:  ['ów','owo','ice','wola','ka','ki','ina','any','ec','nica','ówka','ów','ew','owo','iny'],
      },
      spanish: {
        city:    ['Toledo','Valencia','Zaragoza','Valladolid','Sevilla','Córdoba','Salamanca','Segovia','Ávila','Burgos'],
        fortPre: ['Castillo','Torre','Alcázar','Peña','Monte','Villa','Santo','San','Santa','Fuerte'],
        fortSuf: ['Real','del Rey','Viejo','Blanca','Mayor','Nuevo','Alta','del Moro','Fuerte','Negra'],
        vilPre:  ['Aldea','San','Santa','La','Los','El','Las','Nuevo','Viejo','Villa','Vega','Cerro','Río','Fuente','Arroyo','Campo','Pino','Roble','Prado','Soto','Cañada','Collado','Molino','Llano','Puerto'],
        vilSuf:  ['nuevo','grande','chico','alto','bajo','del Rey','Real','blanca','negra','larga','bermeja','fría','dulce','honda','rasa'],
      },
      venice: {
        city:    ['Venezia','Padova','Verona','Vicenza','Treviso','Bergamo','Brescia','Belluno','Udine','Trieste'],
        fortPre: ['Fortezza','Torre','Rocca','Castel','Monte','Porto','Borgo','Forte','Motta','Pieve'],
        fortSuf: ['di Garda','Rossa','Nera','Alta','del Mare','Bianca','Vecchia','Nuova','Grande','Piccola'],
        vilPre:  ['Casale','Borgo','San','Santa','Rio','Campo','Pieve','Cascina','Mezzano','Cà','Val','Monte','Colle','Ponte','Sasso','Ronco','Villa','Riva','Forno','Corte','Selva','Pian','Costa','Dosso','Volta'],
        vilSuf:  ['nuovo','grande','piccolo','alto','basso','lungo','di Sopra','di Sotto','del Lago','antico','vecchio','piano','duro','fosco','largo'],
      },
    };

    data.russia = {
      city: ['Moskova','Kazan','Smolensk','Novgorod','Tver','Ryazan','Vladimir','Yaroslavl'],
      fortPre: ['Bel','Nov','Star','Kras','Vol','Don','Sev','Velik','Kamen','Sokol'],
      fortSuf: ['grad','gorod','sk','ovo','in','itsa','yarsk','pol'],
      vilPre: ['Belo','Novo','Staro','Krasno','Volno','Lesno','Zimno','Serebro','Kamen','Tih'],
      vilSuf: ['vo','ka','skoye','ino','itsa','ovka','grad','polye'],
    };
    data.france = {
      city: ['Paris','Lyon','Bordeaux','Rouen','Dijon','Orleans','Toulouse','Reims'],
      fortPre: ['Mont','Saint','Fort','Chateau','Roche','Belle','Clair','Pont','Val','Bois'],
      fortSuf: ['fort','mont','ville','rouge','blanc','neuf','vieux'],
      vilPre: ['Petit','Grand','Saint','Belle','Claire','Val','Bois','Roche','Font','Mont'],
      vilSuf: ['ville','court','mont','bois','pont','val','fontaine','bourg'],
    };
    data.england = {
      city: ['London','York','Norwich','Bristol','Canterbury','Oxford','Lincoln','Exeter'],
      fortPre: ['North','South','West','East','Old','New','High','Stone','Red','White'],
      fortSuf: ['castle','ford','wick','ton','bury','ham','mouth','shire'],
      vilPre: ['Ash','Oak','Green','Black','White','Stone','Long','Little','High','Low'],
      vilSuf: ['ton','ham','ford','wick','bury','field','well','worth'],
    };
    data.sweden = {
      city: ['Stockholm','Uppsala','Kalmar','Abo','Viborg','Goteborg','Linkoping','Visby'],
      fortPre: ['Norr','Soder','Gamla','Nya','Berg','Skog','Sten','Kron','Vinter','Hoga'],
      fortSuf: ['borg','holm','stad','vik','sund','nas','dal','fors'],
      vilPre: ['Norr','Soder','Lilla','Stora','Berg','Skog','Sten','Lind','Frost','Kron'],
      vilSuf: ['by','vik','dal','sund','holm','fors','nas','torp'],
    };
    data.portugal = {
      city: ['Lisboa','Porto','Coimbra','Braga','Evora','Faro'],
      fortPre: ['Castelo','Torre','Porto','Monte','Vila','Santa','Sao','Forte'],
      fortSuf: ['Real','Velho','Novo','Branco','Alto','do Mar'],
      vilPre: ['Vila','Sao','Santa','Monte','Porto','Fonte','Campo','Ribeira'],
      vilSuf: ['nova','velha','alta','baixa','do Mar','real','branca','grande'],
    };
    data.denmark = {
      city: ['Kobenhavn','Aarhus','Odense','Ribe','Bergen','Trondheim'],
      fortPre: ['Nord','Syd','Gamle','Nye','Kron','Havn','Fjord','Borg'],
      fortSuf: ['borg','havn','holm','vik','sund','gard'],
      vilPre: ['Nord','Syd','Lille','Store','Gamle','Nye','Fjord','Kron'],
      vilSuf: ['by','havn','holm','vik','sund','gard'],
    };
    data.safavid = {
      city: ['Isfahan','Tabriz','Shiraz','Qazvin','Hamadan','Kerman','Yerevan','Ganja'],
      fortPre: ['Qizil','Shah','Kara','Ak','Dar','Sari','Kuh','Narin','Kala','Gul'],
      fortSuf: ['kala','abad','hisar','dar','rud','shahr','kend','gan'],
      vilPre: ['Shah','Gul','Kara','Ak','Sari','Dar','Kuh','Bagh','Narin','Qizil'],
      vilSuf: ['abad','rud','kend','deh','shahr','zar','gan','kala'],
    };

    const d = data[faction] || data.ottoman;
    if (type === CONST.SETTLEMENT.TYPE.CITY) {
      return this.randChoice(d.city);
    } else if (type === CONST.SETTLEMENT.TYPE.FORT) {
      return `${this.randChoice(d.fortPre)}${this.randChoice(d.fortSuf)}`;
    } else {
      return `${this.randChoice(d.vilPre)}${this.randChoice(d.vilSuf)}`;
    }
}
