import * as CONST from '../constants.js';
import { distance, clamp } from '../shared/math-random.js';
import { getNeighbors8 } from '../shared/collections-grid.js';

export function generatePOIs(biomes, settlements) {
    const count = this.randInt(CONST.POI.MIN_COUNT, CONST.POI.MAX_COUNT);
    const pois = [];
    const taken = new Set();
    const allowed = new Set([CONST.BIOME.PLAINS, CONST.BIOME.FOREST, CONST.BIOME.HILLS]);
    const minSettlementDist = Math.max(1, Number(CONST.POI.MIN_DISTANCE_TO_SETTLEMENT_TILES) || 1);

    const settlementDistance = (x, y) => {
      let nearestDist = Number.POSITIVE_INFINITY;
      for (const s of settlements || []) {
        const dist = distance(x, y, s.x, s.y);
        if (dist < nearestDist) nearestDist = dist;
      }
      return nearestDist;
    };

    let attempts = 0;
    const maxAttempts = count * 220;
    const relaxedAfter = maxAttempts + 1;
    const relaxedMinDist = Math.max(1, Math.floor(minSettlementDist * 0.5));
    while (pois.length < count && attempts < maxAttempts) {
      attempts++;
      const x = this.randInt(2, this.MAP_W - 3);
      const y = this.randInt(2, this.MAP_H - 3);
      const idx = y * this.MAP_W + x;
      if (!allowed.has(biomes[idx])) continue;
      const key = `${x},${y}`;
      if (taken.has(key)) continue;

      const minDistForAttempt = attempts > relaxedAfter ? relaxedMinDist : minSettlementDist;
      const tooClose = settlementDistance(x, y) < minDistForAttempt;
      if (tooClose) continue;

      taken.add(key);
      const poiRoll = this.rand();
      const type = poiRoll < 0.32
        ? CONST.POI_TYPES.RUIN
        : poiRoll < 0.54
          ? CONST.POI_TYPES.CAMP
          : poiRoll < 0.68
            ? CONST.POI_TYPES.FORT
            : poiRoll < 0.82
              ? CONST.POI_TYPES.SHRINE
              : poiRoll < 0.93
                ? CONST.POI_TYPES.BATTLEFIELD
                : CONST.POI_TYPES.CARAVAN_SITE;
      pois.push({ x, y, type });
    }

    if (pois.length < CONST.POI.MIN_COUNT) {
      const strictCandidates = [];
      const relaxedCandidates = [];
      for (let y = 2; y < this.MAP_H - 2; y++) {
        for (let x = 2; x < this.MAP_W - 2; x++) {
          const idx = y * this.MAP_W + x;
          if (!allowed.has(biomes[idx])) continue;
          const key = `${x},${y}`;
          if (taken.has(key)) continue;
          const candidate = { x, y, key, settlementDist: settlementDistance(x, y) };
          if (candidate.settlementDist >= minSettlementDist) strictCandidates.push(candidate);
          else relaxedCandidates.push(candidate);
        }
      }

      strictCandidates.sort((a, b) => b.settlementDist - a.settlementDist);
      relaxedCandidates.sort((a, b) => b.settlementDist - a.settlementDist);
      const fillQueue = strictCandidates.concat(relaxedCandidates);

      while (pois.length < CONST.POI.MIN_COUNT && fillQueue.length) {
        const pick = fillQueue.shift();
        taken.add(pick.key);
        const type = this.rand() < 0.55 ? CONST.POI_TYPES.RUIN : CONST.POI_TYPES.CAMP;
        pois.push({ x: pick.x, y: pick.y, type });
      }
    }

    return pois;
}

export function generateRivers(heightMap) {
    const rivers = [];
    const riverCount = CONST.WORLD.RIVER_COUNT;
    
    for (let r = 0; r < riverCount; r++) {
      const river = this.generateSingleRiver(heightMap);
      if (river && river.length > 10) {
        rivers.push(river);
      }
    }
    
    return rivers;
}

