
import { resolveMapSource, createAssetLoader, buildLegacyMapView, finalizeGeneratedMap, shouldUseFogOfWar, ensureWorldGenerated } from './world-generation-flow.js';
import { rebuildMovementMasks, updateFogFromPlayer, getMovementContextAt, getBiomeKeyAtTile, getNearestSettlementAt, getNearestSettlementTierAt, findNearestCityId, buildFactionZonesFromSettlements } from './world-map-queries.js';
export class WorldGenManager {
  constructor() { this.world = null; this.game = null; this.assetLoader = null; }
  init(world, game) { this.world = world; this.game = game; }

  resolveMapSource() {
    return resolveMapSource.call(this);
  }

  createAssetLoader() {
    return createAssetLoader.call(this);
  }

  buildLegacyMapView(mapData, seed) {
    return buildLegacyMapView.call(this, mapData, seed);
  }

  finalizeGeneratedMap(mapData, mapView, normalizedSeed, revision) {
    return finalizeGeneratedMap.call(this, mapData, mapView, normalizedSeed, revision);
  }

  shouldUseFogOfWar(mapData = null) {
    return shouldUseFogOfWar.call(this, mapData);
  }

  async ensureWorldGenerated(seed) {
    return ensureWorldGenerated.call(this, seed);
  }

  rebuildMovementMasks() {
    return rebuildMovementMasks.call(this);
  }

  updateFogFromPlayer() {
    return updateFogFromPlayer.call(this);
  }

  getMovementContextAt(x, y) {
    return getMovementContextAt.call(this, x, y);
  }

  getBiomeKeyAtTile(tx, ty) {
    return getBiomeKeyAtTile.call(this, tx, ty);
  }

  getNearestSettlementAt(tx, ty) {
    return getNearestSettlementAt.call(this, tx, ty);
  }

  getNearestSettlementTierAt(tx, ty) {
    return getNearestSettlementTierAt.call(this, tx, ty);
  }

  findNearestCityId(x, y, radiusTiles = null) {
    return findNearestCityId.call(this, x, y, radiusTiles);
  }

  buildFactionZonesFromSettlements(map) {
    return buildFactionZonesFromSettlements.call(this, map);
  }
}
