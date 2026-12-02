import * as CONST from '../constants.js';
import { CITY_ACCESS_TYPE, getCityBuildingDef, getCityBuildingLabel, isCityBuildingAllowedForFaction, isCityBuildingCompatibleWithSlot, listCityBuildingsForService } from '../data/city-building-catalog.js';
import { getCitySceneDef, getDefaultCitySceneIdForFaction } from '../data/city-scene-defs.js';
import { getRecordedSettlementOwner } from './settlement-ownership.js';
import { CITY_PARCEL_STATE, CITY_AREA_FILL_LABELS, CITY_ROLE, asObject, clampTier, getHistoricalFactionId, inferBaseTier, inferRoleForSettlement, inferTierForSettlement, inferFillFromAreaBuildings, createInfrastructureState, getPrimaryBuildingId, dedupeStrings, cloneInfrastructure } from './city-state-rules.js';
import { finalizeCityState, createBaseCityState, normalizeSavedParcel } from './city-state-parcels.js';

export { CITY_PARCEL_STATE, CITY_AREA_FILL, CITY_AREA_FILL_LABELS, CITY_ROLE, CITY_ROLE_LABELS, CITY_TIER_LABELS } from './city-state-rules.js';

export function initializeGeneratedCityStates(settlements = []) {
  const capitalSettlements = new Set();
  const seenCityOwners = new Set();
  for (const settlement of settlements) {
    if (!settlement || String(settlement.type || '').toLowerCase() !== CONST.SETTLEMENT.TYPE.CITY) continue;
    const owner = getHistoricalFactionId(settlement);
    if (seenCityOwners.has(owner)) continue;
    seenCityOwners.add(owner);
    capitalSettlements.add(settlement);
  }

  for (let index = 0; index < settlements.length; index += 1) {
    const settlement = settlements[index];
    if (!settlement) continue;
    const role = capitalSettlements.has(settlement)
      ? CITY_ROLE.CAPITAL
      : inferRoleForSettlement(settlement, index);
    const tier = inferTierForSettlement(settlement, role);
    const sceneId = getDefaultCitySceneIdForFaction(getHistoricalFactionId(settlement));
    createBaseCityState(settlement, { role, tier, sceneId });
  }
  return settlements;
}

export function ensureSettlementCityState(settlement) {
  if (!settlement || typeof settlement !== 'object') return null;
  const current = asObject(settlement.cityState);
  const fallbackRole = String(current?.role || inferRoleForSettlement(settlement, Number(settlement?.id ?? 0)));
  const fallbackTier = clampTier(current?.tier, inferTierForSettlement(settlement, fallbackRole));
  const fallbackSceneId = String(current?.sceneId || getDefaultCitySceneIdForFaction(getHistoricalFactionId(settlement)));

  if (!current || !Array.isArray(current.parcels) || !current.sceneId || current.parcels.length === 0) {
    return createBaseCityState(settlement, {
      role: fallbackRole,
      tier: fallbackTier,
      sceneId: fallbackSceneId,
    });
  }

  const scene = getCitySceneDef(current.sceneId) || getCitySceneDef(getDefaultCitySceneIdForFaction(getHistoricalFactionId(settlement)));
  const parcels = current.parcels.map((parcel) => normalizeSavedParcel(scene, parcel));
  return finalizeCityState(settlement, {
    sceneId: scene?.id || current.sceneId,
    artSetKey: String(current.artSetKey || `${getHistoricalFactionId(settlement)}:city_areas`),
    historicalFactionId: String(current.historicalFactionId || getHistoricalFactionId(settlement)),
    tier: fallbackTier,
    role: fallbackRole,
    occupancyRatio: Number(current.occupancyRatio ?? (fallbackTier >= 4 ? 0.9 : fallbackTier === 3 ? 0.7 : fallbackTier === 2 ? 0.5 : 0.3)),
    parcels,
    infrastructure: cloneInfrastructure(current.infrastructure || createInfrastructureState(settlement, fallbackTier)),
  });
}

