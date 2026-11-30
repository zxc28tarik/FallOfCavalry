/**
 * FallOfCavalry - HUD Manager
 * HUD elementlerini günceller
 */

import { safeClass, safeText, getEl } from '../utils.js';
import { TUTORIAL_HINTS, FACTIONS, GAME, WORLD } from '../constants.js';
import { getWorldHudModel } from './world-hud-model.js';
import { getBattleHudModel } from './battle-hud-model.js';
import { getActiveRegionModifiers } from '../systems/region-state.js';
import { getBuildingDef } from '../data/building-defs.js';

function mapBuildLabel(defId) {
  const key = String(defId || '').toLowerCase();
  if (key === 'wall') return 'Duvar';
  if (key === 'gatehouse') return 'Kapi';
  if (key === 'keep') return 'Keep';
  if (key === 'granary') return 'Ambar';
  const def = getBuildingDef(key);
  if (!def) return 'Yapi';
  return String(def.id || 'Yapi');
}

export function getHudControlLines(state) {
  if (!state || typeof state !== 'object') return '';
  if (state.mode !== 'map') return '';

  const mode = state.mapBuildMode && typeof state.mapBuildMode === 'object'
    ? state.mapBuildMode
    : null;

  if (mode?.active) {
    return `Kamera: Ok tuslari/WASD + ekran kenari | Shift: hizli kaydirma | Insa: ${mapBuildLabel(mode.defId)} | Sol tik: yerlestir | Sag tik: sil | 1-4/Tab: sec | B/Esc: cik`;
  }

  if (mode?.selectedBuildingId) {
    return `Kamera: Ok tuslari/WASD + ekran kenari | Shift: hizli kaydirma | Secili yapi var | B: insa modu`;
  }

  return 'Kamera: Ok tuslari/WASD + ekran kenari | Shift: hizli kaydirma | F: takip ac/kapa | M: harita | B: insa modu';
}

export class HUDManager {
  constructor(state) {
    this.state = state;
    this.elements = {};
    this.listenersBound = false;
    this.listenerHandlers = new Map();
    this.uiHandlers = new Map();
    this.menuActions = {
      onStart: null,
      onContinue: null,
      onQuitToMenu: null,
      onSettings: null,
      onCloseSettings: null,
      onVolumeChange: null,
      onHudHelp: null,
      onHudSettings: null,
      onHudCodex: null,
    };
    this.warnedKeys = new Set();
    this.transientHintTimer = null;
    this.transientHintRestore = null;
    this.worldHudFields = new Map();
    this.battleHudFields = new Map();
    this.lastBattleHudRefresh = -Infinity;
    this.lastWorldHudRefresh = -Infinity;

    this.setupElements();
    this.setupListeners();
  }

  warnOnce(key, message) {
    if (this.warnedKeys.has(key)) return;
    this.warnedKeys.add(key);
    console.warn(message);
  }

  setupElements() {
    this.elements = {
      hud: getEl('hud'),
      worldHud: getEl('worldHud', { silent: true }),
      battleLiveHud: getEl('battleLiveHud', { silent: true }),
      worldHudNotice: getEl('worldHudNotice', { silent: true }),
      worldHudPause: getEl('worldHudPause', { silent: true }),
      worldHudResume: getEl('worldHudResume', { silent: true }),
      worldHudGuide: getEl('worldHudGuide', { silent: true }),
      worldHudHelp: getEl('worldHudHelp', { silent: true }),
      worldHudSettings: getEl('worldHudSettings', { silent: true }),
      worldHudEvents: getEl('worldHudEvents', { silent: true }),
      hudFaction: getEl('hudFaction'),
      hudGold: getEl('hudGold'),
      hudArmy: getEl('hudArmy'),
      hudRenown: getEl('hudRenown'),
      hudDay: getEl('hudDay'),
      hudStats: getEl('hudStats'),
      hudEvent: getEl('hudEvent'),
      hudEventsBtn: getEl('hudEventsBtn', { silent: true }),
      hudControlLines: getEl('hudControlLines'),
      rosterPanel: getEl('rosterPanel'),
      rosterEnemy: getEl('rosterEnemy'),
      rosterWarning: getEl('rosterWarning'),
      rosterPlayerList: getEl('rosterPlayerList'),
      rosterEnemyList: getEl('rosterEnemyList'),
      uiPanel: getEl('uiPanel'),
      uiPanelTitle: getEl('uiPanelTitle'),
      uiPanelBody: getEl('uiPanelBody'),
      uiPanelFooter: getEl('uiPanelFooter'),
      pauseOverlay: getEl('pauseOverlay'),
      pauseOverlayTitle: getEl('pauseOverlayTitle'),
      pauseOverlayHint: getEl('pauseOverlayHint'),
      mainMenuOverlay: getEl('mainMenuOverlay') || getEl('menuOverlay'),
      menuBtnStart: getEl('menuBtnStart'),
      menuBtnContinue: getEl('menuBtnContinue'),
      menuBtnLoad: getEl('menuBtnLoad', { silent: true }),
      menuBtnSettings: getEl('menuBtnSettings'),
      mainMenuSettingsPanel: getEl('mainMenuSettingsPanel'),
      menuMasterVolume: getEl('menuMasterVolume', { silent: true }),
      menuBtnCloseSettings: getEl('menuBtnCloseSettings', { silent: true }),
      btnQuitToMenu: getEl('btnQuitToMenu'),
      helpBtn: getEl('helpBtn'),
      settingsBtn: getEl('settingsBtn'),
      codexBtn: getEl('codexBtn', { silent: true }),
    };
  }

