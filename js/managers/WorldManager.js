import * as CONST from '../constants.js';
import { createInitialWorldAiState } from '../systems/world-ai.js';
import { createInitialRegionState } from '../systems/region-state.js';
import { WorldGenManager } from './WorldGenManager.js';
import { WorldSimManager } from './WorldSimManager.js';
import { distanceToSettlementTiles, findSettlementAtWorldPoint, getSettlementInteractRangeTiles } from '../systems/settlement-picking.js';
import { pickQuestTargetRegion, pickQuestTargetFort, pickQuestTargetCommander, applyEffect, changeGold, changeReputation, changeHonor, changeNam, decreaseMorale, decreaseEliteApproval } from './world-quest-effects.js';
import { getCameraSafe, getWorldBounds, getWorldScale, worldPixelDistanceToKm, clampToWorld, refreshProjectionMode, isDimetricMode, isLegacyTopdownMode, getDimetricViewConfig, screenToWorld, getTilePosition, clampCameraToWorld, zoomMapCamera, centerCameraOnParty, updatePointerWorldState } from './world-camera-coordinates.js';
import { buildBuildingAdapter, ensureBuildingSystem, syncBuildingStateToMap, placeBuilding, canPlaceBuilding, removeBuilding, getBuildingAtTile, getBuildingById, getWallVariantAtTile } from './world-building-manager.js';

export class WorldManager {
  constructor(gameState) {
    this.state = gameState;
    this.game = null;
    this.aiParties = [];
    this.worldGen = null;
    this.worldAi = createInitialWorldAiState();
    this.enemyParties = [];
    this.worldEncounterPartyByEnemyId = {};
    this.lastEncounterEndTimeByEnemyId = {};
    this.currentTerrainStatus = 'Arazi: normal';
    this.fogOfWar = null;
    this._roadMask = null;
    this._riverMask = null;
    this._crossingSet = new Set();
    this._worldSeedCache = null;
    this._encounterRollByEnemyId = {};
    this.encounterMargin = 10;
    this.encounterCooldownMs = 3000;
    this.genManager = null;
    this.simManager = null;
    this.buildingSystem = null;
    this._buildingSystemMapRef = null;
    this.projectionMode = null;
    this.refreshProjectionMode();
  }

  init(game) {
    this.game = game;
    if (!this.state.regionState || typeof this.state.regionState !== 'object')
      this.state.regionState = createInitialRegionState();
    this.refreshProjectionMode();
    this.genManager = new WorldGenManager();
    this.genManager.init(this, game);
    this.simManager = new WorldSimManager();
    this.simManager.init(this, game);
  }

  // ─── 3A: Pure Coordinate & Utility Methods ─────────────────────

  getCameraSafe() {
    return getCameraSafe.call(this);
  }

  getWorldBounds() {
    return getWorldBounds.call(this);
  }

  getWorldScale() {
    return getWorldScale.call(this);
  }

  getCurrentDay() {
    return Math.max(0, Math.floor(Number(this.state?.day ?? 0)));
  }

  getWorldState() {
    const settlements = Array.isArray(this.state?.map?.settlements) ? this.state.map.settlements : [];
    const routes = Array.isArray(this.state?.tradeRoutes) ? this.state.tradeRoutes : [];
    const banditCount = (this.enemyParties || []).filter((party) => String(party?.encounterType || party?.worldPartyKind || party?.kind) === 'bandit').length;
    return {
      isAtWar: Boolean(this.state?.warState?.wars?.some?.((war) => war?.active)),
      banditDensity: Math.max(0, Math.min(1, banditCount / Math.max(1, settlements.length || 8))),
      tradeRouteDamaged: routes.some((route) => Number(route?.damage ?? 0) > 0 || route?.status === 'damaged'),
      settlements,
      routes,
    };
  }

  pickQuestTargetRegion(rule, _context = {}) {
    return pickQuestTargetRegion.call(this, rule, _context);
  }

  pickQuestTargetFort(_rule, _context = {}) {
    return pickQuestTargetFort.call(this, _rule, _context);
  }

  pickQuestTargetCommander(_rule, _context = {}) {
    return pickQuestTargetCommander.call(this, _rule, _context);
  }

  applyEffect(effect) {
    return applyEffect.call(this, effect);
  }

  changeGold(amount) {
    return changeGold.call(this, amount);
  }

  changeReputation(amount) {
    return changeReputation.call(this, amount);
  }

  changeHonor(amount) {
    return changeHonor.call(this, amount);
  }

  changeNam(amount) {
    return changeNam.call(this, amount);
  }

  decreaseMorale(amount) {
    return decreaseMorale.call(this, amount);
  }

  decreaseEliteApproval(amount) {
    return decreaseEliteApproval.call(this, amount);
  }

