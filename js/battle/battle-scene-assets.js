import { VISUAL_PROFILES } from './config/visualProfiles.js';

const FALLBACK_COLORS = {
  tiny_warrior:               0x8b7355,
  tiny_lancer:                0x5a7a8a,
  tiny_archer:                0x6b8b3a,
  mounted_knight_placeholder: 0x8b6090,
};
const DEFAULT_FALLBACK_COLOR = 0x888888;

export function preload() {
    const seen = new Set();
    for (const profile of Object.values(VISUAL_PROFILES)) {
      if (seen.has(profile.atlasKey)) continue;
      seen.add(profile.atlasKey);
      this._assetLoadStatus[profile.atlasKey] = 'pending';
    }

    this.load.on('loaderror', (file) => {
      if (Object.prototype.hasOwnProperty.call(this._assetLoadStatus, file.key)) {
        this._failedAtlasKeys.add(file.key);
      }
    });

    for (const atlasKey of Object.keys(this._assetLoadStatus)) {
      this.load.atlas(
        atlasKey,
        `assets/battle/${atlasKey}.png`,
        `assets/battle/${atlasKey}.json`,
      );
    }
}

export function _generateFallbackTexture(atlasKey) {
    const profile = Object.values(VISUAL_PROFILES).find(p => p.atlasKey === atlasKey);
    const color   = (profile && FALLBACK_COLORS[profile.id]) ?? DEFAULT_FALLBACK_COLOR;
    const gfx     = this.add.graphics();
    gfx.fillStyle(color, 1);
    gfx.fillRect(0, 0, 32, 32);
    gfx.generateTexture(atlasKey, 32, 32);
    gfx.destroy();
}

export function _registerProfileAnimations(profile) {
    if (!this.textures.exists(profile.atlasKey)) return;

    const frameNames = this.textures.get(profile.atlasKey).getFrameNames();
    if (!frameNames || frameNames.length === 0) return;

    for (const [animRole, animName] of Object.entries(profile.animations)) {
      if (!animName) continue;
      if (this.anims.exists(animName)) continue;

      const pattern        = new RegExp(`^${animName}_\\d+$`);
      const matchingFrames = frameNames.filter(f => pattern.test(f));

      if (matchingFrames.length === 0) {
        console.warn(
          `[BattleScene] No frames matching "${animName}_N" in atlas "${profile.atlasKey}"` +
          ` (role: ${animRole}) — skipped`,
        );
        continue;
      }

      const isLooping = animRole === 'idle' || animRole === 'walk' || animRole === 'gallop';
      this.anims.create({
        key:       animName,
        frames:    this.anims.generateFrameNames(profile.atlasKey, {
          prefix: `${animName}_`, start: 0, end: matchingFrames.length - 1,
        }),
        frameRate: 8,
        repeat:    isLooping ? -1 : 0,
      });
    }
}
