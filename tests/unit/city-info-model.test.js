import { describe, expect, it } from 'vitest';
import { formatCityNumber } from '../../js/ui/city-info-model.js';
describe('city read-only information', () => {
  it('distinguishes absent, invalid and genuinely zero values', () => {
    for (const v of [undefined,null,NaN,Infinity,-1,'0']) expect(formatCityNumber(v)).toBe('—');
    expect(formatCityNumber(0)).toBe('0');
    expect(formatCityNumber(1234)).toBe((1234).toLocaleString('tr-TR'));
    expect(formatCityNumber(.15,{percent:true})).toBe('%15');
    expect(formatCityNumber(undefined,{percent:true})).toBe('—');
    expect(formatCityNumber(0,{percent:true})).toBe('%0');
  });
});
