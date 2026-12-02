import * as utils from '../utils.js';
import * as CONST from '../constants.js';
import StartScreen from '../ui/start-screen.js';
import { findFactionStartTile } from '../world/world-map-asset-loader.js';
import { chooseSettlementStart, STARTING_ROSTER_COUNTS } from '../systems/new-game-start.js';

export function setupStartFlow() {
    const g = this.game;
    if (!this.startScreen) {
      this.startScreen = new StartScreen({
        state: this.state,
        saveSystem: g.saveManager.saveSystem,
        onStart: async ({ faction, seed }) => {
          this.state.seed = seed;
          this.state.selectedFaction = {
            id: faction.id,
            name: faction.name,
            color: faction.color,
            doctrine: faction.doctrine,
            desc: faction.desc,
          };
          if (this.state.player) {
            this.state.player.gold = faction.startingGold;
            this.state.player.renown = faction.startingRenown;
            this.state.player.army = STARTING_ROSTER_COUNTS.infantry + STARTING_ROSTER_COUNTS.archer;
          }
          if (g.playerParty) {
            g.playerParty.gold = faction.startingGold;
            g.playerParty.renown = faction.startingRenown;
            g.playerParty.factionId = faction.id;
          }

          try {
            this.startScreen?.setLoading?.(true, 'Harita yukleniyor...');
            this.startScreen?.setLoadingProgress?.(10, 'Harita verisi hazirlaniyor');
            await g.worldManager.ensureWorldGenerated(seed);
            this.startScreen?.setLoadingProgress?.(75, 'Harita gorselleri yukleniyor');
            await g.renderManager?.loadSpriteAssets?.();
            this.startScreen?.setLoadingProgress?.(100, 'Harita hazir');
            if (!g.gameFlowManager.startNewGame()) throw new Error('No valid starting position or world');
            console.info('[GameFlow] Game started after world load');
          } catch (error) {
            console.error('[GameFlow] Failed to start new game', error);
            this.startScreen?.setInfoMessage?.('Dünya başlatılamadı. Yeniden dene veya başka bir dünya kodu seç.');
          } finally {
            this.startScreen?.setLoading?.(false);
          }
        },
        onContinue: () => this.continueGame(),
        onLoad: () => g.saveManager.openSaveLoadPanel(),
        onBack: () => this.enterMenu(),
      });
    }

    this.startScreen.bind({
      factionGrid: utils.getEl('factionGrid'),
      btnStart: utils.getEl('btnStart'),
      btnContinue: utils.getEl('btnContinue'),
      btnLoadStart: utils.getEl('btnLoadStart'),
      btnBackToMainMenu: utils.getEl('btnBackToMainMenu'),
      seedInput: utils.getEl('seedInput'),
      randomSeedBtn: utils.getEl('randomSeedBtn'),
      selectedFactionName: utils.getEl('selectedFactionName'),
      selectedFactionDesc: utils.getEl('selectedFactionDesc'),
      selectedFactionDoc: utils.getEl('selectedFactionDoc'),
      selectedFactionArmy: utils.getEl('selectedFactionArmy'),
      selectedFactionGold: utils.getEl('selectedFactionGold'),
      selectedFactionRenown: utils.getEl('selectedFactionRenown'),
      startSaveInfo: utils.getEl('startSaveInfo'),
    });
}

