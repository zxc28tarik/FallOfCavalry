import { describe, it, expect } from 'vitest';
import { getBattleHudModel } from '../../js/ui/battle-hud-model.js';
const unit = (id, extra = {}) => ({unitId:id, hp:80,maxHp:100,morale:50,moraleMax:100,moraleState:'steady',class:'infantry',...extra});
describe('Canvas battle HUD presentation', () => {
  it('uses live state and identifies shared ammunition', () => {
    const b = {phase:'active',playerUnits:[unit('a'),unit('b',{isRanged:true,holdFire:true,command:'hold'}),unit('c',{dead:true})],enemyUnits:[unit('e')],hudInitialPlayerCount:3,playerAmmo:12,playerAmmoStart:20,selection:{unitId:'b'}};
    expect(getBattleHudModel(b)).toMatchObject({visible:true,playerCount:'2',enemyCount:'1',playerOutside:'1',ammo:'12/20',health:'80/100',morale:'50/100',activeCommand:'hold',holdFire:true,holdFireAvailable:true});
    b.selection.unitId='c';
    expect(getBattleHudModel(b)).toMatchObject({commandsAvailable:false,holdFireAvailable:false,scope:'Seçim artık sahada değil'});
  });
  it('reports mixed state without inventing a single command', () => {
    const b={phase:'active',playerUnits:[unit('a',{command:'hold',isRanged:true,holdFire:true}),unit('b',{command:'focus',isRanged:true})]};
    expect(getBattleHudModel(b)).toMatchObject({commandText:'Karışık',activeCommand:null,mixedHoldFire:true,holdFire:false,holdFireAvailable:true,playerOutside:'—',ammo:'—'});
    b.phase='deploy';expect(getBattleHudModel(b)).toMatchObject({visible:false,commandsAvailable:false});
  });
});
