import { getBuildingDef } from '../data/building-defs.js';

const MAP_BUILD_DEF_ORDER = Object.freeze(['wall', 'gatehouse', 'keep', 'granary']);
const MAP_BUILD_DEF_LABEL = Object.freeze({
  wall: 'Duvar',
  gatehouse: 'Kapi',
  keep: 'Keep',
  granary: 'Ambar',
});

export function ensureMapBuildModeState() {
    const g = this.game;
    if (!g) return null;
    if (!g.mapBuildMode || typeof g.mapBuildMode !== 'object') {
      g.mapBuildMode = {
        active: false,
        defId: MAP_BUILD_DEF_ORDER[0],
        selectedBuildingId: null,
      };
    }
    if (!MAP_BUILD_DEF_ORDER.includes(g.mapBuildMode.defId)) g.mapBuildMode.defId = MAP_BUILD_DEF_ORDER[0];
    if (typeof g.mapBuildMode.active !== 'boolean') g.mapBuildMode.active = false;
    if (this.state && typeof this.state === 'object') {
      this.state.mapBuildMode = g.mapBuildMode;
    }
    return g.mapBuildMode;
}

export function getMapBuildLabel(defId) {
    const key = String(defId || '').toLowerCase();
    if (MAP_BUILD_DEF_LABEL[key]) return MAP_BUILD_DEF_LABEL[key];
    const def = getBuildingDef(key);
    if (!def) return String(defId || 'Yapi');
    return MAP_BUILD_DEF_LABEL[def.id] || String(def.id || 'Yapi');
}

export function setMapBuildHint(text) {
    if (!this.state) return;
    this.state.interactHint = typeof text === 'string' ? text : '';
}

export function refreshMapBuildHint() {
    const g = this.game;
    if (!g || g.state?.mode !== 'map') return;
    const mode = this.ensureMapBuildModeState();
    if (!mode) return;
    if (!mode.active) {
      if (mode.selectedBuildingId) {
        const picked = g.worldManager?.getBuildingById?.(mode.selectedBuildingId);
        if (picked) {
          this.setMapBuildHint(`Secili yapi: ${this.getMapBuildLabel(picked.defId)} (${picked.anchorX},${picked.anchorY}) | B: Insa modu`);
          return;
        }
      }
      return;
    }
    this.setMapBuildHint(`Insa modu: ${this.getMapBuildLabel(mode.defId)} | Sol tik: yerlestir | Sag tik: kaldir | 1-4/Tab: sec | B/Esc: cik`);
}

export function toggleMapBuildMode(forceActive = null) {
    const mode = this.ensureMapBuildModeState();
    if (!mode) return false;
    const nextActive = typeof forceActive === 'boolean' ? forceActive : !mode.active;
    mode.active = nextActive;
    if (!nextActive) mode.selectedBuildingId = null;
    this.refreshMapBuildHint();
    return mode.active;
}

export function setMapBuildDef(defId) {
    const mode = this.ensureMapBuildModeState();
    if (!mode) return false;
    const normalized = String(defId || '').toLowerCase();
    const def = getBuildingDef(normalized);
    if (!def) return false;
    mode.defId = def.id;
    if (!mode.active) mode.active = true;
    this.refreshMapBuildHint();
    return true;
}

export function cycleMapBuildDef(step = 1) {
    const mode = this.ensureMapBuildModeState();
    if (!mode) return false;
    const currentIdx = Math.max(0, MAP_BUILD_DEF_ORDER.indexOf(mode.defId));
    const dir = Number.isFinite(step) && step < 0 ? -1 : 1;
    const nextIdx = (currentIdx + dir + MAP_BUILD_DEF_ORDER.length) % MAP_BUILD_DEF_ORDER.length;
    return this.setMapBuildDef(MAP_BUILD_DEF_ORDER[nextIdx]);
}

export function getTileFromWorld(world) {
    const g = this.game;
    if (world && Number.isFinite(world.tileX) && Number.isFinite(world.tileY)) {
      return { tx: Math.floor(world.tileX), ty: Math.floor(world.tileY) };
    }
    if (world && (Number.isFinite(world.x) || Number.isFinite(world.y))) {
      return g?.worldManager?.getTilePosition?.(world.x, world.y) || null;
    }
    return null;
}

export function describeCanPlaceReason(reason) {
    const key = String(reason || '').toLowerCase();
    if (key === 'occupied') return 'tile dolu';
    if (key === 'water') return 'su ustune yerlestirilemez';
    if (key === 'blocked') return 'engelli bolge';
    if (key === 'out_of_bounds') return 'harita disi';
    if (key === 'unknown_def') return 'gecersiz yapi tipi';
    return 'uygun degil';
}

export function handleMapBuildPointer(event, world) {
    const g = this.game;
    if (!g || g.state?.mode !== 'map') return false;
    const mode = this.ensureMapBuildModeState();
    if (!mode) return false;
    const wm = g.worldManager;
    if (!wm) return false;

    const tile = this.getTileFromWorld(world);
    if (!tile) return false;
    const tx = tile.tx;
    const ty = tile.ty;

    if (event?.button === 2 && mode.active) {
      event.preventDefault?.();
      const existing = wm.getBuildingAtTile?.(tx, ty) || null;
      if (!existing?.id) {
        this.refreshMapBuildHint();
        return true;
      }
      const removed = wm.removeBuilding?.(existing.id);
      if (removed) {
        mode.selectedBuildingId = null;
        this.setMapBuildHint(`Silindi: ${this.getMapBuildLabel(existing.defId)} (${tx},${ty})`);
      } else {
        this.setMapBuildHint(`Silme basarisiz (${tx},${ty})`);
      }
      return true;
    }

    if (event?.button !== 0) return false;

    const existing = wm.getBuildingAtTile?.(tx, ty) || null;
    if (mode.active) {
      if (existing) {
        mode.selectedBuildingId = existing.id || null;
        this.setMapBuildHint(`Secili: ${this.getMapBuildLabel(existing.defId)} (${existing.anchorX},${existing.anchorY})`);
        return true;
      }
      const placed = wm.placeBuilding?.(mode.defId, tx, ty);
      if (placed) {
        mode.selectedBuildingId = placed.id || null;
        g.followParty = false;
        this.setMapBuildHint(`Yerlestirildi: ${this.getMapBuildLabel(mode.defId)} (${tx},${ty})`);
      } else {
        const check = wm.canPlaceBuilding?.(mode.defId, tx, ty);
        this.setMapBuildHint(`Yerlestirilemedi: ${this.describeCanPlaceReason(check?.reason)}`);
      }
      return true;
    }

    if (!existing) return false;
    mode.selectedBuildingId = existing.id || null;
    this.setMapBuildHint(`Secili yapi: ${this.getMapBuildLabel(existing.defId)} (${existing.anchorX},${existing.anchorY}) | B: Insa modu`);
    return true;
}
