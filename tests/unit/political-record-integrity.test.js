import { describe, it, expect } from 'vitest';
import { createInitialRegionState, addRegionModifier, getActiveRegionModifiers } from '../../js/systems/region-state.js';
import { createInitialFactionState } from '../../js/systems/factions.js';
import { declareWar } from '../../js/systems/diplomacy.js';
import { DiplomacyManager } from '../../js/managers/DiplomacyManager.js';
import CityServicesUI from '../../js/ui/city-services.js';

describe('existing campaign region dates and diplomatic operation results', () => {
  it('keeps future regional modifiers dormant and rejects reversed dates', () => {
    const state=createInitialRegionState();
    addRegionModifier(state,{id:'a',regionId:'r',startDay:5,endDay:7});
    addRegionModifier(state,{id:'b',regionId:'r',startDay:9,endDay:8});
    expect(state.modifiers).toHaveLength(1);
    expect(getActiveRegionModifiers(state,'r',4)).toEqual([]);
    expect(state.modifiers).toHaveLength(1);
    expect(getActiveRegionModifiers(state,'r',5)).toHaveLength(1);
    expect(getActiveRegionModifiers(state,'r',7)).toHaveLength(1);
    expect(getActiveRegionModifiers(state,'r',8)).toEqual([]);
  });
  it('rejects invalid targets and reports the actual operation result', () => {
    const factions=createInitialFactionState({factions:[{id:'player'},{id:'hre'}]});
    const before=structuredClone(factions);
    for(const id of ['player','unknown','', 'x:y']) expect(declareWar({factions,targetFactionId:id})).toBe(false);
    expect(declareWar({factions,targetFactionId:'hre',cfg:{DECLARE_WAR_RELATION_DELTA:NaN}})).toBe(false);
    expect(factions).toEqual(before);
    const state={factions,day:3};
    const manager=new DiplomacyManager(state);
    manager.init({tuningManager:{getEffectiveTuning:()=>({})}});
    manager.ensureFactionState();
    const args={factions:state.factions,targetFactionId:'unknown'};
    expect(state.diplomacyOps.declareWar(args)).toBe(false);
    expect(state.warState.wars).toEqual([]);
    const fake={state:{factions:state.factions}};
    expect(CityServicesUI.prototype.applyDiplomacyAction.call(fake,'war','hre')).toBe(false);
    fake.state.diplomacyOps=state.diplomacyOps;
    expect(CityServicesUI.prototype.applyDiplomacyAction.call(fake,'war','unknown')).toBe(false);
    expect(CityServicesUI.prototype.applyDiplomacyAction.call(fake,'war','hre')).toBe(true);
    expect(state.warState.wars).toHaveLength(1);
  });
});
