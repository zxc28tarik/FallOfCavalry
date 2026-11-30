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
