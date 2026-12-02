import * as CONST from '../constants.js';
import { createBattleRng, computeEnemyPower, generateBattleLoot as generateRewardLoot, computeRenownDelta } from '../systems/battle-rewards.js';
import { applyBattleOutcomes } from '../systems/casualties.js';
import { removeWorldParty } from '../systems/world-ai.js';
import { emitContractEvent } from '../systems/contracts.js';
import { applyTradeCaravanAttackPenalty } from '../systems/diplomacy.js';
import { applyBattleOutcomeToRelations } from '../systems/factions.js';
import { onBattleResolved, captureCity } from '../systems/faction-wars.js';
import { ensureModeManager } from '../core/ModeManager.js';

export function resolveBattle(result) {
    if (!this.state || this.state.mode !== 'battle') return false;
    const battle = this.state.battle;
    if (!battle?.enemyId || battle.result || battle.battleResult) return false;

    const enemyId = battle.enemyId;
    battle.result = result;
    battle.resolvedAt = Date.now();

    let usedAmmo = 0;
    if (Number.isFinite(battle.playerAmmoStart)) {
      usedAmmo = Math.max(0, Math.floor(Number(battle.playerAmmoStart) - Math.max(0, Number(battle.playerAmmo ?? 0))));
    }
    if (!Number.isFinite(usedAmmo)) usedAmmo = 0;
    const arrowsExists = Array.isArray(this.game?.playerParty?.inventory?.items)
      && this.game.playerParty.inventory.items.some((item) => item?.id === 'arrows');
    if (arrowsExists && usedAmmo > 0) this.game?.removeItem?.('arrows', usedAmmo);

    const tuning = this.game?.getEffectiveTuning?.() || {};
    const rewardCfg = tuning.BATTLE_REWARDS || CONST.BATTLE_REWARDS;
    const encounterId = `${enemyId}:${Math.floor(battle.startedAt ?? battle.resolvedAt ?? 0)}`;
    const rewardRng = createBattleRng({
      worldSeed: this.state?.seed,
      encounterId,
      day: this.state?.day,
    });
    const enemyPower = computeEnemyPower({ battle });
    const lootReward = result === 'victory'
      ? generateRewardLoot({ cfg: rewardCfg, rng: rewardRng, enemyPower })
      : { gold: 0, items: [] };

    const playerParty = this.game?.playerParty;
    if (playerParty && Number(lootReward.gold ?? 0) !== 0) {
      this.game?.worldManager?.applyEffect?.({ type: 'change_player_gold', amount: Number(lootReward.gold ?? 0) });
    }
    for (const item of lootReward.items || []) {
      const id = item?.id === 'food' ? 'wheat' : (CONST.normalizeTradeGoodId?.(item?.id) || item?.id);
      this.game?.addItem?.(id, this.game?.getItemName?.(id), Math.max(1, Math.floor(item?.qty ?? 1)));
    }

    const rosterBefore = new Map((playerParty?.roster || []).map((u) => [u.id, { ...u }]));
    const casualtyCfg = (this.game?.getEffectiveTuning?.() || {}).BATTLE_CASUALTIES;
    applyBattleOutcomes({ battle, party: playerParty, cfg: casualtyCfg, rng: Math.random });

    const dead = [];
    const wounded = [];
    for (const [id, unitBefore] of rosterBefore.entries()) {
      const after = (playerParty?.roster || []).find((u) => u.id === id);
      if (!after) dead.push({ id: unitBefore.id, name: unitBefore.name });
      else if (after.status === 'wounded') wounded.push({ id: after.id, name: after.name });
    }

    const routingCount = (battle.playerUnits || []).filter((unit) => unit?.moraleState === 'routing').length;
    const manyRouted = routingCount >= Math.ceil(Math.max(1, (battle.playerUnits || []).length) * 0.5);
    const renownDelta = result === 'victory'
      ? computeRenownDelta({
        cfg: rewardCfg,
        enemyPower,
        casualtiesInfo: { deadCount: dead.length },
        routingInfo: { manyRouted },
      })
      : 0;
    if (playerParty && renownDelta !== 0) {
      this.game?.worldManager?.applyEffect?.({ type: 'change_player_reputation', amount: renownDelta });
    }

    applyBattleOutcomeToRelations({
      state: this.state.factions,
      playerFactionId: playerParty?.factionId || CONST.FACTION.ID.PLAYER,
      enemyFactionId: battle.enemyFactionId || CONST.FACTION.ID.BANDITS,
      result,
      casualties: { dead: dead.length, wounded: wounded.length },
      cfg: (this.game?.getEffectiveTuning?.() || {}).DIPLOMACY_RELATIONS || CONST.DIPLOMACY_RELATIONS,
    });

    const warCfg = (this.game?.getEffectiveTuning?.() || {}).FACTION_WAR || CONST.FACTION_WAR;
    const playerFactionId = playerParty?.factionId || CONST.FACTION.ID.PLAYER;
    const enemyFactionId = battle.enemyFactionId || CONST.FACTION.ID.BANDITS;
    const nearCityId = battle?.context?.nearCityId || null;
    const nearCity = (this.state?.map?.settlements || []).find((s) => s?.id === nearCityId) || null;
    const isCityBattle = Boolean(nearCity);
    onBattleResolved({
      warState: this.state.warState,
      factionsState: this.state.factions,
      cfg: warCfg,
      playerFactionId,
      enemyFactionId,
      result,
      isCityBattle,
    });
    if (result === 'victory' && nearCity && nearCity.ownerFactionId === enemyFactionId) {
      const taken = captureCity({
        city: nearCity,
        newOwnerFactionId: playerFactionId,
        warState: this.state.warState,
        factionsState: this.state.factions,
        cfg: warCfg,
        currentDay: this.state?.day ?? 1,
      });
      if (taken) this.game?.setLastEventLog?.(`City captured: ${nearCity.name || nearCity.id}`);
    }

    this.battlePhase = 'result';
    battle.phase = 'result';
    this.battleResult = {
      winner: result === 'victory' ? 'player' : 'enemy',
      result,
      enemyId,
      enemyFactionId: battle.enemyFactionId || CONST.FACTION.ID.BANDITS,
      playerLosses: dead,
      enemyLosses: [],
      dead,
      wounded,
      casualties: { dead: dead.length, wounded: wounded.length, survivors: Math.max(0, (playerParty?.roster || []).length) },
      loot: lootReward.items || [],
      xpGain: 0,
      reputationChange: renownDelta,
      goldDelta: lootReward.gold || 0,
      renownDelta,
      renownTotal: playerParty?.renown ?? 0,
      enemyPower,
      routing: { manyRouted, routedCount: routingCount, totalUnits: (battle.playerUnits || []).length },
      timestamp: Date.now(),
    };
    battle.battleResult = this.battleResult;
    this.state.uiPanel = this.game?.buildBattleResultPanelData?.();
    this.battleCommandsUI?.hide?.();
    this.battleDeployUI?.hide?.();
    this.battleDeployMode = null;
    this.state.emit?.('battle:phase:changed', { phase: 'result' });
    this.game?.updateTransientUIState?.();
    return true;
}