  addStateListener(event, handler) {
    if (!this.state || typeof this.state.on !== 'function') return;
    if (this.listenerHandlers.has(event)) return;

    this.state.on(event, handler);
    this.listenerHandlers.set(event, handler);
  }

  setupListeners() {
    if (this.listenersBound) return;

    if (!this.state || typeof this.state.on !== 'function') {
      this.warnOnce('missing-state-on', '[HUD] State emitter unavailable; HUD listeners skipped');
      return;
    }

    this.addStateListener('player:gold:changed', ({ new: gold } = {}) => this.updateGold(gold));
    this.addStateListener('player:army:changed', ({ new: army } = {}) => this.updateArmy(army));
    this.addStateListener('player:renown:changed', ({ new: renown } = {}) => this.updateRenown(renown));
    this.addStateListener('day:advanced', (day) => this.updateDay(day));
    this.addStateListener('faction:selected', (faction) => this.updateFaction(faction));
    this.addStateListener('mode:changed', ({ new: mode } = {}) => this.updateVisibility(mode));

    if (this.elements.hudEventsBtn && !this.uiHandlers.has('hud-events-btn')) {
      this.addUIListener('hud-events-btn', this.elements.hudEventsBtn, 'click', () => {
        this.state?.emit?.('ui:events:toggle');
      });
    }

    this.listenersBound = true;
  }

  update() {
    this.updateGold(this.state?.player?.gold);
    this.updateArmy(this.state?.player?.army);
    this.updateRenown(this.state?.playerParty?.renown ?? this.state?.player?.renown);
    this.updateDay(this.state?.day);

    if (this.state?.selectedFaction) {
      this.updateFaction(this.state.selectedFaction);
    }

    this.updateWorldHud();
    this.updateBattleLiveHud();
    this.updateEncounterStats();
    this.updateEventLine();
    this.updateControlLines();
    this.updateRosterPanel();
    this.updateUiPanel();
  }

