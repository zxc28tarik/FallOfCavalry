import * as CONST from '../constants.js';
import { CITY_SERVICE, getCityBuildingDef, listInfrastructureBuildingIds } from '../data/city-building-catalog.js';
import { getRecordedSettlementOwner } from './settlement-ownership.js';

export const CITY_PARCEL_STATE = Object.freeze({
  EMPTY: 'empty',
  OCCUPIED: 'occupied',
  LOCKED: 'locked',
  SPECIAL: 'special',
  LANDMARK: 'landmark',
});

export const CITY_AREA_FILL = Object.freeze({
  EMPTY: 'empty',
  LOW: 'low',
  HALF: 'half',
  FULL: 'full',
});

export const CITY_AREA_FILL_LABELS = Object.freeze({
  [CITY_AREA_FILL.EMPTY]: 'Bos',
  [CITY_AREA_FILL.LOW]: 'Az Dolu',
  [CITY_AREA_FILL.HALF]: 'Yari Dolu',
  [CITY_AREA_FILL.FULL]: 'Tam Dolu',
});

export const CITY_ROLE = Object.freeze({
  CAPITAL: 'capital',
  TRADE: 'trade',
  MILITARY: 'military',
  PRODUCTION: 'production',
  FRONTIER: 'frontier',
  AGRARIAN: 'agrarian',
  PORT: 'port',
});

export const CITY_ROLE_LABELS = Object.freeze({
  [CITY_ROLE.CAPITAL]: 'Baskent',
  [CITY_ROLE.TRADE]: 'Ticaret Sehri',
  [CITY_ROLE.MILITARY]: 'Askeri Sehir',
  [CITY_ROLE.PRODUCTION]: 'Uretim Sehri',
  [CITY_ROLE.FRONTIER]: 'Sinir Sehri',
  [CITY_ROLE.AGRARIAN]: 'Tarim Sehri',
  [CITY_ROLE.PORT]: 'Liman Sehri',
});

export const CITY_TIER_LABELS = Object.freeze({
  1: 'Seviye I',
  2: 'Seviye II',
  3: 'Seviye III',
  4: 'Seviye IV',
});

export const SERVICE_REQUIREMENTS = Object.freeze({
  [CITY_SERVICE.TRADE]: Object.freeze(['bazaar_market', 'bedesten', 'guild_hall', 'customs_office']),
  [CITY_SERVICE.RECRUIT]: Object.freeze(['barracks']),
  [CITY_SERVICE.CONTRACTS]: Object.freeze(['han', 'merchant_han', 'caravanserai']),
  [CITY_SERVICE.DIPLOMACY]: Object.freeze(['reisulkuttab_office']),
  [CITY_SERVICE.HEALING]: Object.freeze(['darussifa', 'great_hammam', 'pharmacy']),
  [CITY_SERVICE.TAX]: Object.freeze(['defterhane_amire', 'customs_office']),
});

const ROLE_ROTATION = Object.freeze([
  CITY_ROLE.TRADE,
  CITY_ROLE.PRODUCTION,
  CITY_ROLE.MILITARY,
  CITY_ROLE.FRONTIER,
  CITY_ROLE.AGRARIAN,
  CITY_ROLE.PORT,
]);

export function asObject(value) {
  return value && typeof value === 'object' && !Array.isArray(value) ? value : null;
}

export function clampTier(rawTier, fallback = 1) {
  const n = Number(rawTier);
  if (!Number.isFinite(n)) return fallback;
  return Math.max(1, Math.min(4, Math.floor(n)));
}

function clampFillLevel(level) {
  return Math.max(0, Math.min(3, Math.floor(Number(level) || 0)));
}

function fillIdFromLevel(level) {
  const normalized = clampFillLevel(level);
  if (normalized >= 3) return CITY_AREA_FILL.FULL;
  if (normalized === 2) return CITY_AREA_FILL.HALF;
  if (normalized === 1) return CITY_AREA_FILL.LOW;
  return CITY_AREA_FILL.EMPTY;
}

export function getHistoricalFactionId(settlement) {
  return String(
    settlement?.historicalFactionId
    || settlement?.artFactionId
    || settlement?.owner
    || settlement?.ownerFactionId
    || CONST.FACTION.ID.OTTOMAN,
  );
}

export function getCurrentOwnerFactionId(settlement) {
  return getRecordedSettlementOwner(settlement);
}

function hashString(input) {
  const text = String(input || '');
  let hash = 2166136261;
  for (let i = 0; i < text.length; i += 1) {
    hash ^= text.charCodeAt(i);
    hash = Math.imul(hash, 16777619);
  }
  return hash >>> 0;
}

