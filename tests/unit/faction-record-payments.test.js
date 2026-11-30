import { describe, it, expect } from 'vitest';
import { createInitialFactionState, setRelation, adjustRelation, getRelation } from '../../js/systems/factions.js';
import { improveRelations, buyTruce } from '../../js/systems/diplomacy.js';

describe('existing faction records and diplomatic payments', () => {
  it('keeps unique valid faction identities without changing the existing map', () => {
    const state=createInitialFactionState({factions:[{id:'player'},{id:'hre'},{id:'hre'},{id:' '},{id:'x:y'},{id:null}]});
    expect(state.knownFactions).toEqual(['player','hre']);
    setRelation(state,'player','hre',20);
    const before=structuredClone(state);
    setRelation(state,'player','hre',NaN);
    adjustRelation(state,'player','hre',Infinity);
    setRelation(state,'player:x','hre',30);
    expect(state).toEqual(before);
    expect(getRelation(state,'hre','player')).toBe(20);
  });
  it('rejects payments to self, unknown targets and invalid costs or balances', () => {
    const factions=createInitialFactionState({factions:[{id:'player'},{id:'hre'}]});
    const party={gold:200};
    const before=structuredClone({party,factions});
    for(const args of [
      {targetFactionId:'player',cfg:{IMPROVE_RELATION_COST_GOLD:80}},
      {targetFactionId:'unknown',cfg:{IMPROVE_RELATION_COST_GOLD:80}},
      {targetFactionId:'hre',cfg:{IMPROVE_RELATION_COST_GOLD:-1}},
      {targetFactionId:'hre',cfg:{IMPROVE_RELATION_COST_GOLD:NaN}},
      {targetFactionId:'hre',cfg:{IMPROVE_RELATION_COST_GOLD:80,IMPROVE_RELATION_DELTA:NaN}},
    ]) expect(improveRelations({party,factions,...args})).toBe(false);
    expect({party,factions}).toEqual(before);
    expect(improveRelations({party:{gold:NaN},factions,targetFactionId:'hre'})).toBe(false);
    setRelation(factions,'player','hre',-100);
    const warBefore=structuredClone({party,factions});
    expect(buyTruce({party,factions,targetFactionId:'hre',cfg:{TRUCE_COST_GOLD:-10}})).toBe(false);
    expect({party,factions}).toEqual(warBefore);
  });
});
