/**
 * FallOfCavalry - World Generator
 * Prosedürel dünya oluşturma (eski app.js'den refactor edildi)
 */

import * as CONST from '../constants.js';
import { mulberry32 } from '../shared/math-random.js';
import { FLAGS, HEIGHT_ENCODING, HEIGHT_RANGE, MapData } from './map-data.js';
import { buildHeightField, noise2d, blurField, normalizeField, buildDistanceToSea, terrainIdAt, isWaterTerrainAt, isShoreTerrainAt, createTerrainLayer, smoothTerrainLayer, reduceInlandWater, createBiomes, smoothBiomes } from './world-generator-terrain.js';
import { generatePOIs, generateRivers, generateSingleRiver, placeVegetationAndMountains, countMaskNeighbors } from './world-generator-nature.js';
import { placeSettlements, determineSettlementType, _makeSettlement, generateSettlementName } from './world-generator-settlements.js';
import { connectRoads, generateRoadPath, generateCrossings } from './world-generator-transport.js';

export class WorldGenerator {
  constructor(seed) {
    this.seed = Number.isFinite(seed) ? seed : 1337;
    this.rng = mulberry32(this.seed);
    this._lastFactionZones = [];
    
    this.MAP_W = CONST.WORLD.PROCEDURAL_MAP_WIDTH || CONST.WORLD.MAP_WIDTH;
    this.MAP_H = CONST.WORLD.PROCEDURAL_MAP_HEIGHT || CONST.WORLD.MAP_HEIGHT;
    this.TILE = CONST.WORLD.TILE_SIZE;
    this._lastPoliticalOwnerIds = [''];
    this._lastPoliticalOwnerMap = null;
  }
  
  generateMapData(options = {}) {
    const heightMap = this.buildHeightField();
    this.blurField(heightMap, this.MAP_W, this.MAP_H, 2);
    this.normalizeField(heightMap);

    const distToSea = this.buildDistanceToSea(heightMap, this.MAP_W, this.MAP_H);
    const terrain = this.createTerrainLayer(heightMap, distToSea);
    const biomes = this.createBiomes(terrain, heightMap);
    const rivers = this.generateRivers(heightMap);
    const { forests, mountains } = this.placeVegetationAndMountains(heightMap);
    const settlements = this.placeSettlements(heightMap, terrain);
    const roads = this.connectRoads(settlements);
    const crossings = this.generateCrossings(rivers, roads);
    const pois = this.generatePOIs(biomes, settlements);
    const fog = this.initFogOfWar();

    const flags = new Uint16Array(this.MAP_W * this.MAP_H);
    this.applyStaticFlags(flags, {
      forests,
      mountains,
      rivers,
      roads,
      settlements,
    });

    const mapData = new MapData(this.MAP_W, this.MAP_H, {
      ...options,
      terrain,
      heightMap: this.quantizeHeightMap(heightMap),
      distToSea,
      flags,
      fog,
      settlements,
      factionZones: Array.isArray(this._lastFactionZones) ? this._lastFactionZones.map((z) => ({ ...z })) : [],
      rivers,
      roads,
      crossings,
      biomes,
      pois,
      forests,
      mountains,
      politicalOwnerIds: Array.isArray(this._lastPoliticalOwnerIds) ? this._lastPoliticalOwnerIds.slice() : [''],
      politicalOwnerMap: this._lastPoliticalOwnerMap,
      seed: this.seed,
      heightEncoding: options.heightEncoding || HEIGHT_ENCODING.NORMALIZED_U16_V1,
      heightRange: options.heightRange || HEIGHT_RANGE,
    });

    mapData.modifiedChunks.clear();
    mapData.fogModifiedChunks.clear();
    return mapData;
  }

  quantizeHeightMap(heightMap) {
    const out = new Uint16Array(heightMap.length);
    for (let i = 0; i < heightMap.length; i++) {
      const value = Number(heightMap[i]) || 0;
      out[i] = Math.max(0, Math.min(65535, Math.round(value * 65535)));
    }
    return out;
  }

  applyStaticFlags(flags, layers = {}) {
    const add = (x, y, flag) => {
      if (!Number.isInteger(x) || !Number.isInteger(y) || x < 0 || y < 0 || x >= this.MAP_W || y >= this.MAP_H) return;
      flags[y * this.MAP_W + x] |= flag;
    };

    for (const f of layers.forests || []) add(f.x, f.y, FLAGS.FOREST);
    for (const m of layers.mountains || []) add(m.x, m.y, FLAGS.MOUNTAIN);
    for (const river of layers.rivers || []) {
      for (const p of river || []) add(p.x, p.y, FLAGS.RIVER);
    }
    for (const road of layers.roads || []) {
      for (const p of road?.path || []) add(p.x, p.y, FLAGS.ROAD);
    }
    for (const settlement of layers.settlements || []) {
      add(settlement.tx ?? settlement.x, settlement.ty ?? settlement.y, FLAGS.SETTLEMENT);
    }
  }

