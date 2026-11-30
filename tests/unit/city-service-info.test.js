import { describe, it, expect } from 'vitest';
import { getRecordedBuildingServices, getInfrastructureStatusRows } from '../../js/ui/city-service-info.js';
import { initializeGeneratedCityStates, serializeSettlementCityState, applySavedSettlementCityState } from '../../js/systems/city-state.js';
import * as CONST from '../../js/constants.js';

describe('city building and infrastructure information', () => {
  it('requires a present building and actual service source in its area', () => {
    const city = { parcels:[{id:'trade_area',buildingIds:['bazaar_market']},{id:'other',buildingIds:[]}],
      services:{trade:{available:true,sourceParcelIds:['trade_area'],sourceBuildingIds:['bazaar_market']}} };
    expect(getRecordedBuildingServices(city,'trade_area','bazaar_market')).toEqual(['trade']);
    expect(getRecordedBuildingServices(city,'other','bazaar_market')).toEqual([]);
    city.services.trade.available=false;
    expect(getRecordedBuildingServices(city,'trade_area','bazaar_market')).toEqual([]);
    city.services.trade.available=true;
    city.services.trade.sourceBuildingIds=[];
    expect(getRecordedBuildingServices(city,'trade_area','bazaar_market')).toEqual([]);
  });
  it('distinguishes missing data from no recorded installation and preserves source arrays', () => {
    expect(getInfrastructureStatusRows(null)).toHaveLength(9);
    expect(getInfrastructureStatusRows(null).every(row=>row.status==='unknown')).toBe(true);
    const installed=['well','cistern','unknown_legacy'];
    const rows=getInfrastructureStatusRows({installedBuildingIds:installed});
    expect(rows.filter(row=>row.status==='recorded').map(row=>row.id)).toEqual(['well','cistern']);
    expect(rows.find(row=>row.id==='fountain').status).toBe('not-recorded');
    expect(installed).toEqual(['well','cistern','unknown_legacy']);
  });
  it('keeps all nine infrastructure definitions separate from scene parcels and retains records on roundtrip', () => {
    const settlement={id:1,name:'Bursa',type:CONST.SETTLEMENT.TYPE.CITY,owner:CONST.FACTION.ID.OTTOMAN,population:12000};
    initializeGeneratedCityStates([settlement]);
    const before=getInfrastructureStatusRows(settlement.cityState.infrastructure);
    expect(settlement.cityState.infrastructure.visibleInScene).toBe(false);
    expect(before.every(row=>!settlement.cityState.activeBuildings.includes(row.id))).toBe(true);
    const saved=serializeSettlementCityState(settlement);
    settlement.cityState=null;
    applySavedSettlementCityState(settlement,saved);
    expect(getInfrastructureStatusRows(settlement.cityState.infrastructure)).toEqual(before);
  });
});
