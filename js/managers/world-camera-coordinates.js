import * as CONST from '../constants.js';
import { screenToWorldPrecise } from '../rendering/dimetric/projection.js';
import { buildDimetricCameraConfig, resolveProjectionMode } from '../rendering/dimetric/view-config.js';

export function getCameraSafe() {
    if (!this.state) return { x: 0, y: 0, zoom: 1 };
    if (!this.state.camera || typeof this.state.camera !== 'object') {
      this.state.camera = { x: 0, y: 0, zoom: 1 };
    }

    if (!Number.isFinite(this.state.camera.x)) this.state.camera.x = 0;
    if (!Number.isFinite(this.state.camera.y)) this.state.camera.y = 0;
    if (!Number.isFinite(this.state.camera.zoom) || this.state.camera.zoom <= 0) {
      this.state.camera.zoom = 1;
    }

    return this.state.camera;
}

export function getWorldBounds() {
    const mapWidthTiles = Number.isFinite(this.state?.map?.width) ? this.state.map.width : CONST.WORLD.MAP_WIDTH;
    const mapHeightTiles = Number.isFinite(this.state?.map?.height) ? this.state.map.height : CONST.WORLD.MAP_HEIGHT;
    const tileSize = Number.isFinite(CONST.WORLD?.TILE_SIZE) ? CONST.WORLD.TILE_SIZE : 60;

    const maxX = Math.max(0, mapWidthTiles * tileSize);
    const maxY = Math.max(0, mapHeightTiles * tileSize);

    return {
      minX: 0,
      minY: 0,
      maxX,
      maxY,
    };
}

export function getWorldScale() {
    const mapData = this.state?.map?.mapData || this.state?.map?.__mapData || this.state?.mapData;
    const scale = mapData?.assetMetadata?.worldScale || this.state?.map?.assetMetadata?.worldScale;
    if (scale && typeof scale === 'object') return scale;
    return {
      unit: 'km',
      kmPerTileX: CONST.WORLD.MAP_KM_PER_TILE_X,
      kmPerTileY: CONST.WORLD.MAP_KM_PER_TILE_Y,
      averageKmPerTile: CONST.WORLD.MAP_AVERAGE_KM_PER_TILE,
      kmPerWorldPixelX: CONST.WORLD.MAP_KM_PER_WORLD_PIXEL_X,
      kmPerWorldPixelY: CONST.WORLD.MAP_KM_PER_WORLD_PIXEL_Y,
      tileSizePx: CONST.WORLD.TILE_SIZE,
    };
}

export function worldPixelDistanceToKm(dx, dy) {
    const scale = this.getWorldScale();
    const kmX = Number(scale?.kmPerWorldPixelX) || (Number(CONST.WORLD.MAP_KM_PER_TILE_X) / Number(CONST.WORLD.TILE_SIZE || 32));
    const kmY = Number(scale?.kmPerWorldPixelY) || (Number(CONST.WORLD.MAP_KM_PER_TILE_Y) / Number(CONST.WORLD.TILE_SIZE || 32));
    return Math.hypot((Number(dx) || 0) * kmX, (Number(dy) || 0) * kmY);
}

export function clampToWorld(x, y) {
    const bounds = this.getWorldBounds();
    const safeX = Number.isFinite(x) ? x : bounds.minX;
    const safeY = Number.isFinite(y) ? y : bounds.minY;

    return {
      x: Math.max(bounds.minX, Math.min(bounds.maxX, safeX)),
      y: Math.max(bounds.minY, Math.min(bounds.maxY, safeY)),
    };
}

export function refreshProjectionMode() {
    this.projectionMode = resolveProjectionMode(Boolean(CONST.DIMETRIC?.USE_DIMETRIC), {
      allowLegacyUrlOverride: Boolean(this.state?.devMode),
      allowLegacyRuntime: Boolean(this.state?.devMode),
    });
    return this.projectionMode;
}

export function isDimetricMode() {
    return Boolean(this.projectionMode?.dimetricEnabled);
}

export function isLegacyTopdownMode() {
    return Boolean(this.projectionMode?.legacyTopdownEnabled);
}

export function getDimetricViewConfig(camera = this.getCameraSafe()) {
    return buildDimetricCameraConfig({
      camera,
      map: this.state?.map,
      canvas: this.game?.canvas,
      tileSize: CONST.WORLD?.TILE_SIZE,
      tileW: CONST.DIMETRIC?.TILE_W,
      tileH: CONST.DIMETRIC?.TILE_H,
      elevationPx: CONST.DIMETRIC?.ELEVATION_PX,
    });
}

export function screenToWorld(screenX, screenY) {
    const camera = this.getCameraSafe();
    const x = Number.isFinite(screenX) ? screenX : 0;
    const y = Number.isFinite(screenY) ? screenY : 0;
    if (this.isDimetricMode() && this.game?.canvas) {
      const view = this.getDimetricViewConfig(camera);
      if (view?.config) {
        const picked = screenToWorldPrecise(x, y, camera, view.config, 0);
        const tileX = Math.max(0, Math.min(view.mapWidth - 1, picked.tileX));
        const tileY = Math.max(0, Math.min(view.mapHeight - 1, picked.tileY));
        const tileSize = Math.max(1, Number(view.tileSize) || Number(CONST.WORLD?.TILE_SIZE) || 32);
        return {
          x: (tileX + 0.5) * tileSize,
          y: (tileY + 0.5) * tileSize,
          tileX,
          tileY,
          isDimetric: true,
        };
      }
    }
    return {
      x: x / camera.zoom + camera.x,
      y: y / camera.zoom + camera.y,
    };
}

