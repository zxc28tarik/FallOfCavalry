import { describe, it, expect } from 'vitest';
import { Pathfinder } from '../../js/world/pathfinding.js';
import { WorldManager } from '../../js/managers/WorldManager.js';
import { WorldPartyManager } from '../../js/managers/WorldPartyManager.js';

describe('existing world movement and entity presentation', () => {
  it('uses finite path scores from a zero-cost origin and rejects invalid input', () => {
    const finder = new Pathfinder({
      width: 5, height: 5,
      isWalkable: (x,y) => x>=0 && y>=0 && x<5 && y<5,
      getMovementCost: () => 1,
    });
    const path = finder.findPath(0,0,4,4,5);
    expect(path).toEqual([{x:0,y:0},{x:1,y:1},{x:2,y:2},{x:3,y:3},{x:4,y:4}]);
    expect(finder.findPath(NaN,0,4,4)).toBeNull();
    expect(finder.findPath(0,0,4,4,0)).toBeNull();
  });
  it('does not turn an invalid destination into a journey to the map origin', () => {
    const wm=Object.create(WorldManager.prototype);
    const party={x:10,y:10,hasDestination:true,destX:20,destY:20};
    wm.game={playerParty:party,mode:'playing'};wm.state={mode:'map'};
    expect(wm.setPlayerDestination(NaN,30)).toBe(false);
    expect(party).toEqual({x:10,y:10,hasDestination:true,destX:20,destY:20});
  });
  it('projects valid live entities without crashing on absent records or mutating the authoritative list', () => {
    const mgr=new WorldPartyManager();
    const live={id:'a',kind:'merchant',x:12,y:14,factionId:'neutral',alive:true};
    const dead={id:'b',kind:'caravan',alive:false};
    const parties=[null,live,dead,undefined];
    const world={worldAi:{parties},state:{}},game={};
    mgr.init(world,game);
    const visible=mgr.syncVisiblePartiesToWorld();
    expect(visible.map(p=>p.id)).toEqual(['a']);
    expect(visible[0].worldPartyKind).toBe('merchant');
    expect(game.enemyParties).toBe(visible);
    expect(world.state.aiParties).toBe(visible);
    expect(world.worldAi.parties).toEqual(parties);
  });
});
