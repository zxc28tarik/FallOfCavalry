import { describe, expect, it } from 'vitest';
import CampUI from '../../js/ui/camp-ui.js';
describe('CampUI live display', () => {
  it('refreshes current watch data without losing logistics values', () => {
    const state={camp:{watch:'med'},supplies:{food:5}};
    const ui=new CampUI({state,getInfo:()=>({weight:8,capacity:12,raidChance:state.camp.watch==='high'?'2%':'5%'})});
    ui.dom.status={textContent:''};
    ui.refresh();
    expect(ui.dom.status.textContent).toContain('8/12');
    state.camp.watch='high';ui.refresh();
    expect(ui.dom.status.textContent).toContain('8/12');
    expect(ui.dom.status.textContent).toContain('2%');
    expect(ui.dom.status.textContent).toContain('Yüksek');
  });
});
