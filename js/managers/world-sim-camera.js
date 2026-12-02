import * as CONST from '../constants.js';

export function hasTypingFocus() {
    if (typeof document === 'undefined') return false;
    const active = document.activeElement;
    if (!active || typeof active !== 'object') return false;
    if (active.isContentEditable) return true;
    const tag = String(active.tagName || '').toUpperCase();
    return tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT';
}

export function getMapCameraPanInput() {
    const input = this.game?.input;
    const canvas = this.game?.canvas;
    if (this.game?.uiManager?.isInformationOverlayOpen?.() || this.game?.mode === 'paused') return { x: 0, y: 0, magnitude: 0 };
    const allowKeyboard = !this.hasTypingFocus();
    let moveX = 0;
    let moveY = 0;

    if (input && allowKeyboard) {
      if (input.isKeyDown('arrowleft')) moveX -= 1;
      if (input.isKeyDown('arrowright')) moveX += 1;
      if (input.isKeyDown('arrowup')) moveY -= 1;
      if (input.isKeyDown('arrowdown')) moveY += 1;
    }

    const mouse = input?.mouse;
    const canEdgePan = Boolean(
      mouse?.over
      && canvas
      && Number.isFinite(canvas.width)
      && Number.isFinite(canvas.height)
      && Number.isFinite(mouse.x)
      && Number.isFinite(mouse.y),
    );

    if (canEdgePan) {
      const edgeZone = Math.max(14, Math.min(42, Math.round(Math.min(canvas.width, canvas.height) * 0.024)));
      const rightDist = canvas.width - mouse.x;
      const bottomDist = canvas.height - mouse.y;
      const edgePow = 1.35;
      const toWeight = (distance) => {
        if (!Number.isFinite(distance) || distance >= edgeZone) return 0;
        const t = Math.max(0, Math.min(1, (edgeZone - distance) / edgeZone));
        return t ** edgePow;
      };

      moveX += toWeight(rightDist);
      moveX -= toWeight(mouse.x);
      moveY += toWeight(bottomDist);
      moveY -= toWeight(mouse.y);
    }

    const magnitude = Math.hypot(moveX, moveY);
    if (magnitude > 1e-6) {
      const inv = 1 / Math.max(1, magnitude);
      return {
        x: moveX * inv,
        y: moveY * inv,
        magnitude: Math.min(1, magnitude),
      };
    }
    return { x: 0, y: 0, magnitude: 0 };
}

export function updateMapCameraPan(dt) {
    const camera = this.world?.getCameraSafe?.();
    if (!camera || !Number.isFinite(dt) || dt <= 0) return false;

    if (this.game?.uiManager?.isInformationOverlayOpen?.() || this.game?.mode === 'paused') {
      this.cameraPanVelocity.x = 0;
      this.cameraPanVelocity.y = 0;
      return false;
    }
    const panInput = this.getMapCameraPanInput();
    const hasInput = panInput.magnitude > 0.001;
    const shiftBoost = this.game?.input?.isKeyDown?.('shift') ? 1.7 : 1.0;
    const zoom = Math.max(0.35, Number(camera.zoom) || 1);
    const baseSpeed = Math.max(120, Number(CONST.GAME?.CAMERA_SPEED) || 220);
    const maxSpeed = (baseSpeed * 5.5 * shiftBoost) / zoom;
    const targetVx = panInput.x * maxSpeed;
    const targetVy = panInput.y * maxSpeed;
    const accel = hasInput ? 14 : 9;
    const blend = 1 - Math.exp(-accel * dt);
    this.cameraPanVelocity.x += (targetVx - this.cameraPanVelocity.x) * blend;
    this.cameraPanVelocity.y += (targetVy - this.cameraPanVelocity.y) * blend;

    if (!hasInput) {
      const damping = Math.exp(-8.5 * dt);
      this.cameraPanVelocity.x *= damping;
      this.cameraPanVelocity.y *= damping;
      if (Math.abs(this.cameraPanVelocity.x) < 1) this.cameraPanVelocity.x = 0;
      if (Math.abs(this.cameraPanVelocity.y) < 1) this.cameraPanVelocity.y = 0;
    }

    if (hasInput && this.game?.followParty) {
      this.game.followParty = false;
    }
    if (this.game?.followParty) return false;

    const prevX = Number(camera.x) || 0;
    const prevY = Number(camera.y) || 0;
    camera.x = prevX + (this.cameraPanVelocity.x * dt);
    camera.y = prevY + (this.cameraPanVelocity.y * dt);
    this.world.clampCameraToWorld();

    if (camera.x === prevX) this.cameraPanVelocity.x = 0;
    if (camera.y === prevY) this.cameraPanVelocity.y = 0;
    return camera.x !== prevX || camera.y !== prevY;
}
