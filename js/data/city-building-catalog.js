
import { CIVIC_TRADE_DEFS } from './city-buildings-civic-trade.js';
import { RESIDENTIAL_PRODUCTION_DEFS } from './city-buildings-residential-production.js';
import { INFRASTRUCTURE_DEFS } from './city-buildings-infrastructure.js';

export { CITY_ACCESS_TYPE, CITY_BUILDING_CATEGORY, CITY_SERVICE, CITY_SERVICE_LABELS } from './city-building-types.js';

const INFRASTRUCTURE_IDS = Object.freeze([
  'well',
  'fountain',
  'cistern',
  'aqueduct_channel',
  'paved_main_road',
  'side_road',
  'bridge_crossing',
  'drainage_line',
  'sewer_canal',
]);

const BUILDING_DEFS = Object.freeze([
  ...CIVIC_TRADE_DEFS,
  ...RESIDENTIAL_PRODUCTION_DEFS,
  ...INFRASTRUCTURE_DEFS,
]);

const BUILDING_INDEX = new Map(BUILDING_DEFS.map((def) => [def.id, def]));

export function listCityBuildingDefs() {
  return BUILDING_DEFS.map((def) => getCityBuildingDef(def.id));
}

export function getCityBuildingDef(id) {
  if (!id) return null;
  const def = BUILDING_INDEX.get(String(id));
  return def
    ? {
        ...def,
        bonuses: [...(def.bonuses || [])],
        penalties: [...(def.penalties || [])],
        services: [...(def.services || [])],
        compatibleSlotTags: [...(def.compatibleSlotTags || [])],
        synergyTags: [...(def.synergyTags || [])],
        factions: [...(def.factions || [])],
      }
    : null;
}

export function getCityBuildingLabel(id) {
  return getCityBuildingDef(id)?.name || String(id || 'Bina');
}

export function listCityBuildingsForService(serviceId) {
  return BUILDING_DEFS
    .filter((def) => Array.isArray(def.services) && def.services.includes(serviceId))
    .map((def) => getCityBuildingDef(def.id));
}

export function listInfrastructureBuildingIds() {
  return [...INFRASTRUCTURE_IDS];
}

export function isCityBuildingAllowedForFaction(def, factionId) {
  if (!def) return false;
  if (!Array.isArray(def.factions) || def.factions.length === 0) return true;
  return def.factions.includes(factionId);
}

export function isCityBuildingCompatibleWithSlot(def, slotTags = []) {
  if (!def) return false;
  const tags = Array.isArray(slotTags) ? slotTags : [];
  return (def.compatibleSlotTags || []).some((tag) => tags.includes(tag));
}
