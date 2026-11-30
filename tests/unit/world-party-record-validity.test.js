import { describe, it, expect } from 'vitest';
import { updateWorldParties } from '../../js/systems/world-ai.js';

describe('existing world-party movement record validity', () => {
  const worldState = {width:20,height:20,tileSize:10,settlements:[],roads:[]};
  const cfg = {CARAVAN_SPEED:1};
  function tick(parties) {
    const aiState={parties};
    updateWorldParties({aiState,worldState,cfg,dtSec:0.1});
    return aiState;
  }
  it('does not turn valid positions into NaN when a saved destination or speed is invalid', () => {
    const base={kind:'caravan',x:10,y:10,targetX:80,targetY:10,speed:1,alive:true,path:null,pathIndex:0};
    const badTarget={...base,id:'a',targetX:NaN};
    const badSpeed={...base,id:'b',speed:Infinity};
    const valid={...base,id:'c'};
    const originalA=structuredClone(badTarget),originalB=structuredClone(badSpeed);
    expect(tick([badTarget,badSpeed,valid]).parties).toHaveLength(3);
    expect(badTarget).toEqual(originalA);
    expect(badSpeed).toEqual(originalB);
    expect(valid.x).toBe(11);
    expect(valid.y).toBe(10);
  });
  it('rebuilds an invalid path index and does not follow a corrupt waypoint', () => {
    const party={kind:'caravan',id:'a',x:10,y:10,targetX:80,targetY:10,speed:1,alive:true,path:[{x:NaN,y:10}],pathIndex:0};
    tick([party]);
    expect(party.x).toBe(10);
    expect(party.path).toBeNull();
    tick([party]);
    expect(party.x).toBe(11);
    party.pathIndex=-1;
    tick([party]);
    expect(party.pathIndex).toBe(0);
    expect(party.x).toBe(12);
  });
  it('preserves an otherwise usable party with an absent target', () => {
    const party={kind:'caravan',id:'a',x:10,y:10,speed:1,alive:true,path:null,pathIndex:0};
    tick([party]);
    expect(Number.isFinite(party.x)&&Number.isFinite(party.y)).toBe(true);
    expect(Number.isFinite(party.targetX)&&Number.isFinite(party.targetY)).toBe(true);
  });
});
