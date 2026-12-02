import * as CONST from '../constants.js';
import { asObject, normalizePayload } from './save-normalization.js';
export { normalizeBuildingState } from './save-normalization.js';
export class SaveSystem {
  constructor() {
    this.SAVE_KEY = CONST.SAVE.KEY;
    this.AUTOSAVE_KEY = CONST.SAVE.AUTOSAVE_KEY;
    this.VERSION = CONST.SAVE.VERSION;
    this.warnedKeys = new Set();
    this.slotKeys = {
      autosave: this.AUTOSAVE_KEY || `${this.SAVE_KEY}:autosave`,
      manual1: `${this.SAVE_KEY}:manual1`,
      manual2: `${this.SAVE_KEY}:manual2`,
    };
  }

  warnOnce(key, message) {
    if (this.warnedKeys.has(key)) return;
    this.warnedKeys.add(key);
    console.warn(message);
  }

  getStorage() {
    try {
      const storage = globalThis.localStorage;
      if (
        storage
        && typeof storage.getItem === 'function'
        && typeof storage.setItem === 'function'
        && typeof storage.removeItem === 'function'
      ) {
        return storage;
      }
    } catch {
      this.warnOnce('storage-access', '[SaveSystem] Storage unavailable');
      return null;
    }

    this.warnOnce('storage-missing', '[SaveSystem] Storage unavailable');
    return null;
  }

  safeStringify(data) {
    try {
      return JSON.stringify(data);
    } catch {
      this.warnOnce('json-stringify', '[SaveSystem] Save serialization failed');
      return null;
    }
  }

  safeParse(json) {
    try {
      const data = JSON.parse(json);
      if (!asObject(data)) return null;
      return data;
    } catch {
      this.warnOnce('json-parse', '[SaveSystem] Save data parse failed');
      return null;
    }
  }

  getSlotKey(slot = 'manual1') {
    return this.slotKeys[slot] || this.slotKeys.manual1;
  }

  result(ok, extra = {}) {
    return { ok, success: ok, ...extra };
  }

  storageSetItem(key, value) {
    const storage = this.getStorage();
    if (!storage) return false;

    try {
      storage.setItem(key, value);
      return true;
    } catch {
      this.warnOnce(`storage-set:${key}`, '[SaveSystem] Storage write failed');
      return false;
    }
  }

  storageGetItem(key) {
    const storage = this.getStorage();
    if (!storage) return null;

    try {
      return storage.getItem(key);
    } catch {
      this.warnOnce(`storage-get:${key}`, '[SaveSystem] Storage read failed');
      return null;
    }
  }
  normalizePayload(payload) {
    return normalizePayload.call(this, payload);
  }

  saveSlot(slot, payload) {
    const key = this.getSlotKey(slot);
    const json = this.safeStringify(payload);
    if (!json) return this.result(false, { reason: 'stringify_failed' });
    const ok = this.storageSetItem(key, json);
    if (!ok) return this.result(false, { reason: 'storage_write_failed' });
    return this.result(true);
  }

  loadSlot(slot) {
    const key = this.getSlotKey(slot);
    const json = this.storageGetItem(key);
    if (!json) return this.result(false, { reason: 'missing_slot' });
    const parsed = this.safeParse(json);
    if (!parsed) return this.result(false, { reason: 'parse_failed' });
    return this.normalizePayload(parsed);
  }

  hasSave() {
    return this.hasSlot('autosave');
  }

  hasAnySave() {
    return this.hasSlot('autosave') || this.hasSlot('manual1') || this.hasSlot('manual2');
  }

  hasSlot(slot) {
    return this.storageGetItem(this.getSlotKey(slot)) !== null;
  }

  exportSlot(slot) {
    const key = this.getSlotKey(slot);
    const raw = this.storageGetItem(key);
    if (!raw) return null;
    const parsed = this.safeParse(raw);
    if (!parsed) return null;
    return JSON.stringify(parsed, null, 2);
  }

  importToSlot(slot, jsonText) {
    const parsed = this.safeParse(jsonText);
    if (!parsed) return this.result(false, { reason: 'parse_failed' });
    const normalized = this.normalizePayload(parsed);
    if (!normalized.ok) return normalized;
    const stored = this.storageSetItem(this.getSlotKey(slot), this.safeStringify(normalized.data));
    return stored ? this.result(true) : this.result(false, { reason: 'storage_write_failed' });
  }

  // Backward compatibility wrappers
  save(state, isAutosave = false) {
    const slot = isAutosave ? 'autosave' : 'manual1';
    return this.saveSlot(slot, state);
  }

  load(isAutosave = false) {
    const slot = isAutosave ? 'autosave' : 'manual1';
    return this.loadSlot(slot);
  }

  hasAutosave() {
    return this.hasSlot('autosave');
  }

  deleteSave() {
    const storage = this.getStorage();
    if (!storage) return false;
    try { storage.removeItem(this.getSlotKey('manual1')); return true; }
    catch { return false; }
  }

  deleteAutosave() {
    const storage = this.getStorage();
    if (!storage) return false;
    try { storage.removeItem(this.getSlotKey('autosave')); return true; }
    catch { return false; }
  }


  loadLatest() {
    const latest = this.loadSlot('autosave');
    if (!latest?.ok || !latest.data) return null;
    return latest.data;
  }

  openLoadPanel() {
    return false;
  }

  export(slot = 'manual1') {
    return this.exportSlot(slot);
  }
}

export default SaveSystem;
