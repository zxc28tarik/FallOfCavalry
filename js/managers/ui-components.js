import * as utils from '../utils.js';
import * as CONST from '../constants.js';
import SettingsUI from '../ui/settings.js';
import { DialogFocus } from '../ui/ui-primitives.js';
import CodexUI from '../ui/codex.js';
import CampUI from '../ui/camp-ui.js';
import AccountingUI from '../ui/accounting-ui.js';
import PoiUI from '../ui/poi-ui.js';
import WorldMapOverlay from '../ui/world-map-overlay.js';
import * as campSystem from '../systems/camp.js';

export function setupSettingsUI() {
    const g = this.game;
    const toggleHints = g.dom?.toggleHints;
    g.uiManager.ensureTutorialState();
    if (toggleHints) {
      toggleHints.checked = Boolean(this.state?.tutorial?.enabled);
      if (toggleHints.dataset.boundHintToggle !== '1') {
        toggleHints.dataset.boundHintToggle = '1';
        toggleHints.addEventListener('change', (event) => {
          g.uiManager.ensureTutorialState();
          const checked = Boolean(event?.target?.checked);
          this.state.tutorial.enabled = checked;
          if (!checked) this.state.tutorial.lastShownAt = 0;
        });
      }
    }

    if (!this.settingsUI) {
      this.settingsUI = new SettingsUI({
        getSettings: () => g.settings,
        cfg: CONST.SETTINGS,
        onApply: (nextSettings) => g.gameFlowManager.applyGameSettingsPatch(nextSettings),
        getAudio: () => g.gameFlowManager.getDeviceAudio(),
        onAudio: (patch) => g.gameFlowManager.applyDeviceAudio(patch),
        onReset: () => g.gameFlowManager.resetGameSettings(),
        getStorageStatus: () => g.devicePreferencesSaved !== false,
        onClose: () => g.hudManager?.setSettingsVisible?.(false),
      });
    }

    if (!this.codexUI) this.codexUI = new CodexUI();
}

export function setupWorldMapOverlay() {
    if (this.worldMapOverlay) return;
    const g = this.game;
    this.worldMapOverlay = new WorldMapOverlay(this.state);
    this.worldMapOverlay.bind(g, {
      overlay: g.dom?.worldMapOverlay,
      canvas: g.dom?.worldMapCanvas,
      closeBtn: g.dom?.worldMapCloseBtn,
      toggleBtn: g.dom?.worldMapToggleBtn,
      summary: g.dom?.worldMapSummary,
      footer: g.dom?.worldMapFooter,
    });
    this.worldMapOverlay.setLauncherVisible(this.state?.mode === 'map');
}

export function isWorldMapVisible() {
    return Boolean(this.worldMapOverlay?.isVisible?.());
}

export function toggleWorldMapOverlay(force = null) {
    if (!this.worldMapOverlay || this.state?.mode !== 'map') {
      this.worldMapOverlay?.toggle?.(false);
      return false;
    }
    return this.worldMapOverlay.toggle(force);
}

export function refreshWorldMapOverlay(forceBase = false) {
    if (!this.worldMapOverlay?.isVisible?.()) return false;
    return this.worldMapOverlay.render(forceBase);
}

export function setupCampUI() {
    if (this.campUI) return;
    this.campUI = new CampUI({
      state: this.state,
      onClose: () => {
        if (this.state?.camp?.active) campSystem.toggleCamp(this.state);
        this.campUI?.hide?.();
      },
      onSetWatch: (level) => {
        campSystem.setWatch(this.state, level);
      },
      getInfo: () => this.getCampDisplayInfo(),
    });

    this.campUI.bind({
      root: utils.getEl('campModal'),
      closeBtn: utils.getEl('campCloseBtn'),
      status: utils.getEl('campStatusText'),
    });
}

export function setupAccountingUI() {
    const g = this.game;
    if (this.accountingUI) return;
    this.accountingUI = new AccountingUI();
    this.accountingUI.bind({
      modal: g.dom.accountingModal,
      body: g.dom.accountingBody,
      btnContinue: g.dom.btnAccountingContinue,
    });

    if (g.dom.btnAccountingContinue && !g._accountingContinueBound) {
      g._accountingContinueBound = true;
      g.dom.btnAccountingContinue.addEventListener('click', () => {
        g.uiManager.closeAccountingModal();
      });
    }
}