function rotateList(items, offset = 0) {
  const source = Array.isArray(items) ? [...items] : [];
  if (!source.length) return source;
  const shift = ((offset % source.length) + source.length) % source.length;
  return source.slice(shift).concat(source.slice(0, shift));
}

export function inferBaseTier(settlement) {
  const type = String(settlement?.type || '').toLowerCase();
  if (type === CONST.SETTLEMENT.TYPE.CITY) return 3;
  if (type === CONST.SETTLEMENT.TYPE.TOWN) return 2;
  if (type === CONST.SETTLEMENT.TYPE.FORT) return 2;
  return 1;
}

export function inferRoleForSettlement(settlement, index = 0) {
  const type = String(settlement?.type || '').toLowerCase();
  if (type === CONST.SETTLEMENT.TYPE.FORT) return CITY_ROLE.MILITARY;
  if (type === CONST.SETTLEMENT.TYPE.VILLAGE) return CITY_ROLE.AGRARIAN;
  const owner = getHistoricalFactionId(settlement);
  const hashed = hashString(`${owner}:${settlement?.name || settlement?.id || index}`);
  return ROLE_ROTATION[hashed % ROLE_ROTATION.length] || CITY_ROLE.TRADE;
}

export function inferTierForSettlement(settlement, role) {
  const type = String(settlement?.type || '').toLowerCase();
  const base = inferBaseTier(settlement);
  if (role === CITY_ROLE.CAPITAL) return 4;
  if (role === CITY_ROLE.PORT || role === CITY_ROLE.TRADE) return Math.min(4, base + 1);
  if (type === CONST.SETTLEMENT.TYPE.VILLAGE) return 1;
  return base;
}

export function getSpecialCityKey(settlement) {
  const name = String(settlement?.name || '').toLowerCase();
  if (name.includes('istanbul')) return 'istanbul';
  return null;
}

function getAreaBaseFillLevel(areaKind, tier) {
  switch (String(areaKind || '')) {
    case 'trade':
      return tier <= 1 ? 0 : tier === 2 ? 1 : tier === 3 ? 2 : 3;
    case 'caravan':
      return tier <= 1 ? 0 : tier === 2 ? 1 : tier === 3 ? 2 : 3;
    case 'housing':
      return tier <= 1 ? 1 : tier === 2 ? 2 : 3;
    case 'health':
      return tier <= 1 ? 0 : tier === 2 ? 1 : tier === 3 ? 2 : 3;
    case 'production':
      return tier <= 1 ? 0 : tier === 2 ? 1 : tier === 3 ? 2 : 3;
    case 'food':
      return tier <= 1 ? 1 : tier === 2 ? 2 : 3;
    case 'culture':
      return tier <= 1 ? 0 : tier === 2 ? 1 : tier === 3 ? 2 : 3;
    case 'military':
      return 0;
    case 'port':
      return 0;
    default:
      return 0;
  }
}

function getAreaRoleModifier(areaKind, role) {
  switch (String(areaKind || '')) {
    case 'trade':
      if (role === CITY_ROLE.CAPITAL || role === CITY_ROLE.TRADE || role === CITY_ROLE.PORT) return 1;
      return 0;
    case 'caravan':
      if (role === CITY_ROLE.TRADE || role === CITY_ROLE.FRONTIER || role === CITY_ROLE.CAPITAL) return 1;
      return 0;
    case 'housing':
      if (role === CITY_ROLE.CAPITAL) return 1;
      return 0;
    case 'health':
      if (role === CITY_ROLE.CAPITAL) return 1;
      return 0;
    case 'production':
      if (role === CITY_ROLE.PRODUCTION || role === CITY_ROLE.FRONTIER) return 1;
      return 0;
    case 'food':
      if (role === CITY_ROLE.AGRARIAN || role === CITY_ROLE.CAPITAL) return 1;
      return 0;
    case 'culture':
      if (role === CITY_ROLE.CAPITAL || role === CITY_ROLE.TRADE) return 1;
      return 0;
    default:
      return 0;
  }
}

export function getAreaFillForSettlement(area, settlement, { tier, role }) {
  if (area?.areaKind === 'inner_core') return CITY_AREA_FILL.FULL;
  if (area?.areaKind === 'military' || area?.areaKind === 'port') return CITY_AREA_FILL.EMPTY;

  if (getSpecialCityKey(settlement) === 'istanbul') {
    return CITY_AREA_FILL.FULL;
  }

  const base = getAreaBaseFillLevel(area?.areaKind, tier);
  const modifier = getAreaRoleModifier(area?.areaKind, role);
  const jitter = (hashString(`${settlement?.name || settlement?.id}:${area?.id}`) % 3) - 1;
  return fillIdFromLevel(base + modifier + jitter);
}

