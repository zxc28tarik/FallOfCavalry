/**
 * GameFlowManager — Phase 10C
 * Game flow, pause state, start screen, and daily event effects extracted from main.js.
 */

import * as utils from '../utils.js';
import * as CONST from '../constants.js';
import StartScreen from '../ui/start-screen.js';
import { getRelation, setRelation } from '../systems/factions.js';
import { EVENT_TYPES, getActiveEvents, getEventTypeLabel, createInitialEventState } from '../systems/events.js';
import { showWinScreen, showLoseScreen } from '../ui/modals.js';
import { applySettingsPatch, serializeSettings, deserializeSettings, createDefaultSettings } from '../systems/settings.js';
import { readDevicePreferences, writeDevicePreferences, normalizeDevicePreferences, applyDevicePreferencesToSettings, DEFAULT_AUDIO } from '../systems/device-preferences.js';
import { findFactionStartTile } from '../world/world-map-asset-loader.js';
import { chooseSettlementStart, STARTING_ROSTER_COUNTS } from '../systems/new-game-start.js';
import { ensureModeManager } from '../core/ModeManager.js';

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
    const g = this.game;
    if (!this.startScreen) {
      this.startScreen = new StartScreen({
        state: this.state,
        saveSystem: g.saveManager.saveSystem,
        onStart: async ({ faction, seed }) => {
          this.state.seed = seed;
          this.state.selectedFaction = {
            id: faction.id,
            name: faction.name,
            color: faction.color,
            doctrine: faction.doctrine,
            desc: faction.desc,
          };
          if (this.state.player) {
            this.state.player.gold = faction.startingGold;
            this.state.player.renown = faction.startingRenown;
            this.state.player.army = STARTING_ROSTER_COUNTS.infantry + STARTING_ROSTER_COUNTS.archer;
          }
          if (g.playerParty) {
            g.playerParty.gold = faction.startingGold;
            g.playerParty.renown = faction.startingRenown;
            g.playerParty.factionId = faction.id;
          }

          try {
            this.startScreen?.setLoading?.(true, 'Harita yukleniyor...');
            this.startScreen?.setLoadingProgress?.(10, 'Harita verisi hazirlaniyor');
            await g.worldManager.ensureWorldGenerated(seed);
            this.startScreen?.setLoadingProgress?.(75, 'Harita gorselleri yukleniyor');
            await g.renderManager?.loadSpriteAssets?.();
            this.startScreen?.setLoadingProgress?.(100, 'Harita hazir');
            if (!g.gameFlowManager.startNewGame()) throw new Error('No valid starting position or world');
            console.info('[GameFlow] Game started after world load');
          } catch (error) {
            console.error('[GameFlow] Failed to start new game', error);
            this.startScreen?.setInfoMessage?.('Dünya başlatılamadı. Yeniden dene veya başka bir dünya kodu seç.');
          } finally {
            this.startScreen?.setLoading?.(false);
          }
        },
        onContinue: () => this.continueGame(),
        onLoad: () => g.saveManager.openSaveLoadPanel(),
        onBack: () => this.enterMenu(),
      });
    }

    this.startScreen.bind({
      factionGrid: utils.getEl('factionGrid'),
      btnStart: utils.getEl('btnStart'),
      btnContinue: utils.getEl('btnContinue'),
      btnLoadStart: utils.getEl('btnLoadStart'),
      btnBackToMainMenu: utils.getEl('btnBackToMainMenu'),
      seedInput: utils.getEl('seedInput'),
      randomSeedBtn: utils.getEl('randomSeedBtn'),
      selectedFactionName: utils.getEl('selectedFactionName'),
      selectedFactionDesc: utils.getEl('selectedFactionDesc'),
      selectedFactionDoc: utils.getEl('selectedFactionDoc'),
      selectedFactionArmy: utils.getEl('selectedFactionArmy'),
      selectedFactionGold: utils.getEl('selectedFactionGold'),
      selectedFactionRenown: utils.getEl('selectedFactionRenown'),
      startSaveInfo: utils.getEl('startSaveInfo'),
    });
  }

  continueGame() {
    const g = this.game;
    const canContinue = Boolean(g.saveManager.saveSystem?.hasSave?.());
    g.hudManager?.setContinueEnabled?.(canContinue);
    if (!canContinue) {
      this.startScreen?.setInfoMessage?.('Kayit bulunamadi.');
      return false;
    }

    const payload = g.saveManager.saveSystem?.loadLatest?.();
    if (!payload) {
      this.startScreen?.setInfoMessage?.('Kayit bulunamadi.');
      return false;
    }

    const loadAndApply = async () => {
      this.startScreen?.setLoading?.(true, 'Harita yukleniyor...');
      this.startScreen?.setLoadingProgress?.(10, 'Harita verisi hazirlaniyor');
      await g.worldManager.ensureWorldGenerated(payload?.game?.seed ?? this.state?.seed);
      this.startScreen?.setLoadingProgress?.(75, 'Harita gorselleri yukleniyor');
      await g.renderManager?.loadSpriteAssets?.();

      const ok = g.saveManager.applySavePayload(payload, { slot: 'autosave' });
      if (!ok) {
        this.startScreen?.setInfoMessage?.('Kayit yuklenemedi.');
        return false;
      }
      this.startScreen?.setLoadingProgress?.(100, 'Harita hazir');

      if (!g.started && g.gameLoop?.start) {
        g.started = true;
        g.gameLoop.start();
      }

      g.mode = 'playing';
      if (this.state?.mode !== 'map') this.switchMode('map');
      g.saveManager.startAutosaveLoop();
      g.hudManager?.setPaused?.(false);
      g.hudManager?.setMenuVisible?.(false);
      g.hudManager?.setSettingsVisible?.(false);
      utils.safeClass(g.dom.startModal, 'add', 'hidden');
      utils.safeClass(g.dom.mainMenuOverlay, 'add', 'hidden');
      g.worldManager.clampCameraToWorld();
      g.worldManager.updateTransientUIState();
      console.info('[GameFlow] Save loaded after asset map load');
      return true;
    };

    return loadAndApply().catch((error) => {
      console.error('[GameFlow] Failed to continue game', error);
      this.startScreen?.setInfoMessage?.('Kayit yuklenemedi.');
      return false;
    }).finally(() => {
      this.startScreen?.setLoading?.(false);
    });
  }

  setMapLoadingProgress(percent, message = 'Harita yukleniyor') {
    this.startScreen?.setLoadingProgress?.(percent, message);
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
    const g = this.game;
    if (!g.playerParty || !Array.isArray(activeEvents) || !activeEvents.length) return;
    const eventsCfg = g.tuningManager.getEffectiveTuning().EVENTS || CONST.EVENTS;
    const warTaxActive = activeEvents.some((event) => event?.type === EVENT_TYPES.WAR_TAX);
    if (warTaxActive) {
      g.playerParty.gold = Math.max(0, Math.floor(Number(g.playerParty.gold ?? 0) / Number(eventsCfg.WAR_TAX_GOLD_MULT ?? 1.15)));
    }

    const refugeeEvents = activeEvents.filter((event) => event?.type === EVENT_TYPES.REFUGEE_INFLUX);
    if (refugeeEvents.length > 0) {
      g.playerParty.renown = Math.max(0, Math.floor(Number(g.playerParty.renown ?? 0) + (Number(eventsCfg.REFUGEE_RENOWN_BONUS ?? 5) * refugeeEvents.length)));
      refugeeEvents.forEach((event) => {
        const sourceFaction = Array.isArray(event?.factionsInvolved)
          ? event.factionsInvolved.find((id) => id && id !== 'player')
          : null;
        if (!sourceFaction) return;
        const rel = getRelation(this.state.factions, 'player', sourceFaction, CONST.DIPLOMACY_RELATIONS);
        setRelation(this.state.factions, 'player', sourceFaction, rel + 2, CONST.DIPLOMACY_RELATIONS);
      });
    }

    if (warTaxActive || refugeeEvents.length > 0) {
      g.gameFlowManager.setLastEventLog(`Day ${day}: ${warTaxActive ? 'War tax applied. ' : ''}${refugeeEvents.length > 0 ? 'Refugees supported.' : ''}`.trim());
    }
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
    const g = this.game;
    g.mode = 'menu';
    g.hudManager?.setMenuVisible?.(false);
    g.hudManager?.setSettingsVisible?.(false);

    if (this.state?.mode !== 'start') {
      this.switchMode('start');
    } else {
      g.uiManager.onModeChanged('menu', 'start');
    }

    if (typeof document !== 'undefined') {
      document.getElementById('mainMenuOverlay')?.classList.add('hidden');
    }
  }

  enterMenu() {
    const g = this.game;
    if (g.started) this.stop();
    g.saveManager?.stopAutosaveLoop?.();
    g.mode = 'menu';
    utils.safeClass(g.dom?.startModal, 'add', 'hidden');

    g.hudManager?.setPaused?.(false);
    g.hudManager?.setMenuVisible?.(true);
    g.hudManager?.setSettingsVisible?.(false);

    const canContinue = Boolean(g.saveManager.saveSystem?.hasSave?.());
    g.hudManager?.setContinueEnabled?.(canContinue);
    return true;
  }

  startNewGame() {
    const g = this.game;
    // Determine a valid position before entering the running map.
    const factionId = this.state?.selectedFaction?.id;
    const map = g.worldManager?.state?.map;
    const mapData = map?.mapData || map?.__mapData || g.worldManager?.state?.mapData;
    const tileSize = Number(CONST.WORLD?.TILE_SIZE) || 32;
    const startTile = findFactionStartTile(mapData, factionId)
      || chooseSettlementStart(mapData, factionId, (tx, ty) => !g.worldManager.getMovementContextAt?.((tx + 0.5) * tileSize, (ty + 0.5) * tileSize)?.blocked);
    if (!startTile || !g.playerParty) return false;
    if (startTile && g.playerParty) {
      const startX = (startTile.tx + 0.5) * tileSize;
      const startY = (startTile.ty + 0.5) * tileSize;
      g.playerParty.x = startX;
      g.playerParty.y = startY;
      g.playerParty.destX = null;
      g.playerParty.destY = null;
      g.playerParty.hasDestination = false;
      g.playerParty.vx = 0;
      g.playerParty.vy = 0;
      g.playerParty.moveState = 'idle';
      if (this.state.player) Object.assign(this.state.player, { x: startX, y: startY, tx: startX, ty: startY });
      const cam = this.state?.camera;
      if (cam) {
        cam.x = startX - CONST.GAME.VIEW_WIDTH / 2;
        cam.y = startY - CONST.GAME.VIEW_HEIGHT / 2;
      }
      g.worldManager?.updateFogFromPlayer?.();
    }
    if (!this.start()) return false;
    g.followParty = true;
    if (g.playerParty) g.playerParty.selected = true;

    g.mode = 'playing';
    g.saveManager.startAutosaveLoop();
    g.hudManager?.setMenuVisible?.(false);
    g.hudManager?.setSettingsVisible?.(false);
    g.hudManager?.setPaused?.(false);
    return true;
  }

  getDeviceAudio() {
    const g = this.game;
    return { master: g.audioSystem?.masterVolume ?? DEFAULT_AUDIO.master,
      music: g.audioSystem?.musicVolume ?? DEFAULT_AUDIO.music,
      sfx: g.audioSystem?.sfxVolume ?? DEFAULT_AUDIO.sfx };
  }

  persistDevicePreferences() {
    const g = this.game;
    g.devicePreferences = normalizeDevicePreferences({ ...this.getDeviceAudio(), ...g.settings });
    g.devicePreferencesSaved = writeDevicePreferences(g.devicePreferences);
    return g.devicePreferencesSaved;
  }

  applyDeviceAudio(patch = {}) {
    const audio = this.game.audioSystem;
    if (Object.hasOwn(patch, 'master')) audio?.setMasterVolume(patch.master);
    if (Object.hasOwn(patch, 'music')) audio?.setMusicVolume(patch.music);
    if (Object.hasOwn(patch, 'sfx')) audio?.setSfxVolume(patch.sfx);
    this.persistDevicePreferences();
  }

  applyMasterVolume(value) {
    const numeric = Number(value);
    if (!Number.isFinite(numeric)) return false;
    this.applyDeviceAudio({ master: numeric > 1 ? numeric / 100 : numeric });
    return true;
  }

  resetGameSettings() {
    this.applyGameSettingsPatch(createDefaultSettings(CONST.SETTINGS));
    this.applyDeviceAudio(DEFAULT_AUDIO);
  }

  // ─── Phase 12B: Campaign, settings, and event methods ────────────────────────

  getCurrentEvents(day = Number(this.state?.day ?? 1)) {
    this.state.events = this.state.events && typeof this.state.events === 'object' ? this.state.events : createInitialEventState();
    return getActiveEvents(this.state.events, day);
  }

  refreshCurrentEventsSummary(day = Number(this.state?.day ?? 1)) {
    const activeEvents = this.getCurrentEvents(day);
    const summary = activeEvents.slice(0, 3).map((event) => {
      const suffix = event?.cityId || event?.regionId || 'Active';
      return `${getEventTypeLabel(event?.type)} (${suffix})`;
    }).join(', ');
    this.state.currentEventsSummary = summary ? `Events: ${summary}` : 'Events: None';
    return activeEvents;
  }

  evaluateCampaignOutcome() {
    const g = this.game;
    if (!g.playerParty || this.state?.campaignEnded) return null;
    if ((g.playerParty.renown ?? 0) >= CONST.CAMPAIGN_OBJECTIVES.WIN_RENOWN) return 'win';
    if ((g.playerParty.gold ?? 0) >= CONST.CAMPAIGN_OBJECTIVES.WIN_GOLD) return 'win';

    const livingUnits = (g.playerParty.roster || []).filter((unit) => (unit?.hp ?? 0) > 0);
    if (livingUnits.length === 0) return 'lose';
    if ((g.playerParty.gold ?? 0) <= CONST.CAMPAIGN_OBJECTIVES.LOSE_GOLD
      && (g.playerParty.starveDays ?? 0) >= CONST.CAMPAIGN_OBJECTIVES.LOSE_STARVE_DAYS) return 'lose';
    return null;
  }

  restartRun() {
    if (typeof window !== 'undefined' && typeof window.location?.reload === 'function') {
      window.location.reload();
      return true;
    }
    return false;
  }

  showCampaignWin() {
    const g = this.game;
    if (this.state?.campaignEnded) return;
    if (this.state) this.state.campaignEnded = 'win';
    g.gameFlowManager.setPaused(true);
    showWinScreen({
      party: g.playerParty,
      day: this.state?.day ?? 1,
      onNewRun: () => this.restartRun(),
    });
  }

  showCampaignLose() {
    const g = this.game;
    if (this.state?.campaignEnded) return;
    if (this.state) this.state.campaignEnded = 'lose';
    g.gameFlowManager.setPaused(true);
    showLoseScreen({
      party: g.playerParty,
      day: this.state?.day ?? 1,
      onNewRun: () => this.restartRun(),
    });
  }

  openSettings() {
    const g = this.game;
    g.input?.reset?.();
    g.uiManager.settingsUI?.show?.();
    g.hudManager?.setSettingsVisible?.(true);
    return true;
  }

  closeSettings() {
    const g = this.game;
    g.uiManager.settingsUI?.hide?.();
    g.hudManager?.setSettingsVisible?.(false);
    return true;
  }

  applyGameSettingsPatch(patch = {}) {
    const g = this.game;
    g.settings = applySettingsPatch(g.settings, patch, CONST.SETTINGS);
    this.state.settings = serializeSettings(g.settings);
    this.persistDevicePreferences();
    if (g.uiManager.settingsUI?.visible) g.uiManager.settingsUI.syncFromState();
  }

  setLastEventLog(message, durationMs = 3000) {
    if (!this.state) return;
    this.state.lastEventLog = typeof message === 'string' ? message : '';
    this.state.lastEventLogUntil = Date.now() + durationMs;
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
