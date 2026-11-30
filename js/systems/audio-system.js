/**
 * FallOfCavalry - Audio System
 * Music ve SFX yönetimi
 */

import { DEFAULT_AUDIO, normalizeVolume } from './device-preferences.js';

const audioWarningState = {
  emitted: new Set(),
};

function warnOnce(key, message) {
  if (audioWarningState.emitted.has(key)) return;
  audioWarningState.emitted.add(key);
  console.warn(message);
}

export class AudioSystem {
  constructor(settings = {}) {
    this.settings = settings;
    this.context = null;
    this.enabled = true;
    this.masterVolume = normalizeVolume(settings.master, DEFAULT_AUDIO.master);
    this.musicVolume = normalizeVolume(settings.music, DEFAULT_AUDIO.music);
    this.sfxVolume = normalizeVolume(settings.sfx, DEFAULT_AUDIO.sfx);
    this.activeSounds = new Set();
    this.soundMix = new Map();
  }

  getAudioContextCtor() {
    const ctor = globalThis.AudioContext || globalThis.webkitAudioContext;
    return typeof ctor === 'function' ? ctor : null;
  }

  init() {
    if (!this.enabled) return false;
    if (this.context) return true;

    const AudioContextCtor = this.getAudioContextCtor();
    if (!AudioContextCtor) {
      warnOnce('audio:missing-context', '[AudioSystem] AudioContext unavailable');
      this.enabled = false;
      return false;
    }

    try {
      this.context = new AudioContextCtor();
      return true;
    } catch {
      warnOnce('audio:context-init-failed', '[AudioSystem] AudioContext init failed');
      this.enabled = false;
      return false;
    }
  }

  async ensureContextReady() {
    if (!this.context) return false;
    if (this.context.state !== 'suspended') return true;

    try {
      if (typeof this.context.resume === 'function') {
        await this.context.resume();
      }
      return true;
    } catch {
      warnOnce('audio:resume-failed', '[AudioSystem] Audio resume failed');
      return false;
    }
  }

  createHtmlAudio(src, { loop = false, volume = 1 } = {}) {
    if (typeof globalThis.Audio !== 'function') {
      warnOnce('audio:missing-html-audio', '[AudioSystem] HTMLAudio unavailable');
      return null;
    }

    try {
      const audio = new globalThis.Audio(src);
      audio.loop = Boolean(loop);
      audio.volume = Number.isFinite(volume) ? Math.max(0, Math.min(1, volume)) : 1;
      return audio;
    } catch {
      warnOnce('audio:html-audio-create-failed', '[AudioSystem] HTMLAudio create failed');
      return null;
    }
  }

  async play(src, options = {}) {
    if (!this.enabled || typeof src !== 'string' || !src) return false;

    this.init();

    const type = options.type === 'music' ? 'music' : 'sfx';
    const gain = normalizeVolume(options.volume, 1);
    const volume = this.getMixedVolume(type, gain);

    const audio = this.createHtmlAudio(src, {
      loop: options.loop,
      volume,
    });

    if (!audio) return false;

    this.activeSounds.add(audio);
    this.soundMix.set(audio, { type, gain });
    audio.addEventListener?.('ended', () => this.releaseSound(audio), { once: true });
    audio.addEventListener?.('error', () => this.releaseSound(audio), { once: true });

    try {
      await this.ensureContextReady();
      if (!this.activeSounds.has(audio)) return false;
      if (typeof audio.play !== 'function') {
        this.releaseSound(audio);
        return false;
      }
      await Promise.resolve(audio.play());
      if (!this.activeSounds.has(audio)) {
        audio.pause?.();
        return false;
      }
      return true;
    } catch {
      warnOnce('audio:play-failed', '[AudioSystem] Audio play failed');
      this.releaseSound(audio);
      return false;
    }
  }

  stopAll() {
    this.activeSounds.forEach((audio) => {
      try {
        if (audio && typeof audio.pause === 'function') {
          audio.pause();
        }
      } catch {
        // no-op
      }
    });
    this.activeSounds.clear();
    this.soundMix.clear();
  }

  releaseSound(audio) {
    this.activeSounds.delete(audio);
    this.soundMix.delete(audio);
  }

  getMixedVolume(type, gain = 1) {
    return this.masterVolume * (type === 'music' ? this.musicVolume : this.sfxVolume) * gain;
  }

  refreshActiveVolumes() {
    for (const [audio, mix] of this.soundMix) {
      audio.volume = this.getMixedVolume(mix.type, mix.gain);
    }
  }

  setMasterVolume(value) {
    this.masterVolume = normalizeVolume(value, this.masterVolume);
    this.refreshActiveVolumes();
    return this.masterVolume;
  }

  setMusicVolume(value) {
    this.musicVolume = normalizeVolume(value, this.musicVolume);
    this.refreshActiveVolumes();
    return this.musicVolume;
  }

  setSfxVolume(value) {
    this.sfxVolume = normalizeVolume(value, this.sfxVolume);
    this.refreshActiveVolumes();
    return this.sfxVolume;
  }
}

export default AudioSystem;
