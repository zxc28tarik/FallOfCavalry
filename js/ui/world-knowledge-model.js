export function isKnownWorldTile(level) {
  return level === 1 || level === 2;
}
export function isCurrentlyVisibleWorldTile(level) {
  return level === 2;
}
export function canShowLiveWorldActor(actorType, level) {
  return actorType === 'player' || isCurrentlyVisibleWorldTile(level);
}
