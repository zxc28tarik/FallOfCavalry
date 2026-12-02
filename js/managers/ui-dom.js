import { getEl, devLog } from '../shared/dom-canvas.js';
import * as CONST from '../constants.js';
import { rollWarEvents } from '../systems/events.js';
import { ensureWorldParties } from '../systems/world-ai.js';
import { toggleCurrentEventsModal } from '../ui/modals.js';

export function setupDOMReferences() {
    const g = this.game;
    g.dom = {
      hud: getEl('hud'),
      hudFaction: getEl('hudFaction'),
      hudGold: getEl('hudGold'),
      hudArmy: getEl('hudArmy'),
      hudRenown: getEl('hudRenown'),
      hudDay: getEl('hudDay'),
      startModal: getEl('startModal'),
      factionGrid: getEl('factionGrid'),
      btnStart: getEl('btnStart'),
      btnContinue: getEl('btnContinue'),
      btnLoadStart: getEl('btnLoadStart'),
      seedInput: getEl('seedInput'),
      randomSeedBtn: getEl('randomSeedBtn'),
      startSaveInfo: getEl('startSaveInfo'),
      selectedFactionName: getEl('selectedFactionName'),
      selectedFactionDesc: getEl('selectedFactionDesc'),
      selectedFactionDoc: getEl('selectedFactionDoc'),
      selectedFactionArmy: getEl('selectedFactionArmy'),
      mainMenuOverlay: getEl('mainMenuOverlay'),
      settlementModal: getEl('settlementModal'),
      citySceneModal: getEl('citySceneModal'),
      encounterModal: getEl('encounterModal'),
      poiModal: getEl('poiModal'),
      poiTitle: getEl('poiTitle'),
      poiDesc: getEl('poiDesc'),
      poiCooldown: getEl('poiCooldown'),
      poiResult: getEl('poiResult'),
      btnClosePoi: getEl('btnClosePoi'),
      btnPoiInvestigate: getEl('btnPoiInvestigate'),
      btnPoiLeave: getEl('btnPoiLeave'),
      battleResultModal: getEl('battleResultModal'),
      battleCommandBar: getEl('battleCommandBar'),
      battleDeployOverlay: getEl('battleDeployOverlay'),
      btnDeployStart: getEl('btnDeployStart'),
      btnDeployCancel: getEl('btnDeployCancel'),
      deployHint: getEl('deployHint'),
      toggleHints: getEl('toggleHints'),
      tooltip: getEl('tooltip'),
      debugOverlay: getEl('debugOverlay'),
      saveTransferText: getEl('saveTransferText'),
      accountingModal: getEl('accountingModal'),
      accountingBody: getEl('accountingBody'),
      btnAccountingContinue: getEl('btnAccountingContinue'),
      tuningModal: getEl('tuningModal'),
      tuningBody: getEl('tuningBody'),
      btnCloseTuning: getEl('btnCloseTuning'),
      btnTuningSave: getEl('btnTuningSave'),
      btnTuningReset: getEl('btnTuningReset'),
      buildInfo: getEl('buildInfo'),
      helpBtn: getEl('helpBtn'),
      settingsBtn: getEl('settingsBtn'),
      codexBtn: getEl('codexBtn', { silent: true }),
      helpOverlay: getEl('helpOverlay'),
      helpCloseBtn: getEl('helpCloseBtn'),
      worldMapToggleBtn: getEl('worldMapToggleBtn'),
      worldMapOverlay: getEl('worldMapOverlay'),
      worldMapCanvas: getEl('worldMapCanvas'),
      worldMapCloseBtn: getEl('worldMapCloseBtn'),
      worldMapSummary: getEl('worldMapSummary'),
      worldMapFooter: getEl('worldMapFooter'),
    };

    const optionalStartUi = new Set([
      'factionGrid',
      'btnStart',
      'btnContinue',
      'btnLoadStart',
      'seedInput',
      'randomSeedBtn',
      'startSaveInfo',
      'selectedFactionName',
      'selectedFactionDesc',
      'selectedFactionDoc',
      'selectedFactionArmy',
      'codexBtn',
    ]);
    const missing = Object.entries(g.dom).filter(([key, el]) => !el && !optionalStartUi.has(key)).map(([key]) => key);
    if (missing.length) {
      g.warnOnce('game:missing-dom-ids', `[Game] Missing DOM ids: ${missing.join(', ')}`);
    }

    const btnSave = document.getElementById('btnSaveGame');
    const btnLoad = document.getElementById('btnLoadGame');
    const btnReset = document.getElementById('btnResetGame');
    const btnTransfer = document.getElementById('btnOpenSaveTransfer');
    const btnExport = document.getElementById('btnExportSave');
    const btnImport = document.getElementById('btnImportSave');
    const btnCloseTransfer = document.getElementById('btnCloseSaveTransfer');

    if (btnSave) btnSave.addEventListener('click', () => g.saveManager.quickSave());
    if (btnLoad) btnLoad.addEventListener('click', () => g.saveManager.openSaveLoadPanel());
    if (btnReset) btnReset.addEventListener('click', () => {
      if (confirm('Oyunu sıfırlamak istediğine emin misin?')) {
        g.saveManager.saveSystem?.deleteSave?.();
        g.saveManager.saveSystem?.deleteAutosave?.();
        location.reload();
      }
    });
    if (btnTransfer) btnTransfer.addEventListener('click', () => {
      g.saveManager.openSaveTransfer(g.saveManager.getSelectedSaveSlot());
    });
    if (btnExport) btnExport.addEventListener('click', () => {
      g.saveManager.exportSelectedSaveToTextarea(g.saveManager.saveTransferSlot);
    });
    if (btnImport) btnImport.addEventListener('click', () => {
      if (g.saveManager.importTextareaToSlotAndLoad(g.saveManager.saveTransferSlot)) {
        g.saveManager.closeSaveTransfer();
        g.saveManager.closeSaveLoadPanel();
      }
    });
    if (btnCloseTransfer) btnCloseTransfer.addEventListener('click', () => {
      g.saveManager.closeSaveTransfer();
    });

    if (typeof document !== 'undefined' && typeof document.querySelectorAll === 'function') {
      document.querySelectorAll('[data-battle-speed]').forEach(btn => {
        btn.addEventListener('click', () => {
          const speed = parseFloat(btn.dataset.battleSpeed);
          if (!Number.isFinite(speed)) return;
          if (this.state?.battle) this.state.battleSpeed = speed;
          document.querySelectorAll('[data-battle-speed]')
            .forEach(b => b.classList.remove('is-active'));
          btn.classList.add('is-active');
        });
      });
    }

    const btnBattlePause = document.getElementById('btnBattlePause');
    if (btnBattlePause) {
      btnBattlePause.addEventListener('click', () => {
        if (this.state?.mode === 'battle') g.gameFlowManager.togglePaused();
      });
    }

    g.devManager.setupDebugSmokePanel();
}

