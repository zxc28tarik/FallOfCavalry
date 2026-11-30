import { describe, expect, it } from 'vitest';
import { getVisualProfile, VISUAL_PROFILES } from './visualProfiles.js';

describe('visual profile identity', () => {
  it('preserves every registered profile reference', () => {
    for (const [id, profile] of Object.entries(VISUAL_PROFILES)) {
      expect(getVisualProfile(id)).toBe(profile);
    }
  });
  it('rejects unknown, inherited and non-string identifiers', () => {
    for (const id of ['missing', 'constructor', 'toString', '__proto__', null, undefined, 0, ['tiny_warrior']]) {
      expect(getVisualProfile(id)).toBeNull();
    }
  });
  it('keeps mounted placeholder distinct from infantry profile', () => {
    const mounted = getVisualProfile('mounted_knight_placeholder');
    expect(mounted.bodyType).toBe('mounted');
    expect(mounted.mountType).toBe('horse');
    expect(mounted).not.toBe(getVisualProfile('tiny_warrior'));
  });
});

describe('temporary visual metadata contract', () => {
  it('keeps registered profile identifiers and numerical render metadata valid', () => {
    for (const [id, profile] of Object.entries(VISUAL_PROFILES)) {
      expect(profile.id).toBe(id);
      expect(typeof profile.atlasKey).toBe('string');
      expect(profile.atlasKey.length).toBeGreaterThan(0);
      expect(Number.isFinite(profile.scale) && profile.scale > 0).toBe(true);
      for (const anchor of [profile.anchorX, profile.anchorY]) {
        expect(Number.isFinite(anchor) && anchor >= 0 && anchor <= 1).toBe(true);
      }
    }
  });
});