export function continueGame() {
    const g = this.game;
    const canContinue = Boolean(g.saveManager.saveSystem?.hasSave?.());
    g.hudManager?.setContinueEnabled?.(canContinue);
    if (!canContinue) {
      this.startScreen?.setInfoMessage?.('Kayit bulunamadi.');
      return false;
    }

    const payload = g.saveManager.saveSystem?.loadLatest?.();
    if (!payload) {
      this.startScreen?.setInfoMessage?.('Kayit bulunamadi.');
      return false;
    }

    const loadAndApply = async () => {
      this.startScreen?.setLoading?.(true, 'Harita yukleniyor...');
      this.startScreen?.setLoadingProgress?.(10, 'Harita verisi hazirlaniyor');
      await g.worldManager.ensureWorldGenerated(payload?.game?.seed ?? this.state?.seed);
      this.startScreen?.setLoadingProgress?.(75, 'Harita gorselleri yukleniyor');
      await g.renderManager?.loadSpriteAssets?.();

      const ok = g.saveManager.applySavePayload(payload, { slot: 'autosave' });
      if (!ok) {
        this.startScreen?.setInfoMessage?.('Kayit yuklenemedi.');
        return false;
      }
      this.startScreen?.setLoadingProgress?.(100, 'Harita hazir');

      if (!g.started && g.gameLoop?.start) {
        g.started = true;
        g.gameLoop.start();
      }

      g.mode = 'playing';
      if (this.state?.mode !== 'map') this.switchMode('map');
      g.saveManager.startAutosaveLoop();
      g.hudManager?.setPaused?.(false);
      g.hudManager?.setMenuVisible?.(false);
      g.hudManager?.setSettingsVisible?.(false);
      utils.safeClass(g.dom.startModal, 'add', 'hidden');
      utils.safeClass(g.dom.mainMenuOverlay, 'add', 'hidden');
      g.worldManager.clampCameraToWorld();
      g.worldManager.updateTransientUIState();
      console.info('[GameFlow] Save loaded after asset map load');
      return true;
    };

    return loadAndApply().catch((error) => {
      console.error('[GameFlow] Failed to continue game', error);
      this.startScreen?.setInfoMessage?.('Kayit yuklenemedi.');
      return false;
    }).finally(() => {
      this.startScreen?.setLoading?.(false);
    });
}

export function setMapLoadingProgress(percent, message = 'Harita yukleniyor') {
    this.startScreen?.setLoadingProgress?.(percent, message);
}

export function enterStart() {
    const g = this.game;
    g.mode = 'menu';
    g.hudManager?.setMenuVisible?.(false);
    g.hudManager?.setSettingsVisible?.(false);

    if (this.state?.mode !== 'start') {
      this.switchMode('start');
    } else {
      g.uiManager.onModeChanged('menu', 'start');
    }

    if (typeof document !== 'undefined') {
      document.getElementById('mainMenuOverlay')?.classList.add('hidden');
    }
}

export function enterMenu() {
    const g = this.game;
    if (g.started) this.stop();
    g.saveManager?.stopAutosaveLoop?.();
    g.mode = 'menu';
    utils.safeClass(g.dom?.startModal, 'add', 'hidden');

    g.hudManager?.setPaused?.(false);
    g.hudManager?.setMenuVisible?.(true);
    g.hudManager?.setSettingsVisible?.(false);

    const canContinue = Boolean(g.saveManager.saveSystem?.hasSave?.());
    g.hudManager?.setContinueEnabled?.(canContinue);
    return true;
}

export function startNewGame() {
    const g = this.game;
    // Determine a valid position before entering the running map.
    const factionId = this.state?.selectedFaction?.id;
    const map = g.worldManager?.state?.map;
    const mapData = map?.mapData || map?.__mapData || g.worldManager?.state?.mapData;
    const tileSize = Number(CONST.WORLD?.TILE_SIZE) || 32;
    const startTile = findFactionStartTile(mapData, factionId)
      || chooseSettlementStart(mapData, factionId, (tx, ty) => !g.worldManager.getMovementContextAt?.((tx + 0.5) * tileSize, (ty + 0.5) * tileSize)?.blocked);
    if (!startTile || !g.playerParty) return false;
    if (startTile && g.playerParty) {
      const startX = (startTile.tx + 0.5) * tileSize;
      const startY = (startTile.ty + 0.5) * tileSize;
      g.playerParty.x = startX;
      g.playerParty.y = startY;
      g.playerParty.destX = null;
      g.playerParty.destY = null;
      g.playerParty.hasDestination = false;
      g.playerParty.vx = 0;
      g.playerParty.vy = 0;
      g.playerParty.moveState = 'idle';
      if (this.state.player) Object.assign(this.state.player, { x: startX, y: startY, tx: startX, ty: startY });
      const cam = this.state?.camera;
      if (cam) {
        cam.x = startX - CONST.GAME.VIEW_WIDTH / 2;
        cam.y = startY - CONST.GAME.VIEW_HEIGHT / 2;
      }
      g.worldManager?.updateFogFromPlayer?.();
    }
    if (!this.start()) return false;
    g.followParty = true;
    if (g.playerParty) g.playerParty.selected = true;

    g.mode = 'playing';
    g.saveManager.startAutosaveLoop();
    g.hudManager?.setMenuVisible?.(false);
    g.hudManager?.setSettingsVisible?.(false);
    g.hudManager?.setPaused?.(false);
    return true;
}
