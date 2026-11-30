import { describe, it, expect, vi } from 'vitest';
import { GameLoop } from '../../js/core/game-loop.js';
import * as CONST from '../../js/constants.js';
import { FogOfWar } from '../../js/world/fog-of-war.js';
import { isKnownWorldTile, isCurrentlyVisibleWorldTile, canShowLiveWorldActor } from '../../js/ui/world-knowledge-model.js';
describe('campaign time and knowledge presentation', () => {
  it('preserves elapsed time at a day boundary and emits one daily tick', () => {
    const length=CONST.GAME.DAY_LENGTH_SEC;
    const state={mode:'map',paused:false,day:2,dayTimer:length-.01,emit:vi.fn(),
      advanceDay(){this.day++;this.dayTimer=0;}};
    const loop=new GameLoop(state,null,null);
    loop.updateDayTimer(.03);
    expect(state.day).toBe(3);
    expect(state.dayTimer).toBeCloseTo(.02);
    expect(state.emit).toHaveBeenCalledTimes(1);
    expect(state.emit).toHaveBeenCalledWith('day:tick',3);
    for (const mode of ['city','battle','encounter','start']) {
      state.mode=mode;loop.updateDayTimer(.5);
    }
    state.mode='map';state.paused=true;loop.updateDayTimer(.5);
    state.paused=false;loop.updateDayTimer(NaN);loop.updateDayTimer(-1);
    expect(state.dayTimer).toBeCloseTo(.02);
    expect(state.emit).toHaveBeenCalledTimes(1);
  });
  it('distinguishes old exploration from live visibility', () => {
    const fog=new FogOfWar(8,8);
    fog.updateVision(1,1,1);
    const revision=fog.revision;
    fog.updateVision(1,1,1);
    expect(fog.revision).toBe(revision);
    fog.updateVision(6,6,1);
    expect(fog.revision).toBeGreaterThan(revision);
    expect(fog.getFogLevel(1,1)).toBe(1);
    expect(fog.getFogLevel(6,6)).toBe(2);
    expect(fog.getFogLevel(4,4)).toBe(0);
    expect([0,1,2].map(isKnownWorldTile)).toEqual([false,true,true]);
    expect([0,1,2].map(isCurrentlyVisibleWorldTile)).toEqual([false,false,true]);
    expect(canShowLiveWorldActor('ai',1)).toBe(false);
    expect(canShowLiveWorldActor('enemy',0)).toBe(false);
    expect(canShowLiveWorldActor('ai',2)).toBe(true);
    expect(canShowLiveWorldActor('player',0)).toBe(true);
    const movedRevision=fog.revision;
    fog.hideAll();expect(fog.revision).toBeGreaterThan(movedRevision);
  });
});
