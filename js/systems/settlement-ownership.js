// Current settlement ownership is distinct from historical art identity or private property.
export function getRecordedSettlementOwner(settlement) {
  const owner = settlement?.ownerFactionId || settlement?.owner;
  return typeof owner === 'string' && owner.trim() ? owner : null;
}
