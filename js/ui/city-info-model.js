// Display known values only. A measured zero is distinct from missing data.
export function formatCityNumber(value, { percent = false } = {}) {
  if (!Number.isFinite(value) || value < 0) return '—';
  return percent ? '%' + Math.round(value * 100) : Math.floor(value).toLocaleString('tr-TR');
}

const SETTLEMENT_LABELS = new Map([
  ['city', 'Şehir'], ['town', 'Kasaba'], ['village', 'Köy'], ['fort', 'Kale'],
]);

// Missing or unsupported types are not inferred to be towns.
export function getSettlementTypeLabel(type) {
  return SETTLEMENT_LABELS.get(String(type ?? '').trim().toLowerCase()) ?? 'Tür bilinmiyor';
}


// Population and garrison are independently generated records. Their overlap is unspecified.
export function getCityPopulationInfo(settlement) {
  const count = value => Number.isSafeInteger(value) && value >= 0 ? value : null;
  return { population: count(settlement?.population), garrison: count(settlement?.garrison) };
}
