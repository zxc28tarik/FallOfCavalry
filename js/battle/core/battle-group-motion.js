import * as FormationController from '../unit/FormationController.js';
import * as AnimationResolver from '../visual/AnimationResolver.js';
import { lerp } from '../../shared/math-random.js';
export function _moveEnemyGroups(delta, enemyGroups = this.enemyGroups, playerGroups = this.playerGroups) {
    const lerpFactor = 1 - Math.pow(0.01, delta / 1000);

    // ── Düşman hareketi ────────────────────────────────────────────────────
    for (const group of enemyGroups) {
      if (group.aliveSoldiers.length === 0) continue;

      const dx      = group.targetPosition.x - group.position.x;
      const dy      = group.targetPosition.y - group.position.y;
      const dist    = Math.sqrt(dx * dx + dy * dy);
      const isMoving = dist > 2;

      if (isMoving) {
        group.position.x = lerp(group.position.x, group.targetPosition.x, lerpFactor);
        group.position.y = lerp(group.position.y, group.targetPosition.y, lerpFactor);
      } else if (dist > 0) {
        group.position.x = group.targetPosition.x;
        group.position.y = group.targetPosition.y;
      }

      FormationController.updateGroupPositions(group, group._visualSoldiers);

      for (let i = 0; i < group.soldiers.length; i++) {
        const soldier = group.soldiers[i];
        if (!soldier.alive) continue;
        const vs = group._visualSoldiers[i];
        if (isMoving) {
          soldier.state = 'moving';
          if (vs) AnimationResolver.resolveAndPlay(vs, soldier, 'walk');
        } else if (soldier.state === 'moving') {
          soldier.state = 'idle';
        }
      }
    }

    // ── Oyuncu grupları: retreatFromMelee emri ─────────────────────────────
    for (const pGroup of playerGroups) {
      if (!pGroup.currentOrder?.retreatFromMelee) continue;
      if (pGroup.aliveSoldiers.length === 0) continue;

      const nearestEnemy = this._findNearestGroup(pGroup, enemyGroups);
      if (!nearestEnemy) continue;

      // Yalnızca engageRange içindeyse geri çekilir
      const distToEnemy = this._distanceBetween(pGroup, nearestEnemy);
      if (distToEnemy > this._getEngageRange(pGroup)) continue;

      // Retreat hedefi: düşmandan 100px uzaklaşma vektörü
      const dx = pGroup.position.x - nearestEnemy.position.x;
      const dy = pGroup.position.y - nearestEnemy.position.y;
      const d  = Math.sqrt(dx * dx + dy * dy);
      if (d > 0) {
        pGroup.targetPosition = {
          x: pGroup.position.x + (dx / d) * 100,
          y: pGroup.position.y + (dy / d) * 100,
        };
      }

      // Pozisyonu retreat hedefine lerp et
      const dxT    = pGroup.targetPosition.x - pGroup.position.x;
      const dyT    = pGroup.targetPosition.y - pGroup.position.y;
      const distT  = Math.sqrt(dxT * dxT + dyT * dyT);
      const moving = distT > 2;

      if (moving) {
        pGroup.position.x = lerp(pGroup.position.x, pGroup.targetPosition.x, lerpFactor);
        pGroup.position.y = lerp(pGroup.position.y, pGroup.targetPosition.y, lerpFactor);
      }

      FormationController.updateGroupPositions(pGroup, pGroup._visualSoldiers);

      for (let i = 0; i < pGroup.soldiers.length; i++) {
        const soldier = pGroup.soldiers[i];
        if (!soldier.alive) continue;
        const vs = pGroup._visualSoldiers[i];
        if (moving) {
          soldier.state = 'moving';
          if (vs) AnimationResolver.resolveAndPlay(vs, soldier, 'walk');
        } else if (soldier.state === 'moving') {
          soldier.state = 'idle';
        }
      }
    }
}

export function _assignEnemyTargets(enemyGroups = this.enemyGroups, playerGroups = this.playerGroups) {
    const livingPlayers = playerGroups.filter(g => g.aliveSoldiers.length > 0);

    for (const enemyGroup of enemyGroups) {
      if (enemyGroup.aliveSoldiers.length === 0) continue;
      const target = this._findNearestGroup(enemyGroup, livingPlayers);
      if (target) {
        enemyGroup.targetPosition = { x: target.position.x, y: target.position.y };
      }
    }
}

export function _findNearestGroup(from, candidates) {
    let nearest = null;
    let minDist = Infinity;
    for (const candidate of candidates) {
      if (candidate.aliveSoldiers.length === 0) continue;
      const dist = this._distanceBetween(from, candidate);
      if (dist < minDist) { minDist = dist; nearest = candidate; }
    }
    return nearest;
}
