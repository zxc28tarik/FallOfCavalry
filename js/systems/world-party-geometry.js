import * as CONST from '../constants.js';

const DEFAULT_FACTION_IDS = ['ottoman', 'hre', 'polish', 'spanish', 'venice'];

export function randomInRange(min, max) {
  return min + Math.random() * (max - min);
}

export function distance(a, b) {
  return Math.hypot((a?.x ?? 0) - (b?.x ?? 0), (a?.y ?? 0) - (b?.y ?? 0));
}

export function getWorldBounds(worldState) {
  const tile = Number(worldState?.tileSize ?? worldState?.TILE_SIZE ?? CONST.WORLD.TILE_SIZE);
  const width = Number(worldState?.width ?? CONST.WORLD.MAP_WIDTH) * tile;
  const height = Number(worldState?.height ?? CONST.WORLD.MAP_HEIGHT) * tile;
  return { minX: 0, minY: 0, maxX: Math.max(tile, width), maxY: Math.max(tile, height), tileSize: tile };
}

export function clampToBounds(x, y, bounds) {
  return {
    x: Math.max(bounds.minX, Math.min(bounds.maxX, x)),
    y: Math.max(bounds.minY, Math.min(bounds.maxY, y)),
  };
}

export function getSettlements(worldState) {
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

export function chooseFactionForPatrol(worldState, factions) {
  const cityOwners = getSettlements(worldState)
    .map((s) => ownerFactionIdOf(s))
    .filter((id) => id && id !== 'bandit' && id !== 'bandits');
  if (cityOwners.length > 0) return cityOwners[Math.floor(Math.random() * cityOwners.length)];

  const ids = getFactionIds(factions).filter((id) => id !== 'bandit' && id !== 'bandits');
  if (ids.length > 0) return ids[Math.floor(Math.random() * ids.length)];
  return 'ottoman';
}

export function findCityForFaction(worldState, factionId) {
  const settlements = getSettlements(worldState);
  const owned = settlements.filter((s) => ownerFactionIdOf(s) === factionId);
  if (owned.length > 0) return owned[Math.floor(Math.random() * owned.length)];
  if (settlements.length > 0) return settlements[Math.floor(Math.random() * settlements.length)];
  return null;
}

export function makeId(prefix) {
  return `${prefix}-${Math.random().toString(36).slice(2, 10)}`;
}

export function pickRoamTarget(worldState, fromX, fromY) {
  const bounds = getWorldBounds(worldState);
  const radius = Math.max(bounds.tileSize * 2, Math.min(bounds.maxX, bounds.maxY) * 0.12);
  const tx = fromX + randomInRange(-radius, radius);
  const ty = fromY + randomInRange(-radius, radius);
  return clampToBounds(tx, ty, bounds);
}

export function pickOtherSettlement(worldState, fromSettlementId, preferredFactionId = null) {
  const settlements = getSettlements(worldState);
  let options = settlements.filter(s => s?.id != null && Number.isFinite(s.x) && Number.isFinite(s.y) && (fromSettlementId == null || String(s.id) !== String(fromSettlementId)));
  if (preferredFactionId) {
    const preferred = options.filter((s) => ownerFactionIdOf(s) === preferredFactionId);
    if (preferred.length > 0) options = preferred;
  }
  if (options.length === 0) return null;
  return options[Math.floor(Math.random() * options.length)];
}

export function getSpeedByKind(kind, cfg) {
  if (kind === 'patrol') return Number(cfg?.PATROL_SPEED ?? 1.1);
  if (kind === 'caravan') return Number(cfg?.CARAVAN_SPEED ?? 0.8);
  return Number(cfg?.BANDIT_SPEED ?? 1.0);
}

export function getAggroRadius(kind, cfg) {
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