export function setupEventListeners() {
    const g = this.game;
    if (this.listenersBound || !this.state) return;

    this.state.on('mode:changed', ({ old, new: newMode }) => g.uiManager.onModeChanged(old, newMode));
    this.state.on('day:advanced', (day) => {
      g.uiManager.refreshWeatherState(day);
      const activeEvents = g.gameFlowManager.refreshCurrentEventsSummary(day);
      rollWarEvents({
        eventState: this.state.events,
        warState: this.state.warState,
        factionsState: this.state.factions,
        worldState: this.state?.map || {},
        currentDay: day,
        cfg: g.tuningManager.getEffectiveTuning().EVENTS || CONST.EVENTS,
      });
      const rolledEvents = g.gameFlowManager.refreshCurrentEventsSummary(day);
      if ((g.tuningManager.getEffectiveTuning().WORLD_AI || CONST.WORLD_AI).ENABLED) {
        ensureWorldParties({
          aiState: g.worldManager.worldAi,
          worldState: this.state?.map || {},
          factions: this.state?.factions || CONST.FACTIONS,
          cfg: g.worldManager.getWorldAiCfgWithRegionMods(),
          currentDay: day,
          banditCapOverride: g.worldManager.getBanditCapWithEvents(rolledEvents.length ? rolledEvents : activeEvents),
        });
      }
      g.worldManager.getCurrentRegionModifiers(day);
      devLog(this.state, `[Game] Day ${day} started`);
    });
    this.state.on('player:gold:changed', ({ old, new: newGold, delta }) => {
      devLog(this.state, `[Game] Gold: ${old} → ${newGold} (${delta >= 0 ? '+' : ''}${delta})`);
    });

    this.state.on('render:start', () => g.renderManager.renderStart());
    this.state.on('render:map', () => {
      g.renderManager.renderMap();
      this.refreshWorldMapOverlay();
    });
    this.state.on('render:city', () => g.renderManager.renderCity());
    this.state.on('render:battle', () => g.battleManager.renderBattle());
    this.state.on('render:encounter', () => g.renderManager.renderEncounter());
    this.state.on('map:update', (dt) => g.worldManager.updateMapSimulation(dt));
    this.state.on('encounter:update', () => g.worldManager.updateTransientUIState());
    this.state.on('battle:update', (dt) => g.battleManager.updateBattleSimulation(dt));
    this.state.on('city:update', () => g.worldManager.updateTransientUIState());

    g.inputManager.setupKeyboardShortcuts();
    this.state.on('day:tick', (day) => g.economyManager.processDailyEconomy(day));
    this.state.on('ui:events:toggle', () => {
      const events = g.gameFlowManager.refreshCurrentEventsSummary(this.state?.day ?? 1);
      toggleCurrentEventsModal({ events, currentDay: this.state?.day ?? 1 });
    });
    this.listenersBound = true;
}

