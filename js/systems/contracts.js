import * as CONST from '../constants.js';
import { generateContractsWithRuntime, isAtWarForFaction } from './contract-generation.js';
const runtime = {
  party: null,
  map: null,
  worldSeed: 1,
  offersByCity: new Map(),
};

export function setContractsRuntimeContext({ party, map, worldSeed } = {}) {
  if (party && typeof party === 'object') runtime.party = party;
  if (map && typeof map === 'object') runtime.map = map;
  if (Number.isFinite(worldSeed)) runtime.worldSeed = worldSeed;
}

export function generateContractsForCity(options = {}) {
  return generateContractsWithRuntime(runtime, options);
}

export function acceptContract(contractId, party = runtime.party) {
  if (!party || !contractId) return null;
  if (!Array.isArray(party.contracts)) party.contracts = [];
  const already = party.contracts.find((c) => c?.id === contractId);
  if (already) return already;

  const offer = Array.from(runtime.offersByCity.values())
    .flat()
    .find((contract) => contract?.id === contractId);

  if (!offer) return null;
  const accepted = { ...offer, accepted: true, completed: false, progress: Math.max(0, Number(offer.progress ?? 0)) };
  party.contracts.push(accepted);
  return accepted;
}

export function updateContractProgress(event, party = runtime.party) {
  if (!party || !Array.isArray(party.contracts) || !event || typeof event !== 'object') return [];
  const changed = [];

  party.contracts.forEach((contract) => {
    if (!contract?.accepted || contract?.completed) return;
    const prev = Number(contract.progress ?? 0);
    if (contract.type === 'BANDIT' && event.type === 'BATTLE_WON') {
      if (event.enemyFaction === 'bandits') {
        contract.progress = prev + 1;
      }
    }
    if (contract.type === 'DEFEND' && event.type === 'BATTLE_WON') {
      if (event.enemyFaction === 'bandits' && event.locationCityId === contract.cityId) {
        contract.progress = prev + 1;
      }
    }
    if (contract.type === 'ASSASSINATE' && event.type === 'BATTLE_WON') {
      if (event.enemyFaction === 'bandits' && event.isTargetLeader) {
        contract.progress = prev + 1;
      }
    }
    if (contract.type === 'ESCORT' && event.type === 'BATTLE_WON') {
      if (event.enemyFaction === 'bandits' && !contract.completed) {
        contract.escortBanditEncounters = Number(contract.escortBanditEncounters ?? 0) + 1;
      }
    }
    if (contract.type === 'ESCORT' && event.type === 'ESCORT_COMPLETE') {
      const success = Boolean(event.success);
      if (event.fromCityId === contract.cityId && event.toCityId === contract.targetCityId && success) {
        contract.progress = 1;
      }
    }
    if (contract.type === 'DELIVER' && event.type === 'DELIVERED') {
      if (event.itemId === 'food' && event.cityId === contract.targetCityId) {
        contract.progress = prev + Math.max(0, Number(event.qty ?? 0));
      }
    }
    if (contract.type === 'SCOUT' && event.type === 'POI_EXPLORED') {
      if (event.poiId && event.poiId === contract.targetPoiId) {
        contract.progress = prev + 1;
      }
    }

    const required = contract.type === 'DELIVER'
      ? Math.max(1, Number(contract.requiredAmount ?? contract.requiredCount ?? 1))
      : Math.max(1, Number(contract.requiredCount ?? 1));

    if (contract.progress >= required) {
      contract.completed = true;
      contract.progress = required;
    }

    if (contract.progress !== prev || contract.completed) changed.push(contract);
  });

  return changed;
}

export function completeContract(contractId, party = runtime.party, options = {}) {
  if (!party || !Array.isArray(party.contracts) || !contractId) return null;
  const idx = party.contracts.findIndex((c) => c?.id === contractId);
  if (idx < 0) return null;
  const contract = party.contracts[idx];
  if (!contract.completed) return null;

  const resolvedWarState = options?.warState || null;
  const isWarNow = isAtWarForFaction({ ownerFactionId: contract.ownerFactionId || contract.factionId, warState: resolvedWarState, factions: options?.factions });
  const warContractTypes = new Set(['DEFEND', 'ASSASSINATE']);
  const warBonus = warContractTypes.has(contract.type) && isWarNow
    ? Number(CONST.CONTRACTS.WAR_CONTRACT_BONUS_RENOWN ?? 0)
    : 0;

  party.gold = Math.floor(Number(party.gold ?? 0) + Number(contract.rewardGold ?? 0));
  party.renown = Math.floor(Number(party.renown ?? 0) + Number(contract.rewardRenown ?? 0) + warBonus);

  const completed = { ...contract, bonusRenown: warBonus };
  party.contracts.splice(idx, 1);

  if (warBonus > 0 && typeof options?.onRelationBonus === 'function') {
    options.onRelationBonus(completed);
  }

  return completed;
}

export function emitContractEvent(event, party = runtime.party) {
  return updateContractProgress(event, party);
}

export function getActiveContracts(party = runtime.party) {
  if (!party || !Array.isArray(party.contracts)) return [];
  return party.contracts;
}
