/**
 * GameFlowManager — Phase 10C
 * Game flow, pause state, start screen, and daily event effects extracted from main.js.
 */

import * as CONST from '../constants.js';
import { createInitialEventState } from '../systems/events.js';
import { serializeSettings, deserializeSettings } from '../systems/settings.js';
import { readDevicePreferences, applyDevicePreferencesToSettings } from '../systems/device-preferences.js';
import { ensureModeManager } from '../core/ModeManager.js';
import { setupStartFlow, continueGame, setMapLoadingProgress, enterStart, enterMenu, startNewGame } from './game-start-flow.js';
import { getDeviceAudio, persistDevicePreferences, applyDeviceAudio, applyMasterVolume, resetGameSettings, openSettings, closeSettings, applyGameSettingsPatch } from './game-settings-flow.js';
import { applyDailyEventEffects, getCurrentEvents, refreshCurrentEventsSummary, evaluateCampaignOutcome, restartRun, showCampaignWin, showCampaignLose, setLastEventLog } from './game-campaign-flow.js';

export class GameFlowManager {
  constructor(gameState) {
    this.state = gameState;
    this.game = null;
    this.startScreen = null;
  }

  init(game) {
    this.game = game;
    this.state.events = this.state.events && typeof this.state.events === 'object'
      ? this.state.events : createInitialEventState();
    if (!game.settings) game.settings = deserializeSettings(this.state?.settings, CONST.SETTINGS);
    game.devicePreferences = readDevicePreferences();
    game.settings = applyDevicePreferencesToSettings(game.settings, game.devicePreferences);
    game.devicePreferencesSaved = true;
    this.state.settings = serializeSettings(game.settings);
  }

  switchMode(modeName, context = {}) {
    return ensureModeManager(this.state)?.switchTo(modeName, context);
  }

  // ─── Phase 10C: Game flow methods ────────────────────────────────────────────

  setupStartFlow() {
    return setupStartFlow.call(this);
  }

  continueGame() {
    return continueGame.call(this);
  }

  setMapLoadingProgress(percent, message = 'Harita yukleniyor') {
    return setMapLoadingProgress.call(this, percent, message);
  }

  setPaused(isPaused) {
    const g = this.game;
    if (g.mode === 'menu') return true;

    const nextPaused = Boolean(isPaused);
    if (nextPaused && g.mode === 'paused') {
      g.warnOnce('game:pause-duplicate:on', '[Game] Pause already enabled');
      return true;
    }
    if (!nextPaused && g.mode === 'playing') {
      g.warnOnce('game:pause-duplicate:off', '[Game] Pause already disabled');
      return true;
    }

    if (nextPaused) {
      g.mode = 'paused';
      g.hudManager?.setPaused?.(true);
      g.hudManager?.setMenuVisible?.(false);
      if (g.started) {
        g.gameLoop?.stop?.();
      }
      return true;
    }

    g.mode = 'playing';
    g.hudManager?.setPaused?.(false);
    g.hudManager?.setMenuVisible?.(false);
    if (g.started) {
      g.gameLoop?.start?.();
    }
    return true;
  }

  applyDailyEventEffects(day, activeEvents) {
    return applyDailyEventEffects.call(this, day, activeEvents);
  }

  // ─── Phase 11A: Game loop & flow methods ─────────────────────────────────────

  start() {
    const g = this.game;
    if (!g.initialized) {
      const ready = g.init();
      if (!ready) return false;
    }

    if (g.started) {
      g.warnOnce('game:start-duplicate', '[Game] start() already running');
      return true;
    }

    if (!this.state || !g.gameLoop || typeof g.gameLoop.start !== 'function') {
      g.warnOnce('game:start-unavailable', '[Game] start() unavailable');
      return false;
    }

    const map = this.state?.map;
    const mapData = map?.mapData || map?.__mapData || this.state?.mapData;
    if (!mapData?.terrain || mapData.terrain.length === 0) return false;

    if (this.state.mode !== 'map') {
      this.switchMode('map');
    }

    g.worldManager.updateTransientUIState();

    g.gameLoop.start();
    g.started = true;
    return true;
  }

  stop() {
    const g = this.game;
    if (!g.started) {
      g.warnOnce('game:stop-duplicate', '[Game] stop() already stopped');
      return true;
    }

    g.gameLoop?.stop?.();
    g.started = false;
    return true;
  }

  enterStart() {
    return enterStart.call(this);
  }

  enterMenu() {
    return enterMenu.call(this);
  }

  startNewGame() {
    return startNewGame.call(this);
  }

