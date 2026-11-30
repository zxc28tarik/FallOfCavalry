import { describe, it, expect } from 'vitest';
import AccountingUI from '../../js/ui/accounting-ui.js';
import { createInitialWarState, ensureWar, addWarscore, updateCrisisFlag } from '../../js/systems/faction-wars.js';
import { getWorldHudModel } from '../../js/ui/world-hud-model.js';

describe('campaign report and existing record integrity', () => {
  it('labels the stored report and does not invent missing observations', () => {
    const ui=new AccountingUI(), body={innerHTML:''};
    ui.bind({modal:{classList:{remove(){}}},body});
    expect(ui.show({day:4,moraleBefore:20})).toBe(true);
    expect(body.innerHTML).toContain('Rapor günü:</b> 4');
    expect(body.innerHTML).toContain('güncel dünya durumunun tamamı değildir');
    expect(body.innerHTML).toContain('Starvation:</b> —');
    expect(body.innerHTML).toContain('Raid:</b> —');
    expect(body.innerHTML).toContain('Morale:</b> 20 → - (Δ: -)');
    expect(body.innerHTML).toContain('Maaş kesintisi:</b> - / kesinti anındaki altın açığı: -');
    ui.show({day:4,wageDebit:5,wageFundingGap:3,consumed:2,actualFoodDebit:.5});
    expect(body.innerHTML).toContain('Maaş kesintisi:</b> 5 / kesinti anındaki altın açığı: 3');
    expect(body.innerHTML).toContain('tüketim sırasında stoktan düşen: 0.50');
    ui.show({day:5,starved:false,raid:{happened:false},camp:{active:false},moraleBefore:0,moraleAfter:0});
    expect(body.innerHTML).toContain('Starvation:</b> Hayır');
    expect(body.innerHTML).toContain('Raid:</b> Yok');
    expect(body.innerHTML).toContain('Morale:</b> 0 → 0 (Δ: 0)');
    expect(body.innerHTML).not.toContain('Kaydedilen moral değişimleri');
    ui.show({day:5,moraleChanges:{wages:-5,supplies:0,camp:null,negativeBalance:-2},goldAfter:-1});
    expect(body.innerHTML).toContain('Maaş -5 · Erzak 0 · Kamp - · Negatif bakiye -2');
    expect(body.innerHTML).toContain('Gün sonu altın bakiyesi negatif.');
    expect(body.innerHTML).not.toContain('moral cezası uygulandı');
  });
  it('rejects invalid faction pair records and nonfinite updates without changing valid records', () => {
    const state=createInitialWarState();
    expect(ensureWar(state,'player','player',1)).toBeNull();
    expect(ensureWar(state,'player','',1)).toBeNull();
    expect(ensureWar(state,'player','hre',NaN)).toBeNull();
    expect(state.wars).toEqual([]);
    const record=ensureWar(state,'player','hre',2);
    const before=structuredClone(state);
    addWarscore(state,'player','hre',NaN);
    expect(state).toEqual(before);
    state.wars.push(null,{aId:'player',bId:'player',active:true});
    updateCrisisFlag(state,{}, {CRISIS_WAR_COUNT_THRESHOLD:2});
    expect(state.crisisActive).toBe(false);
    expect(record.startDay).toBe(2);
  });
  it('does not count non-records or explicitly invalid health values as living roster entries', () => {
    const roster=[null,1,'bad',[],{hp:NaN},{hp:Infinity},{hp:-1},{hp:0},{hp:10,status:'dead'},{hp:20,status:'wounded'},{hp:100},{id:'legacy'}];
    expect(getWorldHudModel({playerParty:{roster}})).toMatchObject({army:'3',wounded:'1'});
    expect(roster).toHaveLength(12);
  });
});
