import * as CONST from '../constants.js';
import { applyCommandEffects } from '../systems/combat-rules.js';

export function applyBattleCommand(cmd) {
    const battle = this.state?.battle;
    if (!battle || this.state?.mode !== 'battle') return false;
    if (battle.phase === 'deploy' && this.battleDeployMode?.active) return false;
    if (battle.phase !== 'active') return false;
    const playerUnits = battle.playerUnits || [];
    const selectedId = this.state?.battle?.selection?.unitId || null;
    const targets = selectedId ? playerUnits.filter((u) => u.unitId === selectedId) : playerUnits;
    targets.forEach((unit) => {
      applyCommandEffects(unit, cmd);
      if (cmd === CONST.BATTLE_COMMANDS.FOCUS || cmd === CONST.BATTLE_COMMANDS.SKIRMISH) {
        const enemy = this.findNearestEnemy(unit, battle.enemyUnits || []);
        unit.focusTargetId = enemy?.unitId || null;
      } else if (cmd !== CONST.BATTLE_COMMANDS.HOLD) {
        unit.focusTargetId = null;
      }
    });
    this.battleCommandsUI?.setActiveCommand?.(cmd);
    return true;
}

export function toggleBattleHoldFire(forceValue = null) {
    const battle = this.state?.battle;
    if (!battle || this.state?.mode !== 'battle') return false;
    const playerUnits = battle.playerUnits || [];
    const selectedId = this.state?.battle?.selection?.unitId || null;
    const selectedUnit = selectedId ? playerUnits.find((u) => u.unitId === selectedId) : null;
    if (selectedUnit) {
      if (!selectedUnit.isRanged) return false;
      const next = forceValue == null ? !selectedUnit.holdFire : Boolean(forceValue);
      selectedUnit.holdFire = next;
      this.battleCommandsUI?.setToggleState?.('hold-fire', next);
      return true;
    }
    const rangedUnits = playerUnits.filter((u) => u?.isRanged);
    if (rangedUnits.length === 0) return false;
    const next = forceValue == null ? !rangedUnits.every((u) => Boolean(u.holdFire)) : Boolean(forceValue);
    rangedUnits.forEach((u) => { u.holdFire = next; });
    this.battleCommandsUI?.setToggleState?.('hold-fire', next);
    return true;
}
