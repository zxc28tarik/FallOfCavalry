import { FACTIONS } from '../constants.js';
import * as utils from '../utils.js';
import { parseWorldSeed, STARTING_ROSTER_COUNTS } from '../systems/new-game-start.js';

const PLAYABLE_FACTIONS = FACTIONS.filter((faction) => faction?.playable !== false);

export default class StartScreen {
  constructor({ state, saveSystem, onStart, onContinue, onLoad, onBack }) {
    this.state = state;
    this.saveSystem = saveSystem;
    this.onStart = onStart;
    this.onContinue = onContinue;
    this.onLoad = onLoad;
    this.onBack = onBack;

    this.dom = {};
    this.bound = false;
    this.selectedId = null;
    this.loading = false;
    this.statusMessage = '';
    this.progressEl = null;
  }

  bind(dom) {
    if (this.bound) return;
    this.bound = true;
    this.dom = dom || {};
    if (!this.dom.factionGrid) this.dom.factionGrid = utils.getEl('factionGrid');

    this.renderFactionGrid();

    this.dom.factionGrid?.addEventListener('click', (event) => {
      if (this.loading) return;
      const card = event.target?.closest?.('.faction-card');
      if (!card) return;
      this.selectFaction(card.dataset.factionId);
    });

    this.dom.btnStart?.addEventListener('click', async () => {
      if (this.loading) return;
      const faction = PLAYABLE_FACTIONS.find((item) => item.id === this.selectedId);
      if (!faction) {
        this.setInfoMessage('Önce sancak seçmelisin.');
        return;
      }
      const seed = this.readSeed();
      if (seed === null) return;
      this.setLoading(true, 'Dünya hazırlanıyor…');
      try {
        await this.onStart?.({ faction, seed });
      } catch {
        this.setInfoMessage('Oyun başlatılamadı. Yeniden deneyebilirsin.');
      } finally {
        this.setLoading(false);
      }
    });

    this.dom.btnContinue?.addEventListener('click', async () => {
      if (this.loading) return;
      await this.onContinue?.();
    });

    this.dom.btnLoadStart?.addEventListener('click', () => {
      if (this.loading) return;
      const ok = this.onLoad?.();
      if (ok === false) this.setInfoMessage('Kayit yukleme arayuzu yok; autosave yok.');
    });

    this.dom.btnBackToMainMenu?.addEventListener('click', () => {
      if (!this.loading && !this.state?.saveLoadOpen) this.onBack?.();
    });

    this.dom.seedInput?.addEventListener('input', () => {
      this.statusMessage = '';
      this.refresh();
    });
    this.dom.randomSeedBtn?.addEventListener('click', () => {
      const seed = this.randomSeed();
      if (this.dom.seedInput) this.dom.seedInput.value = String(seed);
      this.statusMessage = '';
      this.refresh();
    });

    if (this.dom.seedInput) {
      this.dom.seedInput.value = String(this.state?.seed ?? 1337);
    }

    this.refresh();
  }

  ensureProgressElement() {
    if (this.progressEl || !this.dom.startSaveInfo) return this.progressEl;
    const wrap = document.createElement('div');
    wrap.className = 'mt-2 h-2 w-full rounded bg-black/30 overflow-hidden hidden';
    wrap.setAttribute('role', 'progressbar');
    wrap.setAttribute('aria-label', 'Dünya yükleme ilerlemesi');
    wrap.setAttribute('aria-valuemin', '0');
    wrap.setAttribute('aria-valuemax', '100');
    wrap.setAttribute('aria-valuenow', '0');
    const bar = document.createElement('div');
    bar.className = 'h-full bg-amber-400 transition-all';
    bar.style.width = '0%';
    wrap.appendChild(bar);
    this.dom.startSaveInfo.insertAdjacentElement('afterend', wrap);
    this.progressEl = { wrap, bar };
    return this.progressEl;
  }

  renderFactionGrid() {
    const grid = this.dom.factionGrid;
    if (!grid) return;
    grid.innerHTML = '';

    PLAYABLE_FACTIONS.forEach((faction) => {
      const card = document.createElement('button');
      card.type = 'button';
      card.className = 'action-btn btn-dark faction-card';
      card.dataset.factionId = faction.id;
      card.innerHTML = `<div class="font-bold" style="color:${faction.color}"></div><div class="text-xs opacity-80 mt-1"></div>`;
      const title = card.querySelector('.font-bold');
      const doctrine = card.querySelector('.text-xs');
      if (title) title.textContent = faction.name;
      if (doctrine) doctrine.textContent = faction.doctrine;
      grid.appendChild(card);
    });
  }

