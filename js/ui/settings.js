import { applySettingsPatch, createDefaultSettings } from '../systems/settings.js';
import { DEFAULT_AUDIO } from '../systems/device-preferences.js';

export default class SettingsUI {
  constructor({ getSettings, onApply, getAudio, onAudio, onReset, getStorageStatus, cfg, onClose } = {}) {
    this.getSettings = typeof getSettings === 'function' ? getSettings : (() => ({}));
    this.getAudio = getAudio || (() => DEFAULT_AUDIO);
    this.onAudio = onAudio;
    this.onReset = onReset;
    this.getStorageStatus = getStorageStatus || (() => true);
    this.onApply = typeof onApply === 'function' ? onApply : null;
    this.cfg = cfg || {};
    this.onClose = typeof onClose === 'function' ? onClose : null;
    this.dom = {};
    this.visible = false;
    this.returnFocus = null;
  }

  bind() {
    if (this.dom.root) return;
    const root = document.getElementById('mainMenuSettingsPanel') || document.createElement('div');
    root.className = 'modal-wrap settings-overlay hidden';
    root.id = 'mainMenuSettingsPanel';
    root.setAttribute('role', 'dialog');
    root.setAttribute('aria-modal', 'true');
    root.setAttribute('aria-labelledby', 'settingsTitle');
    root.innerHTML = `
      <div class="modal-card settings-card">
        <header class="settings-header">
          <h2 id="settingsTitle" class="royal-font">Ayarlar</h2>
          <button id="menuBtnCloseSettings" data-role="close" type="button" class="action-btn btn-dark">Kapat</button>
        </header>
        <section class="settings-section" aria-labelledby="settingsSound">
          <h3 id="settingsSound">Ses</h3>
          <label class="settings-range" for="menuMasterVolume"><span>Genel ses</span><output data-volume-output="master"></output><input id="menuMasterVolume" data-volume="master" type="range" min="0" max="100" step="1"></label>
          <label class="settings-range" for="settingsMusicVolume"><span>Müzik</span><output data-volume-output="music"></output><input id="settingsMusicVolume" data-volume="music" type="range" min="0" max="100" step="1"></label>
          <label class="settings-range" for="settingsSfxVolume"><span>Ses efektleri</span><output data-volume-output="sfx"></output><input id="settingsSfxVolume" data-volume="sfx" type="range" min="0" max="100" step="1"></label>
          <p class="settings-note">Ses kaynakları mevcut olduğunda uygulanır. Ortam ve savaş sesi henüz ayrı kanallar değil.</p>
        </section>
        <section class="settings-section" aria-labelledby="settingsVisual">
          <h3 id="settingsVisual">Görseller ve erişilebilirlik</h3>
          <label class="settings-toggle"><span>Savaş efektleri</span><input data-role="fx" type="checkbox"></label>
          <label class="settings-toggle"><span>Kamera sarsıntısı</span><input data-role="shake" type="checkbox"></label>
          <p class="settings-note">Mevcut savaş çiziminde geçerlidir. Hava görselleri bu sürümde kapalıdır.</p>
        </section>
        <section class="settings-section" aria-labelledby="settingsDifficulty">
          <h3 id="settingsDifficulty">Kampanya zorluğu</h3>
          <div class="settings-difficulty">
            <button data-role="difficulty" data-value="0.8" type="button" class="action-btn btn-dark">Kolay</button>
            <button data-role="difficulty" data-value="1.0" type="button" class="action-btn btn-dark">Normal</button>
            <button data-role="difficulty" data-value="1.3" type="button" class="action-btn btn-dark">Zor</button>
          </div>
          <p data-role="difficulty-readout" class="settings-note"></p>
        </section>
        <footer class="settings-footer">
          <p data-role="storage-status" class="settings-note" role="status"></p>
          <button data-role="reset" type="button" class="action-btn btn-dark">Varsayılana dön</button>
        </footer>
      </div>`;
    if (!root.isConnected) document.body.appendChild(root);
    this.dom.root = root;
    this.dom.fx = root.querySelector('[data-role="fx"]');
    this.dom.shake = root.querySelector('[data-role="shake"]');
    this.dom.close = root.querySelector('[data-role="close"]');
    this.dom.difficultyButtons = Array.from(root.querySelectorAll('[data-role="difficulty"]'));
    this.dom.difficultyReadout = root.querySelector('[data-role="difficulty-readout"]');
    this.dom.storageStatus = root.querySelector('[data-role="storage-status"]');
    this.dom.volumes = Array.from(root.querySelectorAll('[data-volume]'));
    this.dom.close?.addEventListener('click', () => this.hide());
    this.dom.fx?.addEventListener('change', e => this.patch({ fxEnabled: e.target.checked }));
    this.dom.shake?.addEventListener('change', e => this.patch({ cameraShakeEnabled: e.target.checked }));
    this.dom.volumes.forEach(input => input.addEventListener('input', () => {
      this.onAudio?.({ [input.dataset.volume]: Number(input.value) / 100 });
      this.syncFromState();
    }));
    this.dom.difficultyButtons.forEach(btn => btn.addEventListener('click', () => this.patch({ difficultyMult: Number(btn.dataset.value) })));
    root.querySelector('[data-role="reset"]')?.addEventListener('click', () => {
      if (this.onReset) this.onReset();
      else this.onApply?.(createDefaultSettings(this.cfg));
      this.syncFromState();
    });
    root.addEventListener('keydown', e => {
      if (e.key !== 'Tab') return;
      const focusable = Array.from(root.querySelectorAll('button:not(:disabled), input:not(:disabled)'));
      if (!focusable.length) return;
      const first = focusable[0], last = focusable[focusable.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    });
  }

  patch(patch) {
    const settings = applySettingsPatch(this.getSettings(), patch, this.cfg);
    this.onApply?.(settings);
    this.syncFromState();
  }

  syncFromState() {
    const settings = this.getSettings() || {};
    if (this.dom.fx) this.dom.fx.checked = Boolean(settings.fxEnabled);
    if (this.dom.shake) this.dom.shake.checked = Boolean(settings.cameraShakeEnabled);
    const diff = Number(settings.difficultyMult ?? 1);
    this.dom.difficultyButtons?.forEach(btn => {
      const active = Math.abs(Number(btn.dataset.value) - diff) < 0.001;
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-pressed', String(active));
    });
    if (this.dom.difficultyReadout) this.dom.difficultyReadout.textContent = `Düşman sağlık ve saldırı çarpanı: ×${diff.toFixed(1)}. Yeni oluşturulan düşman birlikleri için.`;
    const audio = this.getAudio();
    this.dom.volumes?.forEach(input => {
      const value = Math.round((audio[input.dataset.volume] ?? DEFAULT_AUDIO[input.dataset.volume]) * 100);
      input.value = String(value);
      const output = this.dom.root.querySelector(`[data-volume-output="${input.dataset.volume}"]`);
      if (output) output.textContent = `%${value}`;
    });
    if (this.dom.storageStatus) this.dom.storageStatus.textContent = this.getStorageStatus()
      ? 'Ses ve görsel tercihler cihazda; zorluk kampanya kaydında saklanır.'
      : 'Cihazda saklama başarısız. Ayarlar bu oturumda geçerli.';
  }

  show() {
    this.bind();
    if (this.visible) return;
    this.returnFocus = document.activeElement;
    this.visible = true;
    this.syncFromState();
    this.dom.root?.classList.remove('hidden');
    this.dom.close?.focus();
  }

  hide() {
    if (!this.visible) return;
    this.visible = false;
    this.dom.root?.classList.add('hidden');
    this.onClose?.();
    this.returnFocus?.focus?.();
    this.returnFocus = null;
  }

  toggle() {
    if (this.visible) this.hide();
    else this.show();
  }
}
