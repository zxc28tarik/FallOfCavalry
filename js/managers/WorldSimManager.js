import * as CONST from '../constants.js';
import { STARTING_ROSTER_COUNTS } from '../systems/new-game-start.js';
import { getBanditCap } from '../systems/world-ai.js';
import { getBanditCapFromEvents } from '../systems/events.js';
import { tickWeatherLayer } from '../rendering/weather-layer.js';
import { isCurrentEventsModalOpen, renderCurrentEventsModal } from '../ui/modals.js';
import { setContractsRuntimeContext } from '../systems/contracts.js';
import { createInitialRegionState, getActiveRegionModifiers } from '../systems/region-state.js';
import WorldPartyManager from './WorldPartyManager.js';
import { hasTypingFocus, getMapCameraPanInput, updateMapCameraPan } from './world-sim-camera.js';
import { computeEncounterRiskContext, tryTriggerEncounter, triggerEncounter, processWorldAiEncounters, cleanupTemporaryEnemy, despawnEnemyParty } from './world-sim-encounters.js';
import { updatePlayerParty, updateEnemyParties } from './world-sim-motion.js';

export class WorldSimManager {
  constructor() {
    this.world = null;
    this.game = null;
    this.worldPartyManager = null;
    this.cameraPanVelocity = { x: 0, y: 0 };
  }
  init(world, game) {
    this.world = world;
    this.game = game;
    if (this.world) this.world.simManager = this;
    this.worldPartyManager = new WorldPartyManager();
    this.worldPartyManager.init(world, game);
  }

  hasTypingFocus() {
    return hasTypingFocus.call(this);
  }

  getMapCameraPanInput() {
    return getMapCameraPanInput.call(this);
  }

  updateMapCameraPan(dt) {
    return updateMapCameraPan.call(this, dt);
  }

  initEnemyParties() {
    if (!this.world.state) return;
    if (Array.isArray(this.world.state.aiParties) && this.world.state.aiParties.length > 0) {
      this.world.enemyParties = this.world.state.aiParties;
      this.world.state.aiParties = this.world.enemyParties;
      if (this.game) this.game.enemyParties = this.world.enemyParties;
      return;
    }
    this.worldPartyManager?.ensureWorldParties();
  }

  initPlayerParty() {
    if (this.game?.playerParty) {
      if (!Number.isFinite(this.game.playerParty.vx)) this.game.playerParty.vx = 0;
      if (!Number.isFinite(this.game.playerParty.vy)) this.game.playerParty.vy = 0;
      if (typeof this.game.playerParty.moveState !== 'string' || !this.game.playerParty.moveState) {
        this.game.playerParty.moveState = this.game.playerParty.hasDestination ? 'moving' : 'idle';
      }
      return;
    }

    const fallback = {
      x: 320,
      y: 320,
      radius: 12,
      speed: 180,
      selected: false,
      destX: null,
      destY: null,
      hasDestination: false,
      arrivalFeedbackTimer: 0,
      hovered: false,
      vx: 0,
      vy: 0,
      moveState: 'idle',
    };

    const statePlayer = this.world.state?.player;
    if (statePlayer && Number.isFinite(statePlayer.x) && Number.isFinite(statePlayer.y)) {
      fallback.x = statePlayer.x;
      fallback.y = statePlayer.y;
      fallback.destX = null;
      fallback.destY = null;
    }

    this.game.playerParty = fallback;
    this.game?.ensureFactionState?.();
    if (!Number.isFinite(this.game.playerParty.gold)) this.game.playerParty.gold = 0;
    if (!Number.isFinite(this.game.playerParty.xp)) this.game.playerParty.xp = 0;
    if (!Number.isFinite(this.game.playerParty.morale)) this.game.playerParty.morale = 64;
    if (!Number.isFinite(this.game.playerParty.renown)) this.game.playerParty.renown = 0;
    if (!Number.isFinite(this.game.playerParty.starveDays)) this.game.playerParty.starveDays = 0;
    if (!Array.isArray(this.game.playerParty.contracts)) this.game.playerParty.contracts = [];
    if (typeof this.game.playerParty.factionId !== 'string' || !this.game.playerParty.factionId) this.game.playerParty.factionId = CONST.FACTION.ID.PLAYER;
    if (!Number.isFinite(this.game.playerParty.renown)) this.game.playerParty.renown = Number(CONST.GAME.STARTING_RENOWN ?? 0);
    if (!Array.isArray(this.game.playerParty.roster) || this.game.playerParty.roster.length === 0) {
      const roster = [];
      for (let i = 0; i < STARTING_ROSTER_COUNTS.infantry; i += 1) {
        roster.push({ id: `inf-${i + 1}`, name: `Infantry ${i + 1}`, class: 'infantry', hp: 100, maxHp: 100, atk: 14, def: 8, speed: 72, meleeRange: 20, isRanged: false, status: 'healthy', healProgress: 0 });
      }
      for (let i = 0; i < STARTING_ROSTER_COUNTS.archer; i += 1) {
        roster.push({ id: `arc-${i + 1}`, name: `Archer ${i + 1}`, class: 'archer', hp: 78, maxHp: 78, atk: 10, def: 4, speed: 68, meleeRange: 14, rangedRange: 220, rangedDamage: 12, rangedCooldown: 1.2, isRanged: true, status: 'healthy', healProgress: 0 });
      }
      this.game.playerParty.roster = roster;
    }
    this.ensureRosterState();
    if (!this.game.playerParty.inventory || typeof this.game.playerParty.inventory !== 'object') {
      this.game.playerParty.inventory = { items: [], capacity: null };
    }
    this.game?.ensureInventoryModel?.();
    if (this.world.state) {
      this.world.state.playerParty = this.game.playerParty;
      setContractsRuntimeContext({ party: this.game.playerParty, map: this.world.state?.map, worldSeed: this.world.state?.seed });
      if (typeof this.world.state.lastEventLog !== 'string') this.world.state.lastEventLog = '';
      if (!Number.isFinite(this.world.state.lastEventLogUntil)) this.world.state.lastEventLogUntil = 0;
    }

    this.initEnemyParties();
    this.game?.initRosters?.();
  }

