export default class CampUI {
  constructor({ state, onClose, onSetWatch, getInfo }) {
    this.state = state;
    this.onClose = onClose;
    this.onSetWatch = onSetWatch;
    this.getInfo = getInfo;
    this.info = {};
    this.bound = false;
    this.dom = {};
  }

  bind(dom) {
    if (this.bound) return;
    this.bound = true;
    this.dom = dom || {};

    this.dom.closeBtn?.addEventListener('click', () => this.onClose?.());
    this.dom.root?.addEventListener('click', (event) => {
      const btn = event.target?.closest?.('[data-watch-level]');
      if (!btn) return;
      this.onSetWatch?.(btn.dataset.watchLevel);
      this.refresh();
    });
  }

  show(info = {}) {
    this.info = {};
    this.refresh(info);
    this.dom.root?.classList.remove('hidden');
  }

  hide() {
    this.dom.root?.classList.add('hidden');
  }

  refresh(info = {}) {
    this.info = { ...this.info, ...info, ...(this.getInfo?.() || {}) };
    const watch = this.state?.camp?.watch || 'med';
    const watchLabel = { low: 'Düşük', med: 'Orta', high: 'Yüksek' }[watch] || '—';
    const food = Number.isFinite(this.state?.supplies?.food) ? this.state.supplies.food.toFixed(1) : '—';
    const number = value => Number.isFinite(value) ? String(value) : '—';
    if (this.dom.status) {
      this.dom.status.textContent = `Erzak: ${food} | Yük: ${number(this.info.weight)}/${number(this.info.capacity)} | Baskın olasılığı: ${this.info.raidChance ?? '—'} | Nöbet: ${watchLabel}`;
    }

    if (this.dom.root) {
      this.dom.root.querySelectorAll('[data-watch-level]').forEach((el) => {
        const active = el.dataset.watchLevel === watch;
        el.setAttribute?.('aria-pressed', String(active));
        el.classList.toggle('btn-gold', active);
        el.classList.toggle('btn-dark', !active);
      });
    }
  }
}
