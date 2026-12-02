/**
 * UIManager — Phase 9B
 * Handles DOM setup, event listener wiring, and UI component initialization.
 */

import * as utils from '../utils.js';
import * as CONST from '../constants.js';
import { computeWeatherForDay } from '../systems/weather.js';
import { setWeatherState } from '../rendering/weather-layer.js';
import { setupDOMReferences, setupEventListeners, setupMenuActions, setupCanvas } from './ui-dom.js';
import { setupSettingsUI, setupWorldMapOverlay, isWorldMapVisible, toggleWorldMapOverlay, refreshWorldMapOverlay, setupCampUI, setupAccountingUI, setupPoiUI, isInformationOverlayOpen, toggleHelpOverlay, setupHelpOverlay, getCampDisplayInfo, toggleCampMode, closeAccountingModal } from './ui-components.js';

// ─── Module-level helpers (Phase 11B) ────────────────────────────────────────

function formatBuildTimestamp(isoString) {
  if (!isoString) return '';
  const date = new Date(isoString);
  if (Number.isNaN(date.getTime())) return '';
  const yyyy = date.getFullYear();
  const mm = String(date.getMonth() + 1).padStart(2, '0');
  const dd = String(date.getDate()).padStart(2, '0');
  const hh = String(date.getHours()).padStart(2, '0');
  const min = String(date.getMinutes()).padStart(2, '0');
  return `${yyyy}-${mm}-${dd} ${hh}:${min}`;
}

function chooseTutorialHint({ state, mode, nearSettlement, nearPoi, inCamp, inBattleDeploy, inBattleFight, inEncounter }) {
  if (!state || typeof state !== 'object') return null;
  const tutorial = state.tutorial && typeof state.tutorial === 'object' ? state.tutorial : null;
  if (!tutorial?.enabled) return null;

  const day = Number(state.day ?? 1);
  const timeSec = Number(state.timeSec ?? 0);
  const outOfDayWindow = day > CONST.TUTORIAL_HINTS.MAX_DAYS;
  const outOfTimeWindow = Number.isFinite(timeSec) && timeSec > CONST.TUTORIAL_HINTS.MAX_REALTIME_SEC;
  if (outOfDayWindow && outOfTimeWindow) return null;

  const now = Date.now();
  const lastShownAt = Number(tutorial.lastShownAt ?? 0);
  if (Number.isFinite(lastShownAt) && (now - lastShownAt) < CONST.TUTORIAL_HINTS.COOLDOWN_MS) return null;

  const shown = tutorial.shown && typeof tutorial.shown === 'object' ? tutorial.shown : {};
  const candidates = [
    inEncounter ? 'encounter' : null,
    inBattleDeploy ? 'battleDeploy' : null,
    inBattleFight ? 'battleCmd' : null,
    nearSettlement ? 'city' : null,
    nearPoi ? 'poi' : null,
    inCamp ? 'camp' : null,
    mode === 'map' ? 'movement' : null,
  ].filter(Boolean);

  const key = candidates
    .filter((candidate) => !shown[candidate] && CONST.HINT_TEXT[candidate])
    .sort((a, b) => (CONST.TUTORIAL_HINTS.PRIORITY[b] ?? 0) - (CONST.TUTORIAL_HINTS.PRIORITY[a] ?? 0))[0];

  if (!key) return null;
  return { key, text: CONST.HINT_TEXT[key] };
}

export class UIManager {
  constructor(gameState) {
    this.state = gameState;
    this.game = null;
    this.campUI = null;
    this.accountingUI = null;
    this.settingsUI = null;
    this.codexUI = null;
    this.poiUI = null;
    this.worldMapOverlay = null;
    this.helpOverlayVisible = false;
    this.listenersBound = false;
    this.weatherState = { type: 'CLEAR', timeOfDay: 'DAY' };
  }

  init(game) {
    this.game = game;
  }

  update(_dt) {
    // UI update logic - extended in future phases
  }