  ensureRosterState() {
    const roster = this.game?.playerParty?.roster;
    if (!Array.isArray(roster)) return;
    roster.forEach((unit) => this.game?.ensureRosterUnitState?.(unit));
    this.game.playerParty.roster = roster.filter((unit) => unit?.status !== 'dead');
  }

  computeEncounterRiskContext() {
    return computeEncounterRiskContext.call(this);
  }

  tryTriggerEncounter() {
    return tryTriggerEncounter.call(this);
  }

  triggerEncounter(enemy, context = {}) {
    return triggerEncounter.call(this, enemy, context);
  }

  processWorldAiEncounters(encounters = []) {
    return processWorldAiEncounters.call(this, encounters);
  }

  updateTransientUIState() {
    if (!this.world.state) return;
    this.game?.ensureFactionState?.();
    this.world.state.encounterRisk = this.computeEncounterRiskContext();
    if (this.world.state.clueMarker && Number(this.world.state.day ?? 1) > Number(this.world.state.clueMarker.expiresDay ?? 0)) {
      this.world.state.clueMarker = null;
    }
    this.game?.cleanupExpiredMarketOpportunities?.(this.world.state.day);
    const currentEvents = this.game?.refreshCurrentEventsSummary?.(this.world.state.day);
    setContractsRuntimeContext({ party: this.game?.playerParty, map: this.world.state?.map, worldSeed: this.world.state?.seed });
    if (this.world.state.lastEventLog && Date.now() >= (this.world.state.lastEventLogUntil ?? 0)) {
      this.world.state.lastEventLog = '';
      this.world.state.lastEventLogUntil = 0;
    }

    if (this.world.state.mode === 'battle' && this.world.state.battle?.phase === 'deploy' && this.world.state.battle?.deployStep === 'selection') {
      this.world.state.playerRoster = (this.game?.playerRoster || []).map((unit) => ({
        ...unit,
        status: unit?.status || 'healthy',
        effectiveCount: this.world.getEffectiveCount(unit),
      }));
      this.world.state.enemyRoster = (this.game?.enemyRoster || []).map((unit) => ({
        ...unit,
        effectiveCount: this.world.getEffectiveCount(unit),
      }));
      this.world.state.rosterCursorIndex = this.game?.rosterCursorIndex ?? 0;
      this.world.state.rosterSelectedCount = this.game?.getSelectedRosterCount?.() ?? 0;
      this.world.state.rosterPowerPlayer = this.world.state.playerRoster.reduce((sum, unit) => sum + (unit.effectiveCount * ((unit.atk ?? 10) + 8)), 0);
      this.world.state.rosterPowerEnemy = this.world.state.enemyRoster.reduce((sum, unit) => sum + (unit.effectiveCount * ((unit.atk ?? 10) + 8)), 0);
    }

    if (this.world.state.mode === 'city') {
      this.world.state.uiPanel = this.game?.buildCityPanelData?.();
      const settlement = this.world.state.city;
      this.world.state.currentCityFactionContext = this.game?.getCityFactionContext?.(settlement);
      if (settlement?.id) {
        const cityUI = this.game?.cityUI || this.game?.cityManager?.cityUI;
        cityUI?.setData?.({
          settlement,
          recruitPool: settlement.recruitPool || [],
          market: this.world.state?.markets?.[settlement.id] || null,
          contracts: settlement.contractBoard || [],
        });
      }
    }

    if (this.world.state.mode === 'encounter') {
      this.world.state.uiPanel = this.game?.encounterManager?.buildEncounterPanelData?.();
    }

    if (this.world.state.mode === 'battle' && this.world.state.battle?.phase === 'result') {
      this.world.state.uiPanel = this.game?.buildBattleResultPanelData?.();
    }
    if (this.world.state.mode !== 'city') this.world.state.currentCityFactionContext = null;

    if (this.world.state?.camp?.active) {
      const { weight, cap } = this.game?.getLogisticsSpeedMult?.() || { weight: 0, cap: 100 };
      const mult = CONST.CAMP.WATCH_MULT[this.world.state?.camp?.watch || 'med'] ?? 1;
      const raidChance = `${Math.round(CONST.CAMP.RAID_BASE_CHANCE * mult * 100)}%`;
      this.game?.campUI?.refresh?.({ weight, capacity: cap, raidChance });
    }

    if (this.world.state?.accounting) this.game?.accountingUI?.show?.(this.world.state.accounting);
    else this.game?.accountingUI?.hide?.();

    if (isCurrentEventsModalOpen()) renderCurrentEventsModal({ events: currentEvents, currentDay: this.world.state?.day ?? 1 });
    this.game?.hudManager?.update?.();
  }

