import * as CONST from '../constants.js';
import { distance, lerp } from '../shared/math-random.js';

export function connectRoads(settlements) {
    const roads = [];
    const seen = new Set();

    // Sadece şehir ve kaleler arası yol — köyler yol ağına dahil değil
    const nodes = settlements.filter(s =>
      s.type === CONST.SETTLEMENT.TYPE.CITY || s.type === CONST.SETTLEMENT.TYPE.FORT
    );

    for (const node of nodes) {
      // Her düğümü en yakın 2 komşusuna bağla (aynı/farklı faction olabilir)
      const neighbors = nodes
        .filter(s => s.id !== node.id)
        .map(s => ({ s, d: distance(node.x, node.y, s.x, s.y) }))
        .sort((a, b) => a.d - b.d)
        .slice(0, 2);

      for (const { s } of neighbors) {
        const key = `${Math.min(node.id, s.id)},${Math.max(node.id, s.id)}`;
        if (seen.has(key)) continue;
        seen.add(key);
        roads.push({
          from: node.id,
          to: s.id,
          path: this.generateRoadPath(node.x, node.y, s.x, s.y),
        });
      }
    }

    return roads;
}

export function generateRoadPath(x1, y1, x2, y2) {
    const path = [];
    const steps = Math.max(Math.abs(x2 - x1), Math.abs(y2 - y1));
    
    for (let i = 0; i <= steps; i++) {
      const t = i / steps;
      const x = Math.round(lerp(x1, x2, t));
      const y = Math.round(lerp(y1, y2, t));
      path.push({ x, y });
    }
    
    return path;
}

export function generateCrossings(rivers, roads) {
    const crossings = [];
    const crossingSet = new Set();
    const riverTiles = new Set();

    (rivers || []).forEach((river) => {
      (river || []).forEach((p) => {
        if (!p) return;
        riverTiles.add(`${p.x},${p.y}`);
      });
    });

    (roads || []).forEach((road) => {
      const path = road?.path || [];
      path.forEach((p) => {
        if (!p) return;
        const key = `${p.x},${p.y}`;
        if (!riverTiles.has(key) || crossingSet.has(key)) return;
        crossingSet.add(key);
        crossings.push({ x: p.x, y: p.y, type: 'bridge' });
      });
    });

    (rivers || []).forEach((river) => {
      if (!Array.isArray(river) || river.length === 0) return;
      let placedFord = false;
      for (let i = 0; i < river.length; i += 24) {
        if (this.rand() > 0.35) continue;
        const point = river[i];
        if (!point) continue;
        const key = `${point.x},${point.y}`;
        if (crossingSet.has(key)) continue;
        crossingSet.add(key);
        crossings.push({ x: point.x, y: point.y, type: 'ford' });
        placedFord = true;
      }

      if (!placedFord) {
        const point = river[Math.floor(river.length / 2)] || river[0];
        if (!point) return;
        const key = `${point.x},${point.y}`;
        if (crossingSet.has(key)) return;
        crossingSet.add(key);
        crossings.push({ x: point.x, y: point.y, type: 'ford' });
      }
    });

    return crossings;
}
