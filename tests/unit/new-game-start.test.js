import { describe, expect, it } from 'vitest';
import { parseWorldSeed, chooseSettlementStart, STARTING_ROSTER_COUNTS } from '../../js/systems/new-game-start.js';

describe('new game input and temporary spawn', () => {
  it('accepts only valid integer world codes', () => {
    expect(parseWorldSeed(' 1337 ')).toBe(1337);
    expect(parseWorldSeed('2147483647')).toBe(2147483647);
    for (const input of ['', '0', '-1', '1.5', '1337abc', '1e3', '2147483648']) {
      expect(parseWorldSeed(input)).toBeNull();
    }
  });
  it('preserves the existing prototype roster counts', () => {
    expect(STARTING_ROSTER_COUNTS).toEqual({ infantry: 6, archer: 3 });
  });
  it('prefers valid matching settlements and does not change ownership', () => {
    const map = { width: 3, height: 1, terrain: [0, 2, 2], settlements: [
      { tx: 0, ty: 0, ownerFactionId: 'a' },
      { tx: 1, ty: 0, ownerFactionId: 'b' },
      { tx: 2, ty: 0, ownerFactionId: 'a' },
    ] };
    expect(chooseSettlementStart(map, 'a')).toEqual({ tx: 2, ty: 0, factionMatched: true });
    expect(chooseSettlementStart(map, 'a', x => x !== 2)).toEqual({ tx: 1, ty: 0, factionMatched: false });
    expect(chooseSettlementStart(map, 'a', () => false)).toBeNull();
    expect(map.settlements[1].ownerFactionId).toBe('b');
  });
});
