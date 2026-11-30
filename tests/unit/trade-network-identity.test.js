import { describe, it, expect, vi } from 'vitest';
import { EconomyManager } from '../../js/managers/EconomyManager.js';
import { updateWorldParties } from '../../js/systems/world-ai.js';
import { hireUnit } from '../../js/systems/recruitment.js';
import { sell, initMarket } from '../../js/systems/trade.js';
describe('trade and existing world identity records', () => {
  it('returns actual delivered quantity for a partial sale', () => {
    const city={id:'c1',type:'town'}, market=initMarket(city,1);
    const party={gold:100,inventory:{items:[{id:'wheat',qty:2}]}};
    expect(sell(party,market,city,'wheat',10).qty).toBe(2);
  });
  it('retains route id zero and rejects invalid adjustments without mutation', () => {
    const em=new EconomyManager({map:{settlements:[{id:0},{id:'0'},{id:1},{id:2}]}});
    const routes=em.ensureTradeRoutes();
    expect(routes.map(r=>r.id)).toEqual(['route:0:1','route:1:2']);
    expect(em.pickQuestTargetRoute('route_connected_to_target_city',{targetCityId:'0'})).toBe('route:0:1');
    const before=structuredClone(routes);
    for(const n of [0,-1,NaN,Infinity]) {
      expect(em.improveTradeRoute(routes[0].id,n)).toBe(false);
      expect(em.damageTradeRoute(routes[0].id,n)).toBe(false);
    }
    expect(routes).toEqual(before);
    expect(em.damageTradeRoute(routes[0].id,2)).toBe(true);
    expect(em.improveTradeRoute(routes[0].id,1)).toBe(true);
    expect(routes[0].damage).toBe(1);
  });
  it('chooses another settlement after caravan arrival and preserves the home id', () => {
    const worldState={width:20,height:20,tileSize:10,settlements:[{id:'a',x:10,y:10},{id:'b',x:30,y:30}]};
    const caravan={id:'c',kind:'caravan',homeCityId:'a',x:30,y:30,targetX:30,targetY:30,alive:true,speed:1,path:[{x:30,y:30}],pathIndex:0};
    const aiState={parties:[caravan]};
    const random=vi.spyOn(Math,'random').mockReturnValue(0);
    try { updateWorldParties({aiState,worldState,cfg:{},dtSec:.1}); } finally { random.mockRestore(); }
    expect([caravan.targetX,caravan.targetY]).toEqual([10,10]);
    expect(caravan.homeCityId).toBe('a');
  });
  it('rejects duplicate recruit identities and preserves existing roster attributes', () => {
    const party={gold:100,roster:[{id:'existing',name:'Test',status:'wounded',healProgress:.25,quality:3,hp:30,maxHp:100}]};
    const offer={uid:'new',id:'infantry',label:'Yeni',cost:10};
    expect(hireUnit(party,offer).ok).toBe(true);
    expect(party.roster[0]).toMatchObject({id:'existing',status:'wounded',healProgress:.25,quality:3,hp:30});
    const before=structuredClone(party);
    expect(hireUnit(party,offer).ok).toBe(false);
    expect(party).toEqual(before);
  });
});
