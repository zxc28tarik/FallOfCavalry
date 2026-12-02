import * as CONST from '../constants.js';
import * as utils from '../utils.js';
import { TERRAIN as MAP_TERRAIN } from './map-data.js';

export function buildHeightField() {
    const tx = this.MAP_W;
    const ty = this.MAP_H;
    const arr = new Float32Array(tx * ty);
    
    // Multi-octave noise
    for (let y = 0; y < ty; y++) {
      for (let x = 0; x < tx; x++) {
        const i = y * tx + x;
        const nx = x / tx;
        const ny = y / ty;
        
        let val = 0;
        val += this.noise2d(nx * 2, ny * 2, this.seed) * 0.5;
        val += this.noise2d(nx * 4, ny * 4, this.seed + 100) * 0.25;
        val += this.noise2d(nx * 8, ny * 8, this.seed + 200) * 0.125;
        val += this.noise2d(nx * 16, ny * 16, this.seed + 300) * 0.0625;
        
        // Island shape (distance from center)
        const dx = nx - 0.5;
        const dy = ny - 0.5;
        const distFromCenter = Math.sqrt(dx * dx + dy * dy);
        const islandFactor = 1.0 - Math.min(1, distFromCenter * 0.85);
        
        val *= islandFactor;
        
        arr[i] = utils.clamp(val, 0, 1);
      }
    }
    
    return arr;
}

export function noise2d(x, y, seed) {
    // Simple hash-based noise
    const n = Math.sin(x * 12.9898 + y * 78.233 + seed * 0.001) * 43758.5453;
    return (n - Math.floor(n));
}

export function blurField(arr, w, h, radius) {
    const temp = new Float32Array(arr.length);
    
    for (let r = 0; r < radius; r++) {
      for (let y = 0; y < h; y++) {
        for (let x = 0; x < w; x++) {
          let sum = 0;
          let count = 0;
          
          for (let dy = -1; dy <= 1; dy++) {
            for (let dx = -1; dx <= 1; dx++) {
              const nx = x + dx;
              const ny = y + dy;
              if (nx >= 0 && nx < w && ny >= 0 && ny < h) {
                sum += arr[ny * w + nx];
                count++;
              }
            }
          }
          
          temp[y * w + x] = sum / count;
        }
      }
      
      // Copy back
      for (let i = 0; i < arr.length; i++) {
        arr[i] = temp[i];
      }
    }
}

export function normalizeField(arr) {
    let min = Number.POSITIVE_INFINITY;
    let max = Number.NEGATIVE_INFINITY;
    for (let i = 0; i < arr.length; i++) {
      const v = arr[i];
      if (v < min) min = v;
      if (v > max) max = v;
    }
    const span = max - min;
    if (!Number.isFinite(span) || span < 1e-6) return;
    for (let i = 0; i < arr.length; i++) {
      arr[i] = utils.clamp((arr[i] - min) / span, 0, 1);
    }
}

export function buildDistanceToSea(heightMap, w, h) {
    const dist = new Float32Array(w * h);
    const queue = new Uint32Array(w * h);
    let head = 0;
    let tail = 0;
    
    // Initialize - deniz tile'ları 0, diğerleri infinity
    for (let i = 0; i < w * h; i++) {
      if (heightMap[i] < CONST.WORLD.SEA_LEVEL) {
        dist[i] = 0;
        queue[tail++] = i;
      } else {
        dist[i] = 9999;
      }
    }
    
    // BFS
    while (head < tail) {
      const idx = queue[head++];
      const x = idx % w;
      const y = Math.floor(idx / w);
      const currentDist = dist[idx];
      
      const newDist = currentDist + 1;

      if (x + 1 < w) {
        const ni = idx + 1;
        if (newDist < dist[ni]) {
          dist[ni] = newDist;
          queue[tail++] = ni;
        }
      }

      if (x > 0) {
        const ni = idx - 1;
        if (newDist < dist[ni]) {
          dist[ni] = newDist;
          queue[tail++] = ni;
        }
      }

      if (y + 1 < h) {
        const ni = idx + w;
        if (newDist < dist[ni]) {
          dist[ni] = newDist;
          queue[tail++] = ni;
        }
      }

      if (y > 0) {
        const ni = idx - w;
        if (newDist < dist[ni]) {
          dist[ni] = newDist;
          queue[tail++] = ni;
        }
      }
    }
    
    return dist;
}

