import * as CONST from '../constants.js';
import { BuildingSystem } from '../systems/building-system.js';
import { resolveWallVariant } from '../rendering/dimetric/wall-auto-tile.js';
import { TERRAIN as MAP_TERRAIN } from '../world/map-data.js';

export function buildBuildingAdapter(map = this.state?.map) {
    const tileSize = Number(CONST.WORLD?.TILE_SIZE) || 32;
    if (!map || !Number.isFinite(map.width) || !Number.isFinite(map.height)) return null;
    const mapData = map?.mapData || map?.__mapData || this.state?.mapData || null;
    const terrain = mapData?.terrain instanceof Uint8Array ? mapData.terrain : null;
    const getTerrainIdAt = (x, y) => {
      if (!terrain) return null;
      if (x < 0 || y < 0 || x >= map.width || y >= map.height) return null;
      return terrain[(y * map.width) + x];
    };
    const settlementSet = new Set((map.settlements || []).map((settlement) => {
      const tx = Number.isFinite(settlement?.tx) ? settlement.tx : Math.floor(Number(settlement?.x || 0) / tileSize);
      const ty = Number.isFinite(settlement?.ty) ? settlement.ty : Math.floor(Number(settlement?.y || 0) / tileSize);
      return `${tx},${ty}`;
    }));
    return {
      width: map.width,
      height: map.height,
      isValidTile(x, y) {
        return Number.isFinite(x) && Number.isFinite(y) && x >= 0 && y >= 0 && x < map.width && y < map.height;
      },
      isWaterTile(x, y) {
        return getTerrainIdAt(x, y) === MAP_TERRAIN.WATER;
      },
      isHardBlockedTile(x, y) {
        return settlementSet.has(`${x},${y}`);
      },
      setWalkable(x, y, walkable) {
        if (!(map.walkabilityOverrides instanceof Map)) map.walkabilityOverrides = new Map();
        map.walkabilityOverrides.set(`${x},${y}`, Boolean(walkable));
      },
    };
}

export function ensureBuildingSystem(options = {}) {
    const map = options?.map || this.state?.map;
    if (!map || !Number.isFinite(map.width) || !Number.isFinite(map.height)) {
      this.buildingSystem = null;
      this._buildingSystemMapRef = null;
      return null;
    }

    const shouldRecreate = options?.reset === true || !this.buildingSystem || this._buildingSystemMapRef !== map;
    if (shouldRecreate) {
      const adapter = this.buildBuildingAdapter(map);
      if (!adapter) return null;
      this.buildingSystem = new BuildingSystem(adapter);
      this._buildingSystemMapRef = map;
      const sourceState = options?.state || map.buildingState;
      if (sourceState && typeof sourceState === 'object') {
        this.buildingSystem.load(sourceState);
      }
      map.buildingState = this.buildingSystem.toJSON();
    }

    return this.buildingSystem;
}

export function syncBuildingStateToMap() {
    const map = this.state?.map;
    const system = this.buildingSystem;
    if (!map || !system || this._buildingSystemMapRef !== map) return null;
    map.buildingState = system.toJSON();
    return map.buildingState;
}

export function placeBuilding(defId, anchorX, anchorY, options = {}) {
    const system = this.ensureBuildingSystem();
    if (!system) return null;
    const placed = system.place(defId, anchorX, anchorY, options);
    if (!placed) return null;
    this.syncBuildingStateToMap();
    return placed;
}

export function canPlaceBuilding(defId, anchorX, anchorY, options = {}) {
    const system = this.ensureBuildingSystem();
    if (!system || typeof system.canPlace !== 'function') {
      return { ok: false, reason: 'system_unavailable' };
    }
    return system.canPlace(defId, anchorX, anchorY, options);
}

export function removeBuilding(buildingId) {
    const system = this.ensureBuildingSystem();
    if (!system) return false;
    const removed = system.remove(buildingId);
    if (removed) this.syncBuildingStateToMap();
    return removed;
}

export function getBuildingAtTile(tx, ty) {
    const system = this.ensureBuildingSystem();
    if (!system) return null;
    return system.getBuildingAt(tx, ty);
}

export function getBuildingById(buildingId) {
    const system = this.ensureBuildingSystem();
    if (!system) return null;
    if (typeof system.getBuildingById !== 'function') return null;
    return system.getBuildingById(buildingId);
}

export function getWallVariantAtTile(tx, ty) {
    const system = this.ensureBuildingSystem();
    if (!system) return null;
    return resolveWallVariant(tx, ty, system.tileIndex, {
      buildings: system.buildings,
    });
}