  rand() {
    return this.rng();
  }

  randInt(min, max) {
    const lo = Math.ceil(Math.min(min, max));
    const hi = Math.floor(Math.max(min, max));
    return Math.floor(lo + this.rand() * (hi - lo + 1));
  }

  randChoice(array) {
    if (!Array.isArray(array) || array.length === 0) return null;
    const index = Math.floor(this.rand() * array.length);
    return array[index];
  }
  
  // ========================================================================
  // HEIGHT MAP GENERATION
  // ========================================================================
  
  buildHeightField() {
    return buildHeightField.call(this);
  }
  
  noise2d(x, y, seed) {
    return noise2d.call(this, x, y, seed);
  }
  
  blurField(arr, w, h, radius) {
    return blurField.call(this, arr, w, h, radius);
  }

  normalizeField(arr) {
    return normalizeField.call(this, arr);
  }
  
  buildDistanceToSea(heightMap, w, h) {
    return buildDistanceToSea.call(this, heightMap, w, h);
  }
  
  // ========================================================================
  // BIOME ASSIGNMENT
  // ========================================================================

  terrainIdAt(terrainSource, index) {
    return terrainIdAt.call(this, terrainSource, index);
  }

  isWaterTerrainAt(terrainSource, index) {
    return isWaterTerrainAt.call(this, terrainSource, index);
  }

  isShoreTerrainAt(terrainSource, index) {
    return isShoreTerrainAt.call(this, terrainSource, index);
  }

  createTerrainLayer(heightMap, distToSea) {
    return createTerrainLayer.call(this, heightMap, distToSea);
  }

  smoothTerrainLayer(terrain, heightMap) {
    return smoothTerrainLayer.call(this, terrain, heightMap);
  }

  reduceInlandWater(types, heightMap) {
    return reduceInlandWater.call(this, types, heightMap);
  }



  createBiomes(terrainSource, heightMap) {
    return createBiomes.call(this, terrainSource, heightMap);
  }

  smoothBiomes(biomes, terrainSource) {
    return smoothBiomes.call(this, biomes, terrainSource);
  }

  generatePOIs(biomes, settlements) {
    return generatePOIs.call(this, biomes, settlements);
  }

  // ========================================================================
  // RIVERS
  // ========================================================================
  
  generateRivers(heightMap) {
    return generateRivers.call(this, heightMap);
  }
  
  generateSingleRiver(heightMap) {
    return generateSingleRiver.call(this, heightMap);
  }
  
  // ========================================================================
  // VEGETATION & MOUNTAINS
  // ========================================================================
  
  placeVegetationAndMountains(heightMap) {
    return placeVegetationAndMountains.call(this, heightMap);
  }

  countMaskNeighbors(mask, x, y) {
    return countMaskNeighbors.call(this, mask, x, y);
  }
  
  // ========================================================================
  // SETTLEMENTS
  // ========================================================================

  placeSettlements(heightMap, terrain) {
    return placeSettlements.call(this, heightMap, terrain);
  }

  determineSettlementType(index) {
    return determineSettlementType.call(this, index);
  }

  _makeSettlement(id, x, y, owner, type) {
    return _makeSettlement.call(this, id, x, y, owner, type);
  }

  generateSettlementName(faction, type) {
    return generateSettlementName.call(this, faction, type);
  }
  
  // ========================================================================
  // ROADS
  // ========================================================================
  
  connectRoads(settlements) {
    return connectRoads.call(this, settlements);
  }
  
  generateRoadPath(x1, y1, x2, y2) {
    return generateRoadPath.call(this, x1, y1, x2, y2);
  }

  generateCrossings(rivers, roads) {
    return generateCrossings.call(this, rivers, roads);
  }
  
  // ========================================================================
  // FOG OF WAR
  // ========================================================================
  
  initFogOfWar() {
    const size = this.MAP_W * this.MAP_H;
    const fog = new Uint8Array(size);
    fog.fill(0); // 0 = unexplored, 1 = explored, 2 = visible
    return fog;
  }
}

export default WorldGenerator;
