/**
 * EncounterManager - map encounter choice and battle handoff flow.
 */
import { getEncounterType, getPlayerMetric, getRenown, getMorale, getFood, getGold, computeOptionAccess, computeOptionSuccess, getEncounterOptions, buildEncounterPanelData, resolveEncounter, buildQuestContext, mapQuestOutcome, onEncounterOutcome, createBattleContext, applyEncounterOutcome } from './encounter-options.js';
import { DEFAULT_ENEMY_SQUAD_SIZE, enterRoster, _buildPhaserArmyData, _launchPhaserBattle, _onPhaserBattleComplete, _applyPhaserCasualties, finishEncounterToMap, applyEncounterPushback, moveRosterCursor, toggleRosterSelectionAtCursor, buildBattleResultPanelData, initRosters } from './encounter-battle-handoff.js';


export class EncounterManager {
  constructor(gameState) {
    this.state = gameState;
    this.game = null;
    this.playerRoster = [];
    this.enemyRoster = [];
    this.rosterCursorIndex = 0;
    this.maxUnitsToDeploy = 8;
    this.encounterPushbackDistance = 64;
  }

  init(game) {
    this.game = game;
  }

  getEncounterType() {
    return getEncounterType.call(this);
  }

  getPlayerMetric(name) {
    return getPlayerMetric.call(this, name);
  }

  getRenown() {
    return getRenown.call(this);
  }

  getMorale() {
    return getMorale.call(this);
  }

  getFood() {
    return getFood.call(this);
  }

  getGold() {
    return getGold.call(this);
  }

  computeOptionAccess(option) {
    return computeOptionAccess.call(this, option);
  }

  computeOptionSuccess(option) {
    return computeOptionSuccess.call(this, option);
  }

  getEncounterOptions() {
    return getEncounterOptions.call(this);
  }

  buildEncounterPanelData() {
    return buildEncounterPanelData.call(this);
  }

  resolveEncounter(action) {
    return resolveEncounter.call(this, action);
  }

  buildQuestContext(encounter = this.state?.encounter) {
    return buildQuestContext.call(this, encounter);
  }

  mapQuestOutcome(encounterType, selected) {
    return mapQuestOutcome.call(this, encounterType, selected);
  }

  onEncounterOutcome(encounterType, outcome, context = {}) {
    return onEncounterOutcome.call(this, encounterType, outcome, context);
  }

  createBattleContext(type, option) {
    return createBattleContext.call(this, type, option);
  }

  applyEncounterOutcome(option, type) {
    return applyEncounterOutcome.call(this, option, type);
  }

  enterRoster(enemyId, battleContext = {}) {
    return enterRoster.call(this, enemyId, battleContext);
  }

  // ── Phaser Battle Bridge ─────────────────────────────────────────────────────

  /**
   * getEnemyUnits() Canvas sistemi için tasarlandığından birimlerde `count`
   * alanı bulunmaz (her birim tek bir HP-varlığı olarak modellenir).
   * Phaser savaşı için her düşman birimi bu kadar SoldierInstance alır.
   */
  static DEFAULT_ENEMY_SQUAD_SIZE = DEFAULT_ENEMY_SQUAD_SIZE;

  /**
   * Seçili roster birimlerinden BattleAdapter formatında ordu verisi üretir.
   * Oyuncu tarafında yalnızca `selected` birimler kullanılır.
   * Dönen değer, index → rosterUnit eşleşmesini korumak için
   * this._phaserSelectedRoster'a da yazılır.
   *
   * Düşman birimleri `count` alanına sahip değilse DEFAULT_ENEMY_SQUAD_SIZE
   * kullanılır (Canvas sisteminden miras; Phaser için normalize gerekir).
   *
   * @returns {{ attackerArmy: object, defenderArmy: object }}
   */
  _buildPhaserArmyData() {
    return _buildPhaserArmyData.call(this);
  }

  /**
   * Phaser savaşını başlatır ve battleComplete dinleyicisini kaydeder.
   * enterRoster() tarafından DEBUG.USE_PHASER_BATTLE=true iken çağrılır.
   *
   * @param {string} enemyId
   */
  _launchPhaserBattle(enemyId) {
    return _launchPhaserBattle.call(this, enemyId);
  }

  /**
   * window battleComplete event handler.
   * Phaser savaşı bitince:
   *   1. Phaser instance'ı yok edilir.
   *   2. Survivor sayıları playerParty.roster'a yazılır.
   *   3. Mevcut BattleManager.resolveBattle() çağrılır — ödül/diplomasi/vb. korunur.
   *
   * @param {CustomEvent} e  e.detail = BattleAdapter.extractBattleResult() çıktısı
   */
  _onPhaserBattleComplete(e) {
    return _onPhaserBattleComplete.call(this, e);
  }

  /**
   * Phaser unitResults verilerini playerParty.roster'a uygular.
   * Her selected roster birimi için survivor sayısını ve statusü günceller.
   * count=0 olan birimler (ölü) roster'dan çıkarılır.
   *
   * @param {{ unitResults: object[], playerWon: boolean }} phaserResult
   */
  _applyPhaserCasualties(phaserResult) {
    return _applyPhaserCasualties.call(this, phaserResult);
  }

  finishEncounterToMap(enemy, enemyId) {
    return finishEncounterToMap.call(this, enemy, enemyId);
  }

  applyEncounterPushback(enemy) {
    return applyEncounterPushback.call(this, enemy);
  }

  moveRosterCursor(delta) {
    return moveRosterCursor.call(this, delta);
  }

  toggleRosterSelectionAtCursor() {
    return toggleRosterSelectionAtCursor.call(this);
  }

  buildBattleResultPanelData() {
    return buildBattleResultPanelData.call(this);
  }

  initRosters() {
    return initRosters.call(this);
  }
}