export function setupMenuActions() {
    const g = this.game;
    if (!g.hudManager || typeof g.hudManager.setMenuHandlers !== 'function') return;

    g.hudManager.setMenuHandlers({
      onStart: () => g.gameFlowManager.enterStart(),
      onContinue: () => {
        g.gameFlowManager.enterStart();
        return g.gameFlowManager.continueGame();
      },
      onLoad: () => {
        g.gameFlowManager.enterStart();
        return g.saveManager.openSaveLoadPanel();
      },
      onQuitToMenu: () => g.gameFlowManager.enterMenu(),
      onSettings: () => g.gameFlowManager.openSettings(),
      onCloseSettings: () => g.gameFlowManager.closeSettings(),
      onVolumeChange: (value) => g.gameFlowManager.applyMasterVolume(Number(value) / 100),
      onHudHelp: () => g.uiManager.toggleHelpOverlay(),
      onHudSettings: () => g.gameFlowManager.openSettings(),
      onHudCodex: () => { g.input?.reset?.(); this.codexUI?.toggle?.(); },
      onHudPause: () => g.gameFlowManager.setPaused(true),
      onHudResume: () => g.gameFlowManager.setPaused(false),
      onHudEvents: () => this.state?.emit?.('ui:events:toggle'),
    });

    g.hudManager?.setRosterHandlers?.({
      onToggleUnit: (index) => {
        if (!Number.isInteger(index)) return;
        g.encounterManager.rosterCursorIndex = index;
        g.encounterManager.toggleRosterSelectionAtCursor();
      },
    });
}

export function setupCanvas() {
    const g = this.game;
    if (g.resizeHandler || !g.canvas) return;
    if (typeof window === 'undefined' || typeof window.addEventListener !== 'function') return;

    const resize = () => {
      g.canvas.width = typeof window.innerWidth === 'number' ? window.innerWidth : g.canvas.width;
      g.canvas.height = typeof window.innerHeight === 'number' ? window.innerHeight : g.canvas.height;
      devLog(this.state, `[Canvas] Resized to ${g.canvas.width}x${g.canvas.height}`);
    };

    g.resizeHandler = resize;
    resize();
    window.addEventListener('resize', resize);
}
