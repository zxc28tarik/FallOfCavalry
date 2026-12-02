import * as CONST from '../constants.js';

export function handleModeShortcuts(g, e) {
      if (g.state?.mode === 'encounter') {
        const optionIndex = Number.parseInt(e.key, 10) - 1;
        if (Number.isInteger(optionIndex) && optionIndex >= 0) {
          const option = g.encounterManager.getEncounterOptions?.()[optionIndex];
          if (option?.id) {
            e.preventDefault?.();
            g.encounterManager.resolveEncounter(option.id);
            return true;
          }
        }
        if (e.key === 'c' || e.key === 'C') {
          e.preventDefault?.();
          g.encounterManager.resolveEncounter('continue');
          return true;
        }
        if (e.key === 'f' || e.key === 'F') {
          e.preventDefault?.();
          g.encounterManager.resolveEncounter('fight');
          return true;
        }
      }

      if (g.state?.mode === 'battle' && g.state?.battle?.phase === 'deploy' && g.state?.battle?.deployStep === 'selection') {
        if (e.key === 'ArrowUp') {
          e.preventDefault?.();
          g.encounterManager.moveRosterCursor(-1);
          return true;
        }
        if (e.key === 'ArrowDown') {
          e.preventDefault?.();
          g.encounterManager.moveRosterCursor(1);
          return true;
        }
        if (e.key === ' ' || e.key === 'Spacebar') {
          e.preventDefault?.();
          g.encounterManager.toggleRosterSelectionAtCursor();
          return true;
        }
        if (e.key === 'a' || e.key === 'A') {
          e.preventDefault?.();
          let selected = 0;
          g.encounterManager.playerRoster.forEach((unit) => {
            if (selected < g.encounterManager.maxUnitsToDeploy && g.worldManager.getEffectiveCount(unit) > 0) {
              unit.selected = true;
              selected += 1;
            } else {
              unit.selected = false;
            }
          });
          g.worldManager.updateTransientUIState();
          return true;
        }
        if (e.key === 'c' || e.key === 'C') {
          e.preventDefault?.();
          g.encounterManager.playerRoster.forEach((unit) => { unit.selected = false; });
          g.worldManager.updateTransientUIState();
          return true;
        }
        if (e.key === 'Enter') {
          e.preventDefault?.();
          g.battleManager.confirmRosterSelection();
          return true;
        }
      }

      if (g.state?.mode === 'battle') {
        if (g.state?.battle?.phase === 'result') {
          if (e.key === 'Enter' || e.key === 't' || e.key === 'T') {
            e.preventDefault?.();
            g.battleManager.exitBattleResultToMap(true);
            return true;
          }
          if (e.key === 'Escape' || e.key === 'l' || e.key === 'L') {
            e.preventDefault?.();
            g.battleManager.exitBattleResultToMap(false);
            return true;
          }
          return true;
        }

        if (g.state?.battle?.phase === 'deploy' && g.battleManager.battleDeployMode?.active) {
          if (e.key === '1') { e.preventDefault?.(); g.battleManager.battleDeployMode.setFormation(CONST.FORMATION.LINE); g.battleManager.battleDeployUI?.setFormation?.(CONST.FORMATION.LINE); return true; }
          if (e.key === '2') { e.preventDefault?.(); g.battleManager.battleDeployMode.setFormation(CONST.FORMATION.COLUMN); g.battleManager.battleDeployUI?.setFormation?.(CONST.FORMATION.COLUMN); return true; }
          if (e.key === '3') { e.preventDefault?.(); g.battleManager.battleDeployMode.setFormation(CONST.FORMATION.WEDGE); g.battleManager.battleDeployUI?.setFormation?.(CONST.FORMATION.WEDGE); return true; }
          if (e.key === '4') { e.preventDefault?.(); g.battleManager.battleDeployMode.setFormation(CONST.FORMATION.SCATTER); g.battleManager.battleDeployUI?.setFormation?.(CONST.FORMATION.SCATTER); return true; }
          if (e.key === 'q' || e.key === 'Q') { e.preventDefault?.(); g.battleManager.battleDeployMode.rotate(-1); return true; }
          if (e.key === 'e' || e.key === 'E') { e.preventDefault?.(); g.battleManager.battleDeployMode.rotate(1); return true; }
          if (e.key === 'Enter') { e.preventDefault?.(); g.battleManager.confirmBattleDeployment(); return true; }
          if (e.key === 'Escape') { e.preventDefault?.(); g.battleManager.cancelBattleDeployment(); return true; }
          return true;
        }

        if (e.key === 'h' || e.key === 'H') { e.preventDefault?.(); g.battleManager.applyBattleCommand(CONST.BATTLE_COMMANDS.HOLD); return true; }
        if (e.key === 'f' || e.key === 'F') { e.preventDefault?.(); g.battleManager.applyBattleCommand(CONST.BATTLE_COMMANDS.FOCUS); return true; }
        if (e.key === 'r' || e.key === 'R') { e.preventDefault?.(); g.battleManager.applyBattleCommand(CONST.BATTLE_COMMANDS.RETREAT); return true; }
        if (e.key === 'k' || e.key === 'K') { e.preventDefault?.(); g.battleManager.applyBattleCommand(CONST.BATTLE_COMMANDS.SKIRMISH); return true; }
        if (e.key === 'x' || e.key === 'X') { e.preventDefault?.(); g.battleManager.toggleBattleHoldFire(); return true; }
        if (e.key === 'v' || e.key === 'V') {
          e.preventDefault?.();
          g.battleManager.resolveBattle('victory');
          return true;
        }
        if (e.key === 'd' || e.key === 'D') {
          e.preventDefault?.();
          g.battleManager.resolveBattle('defeat');
          return true;
        }
      }

      if (g.state?.mode === 'city') {
        const cityUI = g.cityUI || g.cityManager?.cityUI;
        if (e.key === '1') { e.preventDefault?.(); cityUI?.openService?.('trade'); return true; }
        if (e.key === '2') { e.preventDefault?.(); cityUI?.openService?.('recruit'); return true; }
        if (e.key === '3') { e.preventDefault?.(); cityUI?.openService?.('contracts'); return true; }
        if (e.key === '4') { e.preventDefault?.(); cityUI?.openService?.('diplomacy'); return true; }
        if (e.key === '5') { e.preventDefault?.(); cityUI?.openService?.('healing'); return true; }
        if (e.key === '6') { e.preventDefault?.(); cityUI?.openService?.('tax'); return true; }
        if (e.key === '0') {
          e.preventDefault?.();
          if (cityUI) {
            cityUI.currentView = { type: 'overview', serviceId: null, parcelId: null };
            cityUI.render?.();
          }
          return true;
        }
      }

  return false;
}
