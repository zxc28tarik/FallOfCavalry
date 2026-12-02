import * as CONST from '../constants.js';
import { MapData, TERRAIN, HEIGHT_ENCODING, HEIGHT_RANGE } from './map-data.js';
import { manifest, isSingleGrassWorldMapMode, buildVisualFeatureLayers } from './world-map-visual-layers.js';
import { nowMs, sha256Hex, fetchArrayBuffer, fetchJson } from './world-map-asset-io.js';

export const ASSET_OWNER_ID_TO_FACTION_ID = Object.freeze({
  1: 'ottoman',
  2: 'spanish',
  3: 'austria',
  4: 'hre',
  5: 'france',
  6: 'netherlands',
  7: 'portugal',
  8: 'sweden',
  9: 'denmark',
  10: 'polish',
  11: 'russia',
  12: 'safavid',
  13: 'venice',
  14: 'genoa',
  15: 'papal_states',
  16: 'swiss',
  17: 'morocco',
  18: 'tuscany',
  19: 'savoy',
});

export const DEFAULT_WORLD_MAP_ASSET_URLS = Object.freeze({
  owner: null,
  terrain: null,
  factionColors: null,
});
function roundScale(value, digits = 4) {
  if (!Number.isFinite(value)) return null;
  const factor = 10 ** digits;
  return Math.round(value * factor) / factor;
}

export function computeWorldScale(assetManifest = manifest, tileSizePx = CONST.WORLD?.TILE_SIZE || 32) {
  const manifestScale = assetManifest?.worldScale;
  if (manifestScale && typeof manifestScale === 'object') {
    return {
      ...manifestScale,
      tileSizePx: Number(manifestScale.tileSizePx) || Number(tileSizePx) || 32,
    };
  }

  const bbox = assetManifest?.bbox;
  const width = Number(assetManifest?.width);
  const height = Number(assetManifest?.height);
  if (!bbox || !Number.isFinite(width) || !Number.isFinite(height) || width <= 0 || height <= 0) {
    return null;
  }

  const south = Number(bbox.south);
  const north = Number(bbox.north);
  const west = Number(bbox.west);
  const east = Number(bbox.east);
  if (![south, north, west, east].every(Number.isFinite) || north <= south || east <= west) {
    return null;
  }

  const kmPerDegree = 111.32;
  const centerLatitude = (south + north) / 2;
  const widthKm = (east - west) * kmPerDegree * Math.cos((centerLatitude * Math.PI) / 180);
  const heightKm = (north - south) * kmPerDegree;
  const kmPerTileX = widthKm / width;
  const kmPerTileY = heightKm / height;
  const safeTileSizePx = Math.max(1, Number(tileSizePx) || 32);

  return {
    unit: 'km',
    calculation: 'spherical-mid-latitude-approximation',
    centerLatitude: roundScale(centerLatitude, 2),
    approxWidthKm: roundScale(widthKm, 2),
    approxHeightKm: roundScale(heightKm, 2),
    kmPerTileX: roundScale(kmPerTileX),
    kmPerTileY: roundScale(kmPerTileY),
    averageKmPerTile: roundScale((kmPerTileX + kmPerTileY) / 2),
    kmPerWorldPixelX: roundScale(kmPerTileX / safeTileSizePx, 5),
    kmPerWorldPixelY: roundScale(kmPerTileY / safeTileSizePx, 5),
    tileSizePx: safeTileSizePx,
  };
}
function assertByteLength(view, expected, name) {
  if (view.byteLength !== expected) {
    throw new RangeError(`${name} byte length ${view.byteLength} does not match expected ${expected}`);
  }
}

function buildFactionZones(ownerAsset, width, height, ownerIdToFactionId = ASSET_OWNER_ID_TO_FACTION_ID) {
  const bounds = new Map();
  for (let y = 0; y < height; y++) {
    const row = y * width;
    for (let x = 0; x < width; x++) {
      const ownerId = ownerAsset[row + x];
      const owner = ownerIdToFactionId[ownerId];
      if (!owner) continue;
      const old = bounds.get(owner) || { owner, minX: x, minY: y, maxX: x, maxY: y, tileCount: 0 };
      old.minX = Math.min(old.minX, x);
      old.minY = Math.min(old.minY, y);
      old.maxX = Math.max(old.maxX, x);
      old.maxY = Math.max(old.maxY, y);
      old.tileCount++;
      bounds.set(owner, old);
    }
  }

  return [...bounds.values()].map((b) => ({
    owner: b.owner,
    x: b.minX,
    y: b.minY,
    w: b.maxX - b.minX + 1,
    h: b.maxY - b.minY + 1,
    tileCount: b.tileCount,
  }));
}

