// Device-local presentation preferences; campaign difficulty remains in game settings.
export const DEVICE_PREFS_KEY = 'foc.device-preferences.v1';
export const DEFAULT_AUDIO = Object.freeze({ master: 1, music: 0.5, sfx: 0.8 });
export function normalizeVolume(value, fallback) {
  return typeof value === 'number' && Number.isFinite(value) ? Math.min(1, Math.max(0, value)) : fallback;
}
export function normalizeDevicePreferences(raw = {}) {
  const value = raw && typeof raw === 'object' ? raw : {};
  return {
    master: normalizeVolume(value.master, DEFAULT_AUDIO.master),
    music: normalizeVolume(value.music, DEFAULT_AUDIO.music),
    sfx: normalizeVolume(value.sfx, DEFAULT_AUDIO.sfx),
    fxEnabled: typeof value.fxEnabled === 'boolean' ? value.fxEnabled : true,
    cameraShakeEnabled: typeof value.cameraShakeEnabled === 'boolean' ? value.cameraShakeEnabled : true,
  };
}
export function readDevicePreferences(storage) {
  try {
    const raw = (storage ?? globalThis.localStorage)?.getItem(DEVICE_PREFS_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    return parsed && typeof parsed === 'object' && !Array.isArray(parsed) ? normalizeDevicePreferences(parsed) : null;
  } catch { return null; }
}
export function writeDevicePreferences(value, storage) {
  try {
    const target = storage ?? globalThis.localStorage;
    if (!target) return false;
    target.setItem(DEVICE_PREFS_KEY, JSON.stringify(normalizeDevicePreferences(value)));
    return true;
  } catch { return false; }
}
export function applyDevicePreferencesToSettings(settings, prefs) {
  return prefs ? { ...settings, fxEnabled: prefs.fxEnabled, cameraShakeEnabled: prefs.cameraShakeEnabled } : settings;
}
