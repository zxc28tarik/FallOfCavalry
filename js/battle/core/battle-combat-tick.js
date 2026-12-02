import * as AnimationResolver from '../visual/AnimationResolver.js';

export function _runCombatTick(playerGroups = this.playerGroups, enemyGroups = this.enemyGroups) {
    this._assignEnemyTargets(enemyGroups, playerGroups);
    this._checkVictory(playerGroups, enemyGroups);
    if (!this.active) return;

    for (const playerGroup of playerGroups) {
      if (playerGroup.aliveSoldiers.length === 0) continue;
      const nearestEnemy = this._findNearestGroup(playerGroup, enemyGroups);
      if (!nearestEnemy) continue;
      if (this._distanceBetween(playerGroup, nearestEnemy) <= this._getEngageRange(playerGroup)) {
        this._attack(playerGroup, nearestEnemy);
      }
    }

    for (const enemyGroup of enemyGroups) {
      if (enemyGroup.aliveSoldiers.length === 0) continue;
      const nearestPlayer = this._findNearestGroup(enemyGroup, playerGroups);
      if (!nearestPlayer) continue;
      if (this._distanceBetween(enemyGroup, nearestPlayer) <= this._getEngageRange(enemyGroup)) {
        this._attack(enemyGroup, nearestPlayer);
      }
    }

    this._checkVictory(playerGroups, enemyGroups);
}

export function _attack(attackerGroup, defenderGroup) {
    const alive = defenderGroup.aliveSoldiers;
    if (alive.length === 0) return;

    const casualties = Math.min(
      Math.floor(Math.random() * 3) + 1,
      alive.length,
    );

    const role     = this._getDominantRole(attackerGroup);
    const isRanged = role === 'ranged' || role === 'mounted_ranged';

    const attackerAlive = attackerGroup.aliveSoldiers;
    for (let i = 0; i < Math.min(casualties, attackerAlive.length); i++) {
      const attackerSoldier = attackerAlive[i];
      attackerSoldier.state = 'attacking';
      const attackerIdx = attackerGroup.soldiers.indexOf(attackerSoldier);
      const attackerVs  = attackerGroup._visualSoldiers[attackerIdx];
      if (attackerVs) AnimationResolver.resolveAndPlay(attackerVs, attackerSoldier, 'attack');
    }

    const targets = alive.slice(0, casualties);
    targets.forEach((soldier, idx) => {
      const attackerSoldier = attackerAlive[idx % Math.max(attackerAlive.length, 1)];
      const attackerIdx     = attackerGroup.soldiers.indexOf(attackerSoldier);
      const defIdx          = defenderGroup.soldiers.indexOf(soldier);

      const attackerVS = attackerGroup._visualSoldiers[attackerIdx];
      const defenderVS = defenderGroup._visualSoldiers[defIdx];

      const fromX    = attackerVS?.sprite?.x ?? attackerGroup.position.x;
      const fromY    = attackerVS?.sprite?.y ?? attackerGroup.position.y;
      const toX      = defenderVS?.sprite?.x ?? defenderGroup.position.x;
      const toY      = defenderVS?.sprite?.y ?? defenderGroup.position.y;
      const weaponId = attackerSoldier?.activeWeapon ?? 'sword';

      if (isRanged) {
        this.projectileManager.fireProjectile(fromX, fromY, toX, toY, weaponId, () => {
          soldier.alive = false;
          soldier.state = 'dead';
          if (defenderVS) AnimationResolver.resolveAndPlay(defenderVS, soldier, 'death');
          this.scene.time.delayedCall(250, () => this._syncVisuals(defenderGroup));
        });
      } else {
        soldier.alive = false;
        soldier.state = 'dead';
        if (defenderVS) AnimationResolver.resolveAndPlay(defenderVS, soldier, 'death');
        this.scene.time.delayedCall(250, () => this._syncVisuals(defenderGroup));
      }
    });
}

export function _syncVisuals(group) {
    for (let i = 0; i < group.soldiers.length; i++) {
      const soldier = group.soldiers[i];
      const vs      = group._visualSoldiers[i];
      if (!soldier.alive && vs !== null && vs !== undefined) {
        if (vs.sprite?.visible) this.pool.release(vs);
        group._visualSoldiers[i] = null;
      }
    }
}

export function _playIdleAnimations(playerGroups = this.playerGroups, enemyGroups = this.enemyGroups) {
    for (const group of [...playerGroups, ...enemyGroups]) {
      for (let i = 0; i < group.soldiers.length; i++) {
        const soldier = group.soldiers[i];
        if (!soldier.alive)           continue;
        if (soldier.state !== 'idle') continue;
        const vs = group._visualSoldiers[i];
        if (!vs) continue;
        AnimationResolver.resolveAndPlay(vs, soldier, 'idle');
      }
    }
}
