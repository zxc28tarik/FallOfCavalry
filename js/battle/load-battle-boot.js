// Shared browser-only battle entry for the campaign and developer shortcuts.
let battleBootModule = null;

export async function getBattleBoot() {
  if (!battleBootModule) battleBootModule = await import('./BattleBoot.js');
  return battleBootModule;
}