function buildOwnerStats(ownerAsset, width, height, ownerIdToFactionId = ASSET_OWNER_ID_TO_FACTION_ID) {
  const stats = new Map();
  for (let y = 0; y < height; y++) {
    const row = y * width;
    for (let x = 0; x < width; x++) {
      const ownerId = ownerAsset[row + x];
      const factionId = ownerIdToFactionId[ownerId];
      if (!factionId) continue;
      const old = stats.get(factionId) || {
        factionId,
        ownerId,
        count: 0,
        sumX: 0,
        sumY: 0,
        minX: x,
        minY: y,
        maxX: x,
        maxY: y,
      };
      old.count++;
      old.sumX += x;
      old.sumY += y;
      old.minX = Math.min(old.minX, x);
      old.minY = Math.min(old.minY, y);
      old.maxX = Math.max(old.maxX, x);
      old.maxY = Math.max(old.maxY, y);
      stats.set(factionId, old);
    }
  }
  return stats;
}

export function findFactionStartTile(mapData, factionId, ownerStats = mapData?.assetOwnerStats) {
  const stats = ownerStats instanceof Map ? ownerStats.get(factionId) : null;
  const ownerId = stats?.ownerId;
  if (!mapData || !ownerId || !stats?.count) return null;

  const centerX = Math.round(stats.sumX / stats.count);
  const centerY = Math.round(stats.sumY / stats.count);
  let best = null;
  let bestDist = Number.POSITIVE_INFINITY;

  for (let y = stats.minY; y <= stats.maxY; y++) {
    const row = y * mapData.width;
    for (let x = stats.minX; x <= stats.maxX; x++) {
      const idx = row + x;
      if (mapData.owner[idx] !== ownerId || mapData.terrain[idx] === TERRAIN.WATER) continue;
      const dist = Math.hypot(x - centerX, y - centerY);
      if (dist < bestDist) {
        bestDist = dist;
        best = { tx: x, ty: y, ownerId, factionId };
      }
    }
  }

  return best;
}

export function createMapDataFromWorldMapAssets({
  ownerBytes,
  terrainBytes,
  factionColors = {},
  assetManifest = manifest,
  chunkSize = 64,
  ownerIdToFactionId = ASSET_OWNER_ID_TO_FACTION_ID,
} = {}) {
  const width = Number(assetManifest?.width);
  const height = Number(assetManifest?.height);
  const count = width * height;
  if (!Number.isInteger(width) || !Number.isInteger(height) || width <= 0 || height <= 0) {
    throw new Error('World map manifest has invalid dimensions');
  }

  const ownerAsset = ownerBytes instanceof Uint8Array ? ownerBytes : new Uint8Array(ownerBytes || []);
  const terrainAsset = terrainBytes instanceof Uint8Array ? terrainBytes : new Uint8Array(terrainBytes || []);
  assertByteLength(ownerAsset, count, 'owner.bin');
  assertByteLength(terrainAsset, count, 'terrain.bin');

  const terrain = new Uint8Array(count);
  const owner = new Uint16Array(count);
  const heightMap = new Uint16Array(count);
  const biomes = new Uint8Array(count);
  const singleGrassMode = isSingleGrassWorldMapMode();
  let waterCount = 0;
  let landCount = 0;
  let sourceWaterCount = 0;

  for (let i = 0; i < count; i++) {
    const terrainValue = terrainAsset[i];
    if (terrainValue === 0) {
      sourceWaterCount++;
    } else if (terrainValue !== 1) {
      throw new Error(`Unexpected terrain asset value ${terrainValue} at tile ${i}`);
    }

    if (singleGrassMode) {
      terrain[i] = TERRAIN.GRASS;
      biomes[i] = CONST.BIOME.PLAINS;
      heightMap[i] = 32768;
      owner[i] = ownerAsset[i];
      landCount++;
      continue;
    }

    if (terrainValue === 0) {
      terrain[i] = TERRAIN.WATER;
      biomes[i] = CONST.BIOME.SEA;
      heightMap[i] = 0;
      waterCount++;
    } else if (terrainValue === 1) {
      terrain[i] = TERRAIN.GRASS;
      biomes[i] = CONST.BIOME.PLAINS;
      heightMap[i] = 32768;
      owner[i] = ownerAsset[i];
      landCount++;
    }
  }

  const visualLayers = buildVisualFeatureLayers(terrain, biomes, width, height, assetManifest);
  const fog = new Uint8Array(count);
  fog.fill(2);
  const ownerStats = buildOwnerStats(ownerAsset, width, height, ownerIdToFactionId);
  const politicalOwnerIds = [''];
  for (let id = 1; id <= 255; id++) {
    if (ownerIdToFactionId[id]) politicalOwnerIds[id] = ownerIdToFactionId[id];
  }

  const mapData = new MapData(width, height, {
    chunkSize,
    terrain,
    heightMap,
    distToSea: null,
    owner,
    fog,
    flags: visualLayers.flags,
    biomes,
    settlements: [],
    factionZones: buildFactionZones(ownerAsset, width, height, ownerIdToFactionId),
    rivers: [],
    roads: [],
    crossings: [],
    forests: visualLayers.forests,
    mountains: visualLayers.mountains,
    pois: [],
    politicalOwnerIds,
    politicalOwnerMap: ownerAsset.slice(),
    seed: null,
    heightEncoding: HEIGHT_ENCODING.NORMALIZED_U16_V1,
    heightRange: HEIGHT_RANGE,
  });

  mapData.assetMetadata = {
    mapSource: assetManifest.mapSource || assetManifest.id || 'asset',
    worldMapVersion: assetManifest.id || null,
    date: assetManifest.date || null,
    projection: assetManifest.projection || CONST.WORLD?.MAP_PROJECTION || null,
    bbox: assetManifest.bbox || CONST.WORLD?.MAP_BBOX || null,
    worldScale: computeWorldScale(assetManifest, CONST.WORLD?.TILE_SIZE || 32),
    width,
    height,
    tileCount: count,
    hashes: {
      owner: assetManifest.files?.owner?.sha256 || null,
      terrain: assetManifest.files?.terrain?.sha256 || null,
      factionColors: assetManifest.files?.factionColors?.sha256 || null,
    },
    waterCount,
    landCount,
    sourceWaterCount,
    visualForestCount: visualLayers.forests.length,
    visualMountainCount: visualLayers.mountains.length,
  };
  mapData.factionColors = factionColors;
  mapData.assetOwnerStats = ownerStats;
  mapData.assetOwnerIdToFactionId = { ...ownerIdToFactionId };
  mapData._assetFogRevealed = true;
  mapData.modifiedChunks.clear();
  mapData.fogModifiedChunks.clear();

  return mapData;
}

