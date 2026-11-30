import * as CONST from '../constants.js';

const DEFAULT_FACTION_IDS = ['ottoman', 'hre', 'polish', 'spanish', 'venice'];

function randomInRange(min, max) {
  return min + Math.random() * (max - min);
}

function distance(a, b) {
  return Math.hypot((a?.x ?? 0) - (b?.x ?? 0), (a?.y ?? 0) - (b?.y ?? 0));
}

function getWorldBounds(worldState) {
  const tile = Number(worldState?.tileSize ?? worldState?.TILE_SIZE ?? CONST.WORLD.TILE_SIZE);
  const width = Number(worldState?.width ?? CONST.WORLD.MAP_WIDTH) * tile;
  const height = Number(worldState?.height ?? CONST.WORLD.MAP_HEIGHT) * tile;
  return { minX: 0, minY: 0, maxX: Math.max(tile, width), maxY: Math.max(tile, height), tileSize: tile };
}

function clampToBounds(x, y, bounds) {
  return {
    x: Math.max(bounds.minX, Math.min(bounds.maxX, x)),
    y: Math.max(bounds.minY, Math.min(bounds.maxY, y)),
  };
}

function getSettlements(worldState) {
  return Array.isArray(worldState?.settlements) ? worldState.settlements : [];
}

function ownerFactionIdOf(settlement) {
  if (!settlement || typeof settlement !== 'object') return null;
  return settlement.ownerFactionId || settlement.owner || settlement.factionId || null;
}

function getFactionIds(factions) {
  if (Array.isArray(factions)) {
    return factions.map((f) => f?.id).filter(Boolean);
  }
  if (factions && typeof factions === 'object') {
    return Object.keys(factions).filter(Boolean);
  }
  return DEFAULT_FACTION_IDS.slice();
}

function chooseFactionForPatrol(worldState, factions) {
  const cityOwners = getSettlements(worldState)
    .map((s) => ownerFactionIdOf(s))
    .filter((id) => id && id !== 'bandit' && id !== 'bandits');
  if (cityOwners.length > 0) return cityOwners[Math.floor(Math.random() * cityOwners.length)];

  const ids = getFactionIds(factions).filter((id) => id !== 'bandit' && id !== 'bandits');
  if (ids.length > 0) return ids[Math.floor(Math.random() * ids.length)];
  return 'ottoman';
}

function findCityForFaction(worldState, factionId) {
  const settlements = getSettlements(worldState);
  const owned = settlements.filter((s) => ownerFactionIdOf(s) === factionId);
  if (owned.length > 0) return owned[Math.floor(Math.random() * owned.length)];
  if (settlements.length > 0) return settlements[Math.floor(Math.random() * settlements.length)];
  return null;
}

function makeId(prefix) {
  return `${prefix}-${Math.random().toString(36).slice(2, 10)}`;
}

function pickRoamTarget(worldState, fromX, fromY) {
  const bounds = getWorldBounds(worldState);
  const radius = Math.max(bounds.tileSize * 2, Math.min(bounds.maxX, bounds.maxY) * 0.12);
  const tx = fromX + randomInRange(-radius, radius);
  const ty = fromY + randomInRange(-radius, radius);
  return clampToBounds(tx, ty, bounds);
}

function pickOtherSettlement(worldState, fromSettlementId, preferredFactionId = null) {
  const settlements = getSettlements(worldState);
  let options = settlements.filter(s => s?.id != null && Number.isFinite(s.x) && Number.isFinite(s.y) && (fromSettlementId == null || String(s.id) !== String(fromSettlementId)));
  if (preferredFactionId) {
    const preferred = options.filter((s) => ownerFactionIdOf(s) === preferredFactionId);
    if (preferred.length > 0) options = preferred;
  }
  if (options.length === 0) return null;
  return options[Math.floor(Math.random() * options.length)];
}