export function terrainIdAt(terrainSource, index) {
    return terrainSource?.[index] ?? MAP_TERRAIN.GRASS;
}

export function isWaterTerrainAt(terrainSource, index) {
    return this.terrainIdAt(terrainSource, index) === MAP_TERRAIN.WATER;
}

export function isShoreTerrainAt(terrainSource, index) {
    return this.terrainIdAt(terrainSource, index) === MAP_TERRAIN.SHORE;
}

export function createTerrainLayer(heightMap, distToSea) {
    const terrain = new Uint8Array(this.MAP_W * this.MAP_H);

    for (let y = 0; y < this.MAP_H; y++) {
      for (let x = 0; x < this.MAP_W; x++) {
        const i = y * this.MAP_W + x;
        const h = heightMap[i];
        const d = distToSea[i];

        let type = MAP_TERRAIN.GRASS;

        if (h < CONST.WORLD.SEA_LEVEL) {
          type = MAP_TERRAIN.WATER;
        } else if (h < CONST.WORLD.SHORE_MAX && d <= 1) {
          type = MAP_TERRAIN.SHORE;
        } else if (h > CONST.WORLD.SNOW_ALTITUDE) {
          type = MAP_TERRAIN.SNOW;
        } else if (h > CONST.WORLD.MOUNTAIN_MIN) {
          type = MAP_TERRAIN.MOUNTAIN;
        }

        terrain[i] = type;
      }
    }

    this.smoothTerrainLayer(terrain, heightMap);
    return terrain;
}

export function smoothTerrainLayer(terrain, heightMap) {
    const out = new Uint8Array(terrain);
    const idxOf = (x, y) => y * this.MAP_W + x;

    const countCardinal = (arr, x, y, matchFn) => {
      let c = 0;
      const dirs = [[0, -1], [1, 0], [0, 1], [-1, 0]];
      for (const [dx, dy] of dirs) {
        const nx = x + dx;
        const ny = y + dy;
        if (nx < 0 || ny < 0 || nx >= this.MAP_W || ny >= this.MAP_H) continue;
        const ni = idxOf(nx, ny);
        if (matchFn(arr[ni])) c++;
      }
      return c;
    };

    const count8 = (arr, x, y, matchFn) => {
      let c = 0;
      for (let dy = -1; dy <= 1; dy++) {
        for (let dx = -1; dx <= 1; dx++) {
          if (!dx && !dy) continue;
          const nx = x + dx;
          const ny = y + dy;
          if (nx < 0 || ny < 0 || nx >= this.MAP_W || ny >= this.MAP_H) continue;
          const ni = idxOf(nx, ny);
          if (matchFn(arr[ni])) c++;
        }
      }
      return c;
    };

    const isWater = (t) => t === MAP_TERRAIN.WATER;
    const isMountainLike = (t) => t === MAP_TERRAIN.MOUNTAIN || t === MAP_TERRAIN.SNOW;

    for (let y = 0; y < this.MAP_H; y++) {
      for (let x = 0; x < this.MAP_W; x++) {
        const i = idxOf(x, y);
        const type = out[i];
        const h = heightMap[i] ?? 0;
        if (type === MAP_TERRAIN.WATER) {
          const waterN = countCardinal(out, x, y, isWater);
          if (waterN <= 1 && h > CONST.WORLD.SEA_LEVEL - 0.03) out[i] = MAP_TERRAIN.SHORE;
          continue;
        }
        if (type === MAP_TERRAIN.SHORE) {
          const waterN = countCardinal(out, x, y, isWater);
          if (waterN === 0 || (waterN === 1 && h > CONST.WORLD.SEA_LEVEL + 0.01)) out[i] = MAP_TERRAIN.GRASS;
          else if (waterN >= 3 && h < CONST.WORLD.SEA_LEVEL + 0.015) out[i] = MAP_TERRAIN.WATER;
          continue;
        }
        if (type === MAP_TERRAIN.MOUNTAIN) {
          const mN = count8(out, x, y, isMountainLike);
          if (mN <= 1 && h < CONST.WORLD.MOUNTAIN_MIN + 0.05) out[i] = MAP_TERRAIN.GRASS;
        }
      }
    }

    const refined = out.slice();
    for (let y = 0; y < this.MAP_H; y++) {
      for (let x = 0; x < this.MAP_W; x++) {
        const i = idxOf(x, y);
        const type = out[i];
        const h = heightMap[i] ?? 0;
        const water4 = countCardinal(out, x, y, isWater);
        const water8 = count8(out, x, y, isWater);

        if (type === MAP_TERRAIN.GRASS) {
          if (h < CONST.WORLD.SEA_LEVEL + 0.06 && water4 >= 1 && water8 >= 2) {
            refined[i] = MAP_TERRAIN.SHORE;
          }
          continue;
        }

        if (type === MAP_TERRAIN.SHORE) {
          if (water4 === 0 && water8 <= 1) refined[i] = MAP_TERRAIN.GRASS;
          else if (water4 <= 1 && water8 <= 2 && h > CONST.WORLD.SEA_LEVEL + 0.006) refined[i] = MAP_TERRAIN.GRASS;
          else if (water4 >= 3 && water8 >= 5 && h < CONST.WORLD.SEA_LEVEL + 0.01) refined[i] = MAP_TERRAIN.WATER;
          continue;
        }

        if (type === MAP_TERRAIN.WATER) {
          const shore4 = countCardinal(out, x, y, (t) => t === MAP_TERRAIN.SHORE);
          if (shore4 === 0 && water4 <= 1 && h > CONST.WORLD.SEA_LEVEL - 0.01) {
            refined[i] = MAP_TERRAIN.SHORE;
          }
        }
      }
    }

    for (let y = 1; y < this.MAP_H - 1; y++) {
      for (let x = 1; x < this.MAP_W - 1; x++) {
        const i = idxOf(x, y);
        if (refined[i] !== MAP_TERRAIN.SHORE) continue;
        const h = heightMap[i] ?? 0;
        const cardWater = countCardinal(refined, x, y, isWater);
        const diagWater = count8(refined, x, y, isWater);
        if (cardWater === 0 && diagWater >= 2 && h > CONST.WORLD.SEA_LEVEL + 0.025) {
          refined[i] = MAP_TERRAIN.GRASS;
        }
      }
    }

    this.reduceInlandWater(refined, heightMap);

    terrain.set(refined);
}