export function setupPoiUI() {
    const g = this.game;
    if (this.poiUI) return;
    this.poiUI = new PoiUI();
    this.poiUI.bind({
      modal: g.dom.poiModal,
      title: g.dom.poiTitle,
      desc: g.dom.poiDesc,
      cooldown: g.dom.poiCooldown,
      result: g.dom.poiResult,
      btnClose: g.dom.btnClosePoi,
      btnInvestigate: g.dom.btnPoiInvestigate,
      btnLeave: g.dom.btnPoiLeave,
    });
    this.poiUI.onLeave = () => {
      g.poiManager.resolvePoiFollowup();
      g.poiManager.activePoi = null;
    };
    this.poiUI.onInvestigate = () => {
      g.poiManager.investigateActivePoi();
    };
}

export function isInformationOverlayOpen() {
    return Boolean(this.settingsUI?.visible || this.codexUI?.visible || this.helpOverlayVisible || this.isWorldMapVisible() || this.game?.saveManager?.isSaveTransferOpen?.() || this.state?.saveLoadOpen || this.state?.accounting);
}

export function toggleHelpOverlay(force = null) {
    const g = this.game;
    const next = typeof force === 'boolean' ? force : !this.helpOverlayVisible;
    this.helpOverlayVisible = next;
    if (g.dom?.helpOverlay) g.dom.helpOverlay.classList.toggle('hidden', !next);
    if (next) { g.input?.reset?.(); this.helpDialogFocus?.enter(g.dom?.helpCloseBtn); }
    else this.helpDialogFocus?.leave();
}

export function setupHelpOverlay() {
    const g = this.game;
    if (g.dom?.helpOverlay && !this.helpDialogFocus) this.helpDialogFocus = new DialogFocus(g.dom.helpOverlay);
    const body = g.dom?.helpOverlay?.querySelector?.('.frame-dark');
    if (body) {
      body.classList.add('ui-help-controls');
      const groups = [
        ['Dünya haritası', 'Ok tuşları: kamera · F: takip · M: harita · C: şehir · K: kamp · E: incele'],
        ['Savaş', 'H: konumu koru · F: odaklan · R: geri çekil · K: vur-kaç · X: ateşi durdur'],
        ['Genel', 'Esc: kapat / duraklat · J: rehber · S: haritada ayarlar · ?: yardım'],
      ];
      body.replaceChildren();
      for (const [label, description] of groups) {
        const section = document.createElement('section');
        const title = document.createElement('h3'); title.textContent = label;
        const text = document.createElement('p'); text.textContent = description;
        section.append(title, text); body.appendChild(section);
      }
    }
    if (!g.dom?.helpCloseBtn || g.dom.helpCloseBtn.dataset.boundHelpClose === '1') return;
    g.dom.helpCloseBtn.dataset.boundHelpClose = '1';
    g.dom.helpCloseBtn.addEventListener('click', () => this.toggleHelpOverlay(false));
}

export function getCampDisplayInfo() {
    const { weight, cap } = this.game.economyManager.getLogisticsSpeedMult();
    const mult = CONST.CAMP.WATCH_MULT[this.state?.camp?.watch || 'med'] ?? 1;
    return { weight, capacity: cap, raidChance: `${Math.round(CONST.CAMP.RAID_BASE_CHANCE * mult * 100)}%` };
}

export function toggleCampMode() {
    const g = this.game;
    campSystem.ensureCampState(this.state);
    const active = campSystem.toggleCamp(this.state);
    if (active) g.uiManager.maybeShowTutorialHint({ nearSettlement: false, nearPoi: false, inCamp: true, inBattleDeploy: false, inBattleFight: false, inEncounter: false });
    if (active) {
      g.worldManager.cancelPlayerDestination();
      this.campUI?.show?.(this.getCampDisplayInfo());
      g.gameFlowManager.setLastEventLog('Kamp kuruldu.');
    } else {
      this.campUI?.hide?.();
      g.gameFlowManager.setLastEventLog('Kamptan çıkıldı.');
    }
}

export function closeAccountingModal() {
    const g = this.game;
    this.accountingUI?.hide?.();
    this.state.accounting = null;
    this.state.uiPanel = null;
    if (this.state) this.state.paused = false;
    g.worldManager.updateTransientUIState();
    g.saveManager.runAutosave('accounting-close');
    return true;
}
