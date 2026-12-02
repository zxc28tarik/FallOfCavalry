import * as CONST from '../constants.js';
import { initBattleAmmoFromParty } from '../systems/battle-ranged.js';
import { getBattleTerrainContext } from '../systems/terrain-effects.js';
import { initBattleFx } from '../rendering/battle-fx.js';
import { createCamera } from '../rendering/camera.js';
import BattleCommandsUI from '../ui/battle-commands.js';
import BattleDeployMode from '../game-modes/battle-deploy-mode.js';
import BattleDeployUI from '../ui/battle-deploy-ui.js';
import * as utils from '../utils.js';
import { ensureModeManager } from '../core/ModeManager.js';

export function setupBattleDeployUI() {
    if (this.battle.battleDeployUI) return;
    this.battle.battleDeployUI = new BattleDeployUI({
      onStart: () => this.confirmBattleDeployment(),
      onCancel: () => this.cancelBattleDeployment(),
    });
    this.battle.battleDeployUI.bind({
      root: this.game?.dom?.battleDeployOverlay || utils.getEl('battleDeployOverlay'),
      btnStart: this.game?.dom?.btnDeployStart || utils.getEl('btnDeployStart'),
      btnCancel: this.game?.dom?.btnDeployCancel || utils.getEl('btnDeployCancel'),
      hintText: this.game?.dom?.deployHint || utils.getEl('deployHint'),
    });
}

export function startBattleDeployment() {
    const battle = this.battle.state?.battle;
    if (!battle) return false;
    this.game?.maybeShowTutorialHint?.({ nearSettlement: false, nearPoi: false, inCamp: false, inBattleDeploy: true, inBattleFight: false, inEncounter: false });
    this.battle.battleDeployMode = new BattleDeployMode({
      state: this.battle.state,
      party: this.game?.playerParty,
      battle,
      camera: this.battle.state?.camera,
    });
    this.battle.battleDeployUI?.setFormation?.(this.battle.battleDeployMode.formation);
    this.battle.battleDeployUI?.show?.();
    return true;
}

export function confirmBattleDeployment() {
    const battle = this.battle.state?.battle;
    if (!battle || !this.battle.battleDeployMode?.active) return false;
    this.game?.maybeShowTutorialHint?.({ nearSettlement: false, nearPoi: false, inCamp: false, inBattleDeploy: false, inBattleFight: true, inEncounter: false });
    this.battle.battleDeployMode.applyDeployment(battle.playerUnits || []);
    battle.phase = 'active';
    this.battle.battlePhase = 'active';
    this.battle.state?.emit?.('battle:phase:changed', { phase: 'active' });
    this.battle.battleDeployUI?.hide?.();
    return true;
}

export function cancelBattleDeployment() {
    this.battle.battleDeployMode?.cancel?.();
    this.battle.battleDeployUI?.hide?.();
    this.battle.battleDeployMode = null;
    if (this.battle.state) {
      this.battle.state.battle = null;
      ensureModeManager(this.battle.state)?.switchTo('map');
    }
    return true;
}

export function setupBattleCommandsUI() {
    if (this.battle.battleCommandsUI) return;
    this.battle.battleCommandsUI = new BattleCommandsUI({
      onCommand: (cmd) => this.battle.applyBattleCommand(cmd),
      getBattle: () => this.battle.state?.battle,
      onToggle: (toggle, active) => {
        if (toggle === 'hold-fire') this.battle.toggleBattleHoldFire(active);
      },
    });
    this.battle.battleCommandsUI.bind({ root: this.game?.dom?.battleCommandBar || utils.getEl('battleCommandBar') });
}

export function confirmRosterSelection() {
    const g = this.game;
    const battleState = this.battle.state?.battle;
    if (!this.battle.state || this.battle.state.mode !== 'battle' || battleState?.phase !== 'deploy') return false;
    const selected = g.encounterManager.playerRoster.filter((unit) => unit.selected && g.worldManager.getEffectiveCount(unit) > 0);
    if (selected.length < 1) {
      battleState.warning = 'Select at least 1 unit to deploy.';
      g.worldManager.updateTransientUIState();
      return false;
    }

    const enemyId = battleState?.enemyId ?? this.battle.state.encounter?.enemyId ?? 'enemy-unknown';
    const battleContext = (battleState?.battleContext && typeof battleState.battleContext === 'object')
      ? { ...battleState.battleContext }
      : {};
    const enemyParty = (g.worldManager.enemyParties || []).find((party) => party?.id === enemyId) || null;
    const enemyFactionId = enemyParty?.factionId || CONST.FACTION.ID.BANDITS;
    const playerUnits = g.battleManager.createBattleUnitsFromRoster(selected, 'player');
    const enemyUnits = g.battleManager.createBattleUnitsFromRoster(g.encounterManager.enemyRoster, 'enemy');
    g.battleManager.placeBattleUnits(enemyUnits, 'enemy');

    const battleAmmo = initBattleAmmoFromParty({ party: g.playerParty, cfg: g.tuningManager.getEffectiveTuning().BATTLE_RANGED });

    g.worldManager.cancelPlayerDestination();
    this.battle.state.encounter = null;
    battleState.warning = '';
    initBattleFx(this.battle.getBattleFxConfig());
    this.battle.state.battle = {
      enemyId,
      enemyFactionId,
      startedAt: Date.now(),
      result: null,
      resolvedAt: null,
      playerUnits,
      enemyUnits,
      hudInitialPlayerCount: playerUnits.length,
      projectiles: [],
      playerAmmoStart: battleAmmo.startAmmo,
      playerAmmo: battleAmmo.ammo,
      targetRetargetTimer: 0,
      settlement: g.economyManager.getActiveSettlementForCity(),
      context: { nearCityId: g.worldManager.findNearestCityId(g.playerParty?.x, g.playerParty?.y), ...battleContext },
      battleContext,
      ...battleContext,
      phase: 'deploy',
      camera: createCamera(),
    };

    this.battle.currentBattleTerrain = getBattleTerrainContext(this.battle.state, this.battle.state.battle);
    ensureModeManager(this.battle.state)?.switchTo('battle', { enemyId, phase: 'deploy', returnTarget: 'map', battleContext, ...battleContext });
    g.battleManager.battleCommandsUI?.show?.();
    g.battleManager.startBattleDeployment();
    g.worldManager.updateTransientUIState();
    return true;
}
