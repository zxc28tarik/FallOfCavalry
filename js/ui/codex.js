import { getCodexTopics, searchCodexTopics } from '../systems/codex.js';
import { DialogFocus, resolveFilteredSelection, escapeUiText } from './ui-primitives.js';

export default class CodexUI {
  constructor({ onClose } = {}) {
    this.onClose = typeof onClose === 'function' ? onClose : null;
    this.dom = {};
    this.visible = false;
    this.activeTopicId = null;
  }

  bind() {
    if (this.dom.root) return;
    const root = document.createElement('div');
    root.className = 'modal-wrap hidden';
    root.id = 'codexOverlay';
    root.setAttribute('role', 'dialog');
    root.setAttribute('aria-modal', 'true');
    root.setAttribute('aria-labelledby', 'codexTitle');
    root.innerHTML = `
      <div class="modal-card max-w-4xl">
        <div class="flex items-start justify-between gap-4">
          <div>
            <h2 id="codexTitle" class="royal-font text-2xl font-extrabold">Oyun Rehberi</h2>
            <div class="mt-1 text-sm opacity-85">Mekanik özeti ve kontroller.</div>
          </div>
          <button data-role="close" class="action-btn btn-dark">Kapat</button>
        </div>
        <div class="mt-3">
          <label for="codexSearch" class="ui-field-label">Konu ara</label>
          <input id="codexSearch" data-role="search" type="search" class="select-dark" placeholder="Örn. morale, flank, kamera" />
          <div data-role="count" class="ui-small-note" role="status"></div>
        </div>
        <div class="mt-3 grid grid-cols-1 md:grid-cols-3 gap-3">
          <div data-role="list" class="frame-dark p-3 text-sm max-h-[380px] overflow-auto"></div>
          <div data-role="detail" class="frame-dark p-3 text-sm leading-relaxed md:col-span-2">Bir konu seç.</div>
        </div>
      </div>
    `;
    document.body.appendChild(root);

    this.dom.root = root;
    this.dom.search = root.querySelector('[data-role="search"]');
    this.dom.list = root.querySelector('[data-role="list"]');
    this.dom.detail = root.querySelector('[data-role="detail"]');
    this.dom.close = root.querySelector('[data-role="close"]');
    this.dom.count = root.querySelector('[data-role="count"]');
    this.dialogFocus = new DialogFocus(root);

    this.dom.close?.addEventListener('click', () => this.hide());
    this.dom.search?.addEventListener('input', () => { this.renderList(this.dom.search.value); this.renderDetail(); });
    this.dom.list?.addEventListener('click', (event) => {
      const btn = event.target.closest?.('[data-topic-id]');
      if (!btn) return;
      this.activeTopicId = btn.dataset.topicId;
      this.renderList(this.dom.search.value);
      this.renderDetail();
      Array.from(this.dom.list.querySelectorAll('[data-topic-id]')).find(el => el.dataset.topicId === this.activeTopicId)?.focus();
    });

    const allTopics = getCodexTopics();
    this.activeTopicId = allTopics[0]?.id || null;
    this.renderList('');
    this.renderDetail();
  }

  renderList(query = '') {
    const topics = searchCodexTopics(query);
    this.activeTopicId = resolveFilteredSelection(topics, this.activeTopicId);
    if (this.dom.count) this.dom.count.textContent = `${topics.length} konu`;
    this.dom.list.innerHTML = topics.map((topic) => {
      const active = topic.id === this.activeTopicId;
      return `<button type="button" data-topic-id="${escapeUiText(topic.id)}" aria-pressed="${active}" class="ui-list-choice ${active ? 'is-active' : ''}">${escapeUiText(topic.title)}<span class="ui-small-note">${escapeUiText(topic.category)}</span></button>`;
    }).join('') || '<div class="opacity-70">Sonuç yok.</div>';
  }

  renderDetail() {
    const topic = getCodexTopics().find((item) => item.id === this.activeTopicId);
    if (!topic) {
      this.dom.detail.textContent = 'Aramana uygun konu bulunamadı.';
      return;
    }
    this.dom.detail.innerHTML = `
      <div class="text-xs uppercase opacity-70">${escapeUiText(topic.category)}</div>
      <div class="royal-font text-xl mt-1">${escapeUiText(topic.title)}</div>
      <div class="mt-3">${escapeUiText(topic.body)}</div>
      <div class="mt-3 text-xs opacity-70">Etiketler: ${escapeUiText((topic.tags || []).join(', '))}</div>
    `;
  }

  show() {
    this.bind();
    this.visible = true;
    this.dom.root?.classList.remove('hidden');
    this.dialogFocus?.enter(this.dom.search);
  }

  hide() {
    this.visible = false;
    this.dom.root?.classList.add('hidden');
    this.onClose?.();
    this.dialogFocus?.leave();
  }

  toggle() {
    if (this.visible) this.hide();
    else this.show();
  }
}