  // ─── Phase 9B: DOM + event setup ─────────────────────────────────────────────

  setupDOMReferences() {
    return setupDOMReferences.call(this);
  }

  setupEventListeners() {
    return setupEventListeners.call(this);
  }

  setupMenuActions() {
    return setupMenuActions.call(this);
  }

  setupSettingsUI() {
    return setupSettingsUI.call(this);
  }

  setupWorldMapOverlay() {
    return setupWorldMapOverlay.call(this);
  }

  isWorldMapVisible() {
    return isWorldMapVisible.call(this);
  }

  toggleWorldMapOverlay(force = null) {
    return toggleWorldMapOverlay.call(this, force);
  }

  refreshWorldMapOverlay(forceBase = false) {
    return refreshWorldMapOverlay.call(this, forceBase);
  }

  setupCampUI() {
    return setupCampUI.call(this);
  }

  setupAccountingUI() {
    return setupAccountingUI.call(this);
  }

  setupPoiUI() {
    return setupPoiUI.call(this);
  }

  // ─── Phase 11B: UI state & mode methods ──────────────────────────────────────

  onModeChanged(oldMode, newMode) {
    const g = this.game;
    utils.devLog(this.state, `[Game] Mode changed: ${oldMode} → ${newMode}`);
    if (newMode !== 'map') {
      this.poiUI?.hide?.();
      g.poiManager.activePoi = null;
      if (this.state) this.state.interactHint = '';
    }
    if (newMode !== 'map') this.toggleWorldMapOverlay(false);
    this.worldMapOverlay?.setLauncherVisible?.(newMode === 'map');
    if (newMode === 'start') {
      utils.safeClass(g.dom.hud, 'add', 'hidden');
      utils.safeClass(g.dom.startModal, 'remove', 'hidden');
      utils.safeClass(g.dom.mainMenuOverlay, 'add', 'hidden');
      g.gameFlowManager.startScreen?.refresh?.();
      g.battleManager.battleCommandsUI?.hide?.();
      return;
    }

    utils.safeClass(g.dom.hud, 'remove', 'hidden');
    utils.safeClass(g.dom.startModal, 'add', 'hidden');
    utils.safeClass(g.dom.mainMenuOverlay, 'add', 'hidden');
    if (newMode !== 'city') g.cityUI?.hide?.();
    if (newMode === 'battle') g.battleManager.battleCommandsUI?.show?.();
    else g.battleManager.battleCommandsUI?.hide?.();
    if (newMode !== 'battle') g.battleManager.battleDeployUI?.hide?.();
  }

  updateBuildInfoBadge() {
    const g = this.game;
    const el = g.dom?.buildInfo;
    if (!el) return;

    const version = typeof CONST.BUILD_INFO?.version === 'string' ? CONST.BUILD_INFO.version.trim() : '';
    const builtAt = typeof CONST.BUILD_INFO?.builtAt === 'string' ? CONST.BUILD_INFO.builtAt.trim() : '';

    if (!version && !builtAt) {
      el.classList.add('hidden');
      return;
    }

    const stamp = formatBuildTimestamp(builtAt);
    const pieces = [];
    if (version) pieces.push(`v${version}`);
    if (stamp) pieces.push(stamp);
    el.textContent = pieces.join(' • ');
    el.classList.remove('hidden');
  }

  applyDevOnlyDomLock() {
    const devOnlyIds = ['tuningModal', 'debugOverlay', 'debugSmokePanel', 'fpsOverlay', 'perfOverlay', 'debugStats'];
    if (typeof document === 'undefined') return;
    for (const id of devOnlyIds) {
      const el = document.getElementById(id);
      if (!el) continue;
      if (!this.state?.devMode) {
        el.classList.add('hidden');
        el.setAttribute('aria-hidden', 'true');
        el.setAttribute('inert', '');
        el.style.pointerEvents = 'none';
      } else {
        el.removeAttribute('inert');
        el.style.pointerEvents = '';
        el.removeAttribute('aria-hidden');
      }
    }
  }

