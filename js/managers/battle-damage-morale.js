import * as CONST from '../constants.js';
import { getBattleMoraleConfig, clampMorale, applyMoraleDamage, applyAllyDeathShock } from '../systems/battle-morale.js';
import { computeDamage } from '../systems/combat-rules.js';
import { classifyAttackSide, resolveFlankBonuses, getAttackDirectionAgainstDefender, ATTACK_SIDE } from '../systems/flank.js';
import { getCounterEffect, isBracedSpearman } from '../systems/battle-counters.js';
import { spawnFx } from '../rendering/battle-fx.js';
import { addCameraShake } from '../rendering/camera.js';

export function updateUnitMoraleState(unit, moraleCfg) {
    if (!unit || unit.dead || unit.hp <= 0) return;
    const fleeThreshold = Number(moraleCfg.FLEE_THRESHOLD ?? CONST.BATTLE_MORALE.FLEE_THRESHOLD);
    const routThreshold = Number(moraleCfg.ROUT_THRESHOLD ?? CONST.BATTLE_MORALE.ROUT_THRESHOLD);
    if (unit.morale <= routThreshold) {
      unit.moraleState = 'routing';
      unit.command = CONST.BATTLE_COMMANDS.RETREAT;
      unit.retreating = true;
      unit.commandSpeedMult = Number(moraleCfg.ROUT_SPEED_MULT ?? CONST.BATTLE_MORALE.ROUT_SPEED_MULT);
      unit.commandDefMult = Number(moraleCfg.ROUT_DEF_MULT ?? CONST.BATTLE_MORALE.ROUT_DEF_MULT);
    } else if (unit.morale <= fleeThreshold) {
      unit.moraleState = 'shaken';
      unit.retreating = false;
      unit.commandSpeedMult = 1;
      unit.commandDefMult = 1;
    } else {
      if (unit.moraleState === 'routing' || unit.moraleState === 'shaken') {
        unit.command = null;
      }
      unit.moraleState = 'steady';
      unit.retreating = false;
      unit.commandSpeedMult = 1;
      unit.commandDefMult = 1;
    }
}

export function tickBattleMorale(units, battle, dt, moraleCfg) {
    const outnumberedRadius = Math.max(1, Number(moraleCfg.OUTNUMBERED_RADIUS ?? CONST.BATTLE_MORALE.OUTNUMBERED_RADIUS));
    const regenRadius = Math.max(1, Number(moraleCfg.REGEN_ALLY_RADIUS ?? CONST.BATTLE_MORALE.REGEN_ALLY_RADIUS));
    const outnumberedDrain = Math.max(0, Number(moraleCfg.OUTNUMBERED_DRAIN_PER_SEC ?? CONST.BATTLE_MORALE.OUTNUMBERED_DRAIN_PER_SEC));
    const regenPerSec = Math.max(0, Number(moraleCfg.REGEN_PER_SEC ?? CONST.BATTLE_MORALE.REGEN_PER_SEC));
    const damageGraceSec = Math.max(0, Number(moraleCfg.REGEN_DAMAGE_GRACE_SEC ?? CONST.BATTLE_MORALE.REGEN_DAMAGE_GRACE_SEC));

    const outnumberedRadiusSq = outnumberedRadius * outnumberedRadius;
    const regenRadiusSq = regenRadius * regenRadius;

    for (const unit of units) {
      if (!unit || unit.dead || unit.hp <= 0) continue;
      clampMorale(unit, moraleCfg);

      let allyCount = 0;
      let enemyCount = 0;
      let regenAllyNearby = false;
      for (const other of units) {
        if (!other || other.dead || other.hp <= 0 || other.unitId === unit.unitId) continue;
        const dx = (other.x || 0) - (unit.x || 0);
        const dy = (other.y || 0) - (unit.y || 0);
        const distSq = (dx * dx) + (dy * dy);
        if (other.side === unit.side) {
          if (!regenAllyNearby && distSq <= regenRadiusSq) regenAllyNearby = true;
          if (distSq <= outnumberedRadiusSq) allyCount += 1;
        } else if (distSq <= outnumberedRadiusSq) {
          enemyCount += 1;
        }
      }

      if (enemyCount > allyCount) unit.morale = Math.max(0, unit.morale - (outnumberedDrain * dt));
      const sinceDamage = Number(battle.timeSec || 0) - Number(unit.lastDamageAt ?? 0);
      if (regenAllyNearby && sinceDamage >= damageGraceSec) {
        unit.morale = Math.min(unit.moraleMax, unit.morale + (regenPerSec * dt));
      }

      this.updateUnitMoraleState(unit, moraleCfg);
    }
}