function getSpeedByKind(kind, cfg) {
  if (kind === 'patrol') return Number(cfg?.PATROL_SPEED ?? 1.1);
  if (kind === 'caravan') return Number(cfg?.CARAVAN_SPEED ?? 0.8);
  return Number(cfg?.BANDIT_SPEED ?? 1.0);
}

function getAggroRadius(kind, cfg) {
  if (kind === 'patrol') return Number(cfg?.PATROL_AGGRO_RADIUS ?? 4);
  if (kind === 'bandit') return Number(cfg?.BANDIT_AGGRO_RADIUS ?? 4);
  return 0;
}


function getRoadPoints(worldState) {
  const roads = Array.isArray(worldState?.roads) ? worldState.roads : [];
  const points = [];
  roads.forEach((road) => {
    (road?.path || []).forEach((pt) => {
      if (Number.isFinite(pt?.x) && Number.isFinite(pt?.y)) points.push({ x: Number(pt.x), y: Number(pt.y) });
    });
  });
  return points;
}

function nearestRoadPoint(points, x, y) {
  let best = null;
  let bestDist = Number.POSITIVE_INFINITY;
  points.forEach((pt) => {
    const dist = Math.hypot(pt.x - x, pt.y - y);
    if (dist < bestDist) {
      bestDist = dist;
      best = pt;
    }
  });
  return best;
}

export function findRoadPath(worldState, fromX, fromY, toX, toY) {
  const roadPoints = getRoadPoints(worldState);
  if (!roadPoints.length) return [];
  const startRoad = nearestRoadPoint(roadPoints, fromX, fromY);
  const endRoad = nearestRoadPoint(roadPoints, toX, toY);
  if (!startRoad || !endRoad) return [];
  const waypoints = [];
  if (Math.hypot(fromX - startRoad.x, fromY - startRoad.y) > 1) waypoints.push({ x: startRoad.x, y: startRoad.y });
  const steps = Math.max(1, Math.floor(Math.hypot(endRoad.x - startRoad.x, endRoad.y - startRoad.y) / Math.max(8, getWorldBounds(worldState).tileSize * 0.8)));
  for (let i = 1; i <= steps; i += 1) {
    const t = i / steps;
    waypoints.push({
      x: startRoad.x + ((endRoad.x - startRoad.x) * t),
      y: startRoad.y + ((endRoad.y - startRoad.y) * t),
    });
  }
  waypoints.push({ x: toX, y: toY });
  return waypoints;
}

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

function pickNextTarget(party, worldState) {
  if (party.kind === 'bandit') {
    return pickRoamTarget(worldState, party.x, party.y);
  }
  // A caravan changes destination after arrival; its original home remains unchanged.
  const arrived = party.kind === 'caravan' ? getSettlements(worldState).find(s =>
    s?.id != null && Number.isFinite(s.x) && Number.isFinite(s.y) &&
    Math.hypot(s.x - party.x, s.y - party.y) <= 1) : null;
  const destination = pickOtherSettlement(worldState, arrived?.id ?? party.homeCityId, party.kind === 'patrol' ? party.factionId : null);
  if (destination) return { x: Number(destination.x), y: Number(destination.y) };
  return pickRoamTarget(worldState, party.x, party.y);
}

function factionIsHostileToPlayer(partyFactionId, playerFactionId) {
  if (!partyFactionId) return false;
  if (partyFactionId === 'bandits' || partyFactionId === 'bandit') return true;
  if (!playerFactionId) return false;
  return partyFactionId !== playerFactionId;
}

