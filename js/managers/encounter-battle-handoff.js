import { ensureModeManager } from '../core/ModeManager.js';
import { DEBUG } from '../constants/ui.js';

// Lazy import — Phaser'ın browser-only global'larini Node test ortamından korur.
let _battleBootModule = null;
async function _getBattleBoot() {
  if (!_battleBootModule) _battleBootModule = await import('../battle/BattleBoot.js');
  return _battleBootModule;
}

export function enterRoster(enemyId, battleContext = {}) {
    const g = this.game;
    if (!this.state || this.state.mode !== 'encounter') return false;
    this.playerRoster = (g.playerParty?.roster || []).map((unit, idx) => ({
      ...unit,
      status: unit?.status || 'healthy',
      selected: idx < this.maxUnitsToDeploy,
    }));
    this.enemyRoster = g.battleManager.getEnemyUnits(enemyId).map((unit) => ({ ...unit, selected: true }));
    this.rosterCursorIndex = 0;

    this.state.battle = {
      phase: 'deploy',
      deployStep: 'selection',
      enemyId,
      warning: '',
      maxDeploy: this.maxUnitsToDeploy,
      battleContext: { ...battleContext },
      ...battleContext,
    };
    g.battleManager.battlePhase = 'deploy';
    ensureModeManager(this.state)?.switchTo('battle', { enemyId, phase: 'deploy', returnTarget: 'map', battleContext: { ...battleContext }, ...battleContext });
    g.worldManager.updateTransientUIState();

    if (DEBUG.USE_PHASER_BATTLE) {
      this._launchPhaserBattle(enemyId);
    }

    return true;
}

export function _buildPhaserArmyData() {
    const selected = (this.playerRoster || []).filter((u) => u.selected);
    this._phaserSelectedRoster = selected;

    const attackerArmy = {
      side: 'player',
      units: selected.map((u) => {
        const isRanged = u.type === 'ranged' || u.class === 'archer';
        const isCavalry = u.class === 'cavalry';
        return {
          unitClass:       u.id || u.class || 'infantry',
          count:           Math.max(1, u.count ?? 1),
          bodyType:        isCavalry ? 'mounted' : 'infantry',
          mountType:       isCavalry ? 'horse' : null,
          combatRole:      isRanged ? 'ranged' : 'melee',
          visualProfileId: isRanged ? 'tiny_archer' : (isCavalry ? 'mounted_knight_placeholder' : 'tiny_warrior'),
          defaultWeapon:   isRanged ? 'bow' : 'sword',
        };
      }),
    };

    const defenderArmy = {
      side: 'enemy',
      units: (this.enemyRoster || []).map((u) => {
        const isRanged = Boolean(u.isRanged);
        // count yoksa DEFAULT_ENEMY_SQUAD_SIZE ile normalize et.
        // getEnemyUnits() Canvas-sistemi için ürettiğinden count alanı içermez.
        const count = Math.max(1, u.count ?? EncounterManager.DEFAULT_ENEMY_SQUAD_SIZE);
        return {
          unitClass:       u.id || u.class || 'infantry',
          count,
          bodyType:        'infantry',
          mountType:       null,
          combatRole:      isRanged ? 'ranged' : 'melee',
          visualProfileId: isRanged ? 'tiny_archer' : 'tiny_warrior',
          defaultWeapon:   isRanged ? 'bow' : 'sword',
        };
      }),
    };

    return { attackerArmy, defenderArmy };
}

export function _launchPhaserBattle(enemyId) {
    const armyData = this._buildPhaserArmyData();
    console.info('[EncounterManager] Phaser battle başlatılıyor — enemyId:', enemyId);

    // Önceki dinleyici varsa temizle (güvenli yeniden başlatma)
    if (this._phaserBattleCompleteHandler) {
      window.removeEventListener('battleComplete', this._phaserBattleCompleteHandler);
    }
    this._phaserBattleCompleteHandler = (e) => this._onPhaserBattleComplete(e);
    window.addEventListener('battleComplete', this._phaserBattleCompleteHandler, { once: true });

    _getBattleBoot().then(({ launchBattle }) => {
      launchBattle(armyData);
    }).catch((err) => {
      console.error('[EncounterManager] Phaser battle başlatılamadı:', err);
      window.removeEventListener('battleComplete', this._phaserBattleCompleteHandler);
      this._phaserBattleCompleteHandler = null;
    });
}