export function applyUnitDamage(attacker, target, baseDamage, context = {}) {
    if (!target || target.dead || target.hp <= 0) return 0;
    const tuning = this.game?.getEffectiveTuning?.() || {};
    const flankTuning = tuning?.BATTLE_FLANK || CONST.BATTLE_FLANK;
    const moraleCfg = getBattleMoraleConfig(this.game);
    const battle = this.state?.battle;
    const isMelee = context.isMelee !== false && !attacker?.isRanged;

    const attackDirVec = getAttackDirectionAgainstDefender(attacker, target);
    const attackSide = classifyAttackSide(Number(target.facing || 0), attackDirVec);
    const flank = resolveFlankBonuses(attackSide, flankTuning);

    const variance = 0.9 + (Math.random() * 0.2);
    const type = attacker?.damageType || (attacker?.isRanged ? CONST.DAMAGE_TYPE.PIERCE : CONST.DAMAGE_TYPE.CUT);
    const terrainMods = this.currentBattleTerrain?.mods || CONST.TERRAIN_MODS.PLAINS;
    const defMult = Number(target?.commandDefMult ? (1 / target.commandDefMult) : 1) / Math.max(0.01, Number(target?.formationDefMult ?? 1));
    const cmdCtx = { defMult, retreating: Boolean(target?.retreating) };
    const atkMult = Math.max(0.01, Number(attacker?.formationAtkMult ?? 1));
    const adjustedBase = (baseDamage ?? 1) * atkMult;
    const base = Math.max(1, (adjustedBase - (target.def ?? 0)));
    let damage = computeDamage({ attacker, defender: target, base: base * variance, damageType: type, terrainMods, commandCtx: cmdCtx });

    let moraleBonus = Math.max(0, Number(flank.moraleBonus || 0));
    let isChargeHit = false;

    if (isMelee) {
      const counter = getCounterEffect({ attackerRole: attacker?.role, defenderRole: target?.role, cfg: tuning });
      damage *= Math.max(0.01, Number(counter.dmgMult || 1));
      moraleBonus += Math.max(0, Number(counter.moraleBonus || 0));

      if (attacker?.role === 'cavalry' && attacker.chargeReady) {
        const chargeCfg = tuning?.BATTLE_CHARGE || CONST.BATTLE_CHARGE;
        isChargeHit = true;
        damage *= Math.max(0.01, Number(chargeCfg.CHARGE_DMG_MULT ?? 1));
        moraleBonus += Math.max(0, Number(chargeCfg.CHARGE_MORALE_BONUS ?? 0));

        attacker.chargeMeter = 0;
        attacker.chargeReady = false;
        attacker.chargeCooldownRemaining = Math.max(0, Number(chargeCfg.CHARGE_COOLDOWN_SEC ?? 0));

        if (isBracedSpearman(target, tuning)) {
          const reducedMult = Math.max(0.01, Number(chargeCfg.BRACE_CHARGE_REDUCTION_MULT ?? 1));
          damage *= reducedMult;
          moraleBonus += 2;
          const thornDamage = Math.max(1, Math.round(damage * Math.max(0, Number(chargeCfg.BRACE_THORNS_DMG_FRACTION ?? 0))));
          attacker.hp = Math.max(0, Number(attacker.hp || 0) - thornDamage);
          this.spawnFloatingText(attacker.x || 0, attacker.y || 0, `-${thornDamage} BRACED`, attacker.side === 'player' ? '#ffd0d0' : '#fff2a8');
          if (attacker.hp <= 0) {
            attacker.dead = true;
            this.ensureBattleUnitFx(attacker);
            if (!attacker.fx.deathStartedAt) attacker.fx.deathStartedAt = performance.now();
          }
        }
      }
    }

    if (attacker?.isRanged) damage *= Math.max(0.01, Number(target?.formationRangedTakenMult ?? 1));
    damage = Math.max(1, damage * Math.max(0.1, Number(flank.damageMult || 1)));
    const finalDamage = Math.max(1, Math.round(damage));

    this.ensureBattleUnitFx(target);
    target.hp -= finalDamage;
    if (Number.isFinite(target.morale)) target.morale = Math.max(0, Number(target.morale) - moraleBonus);
    applyMoraleDamage(target, finalDamage, moraleCfg, Number(battle?.timeSec || 0));
    this.updateUnitMoraleState(target, moraleCfg);

    target.fx.hitUntil = performance.now() + CONST.BATTLE_FX.HIT_FLASH_DURATION;
    const battleFxCfg = this.getBattleFxConfig();
    const hitX = Number(target.x || 0);
    const hitY = Number(target.y || 0);
    if (battleFxCfg.ENABLED) {
      spawnFx({ type: 'hit', x: hitX, y: hitY, dirX: attackDirVec.x, dirY: attackDirVec.y, cfg: battleFxCfg });
      const dmgRatio = Math.max(0, finalDamage / Math.max(1, Number(target.maxHp || 1)));
      if (dmgRatio >= 0.12 && target.hp > 0) spawnFx({ type: 'blood', x: hitX, y: hitY, dirX: attackDirVec.x, dirY: attackDirVec.y, cfg: battleFxCfg });
      if (isChargeHit) spawnFx({ type: 'dust', x: hitX, y: hitY + 3, dirX: attackDirVec.x, dirY: attackDirVec.y, cfg: battleFxCfg });
    }
    const marker = this.state?.devMode && attackSide !== ATTACK_SIDE.FRONT ? ` ${String(attackSide).toUpperCase()}` : '';
    const chargeMarker = isChargeHit ? ' CHARGE' : '';
    this.spawnFloatingText(target.x || 0, target.y || 0, `-${finalDamage}${marker}${chargeMarker}`, target.side === 'player' ? '#ffd0d0' : '#fff2a8');

    const cameraCfg = this.getBattleCameraConfig();
    if (cameraCfg.SHAKE_ENABLED && battle?.camera && cameraCfg.ENABLED) {
      const damageNormalized = finalDamage / Math.max(1, Number(target.maxHp ?? target.hpMax ?? 1));
      if (isChargeHit) addCameraShake(battle.camera, Number(cameraCfg.SHAKE_CHARGE_MAG ?? 0), Number(cameraCfg.SHAKE_DURATION_SEC ?? 0));
      else if (damageNormalized > 0.2) addCameraShake(battle.camera, Number(cameraCfg.SHAKE_HIT_MAG ?? 0), Number(cameraCfg.SHAKE_DURATION_SEC ?? 0));
    }

    if (target.hp <= 0) {
      target.hp = 0;
      target.dead = true;
      if (battleFxCfg.ENABLED) {
        spawnFx({ type: 'blood', x: hitX, y: hitY, dirX: attackDirVec.x, dirY: attackDirVec.y, cfg: { ...battleFxCfg, BLOOD_PARTICLES: Math.max(Number(battleFxCfg.BLOOD_PARTICLES || 0), Math.floor(Number(battleFxCfg.BLOOD_PARTICLES || 0) * 1.6)) } });
      }
      if (!target.fx.deathStartedAt) target.fx.deathStartedAt = performance.now();
      const allUnits = [...(battle?.playerUnits || []), ...(battle?.enemyUnits || [])];
      applyAllyDeathShock(target, allUnits, moraleCfg);
      allUnits.forEach((unit) => this.updateUnitMoraleState(unit, moraleCfg));
    }
    return finalDamage;
}
