import * as CONST from '../constants.js';
import { toggleCurrentEventsModal } from '../ui/modals.js';
import { ensureModeManager } from '../core/ModeManager.js';

// --- TEMPORARY: Phaser battle test (remove when integrated) ---
// Lazy-imported to avoid Phaser's browser-only globals breaking Node test env
let _battleBootModule = null;
async function getBattleBoot() {
  if (!_battleBootModule) _battleBootModule = await import('../battle/BattleBoot.js');
  return _battleBootModule;
}

export function setupKeyboardShortcuts() {
    const g = this.game;
    if (this.keyboardHandler) return;
    if (typeof document === 'undefined' || typeof document.addEventListener !== 'function') return;

    this.keyboardHandler = (e) => {
      if (!e || typeof e.key !== 'string') return;
      if (g.saveManager?.isSaveTransferOpen?.()) {
        if (e.key === 'Escape') {
          e.preventDefault?.();
          g.saveManager.closeSaveTransfer();
        }
        return;
      }
      if (g.uiManager.settingsUI?.visible) {
        if (e.key === 'Escape') {
          e.preventDefault?.();
          g.gameFlowManager.closeSettings();
        }
        return;
      }

      if (g.state?.devMode && e.shiftKey && (e.key === 'T' || e.key === 't')) {
        e.preventDefault?.();
        if (g.dom?.tuningModal && !g.dom.tuningModal.classList.contains('hidden')) g.tuningManager.hideTuningModal();
        else { g.tuningManager.showTuningModal(); }
        return;
      }

      // --- TEMPORARY: F9 = launch/destroy Phaser battle test (dev-mode only, remove when integrated) ---
      if (g.state?.devMode && e.key === 'F9') {
        e.preventDefault?.();
        getBattleBoot().then(({ launchBattle, destroyBattle }) => {
          if (document.getElementById('phaser-battle-container')) destroyBattle();
          else launchBattle();
        });
        return;
      }

      if (g.dom?.tuningModal && !g.dom.tuningModal.classList.contains('hidden')) {
        if (e.key === 'Escape') {
          e.preventDefault?.();
          g.tuningManager.hideTuningModal();
        }
        return;
      }

      if (g.uiManager.codexUI?.visible) {
        if (e.key === 'Escape') { e.preventDefault?.(); g.uiManager.codexUI.hide(); }
        return;
      }

      if (g.uiManager.helpOverlayVisible) {
        if (e.key === 'Escape') { e.preventDefault?.(); g.uiManager.toggleHelpOverlay(false); }
        return;
      }

      if (g.uiManager.isWorldMapVisible?.()) {
        if (e.key === 'Escape') { e.preventDefault?.(); g.uiManager.toggleWorldMapOverlay(false); }
        return;
      }

      // F1 is an explicit help command, not text input. Other shortcuts
      // must not consume characters being typed in fields.
      if (e.key !== 'F1' && e.target?.closest?.('input, textarea, select, [contenteditable="true"]')) return;

      if (e.key === '?' || e.key === '/' || e.key === 'F1') {
        e.preventDefault?.();
        g.uiManager.toggleHelpOverlay();
        return;
      }

      if ((e.key === 'j' || e.key === 'J') && g.mode !== 'menu') {
        e.preventDefault?.();
        g.input?.reset?.();
        g.uiManager.codexUI?.toggle?.();
        return;
      }

      if ((e.key === 'm' || e.key === 'M') && g.state?.mode === 'map') {
        e.preventDefault?.();
        g.uiManager.toggleWorldMapOverlay?.();
        return;
      }

      if ((e.key === 's' || e.key === 'S') && g.mode !== 'menu' && !g.state?.saveLoadOpen && g.state?.mode !== 'city' && g.state?.mode !== 'battle') {
        e.preventDefault?.();
        g.gameFlowManager.openSettings();
        return;
      }

      if (g.state?.devMode && !e.shiftKey && (e.key === 'r' || e.key === 'R')) {
        e.preventDefault?.();
        g.renderManager.reloadSpriteAssets();
        return;
      }

      const mainMenu = g.dom?.mainMenuOverlay;
      if (e.key === 'Enter' && g.mode === 'menu' && mainMenu && !mainMenu.classList.contains('hidden')) {
        if (e.target?.closest?.('button, input, select, textarea, a, [contenteditable="true"]')) return;
        e.preventDefault?.();
        g.gameFlowManager.enterStart();
        return;
      }

      if ((e.key === 'k' || e.key === 'K') && g.state?.mode === 'map') {
        e.preventDefault?.();
        g.uiManager.toggleCampMode();
        return;
      }

      if (g.state?.accounting) {
        if (e.key === 'Enter' || e.key === ' ' || e.key === 'Spacebar' || e.key === 'Escape') {
          e.preventDefault?.();
          g.uiManager.closeAccountingModal();
          return;
        }
        return;
      }

      if (e.key === 'Escape') {
        if (g.state?.mode === 'battle' && g.state?.battle?.phase === 'deploy' && g.state?.battle?.deployStep === 'selection') {
          e.preventDefault?.();
          if (g.state.battle) g.state.battle.warning = '';
          ensureModeManager(g.state)?.switchTo('encounter', { enemyId: g.state?.battle?.enemyId, returnTarget: 'map' });
          g.worldManager.updateTransientUIState();
          return;
        }

        if (g.state?.mode === 'battle' && g.state?.battle?.phase === 'result') {
          e.preventDefault?.();
          g.battleManager.exitBattleResultToMap(false);
          return;
        }

        if (g.state?.mode === 'battle') {
          e.preventDefault?.();
          g.gameFlowManager.togglePaused();
          return;
        }

        if (g.state?.saveLoadOpen) {
          e.preventDefault?.();
          g.saveManager.closeSaveLoadPanel();
          return;
        }

        if (g.state?.mode === 'city') {
          e.preventDefault?.();
          g.economyManager.exitCityServices();
          return;
        }

        if (g.state?.mode === 'map' && this.ensureMapBuildModeState()?.active) {
          e.preventDefault?.();
          this.toggleMapBuildMode(false);
          return;
        }

        e.preventDefault?.();
        if (g.mode === 'playing') {
          g.gameFlowManager.setPaused(true);
          return;
        }
        if (g.mode === 'paused') {
          g.gameFlowManager.setPaused(false);
          return;
        }
        if (g.mode === 'menu') {
          g.gameFlowManager.closeSettings();
        }
        return;
      }

      if (g.state?.saveLoadOpen) {
        if (e.key === 'ArrowUp') {
          e.preventDefault?.();
          g.saveManager.saveLoadCursor = Math.max(0, g.saveManager.saveLoadCursor - 1);
          g.state.uiPanel = g.saveManager.buildSaveLoadPanelData();
          g.worldManager.updateTransientUIState();
          return;
        }
        if (e.key === 'ArrowDown') {
          e.preventDefault?.();
          g.saveManager.saveLoadCursor = Math.min(g.saveManager.saveLoadRows.length - 1, g.saveManager.saveLoadCursor + 1);
          g.state.uiPanel = g.saveManager.buildSaveLoadPanelData();
          g.worldManager.updateTransientUIState();
          return;
        }

        const slot = g.saveManager.getSelectedSaveSlot();
        if (e.key === 's' || e.key === 'S') {
          e.preventDefault?.();
          g.saveManager.saveToSlot(slot);
          g.state.uiPanel = g.saveManager.buildSaveLoadPanelData();
          g.worldManager.updateTransientUIState();
          return;
        }
        if (e.key === 'l' || e.key === 'L') {
          e.preventDefault?.();
          if (g.saveManager.loadFromSlot(slot)) g.saveManager.closeSaveLoadPanel();
          return;
        }
        if (e.key === 'e' || e.key === 'E') {
          e.preventDefault?.();
          if (g.saveManager.openSaveTransfer(slot)) g.saveManager.exportSelectedSaveToTextarea(slot);
          return;
        }
        if (e.key === 'i' || e.key === 'I') {
          e.preventDefault?.();
          g.saveManager.openSaveTransfer(slot);
          return;
        }

        return;
      }

      if (g.state?.mode === 'encounter') {
        const optionIndex = Number.parseInt(e.key, 10) - 1;
        if (Number.isInteger(optionIndex) && optionIndex >= 0) {
          const option = g.encounterManager.getEncounterOptions?.()[optionIndex];
          if (option?.id) {
            e.preventDefault?.();
            g.encounterManager.resolveEncounter(option.id);
            return;
          }
        }
        if (e.key === 'c' || e.key === 'C') {
          e.preventDefault?.();
          g.encounterManager.resolveEncounter('continue');
          return;
        }
        if (e.key === 'f' || e.key === 'F') {
          e.preventDefault?.();
          g.encounterManager.resolveEncounter('fight');
          return;
        }
      }

      if (g.state?.mode === 'battle' && g.state?.battle?.phase === 'deploy' && g.state?.battle?.deployStep === 'selection') {
        if (e.key === 'ArrowUp') {
          e.preventDefault?.();
          g.encounterManager.moveRosterCursor(-1);
          return;
        }
        if (e.key === 'ArrowDown') {
          e.preventDefault?.();
          g.encounterManager.moveRosterCursor(1);
          return;
        }
        if (e.key === ' ' || e.key === 'Spacebar') {
          e.preventDefault?.();
          g.encounterManager.toggleRosterSelectionAtCursor();
          return;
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
          return;
        }
        if (e.key === 'c' || e.key === 'C') {
          e.preventDefault?.();
          g.encounterManager.playerRoster.forEach((unit) => { unit.selected = false; });
          g.worldManager.updateTransientUIState();
          return;
        }
        if (e.key === 'Enter') {
          e.preventDefault?.();
          g.battleManager.confirmRosterSelection();
          return;
        }
      }

      if (g.state?.mode === 'battle') {
        if (g.state?.battle?.phase === 'result') {
          if (e.key === 'Enter' || e.key === 't' || e.key === 'T') {
            e.preventDefault?.();
            g.battleManager.exitBattleResultToMap(true);
            return;
          }
          if (e.key === 'Escape' || e.key === 'l' || e.key === 'L') {
            e.preventDefault?.();
            g.battleManager.exitBattleResultToMap(false);
            return;
          }
          return;
        }

        if (g.state?.battle?.phase === 'deploy' && g.battleManager.battleDeployMode?.active) {
          if (e.key === '1') { e.preventDefault?.(); g.battleManager.battleDeployMode.setFormation(CONST.FORMATION.LINE); g.battleManager.battleDeployUI?.setFormation?.(CONST.FORMATION.LINE); return; }
          if (e.key === '2') { e.preventDefault?.(); g.battleManager.battleDeployMode.setFormation(CONST.FORMATION.COLUMN); g.battleManager.battleDeployUI?.setFormation?.(CONST.FORMATION.COLUMN); return; }
          if (e.key === '3') { e.preventDefault?.(); g.battleManager.battleDeployMode.setFormation(CONST.FORMATION.WEDGE); g.battleManager.battleDeployUI?.setFormation?.(CONST.FORMATION.WEDGE); return; }
          if (e.key === '4') { e.preventDefault?.(); g.battleManager.battleDeployMode.setFormation(CONST.FORMATION.SCATTER); g.battleManager.battleDeployUI?.setFormation?.(CONST.FORMATION.SCATTER); return; }
          if (e.key === 'q' || e.key === 'Q') { e.preventDefault?.(); g.battleManager.battleDeployMode.rotate(-1); return; }
          if (e.key === 'e' || e.key === 'E') { e.preventDefault?.(); g.battleManager.battleDeployMode.rotate(1); return; }
          if (e.key === 'Enter') { e.preventDefault?.(); g.battleManager.confirmBattleDeployment(); return; }
          if (e.key === 'Escape') { e.preventDefault?.(); g.battleManager.cancelBattleDeployment(); return; }
          return;
        }

        if (e.key === 'h' || e.key === 'H') { e.preventDefault?.(); g.battleManager.applyBattleCommand(CONST.BATTLE_COMMANDS.HOLD); return; }
        if (e.key === 'f' || e.key === 'F') { e.preventDefault?.(); g.battleManager.applyBattleCommand(CONST.BATTLE_COMMANDS.FOCUS); return; }
        if (e.key === 'r' || e.key === 'R') { e.preventDefault?.(); g.battleManager.applyBattleCommand(CONST.BATTLE_COMMANDS.RETREAT); return; }
        if (e.key === 'k' || e.key === 'K') { e.preventDefault?.(); g.battleManager.applyBattleCommand(CONST.BATTLE_COMMANDS.SKIRMISH); return; }
        if (e.key === 'x' || e.key === 'X') { e.preventDefault?.(); g.battleManager.toggleBattleHoldFire(); return; }
        if (e.key === 'v' || e.key === 'V') {
          e.preventDefault?.();
          g.battleManager.resolveBattle('victory');
          return;
        }
        if (e.key === 'd' || e.key === 'D') {
          e.preventDefault?.();
          g.battleManager.resolveBattle('defeat');
          return;
        }
      }

      if (g.state?.mode === 'city') {
        const cityUI = g.cityUI || g.cityManager?.cityUI;
        if (e.key === '1') { e.preventDefault?.(); cityUI?.openService?.('trade'); return; }
        if (e.key === '2') { e.preventDefault?.(); cityUI?.openService?.('recruit'); return; }
        if (e.key === '3') { e.preventDefault?.(); cityUI?.openService?.('contracts'); return; }
        if (e.key === '4') { e.preventDefault?.(); cityUI?.openService?.('diplomacy'); return; }
        if (e.key === '5') { e.preventDefault?.(); cityUI?.openService?.('healing'); return; }
        if (e.key === '6') { e.preventDefault?.(); cityUI?.openService?.('tax'); return; }
        if (e.key === '0') {
          e.preventDefault?.();
          if (cityUI) {
            cityUI.currentView = { type: 'overview', serviceId: null, parcelId: null };
            cityUI.render?.();
          }
          return;
        }
      }

      if (g.state?.mode === 'map' && (
        e.key === 'ArrowUp'
        || e.key === 'ArrowDown'
        || e.key === 'ArrowLeft'
        || e.key === 'ArrowRight'
      )) {
        e.preventDefault?.();
      }

      if (g.state?.mode === 'map' && (e.key === 'b' || e.key === 'B')) {
        e.preventDefault?.();
        this.toggleMapBuildMode();
        return;
      }

      if (g.state?.mode === 'map' && this.ensureMapBuildModeState()?.active) {
        if (e.key === 'Tab') {
          e.preventDefault?.();
          this.cycleMapBuildDef(e.shiftKey ? -1 : 1);
          return;
        }
        if (e.key === '1') { e.preventDefault?.(); this.setMapBuildDef('wall'); return; }
        if (e.key === '2') { e.preventDefault?.(); this.setMapBuildDef('gatehouse'); return; }
        if (e.key === '3') { e.preventDefault?.(); this.setMapBuildDef('keep'); return; }
        if (e.key === '4') { e.preventDefault?.(); this.setMapBuildDef('granary'); return; }
      }

      if ((e.key === 'x' || e.key === 'Backspace') && g.mode !== 'menu' && g.state?.mode === 'map') {
        e.preventDefault?.();
        g.worldManager.cancelPlayerDestination();
        return;
      }

      if ((e.key === 'f' || e.key === 'F') && g.state?.mode === 'map') {
        e.preventDefault?.();
        g.followParty = !g.followParty;
        if (g.followParty) {
          g.worldManager.centerCameraOnParty();
        }
        return;
      }

      if ((e.key === 'c' || e.key === 'C') && g.state?.mode === 'map') {
        e.preventDefault?.();
        g.economyManager.enterCityServices();
        return;
      }

      if ((e.key === 'e' || e.key === 'E') && g.state?.mode === 'map' && e.shiftKey) {
        e.preventDefault?.();
        const events = g.gameFlowManager.refreshCurrentEventsSummary(g.state?.day ?? 1);
        toggleCurrentEventsModal({ events, currentDay: g.state?.day ?? 1 });
        return;
      }

      if ((e.key === 'e' || e.key === 'E') && g.state?.mode === 'map') {
        e.preventDefault?.();
        const pois = g.state?.map?.pois;
        if (!Array.isArray(pois) || pois.length === 0) {
          if (g.state) g.state.interactHint = '';
          return;
        }
        g.poiManager.openPoiModal();
        return;
      }

      if (g.mode !== 'playing') return;

      if (e.key === ' ' && g.state?.mode !== 'start') {
        e.preventDefault?.();
        g.state.togglePause();
      }

      if (g.state?.devMode && e.key === 'F3') {
        e.preventDefault?.();
        g.devManager.toggleDebug();
      }

      if (e.key === 'F5') {
        e.preventDefault?.();
        if (g.state?.mode === 'map') {
          g.saveManager.openSaveLoadPanel();
          return;
        }
        g.saveManager.quickSave();
      }

      if (e.key === 'F9') {
        e.preventDefault?.();
        g.saveManager.quickLoad();
      }
    };

    document.addEventListener('keydown', this.keyboardHandler);
}
