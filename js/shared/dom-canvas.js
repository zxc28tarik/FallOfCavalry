// =============================================================================
// CANVAS UTILITIES
// =============================================================================

/**
 * Rounded rectangle path (for older browsers)
 */
export function roundRect(ctx, x, y, w, h, r) {
  if (ctx.roundRect) {
    ctx.roundRect(x, y, w, h, r);
    return;
  }
  
  const rr = Math.min(r, w * 0.5, h * 0.5);
  ctx.beginPath();
  ctx.moveTo(x + rr, y);
  ctx.lineTo(x + w - rr, y);
  ctx.quadraticCurveTo(x + w, y, x + w, y + rr);
  ctx.lineTo(x + w, y + h - rr);
  ctx.quadraticCurveTo(x + w, y + h, x + w - rr, y + h);
  ctx.lineTo(x + rr, y + h);
  ctx.quadraticCurveTo(x, y + h, x, y + h - rr);
  ctx.lineTo(x, y + rr);
  ctx.quadraticCurveTo(x, y, x + rr, y);
}

/**
 * Draw text with shadow
 */
export function drawTextShadow(ctx, text, x, y, color = '#fff', shadowColor = '#000') {
  ctx.save();
  
  // Shadow
  ctx.fillStyle = shadowColor;
  ctx.fillText(text, x + 2, y + 2);
  
  // Main text
  ctx.fillStyle = color;
  ctx.fillText(text, x, y);
  
  ctx.restore();
}

// =============================================================================
// DOM UTILITIES
// =============================================================================


const warningState = {
  emitted: new Set(),
};

export function warnOnce(key, message) {
  if (warningState.emitted.has(key)) return;
  warningState.emitted.add(key);
  console.warn(message);
}

export function devLog(stateOrBool, ...args) {
  const enabled = typeof stateOrBool === 'boolean'
    ? stateOrBool
    : Boolean(stateOrBool && typeof stateOrBool === 'object' && stateOrBool.devMode);
  if (!enabled) return;
  console.log(...args);
}

/**
 * Güvenli element text setter
 */
export const safeText = (el, value) => {
  if (el && 'textContent' in el) {
    el.textContent = String(value ?? '');
  }
};

/**
 * Güvenli class toggle
 */
export const safeClass = (el, action, className) => {
  if (!el || !el.classList || typeof action !== 'string') return;

  const classAction = el.classList[action];
  if (typeof classAction !== 'function') return;

  classAction.call(el.classList, className);
};

/**
 * Güvenli attribute setter
 */
export const safeAttr = (el, attr, value) => {
  if (!el || typeof el.setAttribute !== 'function' || typeof attr !== 'string' || !attr) return;
  el.setAttribute(attr, value);
};

/**
 * Get element safely
 */
export const getEl = (id, options = null) => {
  if (typeof document === 'undefined' || typeof document.getElementById !== 'function') {
    return null;
  }

  if (typeof id !== 'string' || !id) {
    return null;
  }

  const el = document.getElementById(id);
  const silent = Boolean(options && typeof options === 'object' && options.silent === true);
  if (!el && !silent) {
    warnOnce(`dom:missing:${id}`, `[DOM] Missing element id: ${id}`);
  }

  return el;
};

/**
 * Create element with attributes
 */
export const createElement = (tag, attrs = {}) => {
  if (typeof document === 'undefined' || typeof document.createElement !== 'function') {
    return null;
  }

  if (typeof tag !== 'string' || !tag) {
    return null;
  }

  const el = document.createElement(tag);
  const safeAttrs = attrs && typeof attrs === 'object' ? attrs : {};

  Object.entries(safeAttrs).forEach(([key, value]) => {
    if (key === 'class') {
      el.className = value;
    } else if (key === 'text') {
      el.textContent = value;
    } else if (key === 'html') {
      el.innerHTML = value;
    } else if (typeof key === 'string' && key) {
      el.setAttribute(key, value);
    }
  });
  return el;
};
