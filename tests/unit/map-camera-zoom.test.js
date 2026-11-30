import { describe, expect, it } from 'vitest';
import { WorldManager } from '../../js/managers/WorldManager.js';
describe('map viewport zoom', () => {
  it('preserves center in the interior, rejects invalid and no-op factors', () => {
    const camera={x:2000,y:3000,zoom:1};
    const wm=Object.create(WorldManager.prototype);
    wm.game={canvas:{width:1000,height:600}};
    wm.getCameraSafe=()=>camera;
    wm.clampCameraToWorld=()=>camera;
    expect(wm.zoomMapCamera(1.1)).toBe(true);
    expect(camera.x+500/camera.zoom).toBeCloseTo(2500);
    expect(camera.y+300/camera.zoom).toBeCloseTo(3300);
    expect(wm.zoomMapCamera(0)).toBe(false);
    expect(wm.zoomMapCamera(1)).toBe(false);
  });
});
