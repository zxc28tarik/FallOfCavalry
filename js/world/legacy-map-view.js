export class LegacyMapView {
  constructor(mapData, extras = {}) {
    this.mapData = mapData;
    this.__mapData = mapData;
    this._warnedOps = new Set();
    this._tilesProxy = this._createTilesProxy();

    for (const [key, value] of Object.entries(extras || {})) {
      if (key === 'width' || key === 'height' || key === 'terrain' || key === 'flags' || key === 'fog' || key === 'tiles') continue;
      this[key] = value;
    }

    this.settlements ??= mapData.settlements;
    this.factionZones ??= mapData.factionZones;
    this.rivers ??= mapData.rivers;
    this.roads ??= mapData.roads;
    this.forests ??= mapData.forests;
    this.mountains ??= mapData.mountains;
    this.crossings ??= mapData.crossings;
    this.biomes ??= mapData.biomes;
    this.pois ??= mapData.pois;
    this.politicalOwnerIds ??= mapData.politicalOwnerIds;
    this.politicalOwnerMap ??= mapData.politicalOwnerMap;
    this.seed ??= mapData.seed;
  }

  get width() {
    return this.mapData.width;
  }

  get height() {
    return this.mapData.height;
  }

  get terrain() {
    return this.mapData.terrain;
  }

  get heightMap() {
    return this.mapData.heightMap;
  }

  get distToSea() {
    return this.mapData.distToSea;
  }

  get flags() {
    return this.mapData.flags;
  }

  get owner() {
    return this.mapData.owner;
  }

  get fog() {
    return this.mapData.fog;
  }

  get tiles() {
    this._warn('tiles', 'map.tiles compatibility access is slow. Migrate caller to MapData typed-array APIs.');
    return this._tilesProxy;
  }

  getTile(x, y) {
    return this.mapData.getTile(x, y);
  }

  setTile(x, y, patch) {
    return this.mapData.setTile(x, y, patch);
  }

  toJSON() {
    return {
      width: this.width,
      height: this.height,
      seed: this.seed,
      settlements: this.settlements,
      factionZones: this.factionZones,
      rivers: this.rivers,
      roads: this.roads,
      forests: this.forests,
      mountains: this.mountains,
      crossings: this.crossings,
      pois: this.pois,
      politicalOwnerIds: this.politicalOwnerIds,
    };
  }

  _warn(op, message) {
    if (this._warnedOps.has(op)) return;
    this._warnedOps.add(op);
    console.warn(`[LegacyMapView] ${message}`);
  }

  _tileAtIndex(index) {
    const x = index % this.mapData.width;
    const y = Math.floor(index / this.mapData.width);
    return this.mapData.getTile(x, y);
  }

  _createTilesProxy() {
    const self = this;

    const warnExpensive = (op) => {
      self._warn(op, `map.tiles.${op}(...) creates legacy tile objects across ${self.mapData.count} tiles. Replace before large-map mode.`);
    };

    return new Proxy([], {
      get(_target, prop) {
        if (prop === 'length') return self.mapData.count;

        if (prop === 'toJSON') {
          return () => {
            self._warn('toJSON', 'map.tiles serialization is disabled. Save map seed/diffs instead of legacy tile objects.');
            return undefined;
          };
        }

        if (prop === Symbol.iterator) {
          self._warn('iterator', `Iterating map.tiles creates legacy tile objects across ${self.mapData.count} tiles. Replace before large-map mode.`);
          return function* iterator() {
            for (let i = 0; i < self.mapData.count; i++) yield self._tileAtIndex(i);
          };
        }

        if (prop === 'forEach') {
          return (fn, thisArg) => {
            warnExpensive('forEach');
            for (let i = 0; i < self.mapData.count; i++) {
              fn.call(thisArg, self._tileAtIndex(i), i, self._tilesProxy);
            }
          };
        }

        if (prop === 'map') {
          return (fn, thisArg) => {
            warnExpensive('map');
            const out = new Array(self.mapData.count);
            for (let i = 0; i < self.mapData.count; i++) {
              out[i] = fn.call(thisArg, self._tileAtIndex(i), i, self._tilesProxy);
            }
            return out;
          };
        }

        if (prop === 'filter') {
          return (fn, thisArg) => {
            warnExpensive('filter');
            const out = [];
            for (let i = 0; i < self.mapData.count; i++) {
              const tile = self._tileAtIndex(i);
              if (fn.call(thisArg, tile, i, self._tilesProxy)) out.push(tile);
            }
            return out;
          };
        }

        if (prop === 'find') {
          return (fn, thisArg) => {
            warnExpensive('find');
            for (let i = 0; i < self.mapData.count; i++) {
              const tile = self._tileAtIndex(i);
              if (fn.call(thisArg, tile, i, self._tilesProxy)) return tile;
            }
            return undefined;
          };
        }

        if (prop === 'some') {
          return (fn, thisArg) => {
            warnExpensive('some');
            for (let i = 0; i < self.mapData.count; i++) {
              if (fn.call(thisArg, self._tileAtIndex(i), i, self._tilesProxy)) return true;
            }
            return false;
          };
        }

        if (prop === 'every') {
          return (fn, thisArg) => {
            warnExpensive('every');
            for (let i = 0; i < self.mapData.count; i++) {
              if (!fn.call(thisArg, self._tileAtIndex(i), i, self._tilesProxy)) return false;
            }
            return true;
          };
        }

        const index = Number(prop);
        if (Number.isInteger(index) && index >= 0 && index < self.mapData.count) {
          self._warn('index', 'map.tiles[index] creates a legacy tile object. Use MapData layer access in hot paths.');
          return self._tileAtIndex(index);
        }

        return undefined;
      },

      set(_target, prop, value) {
        const index = Number(prop);
        if (!Number.isInteger(index) || index < 0 || index >= self.mapData.count) return false;

        const x = index % self.mapData.width;
        const y = Math.floor(index / self.mapData.width);
        return self.mapData.setTile(x, y, value);
      },
    });
  }
}

export function createLegacyMapView(mapData, extras = {}) {
  return new LegacyMapView(mapData, extras);
}
