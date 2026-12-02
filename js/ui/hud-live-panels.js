import { safeClass, safeText } from '../shared/dom-canvas.js';
import { TUTORIAL_HINTS, FACTIONS, GAME, WORLD } from '../constants.js';
import { getWorldHudModel } from './world-hud-model.js';
import { getBattleHudModel } from './battle-hud-model.js';
import { getActiveRegionModifiers } from '../systems/region-state.js';

export function updateBattleLiveHud(force = false) {
    const root = this.elements.battleLiveHud;
    if (!root) return;
    const battle = this.state?.mode === 'battle' ? this.state.battle : null;
    const active = battle?.phase === 'active' && Array.isArray(battle.playerUnits);
    safeClass(root, active ? 'remove' : 'add', 'hidden');
    if (!active) return;
    const now = globalThis.performance?.now?.() ?? Date.now();
    if (!force && now - this.lastBattleHudRefresh < 100) return;
    this.lastBattleHudRefresh = now;
    const model = getBattleHudModel(battle);
    for (const key of ['playerCount','enemyCount','playerOutside','ammo','scope','selectedName','selectedType','health','morale','status','commandText']) {
      if (!this.battleHudFields.has(key)) this.battleHudFields.set(key, root.querySelector('#battleLive' + key[0].toUpperCase() + key.slice(1)));
      const el = this.battleHudFields.get(key);
      if (el && el.textContent !== model[key]) el.textContent = model[key];
    }
}

export function setWorldHudVisible(visible) {
    safeClass(this.elements.worldHud, visible ? 'remove' : 'add', 'hidden');
    if (visible) this.updateWorldHud(true);
}

export function updateWorldHud(force = false) {
    if (!this.elements.worldHud || this.state?.mode !== 'map' || this.elements.worldHud.classList.contains('hidden')) return;
    const now = globalThis.performance?.now?.() ?? Date.now();
    if (!force && now - this.lastWorldHudRefresh < 100) return;
    this.lastWorldHudRefresh = now;
    const model = getWorldHudModel(this.state, { tileSize: WORLD.TILE_SIZE, dayLength: GAME.DAY_LENGTH_SEC });
    for (const [key, value] of Object.entries(model)) {
      if (key === 'progress') continue;
      if (!this.worldHudFields.has(key)) this.worldHudFields.set(key, this.elements.worldHud.querySelector('#worldHud' + key[0].toUpperCase() + key.slice(1)));
      const el = this.worldHudFields.get(key);
      const next = String(value);
      if (el && el.textContent !== next) el.textContent = next;
    }
    if (!this.worldHudFields.has('progress')) this.worldHudFields.set('progress', this.elements.worldHud.querySelector('#worldHudDayProgress'));
    const progress = this.worldHudFields.get('progress');
    if (progress) {
      progress.hidden = model.progress === null;
      if (model.progress !== null && progress.value !== model.progress) progress.value = model.progress;
    }
}

export function syncWorldNotice(text) {
    const el = this.elements.worldHudNotice;
    if (!el) return;
    const next = String(text || '');
    if (el.textContent !== next) el.textContent = next;
    safeClass(el, next ? 'remove' : 'add', 'hidden');
}

