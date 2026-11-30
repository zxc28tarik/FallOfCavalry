import { describe, it, expect } from 'vitest';
import * as CONST from '../../js/constants.js';
import { listCityBuildingDefs, getCityBuildingDef, listCityBuildingsForService, listInfrastructureBuildingIds } from '../../js/data/city-building-catalog.js';
import { listCitySceneDefs } from '../../js/data/city-scene-defs.js';
import { initializeGeneratedCityStates, ensureSettlementCityState, constructBuildingOnParcel, listBuildOptionsForParcel } from '../../js/systems/city-state.js';

describe('existing area and building contracts', () => {
  it('keeps catalogue references valid and infrastructure outside visible areas', () => {
    const defs=listCityBuildingDefs();
    expect(new Set(defs.map(d=>d.id)).size).toBe(defs.length);
    for (const scene of listCitySceneDefs()) for (const area of scene.areas) {
      for (const id of [...area.fixedBuildingIds,...area.starterBuildingIds,...area.buildingPoolIds]) {
        const def=getCityBuildingDef(id);
        expect(def, id).toBeTruthy();
        expect(def.compatibleSlotTags.some(tag=>area.areaTags.includes(tag)),id).toBe(true);
        expect(def.visibleInScene,id).toBe(true);
      }
    }
    for (const id of listInfrastructureBuildingIds()) expect(getCityBuildingDef(id).visibleInScene).toBe(false);
  });
  it('does not expose mutable source arrays via catalogue and service lists', () => {
    const market=getCityBuildingDef('bazaar_market');
    for (const row of [listCityBuildingDefs().find(d=>d.id===market.id),listCityBuildingsForService('trade').find(d=>d.id===market.id)]) {
      row.bonuses.push('fixture');row.services.length=0;row.factions.length=0;
    }
    expect(getCityBuildingDef(market.id)).toEqual(market);
  });
  it('uses the existing five-building visual full variant, not the ten-building pool', () => {
    const settlement={id:'test',name:'Istanbul',type:CONST.SETTLEMENT.TYPE.CITY,owner:CONST.FACTION.ID.OTTOMAN,ownerFactionId:CONST.FACTION.ID.PLAYER};
    initializeGeneratedCityStates([settlement]);
    const area=settlement.cityState.parcels.find(p=>p.id==='production_area');
    expect(area.maxVisibleBuildings).toBe(5);
    expect(area.allowedBuildingIds).toHaveLength(10);
    expect(area.buildingIds).toHaveLength(5);
    // Preserve the existing construction permission; do not make visual cap a gameplay cap.
    const option=listBuildOptionsForParcel(settlement,area.id)[0];
    expect(option).toBeTruthy();
    const before=ensureSettlementCityState(settlement).parcels.find(p=>p.id===area.id).buildingIds.slice();
    expect(constructBuildingOnParcel(settlement,area.id,option.id,{availableGold:NaN}).ok).toBe(false);
    expect(ensureSettlementCityState(settlement).parcels.find(p=>p.id===area.id).buildingIds).toEqual(before);
    expect(constructBuildingOnParcel(settlement,area.id,option.id,{availableGold:99999}).ok).toBe(true);
    expect(ensureSettlementCityState(settlement).parcels.find(p=>p.id===area.id).fill).toBe('full');
  });
});
