/**
 * FallOfCavalry - HUD Manager
 * HUD elementlerini günceller
 */

import { safeClass, safeText, getEl } from '../shared/dom-canvas.js';
import { TUTORIAL_HINTS } from '../constants.js';
import { getBuildingDef, MAP_BUILD_DEF_LABEL } from '../data/building-defs.js';
import { updateBattleLiveHud, setWorldHudVisible, updateWorldHud, syncWorldNotice, updateEncounterStats, updateEventLine, showTransientHint, updateVisibility, updateRosterPanel, updateUiPanel } from './hud-live-panels.js';

function mapBuildLabel(defId) {
  const key = String(defId || '').toLowerCase();
  if (Object.hasOwn(MAP_BUILD_DEF_LABEL, key)) return MAP_BUILD_DEF_LABEL[key];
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
    return updateBattleLiveHud.call(this, force);
  }

  setWorldHudVisible(visible) {
    return setWorldHudVisible.call(this, visible);
  }

  updateWorldHud(force = false) {
    return updateWorldHud.call(this, force);
  }

  syncWorldNotice(text) {
    return syncWorldNotice.call(this, text);
  }

  updateGold(gold) { safeText(this.elements.hudGold, Math.floor(gold ?? 0)); }
  updateArmy(army) { safeText(this.elements.hudArmy, Math.floor(army ?? 0)); }
  updateRenown(renown) { safeText(this.elements.hudRenown, Math.floor(renown ?? 0)); }
  updateDay(day) { safeText(this.elements.hudDay, day ?? 0); }
  updateFaction(faction) { safeText(this.elements.hudFaction, faction?.name || '-'); }

  updateEncounterStats() {
    return updateEncounterStats.call(this);
  }

  updateEventLine() {
    return updateEventLine.call(this);
  }

  updateControlLines() {
    if (!this.elements.hudControlLines) return;
    const text = getHudControlLines(this.state);
    safeText(this.elements.hudControlLines, text);
    safeClass(this.elements.hudControlLines, text ? 'remove' : 'add', 'hidden');
  }

  showTransientHint(text, ms = TUTORIAL_HINTS.COOLDOWN_MS) {
    return showTransientHint.call(this, text, ms);
  }

  updateVisibility(mode) {
    return updateVisibility.call(this, mode);
  }

  updateRosterPanel() {
    return updateRosterPanel.call(this);
  }

  updateUiPanel() {
    return updateUiPanel.call(this);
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