  updateBattleLiveHud(force = false) {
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

  setWorldHudVisible(visible) {
    safeClass(this.elements.worldHud, visible ? 'remove' : 'add', 'hidden');
    if (visible) this.updateWorldHud(true);
  }

  updateWorldHud(force = false) {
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

  syncWorldNotice(text) {
    const el = this.elements.worldHudNotice;
    if (!el) return;
    const next = String(text || '');
    if (el.textContent !== next) el.textContent = next;
    safeClass(el, next ? 'remove' : 'add', 'hidden');
  }

  updateGold(gold) { safeText(this.elements.hudGold, Math.floor(gold ?? 0)); }
  updateArmy(army) { safeText(this.elements.hudArmy, Math.floor(army ?? 0)); }
  updateRenown(renown) { safeText(this.elements.hudRenown, Math.floor(renown ?? 0)); }
  updateDay(day) { safeText(this.elements.hudDay, day ?? 0); }
  updateFaction(faction) { safeText(this.elements.hudFaction, faction?.name || '-'); }

  updateEncounterStats() {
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

  updateEventLine() {
    if (!this.elements.hudEvent) return;
    if (this.transientHintRestore) return;
    const message = this.state?.lastEventLog || this.state?.currentEventsSummary || this.state?.interactHint;
    this.syncWorldNotice(message);
    safeText(this.elements.hudEvent, message || '');
    safeClass(this.elements.hudEvent, message ? 'remove' : 'add', 'hidden');
  }

  updateControlLines() {
    if (!this.elements.hudControlLines) return;
    const text = getHudControlLines(this.state);
    safeText(this.elements.hudControlLines, text);
    safeClass(this.elements.hudControlLines, text ? 'remove' : 'add', 'hidden');
  }

  showTransientHint(text, ms = TUTORIAL_HINTS.COOLDOWN_MS) {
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

  updateVisibility(mode) {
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

  updateRosterPanel() {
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

  updateUiPanel() {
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

  show() { safeClass(this.elements.hud, 'remove', 'hidden'); }
  hide() { safeClass(this.elements.hud, 'add', 'hidden'); }

  addUIListener(key, target, event, handler) {
    if (!target || typeof target.addEventListener !== 'function') return;
    if (this.uiHandlers.has(key)) return;

    target.addEventListener(event, handler);
    this.uiHandlers.set(key, { target, event, handler });
  }

  setMenuHandlers({ onStart, onContinue, onLoad, onQuitToMenu, onSettings, onCloseSettings, onVolumeChange, onHudHelp, onHudSettings, onHudCodex, onHudPause, onHudResume, onHudEvents } = {}) {
    this.menuActions.onStart = typeof onStart === 'function' ? onStart : null;
    this.menuActions.onContinue = typeof onContinue === 'function' ? onContinue : null;
    this.menuActions.onLoad = typeof onLoad === 'function' ? onLoad : null;
    this.menuActions.onQuitToMenu = typeof onQuitToMenu === 'function' ? onQuitToMenu : null;
    this.menuActions.onSettings = typeof onSettings === 'function' ? onSettings : null;
    this.menuActions.onCloseSettings = typeof onCloseSettings === 'function' ? onCloseSettings : null;
    this.menuActions.onVolumeChange = typeof onVolumeChange === 'function' ? onVolumeChange : null;
    this.menuActions.onHudHelp = typeof onHudHelp === 'function' ? onHudHelp : null;
    this.menuActions.onHudSettings = typeof onHudSettings === 'function' ? onHudSettings : null;
    this.menuActions.onHudCodex = typeof onHudCodex === 'function' ? onHudCodex : null;

    this.addUIListener('menu:start', this.elements.menuBtnStart, 'click', () => this.menuActions.onStart?.());
    this.addUIListener('menu:continue', this.elements.menuBtnContinue, 'click', () => this.menuActions.onContinue?.());
    this.addUIListener('menu:load', this.elements.menuBtnLoad, 'click', () => this.menuActions.onLoad?.());
    this.addUIListener('menu:settings', this.elements.menuBtnSettings, 'click', () => this.menuActions.onSettings?.());
    // SettingsUI owns its controls; no second event binding.
    this.addUIListener('pause:quit', this.elements.btnQuitToMenu, 'click', () => this.menuActions.onQuitToMenu?.());

    this.addUIListener('hud:help', this.elements.helpBtn, 'click', () => this.menuActions.onHudHelp?.());
    this.addUIListener('hud:settings', this.elements.settingsBtn, 'click', () => this.menuActions.onHudSettings?.());
    this.addUIListener('hud:codex', this.elements.codexBtn, 'click', () => this.menuActions.onHudCodex?.());
    this.addUIListener('world:pause', this.elements.worldHudPause, 'click', () => onHudPause?.());
    this.addUIListener('world:resume', this.elements.worldHudResume, 'click', () => onHudResume?.());
    this.addUIListener('world:guide', this.elements.worldHudGuide, 'click', () => this.menuActions.onHudCodex?.());
    this.addUIListener('world:help', this.elements.worldHudHelp, 'click', () => this.menuActions.onHudHelp?.());
    this.addUIListener('world:settings', this.elements.worldHudSettings, 'click', () => this.menuActions.onHudSettings?.());
    this.addUIListener('world:events', this.elements.worldHudEvents, 'click', () => onHudEvents?.());
  }

  setMenuVisible(isVisible) {
    const visible = Boolean(isVisible);
    safeClass(this.elements.mainMenuOverlay, visible ? 'remove' : 'add', 'hidden');
    if (visible) {
      this.setWorldHudVisible(false);
      this.setPaused(false);
      this.elements.menuBtnStart?.focus?.();
    }
  }

  showMenu(isVisible) {
    this.setMenuVisible(isVisible);
  }

  setContinueEnabled(canContinue) {
    if (!this.elements.menuBtnContinue) return;
    this.elements.menuBtnContinue.disabled = !canContinue;
  }

  setSettingsVisible(isVisible) {
    safeClass(this.elements.mainMenuSettingsPanel, isVisible ? 'remove' : 'add', 'hidden');
    this.elements.menuBtnSettings?.setAttribute?.('aria-expanded', String(Boolean(isVisible)));
  }

  setPaused(isPaused) {
    const paused = Boolean(isPaused);
    safeClass(this.elements.pauseOverlay, paused ? 'remove' : 'add', 'hidden');

    if (paused) {
      safeText(this.elements.pauseOverlayTitle, 'DURAKLATILDI');
      safeText(this.elements.pauseOverlayHint, 'Devam etmek için Esc');
    }
  }

  destroy() {
    if (this.state && typeof this.state.off === 'function') {
      this.listenerHandlers.forEach((handler, event) => this.state.off(event, handler));
    }

    this.listenerHandlers.clear();
    this.uiHandlers.forEach(({ target, event, handler }) => {
      if (!target || typeof target.removeEventListener !== 'function') return;
      target.removeEventListener(event, handler);
    });
    this.uiHandlers.clear();
    this.listenersBound = false;
    if (this.transientHintTimer) {
      clearTimeout(this.transientHintTimer);
      this.transientHintTimer = null;
    }
    this.transientHintRestore = null;
  }
}

export default HUDManager;
