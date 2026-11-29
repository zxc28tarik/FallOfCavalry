import { describe, it, expect } from 'vitest';
import { escapeUiText, clampTooltipPosition, resolveFilteredSelection } from '../../js/ui/ui-primitives.js';
describe('shared UI presentation', () => {
  it('treats untrusted display values as text', () => {
    expect(escapeUiText('<img src=x onerror="x"> &')).toBe('&lt;img src=x onerror=&quot;x&quot;&gt; &amp;');
    expect(escapeUiText(null)).toBe('');
  });
  it('fits tooltips inside the viewport', () => {
    expect(clampTooltipPosition(980, 590, 160, 80, 1000, 600)).toEqual({ x: 832, y: 512 });
    expect(clampTooltipPosition(-20, -1, 40, 40, 100, 100)).toEqual({ x: 8, y: 8 });
  });
  it('keeps a selected search result only when present', () => {
    expect(resolveFilteredSelection([{ id: 'a' }, { id: 'b' }], 'b')).toBe('b');
    expect(resolveFilteredSelection([{ id: 'a' }], 'b')).toBe('a');
    expect(resolveFilteredSelection([], 'b')).toBeNull();
  });
});