export function generateBattleLoot(result, battle) {
    const enemyUnits = battle?.enemyUnits || [];
    const infantryCount = enemyUnits.filter((u) => !u?.isRanged).length;
    const archerCount = enemyUnits.filter((u) => u?.isRanged).length;
    const total = enemyUnits.length;
    const unitScale = Math.max(1, Math.floor(total / 2));
    if (result === 'defeat') return [];

    const loot = [];
    const push = (id, qty) => {
      if (!Number.isFinite(qty) || qty <= 0) return;
      const item = (this.game?.itemCatalog || []).find((i) => i.id === id);
      if (!item) return;
      loot.push({ id: item.id, name: item.name, qty: Math.floor(qty), unitValue: item.unitValue ?? item.baseBuy ?? 1 });
    };

    if (result === 'victory') {
      push('wheat', 1 + Math.floor(infantryCount / 2) + Math.floor(Math.random() * 2));
      push('leather', Math.max(1, Math.floor(infantryCount / 2)));
      if (archerCount > 0) {
        push('arrows', 2 + Math.floor(archerCount * 1.5));
        push('wood', 1 + Math.floor(archerCount / 2));
      }
      if (Math.random() < 0.2) push('iron', 1 + Math.floor(unitScale / 3));
    } else {
      push('wheat', Math.max(1, Math.floor(unitScale / 2)));
      if (archerCount > 0) push('arrows', 1 + Math.floor(archerCount / 2));
    }

    return loot.slice(0, 9);
}

export function applyRosterOutcomeFromBattle(battle) {
    const roster = this.game?.playerParty?.roster || [];
    const dead = [];
    const wounded = [];

    for (const unit of (battle?.playerUnits || [])) {
      const idx = roster.findIndex((r) => r.id === unit.sourceId);
      if (idx < 0) continue;
      const model = roster[idx];
      if (unit.hp <= 0 || unit.dead) {
        dead.push({ id: model.id, name: model.name });
        roster.splice(idx, 1);
        continue;
      }
      model.hp = Math.max(1, Math.floor(unit.hp));
      model.wounded = (model.hp / Math.max(1, model.maxHp)) <= 0.35;
      if (model.wounded) wounded.push({ id: model.id, name: model.name });
    }

    return { dead, wounded };
}

