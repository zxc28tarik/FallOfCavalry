export const CITY_ACCESS_TYPE = Object.freeze({
  BUILDABLE: 'buildable',
  FIXED: 'fixed',
  UNLOCKED: 'unlocked',
  CULTURAL: 'cultural',
});

export const CITY_BUILDING_CATEGORY = Object.freeze({
  LANDMARK: 'landmark',
  GOVERNANCE: 'governance',
  TRADE: 'trade',
  LOGISTICS: 'logistics',
  MILITARY: 'military',
  HEALING: 'healing',
  HOUSING: 'housing',
  INDUSTRY: 'industry',
  FOOD: 'food',
  CULTURE: 'culture',
  INFRASTRUCTURE: 'infrastructure',
});

export const CITY_SERVICE = Object.freeze({
  TRADE: 'trade',
  RECRUIT: 'recruit',
  CONTRACTS: 'contracts',
  DIPLOMACY: 'diplomacy',
  HEALING: 'healing',
  TAX: 'tax',
});

export const CITY_SERVICE_LABELS = Object.freeze({
  [CITY_SERVICE.TRADE]: 'Ticaret',
  [CITY_SERVICE.RECRUIT]: 'Asker Toplama',
  [CITY_SERVICE.CONTRACTS]: 'Han Isleri',
  [CITY_SERVICE.DIPLOMACY]: 'Diplomasi ve Yazisma',
  [CITY_SERVICE.HEALING]: 'Saglik ve Iyilestirme',
  [CITY_SERVICE.TAX]: 'Vergi ve Idare',
});
