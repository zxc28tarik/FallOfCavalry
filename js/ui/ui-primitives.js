// Shared DOM presentation helpers. No game state or gameplay policy here.
export function escapeUiText(value) {
  return String(value ?? '').replace(/[&<>"']/g, ch => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[ch]);
}

export function clampTooltipPosition(x, y, width, height, viewportWidth, viewportHeight, margin = 8) {
  const fit = (v, size, extent) => Math.max(margin, Math.min(Number.isFinite(v) ? v : margin, Math.max(margin, extent - size - margin)));
  return { x: fit(x, width, viewportWidth), y: fit(y, height, viewportHeight) };
}

export function resolveFilteredSelection(items, currentId) {
  return items.some(item => item.id === currentId) ? currentId : (items[0]?.id ?? null);
}

const FOCUSABLE = 'button:not(:disabled), input:not(:disabled), select:not(:disabled), textarea:not(:disabled), a[href], [tabindex]:not([tabindex="-1"])';

export class DialogFocus {
  constructor(root) {
    this.root = root;
    this.previous = null;
    this.active = false;
    this.onKey = event => {
      if (!this.active || event.key !== 'Tab') return;
      const items = Array.from(this.root.querySelectorAll(FOCUSABLE)).filter(el => el.getClientRects().length > 0);
      if (!items.length) { event.preventDefault(); return; }
      const first = items[0], last = items[items.length - 1];
      if (event.shiftKey && (document.activeElement === first || !this.root.contains(document.activeElement))) {
        event.preventDefault(); last.focus();
      } else if (!event.shiftKey && (document.activeElement === last || !this.root.contains(document.activeElement))) {
        event.preventDefault(); first.focus();
      }
    };
    root?.addEventListener?.('keydown', this.onKey);
  }
  enter(initial = null) {
    if (!this.root || this.active) return;
    this.active = true;
    this.previous = document.activeElement;
    (initial || this.root.querySelector(FOCUSABLE))?.focus?.();
  }
  leave() {
    if (!this.active) return;
    this.active = false;
    // Hidden controls can retain focus until the browser's next rendering step.
    // Clear that focus synchronously before restoring the previous visible control.
    if (this.root?.contains(document.activeElement)) document.activeElement.blur?.();
    if (this.previous?.isConnected && this.previous.getClientRects?.().length) {
      this.previous.focus?.();
    } else {
      const canvas = document.getElementById('gameCanvas');
      if (canvas?.getClientRects?.().length) canvas.focus?.({ preventScroll: true });
    }
    this.previous = null;
  }
}
