// Existing prototype starting roster; shared by creation and the start preview.
export const STARTING_ROSTER_COUNTS = Object.freeze({ infantry: 6, archer: 3 });

export function parseWorldSeed(value) {
  const text = String(value ?? '').trim();
  if (!/^\d+$/.test(text)) return null;
  const seed = Number(text);
  return Number.isSafeInteger(seed) && seed >= 1 && seed <= 2147483647 ? seed : null;
}

// Temporary procedural start: prefer an existing settlement owned by the chosen
// faction. Never create new geography or alter settlement ownership here.
export function chooseSettlementStart(mapData, factionId, isPassable = () => true) {
  const settlements = Array.isArray(mapData?.settlements) ? mapData.settlements : [];
  const valid = settlements.filter(s => Number.isInteger(s?.tx) && Number.isInteger(s?.ty)
    && s.tx >= 0 && s.ty >= 0 && s.tx < mapData.width && s.ty < mapData.height
    && mapData.terrain?.[s.ty * mapData.width + s.tx] > 0 && isPassable(s.tx, s.ty));
  const selected = valid.find(s => s.ownerFactionId === factionId) || valid[0];
  return selected ? { tx: selected.tx, ty: selected.ty, factionMatched: selected.ownerFactionId === factionId } : null;
}