export function generateSingleRiver(heightMap) {
    // Start from high ground
    let startX = this.randInt(20, this.MAP_W - 20);
    let startY = this.randInt(20, this.MAP_H - 20);
    
    // Find highest nearby point
    let maxH = 0;
    for (let dy = -10; dy <= 10; dy++) {
      for (let dx = -10; dx <= 10; dx++) {
        const nx = startX + dx;
        const ny = startY + dy;
        if (nx >= 0 && nx < this.MAP_W && ny >= 0 && ny < this.MAP_H) {
          const h = heightMap[ny * this.MAP_W + nx];
          if (h > maxH && h > CONST.WORLD.SHORE_MAX) {
            maxH = h;
            startX = nx;
            startY = ny;
          }
        }
      }
    }
    
    // Flow downhill with slight directional inertia for smoother meanders.
    const path = [];
    let x = startX;
    let y = startY;
    const visited = new Set();
    let dirX = 0;
    let dirY = 1;
    
    const maxSteps = 150;
    for (let i = 0; i < maxSteps; i++) {
      const key = `${x},${y}`;
      if (visited.has(key)) break;
      visited.add(key);
      
      const currentH = heightMap[y * this.MAP_W + x];
      
      // Reached sea
      if (currentH < CONST.WORLD.SEA_LEVEL) {
        path.push({ x, y });
        break;
      }
      
      path.push({ x, y });
      
      // Score neighbors: prioritize downhill, but keep directional continuity.
      const candidates = [];
      const neighbors = getNeighbors8(x, y);
      for (const n of neighbors) {
        if (n.x >= 0 && n.x < this.MAP_W && n.y >= 0 && n.y < this.MAP_H) {
          const dx = n.x - x;
          const dy = n.y - y;
          const h = heightMap[n.y * this.MAP_W + n.x];
          const downhill = currentH - h;
          const uphill = Math.max(0, h - currentH);
          const alignDot = dirX * dx + dirY * dy;
          const alignBias = alignDot > 0 ? -0.010 : 0.010;
          const diagPenalty = (dx !== 0 && dy !== 0) ? 0.002 : 0;
          const bendNoise = this.noise2d((n.x / this.MAP_W) * 13.5, (n.y / this.MAP_H) * 13.5, this.seed + 3703 + i);
          const bendBias = (bendNoise - 0.5) * 0.016;
          const visitedPenalty = visited.has(`${n.x},${n.y}`) ? 0.06 : 0;
          const slopeScore = h - downhill * 0.22 + uphill * 1.8;
          const score = slopeScore + alignBias + diagPenalty + bendBias + visitedPenalty;
          candidates.push({ score, x: n.x, y: n.y, h });
        }
      }
      
      if (!candidates.length) break;
      candidates.sort((a, b) => a.score - b.score);
      let pick = candidates[0];
      if (candidates.length > 1 && this.rand() < 0.20) pick = candidates[1];

      const nextX = pick.x;
      const nextY = pick.y;
      const nextH = pick.h;

      // Stuck
      if (nextX === x && nextY === y) break;
      if (nextH > currentH + 0.025) break;
      
      dirX = nextX - x;
      dirY = nextY - y;
      x = nextX;
      y = nextY;
    }
    
    return path;
}

