import * as CONST from '../constants.js';
import * as tradeSystem from '../systems/trade.js';
import { tickHealing } from '../systems/casualties.js';
import * as suppliesSystem from '../systems/supplies.js';
import * as campSystem from '../systems/camp.js';
import { getActiveRegionModifiers } from '../systems/region-state.js';

export function processDailyEconomy(day) {
    const playerParty = this.game?.playerParty;
    if (!playerParty) return;

    suppliesSystem.ensureSuppliesState(this.state);
    campSystem.ensureCampState(this.state);
    this.cleanupExpiredMarketOpportunities(day);
    this.ensureInventoryModel();
    this.state.dailyLedger = this.state.dailyLedger && typeof this.state.dailyLedger === 'object'
      ? this.state.dailyLedger
      : { tradePL: 0 };

    const { weight, cap, overcapMult } = this.getLogisticsSpeedMult();
    const goldBefore = Math.floor(playerParty.gold ?? 0);
    const moraleBefore = Math.floor(playerParty.morale ?? 50);
    const foodBefore = Number(this.state?.supplies?.food ?? 0);
    const notes = [];
    const activeEvents = this.game?.refreshCurrentEventsSummary?.(day) || [];
    this.game?.applyDailyEventEffects?.(day, activeEvents);

    const roster = playerParty.roster || [];
    const wageValues = Array.isArray(roster) ? roster.map(u => u?.wagePerDay ?? u?.wage ?? 0) : [];
    const wagesValid = Array.isArray(roster) && wageValues.every(Number.isFinite);
    const totalWage = wagesValid ? wageValues.reduce((sum, value) => sum + Math.max(0, Math.floor(value)), 0) : null;
    const wageBalanceBefore = playerParty.gold;
    const observedDelta = (before, after) => {
      if (!Number.isFinite(before) || !Number.isFinite(after)) return null;
      const delta = after - before;
      return Number.isFinite(delta) ? delta : null;
    };
    const moraleAtWage = playerParty.morale;
    const wageRecordValid = Number.isSafeInteger(totalWage) && Number.isFinite(wageBalanceBefore) &&
      Number.isFinite(wageBalanceBefore - totalWage) && Math.abs(wageBalanceBefore - totalWage) <= Number.MAX_SAFE_INTEGER;
    const wageFundingGap = wageRecordValid ? Math.max(0, totalWage - Math.max(0, wageBalanceBefore)) : null;

    if (!wageRecordValid) notes.push('Maaş kaydı geçersiz; kesinti uygulanmadı.');
    if (wageRecordValid && totalWage > 0) {
      const canPay = wageBalanceBefore >= totalWage;
      if (canPay) {
        playerParty.gold -= totalWage;
      } else {
        playerParty.gold -= totalWage;
        playerParty.morale = Math.max(10, (playerParty.morale ?? 50) - 5);
        const actual = observedDelta(moraleAtWage, playerParty.morale);
        notes.push(`Maaş kesintisi bakiyeye işlendi; mevcut altın yetersiz kaldı. Moral değişimi ${actual === null ? 'bilinmiyor' : actual}.`);
      }
    }

    const wageMoraleDelta = observedDelta(moraleAtWage, playerParty.morale);
    const moraleAtConsumption = playerParty.morale;
    const foodAtConsumption = this.state.supplies.food;
    const supplyRes = suppliesSystem.applyEndOfDay(this.state, playerParty, { inCamp: Boolean(this.state?.camp?.active) });
    const foodAfterConsumption = this.state.supplies.food;
    const supplyMoraleDelta = observedDelta(moraleAtConsumption, playerParty.morale);
    const moraleAtCamp = playerParty.morale;
    const actualFoodDebit = Number.isFinite(foodAtConsumption) && Number.isFinite(foodAfterConsumption)
      ? Math.max(0, Number((foodAtConsumption - foodAfterConsumption).toFixed(2))) : null;

    const raid = { happened: false, lossText: '' };
    if (this.state?.camp?.active) {
      campSystem.applyCampBenefits(playerParty);
      const raided = campSystem.rollRaid(this.state, Math.random);
      if (raided) {
        raid.happened = true;
        if ((this.state.supplies?.food ?? 0) > 1.5) {
          this.state.supplies.food = Math.max(0, Number((this.state.supplies.food - 2).toFixed(2)));
          raid.lossText = 'Erzak -2';
          this.game?.setLastEventLog?.(`Gün ${day}: Kamp baskını! Erzak -2.`);
        } else {
          playerParty.gold = Math.floor((playerParty.gold ?? 0) - 10);
          raid.lossText = 'Altın -10';
          this.game?.setLastEventLog?.(`Gün ${day}: Kamp baskını! Altın -10.`);
        }
      } else if (supplyRes.starved) {
        this.game?.setLastEventLog?.(`Gün ${day}: Erzak bitti! Moral değişimi ${supplyMoraleDelta === null ? 'bilinmiyor' : supplyMoraleDelta}.`);
      }
    } else if (supplyRes.starved) {
      this.game?.setLastEventLog?.(`Gün ${day}: Erzak bitti! Moral değişimi ${supplyMoraleDelta === null ? 'bilinmiyor' : supplyMoraleDelta}.`);
    }

    const campMoraleDelta = observedDelta(moraleAtCamp, playerParty.morale);
    tickHealing({
      party: playerParty,
      cfg: this.game?.getEffectiveTuning?.()?.BATTLE_CASUALTIES,
      isCamp: Boolean(this.state?.camp?.active),
      isStarving: Boolean(supplyRes?.starved),
    });

    const moraleAtBalance = playerParty.morale;
    if ((playerParty.gold ?? 0) < 0) {
      playerParty.morale = Math.max(0, (playerParty.morale ?? 50) - CONST.ACCOUNTING.NEGATIVE_GOLD_MORALE_PENALTY);
      const actual = observedDelta(moraleAtBalance, playerParty.morale);
      notes.push(`Altın negatif: Moral değişimi ${actual === null ? 'bilinmiyor' : actual}`);
    }
    const balanceMoraleDelta = observedDelta(moraleAtBalance, playerParty.morale);

    if (this.state.markets && typeof this.state.markets === 'object') {
      const settlements = this.state?.map?.settlements || [];
      const settlementMap = new Map(settlements.filter(s => s?.id != null && String(s.id).trim()).map(s => [String(s.id), s]));
      Object.entries(this.state.markets).forEach(([settlementKey, market]) => {
        const settlement = settlementMap.get(settlementKey);
        if (!settlement) return;
        settlement.tier = this.getSettlementTier(settlement);
        const biomeKey = this.game?.getBiomeKeyAtTile?.(settlement.tx, settlement.ty);
        tradeSystem.advanceMarketOneDay(settlement, market, {
          seed: this.state?.seed,
          day: Number.isFinite(day) ? day : this.state?.day,
          settlementKey,
          biomeKey,
          tuning: this.state?.tuning,
          factions: this.state?.factions,
          playerFactionId: 'player',
          ownerFactionId: settlement?.ownerFactionId || settlement?.owner || null,
          diplomacyCfg: CONST.DIPLOMACY_ACTIONS,
          diplomacyRelations: CONST.DIPLOMACY_RELATIONS,
          activeRegionModifiers: getActiveRegionModifiers(this.state?.regionState, this.game?.getRegionIdAtTile?.(settlement.tx, settlement.ty), this.state?.day),
        });
      });
    }

    if (supplyRes?.starved) playerParty.starveDays = Math.max(0, Math.floor((playerParty.starveDays || 0) + 1));
    else playerParty.starveDays = 0;

    const summary = {
      day: Number.isFinite(day) ? day : Math.floor(this.state?.day ?? 1),
      foodBefore,
      foodAfter: Number(this.state?.supplies?.food ?? 0),
      consumed: Number(supplyRes?.consumed ?? 0),
      actualFoodDebit,
      starved: Boolean(supplyRes?.starved),
      starvationMoraleDelta: Number(supplyRes?.moraleDelta ?? 0),
      weight,
      capacity: cap,
      overcap: weight > cap,
      overcapSpeedMult: overcapMult,
      camp: { active: Boolean(this.state?.camp?.active), watch: this.state?.camp?.watch || 'med' },
      raid,
      goldBefore,
      goldAfter: Math.floor(playerParty.gold ?? 0),
      wageDebit: wageRecordValid ? totalWage : null,
      wageFundingGap,
      moraleBefore,
      moraleChanges: { wages: wageMoraleDelta, supplies: supplyMoraleDelta, camp: campMoraleDelta, negativeBalance: balanceMoraleDelta },
      moraleAfter: Math.floor(playerParty.morale ?? 50),
      tradePL: Number.isFinite(this.state.dailyLedger.tradePL) ? this.state.dailyLedger.tradePL : null,
      notes,
    };

    this.state.lastAccounting = summary;
    // Close the reporting period only after its cash flow has been captured.
    this.state.dailyLedger = { tradePL: 0 };
    if (CONST.ACCOUNTING.AUTO_OPEN) {
      this.state.accounting = summary;
      this.state.paused = true;
      this.game?.accountingUI?.show?.(summary);
    }

    const outcome = this.game?.evaluateCampaignOutcome?.();
    if (outcome === 'win') this.game?.showCampaignWin?.();
    if (outcome === 'lose') this.game?.showCampaignLose?.();
    return summary;
}
