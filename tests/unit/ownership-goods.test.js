import { describe, it, expect } from 'vitest';
import { getRecordedSettlementOwner } from '../../js/systems/settlement-ownership.js';
import { ALL_TRADE_GOODS, normalizeTradeGoodId, getTradeGoodDefinition } from '../../js/constants/trade-goods.js';
import { buy, sell, initMarket } from '../../js/systems/trade.js';
describe('recorded settlement ownership and catalogue identity', () => {
  it('uses current owner before legacy owner and does not infer ownership from art', () => {
    expect(getRecordedSettlementOwner({owner:'ottoman',ownerFactionId:'player'})).toBe('player');
    expect(getRecordedSettlementOwner({owner:'venice'})).toBe('venice');
    expect(getRecordedSettlementOwner({historicalFactionId:'ottoman'})).toBeNull();
    expect(getRecordedSettlementOwner({})).toBeNull();
  });
  it('keeps all existing goods unique and their values valid, including zero weight', () => {
    expect(ALL_TRADE_GOODS).toHaveLength(34);
    expect(new Set(ALL_TRADE_GOODS.map(g=>g.id)).size).toBe(34);
    for (const good of ALL_TRADE_GOODS) {
      expect(Number.isSafeInteger(good.basePrice)&&good.basePrice>0).toBe(true);
      expect(Number.isFinite(good.weight)&&good.weight>=0).toBe(true);
      expect(getTradeGoodDefinition(good.id)).toBe(good);
    }
    expect(getTradeGoodDefinition('grain')?.id).toBe('wheat');
    expect(getTradeGoodDefinition('tools')?.id).toBe('iron_tools');
    expect(getTradeGoodDefinition('jewelry')?.weight).toBe(0);
    for(const id of ['__proto__','constructor','toString','not_a_good']) {
      expect(normalizeTradeGoodId(id)).toBe(id);
      expect(getTradeGoodDefinition(id)).toBeNull();
    }
  });
  it('rejects unknown goods and invalid quantities before mutating records', () => {
    const city={id:'a',type:'city'};
    const market=initMarket(city,1);
    market.stocks.unknown=20;
    const party={gold:1000,inventory:{items:[{id:'wheat',qty:4},{id:'unknown',qty:3}]}};
    const before=JSON.stringify({party,market});
    for (const op of [buy,sell]) {
      expect(op(party,market,city,'unknown',1).ok).toBe(false);
      for (const qty of [0,-1,0.5,NaN,Infinity,undefined]) expect(op(party,market,city,'wheat',qty).ok).toBe(false);
    }
    expect(JSON.stringify({party,market})).toBe(before);
    expect(buy(party,market,city,'grain',1).ok).toBe(true);
    expect(sell(party,market,city,'grain',1).ok).toBe(true);
  });
});
