import * as CONST from '../constants.js';
import { TERRAIN, FLAGS } from './map-data.js';

// The historical asset world was intentionally removed. Callers may still
// supply a new explicit manifest and URLs when the replacement is developed.
export const manifest = Object.freeze({ id: 'no-world-map-assets', files: {} });
function assetTileToLatLon(x, y, width, height, bbox = manifest?.bbox) {
  const west = Number(bbox?.west);
  const east = Number(bbox?.east);
  const south = Number(bbox?.south);
  const north = Number(bbox?.north);
  if (![west, east, south, north].every(Number.isFinite) || width <= 1 || height <= 1) {
    return { lat: 0, lon: 0 };
  }
  return {
    lon: west + ((x + 0.5) / width) * (east - west),
    lat: north - ((y + 0.5) / height) * (north - south),
  };
}

function visualNoise(x, y, seed = 0) {
  const n = Math.sin((x * 12.9898) + (y * 78.233) + seed * 37.719) * 43758.5453;
  return n - Math.floor(n);
}

export function isSingleGrassWorldMapMode() {
  return CONST.WORLD?.WORLD_MAP_FORCE_SINGLE_GRASS_BIOME !== false;
}

function inRect(lon, lat, west, south, east, north) {
  return lon >= west && lon <= east && lat >= south && lat <= north;
}

function classifyVisualLandBiome(x, y, width, height, assetManifest = manifest) {
  const { lat, lon } = assetTileToLatLon(x, y, width, height, assetManifest?.bbox);
  const local = visualNoise(x * 0.37, y * 0.37, 11);
  const broad = visualNoise(x * 0.045, y * 0.045, 17);
  const fine = visualNoise(x * 1.7, y * 1.7, 23);

  const mountainBelt =
    inRect(lon, lat, 5.0, 43.0, 16.5, 48.5) // Alps
    || inRect(lon, lat, 12.5, 41.0, 19.0, 46.5) // Dinaric/Adriatic mountains
    || inRect(lon, lat, 34.0, 39.0, 48.0, 44.5) // Caucasus
    || inRect(lon, lat, -8.5, 29.0, 11.0, 36.5) // Atlas / North Africa highlands
    || inRect(lon, lat, 27.0, 37.0, 42.5, 41.8) // Anatolian ranges
    || inRect(lon, lat, 5.0, 59.0, 31.0, 70.5); // Scandinavian highlands

  if (mountainBelt && (broad > 0.30 || local > 0.56)) {
    return broad > 0.66 || local > 0.78 ? CONST.BIOME.MOUNTAIN : CONST.BIOME.HILLS;
  }

  const aridSouth = lat < 34.5 && lon > -12 && lon < 42;
  if (aridSouth && broad > 0.22) return CONST.BIOME.HILLS;

  const forestClimate =
    (lat >= 45 && lat <= 62 && lon >= -6 && lon <= 37)
    || (lat >= 50 && lon >= 24 && lon <= 52)
    || (lat >= 39 && lat <= 46 && lon >= 24 && lon <= 41);
  if (forestClimate && ((broad * 0.55 + local * 0.33 + fine * 0.12) > 0.49)) {
    return CONST.BIOME.FOREST;
  }

  if (lat > 63 && broad > 0.66) return CONST.BIOME.HILLS;
  return CONST.BIOME.PLAINS;
}

function isWaterTile(terrain, index) {
  return terrain[index] === TERRAIN.WATER;
}

function countNeighborMatches(biomes, width, height, x, y, predicate) {
  let count = 0;
  for (let dy = -1; dy <= 1; dy += 1) {
    for (let dx = -1; dx <= 1; dx += 1) {
      if (!dx && !dy) continue;
      const nx = x + dx;
      const ny = y + dy;
      if (nx < 0 || ny < 0 || nx >= width || ny >= height) continue;
      if (predicate(biomes[(ny * width) + nx], nx, ny)) count += 1;
    }
  }
  return count;
}

function hasAdjacentWater(terrain, width, height, x, y) {
  for (let dy = -1; dy <= 1; dy += 1) {
    for (let dx = -1; dx <= 1; dx += 1) {
      if (!dx && !dy) continue;
      const nx = x + dx;
      const ny = y + dy;
      if (nx < 0 || ny < 0 || nx >= width || ny >= height) continue;
      if (isWaterTile(terrain, (ny * width) + nx)) return true;
    }
  }
  return false;
}

function smoothVisualBiomes(terrain, biomes, width, height) {
  const next = biomes.slice();
  for (let y = 0; y < height; y += 1) {
    const row = y * width;
    for (let x = 0; x < width; x += 1) {
      const i = row + x;
      if (isWaterTile(terrain, i)) continue;
      if (hasAdjacentWater(terrain, width, height, x, y)) {
        next[i] = CONST.BIOME.SHORE;
        continue;
      }

      const current = biomes[i];
      const counts = new Map();
      let bestBiome = current;
      let bestCount = 0;
      for (let dy = -1; dy <= 1; dy += 1) {
        for (let dx = -1; dx <= 1; dx += 1) {
          if (!dx && !dy) continue;
          const nx = x + dx;
          const ny = y + dy;
          if (nx < 0 || ny < 0 || nx >= width || ny >= height) continue;
          const ni = (ny * width) + nx;
          if (isWaterTile(terrain, ni)) continue;
          const biome = biomes[ni];
          const count = (counts.get(biome) || 0) + 1;
          counts.set(biome, count);
          if (count > bestCount) {
            bestCount = count;
            bestBiome = biome;
          }
        }
      }

      const currentCount = counts.get(current) || 0;
      if (bestBiome !== current && bestCount >= 5 && currentCount <= 2) {
        next[i] = bestBiome;
      }
    }
  }
  return next;
}

