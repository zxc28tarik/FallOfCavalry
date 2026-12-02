import * as CONST from '../constants.js';
import { applySettingsPatch, serializeSettings, createDefaultSettings } from '../systems/settings.js';
import { writeDevicePreferences, normalizeDevicePreferences, DEFAULT_AUDIO } from '../systems/device-preferences.js';

export function getDeviceAudio() {
    const g = this.game;
    return { master: g.audioSystem?.masterVolume ?? DEFAULT_AUDIO.master,
      music: g.audioSystem?.musicVolume ?? DEFAULT_AUDIO.music,
      sfx: g.audioSystem?.sfxVolume ?? DEFAULT_AUDIO.sfx };
}

export function persistDevicePreferences() {
    const g = this.game;
    g.devicePreferences = normalizeDevicePreferences({ ...this.getDeviceAudio(), ...g.settings });
    g.devicePreferencesSaved = writeDevicePreferences(g.devicePreferences);
    return g.devicePreferencesSaved;
}

export function applyDeviceAudio(patch = {}) {
    const audio = this.game.audioSystem;
    if (Object.hasOwn(patch, 'master')) audio?.setMasterVolume(patch.master);
    if (Object.hasOwn(patch, 'music')) audio?.setMusicVolume(patch.music);
    if (Object.hasOwn(patch, 'sfx')) audio?.setSfxVolume(patch.sfx);
    this.persistDevicePreferences();
}

export function applyMasterVolume(value) {
    const numeric = Number(value);
    if (!Number.isFinite(numeric)) return false;
    this.applyDeviceAudio({ master: numeric > 1 ? numeric / 100 : numeric });
    return true;
}

export function resetGameSettings() {
    this.applyGameSettingsPatch(createDefaultSettings(CONST.SETTINGS));
    this.applyDeviceAudio(DEFAULT_AUDIO);
}

export function openSettings() {
    const g = this.game;
    g.input?.reset?.();
    g.uiManager.settingsUI?.show?.();
    g.hudManager?.setSettingsVisible?.(true);
    return true;
}

export function closeSettings() {
    const g = this.game;
    g.uiManager.settingsUI?.hide?.();
    g.hudManager?.setSettingsVisible?.(false);
    return true;
}

export function applyGameSettingsPatch(patch = {}) {
    const g = this.game;
    g.settings = applySettingsPatch(g.settings, patch, CONST.SETTINGS);
    this.state.settings = serializeSettings(g.settings);
    this.persistDevicePreferences();
    if (g.uiManager.settingsUI?.visible) g.uiManager.settingsUI.syncFromState();
}