  updatePlayerParty(dt) {
    return updatePlayerParty.call(this, dt);
  }

  updateEnemyParties(dt) {
    return updateEnemyParties.call(this, dt);
  }

  updateMapSimulation(dt) {
    this.game?.updatePoiInteractHint?.();
    this.updateTransientUIState();
    if (this.world.state) this.world.state.worldAi = this.world.worldAi;
    if (this.world.state?.paused || this.world.state?.accounting) return;
    this.updateMapCameraPan(dt);
    this.updatePlayerParty(dt);
    if ((this.game?.getEffectiveTuning?.() || {}).WORLD_AI?.ENABLED ?? CONST.WORLD_AI?.ENABLED) {
      this.worldPartyManager?.ensureWorldParties();
      this.game?.syncWarStateFromRelations?.();
      const encounters = this.worldPartyManager?.updateWorldParties(dt) || [];
      this.processWorldAiEncounters(encounters);
      this.worldPartyManager?.checkSurpriseEncounters?.();
    } else {
      this.updateEnemyParties(dt);
      this.tryTriggerEncounter();
      this.worldPartyManager?.checkSurpriseEncounters?.();
    }

    const party = this.game?.playerParty;
    const tilePos = this.world.getTilePosition(party?.x ?? 0, party?.y ?? 0);
    const nearestSettlement = this.world.getNearestSettlementAt(tilePos.tx, tilePos.ty);
    const settlementTx = Number.isFinite(nearestSettlement?.tx) ? nearestSettlement.tx : Math.floor(Number(nearestSettlement?.x ?? 0) / CONST.WORLD.TILE_SIZE);
    const settlementTy = Number.isFinite(nearestSettlement?.ty) ? nearestSettlement.ty : Math.floor(Number(nearestSettlement?.y ?? 0) / CONST.WORLD.TILE_SIZE);
    const nearSettlement = Boolean(nearestSettlement) && Math.hypot(settlementTx - tilePos.tx, settlementTy - tilePos.ty) <= 2.5;
    const nearPoi = Boolean(this.game?.getNearestInteractablePoi?.());

    this.game?.maybeShowTutorialHint?.({
      nearSettlement,
      nearPoi,
      inCamp: Boolean(this.world.state?.camp?.active),
      inBattleDeploy: false,
      inBattleFight: false,
      inEncounter: this.world.state?.mode === 'encounter',
    });

    this.world.updateFogFromPlayer();
    if (CONST.DIMETRIC?.ENABLE_WEATHER_EFFECTS === true) {
      tickWeatherLayer(dt, this.game?.canvas?.width ?? CONST.GAME.VIEW_WIDTH, this.game?.canvas?.height ?? CONST.GAME.VIEW_HEIGHT);
    }
  }

