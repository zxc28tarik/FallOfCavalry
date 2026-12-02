import * as CONST from '../constants.js';
import { getBanditCap } from '../systems/world-ai.js';
import { getBanditCapFromEvents } from '../systems/events.js';
import { createInitialRegionState, getActiveRegionModifiers } from '../systems/region-state.js';

export function getRegionIdAtTile(tx, ty) {
    const g = this.game;
    const nearestSettlement = g.worldManager.getNearestSettlementAt(tx, ty);
    if (nearestSettlement?.id) return String(nearestSettlement.id);
    return `wild:${Math.floor(Number(tx) || 0)}:${Math.floor(Number(ty) || 0)}`;
}

export function getCurrentRegionContext() {
    const g = this.game;
    const tilePos = g.worldManager.getTilePosition(g.playerParty?.x ?? 0, g.playerParty?.y ?? 0);
    const regionId = this.getRegionIdAtTile(tilePos.tx, tilePos.ty);
    const nearestSettlement = g.worldManager.getNearestSettlementAt(tilePos.tx, tilePos.ty);
    return {
      regionId,
      regionName: nearestSettlement?.name || regionId,
      tilePos,
      settlement: nearestSettlement,
    };
}

export function getCurrentRegionModifiers(day) {
    const d = day ?? this.world.state?.day;
    const ctx = this.getCurrentRegionContext();
    if (!this.world.state?.regionState) this.world.state.regionState = createInitialRegionState();
    this.world.state.currentRegionId = ctx.regionId;
    this.world.state.currentRegionName = ctx.regionName;
    return getActiveRegionModifiers(this.world.state.regionState, ctx.regionId, d);
}

export function getWorldAiCfgWithRegionMods() {
    const g = this.game;
    const base = g.tuningManager.getEffectiveTuning().WORLD_AI || CONST.WORLD_AI;
    const mods = this.getCurrentRegionModifiers(this.world.state?.day);
    const banditMult = mods.reduce((mult, mod) => (mod?.id === 'high_banditry' ? (mult * Number(CONST.REGION_MODIFIERS.HIGH_BANDITRY.banditSpawnMult || 1.5)) : mult), 1);
    if (banditMult === 1) return base;
    return {
      ...base,
      MAX_BANDIT_PARTIES: Math.max(1, Math.floor(Number(base.MAX_BANDIT_PARTIES ?? 0) * banditMult)),
    };
}

export function getRenownGainMultAtCurrentRegion() {
    const mods = this.getCurrentRegionModifiers(this.world.state?.day);
    return mods.reduce((mult, mod) => (mod?.id === 'pilgrimage' ? (mult * Number(CONST.REGION_MODIFIERS.PILGRIMAGE.renownGainMult || 1.2)) : mult), 1);
}

export function getBanditCapWithEvents(worldEvents) {
    const g = this.game;
    const tuning = g.tuningManager.getEffectiveTuning();
    const worldCfg = tuning.WORLD_AI || CONST.WORLD_AI;
    const eventsCfg = tuning.EVENTS || CONST.EVENTS;
    const baseCap = Number(worldCfg.MAX_BANDIT_PARTIES ?? CONST.WORLD_AI.MAX_BANDIT_PARTIES);
    return getBanditCap(worldEvents, getBanditCapFromEvents(worldEvents, baseCap, eventsCfg), eventsCfg);
}
