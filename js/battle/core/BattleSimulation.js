/**
 * BattleSimulation — aktif sektördeki savaş döngüsü.
 *
 * Sorumluluklar:
 *   - Aktif sektörün düşman gruplarını oyuncu gruplarına doğru yönlendirme (lerp)
 *   - Her tickInterval ms'de bir combat tick ile hasar uygulama
 *   - Öldürülen askerlerin VisualSoldier'larını pool'a iade etme
 *   - Bir taraf tamamen yok olunca simulation'ı durdurma
 *
 * Kural: Phaser sınıflarını extend etmez, Phaser modüllerini import etmez.
 *        scene referansı pool + timer erişimi için kullanılır.
 *        sectorManager null ise constructor'daki playerGroups/enemyGroups
 *        fallback olarak kullanılır (test uyumluluğu).
 */

import { ProjectileManager } from '../visual/ProjectileManager.js';
import { _moveEnemyGroups, _assignEnemyTargets, _findNearestGroup } from './battle-group-motion.js';
import { _runCombatTick, _attack, _syncVisuals, _playIdleAnimations } from './battle-combat-tick.js';

// ── Dahili yardımcılar ────────────────────────────────────────────────────────
/** combatRole → piksel cinsinden engage range tablosu. */
const ENGAGE_RANGES = {
  melee:          60,
  spear:          90,
  ranged:         300,
  mounted_melee:  70,
  mounted_ranged: 280,
};
const DEFAULT_ENGAGE_RANGE = 60;

// ── BattleSimulation ──────────────────────────────────────────────────────────

export class BattleSimulation {
  /**
   * @param {import('../BattleScene.js').BattleScene}              scene
   * @param {import('../unit/UnitGroup.js').UnitGroup[]}           playerGroups  Fallback
   * @param {import('../unit/UnitGroup.js').UnitGroup[]}           enemyGroups   Fallback
   * @param {import('../sector/SectorManager.js').SectorManager|null} sectorManager
   * @param {((winner: 'player'|'enemy') => void)|null}            onBattleComplete
   */
  constructor(scene, playerGroups, enemyGroups, sectorManager = null, onBattleComplete = null) {
    this.scene            = scene;
    this.playerGroups     = playerGroups;
    this.enemyGroups      = enemyGroups;
    this.sectorManager    = sectorManager;
    this.onBattleComplete = onBattleComplete;

    /** @type {import('../visual/VisualSoldierPool.js').VisualSoldierPool} */
    this.pool = scene.visualSoldierPool;

    /** Savaş tiki aralığı (ms). */
    this.tickInterval = 500;

    /** Son tick'in zaman damgası (ms). */
    this.lastTick = 0;

    /** Simulation çalışıyor mu. */
    this.active = false;

    /** Ranged saldırılar için projectile görsel yöneticisi. */
    this.projectileManager = new ProjectileManager(scene);
  }

  // ── Yaşam döngüsü ──────────────────────────────────────────────────────────

  /** Simulation'ı başlatır; aktif sektörün düşman gruplarına hedef atar. */
  start() {
    this.active = true;
    const { pg, eg } = this._resolveGroups();
    this._assignEnemyTargets(eg, pg);
  }

  /**
   * BattleScene.update() tarafından her frame çağrılır.
   * @param {number} delta  ms — önceki frame'den geçen süre
   * @param {number} time   ms — toplam oyun süresi
   */
  update(delta, time) {
    if (!this.active) return;

    // Aktif sektörden grupları al; sectorManager yoksa fallback
    const { pg, eg } = this._resolveGroups();

    this.projectileManager.update(delta);
    this._moveEnemyGroups(delta, eg, pg);

    if (time - this.lastTick >= this.tickInterval) {
      this.lastTick = time;
      this._runCombatTick(pg, eg);
    }

    this._playIdleAnimations(pg, eg);
  }

  // ── Hareket ────────────────────────────────────────────────────────────────

  /**
   * Düşman gruplarını targetPosition'a doğru lerp ile hareket ettirir.
   * Ayrıca retreatFromMelee emri olan oyuncu gruplarını düşmandan uzaklaştırır.
   *
   * @param {number} delta ms
   * @param {import('../unit/UnitGroup.js').UnitGroup[]} [enemyGroups]
   * @param {import('../unit/UnitGroup.js').UnitGroup[]} [playerGroups]
   */
  _moveEnemyGroups(delta, enemyGroups = this.enemyGroups, playerGroups = this.playerGroups) {
    return _moveEnemyGroups.call(this, delta, enemyGroups, playerGroups);
  }

  // ── Combat tick ─────────────────────────────────────────────────────────────

  /**
   * Her tickInterval ms'de bir çağrılır.
   * @param {import('../unit/UnitGroup.js').UnitGroup[]} [playerGroups]
   * @param {import('../unit/UnitGroup.js').UnitGroup[]} [enemyGroups]
   */
  _runCombatTick(playerGroups = this.playerGroups, enemyGroups = this.enemyGroups) {
    return _runCombatTick.call(this, playerGroups, enemyGroups);
  }

  // ── Saldırı ────────────────────────────────────────────────────────────────

  /**
   * Saldırgan grubun savunana yönelttiği hasar tiki.
   * Ranged saldırılarda projectile uçar; melee anlık.
   */
  _attack(attackerGroup, defenderGroup) {
    return _attack.call(this, attackerGroup, defenderGroup);
  }