export function serializeSettlementCityState(settlement) {
  const cityState = ensureSettlementCityState(settlement);
  if (!cityState) return null;
  return {
    version: 1,
    sceneId: cityState.sceneId,
    artSetKey: cityState.artSetKey,
    historicalFactionId: cityState.historicalFactionId,
    tier: cityState.tier,
    role: cityState.role,
    occupancyRatio: cityState.occupancyRatio,
    parcels: (cityState.parcels || []).map((parcel) => ({
      id: parcel.id,
      label: parcel.label,
      areaType: parcel.areaType,
      state: parcel.state,
      fill: parcel.fill,
      currentBuildingId: parcel.currentBuildingId,
      buildingIds: [...(parcel.buildingIds || [])],
      overlayAsset: parcel.overlayAsset || null,
      allowedBuildingIds: [...(parcel.allowedBuildingIds || [])],
      fixedBuildingIds: [...(parcel.fixedBuildingIds || [])],
      starterBuildingIds: [...(parcel.starterBuildingIds || [])],
      slotTags: [...(parcel.slotTags || [])],
      x: parcel.x,
      y: parcel.y,
      w: parcel.w,
      h: parcel.h,
      buildDisabled: Boolean(parcel.buildDisabled),
      maxVisibleBuildings: Number(parcel.maxVisibleBuildings ?? 0),
      notes: [...(parcel.notes || [])],
    })),
    infrastructure: cloneInfrastructure(cityState.infrastructure),
  };
}

export function applySavedSettlementCityState(settlement, savedCityState) {
  if (!settlement || typeof settlement !== 'object') return null;
  if (!savedCityState || typeof savedCityState !== 'object') return ensureSettlementCityState(settlement);
  settlement.cityState = savedCityState;
  return ensureSettlementCityState(settlement);
}

export function serializeAllSettlementCityStates(settlements = []) {
  return {
    version: 1,
    settlements: settlements
      .filter((settlement) => settlement?.id !== undefined && settlement?.id !== null)
      .map((settlement) => ({
        settlementId: settlement.id,
        cityState: serializeSettlementCityState(settlement),
      })),
  };
}

export function applySavedCityStateCollection(settlements = [], savedCollection = null) {
  const savedMap = new Map(
    (savedCollection?.settlements || []).map((entry) => [entry?.settlementId, entry?.cityState]),
  );
  for (const settlement of settlements) {
    applySavedSettlementCityState(settlement, savedMap.get(settlement?.id) || null);
  }
  return settlements;
}

export function canUseCityService(settlement, serviceId) {
  const cityState = ensureSettlementCityState(settlement);
  return Boolean(cityState?.services?.[serviceId]?.available);
}

export function getCityServiceRequirementText(serviceId) {
  const defs = listCityBuildingsForService(serviceId);
  if (!defs.length) return 'Bu servis icin tanimli bir bina yok.';
  return defs.map((def) => def.name).join(' / ');
}

export function listBuildOptionsForParcel(settlement, parcelId) {
  const cityState = ensureSettlementCityState(settlement);
  const parcel = cityState?.parcels?.find((entry) => entry.id === parcelId);
  if (!parcel || parcel.buildDisabled || parcel.state === CITY_PARCEL_STATE.LOCKED) return [];
  const factionId = cityState?.historicalFactionId || getHistoricalFactionId(settlement);
  const tier = cityState?.tier || inferBaseTier(settlement);
  const existingBuildingIds = new Set(parcel.buildingIds || []);
  return (parcel.allowedBuildingIds || [])
    .map((buildingId) => getCityBuildingDef(buildingId))
    .filter((def) => def && tier >= Number(def.minTier || 1))
    .filter((def) => isCityBuildingAllowedForFaction(def, factionId))
    .filter((def) => isCityBuildingCompatibleWithSlot(def, parcel.slotTags))
    .filter((def) => def.accessType !== CITY_ACCESS_TYPE.FIXED)
    .filter((def) => !existingBuildingIds.has(def.id))
    .map((def) => ({ ...def }));
}

