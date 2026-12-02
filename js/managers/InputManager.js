
import { ensureMapBuildModeState, getMapBuildLabel, setMapBuildHint, refreshMapBuildHint, toggleMapBuildMode, setMapBuildDef, cycleMapBuildDef, getTileFromWorld, describeCanPlaceReason, handleMapBuildPointer } from './map-build-input.js';
import { setupKeyboardShortcuts } from './keyboard-input.js';
export class GameInputManager {
  constructor(gameState) {
    this.state = gameState;
    this.game = null;
    // pointer tracking state
    this.rightPointerTracking = false;
    this.rightPointerMoved = false;
    this.rightPointerStartX = 0;
    this.rightPointerStartY = 0;
    this._wheelBound = false;
    // event handler refs
    this.partyPointerHandler = null;
    this.partyContextMenuHandler = null;
    this.partyPointerMoveHandler = null;
    this.partyPointerUpHandler = null;
    this.partyPointerLeaveHandler = null;
    this.partyPointerBlurHandler = null;
    this.keyboardHandler = null;
  }

  init(game) {
    this.game = game;
    this.ensureMapBuildModeState();
  }

  ensureMapBuildModeState() {
    return ensureMapBuildModeState.call(this);
  }

  getMapBuildLabel(defId) {
    return getMapBuildLabel.call(this, defId);
  }

  setMapBuildHint(text) {
    return setMapBuildHint.call(this, text);
  }

  refreshMapBuildHint() {
    return refreshMapBuildHint.call(this);
  }

  toggleMapBuildMode(forceActive = null) {
    return toggleMapBuildMode.call(this, forceActive);
  }

  setMapBuildDef(defId) {
    return setMapBuildDef.call(this, defId);
  }

  cycleMapBuildDef(step = 1) {
    return cycleMapBuildDef.call(this, step);
  }

  getTileFromWorld(world) {
    return getTileFromWorld.call(this, world);
  }

  describeCanPlaceReason(reason) {
    return describeCanPlaceReason.call(this, reason);
  }

  handleMapBuildPointer(event, world) {
    return handleMapBuildPointer.call(this, event, world);
  }

  cancelPointerTracking() {
    this.rightPointerTracking = false;
    this.rightPointerMoved = false;
  }

  isPointerUiBlocked() {
    return this.game?.mode === 'paused' || this.game?.mode === 'menu' || this.game?.uiManager?.isInformationOverlayOpen?.() === true;
  }

