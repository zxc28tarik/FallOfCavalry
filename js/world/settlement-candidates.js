import * as utils from '../utils.js';

export function createSettlementCandidates({ zoneByOwner, randomInset }) {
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

    return { CORE_ANCHOR_CITY, CORE_ANCHOR_INDEPENDENT_FORT, addCoreAnchor, scaledAnchorConstraint, passesCoreAnchorConstraint, forEachRingPoint, buildSymmetricCandidates, buildRadialCandidates, buildCityLatticeCandidates, estimateMinPointDistance };
}
