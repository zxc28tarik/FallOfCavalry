import { describe, expect, it } from 'vitest';
import { initMarket, getPrice, sell, buy } from '../../js/systems/trade.js';
describe('campaign price and cash flow integrity', () => {
  it('recognizes an opportunity for settlement id zero, but not expired or invalid bonuses', () => {
    const city={id:0,type:'city'},market=initMarket(city,1);
    const normal=getPrice(city,market,'wheat','sell');
    const options={day:3,marketOpportunities:{0:{itemId:'grain',bonusPct:20,expiresDay:3}}};
    expect(getPrice(city,market,'wheat','sell',options)).toBeGreaterThan(normal);
    options.day=4;
    expect(getPrice(city,market,'wheat','sell',options)).toBe(normal);
    options.day=3;
    options.marketOpportunities[0].bonusPct=0;
    expect(getPrice(city,market,'wheat','sell',options)).toBe(normal);
    options.marketOpportunities[0].bonusPct=NaN;
    expect(getPrice(city,market,'wheat','sell',options)).toBe(normal);
  });
  it('does not erase outstanding negative gold on a sale', () => {
    const city={id:'a',type:'city'},market=initMarket(city,1);
    const party={gold:-1000,inventory:{items:[{id:'wheat',qty:2}]}};
    const result=sell(party,market,city,'wheat',1);
    expect(result.ok).toBe(true);
    expect(party.gold).toBe(-1000+result.earnedGold);
    expect(party.gold).toBeLessThan(0);
  });
  it('does not turn corrupt or nonpositive price calculations into one-gold sales', () => {
    const city={id:'a',type:'city',biomeMod:-100},market=initMarket(city,1);
    const party={gold:100,inventory:{items:[{id:'wheat',qty:2}]}};
    expect(Number.isNaN(getPrice(city,market,'wheat'))).toBe(true);
    const before=structuredClone({party,market});
    expect(buy(party,market,city,'wheat',1).ok).toBe(false);
    expect(sell(party,market,city,'wheat',1).ok).toBe(false);
    expect({party,market}).toEqual(before);
  });
});
