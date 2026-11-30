// Display known values only. A measured zero is distinct from missing data.
export function formatCityNumber(value, { percent = false } = {}) {
  if (!Number.isFinite(value) || value < 0) return '—';
  return percent ? '%' + Math.round(value * 100) : Math.floor(value).toLocaleString('tr-TR');
}
