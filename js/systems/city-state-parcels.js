import { CITY_SERVICE, CITY_SERVICE_LABELS, getCityBuildingDef } from '../data/city-building-catalog.js';
import { getCitySceneDef } from '../data/city-scene-defs.js';
import { collectCityLayoutIssues } from './city-layout-validation.js';
import { CITY_PARCEL_STATE, CITY_AREA_FILL, CITY_AREA_FILL_LABELS, CITY_ROLE_LABELS, CITY_TIER_LABELS, SERVICE_REQUIREMENTS, asObject, clampTier, getHistoricalFactionId, getCurrentOwnerFactionId, inferBaseTier, getSpecialCityKey, getAreaFillForSettlement, inferFillFromAreaBuildings, buildAreaBuildingList, createInfrastructureState, getPrimaryBuildingId, dedupeStrings, cloneParcel, cloneInfrastructure } from './city-state-rules.js';

function getServiceSourceListFromParcels(parcels) {
  const services = {};
  Object.values(CITY_SERVICE).forEach((serviceId) => {
    services[serviceId] = {
      id: serviceId,
      label: CITY_SERVICE_LABELS[serviceId] || serviceId,
      available: false,
      sourceParcelIds: [],
      sourceBuildingIds: [],
      requiredBuildingIds: [...(SERVICE_REQUIREMENTS[serviceId] || [])],
    };
  });

  for (const parcel of parcels || []) {
    const buildingIds = dedupeStrings(parcel?.buildingIds || (parcel?.currentBuildingId ? [parcel.currentBuildingId] : []));
    for (const buildingId of buildingIds) {
      const def = getCityBuildingDef(buildingId);
      if (!def) continue;
      for (const serviceId of def.services || []) {
        const service = services[serviceId];
        if (!service) continue;
        service.available = true;
        service.sourceParcelIds.push(parcel.id);
        service.sourceBuildingIds.push(def.id);
      }
    }
  }

  Object.values(services).forEach((service) => {
    service.sourceParcelIds = dedupeStrings(service.sourceParcelIds);
    service.sourceBuildingIds = dedupeStrings(service.sourceBuildingIds);
    if (!service.available && Array.isArray(service.requiredBuildingIds)) {
      service.available = service.requiredBuildingIds.some((buildingId) => service.sourceBuildingIds.includes(buildingId));
    }
  });
  return services;
}

function validateCityParcels(scene, parcels) {
  const warnings = collectCityLayoutIssues(parcels);
  if (!scene?.baseImage) {
    warnings.push({
      code: 'base-scene-placeholder',
      message: 'Base scene gorseli yok. Yer tutucu arka plan kullaniliyor.',
    });
  }

  const areaIds = new Set((scene?.areas || scene?.slots || []).map((area) => area.id));
  for (const parcel of parcels || []) {
    if (!areaIds.has(parcel.id)) {
      warnings.push({
        code: 'unknown-area',
        parcelId: parcel.id,
        message: `Alan tanimi bulunamadi: ${parcel.id}`,
      });
    }
    if (
      (parcel.state === CITY_PARCEL_STATE.OCCUPIED || parcel.state === CITY_PARCEL_STATE.LANDMARK)
      && Array.isArray(parcel.buildingIds)
      && parcel.buildingIds.length
      && !parcel.overlayAsset
    ) {
      warnings.push({
        code: 'missing-overlay-art',
        parcelId: parcel.id,
        buildingId: parcel.buildingIds[0],
        message: `${parcel.label || parcel.id} icin overlay art yok. Etiket yer tutucusu kullaniliyor.`,
      });
    }
  }

  return warnings;
}