  cleanupTemporaryEnemy(enemyId, { force = false } = {}) {
    return cleanupTemporaryEnemy.call(this, enemyId, { force });
  }

  despawnEnemyParty(enemyId) {
    return despawnEnemyParty.call(this, enemyId);
  }

  getRegionIdAtTile(tx, ty) {
    const g = this.game;
    const nearestSettlement = g.worldManager.getNearestSettlementAt(tx, ty);
    if (nearestSettlement?.id) return String(nearestSettlement.id);
    return `wild:${Math.floor(Number(tx) || 0)}:${Math.floor(Number(ty) || 0)}`;
  }

  getCurrentRegionContext() {
    const g = this.game;
    const tilePos = g.worldManager.getTilePosition(g.playerParty?.x ?? 0, g.playerParty?.y ?? 0);
    const regionId = this.getRegionIdAtTile(tilePos.tx, tilePos.ty);
    const nearestSettlement = g.worldManager.getNearestSettlementAt(tilePos.tx, tilePos.ty);
    return {
      regionId,
      regionName: nearestSettlement?.name || regionId,
      tilePos,
      settlement: nearestSettlement,
    };
  }

  getCurrentRegionModifiers(day) {
    const d = day ?? this.world.state?.day;
    const ctx = this.getCurrentRegionContext();
    if (!this.world.state?.regionState) this.world.state.regionState = createInitialRegionState();
    this.world.state.currentRegionId = ctx.regionId;
    this.world.state.currentRegionName = ctx.regionName;
    return getActiveRegionModifiers(this.world.state.regionState, ctx.regionId, d);
  }

  getWorldAiCfgWithRegionMods() {
    const g = this.game;
    const base = g.tuningManager.getEffectiveTuning().WORLD_AI || CONST.WORLD_AI;
    const mods = this.getCurrentRegionModifiers(this.world.state?.day);
    const banditMult = mods.reduce((mult, mod) => (mod?.id === 'high_banditry' ? (mult * Number(CONST.REGION_MODIFIERS.HIGH_BANDITRY.banditSpawnMult || 1.5)) : mult), 1);
    if (banditMult === 1) return base;
    return {
      ...base,
      MAX_BANDIT_PARTIES: Math.max(1, Math.floor(Number(base.MAX_BANDIT_PARTIES ?? 0) * banditMult)),
    };
  }

  getRenownGainMultAtCurrentRegion() {
    const mods = this.getCurrentRegionModifiers(this.world.state?.day);
    return mods.reduce((mult, mod) => (mod?.id === 'pilgrimage' ? (mult * Number(CONST.REGION_MODIFIERS.PILGRIMAGE.renownGainMult || 1.2)) : mult), 1);
  }

  getBanditCapWithEvents(worldEvents) {
    const g = this.game;
    const tuning = g.tuningManager.getEffectiveTuning();
    const worldCfg = tuning.WORLD_AI || CONST.WORLD_AI;
    const eventsCfg = tuning.EVENTS || CONST.EVENTS;
    const baseCap = Number(worldCfg.MAX_BANDIT_PARTIES ?? CONST.WORLD_AI.MAX_BANDIT_PARTIES);
    return getBanditCap(worldEvents, getBanditCapFromEvents(worldEvents, baseCap, eventsCfg), eventsCfg);
  }
}
