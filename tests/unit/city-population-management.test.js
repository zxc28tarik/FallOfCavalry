import { describe, it, expect } from 'vitest';
import { getCityPopulationInfo } from '../../js/ui/city-info-model.js';
import { canPlayerManageSettlement, constructBuildingOnParcel } from '../../js/systems/city-state.js';
describe('city population records and management authority', () => {
  it('preserves independent known records without guessing civil population', () => {
    expect(getCityPopulationInfo({population:0,garrison:0})).toEqual({population:0,garrison:0});
    expect(getCityPopulationInfo({population:100,garrison:150})).toEqual({population:100,garrison:150});
    expect(getCityPopulationInfo({population:NaN,garrison:-1})).toEqual({population:null,garrison:null});
    expect(getCityPopulationInfo({population:2.5,garrison:'3'})).toEqual({population:null,garrison:null});
    expect(getCityPopulationInfo(null)).toEqual({population:null,garrison:null});
  });
  it('checks actual current owner, not the default or art faction', () => {
    expect(canPlayerManageSettlement({},'ottoman')).toBe(false);
    expect(canPlayerManageSettlement({historicalFactionId:'player'})).toBe(false);
    expect(canPlayerManageSettlement({owner:'player'})).toBe(true);
    expect(canPlayerManageSettlement({owner:'player',ownerFactionId:'venice'})).toBe(false);
    expect(canPlayerManageSettlement({owner:'venice',ownerFactionId:'player'})).toBe(true);
    expect(canPlayerManageSettlement({owner:'player'},'')).toBe(false);
  });
  it('does not initialize or mutate a non-owned city on rejected construction', () => {
    const settlement={id:1,ownerFactionId:'venice'};
    const before={...settlement};
    const result=constructBuildingOnParcel(settlement,'trade_area','bazaar_market',{availableGold:999});
    expect(result.ok).toBe(false);
    expect(settlement).toEqual(before);
  });
});