export function reduceInlandWater(types, heightMap) {
    const size = this.MAP_W * this.MAP_H;
    const visited = new Uint8Array(size);
    const maxInlandLakeTiles = Math.max(60, Math.floor(size * 0.00018));
    const idxOf = (x, y) => y * this.MAP_W + x;
    const dirs = [[1, 0], [-1, 0], [0, 1], [0, -1]];

    for (let y = 0; y < this.MAP_H; y++) {
      for (let x = 0; x < this.MAP_W; x++) {
        const start = idxOf(x, y);
        if (visited[start] || types[start] !== MAP_TERRAIN.WATER) continue;

        const stack = [start];
        visited[start] = 1;
        const component = [];
        let touchesBoundary = (x <= 1 || y <= 1 || x >= this.MAP_W - 2 || y >= this.MAP_H - 2);

        while (stack.length) {
          const ci = stack.pop();
          component.push(ci);
          const cx = ci % this.MAP_W;
          const cy = Math.floor(ci / this.MAP_W);
          if (cx <= 1 || cy <= 1 || cx >= this.MAP_W - 2 || cy >= this.MAP_H - 2) touchesBoundary = true;

          for (const [dx, dy] of dirs) {
            const nx = cx + dx;
            const ny = cy + dy;
            if (nx < 0 || ny < 0 || nx >= this.MAP_W || ny >= this.MAP_H) continue;
            const ni = idxOf(nx, ny);
            if (visited[ni] || types[ni] !== MAP_TERRAIN.WATER) continue;
            visited[ni] = 1;
            stack.push(ni);
          }
        }

        if (touchesBoundary || component.length > maxInlandLakeTiles) continue;
        for (const ci of component) {
          const h = heightMap[ci] ?? 0;
          types[ci] = h < CONST.WORLD.SEA_LEVEL + 0.004 ? MAP_TERRAIN.SHORE : MAP_TERRAIN.GRASS;
        }
      }
    }
}