  worldPixelDistanceToKm(dx, dy) {
    return worldPixelDistanceToKm.call(this, dx, dy);
  }

  clampToWorld(x, y) {
    return clampToWorld.call(this, x, y);
  }

  refreshProjectionMode() {
    return refreshProjectionMode.call(this);
  }

  isDimetricMode() {
    return isDimetricMode.call(this);
  }

  isLegacyTopdownMode() {
    return isLegacyTopdownMode.call(this);
  }

  getDimetricViewConfig(camera = this.getCameraSafe()) {
    return getDimetricViewConfig.call(this, camera);
  }

  screenToWorld(screenX, screenY) {
    return screenToWorld.call(this, screenX, screenY);
  }

  getTilePosition(x, y) {
    return getTilePosition.call(this, x, y);
  }

  getEffectiveCount(entry) {
    if (!entry) return 0;
    if (Number.isFinite(entry.hp) && Number.isFinite(entry.maxHp)) {
      return entry.hp > 0 ? 1 : 0;
    }
    const count = Number.isFinite(entry.count) ? entry.count : 0;
    const injured = Number.isFinite(entry.injured) ? entry.injured : 0;
    return Math.max(0, count - injured);
  }

  isWorldPointOnParty(worldX, worldY, margin = 6) {
    if (!this.game?.playerParty) return false;
    const dist = Math.hypot(worldX - this.game.playerParty.x, worldY - this.game.playerParty.y);
    return dist <= this.game.playerParty.radius + margin;
  }

  cancelPlayerDestination() {
    if (!this.game?.playerParty || !this.game.playerParty.hasDestination) return false;
    this.game.playerParty.hasDestination = false;
    this.game.playerParty.destX = null;
    this.game.playerParty.destY = null;
    this.game.playerParty.vx = 0;
    this.game.playerParty.vy = 0;
    this.game.playerParty.moveState = 'idle';
    return true;
  }

  setPlayerDestination(worldX, worldY) {
    if (!this.game?.playerParty || !Number.isFinite(worldX) || !Number.isFinite(worldY)) return false;
    if (this.game.mode === 'paused' || this.game.mode === 'menu' || this.state?.mode !== 'map') return false;

    const clamped = this.clampToWorld(worldX, worldY);
    this.game.playerParty.destX = clamped.x;
    this.game.playerParty.destY = clamped.y;

    const epsilon = 2;
    const dist = Math.hypot(this.game.playerParty.destX - this.game.playerParty.x, this.game.playerParty.destY - this.game.playerParty.y);
    if (dist <= epsilon) {
      this.game.playerParty.hasDestination = false;
      this.game.playerParty.destX = null;
      this.game.playerParty.destY = null;
      this.game.playerParty.vx = 0;
      this.game.playerParty.vy = 0;
      this.game.playerParty.moveState = 'idle';
      return false;
    }

    this.game.playerParty.hasDestination = true;
    this.game.playerParty.moveState = 'moving';
    return true;
  }

  getSettlementAtWorldPoint(worldX, worldY, options = {}) {
    const map = this.state?.map;
    if (!map) return null;
    return findSettlementAtWorldPoint(map, worldX, worldY, {
      tileSize: CONST.WORLD?.TILE_SIZE,
      isDimetric: this.isDimetricMode(),
      maxHitScale: Number.isFinite(options.maxHitScale) ? options.maxHitScale : 1.0,
    });
  }

  distanceToSettlementTiles(settlement, worldX, worldY) {
    return distanceToSettlementTiles(settlement, worldX, worldY, {
      tileSize: CONST.WORLD?.TILE_SIZE,
    });
  }

  isPlayerNearSettlement(settlement, rangeTiles = null) {
    if (!settlement || !this.game?.playerParty) return false;
    const worldX = Number(this.game.playerParty.x);
    const worldY = Number(this.game.playerParty.y);
    if (!Number.isFinite(worldX) || !Number.isFinite(worldY)) return false;
    const distTiles = this.distanceToSettlementTiles(settlement, worldX, worldY);
    const defaultRange = getSettlementInteractRangeTiles(settlement, {
      isDimetric: this.isDimetricMode(),
    });
    const maxRange = Number.isFinite(rangeTiles) ? Number(rangeTiles) : defaultRange;
    return distTiles <= Math.max(0.1, maxRange);
  }

  // ─── 3B: Camera, Pointer, World Gen, FOW, Masks ────────────────

  buildBuildingAdapter(map = this.state?.map) {
    return buildBuildingAdapter.call(this, map);
  }

  ensureBuildingSystem(options = {}) {
    return ensureBuildingSystem.call(this, options);
  }

  syncBuildingStateToMap() {
    return syncBuildingStateToMap.call(this);
  }

