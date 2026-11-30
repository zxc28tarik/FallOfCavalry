// Presentation only. The campaign catalogue and game class IDs are unchanged.
const CLASS_LABELS = Object.freeze({
  infantry: 'Piyade',
  heavy_inf: 'Ağır piyade',
  archer: 'Okçu / menzilli',
  cavalry: 'Süvari',
  elite_cav: 'Seçkin süvari',
  siege: 'Kuşatma birliği',
});
export function getRecruitClassLabel(id) {
  return typeof id === 'string' && Object.prototype.hasOwnProperty.call(CLASS_LABELS,id)
    ? CLASS_LABELS[id] : 'Sınıf belirtilmemiş';
}
