import * as CONST from '../constants.js';
export { rollOutcome } from './poi-outcomes.js';
export function keyOfPoi(poi) {
  return `${poi?.x},${poi?.y},${poi?.type}`;
}

export function ensurePoiState(state) {
  if (!state || typeof state !== 'object') return {};
  if (!state.poiState || typeof state.poiState !== 'object' || Array.isArray(state.poiState)) {
    state.poiState = {};
  }
  return state.poiState;
}

export function getNearestPoi(map, partyX, partyY, tileSize) {
  if (!map || !Array.isArray(map.pois) || map.pois.length === 0) return null;
  const pois = Array.isArray(map?.pois) ? map.pois : [];
  if (!pois.length || !Number.isFinite(partyX) || !Number.isFinite(partyY)) return null;

  const normalizedTileSize = Number.isFinite(tileSize) && tileSize > 0 ? tileSize : CONST.WORLD.TILE_SIZE;
  let nearest = null;

  for (const poi of pois) {
    if (!poi || !Number.isFinite(poi.x) || !Number.isFinite(poi.y)) continue;
    const wx = poi.x * normalizedTileSize + normalizedTileSize * 0.5;
    const wy = poi.y * normalizedTileSize + normalizedTileSize * 0.5;
    const distPx = Math.hypot((partyX - wx), (partyY - wy));
    const distTiles = distPx / normalizedTileSize;
    if (!nearest || distTiles < nearest.distTiles) {
      nearest = { poi, distTiles };
    }
  }

  return nearest;
}

export function getCooldownRemainingDays(state, poi) {
  const poiState = ensurePoiState(state);
  const key = keyOfPoi(poi);
  const lastVisitedDay = Number(poiState?.[key]?.lastVisitedDay ?? -99999);
  const day = Number(state?.day ?? 1);
  return Math.max(0, CONST.POI.COOLDOWN_DAYS - (day - lastVisitedDay));
}

export function canInteract(state, poi) {
  return getCooldownRemainingDays(state, poi) <= 0;
}
export function markInvestigated(state, poi) {
  ensurePoiState(state);
  const key = keyOfPoi(poi);
  state.poiState[key] = state.poiState[key] || {};
  state.poiState[key].lastVisitedDay = Number(state?.day ?? 1);
  state.poiState[key].discovered = true;
  return state.poiState[key];
}
