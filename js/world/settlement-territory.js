import * as CONST from '../constants.js';
import * as utils from '../utils.js';
import { TERRAIN as MAP_TERRAIN } from './map-data.js';

export function createSettlementTerritory(terrain, { REF_MAP_W, REF_MAP_H, countScale, edgePadding }) {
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

    return { FACTION_CONFIG, zoneByOwner, isLandTile, getTerritoryOwner, isGoodTile };
}