export function createBiomes(terrainSource, heightMap) {
    const size = this.MAP_W * this.MAP_H;
    const biomes = new Uint8Array(size);

    for (let y = 0; y < this.MAP_H; y++) {
      const latitude = y / Math.max(1, this.MAP_H - 1);
      for (let x = 0; x < this.MAP_W; x++) {
        const idx = y * this.MAP_W + x;
        const terrainId = this.terrainIdAt(terrainSource, idx);
        const h = heightMap[idx] ?? 0;

        if (terrainId === MAP_TERRAIN.WATER) {
          biomes[idx] = CONST.BIOME.SEA;
          continue;
        }
        if (terrainId === MAP_TERRAIN.SHORE) {
          biomes[idx] = CONST.BIOME.SHORE;
          continue;
        }

        const coldFactor = Math.max(0, (CONST.BIOME_BAND_PARAMS.COLD_BAND_EDGE + CONST.BIOME_BAND_PARAMS.COLD_BAND_BLEND - latitude) / CONST.BIOME_BAND_PARAMS.COLD_BAND_BLEND);
        const isColdBand = latitude < CONST.BIOME_BAND_PARAMS.COLD_BAND_EDGE;
        const moisture = this.noise2d(x / this.MAP_W * 5, y / this.MAP_H * 5, this.seed + 700);
        const rugged = this.noise2d(x / this.MAP_W * 6, y / this.MAP_H * 6, this.seed + 1337);

        let biome = CONST.BIOME.PLAINS;
        if (h > CONST.BIOME_BAND_PARAMS.SNOW_HEIGHT || isColdBand || (coldFactor > 0.6 && h > CONST.BIOME_BAND_PARAMS.HILL_HEIGHT)) {
          biome = CONST.BIOME.SNOW;
        } else if (h > CONST.BIOME_BAND_PARAMS.MOUNTAIN_HEIGHT || (rugged > 0.90 && h > CONST.WORLD.SHORE_MAX + 0.10)) {
          biome = CONST.BIOME.MOUNTAIN;
        } else if (h > CONST.BIOME_BAND_PARAMS.HILL_HEIGHT || (rugged > 0.78 && h > CONST.WORLD.SHORE_MAX + 0.08)) {
          biome = CONST.BIOME.HILLS;
        } else if (moisture > (1 - (CONST.BIOME_BAND_PARAMS.FOREST_BASE_CHANCE + CONST.BIOME_BAND_PARAMS.FOREST_MOISTURE_WEIGHT * (1 - coldFactor)))) {
          biome = CONST.BIOME.FOREST;
        }

        biomes[idx] = biome;
      }
    }

    return this.smoothBiomes(biomes, terrainSource);
}

export function smoothBiomes(biomes, terrainSource) {
    const out = new Uint8Array(biomes);
    for (let y = 0; y < this.MAP_H; y++) {
      for (let x = 0; x < this.MAP_W; x++) {
        const idx = y * this.MAP_W + x;
        const terrainId = this.terrainIdAt(terrainSource, idx);
        if (terrainId === MAP_TERRAIN.WATER || terrainId === MAP_TERRAIN.SHORE) continue;

        const counts = new Map();
        let total = 0;
        for (let dy = -CONST.BIOME_BAND_PARAMS.SMOOTH_RADIUS; dy <= CONST.BIOME_BAND_PARAMS.SMOOTH_RADIUS; dy++) {
          for (let dx = -CONST.BIOME_BAND_PARAMS.SMOOTH_RADIUS; dx <= CONST.BIOME_BAND_PARAMS.SMOOTH_RADIUS; dx++) {
            const nx = x + dx;
            const ny = y + dy;
            if (nx < 0 || ny < 0 || nx >= this.MAP_W || ny >= this.MAP_H) continue;
            const ni = ny * this.MAP_W + nx;
            const nt = this.terrainIdAt(terrainSource, ni);
            if (nt === MAP_TERRAIN.WATER || nt === MAP_TERRAIN.SHORE) continue;
            const b = biomes[ni];
            counts.set(b, (counts.get(b) || 0) + 1);
            total++;
          }
        }

        let majority = biomes[idx];
        let maxCount = 0;
        counts.forEach((count, biome) => {
          if (count > maxCount) {
            maxCount = count;
            majority = biome;
          }
        });

        if (majority !== biomes[idx] && maxCount >= Math.ceil(total * 0.55)) {
          out[idx] = majority;
        }
      }
    }

    return out;
}
