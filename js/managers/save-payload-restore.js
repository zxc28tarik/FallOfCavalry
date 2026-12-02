import { normalizeBuildingState } from '../systems/save-normalization.js';
import * as CONST from '../constants.js';
import { serializeSettings, deserializeSettings } from '../systems/settings.js';
import { applyDevicePreferencesToSettings } from '../systems/device-preferences.js';
import { ensureFactionState, assignInitialSettlementOwners } from '../systems/factions.js';
import { createInitialEventState } from '../systems/events.js';
import { createInitialRegionState } from '../systems/region-state.js';
import { ensureWorldParties } from '../systems/world-ai.js';
import * as suppliesSystem from '../systems/supplies.js';
import * as campSystem from '../systems/camp.js';
import * as PoiSystem from '../systems/poi-system.js';
import { applySavedCityStateCollection } from '../systems/city-state.js';
import { ensureModeManager } from '../core/ModeManager.js';

export function applySavePayload(payload, { slot = 'manual1' } = {}) {
    const game = payload?.game || {};
    const playerParty = this.game?.playerParty;
    if (!this.state || !playerParty) return false;

    this.state.day = Number.isFinite(game.day) ? game.day : 1;
    this.state.paused = Boolean(game.paused);
    const minZoom = Math.max(0.01, Number(CONST.WORLD?.MIN_ZOOM ?? CONST.WORLD?.CAMERA_MIN_ZOOM) || 0.42);
    const maxZoom = Math.max(minZoom, Number(CONST.WORLD?.CAMERA_MAX_ZOOM) || 2.5);
    const savedZoom = Number.isFinite(game?.camera?.zoom) ? game.camera.zoom : 1;
    this.state.camera = {
      x: Number.isFinite(game?.camera?.x) ? game.camera.x : 0,
      y: Number.isFinite(game?.camera?.y) ? game.camera.y : 0,
      zoom: Math.max(minZoom, Math.min(maxZoom, savedZoom)),
    };

    const p = game.playerParty || {};
    playerParty.x = Number.isFinite(p.x) ? p.x : playerParty.x;
    playerParty.y = Number.isFinite(p.y) ? p.y : playerParty.y;
    playerParty.radius = Number.isFinite(p.radius) ? p.radius : playerParty.radius;
    playerParty.speed = Number.isFinite(p.speed) ? p.speed : playerParty.speed;
    playerParty.selected = Boolean(p.selected);
    playerParty.destX = Number.isFinite(p.destX) ? p.destX : null;
    playerParty.destY = Number.isFinite(p.destY) ? p.destY : null;
    playerParty.hasDestination = Boolean(p.hasDestination);
    playerParty.gold = Number.isFinite(p.gold) ? p.gold : 0;
    playerParty.xp = Number.isFinite(p.xp) ? p.xp : 0;
    playerParty.morale = Number.isFinite(p.morale) ? p.morale : 50;
    playerParty.renown = Number.isFinite(p.renown) ? p.renown : 0;
    playerParty.starveDays = Number.isFinite(p.starveDays) ? p.starveDays : 0;
    playerParty.contracts = Array.isArray(p.contracts) ? p.contracts : [];
    playerParty.factionId = typeof p.factionId === 'string' ? p.factionId : CONST.FACTION.ID.PLAYER;
    playerParty.renown = Number.isFinite(p.renown) ? p.renown : Number(CONST.GAME.STARTING_RENOWN ?? 0);

    const itemCatalog = this.game?.itemCatalog || [];
    const inv = game.inventory && typeof game.inventory === 'object' ? game.inventory : { items: [], capacity: null };
    playerParty.inventory = {
      items: Array.isArray(inv.items) ? inv.items.map((it) => ({
        id: it.id,
        name: it.name || this.game?.getItemName?.(it.id) || it.id,
        qty: Math.max(0, Math.floor(it.qty ?? 0)),
        unitValue: Math.max(1, Math.floor(it.unitValue ?? itemCatalog.find((c) => c.id === it.id)?.unitValue ?? 1)),
      })).filter((it) => it.id && it.qty > 0) : [],
      capacity: Number.isFinite(inv.capacity) ? inv.capacity : null,
    };
    this.game?.ensureInventoryModel?.();

    const roster = Array.isArray(game.roster) ? game.roster : [];
    playerParty.roster = roster.map((u, i) => ({
      id: u.id || `unit-${i + 1}`,
      name: u.label || u.class || `Unit ${i + 1}`,
      class: u.class || 'unit',
      hp: Math.max(1, Math.floor(u.hp ?? u.maxHp ?? 1)),
      maxHp: Math.max(1, Math.floor(u.maxHp ?? u.hp ?? 1)),
      atk: Math.max(1, Math.floor(u.atk ?? 10)),
      def: Math.max(0, Math.floor(u.def ?? 0)),
      speed: Math.max(20, Math.floor(u.speed ?? 60)),
      isRanged: Boolean(u.ranged),
      meleeRange: Math.floor(u.meleeRange ?? 18),
      rangedRange: Math.floor(u.rangedRange ?? 0),
      rangedDamage: Math.floor(u.rangedDamage ?? 0),
      rangedCooldown: Number(u.rangedCooldown ?? 0),
      wagePerDay: Math.max(0, Math.floor(u.wagePerDay ?? 0)),
      quality: Math.max(0, Math.floor(u.quality ?? 0)),
      status: ['healthy', 'wounded', 'dead'].includes(u.status) ? u.status : 'healthy',
      healProgress: Math.max(0, Math.min(1, Number(u.healProgress ?? 0))),
    })).filter((u) => u.status !== 'dead');
    this.game?.ensureRosterState?.();

    this.game.worldManager.enemyParties = (Array.isArray(game.enemies) ? game.enemies : []).filter((e) => !e?.temporary).map((e) => ({
      id: e.id,
      x: Number.isFinite(e.x) ? e.x : 0,
      y: Number.isFinite(e.y) ? e.y : 0,
      radius: Number.isFinite(e.radius) ? e.radius : 12,
      speed: Number.isFinite(e.speed) ? e.speed : 35,
      vx: Number.isFinite(e.vx) ? e.vx : 0,
      vy: Number.isFinite(e.vy) ? e.vy : 0,
      temporary: false,
      factionId: e.factionId || CONST.FACTION.ID.BANDITS,
    }));
    this.state.aiParties = this.game.worldManager.enemyParties;

    this.game.worldManager.lastEncounterEndTimeByEnemyId = game.enemyCooldowns && typeof game.enemyCooldowns === 'object'
      ? game.enemyCooldowns
      : {};

    const savedWorldAi = game.worldAi && typeof game.worldAi === 'object' ? game.worldAi : {};
    this.game.worldManager.worldAi = {
      lastRespawnDay: Number.isFinite(savedWorldAi.lastRespawnDay) ? savedWorldAi.lastRespawnDay : 0,
      parties: Array.isArray(savedWorldAi.parties) ? savedWorldAi.parties.map((party) => ({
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
    };
    this.game.worldManager.worldEncounterPartyByEnemyId = {};
    this.state.worldAi = this.game.worldManager.worldAi;

    const recruitBySettlement = new Map((Array.isArray(game.settlementsRecruit) ? game.settlementsRecruit : []).map((r) => [r.settlementId, r]));
    const settlements = this.state.map?.settlements || [];
    settlements.forEach((s) => {
      const rec = recruitBySettlement.get(s.id);
      if (!rec) return;
      s.recruit = {
        lastRefreshDay: Number.isFinite(rec.lastRefreshDay) ? rec.lastRefreshDay : 0,
        refreshEveryDays: Number.isFinite(rec.refreshEveryDays) ? rec.refreshEveryDays : 3,
        offers: Array.isArray(rec.offers) ? rec.offers : [],
      };
    });

    const marketBySettlement = new Map((Array.isArray(game.settlementsMarkets) ? game.settlementsMarkets : []).map((m) => [m.settlementId, m]));
    settlements.forEach((s) => {
      const market = marketBySettlement.get(s.id);
      if (!market) return;
      s.marketStock = Array.isArray(market.marketStock) ? market.marketStock : [];
      s.priceMultiplier = market.priceMultiplier && typeof market.priceMultiplier === 'object' ? market.priceMultiplier : {};
    });

    const ownerBySettlement = new Map((Array.isArray(game.settlementsOwners) ? game.settlementsOwners : []).map((entry) => [entry.settlementId, entry]));
    settlements.forEach((s) => {
      const owner = ownerBySettlement.get(s.id);
      if (!owner) return;
      s.ownerFactionId = typeof owner.ownerFactionId === 'string' ? owner.ownerFactionId : s.ownerFactionId;
    });

    this.state.markets = game.markets && typeof game.markets === 'object' ? game.markets : {};
    Object.values(this.state.markets).forEach((market) => {
      if (!market || typeof market !== 'object') return;
      if (!market.momentum || typeof market.momentum !== 'object') market.momentum = {};
    });
    this.state.supplies = game.supplies && typeof game.supplies === 'object' ? game.supplies : { food: 30 };
    this.state.camp = game.camp && typeof game.camp === 'object' ? game.camp : { active: false, watch: 'med' };
    this.game.settings = applyDevicePreferencesToSettings(deserializeSettings(game.settings, CONST.SETTINGS), this.game.devicePreferences);
    this.state.settings = serializeSettings(this.game.settings);
    this.state.tutorial = {
      enabled: typeof game?.tutorial?.enabled === 'boolean' ? game.tutorial.enabled : CONST.TUTORIAL_HINTS.ENABLED_DEFAULT,
      shown: game?.tutorial?.shown && typeof game.tutorial.shown === 'object' && !Array.isArray(game.tutorial.shown) ? game.tutorial.shown : {},
      lastShownAt: 0,
    };
    this.state.poiState = game.poiState && typeof game.poiState === 'object' && !Array.isArray(game.poiState) ? game.poiState : {};
    this.state.regionState = game.regionState && typeof game.regionState === 'object' && !Array.isArray(game.regionState) ? game.regionState : createInitialRegionState();
    this.state.clueMarker = game.clueMarker && typeof game.clueMarker === 'object' ? game.clueMarker : null;
    this.state.marketOpportunities = game.marketOpportunities && typeof game.marketOpportunities === 'object' && !Array.isArray(game.marketOpportunities)
      ? game.marketOpportunities
      : {};
    this.state.events = game.events && typeof game.events === 'object' && !Array.isArray(game.events)
      ? game.events
      : createInitialEventState();
    this.state.status = game.status && typeof game.status === 'object' ? game.status : { starving: false };
    this.state.lastAccounting = game.lastAccounting && typeof game.lastAccounting === 'object' ? game.lastAccounting : null;
    this.state.dailyLedger = game.dailyLedger && typeof game.dailyLedger === 'object'
      ? { tradePL: Number(game.dailyLedger.tradePL ?? 0) }
      : { tradePL: 0 };
    this.state.tuning = game.tuning && typeof game.tuning === 'object' && !Array.isArray(game.tuning) ? game.tuning : {};
    const savedBuildingState = normalizeBuildingState(game.buildings);
    const fallbackBuildingState = normalizeBuildingState(this.state?.map?.buildingState);
    const resolvedBuildingState = savedBuildingState || fallbackBuildingState;
    if (this.state?.map && savedBuildingState) {
      this.state.map.buildingState = savedBuildingState;
    }
    this.game?.worldManager?.ensureBuildingSystem?.({
      map: this.state?.map,
      reset: true,
      state: resolvedBuildingState,
    });
    this.game?.worldManager?.syncBuildingStateToMap?.();
    this.state.factions = ensureFactionState(game.factions, CONST.DIPLOMACY_RELATIONS);
    this.game?.ensureFactionState?.();
    assignInitialSettlementOwners(this.state, { playerFactionId: CONST.FACTION.ID.PLAYER });
    applySavedCityStateCollection(settlements, game.cityState);
    suppliesSystem.ensureSuppliesState(this.state);
    campSystem.ensureCampState(this.state);
    PoiSystem.ensurePoiState(this.state);
    this.game?.cleanupExpiredMarketOpportunities?.(this.state.day);
    this.game?.refreshCurrentEventsSummary?.(this.state.day);
    if ((this.game?.getEffectiveTuning?.() || {}).WORLD_AI?.ENABLED ?? CONST.WORLD_AI?.ENABLED) {
      ensureWorldParties({
        aiState: this.game.worldManager.worldAi,
        worldState: this.state?.map || {},
        factions: this.state?.factions || CONST.FACTIONS,
        cfg: this.game?.getWorldAiCfgWithRegionMods?.() || {},
        currentDay: this.state?.day ?? 1,
      });
    }

    const loadedMode = typeof game.mode === 'string' ? game.mode : 'map';
    const safeModes = new Set(['map', 'city']);
    if (!safeModes.has(loadedMode)) {
      ensureModeManager(this.state)?.switchTo('map');
      this.game?.setLastEventLog?.('Loaded into map for safety');
    } else {
      ensureModeManager(this.state)?.switchTo(loadedMode);
    }

    this.state.encounter = null;
    this.state.battle = null;
    this.state.accounting = null;
    this.state.lastSaveMeta = { slot, at: Date.now() };
    this.game?.setupSettingsUI?.();
    this.game?.updateTransientUIState?.();
    return true;
}
