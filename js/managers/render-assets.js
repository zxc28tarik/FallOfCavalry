import { devLog } from '../shared/dom-canvas.js';
import { loadMainGroundTextures } from '../rendering/main-ground-texture.js';

export async function loadSpriteAssets() {
    if (this.loadSpriteAssetsPromise) return this.loadSpriteAssetsPromise;
    const g = this.game;
    this.loadSpriteAssetsPromise = (async () => {
      const spritePromise = g?.spriteLoader && typeof g.spriteLoader.loadAll === 'function'
        ? g.spriteLoader.loadAll().then((manifest) => {
          const images = Object.keys(manifest?.images || {}).length;
          const atlases = Object.keys(manifest?.atlases || {}).length;
          const sprites = Object.keys(manifest?.sprites || {}).length;
          const anims = Object.keys(manifest?.anims || {}).length;
          return (images + atlases + sprites + anims) > 0;
        }).catch(() => false)
        : Promise.resolve(false);
      const [spriteReady] = await Promise.all([
        spritePromise,
        loadMainGroundTextures().catch(() => null),
      ]);
      if (spriteReady) {
        g.assetsReady = true;
      } else {
        if (this.state?.devMode) devLog(this.state, '[Assets] Sprite pipeline disabled; using fallback rendering.');
        g.assetsReady = false;
      }
      return g.assetsReady;
    })();
    return this.loadSpriteAssetsPromise;
}

export async function reloadSpriteAssets() {
    const g = this.game;
    g.assetsReady = false;
    g.battleManager?.battleAnimPlayers?.clear();
    this.loadSpriteAssetsPromise = null;
    const ready = await this.loadSpriteAssets();
    this.dimetricTerrainCache?.clear?.();
    return ready;
}
