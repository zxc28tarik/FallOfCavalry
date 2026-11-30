// Read only live campaign state; never fabricate historic dates, capacities or speeds.
const numeric = (v, digits = 0) => Number.isFinite(v) ? Number(v.toFixed(digits)).toLocaleString('tr-TR') : '—';

export function getWorldHudModel(state, { tileSize = 32, dayLength = 0 } = {}) {
  const party = state?.playerParty;
  const roster = Array.isArray(party?.roster) ? party.roster : null;
  const living = roster?.filter(unit => unit && typeof unit === 'object' && !Array.isArray(unit) &&
    unit.status !== 'dead' && (unit.hp == null || (Number.isFinite(unit.hp) && unit.hp > 0)));
  const tile = (x, y) => Number.isFinite(x) && Number.isFinite(y) && tileSize > 0
    ? `${Math.floor(x / tileSize)}, ${Math.floor(y / tileSize)}` : '—';
  const progress = Number.isFinite(state?.dayTimer) && dayLength > 0
    ? Math.min(100, Math.max(0, Math.floor(state.dayTimer / dayLength * 100))) : null;
  const moveLabels = { moving: 'Yolda', idle: 'Bekliyor', arrived: 'Ulaştı', blocked: 'Yol kapalı' };
  return {
    day: numeric(state?.day),
    progress,
    gold: numeric(party?.gold),
    army: living ? numeric(living.length) : '—',
    wounded: living ? numeric(living.filter(unit => unit.status === 'wounded').length) : '—',
    food: numeric(state?.supplies?.food, 1),
    morale: numeric(party?.morale),
    renown: numeric(party?.renown),
    region: state?.currentRegionName || state?.currentRegionId || 'Bölge bilinmiyor',
    position: tile(party?.x, party?.y),
    destination: party?.hasDestination ? tile(party.destX, party.destY) : 'Hedef yok',
    movement: state?.camp?.active ? 'Kampta' : (moveLabels[party?.moveState] || '—'),
  };
}