  getDeviceAudio() {
    return getDeviceAudio.call(this);
  }

  persistDevicePreferences() {
    return persistDevicePreferences.call(this);
  }

  applyDeviceAudio(patch = {}) {
    return applyDeviceAudio.call(this, patch);
  }

  applyMasterVolume(value) {
    return applyMasterVolume.call(this, value);
  }

  resetGameSettings() {
    return resetGameSettings.call(this);
  }

  // ─── Phase 12B: Campaign, settings, and event methods ────────────────────────

  getCurrentEvents(day = Number(this.state?.day ?? 1)) {
    return getCurrentEvents.call(this, day);
  }

  refreshCurrentEventsSummary(day = Number(this.state?.day ?? 1)) {
    return refreshCurrentEventsSummary.call(this, day);
  }

  evaluateCampaignOutcome() {
    return evaluateCampaignOutcome.call(this);
  }

  restartRun() {
    return restartRun.call(this);
  }

  showCampaignWin() {
    return showCampaignWin.call(this);
  }

  showCampaignLose() {
    return showCampaignLose.call(this);
  }

  openSettings() {
    return openSettings.call(this);
  }

  closeSettings() {
    return closeSettings.call(this);
  }

  applyGameSettingsPatch(patch = {}) {
    return applyGameSettingsPatch.call(this, patch);
  }

  setLastEventLog(message, durationMs = 3000) {
    return setLastEventLog.call(this, message, durationMs);
  }

  togglePaused() {
    const g = this.game;
    if (g.mode === 'playing') return this.setPaused(true);
    if (g.mode === 'paused') return this.setPaused(false);
    return true;
  }

  enterCity(cityId) {
    this.switchMode('city', { cityId, returnTarget: 'map' });
  }

  exitCity() {
    this.switchMode(ensureModeManager(this.state)?.getReturnTarget?.() || 'map');
  }

  // ─── Phase 12C: destroy ───────────────────────────────────────────────────────

  destroy() {
    const g = this.game;
    this.stop();

    if (typeof window !== 'undefined' && g.resizeHandler && typeof window.removeEventListener === 'function') {
      window.removeEventListener('resize', g.resizeHandler);
    }

    if (typeof document !== 'undefined' && g.inputManager.keyboardHandler && typeof document.removeEventListener === 'function') {
      document.removeEventListener('keydown', g.inputManager.keyboardHandler);
    }

    if (g.canvas && typeof g.canvas.removeEventListener === 'function') {
      if (g.inputManager.partyPointerHandler) g.canvas.removeEventListener('mousedown', g.inputManager.partyPointerHandler);
      if (g.inputManager.partyPointerMoveHandler) g.canvas.removeEventListener('mousemove', g.inputManager.partyPointerMoveHandler);
      if (g.inputManager.partyPointerUpHandler) g.canvas.removeEventListener('mouseup', g.inputManager.partyPointerUpHandler);
      if (g.inputManager.partyPointerLeaveHandler) g.canvas.removeEventListener('mouseleave', g.inputManager.partyPointerLeaveHandler);
      if (g.inputManager.partyContextMenuHandler) g.canvas.removeEventListener('contextmenu', g.inputManager.partyContextMenuHandler);
    }

    if (g.inputManager.partyPointerBlurHandler) globalThis.window?.removeEventListener?.('blur', g.inputManager.partyPointerBlurHandler);
    const destroyables = [g.input, g.gameLoop, g.renderer, g.hudManager];
    destroyables.forEach((sys) => sys?.destroy?.());

    g.resizeHandler = null;
    g.inputManager.keyboardHandler = null;
    g.inputManager.partyPointerHandler = null;
    g.inputManager.partyPointerMoveHandler = null;
    g.inputManager.partyPointerUpHandler = null;
    g.inputManager.partyPointerLeaveHandler = null;
    g.inputManager.partyPointerBlurHandler = null;
    g.inputManager.partyContextMenuHandler = null;
    g.inputManager.rightPointerTracking = false;
    g.inputManager.rightPointerMoved = false;
    g.inputManager.rightPointerStartX = 0;
    g.inputManager.rightPointerStartY = 0;
    g.uiManager.listenersBound = false;
    g.started = false;
    g.initialized = false;

    g.input = null;
    g.gameLoop = null;
    g.hudManager = null;
    g.saveManager.saveSystem = null;
    g.audioSystem = null;
    g.saveManager.stopAutosaveLoop();
    g.state = null;
    g.ctx = null;
    g.canvas = null;
    g.mode = 'menu';
    g.playerParty = null;
    g.followParty = false;

    return true;
  }
}