export function updateEncounterStats() {
    if (!this.elements.hudStats) return;
    const gold = Math.floor(this.state?.playerParty?.gold ?? 0);
    const xp = Math.floor(this.state?.playerParty?.xp ?? 0);
    const morale = Math.floor(this.state?.playerParty?.morale ?? 0);
    const renown = Math.floor(this.state?.playerParty?.renown ?? this.state?.player?.renown ?? 0);
    const units = this.state?.playerParty?.roster ?? [];
    const totalUnits = units.filter((unit) => Math.floor(unit?.hp ?? 0) > 0 && unit?.status !== 'dead').length;
    const wounded = units.filter((unit) => unit?.status === 'wounded').length;
    const weather = this.state?.weatherState || {};
    const weatherText = weather.type ? `  Weather: ${weather.type} / ${weather.timeOfDay || 'DAY'}` : '';
    const warState = this.state?.warState;
    const activeWars = Array.isArray(warState?.wars) ? warState.wars.filter((w) => w?.active !== false) : [];
    const playerWars = activeWars.filter((w) => w?.aId === 'player' || w?.bId === 'player')
      .map((w) => {
        const enemy = w.aId === 'player' ? w.bId : w.aId;
        const faction = (FACTIONS || []).find((f) => f.id === enemy);
        return `${faction?.name || enemy}`;
      });
    const warsText = `  Wars: ${activeWars.length}${playerWars.length ? ` (Player vs ${playerWars.join(', ')})` : ''}`;
    const crisisText = `  Global Crisis: ${warState?.crisisActive ? 'Active' : 'Calm'}`;
    const cityCtx = this.state?.currentCityFactionContext;
    const cityLine = cityCtx
      ? `  Owner: ${cityCtx.ownerFactionName} (REL:${Math.floor(cityCtx.relation)}, ${cityCtx.stance})`
      : '';
    const regionName = this.state?.currentRegionName || this.state?.currentRegionId || '-';
    const regionMods = getActiveRegionModifiers(this.state?.regionState, this.state?.currentRegionId, this.state?.day)
      .map((entry) => String(entry.id || '').replaceAll('_', ' '))
      .map((label) => label.charAt(0).toUpperCase() + label.slice(1));
    const regionLine = `  Region: ${regionName}${regionMods.length ? ` [${regionMods.join(' / ')}]` : ''}`;
    safeText(this.elements.hudStats, `Day:${Math.floor(this.state?.day ?? 1)}  Gold: ${gold}  XP: ${xp}  Renown: ${renown}  Morale: ${morale}  Units: ${totalUnits}  Wounded: ${wounded}${weatherText}${warsText}${crisisText}${cityLine}${regionLine}`);
}

export function updateEventLine() {
    if (!this.elements.hudEvent) return;
    if (this.transientHintRestore) return;
    const message = this.state?.lastEventLog || this.state?.currentEventsSummary || this.state?.interactHint;
    this.syncWorldNotice(message);
    safeText(this.elements.hudEvent, message || '');
    safeClass(this.elements.hudEvent, message ? 'remove' : 'add', 'hidden');
}

export function showTransientHint(text, ms = TUTORIAL_HINTS.COOLDOWN_MS) {
    const hintText = typeof text === 'string' ? text.trim() : '';
    if (!hintText) return false;
    const el = this.elements?.hudEvent;
    if (!el) {
      this.warnOnce('hud:hint-fallback', `[HUD] ${hintText}`);
      return false;
    }

    if (this.transientHintTimer) {
      clearTimeout(this.transientHintTimer);
      this.transientHintTimer = null;
    }

    this.transientHintRestore = this.transientHintRestore || {
      text: this.state?.lastEventLog || this.state?.interactHint || '',
      hidden: el.classList?.contains('hidden') ?? true,
    };

    this.syncWorldNotice(hintText);
    safeText(el, hintText);
    safeClass(el, 'remove', 'hidden');

    const duration = Number.isFinite(ms) ? Math.max(250, Math.floor(ms)) : TUTORIAL_HINTS.COOLDOWN_MS;
    this.transientHintTimer = setTimeout(() => {
      const restore = this.transientHintRestore || { text: '', hidden: true };
      this.transientHintRestore = null;
      this.updateEventLine();
      safeText(el, restore.text || '');
      safeClass(el, (restore.text || '').length > 0 ? 'remove' : 'add', 'hidden');
    }, duration);

    return true;
}