  ensureHudEventsButton() {
    if (typeof document === 'undefined') return;
    let btn = document.getElementById('hudEventsBtn');
    if (!btn) {
      const anchor = document.getElementById('hudEvent');
      if (!anchor || !anchor.parentElement) return;
      btn = document.createElement('button');
      btn.id = 'hudEventsBtn';
      btn.className = 'action-btn btn-dark text-xs mt-2';
      btn.textContent = 'Events';
      anchor.parentElement.appendChild(btn);
    }
  }

  isInformationOverlayOpen() {
    return isInformationOverlayOpen.call(this);
  }

  toggleHelpOverlay(force = null) {
    return toggleHelpOverlay.call(this, force);
  }

  setupHelpOverlay() {
    return setupHelpOverlay.call(this);
  }

  maybeShowTutorialHint(context = {}) {
    const g = this.game;
    g.uiManager.ensureTutorialState();
    const hint = chooseTutorialHint({ state: this.state, mode: this.state?.mode, ...context });
    if (!hint) return false;
    this.state.tutorial.lastShownAt = Date.now();
    this.state.tutorial.shown[hint.key] = true;
    if (!g.hudManager?.showTransientHint?.(hint.text, CONST.TUTORIAL_HINTS.COOLDOWN_MS)) {
      g.gameFlowManager.setLastEventLog(hint.text, CONST.TUTORIAL_HINTS.COOLDOWN_MS);
    }
    return true;
  }

  // ─── Phase 11C: Camp & accounting UI ─────────────────────────────────────────

  getCampDisplayInfo() {
    return getCampDisplayInfo.call(this);
  }

  toggleCampMode() {
    return toggleCampMode.call(this);
  }

  closeAccountingModal() {
    return closeAccountingModal.call(this);
  }

  // ─── Phase 12C: Weather, canvas, tutorial state ───────────────────────────────

  ensureTutorialState() {
    if (!this.state || typeof this.state !== 'object') return;
    const current = this.state.tutorial && typeof this.state.tutorial === 'object' ? this.state.tutorial : {};
    const shown = current.shown && typeof current.shown === 'object' ? current.shown : {};
    this.state.tutorial = {
      enabled: typeof current.enabled === 'boolean' ? current.enabled : CONST.TUTORIAL_HINTS.ENABLED_DEFAULT,
      lastShownAt: Number.isFinite(current.lastShownAt) ? current.lastShownAt : 0,
      shown,
    };
  }

  getWeatherConfig() {
    const g = this.game;
    return {
      ...CONST.WEATHER,
      ENABLED: Boolean(CONST.WEATHER?.ENABLED)
        && Boolean(CONST.DIMETRIC?.ENABLE_WEATHER_EFFECTS)
        && Boolean(g.settings?.weatherEnabled),
    };
  }

  getWeatherRegionId() {
    const g = this.game;
    const tilePos = g.worldManager.getTilePosition(g.playerParty?.x ?? 0, g.playerParty?.y ?? 0);
    const nearestSettlement = g.worldManager.getNearestSettlementAt(tilePos.tx, tilePos.ty);
    if (nearestSettlement?.id) return String(nearestSettlement.id);
    return `${tilePos.tx}:${tilePos.ty}`;
  }

  refreshWeatherState(dayIndex = Number(this.state?.day ?? 1)) {
    const weatherCfg = this.getWeatherConfig();
    if (!weatherCfg?.ENABLED) {
      this.weatherState = { type: 'CLEAR', timeOfDay: 'DAY' };
      this.state.weatherState = this.weatherState;
      setWeatherState(this.weatherState);
      return;
    }
    const weather = computeWeatherForDay({
      worldSeed: this.state?.seed ?? 1337,
      dayIndex,
      regionId: this.getWeatherRegionId(),
    });
    this.weatherState = weather;
    this.state.weatherState = weather;
    setWeatherState(weather);
  }

  setupCanvas() {
    return setupCanvas.call(this);
  }
}
