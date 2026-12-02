import * as CONST from '../constants.js';
import { BattleFxManager } from './BattleFxManager.js';
import { BattleRosterManager } from './BattleRosterManager.js';
import { updateUnitMoraleState, tickBattleMorale, applyUnitDamage } from './battle-damage-morale.js';
import { applyBattleCommand, toggleBattleHoldFire } from './battle-command-control.js';
import { updateBattleSimulation } from './battle-simulation-loop.js';
import { resolveBattle, generateBattleLoot, applyBattleExit, exitBattleResultToMap } from './battle-outcome.js';
import { applyRosterOutcomeFromBattle } from './battle-roster-outcome.js';

class ObjectPool {
  constructor(size, factory, resetter = null) {
    this.size = Math.max(1, size | 0);
    this.factory = typeof factory === 'function' ? factory : (() => ({}));
    this.resetter = typeof resetter === 'function' ? resetter : null;
    this.free = [];
    for (let i = 0; i < this.size; i += 1) this.free.push(this.factory());
  }

  acquire() {
    return this.free.pop() || this.factory();
  }

  release(obj) {
    if (!obj || this.free.length >= this.size) return;
    if (this.resetter) this.resetter(obj);
    this.free.push(obj);
  }
}

export class BattleManager {
  constructor(gameState) {
    this.state = gameState;
    this.game = null;
    this.floatingTexts = [];
    this.floatingTextPool = null;
    this.projectilePool = null;
    this.battleAnimPlayers = new Map();
    this.battleCommandsUI = null;
    this.battleDeployMode = null;
    this.battleDeployUI = null;
    this.currentBattleTerrain = { terrainKey: 'PLAINS', mods: CONST.TERRAIN_MODS.PLAINS };
    this.defeatPushbackDistance = 120;
    this.enemyUnitsById = {};
    this.fxManager = null;
    this.rosterManager = null;
    this.battlePhase = null;
    this.battleResult = null;
  }

  init(game) {
    this.game = game;
    this.fxManager = new BattleFxManager();
    this.fxManager.init(this, game);
    this.rosterManager = new BattleRosterManager();
    this.rosterManager.init(this, game);
    this.projectilePool = new ObjectPool(
      CONST.PERF.PROJECTILE_POOL,
      () => ({ x: 0, y: 0, vx: 0, vy: 0, side: 'player', damage: 0, ttl: 0, radius: 2, attackDirX: 0, attackDirY: 0 }),
      (p) => { p.ttl = 0; p.attackDirX = 0; p.attackDirY = 0; },
    );
    this.floatingTextPool = new ObjectPool(
      CONST.PERF.FLOATTEXT_POOL,
      () => ({ x: 0, y: 0, text: '', color: '#fff', ttl: 0, vy: -18 }),
      (t) => { t.ttl = 0; t.text = ''; },
    );
  }

  // --- Pure utility methods (Sub-Step 2A) ---

  findNearestEnemy(unit, enemies) {
    let best = null;
    let bestDist = Number.POSITIVE_INFINITY;
    for (const enemy of enemies || []) {
      if (!enemy || enemy.dead || enemy.hp <= 0) continue;
      const d = Math.hypot((enemy.x || 0) - (unit.x || 0), (enemy.y || 0) - (unit.y || 0));
      if (d < bestDist) {
        bestDist = d;
        best = enemy;
      }
    }
    return best;
  }

  ensureBattleUnitFx(unit) { return this.fxManager.ensureBattleUnitFx(unit); }
  getUnitAnimationKey(unit) { return this.fxManager.getUnitAnimationKey(unit); }

  ensureRosterUnitState(unit) { return this.rosterManager.ensureRosterUnitState(unit); }
  applyDifficultyToEnemyUnit(unit) { return this.rosterManager.applyDifficultyToEnemyUnit(unit); }
  getBattleFxConfig() { return this.fxManager.getBattleFxConfig(); }
  getBattleCameraConfig() { return this.fxManager.getBattleCameraConfig(); }
  getWoundedUnits() { return this.rosterManager.getWoundedUnits(); }

  // --- Effects, pools, morale, render helpers (Sub-Step 2B) ---

  getBattleAnimPlayer(unit) { return this.fxManager.getBattleAnimPlayer(unit); }
  drawBattleUnitFallback(ctx, unit, x, y, size) { return this.fxManager.drawBattleUnitFallback(ctx, unit, x, y, size); }
  drawUnitSpriteOrFallback(ctx, unit, x, y, size, now) { return this.fxManager.drawUnitSpriteOrFallback(ctx, unit, x, y, size, now); }

  spawnProjectile(shooter, target, list) { return this.fxManager.spawnProjectile(shooter, target, list); }
  spawnFloatingText(x, y, text, color = '#ffffff') { return this.fxManager.spawnFloatingText(x, y, text, color); }
  updateFloatingTexts(dt) { return this.fxManager.updateFloatingTexts(dt); }

  updateUnitMoraleState(unit, moraleCfg) {
    return updateUnitMoraleState.call(this, unit, moraleCfg);
  }

  tickBattleMorale(units, battle, dt, moraleCfg) {
    return tickBattleMorale.call(this, units, battle, dt, moraleCfg);
  }

  // --- Combat, commands, deploy (Sub-Step 2C) ---

  getEnemyUnits(enemyId) { return this.rosterManager.getEnemyUnits(enemyId); }

  applyUnitDamage(attacker, target, baseDamage, context = {}) {
    return applyUnitDamage.call(this, attacker, target, baseDamage, context);
  }

  createBattleUnitsFromRoster(roster, side) { return this.rosterManager.createBattleUnitsFromRoster(roster, side); }

  placeBattleUnits(units, side) { return this.rosterManager.placeBattleUnits(units, side); }

  applyBattleCommand(cmd) {
    return applyBattleCommand.call(this, cmd);
  }

  toggleBattleHoldFire(forceValue = null) {
    return toggleBattleHoldFire.call(this, forceValue);
  }

  setupBattleDeployUI() { return this.rosterManager.setupBattleDeployUI(); }
  startBattleDeployment() { return this.rosterManager.startBattleDeployment(); }
  confirmBattleDeployment() { return this.rosterManager.confirmBattleDeployment(); }
  cancelBattleDeployment() { return this.rosterManager.cancelBattleDeployment(); }
  setupBattleCommandsUI() { return this.rosterManager.setupBattleCommandsUI(); }

  // --- Core loop, render, resolution (Sub-Step 2D) ---

  updateBattleSimulation(dt) {
    return updateBattleSimulation.call(this, dt);
  }

  renderBattle() { return this.fxManager.renderBattle(); }

  resolveBattle(result) {
    return resolveBattle.call(this, result);
  }

  generateBattleLoot(result, battle) {
    return generateBattleLoot.call(this, result, battle);
  }

  applyRosterOutcomeFromBattle(battle) {
    return applyRosterOutcomeFromBattle.call(this, battle);
  }

  applyBattleExit(enemy, enemyId, pushbackDistance) {
    return applyBattleExit.call(this, enemy, enemyId, pushbackDistance);
  }

  // Phase 8A: Roster to battle transition

  confirmRosterSelection() { return this.rosterManager.confirmRosterSelection(); }

  exitBattleResultToMap(takeLoot = true) {
    return exitBattleResultToMap.call(this, takeLoot);
  }
}
