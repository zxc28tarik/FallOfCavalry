import { describe, expect, it, vi } from 'vitest';
import { AudioSystem } from '../../js/systems/audio-system.js';
import { getWeatherTint } from '../../js/systems/weather.js';
import { GameLoop } from '../../js/core/game-loop.js';
import { ModeManager } from '../../js/core/ModeManager.js';
import { DimetricPerformanceManager } from '../../js/rendering/dimetric/performance-manager.js';
import SaveSystem from '../../js/systems/save-system.js';
import { QUEST_DEFS } from '../../js/data/quest-defs.js';

describe('first-pass final regression coverage', () => {
  it('keeps night and fog opacity finite with malformed tuning', () => {
    const baseline = getWeatherTint({ type: 'FOG', timeOfDay: 'NIGHT' });
    const malformed = getWeatherTint({ type: 'FOG', timeOfDay: 'NIGHT' }, {
      NIGHT_TINT_ALPHA: NaN, FOG_ALPHA: Infinity,
    });
    expect(malformed).toEqual(baseline);
    expect(malformed.a).toBeGreaterThanOrEqual(0);
    expect(malformed.a).toBeLessThanOrEqual(0.95);
  });
  it('does not start a pending sound after stopAll', async () => {
    const system = new AudioSystem();
    let resume;
    const voice = { play: vi.fn(), pause: vi.fn(), addEventListener: vi.fn() };
    system.init = () => true;
    system.createHtmlAudio = () => voice;
    system.ensureContextReady = () => new Promise(resolve => { resume = resolve; });
    const pending = system.play('fixture.ogg');
    system.stopAll();
    resume(true);
    expect(await pending).toBe(false);
    expect(voice.play).not.toHaveBeenCalled();
    expect(system.soundMix.size).toBe(0);
  });
  it('clears asynchronous audio error records', async () => {
    const system = new AudioSystem();
    const listeners = new Map();
    const voice = { play: vi.fn(), pause: vi.fn(), addEventListener: (name, fn) => listeners.set(name, fn) };
    system.init = () => true;
    system.createHtmlAudio = () => voice;
    system.ensureContextReady = async () => true;
    expect(await system.play('fixture.ogg')).toBe(true);
    listeners.get('error')();
    expect(system.activeSounds.size).toBe(0);
    expect(system.soundMix.size).toBe(0);
  });
  it('does not emit a fake pop for an empty overlay stack', () => {
    const state = { mode: 'map', emit: vi.fn() };
    const modes = new ModeManager(state);
    modes.popOverlay();
    expect(state.emit).not.toHaveBeenCalled();
    modes.pushOverlay('test');
    modes.popOverlay();
    expect(state.emit).toHaveBeenLastCalledWith('overlay:popped', { panel: { name: 'test', context: {} } });
  });
  it('does not schedule an obsolete frame after a handler stops the loop', () => {
    const loop = new GameLoop({ mode: 'start', paused: false }, null, null);
    loop.running = true;
    loop.updateFPS = () => {};
    loop.updateHandlers.start = () => loop.stop();
    loop.renderHandlers.start = () => {};
    loop.canScheduleFrame = vi.fn(() => false);
    loop.tick(loop.lastTime + 16);
    expect(loop.running).toBe(false);
    expect(loop.canScheduleFrame).not.toHaveBeenCalled();
  });
  it('preserves telemetry names as own properties without prototype mutation', () => {
    const manager = new DimetricPerformanceManager();
    manager.recordFrameBreakdown({ ['__proto__']: 2, world: 3 });
    const averages = manager.getStageAverages();
    expect(Object.getPrototypeOf(averages)).toBe(Object.prototype);
    expect(Object.hasOwn(averages, '__proto__')).toBe(true);
    expect(averages['__proto__']).toBe(2);
    expect(averages.world).toBe(3);
  });
  it('rejects array saves and malformed nested game payloads', () => {
    const system = new SaveSystem();
    expect(system.safeParse('[]')).toBeNull();
    expect(system.normalizePayload([]).ok).toBe(false);
    expect(system.normalizePayload({ game: [] }).ok).toBe(false);
    expect(system.normalizePayload({ game: 'invalid' }).ok).toBe(false);
    expect(system.normalizePayload({ schemaVersion: 1, game: { day: 4 } }).data.game.day).toBe(4);
  });
  it('keeps existing quest template IDs nonempty and unique', () => {
    const ids = QUEST_DEFS.map(def => def.id);
    expect(ids.length).toBeGreaterThan(0);
    expect(ids.every(id => typeof id === 'string' && id.trim().length > 0)).toBe(true);
    expect(new Set(ids).size).toBe(ids.length);
  });
});
