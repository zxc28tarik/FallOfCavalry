/**
 * TuningManager — Phase 9A
 * Handles tuning defaults, draft application, and tuning UI setup.
 */

import { loadTuningFromStorage } from '../systems/dev-gate.js';
import { getTuningDefaults } from './tuning-defaults.js';

export class TuningManager {
  constructor(gameState) {
    this.state = gameState;
    this.game = null;
    this.tuningUI = null;
    this.TuningUIClass = null;
    this._tuningPauseMode = null;
  }

  init(game) {
    this.game = game;
    const storageTuning = loadTuningFromStorage();
    if (storageTuning) {
      this.state.tuning = { ...(this.state.tuning || {}), ...storageTuning };
    }
  }

  // ─── Phase 9A: Tuning methods ────────────────────────────────────────────────

  getTuningDefaults() {
    return getTuningDefaults.call(this);
  }

  getEffectiveTuning() {
    const g = this.game;
    const defaults = this.getTuningDefaults();
    g.tuningManager.ensureTuningState();
    const tuning = this.state?.tuning || {};
    Object.keys(defaults).forEach((group) => {
      defaults[group] = { ...defaults[group], ...(tuning[group] || {}) };
    });
    return defaults;
  }

  applyTuningDraft(draft) {
    const g = this.game;
    if (!draft || typeof draft !== 'object') return;
    g.tuningManager.ensureTuningState();
    [
      'ENCOUNTER_RISK',
      'POI',
      'MARKET',
      'SUPPLIES',
      'WEATHER',
      'CAMPAIGN_OBJECTIVES',
      'CONTRACTS',
      'DIPLOMACY_ACTIONS',
      'WORLD_AI',
      'EVENTS',
      'DIPLOMACY_RELATIONS',
      'FACTION_WAR',
      'BATTLE_FORMATION',
      'BATTLE_FLANK',
      'BATTLE_MORALE',
      'BATTLE_AI',
      'BATTLE_COUNTERS',
      'BATTLE_CHARGE',
      'BATTLE_RANGED',
      'BATTLE_FX',
      'BATTLE_REWARDS',
      'BATTLE_CASUALTIES',
      'BATTLE_CAMERA',
    ].forEach((group) => {
      if (!draft[group] || typeof draft[group] !== 'object') return;
      this.state.tuning[group] = { ...(this.state.tuning[group] || {}), ...draft[group] };
    });
    this.state.tuningDraft = draft;
  }

  async setupTuningUI() {
    const g = this.game;
    if (!this.state?.devMode) return;
    if (!this.TuningUIClass) {
      const mod = await import('../ui/tuning-ui.js');
      this.TuningUIClass = mod?.default || null;
    }
    if (!this.TuningUIClass || this.tuningUI) return;
    this.tuningUI = new this.TuningUIClass({
      getDefaults: () => this.getTuningDefaults(),
      getCurrent: () => this.getEffectiveTuning(),
      onApply: (draft) => {
        this.applyTuningDraft(draft);
        g.worldManager.updateTransientUIState();
      },
      onSave: (draft) => {
        this.state.tuning = draft && typeof draft === 'object' ? draft : {};
        g.saveManager.runAutosave('tuning');
      },
      onReset: () => {
        this.state.tuning = {};
        this.state.tuningDraft = null;
        g.worldManager.updateTransientUIState();
      },
    });

    this.tuningUI.bind({
      modal: g.dom?.tuningModal,
      body: g.dom?.tuningBody,
      btnClose: g.dom?.btnCloseTuning,
      btnSave: g.dom?.btnTuningSave,
      btnReset: g.dom?.btnTuningReset,
    });

    if (g.dom?.btnCloseTuning && g.dom.btnCloseTuning.dataset.boundMainTuning !== '1') {
      g.dom.btnCloseTuning.dataset.boundMainTuning = '1';
      g.dom.btnCloseTuning.addEventListener('click', () => this.hideTuningModal());
    }
  }

  async showTuningModal() {
    const g = this.game;
    g.tuningManager.ensureTuningState();
    if (!this.state?.devMode) return false;
    await this.setupTuningUI();
    if (!g.dom?.tuningModal) return false;
    this._tuningPauseMode = g.mode;
    g.gameFlowManager.setPaused(true);
    this.tuningUI?.show?.();
    return true;
  }

  hideTuningModal() {
    const g = this.game;
    if (!g.dom?.tuningModal || g.dom.tuningModal.classList.contains('hidden')) return false;
    this.tuningUI?.hide?.();
    if (this._tuningPauseMode === 'playing') g.gameFlowManager.setPaused(false);
    this._tuningPauseMode = null;
    return true;
  }

  // ─── Phase 12C: ensureTuningState ────────────────────────────────────────────

  ensureTuningState() {
    if (!this.state || typeof this.state !== 'object') return;
    if (!this.state.tuning || typeof this.state.tuning !== 'object' || Array.isArray(this.state.tuning)) this.state.tuning = {};
  }
}