export function inferFillFromAreaBuildings(area, buildingIds = []) {
  const count = Array.isArray(buildingIds) ? buildingIds.length : 0;
  // The full visual variant is not the size of the catalogue pool.
  const visualCap = Number(area?.maxBuildingsByFill?.full);
  const fullCap = Number.isFinite(visualCap) && visualCap > 0
    ? visualCap
    : Math.max(Number(area?.buildingPoolIds?.length ?? 0), 1);
  if (count <= 0) return CITY_AREA_FILL.EMPTY;
  if (count >= fullCap) return CITY_AREA_FILL.FULL;
  if (count >= Math.ceil(fullCap * 0.5)) return CITY_AREA_FILL.HALF;
  return CITY_AREA_FILL.LOW;
}

export function buildAreaBuildingList(area, settlement, { fill, tier, role }) {
  const fixed = [...(area?.fixedBuildingIds || [])];
  if (fixed.length) return fixed;

  if (area?.buildDisabled) return [];
  if (fill === CITY_AREA_FILL.EMPTY) return [];

  if (getSpecialCityKey(settlement) === 'istanbul' && area?.id === 'production_area') {
    return ['blacksmith', 'carpenter', 'tannery', 'soapworks', 'paper_mill'];
  }

  const starter = [...(area?.starterBuildingIds || [])];
  const maxBuildings = Math.max(0, Number(area?.maxBuildingsByFill?.[fill] ?? 0));
  const selected = starter.slice(0, maxBuildings);
  const candidates = (area?.buildingPoolIds || []).filter((buildingId) => !selected.includes(buildingId));
  const rotatedCandidates = rotateList(candidates, hashString(`${settlement?.name || settlement?.id}:${area?.id}:${role}:${tier}`));
  const remainingCount = Math.max(0, maxBuildings - selected.length);
  return selected.concat(rotatedCandidates.slice(0, remainingCount));
}

export function createInfrastructureState(settlement, tier) {
  const availableBuildingIds = listInfrastructureBuildingIds();
  const population = Math.max(0, Number(settlement?.population ?? 0));
  const needScore = Math.max(1, Math.ceil(population / 5000) + Math.max(0, tier - 1));
  const rotated = rotateList(availableBuildingIds, hashString(`${settlement?.name || settlement?.id}:infrastructure`));
  const installedCount = Math.min(rotated.length, needScore);
  const installedBuildingIds = rotated.slice(0, installedCount);
  return {
    managerLabel: 'Sehir Kethudasi',
    visibleInScene: false,
    population,
    needScore,
    installedBuildingIds,
    availableBuildingIds,
    notes: [
      'Altyapi hizmetleri buyuk bina olarak gorunmez.',
      'Nufus arttikca Kethuda uzerinden yeni altyapi ihtiyaci dogar.',
    ],
  };
}

export function getPrimaryBuildingId(buildingIds = []) {
  const firstServiceBuilding = (buildingIds || []).find((buildingId) => Boolean(getCityBuildingDef(buildingId)?.primaryService));
  return firstServiceBuilding || buildingIds?.[0] || null;
}

export function dedupeStrings(values = []) {
  return [...new Set((values || []).map((value) => String(value)))];
}

export function cloneParcel(parcel) {
  return {
    ...parcel,
    allowedBuildingIds: [...(parcel.allowedBuildingIds || [])],
    slotTags: [...(parcel.slotTags || [])],
    warnings: Array.isArray(parcel.warnings) ? [...parcel.warnings] : [],
    notes: Array.isArray(parcel.notes) ? [...parcel.notes] : [],
    buildingIds: [...(parcel.buildingIds || [])],
    fixedBuildingIds: [...(parcel.fixedBuildingIds || [])],
    starterBuildingIds: [...(parcel.starterBuildingIds || [])],
  };
}

export function cloneInfrastructure(infrastructure) {
  const source = asObject(infrastructure) || {};
  return {
    managerLabel: String(source.managerLabel || 'Sehir Kethudasi'),
    visibleInScene: false,
    population: Math.max(0, Number(source.population ?? 0)),
    needScore: Math.max(0, Number(source.needScore ?? 0)),
    installedBuildingIds: dedupeStrings(source.installedBuildingIds || []),
    availableBuildingIds: dedupeStrings(source.availableBuildingIds || []),
    notes: Array.isArray(source.notes) ? source.notes.map((entry) => String(entry)) : [],
  };
}
