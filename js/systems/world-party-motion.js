import { distance, getWorldBounds, getSettlements, pickRoamTarget, pickOtherSettlement, getSpeedByKind, getAggroRadius, findRoadPath } from './world-party-geometry.js';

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
