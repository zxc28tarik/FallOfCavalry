import * as CONST from '../constants.js';
import { getStance } from '../systems/factions.js';

export function updatePlayerParty(dt) {
    const party = this.game?.playerParty;
    if (!party || !Number.isFinite(dt) || dt <= 0) return;
    if (!Number.isFinite(party.vx)) party.vx = 0;
    if (!Number.isFinite(party.vy)) party.vy = 0;
    if (typeof party.moveState !== 'string' || !party.moveState) party.moveState = 'idle';

    if (party.arrivalFeedbackTimer > 0) {
      party.arrivalFeedbackTimer = Math.max(0, party.arrivalFeedbackTimer - dt);
    }

    if (this.game?.followParty) {
      this.world.centerCameraOnParty();
    }

    if (this.game?.mode === 'paused' || this.world.state?.mode !== 'map') {
      party.vx = 0;
      party.vy = 0;
      if (party.moveState !== 'arrived') party.moveState = 'idle';
      return;
    }

    if (!party.hasDestination) {
      party.vx = 0;
      party.vy = 0;
      if (party.moveState !== 'arrived') party.moveState = 'idle';
      return;
    }

    const dx = party.destX - party.x;
    const dy = party.destY - party.y;
    const dist = Math.hypot(dx, dy);
    const epsilon = 2;

    if (dist <= epsilon) {
      this.world.completePlayerArrival();
      return;
    }

    if (this.world.state?.camp?.active) {
      this.world.cancelPlayerDestination();
      return;
    }

    const currentContext = this.world.getMovementContextAt(party.x, party.y);
    const logistics = this.game?.getLogisticsSpeedMult?.() || { starvingMult: 1, overcapMult: 1, weight: 0, cap: 100 };
    this.world.currentTerrainStatus = `${currentContext.terrainLabel} | Yük: ${Math.round(logistics.weight)}/${Math.round(logistics.cap)}`;
    if (currentContext.blocked) {
      this.world.cancelPlayerDestination();
      party.moveState = 'blocked';
      return;
    }

    const playerSpeedMult = Number.isFinite(CONST.GAME.PLAYER_WORLD_SPEED_MULT)
      ? Math.max(0.01, CONST.GAME.PLAYER_WORLD_SPEED_MULT)
      : 1;
    const step = party.speed * playerSpeedMult * currentContext.speedMult * logistics.starvingMult * logistics.overcapMult * dt;
    if (step >= dist) {
      this.world.completePlayerArrival();
      return;
    }

    const nx = party.x + (dx / dist) * step;
    const ny = party.y + (dy / dist) * step;
    const nextContext = this.world.getMovementContextAt(nx, ny);
    if (nextContext.blocked) {
      this.world.cancelPlayerDestination();
      party.moveState = 'blocked';
      return;
    }

    const prevX = Number(party.x) || 0;
    const prevY = Number(party.y) || 0;
    party.x = nx;
    party.y = ny;

    const clamped = this.world.clampToWorld(party.x, party.y);
    party.x = clamped.x;
    party.y = clamped.y;
    const movedX = party.x - prevX;
    const movedY = party.y - prevY;
    party.vx = movedX / dt;
    party.vy = movedY / dt;
    party.moveState = (Math.hypot(party.vx, party.vy) > 0.001) ? 'moving' : 'idle';

    if (this.game?.followParty) {
      this.world.centerCameraOnParty();
    }
}

export function updateEnemyParties(dt) {
    const enemies = this.world.enemyParties;
    if (!Array.isArray(enemies) || enemies.length === 0) return;
    if (!Number.isFinite(dt) || dt <= 0 || this.world.state?.mode !== 'map') return;

    const bounds = this.world.getWorldBounds();
    const driftRate = 0.15;
    const playerX = Number(this.game?.playerParty?.x ?? 0);
    const playerY = Number(this.game?.playerParty?.y ?? 0);

    enemies.forEach((enemy, index) => {
      if (!enemy || !Number.isFinite(enemy.x) || !Number.isFinite(enemy.y)) return;
      if (typeof enemy.moveState !== 'string' || !enemy.moveState) enemy.moveState = 'patrol';

      const wobble = (this.world.state.timeSec * 0.65) + (index * 1.37);
      enemy.vx = (enemy.vx ?? 0) + Math.sin(wobble) * driftRate * dt;
      enemy.vy = (enemy.vy ?? 0) + Math.cos(wobble * 1.11) * driftRate * dt;

      const enemyFactionId = enemy.factionId || CONST.FACTION.ID.BANDIT;
      const stance = getStance(this.world.state?.factions, enemyFactionId, 'player', CONST.DIPLOMACY_RELATIONS);
      const dxToPlayer = playerX - enemy.x;
      const dyToPlayer = playerY - enemy.y;
      const playerDist = Math.hypot(dxToPlayer, dyToPlayer) || 1;
      const playerDirX = dxToPlayer / playerDist;
      const playerDirY = dyToPlayer / playerDist;
      const aggroRadius = stance === 'WAR' ? 260 : (stance === 'NEUTRAL' ? 140 : 0);
      let nextMoveState = 'patrol';
      if (aggroRadius > 0 && playerDist <= aggroRadius) {
        const aggroStrength = stance === 'WAR' ? 0.85 : 0.25;
        enemy.vx += playerDirX * aggroStrength * dt;
        enemy.vy += playerDirY * aggroStrength * dt;
        nextMoveState = stance === 'WAR' ? 'chase' : 'approach';
      }
      if (stance === 'ALLY' && playerDist < 140) {
        enemy.vx -= playerDirX * 0.5 * dt;
        enemy.vy -= playerDirY * 0.5 * dt;
        nextMoveState = 'retreat';
      }

      const speedLen = Math.hypot(enemy.vx, enemy.vy) || 1;
      enemy.vx /= speedLen;
      enemy.vy /= speedLen;

      const speed = Number.isFinite(enemy.speed) ? enemy.speed : 35;
      const radius = Number.isFinite(enemy.radius) ? enemy.radius : 12;
      const context = this.world.getMovementContextAt(enemy.x, enemy.y);
      const moveSpeed = speed * context.speedMult;
      const nx = enemy.x + enemy.vx * moveSpeed * dt;
      const ny = enemy.y + enemy.vy * moveSpeed * dt;
      const nextContext = this.world.getMovementContextAt(nx, ny);
      if (nextContext.blocked) {
        enemy.vx *= -1;
        enemy.vy *= -1;
        enemy.moveState = 'blocked';
      } else {
        enemy.x = nx;
        enemy.y = ny;
        enemy.moveState = nextMoveState;
      }

      if (enemy.x < bounds.minX + radius || enemy.x > bounds.maxX - radius) {
        enemy.vx *= -1;
        enemy.x = Math.max(bounds.minX + radius, Math.min(bounds.maxX - radius, enemy.x));
      }
      if (enemy.y < bounds.minY + radius || enemy.y > bounds.maxY - radius) {
        enemy.vy *= -1;
        enemy.y = Math.max(bounds.minY + radius, Math.min(bounds.maxY - radius, enemy.y));
      }
      enemy.worldSpeed = moveSpeed;
    });
}
