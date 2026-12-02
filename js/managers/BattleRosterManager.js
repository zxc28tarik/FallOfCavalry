import { applyRosterOutcomeFromBattle } from './battle-roster-outcome.js';

import { ensureRosterUnitState, applyDifficultyToEnemyUnit, getEnemyUnits, createBattleUnitsFromRoster, placeBattleUnits } from './battle-roster-units.js';
import { setupBattleDeployUI, startBattleDeployment, confirmBattleDeployment, cancelBattleDeployment, setupBattleCommandsUI, confirmRosterSelection } from './battle-deployment-flow.js';

export class BattleRosterManager {
  constructor() { this.battle = null; this.game = null; }
  init(battle, game) { this.battle = battle; this.game = game; }

  ensureRosterUnitState(unit) {
    return ensureRosterUnitState.call(this, unit);
  }

  applyDifficultyToEnemyUnit(unit) {
    return applyDifficultyToEnemyUnit.call(this, unit);
  }

  getWoundedUnits() {
    return (this.game?.playerParty?.roster || []).filter((u) => u?.status === 'wounded');
  }

  getEnemyUnits(enemyId) {
    return getEnemyUnits.call(this, enemyId);
  }

  createBattleUnitsFromRoster(roster, side) {
    return createBattleUnitsFromRoster.call(this, roster, side);
  }

  placeBattleUnits(units, side) {
    return placeBattleUnits.call(this, units, side);
  }

  setupBattleDeployUI() {
    return setupBattleDeployUI.call(this);
  }

  startBattleDeployment() {
    return startBattleDeployment.call(this);
  }

  confirmBattleDeployment() {
    return confirmBattleDeployment.call(this);
  }

  cancelBattleDeployment() {
    return cancelBattleDeployment.call(this);
  }

  setupBattleCommandsUI() {
    return setupBattleCommandsUI.call(this);
  }

  confirmRosterSelection() {
    return confirmRosterSelection.call(this);
  }

  applyRosterOutcomeFromBattle(battle) {
    return applyRosterOutcomeFromBattle.call(this, battle);
  }
}