export function getTilePosition(x, y) {
    if (x && typeof x === 'object') {
      if (Number.isFinite(x.tileX) && Number.isFinite(x.tileY)) {
        return {
          tx: Math.floor(x.tileX),
          ty: Math.floor(x.tileY),
        };
      }
      if (Number.isFinite(x.x) || Number.isFinite(x.y)) {
        return this.getTilePosition(x.x, x.y);
      }
    }
    const tileSize = CONST.WORLD.TILE_SIZE;
    const tx = Math.floor((Number.isFinite(x) ? x : 0) / tileSize);
    const ty = Math.floor((Number.isFinite(y) ? y : 0) / tileSize);
    return { tx, ty };
}

export function clampCameraToWorld() {
    const camera = this.getCameraSafe();
    const bounds = this.getWorldBounds();
    if (!this.game?.canvas || !Number.isFinite(this.game.canvas.width) || !Number.isFinite(this.game.canvas.height)) {
      return camera;
    }

    const minZoom = Math.max(0.01, Number(CONST.WORLD?.MIN_ZOOM ?? CONST.WORLD?.CAMERA_MIN_ZOOM) || 0.42);
    const maxZoom = Math.max(minZoom, Number(CONST.WORLD?.CAMERA_MAX_ZOOM) || 2.5);
    const zoom = Math.max(minZoom, Math.min(maxZoom, camera.zoom));
    camera.zoom = zoom;

    const viewW = this.game.canvas.width / zoom;
    const viewH = this.game.canvas.height / zoom;

    const maxCameraX = Math.max(bounds.minX, bounds.maxX - viewW);
    const maxCameraY = Math.max(bounds.minY, bounds.maxY - viewH);

    camera.x = Math.max(bounds.minX, Math.min(maxCameraX, camera.x));
    camera.y = Math.max(bounds.minY, Math.min(maxCameraY, camera.y));
    return camera;
}

export function zoomMapCamera(factor) {
    const camera = this.getCameraSafe();
    const canvas = this.game?.canvas;
    if (!canvas || !Number.isFinite(canvas.width) || !Number.isFinite(canvas.height) || !Number.isFinite(factor) || factor <= 0) return false;
    const minZoom = Math.max(0.01, Number(CONST.WORLD?.MIN_ZOOM ?? CONST.WORLD?.CAMERA_MIN_ZOOM) || 0.42);
    const maxZoom = Math.max(minZoom, Number(CONST.WORLD?.CAMERA_MAX_ZOOM) || 2.5);
    const next = Math.max(minZoom, Math.min(maxZoom, camera.zoom * factor));
    if (next === camera.zoom) return false;
    // Both map projections derive their anchor from the viewport center.
    const cx = camera.x + canvas.width / (2 * camera.zoom);
    const cy = camera.y + canvas.height / (2 * camera.zoom);
    camera.zoom = next;
    camera.x = cx - canvas.width / (2 * next);
    camera.y = cy - canvas.height / (2 * next);
    this.clampCameraToWorld();
    return true;
}

export function centerCameraOnParty() {
    if (!this.game?.playerParty || !this.game?.canvas) return false;

    const camera = this.getCameraSafe();
    const minZoom = Math.max(0.01, Number(CONST.WORLD?.MIN_ZOOM ?? CONST.WORLD?.CAMERA_MIN_ZOOM) || 0.42);
    const maxZoom = Math.max(minZoom, Number(CONST.WORLD?.CAMERA_MAX_ZOOM) || 2.5);
    const zoom = Math.max(minZoom, Math.min(maxZoom, camera.zoom));
    const halfW = this.game.canvas.width / zoom / 2;
    const halfH = this.game.canvas.height / zoom / 2;

    camera.x = this.game.playerParty.x - halfW;
    camera.y = this.game.playerParty.y - halfH;
    this.clampCameraToWorld();
    return true;
}

export function updatePointerWorldState(screenX, screenY) {
    const world = this.screenToWorld(screenX, screenY);
    this.game.mouseWorldX = world.x;
    this.game.mouseWorldY = world.y;
    if (Number.isFinite(world.tileX) && Number.isFinite(world.tileY)) {
      this.game.mouseTileX = Math.floor(world.tileX);
      this.game.mouseTileY = Math.floor(world.tileY);
    } else {
      const tile = this.getTilePosition(world.x, world.y);
      this.game.mouseTileX = tile.tx;
      this.game.mouseTileY = tile.ty;
    }

    if (this.game?.playerParty) {
      this.game.playerParty.hovered = this.isWorldPointOnParty(world.x, world.y);
    }

    return world;
}