  // ── Görsel senkron ──────────────────────────────────────────────────────────

  /** Ölen askerlerin VisualSoldier'larını pool'a iade eder. */
  _syncVisuals(group) {
    return _syncVisuals.call(this, group);
  }

  // ── Hedef yönetimi ──────────────────────────────────────────────────────────

  /**
   * Her düşman grubuna en yakın canlı oyuncu grubunu hedef olarak atar.
   * @param {import('../unit/UnitGroup.js').UnitGroup[]} [enemyGroups]
   * @param {import('../unit/UnitGroup.js').UnitGroup[]} [playerGroups]
   */
  _assignEnemyTargets(enemyGroups = this.enemyGroups, playerGroups = this.playerGroups) {
    return _assignEnemyTargets.call(this, enemyGroups, playerGroups);
  }

  // ── Zafer koşulu ────────────────────────────────────────────────────────────

  /**
   * Bir taraf tamamen yok olunca simulation'ı durdurur.
   * @param {import('../unit/UnitGroup.js').UnitGroup[]} [playerGroups]
   * @param {import('../unit/UnitGroup.js').UnitGroup[]} [enemyGroups]
   */
  _checkVictory(playerGroups = this.playerGroups, enemyGroups = this.enemyGroups) {
    const playersAlive = playerGroups.some(g => g.aliveSoldiers.length > 0);
    const enemiesAlive = enemyGroups.some(g => g.aliveSoldiers.length > 0);

    if (!playersAlive || !enemiesAlive) {
      this.active = false;
      const winner = playersAlive ? 'player' : 'enemy';
      console.info(
        `[BattleSimulation] Savaş bitti — ${winner === 'player' ? 'Oyuncu kazandı' : 'Düşman kazandı'}`,
      );
      this.onBattleComplete?.(winner);
    }
  }

  // ── Yardımcılar ─────────────────────────────────────────────────────────────

  /**
   * Aktif sektörden grupları çözer; sectorManager yoksa this.* fallback.
   * @returns {{ pg: UnitGroup[], eg: UnitGroup[] }}
   */
  _resolveGroups() {
    const active = this.sectorManager?.activeSector;
    return {
      pg: active?.playerUnitGroups ?? this.playerGroups,
      eg: active?.enemyUnitGroups  ?? this.enemyGroups,
    };
  }

  /**
   * Grup içindeki hayatta askerlerin baskın combat rolünü döndürür.
   * @param {import('../unit/UnitGroup.js').UnitGroup} group
   * @returns {string}
   */
  _getDominantRole(group) {
    const counts = {};
    for (const s of group.aliveSoldiers) {
      counts[s.combatRole] = (counts[s.combatRole] ?? 0) + 1;
    }
    let dominant = 'melee';
    let maxCount = 0;
    for (const [role, count] of Object.entries(counts)) {
      if (count > maxCount) { maxCount = count; dominant = role; }
    }
    return dominant;
  }

  /**
   * Grubun engage range'ini (piksel) döndürür.
   * Grubun currentOrder'ı varsa emre özgü sabit değer kullanılır;
   * yoksa (ya da free_fire ise) combatRole tablosu esas alınır.
   * @param {import('../unit/UnitGroup.js').UnitGroup} group
   * @returns {number}
   */
  _getEngageRange(group) {
    const order = group.currentOrder;
    if (order) {
      switch (order.id) {
        case 'hold_ranged':        return 300;
        case 'shoot_and_retreat':  return 280;
        case 'anti_cavalry_spear': return 90;
        case 'prepare_melee':      return 60;
        default: break;  // free_fire → rol tablosu
      }
    }
    return ENGAGE_RANGES[this._getDominantRole(group)] ?? DEFAULT_ENGAGE_RANGE;
  }

  /**
   * Verilen gruplar arasından en yakın canlıyı bulur.
   * @param {import('../unit/UnitGroup.js').UnitGroup}   from
   * @param {import('../unit/UnitGroup.js').UnitGroup[]} candidates
   * @returns {import('../unit/UnitGroup.js').UnitGroup|null}
   */
  _findNearestGroup(from, candidates) {
    return _findNearestGroup.call(this, from, candidates);
  }

  /**
   * state === "idle" olan canlı askerler için idle animasyonu oynatır.
   * @param {import('../unit/UnitGroup.js').UnitGroup[]} [playerGroups]
   * @param {import('../unit/UnitGroup.js').UnitGroup[]} [enemyGroups]
   */
  _playIdleAnimations(playerGroups = this.playerGroups, enemyGroups = this.enemyGroups) {
    return _playIdleAnimations.call(this, playerGroups, enemyGroups);
  }

  /**
   * İki grup merkezi arasındaki öklid mesafesini döndürür.
   * @param {import('../unit/UnitGroup.js').UnitGroup} a
   * @param {import('../unit/UnitGroup.js').UnitGroup} b
   * @returns {number}
   */
  _distanceBetween(a, b) {
    const dx = b.position.x - a.position.x;
    const dy = b.position.y - a.position.y;
    return Math.sqrt(dx * dx + dy * dy);
  }

  // ── Temizlik ──────────────────────────────────────────────────────────────

  /** BattleScene.shutdown() tarafından çağrılır; Phaser kaynaklarını serbest bırakır. */
  destroy() {
    this.projectileManager.destroy();
    this.active = false;
  }
}