export function updateVisibility(mode) {
    if (!this.elements.hud) return;
    safeClass(this.elements.hud, mode === 'start' ? 'add' : 'remove', 'hidden');
    this.setWorldHudVisible(mode === 'map');
    this.updateBattleLiveHud(true);
    const battleDeploySelection = mode === 'battle' && this.state?.battle?.phase === 'deploy' && this.state?.battle?.deployStep === 'selection';
    safeClass(this.elements.rosterPanel, battleDeploySelection ? 'remove' : 'add', 'hidden');
    const panelMode = mode === 'city' || mode === 'encounter' || (mode === 'battle' && this.state?.battle?.phase === 'result') || Boolean(this.state?.saveLoadOpen);
    safeClass(this.elements.uiPanel, panelMode ? 'remove' : 'add', 'hidden');
    this.updateRosterPanel();
    this.updateUiPanel();
}

export function updateRosterPanel() {
    if (!this.elements.rosterPanel) return;

    const mode = this.state?.mode;
    const battleDeploySelection = mode === 'battle' && this.state?.battle?.phase === 'deploy' && this.state?.battle?.deployStep === 'selection';
    safeClass(this.elements.rosterPanel, battleDeploySelection ? 'remove' : 'add', 'hidden');
    if (!battleDeploySelection) return;

    const enemyId = this.state?.battle?.enemyId ?? this.state?.encounter?.enemyId ?? 'unknown';
    const selected = Number.isFinite(this.state?.rosterSelectedCount) ? this.state.rosterSelectedCount : 0;
    const maxDeploy = Number.isFinite(this.state?.battle?.maxDeploy) ? this.state.battle.maxDeploy : 0;
    safeText(this.elements.rosterEnemy, `Battle Prep vs ${enemyId}  |  Selected ${selected}/${maxDeploy}`);
    safeText(this.elements.rosterWarning, this.state?.battle?.warning || '');

    if (this.elements.rosterPlayerList) {
      const roster = Array.isArray(this.state?.playerRoster) ? this.state.playerRoster : [];
      const cursorIndex = Number.isFinite(this.state?.rosterCursorIndex) ? this.state.rosterCursorIndex : -1;
      const playerRows = roster.map((unit, idx) => {
        const marker = idx === cursorIndex ? '>' : ' ';
        const selected = unit?.selected ? '[x]' : '[ ]';
        const statusTag = unit?.status === 'wounded' ? ' (W)' : '';
        return `${marker} ${selected} ${unit?.name ?? 'Unit'}${statusTag} [${unit?.class ?? 'unit'}] HP ${Math.max(0, Math.floor(unit?.hp ?? 0))}/${Math.max(1, Math.floor(unit?.maxHp ?? unit?.hp ?? 1))}`;
      });
      safeText(this.elements.rosterPlayerList, playerRows.join('\n'));
    }

    if (this.elements.rosterEnemyList) {
      const roster = Array.isArray(this.state?.enemyRoster) ? this.state.enemyRoster : [];
      const enemyRows = roster.map((unit) => {
        return `${unit?.name ?? 'Unit'} [${unit?.class ?? 'unit'}] HP ${Math.max(0, Math.floor(unit?.hp ?? 0))}/${Math.max(1, Math.floor(unit?.maxHp ?? unit?.hp ?? 1))}`;
      });
      safeText(this.elements.rosterEnemyList, enemyRows.join('\n'));
    }
}

export function updateUiPanel() {
    if (!this.elements.uiPanel) return;
    const mode = this.state?.mode;
    const panelData = this.state?.uiPanel;
    const visible = (mode === 'city' || mode === 'encounter' || (mode === 'battle' && this.state?.battle?.phase === 'result') || Boolean(this.state?.saveLoadOpen)) && panelData;
    safeClass(this.elements.uiPanel, visible ? 'remove' : 'add', 'hidden');
    if (!visible) return;
    safeText(this.elements.uiPanelTitle, panelData.title || 'Panel');
    safeText(this.elements.uiPanelBody, panelData.body || '');
    safeText(this.elements.uiPanelFooter, panelData.footer || '');
}