export class WorldMapAssetLoader {
  constructor(options = {}) {
    this.urls = options.urls || DEFAULT_WORLD_MAP_ASSET_URLS;
    this.manifest = options.manifest || manifest;
    this.fetchImpl = options.fetchImpl || globalThis.fetch;
    this.validateHashes = options.validateHashes !== false;
    this.onProgress = options.onProgress || null;
    this.onLog = options.onLog || ((message, detail) => {
      if (detail !== undefined) console.info(message, detail);
      else console.info(message);
    });
  }

  async load() {
    if (!this.urls?.owner || !this.urls?.terrain || !this.urls?.factionColors) {
      throw new Error('Historical world-map assets were deleted; no replacement asset map has been configured.');
    }
    const start = nowMs();
    const fileMeta = this.manifest.files || {};
    this.onLog?.('[WorldMapAssetLoader] Asset load started', {
      mapSource: this.manifest.mapSource,
      version: this.manifest.id,
      width: this.manifest.width,
      height: this.manifest.height,
    });
    const [ownerBuffer, terrainBuffer, factionColors] = await Promise.all([
      fetchArrayBuffer(this.urls.owner, this.fetchImpl, {
        assetName: 'owner.bin',
        expectedBytes: fileMeta.owner?.bytes,
        cacheBust: fileMeta.owner?.sha256 || this.manifest.id,
        onProgress: this.onProgress,
        onLog: this.onLog,
      }),
      fetchArrayBuffer(this.urls.terrain, this.fetchImpl, {
        assetName: 'terrain.bin',
        expectedBytes: fileMeta.terrain?.bytes,
        cacheBust: fileMeta.terrain?.sha256 || this.manifest.id,
        onProgress: this.onProgress,
        onLog: this.onLog,
      }),
      fetchJson(this.urls.factionColors, this.fetchImpl, {
        assetName: 'faction-colors.json',
        cacheBust: fileMeta.factionColors?.sha256 || this.manifest.id,
        onLog: this.onLog,
      }),
    ]);
    const fetchedAt = nowMs();
    this.onLog?.('[WorldMapAssetLoader] Asset fetch completed', {
      ownerBytes: ownerBuffer.byteLength,
      terrainBytes: terrainBuffer.byteLength,
      fetchMs: fetchedAt - start,
    });

    if (this.validateHashes) {
      const [ownerHash, terrainHash] = await Promise.all([
        sha256Hex(ownerBuffer),
        sha256Hex(terrainBuffer),
      ]);
      if (ownerHash && ownerHash !== this.manifest.files?.owner?.sha256) {
        throw new Error(`owner.bin hash mismatch: ${ownerHash}`);
      }
      if (terrainHash && terrainHash !== this.manifest.files?.terrain?.sha256) {
        throw new Error(`terrain.bin hash mismatch: ${terrainHash}`);
      }
      this.onLog?.('[WorldMapAssetLoader] Hash validation completed', {
        ownerHash: ownerHash || 'skipped',
        terrainHash: terrainHash || 'skipped',
      });
    }

    const mapData = createMapDataFromWorldMapAssets({
      ownerBytes: new Uint8Array(ownerBuffer),
      terrainBytes: new Uint8Array(terrainBuffer),
      factionColors,
      assetManifest: this.manifest,
    });
    const completedAt = nowMs();
    this.onLog?.('[WorldMapAssetLoader] MapData created', {
      width: mapData.width,
      height: mapData.height,
      tiles: mapData.count,
      parseMs: completedAt - fetchedAt,
      totalMs: completedAt - start,
    });
    return {
      mapData,
      factionColors,
      manifest: this.manifest,
      metrics: {
        fetchMs: fetchedAt - start,
        parseMs: completedAt - fetchedAt,
        totalMs: completedAt - start,
      },
    };
  }
}

export default WorldMapAssetLoader;
