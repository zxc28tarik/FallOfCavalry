import { describe, it, expect } from 'vitest';
import { listAvailableRecruitOffers, getRecruitPool, ensureRosterModel, hireUnit } from '../../js/systems/recruitment.js';
import { getRecruitClassLabel } from '../../js/ui/recruit-info-model.js';
import { RECRUIT_POOL_BY_TIER } from '../../js/constants.js';

describe('campaign recruitment record presentation', () => {
  it('excludes previously acquired and duplicate offers without changing the input', () => {
    const offers=[{uid:'a'},{uid:'b'},{uid:'b'},null,{uid:''}];
    const roster=[{id:'a'}];
    expect(listAvailableRecruitOffers(offers,roster)).toEqual([{uid:'b'}]);
    expect(offers).toHaveLength(5);
    expect(listAvailableRecruitOffers(offers,[...roster,{id:'b'}])).toEqual([]);
    const pool=getRecruitPool({id:0,type:'village'},1);
    expect(pool.length).toBeGreaterThan(0);
    expect(pool.every(offer=>offer.uid.startsWith('0-'))).toBe(true);
  });
  it('maps the existing catalogue class IDs without changing the catalogue', () => {
    for(const group of Object.values(RECRUIT_POOL_BY_TIER)) for(const offer of group) {
      expect(getRecruitClassLabel(offer.class)).not.toBe('Sınıf belirtilmemiş');
    }
    expect(getRecruitClassLabel('heavy_inf')).toBe('Ağır piyade');
    expect(getRecruitClassLabel('__proto__')).toBe('Sınıf belirtilmemiş');
  });
  it('does not recreate positive HP for dead or zero-HP records when normalizing', () => {
    const roster=[null,1,[],{id:'dead',status:'dead',hp:20,maxHp:100},{id:'zero',hp:0,maxHp:100},{id:'alive',hp:20,maxHp:100}];
    const result=ensureRosterModel(roster);
    expect(result.map(u=>[u.id,u.hp])).toEqual([['dead',0],['zero',0],['alive',20]]);
    expect(roster).toHaveLength(6);
    const party={gold:100,roster:[{id:7,hp:100}]};
    expect(hireUnit(party,{uid:'7',cost:10}).ok).toBe(false);
    expect(party.gold).toBe(100);
  });
});
