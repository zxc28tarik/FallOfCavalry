/**
 * DevManager — Phase 9C
 * Handles smoke test execution, debug panel setup, and debug toggle.
 */


import { runSmokeScenarios } from './dev-smoke-scenarios.js';

export class DevManager {
  constructor(gameState) {
    this.state = gameState;
    this.game = null;
    this.smokeResults = [];
  }

  init(game) {
    this.game = game;
  }

  // ─── Phase 9C: Dev/debug methods ─────────────────────────────────────────────

  setupDebugSmokePanel() {
    const g = this.game;
    if (!g.dom?.debugOverlay) return;
    if (!this.state?.devMode) {
      g.dom.debugOverlay.classList.add('hidden');
      g.dom.debugOverlay.innerHTML = '';
      return;
    }
    if (g.dom.debugOverlay.dataset.smokeReady === '1') return;
    g.dom.debugOverlay.dataset.smokeReady = '1';
    g.dom.debugOverlay.innerHTML = '<div id="debugInfo" class="debug-info"></div><div class="debug-actions"><button id="btnOpenTuning" class="action-btn btn-dark text-xs">Tuning</button><button id="btnRunSmoke" class="action-btn btn-dark text-xs">Run Smoke</button><pre id="smokeResults" class="smoke-results"></pre></div>';
    g.dom.btnRunSmoke = g.dom.debugOverlay.querySelector('#btnRunSmoke');
    g.dom.btnOpenTuning = g.dom.debugOverlay.querySelector('#btnOpenTuning');
    g.dom.smokeResults = g.dom.debugOverlay.querySelector('#smokeResults');

    if (g.dom.btnOpenTuning && !g._tuningDebugBtnBound) {
      g._tuningDebugBtnBound = true;
      g.dom.btnOpenTuning.addEventListener('click', () => { g.tuningManager.showTuningModal(); });
    }

    if (g.dom.btnRunSmoke && !g._smokeBtnBound) {
      g._smokeBtnBound = true;
      g.dom.btnRunSmoke.addEventListener('click', async () => {
        await this.runSmokeScenarios();
      });
    }

    if (typeof window !== 'undefined' && this.state?.devMode) {
      window.__FOC_RUN_SMOKE__ = () => this.runSmokeScenarios();
    }
  }

  async runSmokeScenarios() {
    return runSmokeScenarios.call(this);
  }

  toggleDebug() {
    const g = this.game;
    if (!this.state?.devMode || !this.state?.debug) return;

    this.state.debug.enabled = !this.state.debug.enabled;

    if (g.dom.debugOverlay) {
      if (this.state.debug.enabled) {
        g.dom.debugOverlay.classList.remove('hidden');
      } else {
        g.dom.debugOverlay.classList.add('hidden');
      }
    }
  }

  // ─── Phase 12C: appendSmokeResults ───────────────────────────────────────────

  appendSmokeResults(results) {
    const g = this.game;
    if (!g.dom?.smokeResults) return;
    const rows = (results || []).map((r) => `${r.ok ? '✅' : '❌'} ${r.name}: ${r.msg}`);
    g.dom.smokeResults.textContent = rows.join('\n');
  }
}