  selectFaction(id) {
    if (this.loading || !PLAYABLE_FACTIONS.some(faction => faction.id === id)) return;
    this.selectedId = id;
    this.statusMessage = '';
    this.refresh();
  }

  refresh() {
    const selected = PLAYABLE_FACTIONS.find((faction) => faction.id === this.selectedId) || null;
    this.dom.factionGrid?.querySelectorAll('.faction-card').forEach((el) => {
      const active = el.dataset.factionId === this.selectedId;
      el.classList.toggle('btn-gold', active);
      el.classList.toggle('btn-dark', !active);
      el.disabled = this.loading;
      el.setAttribute('aria-pressed', String(active));
    });

    if (this.dom.selectedFactionName) this.dom.selectedFactionName.textContent = selected?.name || '-';
    if (this.dom.selectedFactionDesc) this.dom.selectedFactionDesc.textContent = selected?.desc || '-';
    if (this.dom.selectedFactionDoc) this.dom.selectedFactionDoc.textContent = selected?.doctrine || '-';
    if (this.dom.selectedFactionArmy) this.dom.selectedFactionArmy.textContent = selected
      ? `${STARTING_ROSTER_COUNTS.infantry} piyade · ${STARTING_ROSTER_COUNTS.archer} okçu` : '—';
    if (this.dom.selectedFactionGold) this.dom.selectedFactionGold.textContent = selected ? String(selected.startingGold) : '—';
    if (this.dom.selectedFactionRenown) this.dom.selectedFactionRenown.textContent = selected ? String(selected.startingRenown) : '—';
    const seedValid = this.readSeed() !== null;
    if (this.dom.seedInput) {
      this.dom.seedInput.disabled = this.loading;
      this.dom.seedInput.setAttribute('aria-invalid', String(!seedValid));
    }
    if (this.dom.randomSeedBtn) this.dom.randomSeedBtn.disabled = this.loading;
    if (this.dom.btnStart) this.dom.btnStart.disabled = this.loading || !selected || !seedValid;

    const hasSave = Boolean(this.saveSystem?.hasSave?.());
    if (this.dom.btnContinue) this.dom.btnContinue.disabled = this.loading || !hasSave;
    if (this.dom.btnLoadStart) this.dom.btnLoadStart.disabled = this.loading;
    if (this.dom.btnBackToMainMenu) this.dom.btnBackToMainMenu.disabled = this.loading;
    if (!this.loading && this.dom.startSaveInfo) {
      this.dom.startSaveInfo.textContent = this.statusMessage || (!seedValid
        ? 'Geçerli bir dünya kodu gir.'
        : hasSave ? 'Kayıt bulundu. Yeni oyun otomatik kayıt yuvasını daha sonra değiştirebilir.' : 'Sancak ve dünya kodu hazır olduğunda sefere başlayabilirsin.');
    }
  }

  setInfoMessage(message) {
    this.statusMessage = String(message || '');
    if (!this.dom.startSaveInfo) return;
    this.dom.startSaveInfo.textContent = this.statusMessage;
  }

  setLoading(isLoading, message = '') {
    this.loading = Boolean(isLoading);
    if (message) this.setInfoMessage(message);
    const progress = this.ensureProgressElement();
    if (progress) {
      progress.wrap.classList.toggle('hidden', !this.loading);
      if (this.loading) {
        progress.bar.style.width = '0%';
        progress.wrap.setAttribute('aria-valuenow', '0');
      }
    }
    this.refresh();
  }

  setLoadingProgress(progress, message = '') {
    const percent = Math.max(0, Math.min(100, Math.floor(Number(progress) || 0)));
    const progressEl = this.ensureProgressElement();
    if (progressEl) {
      progressEl.wrap.classList.remove('hidden');
      progressEl.bar.style.width = `${percent}%`;
      progressEl.wrap.setAttribute('aria-valuenow', String(percent));
    }
    this.setInfoMessage(`${message || 'Harita yukleniyor'} ${percent}%`);
  }

  readSeed() {
    return parseWorldSeed(this.dom.seedInput?.value ?? this.state?.seed ?? 1337);
  }

  randomSeed() {
    return 1 + Math.floor(Math.random() * 2147483647);
  }
}
