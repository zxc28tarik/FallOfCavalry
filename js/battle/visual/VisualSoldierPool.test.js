import { describe, expect, it, vi } from 'vitest';
import { VisualSoldierPool } from './VisualSoldierPool.js';

function sceneFixture() {
  return {
    add: {
      sprite: vi.fn(() => ({
        setVisible: vi.fn(), setActive: vi.fn(), setPosition: vi.fn(),
        setTexture: vi.fn(), setScale: vi.fn(), setOrigin: vi.fn(),
        anims: { stop: vi.fn() }, play: vi.fn(),
      })),
    },
    anims: { exists: vi.fn(() => false) },
  };
}

describe('visual pool record integrity', () => {
  it('rejects invalid capacity before allocating sprites', () => {
    const scene = sceneFixture();
    for (const capacity of [NaN, Infinity, -1, 1.5, '2', null]) {
      expect(() => new VisualSoldierPool(scene, capacity)).toThrow(RangeError);
    }
    expect(scene.add.sprite).not.toHaveBeenCalled();
  });
  it('preserves capacity when invalid positions are requested', () => {
    const scene = sceneFixture();
    const pool = new VisualSoldierPool(scene, 2);
    for (const [x, y] of [[NaN, 0], [0, Infinity], ['0', 0], [0, undefined]]) {
      expect(pool.acquire('tiny_warrior', x, y)).toBeNull();
    }
    expect(pool.activeCount).toBe(0);
    expect(pool.availableCount).toBe(2);
    expect(scene.add.sprite).toHaveBeenCalledTimes(2);
  });
  it('reuses valid visual records and does not release a record twice', () => {
    const pool = new VisualSoldierPool(sceneFixture(), 1);
    const first = pool.acquire('tiny_warrior', 0, 0);
    expect(first).not.toBeNull();
    expect(pool.activeCount).toBe(1);
    pool.release(first);
    pool.release(first);
    expect(pool.availableCount).toBe(1);
    expect(pool.acquire('tiny_warrior', 10, 20)).toBe(first);
    expect(pool.availableCount).toBe(0);
    pool.releaseAll();
    expect(pool.activeCount).toBe(0);
    expect(pool.availableCount).toBe(1);
  });
});