export function finalizeCityState(settlement, cityState) {
  const scene = getCitySceneDef(cityState.sceneId);
  const parcels = Array.isArray(cityState.parcels) ? cityState.parcels.map(cloneParcel) : [];
  const activeBuildings = dedupeStrings(parcels.flatMap((parcel) => parcel.buildingIds || []));
  const landmarks = dedupeStrings(
    parcels.flatMap((parcel) => (
      parcel.state === CITY_PARCEL_STATE.LANDMARK
        ? parcel.buildingIds || []
        : (parcel.buildingIds || []).filter((buildingId) => Boolean(getCityBuildingDef(buildingId)?.landmark))
    )),
  );
  const services = getServiceSourceListFromParcels(parcels);
  const warnings = validateCityParcels(scene, parcels);
  const tier = clampTier(cityState.tier, inferBaseTier(settlement));
  const occupancyRatio = Number(cityState.occupancyRatio ?? (tier >= 4 ? 0.9 : tier === 3 ? 0.7 : tier === 2 ? 0.5 : 0.3));
  const infrastructure = cloneInfrastructure(cityState.infrastructure || createInfrastructureState(settlement, tier));

  settlement.cityState = {
    version: 1,
    sceneId: cityState.sceneId,
    artSetKey: cityState.artSetKey,
    assetRoot: scene?.assetRoot || null,
    manifestPath: scene?.manifestPath || null,
    historicalFactionId: cityState.historicalFactionId,
    currentOwnerFactionId: getCurrentOwnerFactionId(settlement),
    specialCityKey: getSpecialCityKey(settlement),
    tier,
    tierLabel: CITY_TIER_LABELS[tier],
    role: cityState.role,
    roleLabel: CITY_ROLE_LABELS[cityState.role] || cityState.role,
    occupancyRatio,
    sceneTheme: scene?.theme || 'ottoman',
    sceneName: scene?.name || cityState.sceneId,
    baseImage: scene?.baseImage || null,
    parcels,
    activeBuildings,
    landmarks,
    services,
    infrastructure,
    validation: {
      warnings,
      warningCount: warnings.length,
      hasPlaceholderBase: warnings.some((warning) => warning.code === 'base-scene-placeholder'),
      hasPlaceholderOverlays: warnings.some((warning) => warning.code === 'missing-overlay-art'),
    },
  };
  return settlement.cityState;
}

function buildAreaParcel(area, settlement, context) {
  const fill = getAreaFillForSettlement(area, settlement, context);
  const buildingIds = buildAreaBuildingList(area, settlement, { ...context, fill });
  const currentBuildingId = getPrimaryBuildingId(buildingIds);
  const isPassive = area.buildDisabled && !buildingIds.length && area.areaKind !== 'inner_core';

  let state = CITY_PARCEL_STATE.EMPTY;
  if (area.stateKind === 'landmark' || area.areaKind === 'inner_core') state = CITY_PARCEL_STATE.LANDMARK;
  else if (area.stateKind === 'special' || isPassive) state = CITY_PARCEL_STATE.SPECIAL;
  else if (buildingIds.length) state = CITY_PARCEL_STATE.OCCUPIED;

  return {
    id: area.id,
    label: area.label,
    areaType: area.areaKind,
    state,
    fill,
    fillLabel: CITY_AREA_FILL_LABELS[fill],
    currentBuildingId,
    buildingIds,
    overlayAsset: null,
    allowedBuildingIds: dedupeStrings(area.buildingPoolIds || []),
    fixedBuildingIds: [...(area.fixedBuildingIds || [])],
    starterBuildingIds: [...(area.starterBuildingIds || [])],
    slotTags: [...(area.areaTags || [])],
    x: Number(area.x ?? 0),
    y: Number(area.y ?? 0),
    w: Number(area.w ?? 10),
    h: Number(area.h ?? 10),
    buildDisabled: Boolean(area.buildDisabled),
    maxVisibleBuildings: Number(area.maxBuildingsByFill?.full ?? area.buildingPoolIds?.length ?? buildingIds.length ?? 0),
    notes: [...(area.notes || [])],
  };
}

function buildParcelsForScene(settlement, scene, { tier, role }) {
  const areas = scene?.areas || scene?.slots || [];
  return areas.map((area) => buildAreaParcel(area, settlement, { tier, role }));
}