  setupPartyInputHandlers() {
    const g = this.game;
    if (!g?.canvas || this.partyPointerHandler || this.partyContextMenuHandler || this.partyPointerMoveHandler || this.partyPointerUpHandler) return;

    this.partyPointerHandler = (event) => {
      if (this.isPointerUiBlocked()) { this.cancelPointerTracking(); return; }
      if (g.state?.mode === 'battle') {
        if (event?.button !== 0) return;
        const rect = g.canvas.getBoundingClientRect();
        const x = (event?.clientX ?? 0) - rect.left;
        const y = (event?.clientY ?? 0) - rect.top;

        if (g.state?.battle?.phase === 'deploy' && g.battleManager.battleDeployMode?.active) {
          g.battleManager.battleDeployMode.setAnchor(x, y);
          return;
        }

        const hit = (g.state?.battle?.playerUnits || []).find((u) => !u.dead && Math.hypot(u.x - x, u.y - y) <= ((u.radius ?? 10) + 8));
        if (!hit) return;
        g.state.battle.selection = g.state.battle.selection || {};
        g.state.battle.selection.unitId = hit.unitId;
        return;
      }

      if (!g.playerParty || g.mode === 'menu' || g.state?.mode !== 'map') return;

      const rect = typeof g.canvas.getBoundingClientRect === 'function'
        ? g.canvas.getBoundingClientRect()
        : { left: 0, top: 0 };
      const screenX = (event?.clientX ?? 0) - (rect.left ?? 0);
      const screenY = (event?.clientY ?? 0) - (rect.top ?? 0);
      const world = g.worldManager.updatePointerWorldState(screenX, screenY);
      if (this.handleMapBuildPointer(event, world)) return;

      if (event?.button === 0) {
        g.playerParty.selected = true;
        const clickedSettlement = g.worldManager.getSettlementAtWorldPoint?.(world.x, world.y, {
          maxHitScale: g.worldManager.isDimetricMode?.() ? 1.12 : 1.0,
        });
        if (clickedSettlement) {
          if (g.worldManager.isPlayerNearSettlement?.(clickedSettlement) && g.economyManager?.enterCityServicesForSettlement?.(clickedSettlement)) {
            g.followParty = false;
            return;
          }
          const targetX = Number.isFinite(clickedSettlement.x) ? clickedSettlement.x : world.x;
          const targetY = Number.isFinite(clickedSettlement.y) ? clickedSettlement.y : world.y;
          g.worldManager.setPlayerDestination(targetX, targetY);
          g.followParty = true;
          return;
        }
        g.worldManager.setPlayerDestination(world.x, world.y);
        g.followParty = true;
        return;
      }

      if (event?.button === 2) {
        event.preventDefault?.();
        this.rightPointerTracking = true;
        this.rightPointerMoved = false;
        this.rightPointerStartX = screenX;
        this.rightPointerStartY = screenY;
      }
    };

    this.partyPointerMoveHandler = (event) => {
      if (this.isPointerUiBlocked()) { this.cancelPointerTracking(); return; }
      if (g.state?.mode === 'battle') {
        return;
      }

      if (!this.rightPointerTracking || !g.playerParty || g.mode === 'menu' || g.state?.mode !== 'map') return;

      const rect = typeof g.canvas.getBoundingClientRect === 'function'
        ? g.canvas.getBoundingClientRect()
        : { left: 0, top: 0 };
      const screenX = (event?.clientX ?? 0) - (rect.left ?? 0);
      const screenY = (event?.clientY ?? 0) - (rect.top ?? 0);
      const moved = Math.hypot(screenX - this.rightPointerStartX, screenY - this.rightPointerStartY);
      if (moved > 8) {
        this.rightPointerMoved = true;
      }
      g.worldManager.updatePointerWorldState(screenX, screenY);
    };

    this.partyPointerUpHandler = (event) => {
      if (this.isPointerUiBlocked()) { this.cancelPointerTracking(); return; }
      if (g.state?.mode === 'battle') return;

      if (event?.button !== 2 || !this.rightPointerTracking || !g.playerParty || g.mode === 'menu' || g.state?.mode !== 'map') return;

      this.rightPointerTracking = false;
      if (this.rightPointerMoved) {
        this.rightPointerMoved = false;
        return;
      }

      const rect = typeof g.canvas.getBoundingClientRect === 'function'
        ? g.canvas.getBoundingClientRect()
        : { left: 0, top: 0 };
      const screenX = (event?.clientX ?? 0) - (rect.left ?? 0);
      const screenY = (event?.clientY ?? 0) - (rect.top ?? 0);
      const world = g.worldManager.updatePointerWorldState(screenX, screenY);

      if (g.worldManager.isWorldPointOnParty(world.x, world.y)) {
        g.worldManager.cancelPlayerDestination();
        return;
      }

      g.worldManager.setPlayerDestination(world.x, world.y);
    };

    this.partyContextMenuHandler = (event) => {
      event?.preventDefault?.();
    };

    this.partyPointerLeaveHandler = () => this.cancelPointerTracking();
    this.partyPointerBlurHandler = () => this.cancelPointerTracking();
    g.canvas.addEventListener('mouseleave', this.partyPointerLeaveHandler);
    globalThis.window?.addEventListener?.('blur', this.partyPointerBlurHandler);
    g.canvas.addEventListener('mousedown', this.partyPointerHandler, { passive: false });
    g.canvas.addEventListener('mousemove', this.partyPointerMoveHandler, { passive: false });
    g.canvas.addEventListener('mouseup', this.partyPointerUpHandler, { passive: false });
    g.canvas.addEventListener('contextmenu', this.partyContextMenuHandler, { passive: false });

    if (g.canvas && !this._wheelBound) {
      this._wheelBound = true;
      g.canvas.addEventListener('wheel', (e) => {
        if (g.state?.mode !== 'map' || this.isPointerUiBlocked() || !Number.isFinite(e.deltaY) || e.deltaY === 0) return;
        e.preventDefault();
        g.worldManager.zoomMapCamera(e.deltaY < 0 ? 1.1 : 0.9);
      }, { passive: false });
    }
  }

  setupKeyboardShortcuts() {
    return setupKeyboardShortcuts.call(this);
  }
}
