import { describe, it, expect } from 'vitest';
import { ensureRosterModel, canHire, hireUnit } from '../../js/systems/recruitment.js';
import { tickHealing } from '../../js/systems/casualties.js';
import { EconomyManager } from '../../js/managers/EconomyManager.js';

describe('existing roster records and healing', () => {
  it('keeps valid metadata separate from numerical health and rejects invalid costs', () => {
    const [unit]=ensureRosterModel([{id:'a',name:'A',hp:150,maxHp:100,quality:3,importanceClass:'B'}]);
    expect(unit.hp).toBe(100);
    expect(unit.quality).toBe(3);
    expect(unit.importanceClass).toBe('B');
    expect(ensureRosterModel([{id:'b',hp:NaN,maxHp:90}])[0].hp).toBe(90);
    const party={gold:100,roster:[unit]};
    const before=structuredClone(party);
    for(const cost of [-1,0,.5,NaN,Infinity]) {
      expect(canHire(100,{cost})).toBe(false);
      expect(hireUnit(party,{uid:'new',cost}).ok).toBe(false);
    }
    expect(party).toEqual(before);
  });
  it('heals only the selected recorded wounded identity, not the cursor or another injured unit', () => {
    const a={id:'a',name:'A',status:'wounded',hp:20,maxHp:100};
    const b={id:'b',name:'B',status:'wounded',hp:40,maxHp:100};
    const other={id:'c',status:'healthy',hp:30,maxHp:100};
    const party={gold:100,roster:[a,other,b]};
    const em=new EconomyManager({});
    em.init({playerParty:party,getWoundedUnits:()=>[a,b]});
    em.cityHealerCursor=0;
    expect(em.healCurrentUnit('missing')).toBe(false);
    expect(em.healCurrentUnit('c')).toBe(false);
    expect(em.healCurrentUnit('b')).toBe(true);
    expect(b.hp).toBe(100);
    expect(a.hp).toBe(20);
    expect(other.hp).toBe(30);
    expect(party.gold).toBe(88);
  });
  it('does not poison healing progress with invalid values', () => {
    const unit={id:'a',status:'wounded',healProgress:NaN};
    const party={roster:[unit]};
    tickHealing({party,cfg:{HEAL_PER_DAY:.4}});
    expect(unit.healProgress).toBe(.4);
    tickHealing({party,cfg:{HEAL_PER_DAY:NaN}});
    expect(unit.healProgress).toBe(.4);
    tickHealing({party,cfg:{HEAL_PER_DAY:.6}});
    expect(unit.status).toBe('healthy');
  });
});
