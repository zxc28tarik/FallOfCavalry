import { randomInRange, getWorldBounds, clampToBounds, getSettlements, chooseFactionForPatrol, findCityForFaction, makeId, pickRoamTarget, pickOtherSettlement, getSpeedByKind } from './world-party-geometry.js';

export function createInitialWorldAiState() {
  return { parties: [], lastRespawnDay: 0 };
}

export function spawnPartyBandit(worldState, factions, cfg = {}) {
  const bounds = getWorldBounds(worldState);
  const settlements = getSettlements(worldState);
  let x = randomInRange(bounds.minX, bounds.maxX);
  let y = randomInRange(bounds.minY, bounds.maxY);
  if (settlements.length > 0) {
    const near = settlements[Math.floor(Math.random() * settlements.length)];
    x = Number(near?.x ?? x) + randomInRange(-bounds.tileSize * 1.5, bounds.tileSize * 1.5);
    y = Number(near?.y ?? y) + randomInRange(-bounds.tileSize * 1.5, bounds.tileSize * 1.5);
  }
  const clamped = clampToBounds(x, y, bounds);
  const target = pickRoamTarget(worldState, clamped.x, clamped.y);
  return {
    id: makeId('bandit'),
    factionId: 'bandits',
    kind: 'bandit',
    x: clamped.x,
    y: clamped.y,
    targetX: target.x,
    targetY: target.y,
    speed: getSpeedByKind('bandit', cfg),
    alive: true,
    path: null,
    pathIndex: 0,
  };
}

export function spawnPartyPatrol(worldState, factions, ownerFactionId, cfg = {}) {
  const factionId = ownerFactionId || chooseFactionForPatrol(worldState, factions);
  const home = findCityForFaction(worldState, factionId);
  const bounds = getWorldBounds(worldState);
  const sx = Number(home?.x ?? randomInRange(bounds.minX, bounds.maxX));
  const sy = Number(home?.y ?? randomInRange(bounds.minY, bounds.maxY));
  const targetCity = pickOtherSettlement(worldState, home?.id, factionId) || pickOtherSettlement(worldState, home?.id, null);
  return {
    id: makeId('patrol'),
    factionId,
    kind: 'patrol',
    x: sx,
    y: sy,
    targetX: Number(targetCity?.x ?? sx),
    targetY: Number(targetCity?.y ?? sy),
    speed: getSpeedByKind('patrol', cfg),
    alive: true,
    homeCityId: home?.id,
    path: null,
    pathIndex: 0,
  };
}

export function spawnPartyCaravan(worldState, factions, ownerFactionId, cfg = {}) {
  const factionId = ownerFactionId || chooseFactionForPatrol(worldState, factions);
  const fromCity = findCityForFaction(worldState, factionId) || getSettlements(worldState)[0] || null;
  const toCity = pickOtherSettlement(worldState, fromCity?.id, null) || fromCity;
  const bounds = getWorldBounds(worldState);
  const sx = Number(fromCity?.x ?? randomInRange(bounds.minX, bounds.maxX));
  const sy = Number(fromCity?.y ?? randomInRange(bounds.minY, bounds.maxY));
  return {
    id: makeId('caravan'),
    factionId,
    kind: 'caravan',
    x: sx,
    y: sy,
    targetX: Number(toCity?.x ?? sx),
    targetY: Number(toCity?.y ?? sy),
    speed: getSpeedByKind('caravan', cfg),
    alive: true,
    homeCityId: fromCity?.id,
    path: null,
    pathIndex: 0,
  };
}


function normalizePartyCap(value) {
  const cap = Number(value ?? 0);
  return Number.isSafeInteger(cap) && cap >= 0 ? cap : 0;
}

export function getBanditCap(worldEvents, defaultCap, eventsCfg = null) {
  const base = normalizePartyCap(defaultCap);
  const spikeMult = Number(eventsCfg?.BANDIT_SPIKE_MULT ?? 1.5);
  const hasSpike = Array.isArray(worldEvents) && worldEvents.some((ev) => ev?.type === 'BANDIT_SPIKE');
  if (!hasSpike) return base;
  const expanded = Math.ceil(base * spikeMult);
  return Number.isSafeInteger(expanded) && expanded >= 0 ? Math.max(base, expanded) : base;
}

export function ensureWorldParties({ aiState, worldState, factions, cfg, currentDay, banditCapOverride }) {
  if (!aiState || !Array.isArray(aiState.parties)) return;
  const respawnDays = Number(cfg?.RESPAWN_INTERVAL_DAYS ?? 3);
  const dayNow = Number(currentDay ?? 0);
  if (!Number.isFinite(dayNow) || dayNow < 0 || !Number.isFinite(respawnDays) || respawnDays < 0) return;
  if (aiState.parties.length === 0 && aiState.lastRespawnDay === 0) {
    aiState.lastRespawnDay = dayNow;
  }

  const elapsed = dayNow - Number(aiState.lastRespawnDay ?? 0);
  const hasRoomByType = (kind, max) => aiState.parties.filter((p) => p?.alive !== false && p?.kind === kind).length < max;
  if (elapsed < respawnDays && aiState.parties.length > 0) return;

  const banditCap = normalizePartyCap(Number.isFinite(banditCapOverride) ? banditCapOverride : cfg?.MAX_BANDIT_PARTIES);
  while (hasRoomByType('bandit', banditCap)) {
    aiState.parties.push(spawnPartyBandit(worldState, factions, cfg));
  }
  const hasSettlements = getSettlements(worldState).length > 0;
  while (hasSettlements && hasRoomByType('patrol', normalizePartyCap(cfg?.MAX_PATROL_PARTIES))) {
    aiState.parties.push(spawnPartyPatrol(worldState, factions, null, cfg));
  }
  while (hasSettlements && hasRoomByType('caravan', normalizePartyCap(cfg?.MAX_CARAVAN_PARTIES))) {
    aiState.parties.push(spawnPartyCaravan(worldState, factions, null, cfg));
  }

  aiState.lastRespawnDay = dayNow;
}