export function updateWorldParties({ aiState, worldState, playerParty, factions: _factions, cfg, dtSec }) {
  if (!aiState || !Array.isArray(aiState.parties)) return [];
  const dt = Number(dtSec ?? 0);
  const encounters = [];
  if (!Number.isFinite(dt) || dt <= 0) return encounters;

  const tileSize = getWorldBounds(worldState).tileSize;
  if (!Number.isFinite(tileSize) || tileSize <= 0) return encounters;
  const despawnDistance = Number(cfg?.DESPAWN_DISTANCE ?? 40) * tileSize;
  const playerFactionId = playerParty?.factionId || playerParty?.ownerFactionId || null;

  aiState.parties.forEach((party) => {
    if (!party || typeof party !== 'object' || party.alive === false) return;
    const targetX = party.targetX ?? party.x;
    const targetY = party.targetY ?? party.y;
    const rawSpeed = Number(party.speed ?? getSpeedByKind(party.kind, cfg));
    // Retain malformed saved records for diagnosis instead of propagating NaN coordinates.
    if (![party.x, party.y, targetX, targetY, rawSpeed].every(Number.isFinite) || rawSpeed < 0) return;

    if (!Array.isArray(party.path) || party.path.length === 0 || !Number.isSafeInteger(party.pathIndex) || party.pathIndex < 0 || party.pathIndex >= party.path.length) {
      const path = findRoadPath(worldState, party.x, party.y, targetX, targetY);
      party.path = path.length ? path : [{ x: targetX, y: targetY }];
      party.pathIndex = 0;
    }

    const waypoint = party.path[party.pathIndex];
    if (!waypoint || !Number.isFinite(waypoint.x) || !Number.isFinite(waypoint.y)) {
      // A malformed waypoint is not a valid destination. Rebuild on a later tick.
      party.path = null;
      party.pathIndex = 0;
      return;
    }
    const dx = waypoint.x - party.x;
    const dy = waypoint.y - party.y;
    const dist = Math.hypot(dx, dy);
    const speed = Math.max(0.01, rawSpeed) * tileSize;
    const step = speed * dt;
    if (!Number.isFinite(dist) || !Number.isFinite(step)) return;

    if (dist <= Math.max(step, tileSize * 0.2)) {
      party.x = Number(waypoint.x ?? party.x);
      party.y = Number(waypoint.y ?? party.y);
      party.pathIndex += 1;
      if (party.pathIndex >= party.path.length) {
        const next = pickNextTarget(party, worldState);
        party.targetX = next.x;
        party.targetY = next.y;
        party.path = null;
        party.pathIndex = 0;
      }
    } else {
      party.x += (dx / Math.max(0.0001, dist)) * step;
      party.y += (dy / Math.max(0.0001, dist)) * step;
    }

    if (playerParty && Number.isFinite(playerParty.x) && Number.isFinite(playerParty.y)) {
      const playerDist = Math.hypot(playerParty.x - party.x, playerParty.y - party.y);
      const aggro = getAggroRadius(party.kind, cfg) * tileSize;
      if (aggro > 0 && playerDist <= aggro && factionIsHostileToPlayer(party.factionId, playerFactionId)) {
        encounters.push({ type: 'BANDIT_ENCOUNTER', partyId: party.id, factionId: party.factionId, x: party.x, y: party.y });
      }
      if (playerDist > despawnDistance) {
        party.alive = false;
      }
    }
  });

  const patrols = aiState.parties.filter((p) => p?.alive !== false && p?.kind === 'patrol');
  const bandits = aiState.parties.filter((p) => p?.alive !== false && p?.kind === 'bandit');
  const purgeDist = Number(cfg?.PATROL_AGGRO_RADIUS ?? 4) * tileSize;
  patrols.forEach((patrol) => {
    bandits.forEach((bandit) => {
      if (bandit.alive === false) return;
      if (distance(patrol, bandit) <= purgeDist) bandit.alive = false;
    });
  });

  aiState.parties = aiState.parties.filter((p) => p?.alive !== false);
  return encounters;
}

export function removeWorldParty(aiState, partyId) {
  if (!aiState || !Array.isArray(aiState.parties) || !partyId) return;
  aiState.parties = aiState.parties.filter((party) => party?.id !== partyId);
}
