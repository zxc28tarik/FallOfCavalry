// Validate presentation geometry without altering approved area layout or saved buildings.
export function isValidCityHotspotRect(rect) {
  if (!rect || ![rect.x, rect.y, rect.w, rect.h].every(Number.isFinite)) return false;
  return rect.x >= 0 && rect.y >= 0 && rect.w > 0 && rect.h > 0 &&
    rect.x + rect.w <= 100 && rect.y + rect.h <= 100;
}

export function resolveCityHotspotRect(parcel, area) {
  const source = isValidCityHotspotRect(parcel) ? parcel : isValidCityHotspotRect(area) ? area : null;
  return source ? { x: source.x, y: source.y, w: source.w, h: source.h } : null;
}

export function collectCityLayoutIssues(parcels = []) {
  const issues = [];
  const seen = new Set();
  for (const parcel of parcels) {
    if (!parcel || !isValidCityHotspotRect(parcel)) {
      issues.push({ code: 'invalid-hotspot-rect', parcelId: parcel?.id ?? null, message: 'Alan geometrisi geçersiz.' });
    }
    if (!parcel?.id) {
      issues.push({ code: 'missing-area-id', parcelId: null, message: 'Alan kimliği eksik.' });
    } else if (seen.has(parcel.id)) {
      issues.push({ code: 'duplicate-area-id', parcelId: parcel.id, message: 'Alan kimliği yineleniyor.' });
    }
    if (parcel?.id) seen.add(parcel.id);
  }
  return issues;
}
