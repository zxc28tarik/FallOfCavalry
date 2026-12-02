import { normalizeBuildingState } from '../systems/save-normalization.js';
import * as CONST from '../constants.js';
import { serializeSettings } from '../systems/settings.js';
import { createInitialEventState } from '../systems/events.js';
import { createInitialRegionState } from '../systems/region-state.js';
import { serializeAllSettlementCityStates } from '../systems/city-state.js';

const FORBIDDEN_MAP_SAVE_KEYS = new Set([
  'mapData',
  '__mapData',
  'tiles',
  'terrain',
  'flags',
  'fog',
  'heightMap',
  'owner',
  'distToSea',
  'cityState',
  'modifiedChunks',
  'fogModifiedChunks',
]);

function cloneWhitelistedSaveValue(value, seen = new WeakSet()) {
  if (value == null) return value;
  if (typeof value !== 'object') return value;
  if (ArrayBuffer.isView(value) || value instanceof ArrayBuffer) return undefined;

  if (seen.has(value)) return undefined;
  seen.add(value);

  if (Array.isArray(value)) {
    return value
      .map((entry) => cloneWhitelistedSaveValue(entry, seen))
      .filter((entry) => entry !== undefined);
  }

  const out = {};
  for (const [key, entry] of Object.entries(value)) {
    if (FORBIDDEN_MAP_SAVE_KEYS.has(key) || typeof entry === 'function') continue;
    const cloned = cloneWhitelistedSaveValue(entry, seen);
    if (cloned !== undefined) out[key] = cloned;
  }
  return out;
}

function cloneWhitelistedSaveArray(value) {
  return Array.isArray(value)
    ? value.map((entry) => cloneWhitelistedSaveValue(entry)).filter((entry) => entry !== undefined)
    : [];
}

export function buildMapSavePayload() {
    const map = this.state?.map || {};
    const mapData = map?.mapData || map?.__mapData || this.state?.mapData || {};

    return {
      width: Number.isFinite(map.width) ? map.width : (Number.isFinite(mapData.width) ? mapData.width : 0),
      height: Number.isFinite(map.height) ? map.height : (Number.isFinite(mapData.height) ? mapData.height : 0),
      seed: map.seed ?? mapData.seed ?? this.state?.seed ?? null,
      mapSource: map.assetMetadata?.mapSource ?? mapData.assetMetadata?.mapSource ?? null,
      worldMapVersion: map.assetMetadata?.worldMapVersion ?? mapData.assetMetadata?.worldMapVersion ?? null,
      projection: map.assetMetadata?.projection ?? mapData.assetMetadata?.projection ?? null,
      bbox: cloneWhitelistedSaveValue(map.assetMetadata?.bbox ?? mapData.assetMetadata?.bbox ?? null),
      worldScale: cloneWhitelistedSaveValue(map.assetMetadata?.worldScale ?? mapData.assetMetadata?.worldScale ?? null),
      assetHashes: map.assetMetadata?.hashes ?? mapData.assetMetadata?.hashes ?? null,
      heightEncoding: map.heightEncoding ?? mapData.heightEncoding ?? null,
      heightRange: map.heightRange ?? mapData.heightRange ?? null,
      settlements: cloneWhitelistedSaveArray(map.settlements ?? mapData.settlements),
      factionZones: cloneWhitelistedSaveArray(map.factionZones ?? mapData.factionZones),
      rivers: cloneWhitelistedSaveArray(map.rivers ?? mapData.rivers),
      roads: cloneWhitelistedSaveArray(map.roads ?? mapData.roads),
      crossings: cloneWhitelistedSaveArray(map.crossings ?? mapData.crossings),
      pois: cloneWhitelistedSaveArray(map.pois ?? mapData.pois),
    };
}