  placeBuilding(defId, anchorX, anchorY, options = {}) {
    return placeBuilding.call(this, defId, anchorX, anchorY, options);
  }

  canPlaceBuilding(defId, anchorX, anchorY, options = {}) {
    return canPlaceBuilding.call(this, defId, anchorX, anchorY, options);
  }

  removeBuilding(buildingId) {
    return removeBuilding.call(this, buildingId);
  }

  getBuildingAtTile(tx, ty) {
    return getBuildingAtTile.call(this, tx, ty);
  }

  getBuildingById(buildingId) {
    return getBuildingById.call(this, buildingId);
  }

  getWallVariantAtTile(tx, ty) {
    return getWallVariantAtTile.call(this, tx, ty);
  }

  clampCameraToWorld() {
    return clampCameraToWorld.call(this);
  }

  zoomMapCamera(factor) {
    return zoomMapCamera.call(this, factor);
  }

  centerCameraOnParty() {
    return centerCameraOnParty.call(this);
  }

  updatePointerWorldState(screenX, screenY) {
    return updatePointerWorldState.call(this, screenX, screenY);
  }

  completePlayerArrival() {
    if (!this.game?.playerParty) return false;
    if (!Number.isFinite(this.game.playerParty.destX) || !Number.isFinite(this.game.playerParty.destY)) {
      this.cancelPlayerDestination();
      return false;
    }

    const snapped = this.clampToWorld(this.game.playerParty.destX, this.game.playerParty.destY);
    this.game.playerParty.x = snapped.x;
    this.game.playerParty.y = snapped.y;
    this.game.playerParty.hasDestination = false;
    this.game.playerParty.destX = null;
    this.game.playerParty.destY = null;
    this.game.playerParty.arrivalFeedbackTimer = 1.0;
    this.game.playerParty.vx = 0;
    this.game.playerParty.vy = 0;
    this.game.playerParty.moveState = 'arrived';
    return true;
  }

  // WorldGenManager delegates:
  ensureWorldGenerated(seed) { return this.genManager.ensureWorldGenerated(seed); }
  rebuildMovementMasks() { return this.genManager.rebuildMovementMasks(); }
  updateFogFromPlayer() { return this.genManager.updateFogFromPlayer(); }
  getMovementContextAt(x, y) { return this.genManager.getMovementContextAt(x, y); }
  getBiomeKeyAtTile(tx, ty) { return this.genManager.getBiomeKeyAtTile(tx, ty); }
  getNearestSettlementAt(tx, ty) { return this.genManager.getNearestSettlementAt(tx, ty); }
  getNearestSettlementTierAt(tx, ty) { return this.genManager.getNearestSettlementTierAt(tx, ty); }
  findNearestCityId(x, y, radiusTiles = null) { return this.genManager.findNearestCityId(x, y, radiusTiles); }

  // WorldSimManager delegates:
  initEnemyParties() { return this.simManager.initEnemyParties(); }
  initPlayerParty() { return this.simManager.initPlayerParty(); }
  ensureRosterState() { return this.simManager.ensureRosterState(); }
  computeEncounterRiskContext() { return this.simManager.computeEncounterRiskContext(); }
  tryTriggerEncounter() { return this.simManager.tryTriggerEncounter(); }
  triggerEncounter(enemy, context = {}) { return this.simManager.triggerEncounter(enemy, context); }
  processWorldAiEncounters(encounters = []) { return this.simManager.processWorldAiEncounters(encounters); }
  checkSurpriseEncounters(options = {}) { return this.simManager.worldPartyManager?.checkSurpriseEncounters(options) || false; }
  updateTransientUIState() { return this.simManager.updateTransientUIState(); }
  updatePlayerParty(dt) { return this.simManager.updatePlayerParty(dt); }
  updateEnemyParties(dt) { return this.simManager.updateEnemyParties(dt); }
  updateMapSimulation(dt) { return this.simManager.updateMapSimulation(dt); }
  cleanupTemporaryEnemy(enemyId, opts) { return this.simManager.cleanupTemporaryEnemy(enemyId, opts); }
  despawnEnemyParty(enemyId) { return this.simManager.despawnEnemyParty(enemyId); }
  getRegionIdAtTile(tx, ty) { return this.simManager.getRegionIdAtTile(tx, ty); }
  getCurrentRegionContext() { return this.simManager.getCurrentRegionContext(); }
  getCurrentRegionModifiers(day) { return this.simManager.getCurrentRegionModifiers(day); }
  getWorldAiCfgWithRegionMods() { return this.simManager.getWorldAiCfgWithRegionMods(); }
  getRenownGainMultAtCurrentRegion() { return this.simManager.getRenownGainMultAtCurrentRegion(); }
  getBanditCapWithEvents(worldEvents) { return this.simManager.getBanditCapWithEvents(worldEvents); }
}
