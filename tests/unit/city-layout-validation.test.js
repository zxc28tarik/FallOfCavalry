import { describe, expect, it } from 'vitest';
import { listCitySceneDefs } from '../../js/data/city-scene-defs.js';
import { isValidCityHotspotRect, resolveCityHotspotRect, collectCityLayoutIssues } from '../../js/systems/city-layout-validation.js';
import { getSettlementTypeLabel } from '../../js/ui/city-info-model.js';
import { findSettlementAtWorldPoint, distanceToSettlementTiles } from '../../js/systems/settlement-picking.js';

describe('existing settlement and city scene contracts', () => {
  it('does not turn a settlement with missing coordinates into an origin settlement', () => {
    const invalid = { id:'missing', type:'city' };
    const valid = { id:'real', type:'village', tx:0, ty:0 };
    expect(findSettlementAtWorldPoint({settlements:[invalid]},0,0)).toBeNull();
    expect(distanceToSettlementTiles(invalid,0,0)).toBe(Infinity);
    expect(findSettlementAtWorldPoint({settlements:[invalid,valid]},0,0)).toBe(valid);
    expect(getSettlementTypeLabel('FORT')).toBe('Kale');
    expect(getSettlementTypeLabel('town')).toBe('Kasaba');
    expect(getSettlementTypeLabel(undefined)).toBe('Tür bilinmiyor');
    expect(getSettlementTypeLabel('port')).toBe('Tür bilinmiyor');
  });
  it('checks every existing faction scene without modifying approved geometry', () => {
    const scenes=listCitySceneDefs();
    expect(scenes).toHaveLength(5);
    for (const scene of scenes) {
      expect(collectCityLayoutIssues(scene.areas)).toEqual([]);
      expect(scene.areas).toHaveLength(10);
      expect(scene.areas.filter(a=>a.areaKind==='inner_core')).toHaveLength(1);
      expect(scene.areas.find(a=>a.areaKind==='inner_core').fixedBuildingIds).toHaveLength(8);
      expect(scene.areas.find(a=>a.id==='military_area').buildDisabled).toBe(true);
      expect(scene.areas.find(a=>a.id==='port_area').buildDisabled).toBe(true);
    }
  });
  it('reports malformed and duplicate geometry, with read-only template fallback', () => {
    const template={id:'trade_area',x:48,y:34,w:19,h:14};
    const invalid={id:'trade_area',x:-1,y:34,w:19,h:14};
    expect(isValidCityHotspotRect(invalid)).toBe(false);
    expect(resolveCityHotspotRect(invalid,template)).toEqual({x:48,y:34,w:19,h:14});
    expect(resolveCityHotspotRect(invalid,null)).toBeNull();
    expect(collectCityLayoutIssues([template,invalid]).map(i=>i.code)).toEqual(['invalid-hotspot-rect','duplicate-area-id']);
    expect(invalid.x).toBe(-1);
  });
});