export function applyBattleExit(enemy, enemyId, pushbackDistance) {
    if (Number.isFinite(pushbackDistance) && pushbackDistance > 0) {
      const previousDistance = this.game?.encounterManager?.encounterPushbackDistance;
      if (this.game) this.game.encounterManager.encounterPushbackDistance = pushbackDistance;
      this.game?.applyEncounterPushback?.(enemy);
      if (this.game) this.game.encounterManager.encounterPushbackDistance = previousDistance;
    }

    if (this.game?.worldManager) {
      this.game.worldManager.lastEncounterEndTimeByEnemyId = this.game.worldManager.lastEncounterEndTimeByEnemyId || {};
      this.game.worldManager.lastEncounterEndTimeByEnemyId[enemyId] = Date.now();
    }
    this.state.battle = null;
    this.battleCommandsUI?.hide?.();
    this.battleDeployUI?.hide?.();
    this.battleDeployMode = null;
}

export function exitBattleResultToMap(takeLoot = true) {
    const g = this.game;
    const battle = this.state?.battle;
    const battleResult = battle?.battleResult || this.battleResult;
    if (!this.state || this.state.mode !== 'battle' || battle?.phase !== 'result' || !battleResult) return false;
    const enemyId = battleResult.enemyId;
    const result = battleResult.result;
    const enemy = g.worldManager.enemyParties.find((party) => party?.id === enemyId) || null;
    const linkedWorldPartyId = g.worldManager.worldEncounterPartyByEnemyId?.[enemyId] || null;

    if (takeLoot) {
      g.gameFlowManager.setLastEventLog(`Battle result: +${battleResult.goldDelta ?? 0}g, +${battleResult.renownDelta ?? 0} renown`);
    } else {
      g.gameFlowManager.setLastEventLog('Battle result continued');
    }

    if (linkedWorldPartyId) {
      removeWorldParty(g.worldManager.worldAi, linkedWorldPartyId);
      delete g.worldManager.worldEncounterPartyByEnemyId[enemyId];
    }

    if (result === 'victory') {
      const regionId = `region-${Math.floor(((enemy?.x ?? 0) + (enemy?.y ?? 0)) / Math.max(1, CONST.WORLD.TILE_SIZE * 20))}`;
      const settlements = Array.isArray(this.state?.map?.settlements) ? this.state.map.settlements : [];
      const locationCity = settlements.reduce((best, settlement) => {
        if (!settlement) return best;
        const sx = Number(settlement.tx ?? settlement.x ?? 0);
        const sy = Number(settlement.ty ?? settlement.y ?? 0);
        const px = Number(g.playerParty?.x ?? 0);
        const py = Number(g.playerParty?.y ?? 0);
        const dist = Math.hypot(sx - px, sy - py);
        if (!best || dist < best.dist) return { dist, settlement };
        return best;
      }, null);
      const locationCityId = locationCity?.settlement?.id || null;
      const isTargetLeader = Boolean(enemy?.isTargetLeader || enemy?.type === 'bandit_leader');
      emitContractEvent({ type: 'BATTLE_WON', enemyFaction: enemy?.factionId || 'bandits', regionId, locationCityId, isTargetLeader }, g.playerParty);
      if (this.state?.escortState?.active && (enemy?.factionId || 'bandits') === 'bandits') {
        this.state.escortState.banditEncounters = Number(this.state.escortState.banditEncounters ?? 0) + 1;
      }
      if (enemy?.type === 'caravan') {
        applyTradeCaravanAttackPenalty({
          factions: this.state?.factions,
          caravanFactionId: enemy.factionId,
          cfg: CONST.DIPLOMACY_ACTIONS,
        });
      }
      const enemyFaction = battleResult.enemyFactionId || CONST.FACTION.ID.BANDITS;
      emitContractEvent({ type: 'BATTLE_WON', enemyFaction, regionId, locationCityId, isTargetLeader }, g.playerParty);
      g.worldManager.cleanupTemporaryEnemy(enemyId, { force: true });
      this.applyBattleExit(enemy, enemyId, g.encounterManager.encounterPushbackDistance);
    } else if (result === 'defeat') {
      g.worldManager.cancelPlayerDestination();
      g.worldManager.cleanupTemporaryEnemy(enemyId);
      this.applyBattleExit(enemy, enemyId, this.defeatPushbackDistance);
    } else {
      g.worldManager.cleanupTemporaryEnemy(enemyId);
      this.applyBattleExit(enemy, enemyId, g.encounterManager.encounterPushbackDistance);
    }

    this.state.uiPanel = null;
    this.battleResult = null;
    this.battlePhase = null;
    ensureModeManager(this.state)?.switchTo(ensureModeManager(this.state)?.getReturnTarget?.() || 'map');
    g.saveManager.runAutosave('battle-result-close');
    return true;
}