export function buildSavePayload() {
    const nowIso = new Date().toISOString();
    const playerParty = this.game?.playerParty;
    const roster = (playerParty?.roster || []).map((unit) => ({
      id: unit.id,
      class: unit.class || 'unit',
      label: unit.name || unit.class || 'Unit',
      hp: Math.max(1, Math.floor(unit.hp ?? unit.maxHp ?? 1)),
      maxHp: Math.max(1, Math.floor(unit.maxHp ?? unit.hp ?? 1)),
      atk: Math.max(1, Math.floor(unit.atk ?? 10)),
      def: Math.max(0, Math.floor(unit.def ?? 0)),
      speed: Math.max(20, Math.floor(unit.speed ?? 60)),
      melee: Boolean(!unit.isRanged),
      ranged: Boolean(unit.isRanged),
      wagePerDay: Math.max(0, Math.floor(unit.wagePerDay ?? 0)),
      quality: Math.max(0, Math.floor(unit.quality ?? 0)),
      status: ['healthy', 'wounded', 'dead'].includes(unit.status) ? unit.status : 'healthy',
      healProgress: Math.max(0, Math.min(1, Number(unit.healProgress ?? 0))),
      meleeRange: Math.floor(unit.meleeRange ?? 18),
      rangedRange: Math.floor(unit.rangedRange ?? 0),
      rangedDamage: Math.floor(unit.rangedDamage ?? 0),
      rangedCooldown: Number(unit.rangedCooldown ?? 0),
    }));

    const settlements = this.state?.map?.settlements || [];
    this.game?.ensureInventoryModel?.();
    const itemCatalog = this.game?.itemCatalog || [];
    const inventory = {
      items: Array.isArray(playerParty?.inventory?.items) ? playerParty.inventory.items.map((item) => ({
        id: item.id,
        name: item.name || this.game?.getItemName?.(item.id) || item.id,
        qty: Math.max(0, Math.floor(item.qty ?? 0)),
        unitValue: Math.max(1, Math.floor(item.unitValue ?? itemCatalog.find((c) => c.id === item.id)?.unitValue ?? 1)),
      })) : [],
      capacity: Number.isFinite(playerParty?.inventory?.capacity) ? playerParty.inventory.capacity : null,
    };

    const settlementsRecruit = settlements
      .filter((s) => s?.id && s?.recruit)
      .map((s) => ({
        settlementId: s.id,
        lastRefreshDay: Number.isFinite(s.recruit?.lastRefreshDay) ? s.recruit.lastRefreshDay : 0,
        refreshEveryDays: Number.isFinite(s.recruit?.refreshEveryDays) ? s.recruit.refreshEveryDays : 3,
        offers: Array.isArray(s.recruit?.offers) ? s.recruit.offers : [],
      }));

    const enemyParties = this.game?.enemyParties || [];
    const worldAi = this.game?.worldAi;
    const lastEncounterEndTimeByEnemyId = this.game?.lastEncounterEndTimeByEnemyId || {};
    const buildingStateFromWorld = this.game?.worldManager?.syncBuildingStateToMap?.() || null;
    const buildingStateFromMap = this.state?.map?.buildingState;
    const buildingState = normalizeBuildingState(buildingStateFromWorld || buildingStateFromMap);

    return {
      schemaVersion: 1,
      savedAt: nowIso,
      map: this.buildMapSavePayload(),
      game: {
        day: Number.isFinite(this.state?.day) ? this.state.day : 1,
        mode: typeof this.state?.mode === 'string' ? this.state.mode : 'map',
        paused: Boolean(this.state?.paused),
        settings: serializeSettings(this.game?.settings),
        camera: {
          x: Number.isFinite(this.state?.camera?.x) ? this.state.camera.x : 0,
          y: Number.isFinite(this.state?.camera?.y) ? this.state.camera.y : 0,
          zoom: Number.isFinite(this.state?.camera?.zoom) ? this.state.camera.zoom : 1,
        },
        playerParty: {
          x: Number.isFinite(playerParty?.x) ? playerParty.x : 320,
          y: Number.isFinite(playerParty?.y) ? playerParty.y : 320,
          radius: Number.isFinite(playerParty?.radius) ? playerParty.radius : 12,
          speed: Number.isFinite(playerParty?.speed) ? playerParty.speed : 180,
          selected: Boolean(playerParty?.selected),
          destX: Number.isFinite(playerParty?.destX) ? playerParty.destX : null,
          destY: Number.isFinite(playerParty?.destY) ? playerParty.destY : null,
          hasDestination: Boolean(playerParty?.hasDestination),
          gold: Number.isFinite(playerParty?.gold) ? playerParty.gold : 0,
          xp: Number.isFinite(playerParty?.xp) ? playerParty.xp : 0,
          morale: Number.isFinite(playerParty?.morale) ? playerParty.morale : 50,
          renown: Number.isFinite(playerParty?.renown) ? playerParty.renown : Number(CONST.GAME.STARTING_RENOWN ?? 0),
          starveDays: Number.isFinite(playerParty?.starveDays) ? playerParty.starveDays : 0,
          contracts: Array.isArray(playerParty?.contracts) ? playerParty.contracts : [],
          factionId: playerParty?.factionId || CONST.FACTION.ID.PLAYER,
        },
        roster,
        enemies: enemyParties.map((e) => ({
          id: e.id,
          x: Number.isFinite(e.x) ? e.x : 0,
          y: Number.isFinite(e.y) ? e.y : 0,
          radius: Number.isFinite(e.radius) ? e.radius : 12,
          speed: Number.isFinite(e.speed) ? e.speed : 35,
          vx: Number.isFinite(e.vx) ? e.vx : 0,
          vy: Number.isFinite(e.vy) ? e.vy : 0,
          temporary: Boolean(e.temporary),
          factionId: e.factionId || CONST.FACTION.ID.BANDITS,
        })),
        enemyCooldowns: lastEncounterEndTimeByEnemyId,
        worldAi: {
          lastRespawnDay: Number.isFinite(worldAi?.lastRespawnDay) ? worldAi.lastRespawnDay : 0,
          parties: Array.isArray(worldAi?.parties) ? worldAi.parties.map((party) => ({
            id: party.id,
            factionId: party.factionId,
            kind: party.kind,
            x: Number.isFinite(party.x) ? party.x : 0,
            y: Number.isFinite(party.y) ? party.y : 0,
            targetX: Number.isFinite(party.targetX) ? party.targetX : 0,
            targetY: Number.isFinite(party.targetY) ? party.targetY : 0,
            speed: Number.isFinite(party.speed) ? party.speed : 1,
            alive: party.alive !== false,
            homeCityId: party.homeCityId || null,
          })) : [],
        },
        settlementsRecruit,
        settlementsMarkets: settlements.filter((st) => st?.id).map((st) => ({
          settlementId: st.id,
          marketStock: Array.isArray(st.marketStock) ? st.marketStock : [],
          priceMultiplier: st.priceMultiplier && typeof st.priceMultiplier === 'object' ? st.priceMultiplier : {},
        })),
        settlementsOwners: settlements.filter((st) => st?.id).map((st) => ({
          settlementId: st.id,
          ownerFactionId: st.ownerFactionId || null,
        })),
        markets: this.state?.markets && typeof this.state.markets === 'object' ? this.state.markets : {},
        supplies: this.state?.supplies && typeof this.state.supplies === 'object' ? this.state.supplies : { food: 30 },
        camp: this.state?.camp && typeof this.state.camp === 'object' ? this.state.camp : { active: false, watch: 'med' },
        tutorial: {
          enabled: Boolean(this.state?.tutorial?.enabled ?? CONST.TUTORIAL_HINTS.ENABLED_DEFAULT),
          shown: this.state?.tutorial?.shown && typeof this.state.tutorial.shown === 'object' ? this.state.tutorial.shown : {},
        },
        poiState: this.state?.poiState && typeof this.state.poiState === 'object' ? this.state.poiState : {},
        regionState: this.state?.regionState && typeof this.state.regionState === 'object' ? this.state.regionState : createInitialRegionState(),
        clueMarker: this.state?.clueMarker && typeof this.state.clueMarker === 'object' ? this.state.clueMarker : null,
        marketOpportunities: this.state?.marketOpportunities && typeof this.state.marketOpportunities === 'object' ? this.state.marketOpportunities : {},
        events: this.state?.events && typeof this.state.events === 'object' ? this.state.events : createInitialEventState(),
        status: this.state?.status && typeof this.state.status === 'object' ? this.state.status : { starving: false },
        lastAccounting: this.state?.lastAccounting && typeof this.state.lastAccounting === 'object' ? this.state.lastAccounting : null,
        dailyLedger: this.state?.dailyLedger && typeof this.state.dailyLedger === 'object' ? this.state.dailyLedger : { tradePL: 0 },
        inventory,
        buildings: buildingState,
        cityState: serializeAllSettlementCityStates(settlements),
        tuning: this.state?.tuning && typeof this.state.tuning === 'object' ? this.state.tuning : {},
        factions: this.state?.factions && typeof this.state.factions === 'object' ? this.state.factions : null,
      },
    };
}
