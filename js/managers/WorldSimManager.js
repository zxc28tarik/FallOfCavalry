import * as CONST from '../constants.js';
import { tickWeatherLayer } from '../rendering/weather-layer.js';
import { isCurrentEventsModalOpen, renderCurrentEventsModal } from '../ui/modals.js';
import { setContractsRuntimeContext } from '../systems/contracts.js';
import WorldPartyManager from './WorldPartyManager.js';
import { hasTypingFocus, getMapCameraPanInput, updateMapCameraPan } from './world-sim-camera.js';
import { computeEncounterRiskContext, tryTriggerEncounter, triggerEncounter, processWorldAiEncounters, cleanupTemporaryEnemy, despawnEnemyParty } from './world-sim-encounters.js';
import { updatePlayerParty, updateEnemyParties } from './world-sim-motion.js';
import { initEnemyParties, initPlayerParty, ensureRosterState } from './world-sim-party-init.js';
import { getRegionIdAtTile, getCurrentRegionContext, getCurrentRegionModifiers, getWorldAiCfgWithRegionMods, getRenownGainMultAtCurrentRegion, getBanditCapWithEvents } from './world-sim-regions.js';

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
    return initEnemyParties.call(this);
  }

  initPlayerParty() {
    return initPlayerParty.call(this);
  }

  ensureRosterState() {
    return ensureRosterState.call(this);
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
    return getRegionIdAtTile.call(this, tx, ty);
  }

  getCurrentRegionContext() {
    return getCurrentRegionContext.call(this);
  }

  getCurrentRegionModifiers(day) {
    return getCurrentRegionModifiers.call(this, day);
  }

  getWorldAiCfgWithRegionMods() {
    return getWorldAiCfgWithRegionMods.call(this);
  }

  getRenownGainMultAtCurrentRegion() {
    return getRenownGainMultAtCurrentRegion.call(this);
  }

  getBanditCapWithEvents(worldEvents) {
    return getBanditCapWithEvents.call(this, worldEvents);
  }
}
