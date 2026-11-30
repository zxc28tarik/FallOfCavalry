import { describe, it, expect } from 'vitest';
import { getWorldHudModel } from '../../js/ui/world-hud-model.js';
describe('world HUD reflects live campaign state', () => {
  it('uses real roster and supplies instead of stale player aggregates', () => {
    const state = { day: 3, dayTimer: 20, player: {gold: 999, army: 999}, supplies: {food: 12.5}, playerParty: { gold: 45, morale: 63, renown: 7, x: 64, y: 96, destX: 128, destY: 160, hasDestination: true, moveState: 'moving', roster: [{hp: 100}, {hp: 12, status: 'wounded'}, {hp: 0, status: 'dead'}] } };
    expect(getWorldHudModel(state,{dayLength:40,tileSize:32})).toMatchObject({day:'3', progress:50, gold:'45', army:'2', wounded:'1', food:'12,5', morale:'63', position:'2, 3', destination:'4, 5', movement:'Yolda'});
  });
  it('does not fabricate unknown values or stale destinations', () => {
    expect(getWorldHudModel({playerParty:{hasDestination:false,destX:64,destY:64}})).toMatchObject({gold:'—',army:'—',food:'—',destination:'Hedef yok',progress:null});
  });
});