export function _onPhaserBattleComplete(e) {
    this._phaserBattleCompleteHandler = null;
    const phaserResult = e?.detail;
    if (!phaserResult) {
      console.error('[EncounterManager] battleComplete: detail eksik');
      return;
    }

    console.info('[EncounterManager] Phaser battle tamamlandı:', phaserResult);

    // 1. Phaser instance'ı kapat
    _getBattleBoot().then(({ destroyBattle }) => destroyBattle()).catch(() => {});

    // 2. Survivor sayılarını playerParty.roster'a uygula
    this._applyPhaserCasualties(phaserResult);

    // 3. battle.playerUnits'i boşalt — resolveBattle içindeki applyBattleOutcomes
    //    bu dizi üzerinden çalışır; biz zaten 2. adımda uyguladık.
    const battle = this.state?.battle;
    if (battle) battle.playerUnits = [];

    // 4. Mevcut ödül/diplomasi/faction-war pipeline'ını çalıştır
    const outcome = phaserResult.playerWon ? 'victory' : 'defeat';
    const resolved = this.game?.battleManager?.resolveBattle(outcome);
    if (!resolved) {
      console.warn('[EncounterManager] resolveBattle() false döndü — state uyumsuzluğu olabilir');
    }
}

export function _applyPhaserCasualties(phaserResult) {
    const roster = this.game?.playerParty?.roster;
    const selected = this._phaserSelectedRoster;
    if (!Array.isArray(roster) || !Array.isArray(selected)) return;

    // unitResults'ı player tarafıyla filtrele; BattleAdapter groupId sıralaması
    // _buildPhaserArmyData'daki selected dizisiyle birebir eşleşir.
    const playerResults = (phaserResult.unitResults || [])
      .filter((r) => r.groupId?.startsWith('player_'));

    for (let i = 0; i < selected.length; i++) {
      const selectedUnit = selected[i];
      const result = playerResults[i];
      if (!result) continue;

      const rosterUnit = roster.find((u) => u.id === selectedUnit.id);
      if (!rosterUnit) continue;

      if (result.survivors <= 0) {
        rosterUnit.status = 'dead';
        rosterUnit.count = 0;
      } else {
        rosterUnit.count = result.survivors;
        // Hayatta kalma oranı düşükse yaralı say
        const survivalRatio = result.survivors / Math.max(1, result.initialCount);
        if (survivalRatio <= 0.35 && rosterUnit.status !== 'dead') {
          rosterUnit.status = 'wounded';
          rosterUnit.healProgress = 0;
        }
      }
    }

    // Ölü birimleri temizle
    this.game.playerParty.roster = roster.filter((u) => (u.count ?? 1) > 0 && u.status !== 'dead');
    this._phaserSelectedRoster = null;
}

export function finishEncounterToMap(enemy, enemyId) {
    const g = this.game;
    this.applyEncounterPushback(enemy);
    g.worldManager.cleanupTemporaryEnemy(enemyId);
    g.worldManager.lastEncounterEndTimeByEnemyId[enemyId] = Date.now();
    if (this.state) {
      this.state.encounter = null;
      this.state.uiPanel = null;
      g.battleManager.battleCommandsUI?.hide?.();
      ensureModeManager(this.state)?.switchTo('map');
    }
}

export function applyEncounterPushback(enemy) {
    const g = this.game;
    if (!g.playerParty || !enemy) return;

    let dx = g.playerParty.x - enemy.x;
    let dy = g.playerParty.y - enemy.y;
    let dist = Math.hypot(dx, dy);

    if (dist < 0.001) {
      const angleSeed = (enemy.id?.length ?? 1) * 0.73;
      dx = Math.cos(angleSeed);
      dy = Math.sin(angleSeed);
      dist = 1;
    }

    const ux = dx / dist;
    const uy = dy / dist;
    const halfPush = this.encounterPushbackDistance / 2;

    const playerTarget = g.worldManager.clampToWorld(
      g.playerParty.x + ux * halfPush,
      g.playerParty.y + uy * halfPush,
    );
    const enemyTarget = g.worldManager.clampToWorld(
      enemy.x - ux * halfPush,
      enemy.y - uy * halfPush,
    );

    g.playerParty.x = playerTarget.x;
    g.playerParty.y = playerTarget.y;
    enemy.x = enemyTarget.x;
    enemy.y = enemyTarget.y;
}

