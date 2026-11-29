import { describe, it, expect } from 'vitest';
import { normalizeDevicePreferences, readDevicePreferences, writeDevicePreferences, applyDevicePreferencesToSettings } from '../../js/systems/device-preferences.js';
import AudioSystem from '../../js/systems/audio-system.js';

describe('device preferences and audio mixing', () => {
  it('roundtrips safe preferences; storage errors do not crash', () => {
    const map = new Map();
    const storage = { getItem: k => map.get(k), setItem: (k,v) => map.set(k,v) };
    expect(readDevicePreferences(storage)).toBeNull();
    expect(writeDevicePreferences({ master: 0.01, music: 2, fxEnabled: false }, storage)).toBe(true);
    expect(readDevicePreferences(storage)).toMatchObject({ master: 0.01, music: 1, sfx: 0.8, fxEnabled: false });
    const broken = { getItem: () => { throw Error('denied'); }, setItem: () => { throw Error('denied'); } };
    expect(readDevicePreferences(broken)).toBeNull();
    expect(writeDevicePreferences({}, broken)).toBe(false);
    expect(normalizeDevicePreferences({ sfx: NaN, master: '0' }).sfx).toBe(0.8);
  });
  it('preserves campaign difficulty while device effects override save preferences', () => {
    expect(applyDevicePreferencesToSettings({ difficultyMult: 1.3, fxEnabled: true }, normalizeDevicePreferences({ fxEnabled: false }))).toMatchObject({ difficultyMult: 1.3, fxEnabled: false });
  });
  it('updates live voices independently and clears bookkeeping', () => {
    const audio = new AudioSystem({ master: 1, music: 0.5, sfx: 0.8 });
    const music = { volume: 0 }, effect = { volume: 0 };
    audio.activeSounds.add(music); audio.activeSounds.add(effect);
    audio.soundMix.set(music, { type: 'music', gain: 1 });
    audio.soundMix.set(effect, { type: 'sfx', gain: 0.5 });
    audio.setMasterVolume(0.01);
    expect(music.volume).toBeCloseTo(0.005);
    expect(effect.volume).toBeCloseTo(0.004);
    audio.setMusicVolume(1);
    expect(music.volume).toBeCloseTo(0.01);
    expect(effect.volume).toBeCloseTo(0.004);
    audio.releaseSound(effect);
    expect(audio.activeSounds.has(effect)).toBe(false);
    audio.stopAll();
    expect(audio.soundMix.size).toBe(0);
  });
});