export function createBaseCityState(settlement, { role, tier, sceneId }) {
  const scene = getCitySceneDef(sceneId);
  const parcels = buildParcelsForScene(settlement, scene, { tier, role });
  return finalizeCityState(settlement, {
    sceneId,
    artSetKey: `${getHistoricalFactionId(settlement)}:city_areas`,
    historicalFactionId: getHistoricalFactionId(settlement),
    tier,
    role,
    occupancyRatio: tier >= 4 ? 0.9 : tier === 3 ? 0.7 : tier === 2 ? 0.5 : 0.3,
    parcels,
    infrastructure: createInfrastructureState(settlement, tier),
  });
}

export function normalizeSavedParcel(scene, rawParcel) {
  const source = asObject(rawParcel) || {};
  const area = (scene?.areas || scene?.slots || []).find((entry) => entry.id === source.id) || null;
  const buildingIds = dedupeStrings(
    Array.isArray(source.buildingIds)
      ? source.buildingIds
      : (typeof source.currentBuildingId === 'string' ? [source.currentBuildingId] : []),
  );
  const fill = String(source.fill || inferFillFromAreaBuildings(area, buildingIds));
  let state = String(source.state || CITY_PARCEL_STATE.EMPTY);
  if (area?.areaKind === 'inner_core') state = CITY_PARCEL_STATE.LANDMARK;
  else if (!buildingIds.length && Boolean(area?.buildDisabled)) state = CITY_PARCEL_STATE.SPECIAL;
  else if (!buildingIds.length && fill === CITY_AREA_FILL.EMPTY) state = CITY_PARCEL_STATE.EMPTY;
  else if (buildingIds.length && state !== CITY_PARCEL_STATE.LANDMARK) state = CITY_PARCEL_STATE.OCCUPIED;

  return {
    id: String(source.id || area?.id || `area_${Math.random().toString(36).slice(2, 8)}`),
    label: String(source.label || area?.label || source.id || 'Alan'),
    areaType: String(source.areaType || area?.areaKind || 'generic'),
    state,
    fill,
    fillLabel: CITY_AREA_FILL_LABELS[fill] || fill,
    currentBuildingId: typeof source.currentBuildingId === 'string' ? source.currentBuildingId : getPrimaryBuildingId(buildingIds),
    buildingIds,
    overlayAsset: typeof source.overlayAsset === 'string' ? source.overlayAsset : null,
    allowedBuildingIds: Array.isArray(source.allowedBuildingIds) && source.allowedBuildingIds.length
      ? source.allowedBuildingIds.map((entry) => String(entry))
      : [...(area?.buildingPoolIds || [])],
    fixedBuildingIds: Array.isArray(source.fixedBuildingIds) && source.fixedBuildingIds.length
      ? source.fixedBuildingIds.map((entry) => String(entry))
      : [...(area?.fixedBuildingIds || [])],
    starterBuildingIds: Array.isArray(source.starterBuildingIds) && source.starterBuildingIds.length
      ? source.starterBuildingIds.map((entry) => String(entry))
      : [...(area?.starterBuildingIds || [])],
    slotTags: Array.isArray(source.slotTags) && source.slotTags.length
      ? source.slotTags.map((entry) => String(entry))
      : [...(area?.areaTags || [])],
    x: Number.isFinite(source.x) ? Number(source.x) : Number(area?.x ?? 0),
    y: Number.isFinite(source.y) ? Number(source.y) : Number(area?.y ?? 0),
    w: Number.isFinite(source.w) ? Number(source.w) : Number(area?.w ?? 10),
    h: Number.isFinite(source.h) ? Number(source.h) : Number(area?.h ?? 10),
    buildDisabled: typeof source.buildDisabled === 'boolean' ? source.buildDisabled : Boolean(area?.buildDisabled),
    maxVisibleBuildings: Number.isFinite(source.maxVisibleBuildings)
      ? Number(source.maxVisibleBuildings)
      : Number(area?.maxBuildingsByFill?.full ?? area?.buildingPoolIds?.length ?? 0),
    notes: Array.isArray(source.notes) ? source.notes.map((entry) => String(entry)) : [...(area?.notes || [])],
  };
}