function buildFeatureAnchors({
  terrain,
  biomes,
  width,
  height,
  targetBiomes,
  stride,
  density,
  noiseSeed,
  minNeighborSupport = 3,
}) {
  const anchors = [];
  const targetSet = new Set(targetBiomes);
  const safeStride = Math.max(1, Math.floor(Number(stride) || 1));
  const safeDensity = Math.max(0.05, Math.min(0.98, Number(density) || 0.5));

  for (let by = 0; by < height; by += safeStride) {
    for (let bx = 0; bx < width; bx += safeStride) {
      let best = null;
      let bestScore = -Infinity;
      const yEnd = Math.min(height, by + safeStride);
      const xEnd = Math.min(width, bx + safeStride);
      for (let y = by; y < yEnd; y += 1) {
        const row = y * width;
        for (let x = bx; x < xEnd; x += 1) {
          const i = row + x;
          if (isWaterTile(terrain, i)) continue;
          const biome = biomes[i];
          if (!targetSet.has(biome)) continue;

          const support = countNeighborMatches(
            biomes,
            width,
            height,
            x,
            y,
            (neighborBiome) => targetSet.has(neighborBiome),
          );
          const localNoise = visualNoise(x * 0.41, y * 0.41, noiseSeed);
          const broadNoise = visualNoise(x * 0.13, y * 0.13, noiseSeed + 19);
          const coastalPenalty = hasAdjacentWater(terrain, width, height, x, y) ? 1.35 : 0;
          const score = support + (localNoise * 0.85) + (broadNoise * 0.55) - coastalPenalty;
          if (score > bestScore) {
            bestScore = score;
            best = { x, y, support };
          }
        }
      }

      if (!best) continue;
      const supportBoost = Math.max(0, best.support - minNeighborSupport) * 0.05;
      const keepChance = Math.max(0.08, Math.min(0.98, safeDensity + supportBoost));
      const keepNoise = visualNoise(best.x * 0.73, best.y * 0.73, noiseSeed + 101);
      if (best.support >= minNeighborSupport && keepNoise <= keepChance) {
        anchors.push({ x: best.x, y: best.y });
      }
    }
  }

  return anchors;
}

export function buildVisualFeatureLayers(terrain, biomes, width, height, assetManifest = manifest) {
  const flags = new Uint16Array(terrain.length);
  if (isSingleGrassWorldMapMode()) {
    biomes.fill(CONST.BIOME.PLAINS);
    const forests = buildFeatureAnchors({
      terrain,
      biomes,
      width,
      height,
      targetBiomes: [CONST.BIOME.PLAINS],
      stride: Math.max(3, Number(CONST.WORLD?.WORLD_MAP_FOREST_STRIDE) || 5),
      density: Number(CONST.WORLD?.WORLD_MAP_FOREST_DENSITY) || 0.34,
      noiseSeed: 101,
      minNeighborSupport: 4,
    });
    for (const forest of forests) {
      flags[(forest.y * width) + forest.x] |= FLAGS.FOREST;
    }
    return { flags, forests, mountains: [] };
  }

  for (let y = 0; y < height; y += 1) {
    const row = y * width;
    for (let x = 0; x < width; x += 1) {
      const i = row + x;
      if (isWaterTile(terrain, i)) {
        biomes[i] = CONST.BIOME.SEA;
        continue;
      }
      biomes[i] = classifyVisualLandBiome(x, y, width, height, assetManifest);
    }
  }

  const smoothedBiomes = smoothVisualBiomes(terrain, biomes, width, height);
  biomes.set(smoothedBiomes);

  for (let i = 0; i < terrain.length; i += 1) {
    if (isWaterTile(terrain, i)) continue;
    const biome = biomes[i];
    if (biome === CONST.BIOME.FOREST) {
      flags[i] |= FLAGS.FOREST;
    } else if (biome === CONST.BIOME.MOUNTAIN || biome === CONST.BIOME.HILLS) {
      flags[i] |= FLAGS.MOUNTAIN;
    }
  }

  const forests = buildFeatureAnchors({
    terrain,
    biomes,
    width,
    height,
    targetBiomes: [CONST.BIOME.FOREST],
    stride: CONST.WORLD?.VISUAL_FEATURE_STRIDE || 2,
    density: CONST.WORLD?.FOREST_ANCHOR_DENSITY || 0.76,
    noiseSeed: 101,
    minNeighborSupport: 3,
  });
  const mountains = buildFeatureAnchors({
    terrain,
    biomes,
    width,
    height,
    targetBiomes: [CONST.BIOME.MOUNTAIN, CONST.BIOME.HILLS],
    stride: Math.max(2, Number(CONST.WORLD?.VISUAL_FEATURE_STRIDE) || 2),
    density: CONST.WORLD?.MOUNTAIN_ANCHOR_DENSITY || 0.61,
    noiseSeed: 137,
    minNeighborSupport: 2,
  });

  return { flags, forests, mountains };
}