export function moveRosterCursor(delta) {
    const g = this.game;
    if (!Array.isArray(this.playerRoster) || this.playerRoster.length === 0) return false;
    const next = this.rosterCursorIndex + delta;
    this.rosterCursorIndex = Math.max(0, Math.min(this.playerRoster.length - 1, next));
    g.worldManager.updateTransientUIState();
    return true;
}

export function toggleRosterSelectionAtCursor() {
    const g = this.game;
    if (!Array.isArray(this.playerRoster) || this.playerRoster.length === 0) return false;
    const unit = this.playerRoster[this.rosterCursorIndex];
    if (!unit || g.worldManager.getEffectiveCount(unit) <= 0) return false;

    if (unit.selected) {
      unit.selected = false;
      if (this.state?.battle) this.state.battle.warning = '';
      g.worldManager.updateTransientUIState();
      return true;
    }

    const selected = g.getSelectedRosterCount();
    if (selected >= this.maxUnitsToDeploy) {
      if (this.state?.battle) this.state.battle.warning = `Deploy limit reached (${this.maxUnitsToDeploy}).`;
      g.worldManager.updateTransientUIState();
      return false;
    }

    unit.selected = true;
    if (this.state?.battle) this.state.battle.warning = '';
    g.worldManager.updateTransientUIState();
    return true;
}

export function buildBattleResultPanelData() {
    const g = this.game;
    const a = this.state?.battle?.battleResult || g?.battleManager?.battleResult;
    if (!a) return { title: 'Savaş sonucu', body: 'Savaş sonucu henüz mevcut değil.', footer: 'Enter: Devam et' };

    const outcome = typeof a.result === 'string' ? a.result.toLowerCase() : '';
    const outcomeText = outcome === 'victory' ? 'Zafer' : outcome === 'defeat' ? 'Yenilgi' : 'Bilinmiyor';
    const countText = (value) => Number.isFinite(value) && value >= 0 ? String(Math.floor(value)) : 'Bilinmiyor';
    const loot = Array.isArray(a.loot) ? a.loot : null;
    const lootRows = (loot || []).map((item) => {
      if (!item || typeof item.id !== 'string' || !item.id.trim() || !Number.isSafeInteger(item.qty) || item.qty <= 0) {
        return '- Geçersiz ganimet kaydı';
      }
      const name = g?.economyManager?.getItemName?.(item.id) || item.name || item.id;
      return `- ${name} x${item.qty}`;
    });
    const lootLines = loot === null ? '- Bilinmiyor' : lootRows.join('\n') || '- Yok';
    const gainText = (value) => countText(value) === 'Bilinmiyor' ? 'Bilinmiyor' : `+${countText(value)}`;

    return {
      title: 'Savaş sonucu',
      body: `Sonuç: ${outcomeText}

Kayıplar
- Ölü: ${countText(a.casualties?.dead)}
- Yaralı: ${countText(a.casualties?.wounded)}

Ganimet
- Kazanılan altın: ${gainText(a.goldDelta)}
${lootLines}

Şöhret
- ${gainText(a.renownDelta)} şöhret
- Yeni toplam: ${countText(a.renownTotal ?? g?.playerParty?.renown)}`,
      footer: 'Devam et: Enter / Esc / T / L',
    };
}

export function initRosters() {
    const g = this.game;
    if (Array.isArray(this.playerRoster) && this.playerRoster.length > 0) return;
    this.playerRoster = (g.playerParty?.roster || []).map((stack, idx) => ({
      id: stack.id,
      name: stack.name,
      type: stack.id === 'archers' ? 'ranged' : 'melee',
      count: stack.count,
      hp: 100,
      atk: stack.id === 'archers' ? 13 : 15,
      morale: g.playerParty?.morale ?? 60,
      fatigue: 10,
      injured: stack.wounded ?? 0,
      dead: (stack.count ?? 0) <= 0,
      status: stack?.status || 'healthy',
      selected: idx < 2,
    }));
    this.enemyRoster = [];

    if (this.state) {
      this.state.battle = {
        phase: 'deploy',
        deployStep: 'selection',
        warning: '',
        enemyId: null,
      };
    }
}
