import * as CONST from '../constants.js';
import { getBattleMoraleConfig } from '../systems/battle-morale.js';
import { applyCommandEffects } from '../systems/combat-rules.js';
import { computeChargeState } from '../systems/battle-counters.js';
import { spawnFx, tickBattleFx } from '../rendering/battle-fx.js';
import { setCameraTarget, updateCamera } from '../rendering/camera.js';
import { tickWeatherLayer } from '../rendering/weather-layer.js';
import { computeUnitCohesion, getFormationMultipliers } from '../systems/formation.js';
import { updateEnemyAI, clampToBattleBounds, computeSkirmishKiteStep } from '../systems/battle-ai.js';
import { canUnitFireRanged, applySuppressionOnHit, tickSuppression, shouldUseMeleeFallback, consumeAmmo } from '../systems/battle-ranged.js';

export function updateBattleSimulation(dt) {
    if (this.state?.mode !== 'battle') return;
    if (this.game?.mode === 'paused') {
      this.game?.updateTransientUIState?.();
      return;
    }
    const battle = this.state?.battle;
    if (!battle || !Number.isFinite(dt) || dt <= 0) {
      this.game?.updateTransientUIState?.();
      return;
    }

    if (battle.phase === 'result') {
      this.game?.updateTransientUIState?.();
      return;
    }

    if (battle.phase === 'deploy' && this.battleDeployMode?.active) {
      this.game?.updateTransientUIState?.();
      return;
    }

    const deltaMs = (typeof dt === 'number' && dt < 5) ? (dt * 1000) : dt;
    battle.playerUnits = (battle.playerUnits || []).filter((u) => !u?._remove);
    battle.enemyUnits = (battle.enemyUnits || []).filter((u) => !u?._remove);
    const playerUnits = battle.playerUnits || [];
    const enemyUnits = battle.enemyUnits || [];
    const tuning = this.game?.getEffectiveTuning?.() || {};
    const formationTuning = tuning.BATTLE_FORMATION || CONST.BATTLE_FORMATION;
    const aiTuning = tuning.BATTLE_AI || CONST.BATTLE_AI;
    const battleBounds = {
      xMin: 0,
      xMax: Number(this.game?.canvas?.width || CONST.BATTLE.BATTLEFIELD_WIDTH),
      yMin: 0,
      yMax: Number(this.game?.canvas?.height || CONST.BATTLE.BATTLEFIELD_HEIGHT),
    };

    if (battle.phase === 'deploy' && this.battleDeployMode?.active) {
      const preview = this.battleDeployMode.computePreviewPositions(playerUnits.length);
      const ctx = this.game?.ctx;
      if (ctx) {
        ctx.fillStyle = 'rgba(212,175,55,0.12)';
        ctx.fillRect(40, 60, Math.max(120, (this.game.canvas.width / 2) - 80), Math.max(120, this.game.canvas.height - 120));
        ctx.save();
        ctx.fillStyle = 'rgba(90,180,255,0.45)';
        preview.forEach((p) => { ctx.beginPath(); ctx.arc(p.x, p.y, 8, 0, Math.PI * 2); ctx.fill(); });
        const ax = this.battleDeployMode.anchorX;
        const ay = this.battleDeployMode.anchorY;
        const len = 42;
        const rad = (this.battleDeployMode.angleDeg * Math.PI) / 180;
        ctx.strokeStyle = 'rgba(255,255,255,0.9)';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(ax, ay);
        ctx.lineTo(ax + Math.cos(rad) * len, ay + Math.sin(rad) * len);
        ctx.stroke();
        ctx.restore();
      }
    }
    const allUnits = [...playerUnits, ...enemyUnits];
    const dtSec = deltaMs / 1000;
    if (CONST.DIMETRIC?.ENABLE_WEATHER_EFFECTS === true) {
      tickWeatherLayer(dtSec, this.game?.canvas?.width ?? CONST.GAME.VIEW_WIDTH, this.game?.canvas?.height ?? CONST.GAME.VIEW_HEIGHT);
    }
    for (const unit of allUnits) {
      const allies = unit?.side === 'enemy' ? enemyUnits : playerUnits;
      const cohesion = computeUnitCohesion(unit, allies, formationTuning.COHESION_RADIUS, formationTuning.COHESION_ALLY_CAP);
      unit.formationCohesion = cohesion;
      Object.assign(unit, getFormationMultipliers(unit, cohesion, formationTuning));
    }
    const moraleCfg = getBattleMoraleConfig(this.game);
    const rangedCfg = tuning.BATTLE_RANGED || CONST.BATTLE_RANGED;
    const battleFxCfg = this.getBattleFxConfig();
    const cameraCfg = this.getBattleCameraConfig();
    battle.timeSec = Number(battle.timeSec || 0) + dt;
    if (battleFxCfg.ENABLED) tickBattleFx(dtSec, battleFxCfg);

    const alivePlayer = playerUnits.filter((u) => !u.dead && u.hp > 0);
    const aliveEnemy = enemyUnits.filter((u) => !u.dead && u.hp > 0);
    if (aliveEnemy.length === 0) { this.resolveBattle('victory'); return; }
    if (alivePlayer.length === 0) { this.resolveBattle('defeat'); return; }

    if (cameraCfg.ENABLED && battle.camera) {
      const focusUnits = [...alivePlayer, ...aliveEnemy];
      if (focusUnits.length > 0) {
        const center = focusUnits.reduce((acc, unit) => ({ x: acc.x + Number(unit.x || 0), y: acc.y + Number(unit.y || 0) }), { x: 0, y: 0 });
        setCameraTarget(battle.camera, center.x / focusUnits.length, center.y / focusUnits.length);
      }
      updateCamera(battle.camera, dtSec, cameraCfg);
    }

    this.tickBattleMorale(allUnits, battle, dt, moraleCfg);
    updateEnemyAI({ battle, dtMs: deltaMs, cfg: aiTuning, bounds: battleBounds });

    for (const unit of allUnits) {
      this.ensureBattleUnitFx(unit);
      if (unit.dead || unit.hp <= 0) {
        if (!unit.fx.deathStartedAt) unit.fx.deathStartedAt = performance.now();
        continue;
      }
      const enemies = unit.side === 'player' ? aliveEnemy : alivePlayer;
      unit.chargeCooldownRemaining = Math.max(0, Number(unit.chargeCooldownRemaining || 0) - dtSec);
      if (unit.role === 'cavalry') computeChargeState({ unit, dtSec, cfg: tuning });
      unit.attackTimer = Math.max(0, (unit.attackTimer || 0) - dt);
      unit.rangedTimer = Math.max(0, (unit.rangedTimer || 0) - dt);

      let target = enemies.find((e) => e.unitId === unit.targetId && !e.dead && e.hp > 0);
      if ((unit.command === CONST.BATTLE_COMMANDS.FOCUS || unit.command === CONST.BATTLE_COMMANDS.SKIRMISH) && unit.focusTargetId) {
        const focused = enemies.find((e) => e.unitId === unit.focusTargetId && !e.dead && e.hp > 0);
        if (focused) target = focused;
      }
      if (!target) {
        target = this.findNearestEnemy(unit, enemies);
        unit.targetId = target?.unitId || null;
      }
      if (!target) continue;

      const dx = target.x - unit.x;
      const dy = target.y - unit.y;
      const dist = Math.hypot(dx, dy) || 0.001;
      const terrainMods = this.currentBattleTerrain?.mods || CONST.TERRAIN_MODS.PLAINS;
      const cmdSpeed = Number(unit.commandSpeedMult ?? 1);
      const formationSpeed = Number(unit.formationSpeedMult ?? 1);
      tickSuppression({ unit, dtMs: deltaMs, battleTimeSec: battle.timeSec, cfg: rangedCfg });
      const suppressionSpeed = Number(unit.suppressionSpeedMult ?? 1);
      const stepSpeed = (unit.speed * terrainMods.speed * cmdSpeed * formationSpeed * suppressionSpeed);
      const prevX = unit.x;
      const prevY = unit.y;
      unit.lastPosX = prevX;
      unit.lastPosY = prevY;

      if (unit.command === CONST.BATTLE_COMMANDS.RETREAT) {
        const retreatStep = Math.min(dist, stepSpeed * dt);
        unit.x -= (dx / dist) * retreatStep;
        unit.y -= (dy / dist) * retreatStep;
      } else if (unit.aiApproachPoint) {
        const adx = unit.aiApproachPoint.x - unit.x;
        const ady = unit.aiApproachPoint.y - unit.y;
        const adist = Math.hypot(adx, ady) || 0.001;
        if (adist <= Math.max(10, unit.meleeRange || 16)) {
          unit.aiApproachPoint = null;
        } else {
          const step = Math.min(adist, stepSpeed * dt);
          unit.x += (adx / adist) * step;
          unit.y += (ady / adist) * step;
        }
      } else if (unit.isRanged) {
        const inSkirmish = unit.command === CONST.BATTLE_COMMANDS.SKIRMISH || unit.skirmish;
        const desiredRange = unit.rangedRange * Number(aiTuning.SKIRMISH_DESIRED_RANGE_MULT ?? 0.9);
        const minRange = unit.rangedRange * Number(aiTuning.SKIRMISH_MIN_RANGE_MULT ?? 0.6);
        if (inSkirmish && dist < minRange) {
          const kite = computeSkirmishKiteStep(unit, target, stepSpeed, dt, battleBounds, aiTuning);
          unit.x = kite.x;
          unit.y = kite.y;
          if (kite.hitBounds && !kite.movedAway) {
            unit.skirmishBoundsFailSec = Number(unit.skirmishBoundsFailSec || 0) + dt;
            if (unit.skirmishBoundsFailSec >= Number(aiTuning.SKIRMISH_BOUNDS_FAIL_HOLD_SEC ?? 0.5)) {
              applyCommandEffects(unit, CONST.BATTLE_COMMANDS.HOLD);
              unit.skirmishHoldUntil = Number(battle.timeSec || 0) + Number(aiTuning.SKIRMISH_BOUNDS_FAIL_HOLD_SEC ?? 0.5);
              unit.skirmishBoundsFailSec = 0;
            }
          } else {
            unit.skirmishBoundsFailSec = 0;
          }
        } else if (Number(unit.skirmishHoldUntil || 0) > Number(battle.timeSec || 0)) {
          // temporary hold near edge
        } else if (dist <= unit.rangedRange) {
        const canFire = canUnitFireRanged(unit, battle, rangedCfg, dist);
        const fallbackToMelee = shouldUseMeleeFallback({ unit, distToTarget: dist, cfg: rangedCfg, battle });

        if (canFire && dist <= unit.rangedRange) {
          if (unit.rangedTimer <= 0 && (battle.projectiles?.length ?? 0) < 200) {
            const ammoOk = consumeAmmo({
              battle,
              side: unit.side,
              amount: Math.max(1, Math.floor(Number(rangedCfg.AMMO_PER_SHOT ?? 1))),
            });
            if (ammoOk) {
              this.spawnProjectile(unit, target, battle.projectiles);
              const shakenTimerMult = unit.moraleState === 'shaken'
                ? Number(moraleCfg.SHAKEN_ATTACK_COOLDOWN_MULT ?? CONST.BATTLE_MORALE.SHAKEN_ATTACK_COOLDOWN_MULT)
                : 1;
              unit.rangedTimer = unit.rangedCooldown * shakenTimerMult;
            }
          }
        } else if (fallbackToMelee && dist <= unit.meleeRange) {
          if (unit.attackTimer <= 0) {
            const atkMult = unit.moraleState === 'shaken'
              ? Number(moraleCfg.SHAKEN_ATTACK_MULT ?? CONST.BATTLE_MORALE.SHAKEN_ATTACK_MULT)
              : 1;
            this.applyUnitDamage(unit, target, unit.atk * atkMult);
            const shakenTimerMult = unit.moraleState === 'shaken'
              ? Number(moraleCfg.SHAKEN_ATTACK_COOLDOWN_MULT ?? CONST.BATTLE_MORALE.SHAKEN_ATTACK_COOLDOWN_MULT)
              : 1;
            unit.attackTimer = 0.9 * shakenTimerMult;
          }
        } else {
          const engageRange = inSkirmish ? desiredRange : 0;
          if (dist > engageRange) {
            const step = Math.min(dist, stepSpeed * dt);
            unit.x += (dx / dist) * step;
            unit.y += (dy / dist) * step;
          }
        }
        }
      } else if (dist <= unit.meleeRange) {
        if (unit.attackTimer <= 0) {
          const atkMult = unit.moraleState === 'shaken'
            ? Number(moraleCfg.SHAKEN_ATTACK_MULT ?? CONST.BATTLE_MORALE.SHAKEN_ATTACK_MULT)
            : 1;
          this.applyUnitDamage(unit, target, unit.atk * atkMult, { isMelee: true });
          const shakenTimerMult = unit.moraleState === 'shaken'
            ? Number(moraleCfg.SHAKEN_ATTACK_COOLDOWN_MULT ?? CONST.BATTLE_MORALE.SHAKEN_ATTACK_COOLDOWN_MULT)
            : 1;
          unit.attackTimer = 0.9 * shakenTimerMult;
        }
      } else {
        const step = Math.min(dist, stepSpeed * dt);
        unit.x += (dx / dist) * step;
        unit.y += (dy / dist) * step;
      }

      const clampedPos = clampToBattleBounds(unit, battleBounds, Number(aiTuning.AI_BOUNDS_PAD_PX ?? 0));
      unit.x = clampedPos.x;
      unit.y = clampedPos.y;
      unit.vx = (unit.x - prevX) / dt;
      unit.vy = (unit.y - prevY) / dt;
      const safeDt = dt > 0 ? dt : (1 / 60);
      unit.vx = (unit.x - prevX) / safeDt;
      unit.vy = (unit.y - prevY) / safeDt;
      const moveDx = unit.x - prevX;
      const moveDy = unit.y - prevY;
      const moveDist = Math.hypot(moveDx, moveDy);
      if (moveDist > 0.01) unit.facing = Math.atan2(moveDy, moveDx);
      else if (Math.hypot(dx, dy) > 0.001) unit.facing = Math.atan2(dy, dx);
      if (!Number.isFinite(unit.facing)) unit.facing = unit.side === 'player' ? 0 : Math.PI;
      const shouldTrail = battleFxCfg.ENABLED && (unit.role === 'cavalry' || moveDist > Math.max(12, (unit.speed || 0) * dt * 0.8));
      if (shouldTrail) {
        const perSec = Math.max(1, Number(battleFxCfg.TRAIL_PARTICLES_PER_SEC || 1));
        const stepSec = 1 / perSec;
        unit.trailAccumSec = Number(unit.trailAccumSec || 0) + dtSec;
        while (unit.trailAccumSec >= stepSec) {
          spawnFx({ type: 'trail', x: unit.x, y: unit.y, dirX: unit.vx, dirY: unit.vy, cfg: battleFxCfg });
          unit.trailAccumSec -= stepSec;
        }
      } else {
        unit.trailAccumSec = 0;
      }
      unit.animKey = this.getUnitAnimationKey(unit) || 'infantry_idle';
      if (this.game?.assetsReady && this.game?.spriteLoader) {
        const player = this.getBattleAnimPlayer(unit);
        player?.set?.(unit.animKey);
        player?.update?.(deltaMs);
      }
    }

    const nextProjectiles = [];
    for (const projectile of (battle.projectiles || [])) {
      projectile.x += projectile.vx * dt;
      projectile.y += projectile.vy * dt;
      projectile.ttl -= dt;
      if (projectile.ttl <= 0) { this.projectilePool?.release(projectile); continue; }
      const targets = projectile.side === 'player' ? enemyUnits : playerUnits;
      let hit = false;
      for (const unit of targets) {
        if (unit.dead || unit.hp <= 0) continue;
        const hitDist = Math.hypot(unit.x - projectile.x, unit.y - projectile.y);
        if (hitDist <= (unit.radius || 9)) {
          this.applyUnitDamage(projectile, unit, projectile.damage, { isMelee: false });
          this.applyUnitDamage(projectile, unit, projectile.damage);
          applySuppressionOnHit({ target: unit, battleTimeSec: Number(battle.timeSec || 0), cfg: rangedCfg });
          hit = true;
          this.projectilePool?.release(projectile);
          break;
        }
      }
      if (!hit) nextProjectiles.push(projectile);
    }
    battle.projectiles = nextProjectiles;
    this.updateFloatingTexts(dt);

    this.game?.updateTransientUIState?.();
}