export function canPlayerManageSettlement(settlement, playerFactionId = CONST.FACTION.ID.PLAYER) {
  if (!settlement || typeof playerFactionId !== 'string' || !playerFactionId.trim()) return false;
  // Authorization must use recorded ownership, never the historical-art fallback.
  return getRecordedSettlementOwner(settlement) === playerFactionId;
}

function recalcParcelStateAfterConstruction(parcel) {
  if (parcel.state === CITY_PARCEL_STATE.LANDMARK) return parcel.state;
  if (parcel.buildDisabled && !(parcel.buildingIds || []).length) return CITY_PARCEL_STATE.SPECIAL;
  return (parcel.buildingIds || []).length ? CITY_PARCEL_STATE.OCCUPIED : CITY_PARCEL_STATE.EMPTY;
}

export function constructBuildingOnParcel(settlement, parcelId, buildingId, {
  playerFactionId = CONST.FACTION.ID.PLAYER,
  availableGold = 0,
} = {}) {
  if (!canPlayerManageSettlement(settlement, playerFactionId)) {
    return { ok: false, message: 'Bu şehir için yönetim yetkin yok.' };
  }
  const cityState = ensureSettlementCityState(settlement);
  if (!cityState) return { ok: false, message: 'Sehir verisi olusturulamadi.' };

  const parcel = cityState.parcels.find((entry) => entry.id === parcelId);
  if (!parcel) return { ok: false, message: 'Alan bulunamadi.' };
  if (parcel.state === CITY_PARCEL_STATE.LOCKED) return { ok: false, message: 'Bu alan kilitli.' };
  if (parcel.buildDisabled) return { ok: false, message: 'Bu alan su an gelistirilemez.' };
  if ((parcel.buildingIds || []).includes(buildingId)) {
    return { ok: false, message: 'Bu bina bu alanda zaten mevcut.' };
  }

  const def = getCityBuildingDef(buildingId);
  if (!def) return { ok: false, message: 'Bina tanimi bulunamadi.' };
  if (!listBuildOptionsForParcel(settlement, parcelId).some((option) => option.id === def.id)) {
    return { ok: false, message: 'Bu bina bu alana kurulamiyor.' };
  }
  if (!Number.isFinite(availableGold) || availableGold < Number(def.buildCostGold || 0)) {
    return { ok: false, message: 'Altin yetersiz.' };
  }

  parcel.buildingIds = dedupeStrings([...(parcel.buildingIds || []), def.id]);
  parcel.currentBuildingId = getPrimaryBuildingId(parcel.buildingIds);
  parcel.fill = inferFillFromAreaBuildings({
    maxBuildingsByFill: { full: parcel.maxVisibleBuildings || parcel.allowedBuildingIds.length || parcel.buildingIds.length },
    buildingPoolIds: parcel.allowedBuildingIds || [],
  }, parcel.buildingIds);
  parcel.fillLabel = CITY_AREA_FILL_LABELS[parcel.fill];
  parcel.state = recalcParcelStateAfterConstruction(parcel);
  parcel.overlayAsset = null;

  finalizeCityState(settlement, {
    sceneId: cityState.sceneId,
    artSetKey: cityState.artSetKey,
    historicalFactionId: cityState.historicalFactionId,
    tier: cityState.tier,
    role: cityState.role,
    occupancyRatio: cityState.occupancyRatio,
    parcels: cityState.parcels,
    infrastructure: cityState.infrastructure,
  });
  return {
    ok: true,
    message: `${getCityBuildingLabel(def.id)} kuruldu.`,
    cost: Number(def.buildCostGold || 0),
    buildingId: def.id,
  };
}
