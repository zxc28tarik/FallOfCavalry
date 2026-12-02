import * as CONST from '../constants.js';
import { computeRiskMultiplier, riskLabel } from '../systems/encounter-risk.js';
import { ensureModeManager } from '../core/ModeManager.js';
import { normalizeEncounterType } from '../data/encounter-defs.js';

export function computeEncounterRiskContext() {
    const player = this.game?.playerParty;
    if (!player || !this.world.state?.map) return { mult: 1, label: 'Orta' };

    const moveContext = this.world.getMovementContextAt(player.x, player.y);
    const { tx, ty } = this.world.getTilePosition(player.x, player.y);
    const biomeKey = this.world.getBiomeKeyAtTile(tx, ty) || 'PLAINS';
    const nearestSettlement = this.world.getNearestSettlementAt(tx, ty);
    const settlementTx = Number.isFinite(nearestSettlement?.tx) ? nearestSettlement.tx : Math.floor(Number(nearestSettlement?.x ?? 0) / CONST.WORLD.TILE_SIZE);
    const settlementTy = Number.isFinite(nearestSettlement?.ty) ? nearestSettlement.ty : Math.floor(Number(nearestSettlement?.y ?? 0) / CONST.WORLD.TILE_SIZE);
    const nearSettlement = nearestSettlement && Math.hypot((settlementTx - tx), (settlementTy - ty)) <= 2.5;
    const market = nearSettlement ? this.world.state?.markets?.[nearestSettlement.id] : null;
    const mult = computeRiskMultiplier({
      state: this.world.state,
      movementCtx: moveContext,
      biomeKey,
      inCamp: Boolean(this.world.state?.camp?.active),
      supplies: this.world.state?.supplies,
      market,
    });
    return { mult, label: riskLabel(mult) };
}

export function tryTriggerEncounter() {
    if (this.world.state?.mode !== 'map' || !this.game?.playerParty || !Array.isArray(this.world.enemyParties)) return false;
    if (this.world.state.encounter) return false;

    const now = Date.now();
    for (const enemy of this.world.enemyParties) {
      if (!enemy?.id) continue;

      const cooldownUntil = this.world.lastEncounterEndTimeByEnemyId?.[enemy.id] ?? 0;
      if (now - cooldownUntil < this.world.encounterCooldownMs) continue;

      const dist = Math.hypot(this.game.playerParty.x - enemy.x, this.game.playerParty.y - enemy.y);
      const triggerDist = (this.game.playerParty.radius ?? 12) + (enemy.radius ?? 12) + this.world.encounterMargin;
      if (dist > triggerDist) continue;

      const rollAt = this.world._encounterRollByEnemyId[enemy.id] ?? 0;
      if (now - rollAt < 350) continue;
      this.world._encounterRollByEnemyId[enemy.id] = now;

      const moveContext = this.world.getMovementContextAt(this.game.playerParty.x, this.game.playerParty.y);
      const riskCtx = this.computeEncounterRiskContext();
      this.world.state.encounterRisk = riskCtx;
      const rateMult = Number(CONST.GAME.ENCOUNTER_RATE_MULT ?? 1) || 1;
      let chance = 0.1 * moveContext.encounterMult * (Number(riskCtx?.mult) || 1) * rateMult;
      if (moveContext.onRiver && !moveContext.onCrossing) {
        chance *= 1.35;
      }

      if (Math.random() > Math.max(0, Math.min(0.95, chance))) continue;

      this.triggerEncounter(enemy, { encounterType: enemy.encounterType || enemy.worldPartyKind || enemy.kind });
      return true;
    }

    return false;
}

export function triggerEncounter(enemy, context = {}) {
    if (!this.world.state || this.world.state.mode !== 'map' || !enemy?.id) return false;

    const encounterType = normalizeEncounterType(context.encounterType || enemy.encounterType || enemy.worldPartyKind || enemy.kind || enemy.type);
    const isSurprise = Boolean(context.surprise || enemy.surprise);
    this.world.cancelPlayerDestination();
    this.world.state.encounter = {
      enemyId: enemy.id,
      encounterType,
      type: encounterType,
      isSurprise,
      surprise: isSurprise,
      worldPartyId: context.worldPartyId || enemy.worldPartyId || null,
      startedAt: Date.now(),
      enemySnapshot: {
        id: enemy.id,
        x: enemy.x,
        y: enemy.y,
        radius: enemy.radius,
        kind: enemy.worldPartyKind || enemy.kind,
        factionId: enemy.factionId,
        encounterType,
      },
      resultLog: [],
    };
    this.world.state.uiPanel = this.game?.encounterManager?.buildEncounterPanelData?.();
    ensureModeManager(this.world.state)?.switchTo('encounter', { enemyId: enemy.id, encounterType, surprise: isSurprise, returnTarget: 'map' });
    this.game?.maybeShowTutorialHint?.({ nearSettlement: false, nearPoi: false, inCamp: false, inBattleDeploy: false, inBattleFight: false, inEncounter: true });
    return true;
}

export function processWorldAiEncounters(encounters = []) {
    if (!Array.isArray(encounters) || encounters.length === 0) return false;
    if (this.world.state?.mode !== 'map' || this.world.state?.encounter) return false;

    const first = encounters.find((entry) => entry?.partyId);
    if (!first) return false;
    const party = (this.world.worldAi?.parties || []).find((p) => p?.id === first.partyId);
    if (!party) return false;

    const enemyId = `wai-${party.id}`;
    const existing = (this.world.enemyParties || []).find((e) => e?.id === enemyId);
    if (!existing) {
      this.world.enemyParties.push({
        id: enemyId,
        x: Number(party.x ?? first.x ?? 0),
        y: Number(party.y ?? first.y ?? 0),
        radius: 12,
        speed: 30,
        vx: 0,
        vy: 0,
        temporary: true,
        factionId: party.factionId,
        worldPartyKind: party.kind,
        encounterType: normalizeEncounterType(party.encounterType || party.kind),
      });
    }

    this.world.worldEncounterPartyByEnemyId[enemyId] = party.id;
    return this.triggerEncounter({ id: enemyId, x: party.x, y: party.y, radius: 12, worldPartyKind: party.kind, encounterType: party.encounterType, factionId: party.factionId }, {
      encounterType: party.encounterType || party.kind,
      worldPartyId: party.id,
    });
}

export function cleanupTemporaryEnemy(enemyId, { force = false } = {}) {
    if (!enemyId || !Array.isArray(this.world.enemyParties)) return false;
    const enemy = this.world.enemyParties.find((party) => party?.id === enemyId);
    if (!enemy) return false;
    if (force || enemy?.temporary) return this.despawnEnemyParty(enemyId);
    return false;
}

export function despawnEnemyParty(enemyId) {
    if (!enemyId || !Array.isArray(this.world.enemyParties)) return false;
    const idx = this.world.enemyParties.findIndex((party) => party?.id === enemyId);
    if (idx === -1) return false;
    this.world.enemyParties.splice(idx, 1);

    if (Array.isArray(this.world.state?.aiParties) && this.world.state.aiParties !== this.world.enemyParties) {
      const stateIdx = this.world.state.aiParties.findIndex((party) => party?.id === enemyId);
      if (stateIdx >= 0) this.world.state.aiParties.splice(stateIdx, 1);
    }
    return true;
}