export function placeVegetationAndMountains(heightMap) {
    const size = this.MAP_W * this.MAP_H;
    const forests = [];
    const mountains = [];
    const mountainMask = new Uint8Array(size);
    const forestMask = new Uint8Array(size);

    const mountainBaseChance = Math.min(0.9, CONST.WORLD.MOUNTAIN_DENSITY * 1.24);
    const forestBaseChance = Math.min(0.9, CONST.WORLD.FOREST_DENSITY * 1.14);

    // Pass 1: seed mountain candidates (height + ridge noise).
    for (let y = 0; y < this.MAP_H; y++) {
      for (let x = 0; x < this.MAP_W; x++) {
        const i = y * this.MAP_W + x;
        const h = heightMap[i];
        if (h <= CONST.WORLD.SHORE_MAX) continue;

        const nx = x / this.MAP_W;
        const ny = y / this.MAP_H;

        if (h > CONST.WORLD.MOUNTAIN_MIN - 0.08) {
          const ridgeA = this.noise2d(nx * 7.2, ny * 7.2, this.seed + 911);
          const ridgeB = this.noise2d(nx * 13.5, ny * 13.5, this.seed + 1403);
          const ridgeScore = ridgeA * 0.7 + ridgeB * 0.3;
          const steepness = clamp((h - (CONST.WORLD.MOUNTAIN_MIN - 0.08)) / 0.30, 0, 1);
          const ridgeGate = ridgeScore > 0.53 ? 1 : 0.30;
          const chance = mountainBaseChance * (0.40 + steepness * 0.95) * ridgeGate;
          if (this.rand() < chance) mountainMask[i] = 1;
        }
      }
    }

    // Pass 2: grow mountain chains based on neighborhood support.
    for (let y = 0; y < this.MAP_H; y++) {
      for (let x = 0; x < this.MAP_W; x++) {
        const i = y * this.MAP_W + x;
        const h = heightMap[i];
        if (h <= CONST.WORLD.MOUNTAIN_MIN - 0.08 || mountainMask[i]) continue;
        const neighbors = this.countMaskNeighbors(mountainMask, x, y);
        if (neighbors >= 4 && this.rand() < 0.72) mountainMask[i] = 1;
        else if (neighbors >= 3 && h > CONST.WORLD.MOUNTAIN_MIN + 0.02 && this.rand() < 0.46) mountainMask[i] = 1;
      }
    }

    // Pass 3: directional ridge extension (longer chains with shared orientation).
    const axisHorizontal = this.noise2d(0.13, 0.27, this.seed + 2221) > 0.5;
    const cardinalPrimary = axisHorizontal ? [[1, 0], [-1, 0]] : [[0, 1], [0, -1]];
    const diagonalPrimary = this.noise2d(0.61, 0.19, this.seed + 2231) > 0.5
      ? [[1, 1], [-1, -1]]
      : [[1, -1], [-1, 1]];
    const extendedMountains = new Uint8Array(mountainMask);
    for (let y = 0; y < this.MAP_H; y++) {
      for (let x = 0; x < this.MAP_W; x++) {
        const i = y * this.MAP_W + x;
        if (!mountainMask[i]) continue;

        const nx = x / this.MAP_W;
        const ny = y / this.MAP_H;
        const localAxis = this.noise2d(nx * 8.4, ny * 8.4, this.seed + 2249);
        const dirs = localAxis > 0.60 ? diagonalPrimary : cardinalPrimary;
        const runLen = 3 + Math.floor(this.noise2d(nx * 12.2, ny * 12.2, this.seed + 2257) * 4);

        for (const [dx, dy] of dirs) {
          for (let step = 1; step <= runLen; step++) {
            const tx = x + dx * step;
            const ty = y + dy * step;
            if (tx < 0 || ty < 0 || tx >= this.MAP_W || ty >= this.MAP_H) break;

            const ti = ty * this.MAP_W + tx;
            const h = heightMap[ti];
            if (h <= CONST.WORLD.MOUNTAIN_MIN - 0.10) break;

            const ridgeAlign = this.noise2d((tx / this.MAP_W) * 7.2, (ty / this.MAP_H) * 7.2, this.seed + 911);
            const ridgeBoost = ridgeAlign > 0.50 ? 1 : 0.56;
            const altitude = clamp((h - (CONST.WORLD.MOUNTAIN_MIN - 0.10)) / 0.34, 0, 1);
            const support = this.countMaskNeighbors(extendedMountains, tx, ty);
            const chance = (0.28 + altitude * 0.44 + support * 0.05) * ridgeBoost;
            if (this.rand() < chance) {
              extendedMountains[ti] = 1;

              // Light lateral thickening to avoid needle-like ridges.
              if (this.rand() < 0.20 + altitude * 0.18) {
                const sx = tx + dy;
                const sy = ty - dx;
                if (sx >= 0 && sy >= 0 && sx < this.MAP_W && sy < this.MAP_H) {
                  const si = sy * this.MAP_W + sx;
                  if ((heightMap[si] ?? 0) > CONST.WORLD.MOUNTAIN_MIN - 0.08) extendedMountains[si] = 1;
                }
              }
            } else if (step > 2) {
              break;
            }
          }
        }
      }
    }

    // Pass 3b: stitch one-tile gaps to keep ranges visually continuous.
    const stitchedMountains = new Uint8Array(extendedMountains);
    for (let y = 1; y < this.MAP_H - 1; y++) {
      for (let x = 1; x < this.MAP_W - 1; x++) {
        const i = y * this.MAP_W + x;
        if (stitchedMountains[i]) continue;
        const h = heightMap[i];
        if (h <= CONST.WORLD.MOUNTAIN_MIN - 0.06) continue;
        const ewBridge = extendedMountains[i - 1] && extendedMountains[i + 1];
        const nsBridge = extendedMountains[i - this.MAP_W] && extendedMountains[i + this.MAP_W];
        const d1Bridge = extendedMountains[i - this.MAP_W - 1] && extendedMountains[i + this.MAP_W + 1];
        const d2Bridge = extendedMountains[i - this.MAP_W + 1] && extendedMountains[i + this.MAP_W - 1];
        if ((ewBridge || nsBridge || d1Bridge || d2Bridge) && this.rand() < 0.62) {
          stitchedMountains[i] = 1;
        }
      }
    }

    // Pass 3c: carve controlled pass gaps for strategic movement corridors.
    const passCarvedMountains = new Uint8Array(stitchedMountains);
    for (let y = 1; y < this.MAP_H - 1; y++) {
      for (let x = 1; x < this.MAP_W - 1; x++) {
        const i = y * this.MAP_W + x;
        if (!passCarvedMountains[i]) continue;
        const h = heightMap[i];
        if (h > CONST.WORLD.MOUNTAIN_MIN + 0.22) continue;
        const ew = passCarvedMountains[i - 1] && passCarvedMountains[i + 1];
        const ns = passCarvedMountains[i - this.MAP_W] && passCarvedMountains[i + this.MAP_W];
        if (!ew && !ns) continue;
        const dense = this.countMaskNeighbors(passCarvedMountains, x, y) >= 4;
        if (!dense) continue;
        const passNoise = this.noise2d((x / this.MAP_W) * 9.1, (y / this.MAP_H) * 9.1, this.seed + 2461);
        if (passNoise > 0.63 && passNoise < 0.74) {
          passCarvedMountains[i] = 0;
          if (ew && this.rand() < 0.35) {
            const py = y + (this.rand() < 0.5 ? -1 : 1);
            if (py > 0 && py < this.MAP_H - 1) passCarvedMountains[py * this.MAP_W + x] = 0;
          } else if (ns && this.rand() < 0.35) {
            const px = x + (this.rand() < 0.5 ? -1 : 1);
            if (px > 0 && px < this.MAP_W - 1) passCarvedMountains[y * this.MAP_W + px] = 0;
          }
        }
      }
    }
    mountainMask.set(passCarvedMountains);

    // Pass 4: prune isolated mountains and export.
    for (let y = 0; y < this.MAP_H; y++) {
      for (let x = 0; x < this.MAP_W; x++) {
        const i = y * this.MAP_W + x;
        if (!mountainMask[i]) continue;
        const h = heightMap[i];
        const neighbors = this.countMaskNeighbors(mountainMask, x, y);
        const keep = neighbors >= 1 || (h > CONST.WORLD.MOUNTAIN_MIN + 0.08 && this.rand() < 0.54);
        if (keep) mountains.push({ x, y });
      }
    }

    // Pass 5: seed forests (moisture + canopy noise, avoid mountain cores).
    for (let y = 0; y < this.MAP_H; y++) {
      for (let x = 0; x < this.MAP_W; x++) {
        const i = y * this.MAP_W + x;
        const h = heightMap[i];
        if (h <= CONST.WORLD.SHORE_MAX || mountainMask[i]) continue;

        const nx = x / this.MAP_W;
        const ny = y / this.MAP_H;
        const moisture = this.noise2d(nx * 5.5, ny * 5.5, this.seed + 701);
        const canopy = this.noise2d(nx * 11.2, ny * 11.2, this.seed + 1701);
        const glade = this.noise2d(nx * 2.8, ny * 2.8, this.seed + 2053);
        const hillFactor = clamp((h - CONST.WORLD.SHORE_MAX) / (CONST.WORLD.MOUNTAIN_MIN - CONST.WORLD.SHORE_MAX + 0.001), 0, 1);
        const mountainAdj = this.countMaskNeighbors(mountainMask, x, y);

        let chance = forestBaseChance * (0.46 + moisture * 0.72);
        chance *= canopy > 0.45 ? 1.08 : 0.42;
        if (glade > 0.44 && glade < 0.58) chance *= 0.60;
        else if (glade > 0.72) chance *= 0.92;
        chance *= (1 - hillFactor * 0.45);
        if (mountainAdj >= 2) chance *= 0.58;
        if (this.rand() < chance) forestMask[i] = 1;
      }
    }

    // Pass 6: grow forests into clumps.
    for (let y = 0; y < this.MAP_H; y++) {
      for (let x = 0; x < this.MAP_W; x++) {
        const i = y * this.MAP_W + x;
        const h = heightMap[i];
        if (h <= CONST.WORLD.SHORE_MAX || h >= CONST.WORLD.MOUNTAIN_MIN || mountainMask[i] || forestMask[i]) continue;
        const neighbors = this.countMaskNeighbors(forestMask, x, y);
        const nx = x / this.MAP_W;
        const ny = y / this.MAP_H;
        const clumpNoise = this.noise2d(nx * 9.7, ny * 9.7, this.seed + 2701);
        if (neighbors >= 5 && clumpNoise > 0.34 && this.rand() < 0.42) forestMask[i] = 1;
        else if (neighbors >= 4 && clumpNoise > 0.44 && this.rand() < 0.31) forestMask[i] = 1;
        else if (neighbors >= 3 && clumpNoise > 0.56 && this.rand() < 0.17) forestMask[i] = 1;
      }
    }

    // Pass 7: remove isolated speckles and export.
    for (let y = 0; y < this.MAP_H; y++) {
      for (let x = 0; x < this.MAP_W; x++) {
        const i = y * this.MAP_W + x;
        if (!forestMask[i]) continue;
        const h = heightMap[i];
        if (h >= CONST.WORLD.MOUNTAIN_MIN) continue;
        const neighbors = this.countMaskNeighbors(forestMask, x, y);
        if (neighbors >= 7 && this.rand() < 0.14) continue;
        if (neighbors >= 2 || (neighbors >= 1 && this.rand() < 0.10) || this.rand() < 0.015) forests.push({ x, y });
      }
    }

    return { forests, mountains };
}

export function countMaskNeighbors(mask, x, y) {
    let count = 0;
    for (let dy = -1; dy <= 1; dy++) {
      for (let dx = -1; dx <= 1; dx++) {
        if (dx === 0 && dy === 0) continue;
        const nx = x + dx;
        const ny = y + dy;
        if (nx < 0 || ny < 0 || nx >= this.MAP_W || ny >= this.MAP_H) continue;
        if (mask[ny * this.MAP_W + nx]) count++;
      }
    }
    return count;
}
