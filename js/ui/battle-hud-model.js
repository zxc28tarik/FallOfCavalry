// Presentation only. The Canvas battle uses individual units, not persistent groups.
export const BATTLE_UI_LABELS = Object.freeze({
  hold: 'Konumu koru', focus: 'Odaklan', skirmish: 'Vur-kaç', retreat: 'Geri çekil',
  infantry: 'Piyade', archer: 'Okçu', cavalry: 'Süvari',
  steady: 'Dengeli', shaken: 'Sarsılmış', routing: 'Dağılıyor',
});
const alive = unit => Boolean(unit && !unit.dead && !unit._remove && unit.hp > 0);
const fmt = value => Number.isFinite(value) ? String(Math.max(0, Math.floor(value))) : '—';
const ratio = (value, max) => Number.isFinite(value) && Number.isFinite(max) && max > 0 ? fmt(value) + '/' + fmt(max) : '—';

export function getBattleHudModel(battle) {
  const players = Array.isArray(battle?.playerUnits) ? battle.playerUnits.filter(alive) : [];
  const enemies = Array.isArray(battle?.enemyUnits) ? battle.enemyUnits.filter(alive) : [];
  const selectionId = battle?.selection?.unitId;
  const selected = selectionId ? players.find(unit => unit.unitId === selectionId) : null;
  const targets = selectionId ? (selected ? [selected] : []) : players;
  const commands = new Set(targets.map(unit => unit.command || null));
  const command = commands.size === 1 ? [...commands][0] : null;
  const ranged = targets.filter(unit => unit.isRanged);
  const held = ranged.filter(unit => unit.holdFire).length;
  const active = battle?.phase === 'active';
  return {
    visible: Boolean(active && Array.isArray(battle?.playerUnits)),
    playerCount: fmt(players.length),
    enemyCount: fmt(enemies.length),
    playerOutside: Number.isFinite(battle?.hudInitialPlayerCount) ? fmt(battle.hudInitialPlayerCount - players.length) : '—',
    ammo: ratio(battle?.playerAmmo, battle?.playerAmmoStart),
    scope: selectionId ? (selected ? 'Seçili asker' : 'Seçim artık sahada değil') : 'Tüm dost askerler',
    selectedName: selected ? (selected.name || BATTLE_UI_LABELS[selected.class] || 'Asker') : '—',
    selectedType: selected ? (BATTLE_UI_LABELS[selected.class] || (selected.isRanged ? 'Menzilli' : 'Asker')) : '—',
    health: selected ? ratio(selected.hp, selected.maxHp) : '—',
    morale: selected ? ratio(selected.morale, selected.moraleMax) : '—',
    status: selected ? (BATTLE_UI_LABELS[selected.moraleState] || '—') : '—',
    commandText: commands.size > 1 ? 'Karışık' : (BATTLE_UI_LABELS[command] || '—'),
    activeCommand: command,
    holdFire: ranged.length > 0 && held === ranged.length,
    mixedHoldFire: held > 0 && held < ranged.length,
    holdFireAvailable: active && ranged.length > 0,
    commandsAvailable: active && targets.length > 0,
  };
}
