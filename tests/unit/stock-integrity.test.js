import { describe, expect, it } from 'vitest';
import { buy, sell, initMarket } from '../../js/systems/trade.js';
describe('existing market stock transfers', () => {
  it('rejects invalid stock or inventory without transferring gold or goods', () => {
    const city={id:'a',type:'city'};
    const market=initMarket(city,1);
    const party={gold:1000,inventory:{items:[{id:'wheat',qty:3}]}};
    for (const value of [-1,0.5,NaN,Infinity]) {
      market.stocks.wheat=value;
      const before=structuredClone({market,party});
      expect(buy(party,market,city,'wheat',1).ok).toBe(false);
      expect(sell(party,market,city,'wheat',1).ok).toBe(false);
      expect({market,party}).toEqual(before);
    }
    market.stocks.wheat=5;party.inventory.items[0].qty=NaN;
    const before=structuredClone({market,party});
    expect(buy(party,market,city,'wheat',1).ok).toBe(false);
    expect(sell(party,market,city,'wheat',1).ok).toBe(false);
    expect({market,party}).toEqual(before);
  });
  it('preserves other legacy stacks when selling the last unit from one stack', () => {
    const city={id:'a',type:'city'},market=initMarket(city,1);
    const party={gold:1000,inventory:{items:[{id:'grain',qty:1},{id:'wheat',qty:3}]}};
    const stock=market.stocks.wheat;
    expect(sell(party,market,city,'wheat',1).ok).toBe(true);
    expect(party.inventory.items).toEqual([{id:'wheat',qty:3}]);
    expect(market.stocks.wheat).toBe(stock+1);
    expect(buy(party,market,city,'grain',1).ok).toBe(true);
    expect(party.inventory.items[0].qty).toBe(4);
    expect(market.stocks.wheat).toBe(stock);
  });
});
