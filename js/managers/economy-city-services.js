import * as CONST from '../constants.js';
import * as tradeSystem from '../systems/trade.js';
import * as recruitmentSystem from '../systems/recruitment.js';
import { setContractsRuntimeContext, generateContractsForCity, emitContractEvent } from '../systems/contracts.js';
import { ensureSettlementCityState } from '../systems/city-state.js';

export function getOrCreateMarketForSettlement(settlement) {
    if (!this.state.markets || typeof this.state.markets !== 'object') this.state.markets = {};
    const key = settlement?.id == null ? '' : String(settlement.id);
    if (!key.trim()) return tradeSystem.initMarket(settlement, this.state?.seed);
    if (!Object.prototype.hasOwnProperty.call(this.state.markets, key)) {
      Object.defineProperty(this.state.markets, key, { value: tradeSystem.initMarket(settlement, this.state?.seed), writable: true, enumerable: true, configurable: true });
    }
    if (!this.state.markets[key].momentum || typeof this.state.markets[key].momentum !== 'object') {
      this.state.markets[key].momentum = {};
    }
    return this.state.markets[key];
}

export function generateRecruitOffersForSettlement(settlement) {
    const tier = this.getSettlementTier(settlement);
    const day = Math.max(1, Math.floor(this.state?.day ?? 1));
    const base = `${settlement?.id || 'settlement'}:${day}:${tier}`;
    let seed = 0;
    for (const ch of base) seed = (seed * 31 + ch.charCodeAt(0)) % 2147483647;
    const rand = () => {
      seed = (seed * 1103515245 + 12345) % 2147483647;
      return (seed % 1000) / 1000;
    };

    const count = 4 + tier;
    const offers = [];
    for (let i = 0; i < count; i += 1) {
      const ranged = tier > 1 ? rand() < 0.4 : rand() < 0.2;
      const unitType = ranged ? 'archer' : 'infantry';
      const quality = Math.min(5, Math.max(1, 1 + Math.floor(rand() * (tier + 2))));
      const qStat = 1 + ((quality - 1) * 0.05);
      const qCost = 1 + ((quality - 1) * 0.10);
      const baseHp = ranged ? 78 : 100;
      const baseAtk = ranged ? 10 : 14;
      const baseDef = ranged ? 5 : 8;
      const baseCost = ranged ? 12 : 10;
      const baseWage = ranged ? 2 : 1;
      offers.push({
        id: `${settlement?.id || 's'}-rec-${day}-${i}`,
        unitType,
        unitClassLabel: ranged ? 'Archer' : 'Infantry',
        quality,
        count: 1 + Math.floor(rand() * (2 + tier)),
        hireCost: Math.max(1, Math.round(baseCost * qCost)),
        wagePerDay: Math.max(1, Math.round(baseWage * qCost)),
        templateStats: {
          maxHp: Math.max(1, Math.round(baseHp * qStat)),
          atk: Math.max(1, Math.round(baseAtk * qStat)),
          def: Math.max(0, Math.round(baseDef * qStat)),
          speed: ranged ? 68 : 72,
          melee: !ranged,
          ranged,
        },
      });
    }
    return offers;
}

export function ensureSettlementRecruitState(settlement, dayNow) {
    if (!settlement || typeof settlement !== 'object') return;
    const today = Math.max(1, Math.floor(dayNow ?? this.state?.day ?? 1));
    if (!settlement.recruit || typeof settlement.recruit !== 'object') {
      settlement.recruit = { lastRefreshDay: today, refreshEveryDays: 3, offers: this.generateRecruitOffersForSettlement(settlement) };
      return;
    }
    if (!Number.isFinite(settlement.recruit.refreshEveryDays)) settlement.recruit.refreshEveryDays = 3;
    if (!Array.isArray(settlement.recruit.offers)) settlement.recruit.offers = [];
    if (!Number.isFinite(settlement.recruit.lastRefreshDay)) settlement.recruit.lastRefreshDay = today;
    if ((today - settlement.recruit.lastRefreshDay) >= settlement.recruit.refreshEveryDays) {
      settlement.recruit.offers = this.generateRecruitOffersForSettlement(settlement);
      settlement.recruit.lastRefreshDay = today;
    }
}

export function ensureSettlementMarketState(settlement) {
    if (!settlement || typeof settlement !== 'object') return;
    const tier = this.getSettlementTier(settlement);
    const itemCatalog = this.itemCatalog;
    if (!Array.isArray(settlement.marketStock)) {
      settlement.marketStock = itemCatalog.map((item, idx) => ({
        id: item.id,
        qty: Math.max(1, 4 + tier + idx % 3),
      }));
    }
    if (typeof settlement.priceMultiplier !== 'object' || !settlement.priceMultiplier) {
      settlement.priceMultiplier = {};
      itemCatalog.forEach((item, idx) => {
        const base = 1 + ((tier - 2) * 0.08) + ((idx % 3) * 0.03);
        settlement.priceMultiplier[item.id] = Math.min(1.3, Math.max(0.8, Number(base.toFixed(2))));
      });
    }
}

export function ensureCityOffers() {
    if (!this.state) return;
    if (!this.state.city || typeof this.state.city !== 'object') {
      this.state.city = this.getActiveSettlementForCity();
    }
    this.ensureSettlementRecruitState(this.state.city, this.state.day ?? 1);
    this.ensureSettlementMarketState(this.state.city);
    this.cityOffers = this.state.city?.recruit?.offers || [];
}

export function enterCityServicesForSettlement(settlement) {
    if (!this.state) return false;
    this.game?.setupCityServicesUI?.();
    this.game?.cityManager?.setupCityServicesUI?.();
    this.game?.maybeShowTutorialHint?.({ nearSettlement: true, nearPoi: false, inCamp: false, inBattleDeploy: false, inBattleFight: false, inEncounter: false });
    this.state.city = settlement && typeof settlement === 'object'
      ? settlement
      : this.getActiveSettlementForCity();
    const activeSettlement = this.state.city;
    if (!activeSettlement || typeof activeSettlement !== 'object') return false;
    ensureSettlementCityState(activeSettlement);
    activeSettlement.tier = this.getSettlementTier(activeSettlement);
    const recruitPool = recruitmentSystem.getRecruitPool(activeSettlement, this.state?.seed);
    activeSettlement.recruitPool = recruitPool;
    const market = this.getOrCreateMarketForSettlement(activeSettlement);
    setContractsRuntimeContext({ party: this.game?.playerParty, map: this.state?.map, worldSeed: this.state?.seed });
    const contracts = generateContractsForCity({
      cityId: activeSettlement.id,
      day: this.state?.day,
      seed: this.state?.seed,
      map: this.state?.map,
      worldState: this.state,
      factions: this.state?.factions,
      warState: this.state?.warState,
    })
      .map((contract) => ({ ...contract, factionId: activeSettlement.ownerFactionId || activeSettlement.owner || null }));
    activeSettlement.contractBoard = contracts;

    if (this.state?.escortState?.active && this.state.escortState.toCityId === activeSettlement.id) {
      const escortSuccess = Number(this.state.escortState.banditEncounters ?? 0) <= Number(this.state.escortState.maxBanditEncounters ?? 1);
      emitContractEvent({
        type: 'ESCORT_COMPLETE',
        fromCityId: this.state.escortState.fromCityId,
        toCityId: this.state.escortState.toCityId,
        success: escortSuccess,
      }, this.game?.playerParty);
      this.state.escortState.active = false;
      this.game?.setLastEventLog?.(escortSuccess ? 'Escort route completed successfully.' : 'Escort failed: too many bandit encounters.');
    }
    this.game?.gameFlowManager?.enterCity?.(activeSettlement.id);
    const cityUI = this.game?.cityUI || this.game?.cityManager?.cityUI;
    cityUI?.show?.(activeSettlement, { recruitPool, market, contracts });
    this.game?.updateTransientUIState?.();
    return true;
}

export function enterCityServices() {
    return this.enterCityServicesForSettlement(this.getActiveSettlementForCity());
}

export function exitCityServices() {
    const cityUI = this.game?.cityUI || this.game?.cityManager?.cityUI;
    cityUI?.hide?.();
    if (this.state?.mode === 'city') this.game?.gameFlowManager?.exitCity?.();
    this.game?.updateTransientUIState?.();
    return true;
}

export function buildCityPanelData() {
    this.ensureCityOffers();
    const submode = this.state?.citySubmode || 'menu';
    const city = this.state?.city || { name: 'Settlement', type: 'town', recruit: { refreshEveryDays: 3, lastRefreshDay: this.state?.day ?? 1 } };
    const day = this.state?.day ?? 1;
    const playerParty = this.game?.playerParty;

    if (submode === 'menu') {
      const factionCtx = this.game?.getCityFactionContext?.(city);
      const ownerLine = factionCtx ? `Owner: ${factionCtx.ownerFactionName} (REL ${Math.floor(factionCtx.relation)}, ${factionCtx.stance})\n\n` : '';
      return {
        title: `${city.name || 'Settlement'} (${String(city.type || 'town').toUpperCase()})`,
        body: `${ownerLine}Gold: ${Math.floor(playerParty?.gold ?? 0)}

1 = Recruit
2 = Market
H = Healer

Esc / E = Exit city`,
        footer: 'Choose a service',
      };
    }

    if (submode === 'recruit') {
      const recruit = city.recruit || { refreshEveryDays: 3, lastRefreshDay: day };
      const daysToRefresh = Math.max(0, recruit.refreshEveryDays - (day - (recruit.lastRefreshDay ?? day)));
      const lines = (this.cityOffers || []).map((offer, i) => {
        const mark = i === this.cityCursor ? '>' : ' ';
        return `${mark} ${offer.unitClassLabel} Q${offer.quality}  Av:${offer.count}  Hire:${offer.hireCost}g  Wage:${offer.wagePerDay}/d`;
      }).join('\n') || 'No recruits available';
      return {
        title: 'City - Recruit',
        body: `${city.name || 'Settlement'}  Tier:${this.getSettlementTier(city)}
Refresh in ${daysToRefresh} day(s)

Gold: ${Math.floor(playerParty?.gold ?? 0)}  Roster: ${(playerParty?.roster || []).length}/24

${lines}

Up/Down select, Enter hire 1, Shift+Enter hire max, Esc back`,
        footer: 'Hiring adds units to battle roster',
      };
    }

    if (submode === 'market') {
      this.ensureSettlementMarketState(city);
      const itemCatalog = this.itemCatalog;
      const stockMap = new Map((city.marketStock || []).map((s) => [s.id, s.qty]));
      const lines = itemCatalog.map((item, i) => {
        const mark = i === this.cityMarketCursor ? '>' : ' ';
        const mult = Number(city.priceMultiplier?.[item.id] ?? 1);
        const buyPrice = Math.max(1, Math.round((item.baseBuy ?? item.unitValue ?? 1) * mult));
        const sellPrice = Math.max(1, Math.floor(buyPrice * 0.7));
        const stock = Math.max(0, Math.floor(stockMap.get(item.id) ?? 0));
        const qty = this.getItemQty(item.id);
        return `${mark} ${item.name}  Buy:${buyPrice} Sell:${sellPrice}  Stock:${stock}  Inv:${qty}`;
      }).join('\n');
      return {
        title: 'City - Market',
        body: `Gold: ${Math.floor(playerParty?.gold ?? 0)}

${lines}

B/Enter buy1 | Shift buy5
S/Backspace sell1 | Shift sell5
Esc back`,
        footer: 'Trade uses settlement stock and your inventory',
      };
    }

    const wounded = this.game?.getWoundedUnits?.() || [];
    const lines = wounded.length
      ? wounded.map((unit, i) => {
        const mark = i === this.cityHealerCursor ? '>' : ' ';
        if (unit.status !== 'wounded' || !Number.isFinite(unit.hp) || !Number.isFinite(unit.maxHp) || unit.maxHp <= 0 || unit.hp < 0 || !Number.isFinite(playerParty?.gold)) return false;
    const missing = Math.max(0, unit.maxHp - unit.hp);
        const cost = Math.max(0, Math.ceil(missing * 0.2));
        return `${mark} ${unit.name} HP ${Math.floor(unit.hp ?? 0)}/${Math.floor(unit.maxHp ?? 1)} Cost:${cost}g`;
      }).join('\n')
      : 'No wounded units';
    return {
      title: 'City - Healer',
      body: `Gold: ${Math.floor(playerParty?.gold ?? 0)}

${lines}

Up/Down select, Enter heal, Esc back`,
      footer: 'Heal wounded units',
    };
}

export function recruitCurrentUnit(hireMax = false) {
    this.ensureCityOffers();
    const offer = this.cityOffers[this.cityCursor];
    const playerParty = this.game?.playerParty;
    if (!offer || offer.count <= 0) {
      this.game?.setLastEventLog?.('No recruits available');
      return false;
    }
    const freeSlots = Math.max(0, 24 - (playerParty?.roster || []).length);
    const affordable = Math.floor((playerParty?.gold ?? 0) / Math.max(1, offer.hireCost));
    const qty = hireMax ? Math.min(offer.count, affordable, freeSlots) : Math.min(1, offer.count, affordable, freeSlots);
    if (qty <= 0) {
      this.game?.setLastEventLog?.((playerParty?.gold ?? 0) < offer.hireCost ? 'Not enough gold' : 'Roster is full');
      return false;
    }

    for (let i = 0; i < qty; i += 1) {
      const idx = (playerParty.roster || []).length + 1;
      playerParty.roster.push({
        id: `${offer.unitType}-${Date.now()}-${idx}-${i}`,
        name: `${offer.unitClassLabel} ${idx}`,
        class: offer.unitType,
        hp: offer.templateStats.maxHp,
        maxHp: offer.templateStats.maxHp,
        atk: offer.templateStats.atk,
        def: offer.templateStats.def,
        speed: offer.templateStats.speed,
        meleeRange: offer.templateStats.melee ? 20 : 14,
        isRanged: Boolean(offer.templateStats.ranged),
        rangedRange: offer.templateStats.ranged ? 220 : 0,
        rangedDamage: offer.templateStats.ranged ? Math.max(8, offer.templateStats.atk) : 0,
        rangedCooldown: offer.templateStats.ranged ? 1.2 : 0,
        armorType: offer.templateStats.ranged ? CONST.ARMOR_TYPE.LIGHT : CONST.ARMOR_TYPE.MEDIUM,
        damageType: offer.templateStats.ranged ? CONST.DAMAGE_TYPE.PIERCE : CONST.DAMAGE_TYPE.CUT,
        wagePerDay: offer.wagePerDay,
        quality: offer.quality,
        status: 'healthy',
        healProgress: 0,
      });
    }

    playerParty.gold -= qty * offer.hireCost;
    offer.count = Math.max(0, offer.count - qty);
    this.game?.setLastEventLog?.(`Recruited ${offer.unitClassLabel} x${qty}`);
    this.game?.runAutosave?.('recruit');
    return true;
}

export function tradeCurrentItem(deltaQty) {
    const itemCatalog = this.itemCatalog;
    const entry = itemCatalog[this.cityMarketCursor];
    const qty = Math.max(1, Math.floor(Math.abs(deltaQty || 1)));
    if (!entry) return false;

    const city = this.state?.city;
    this.ensureSettlementMarketState(city);
    const stockEntry = (city?.marketStock || []).find((s) => s.id === entry.id);
    const mult = Number(city?.priceMultiplier?.[entry.id] ?? 1);
    const buyPrice = Math.max(1, Math.round((entry.baseBuy ?? entry.unitValue ?? 1) * mult));
    const sellPrice = Math.max(1, Math.floor(buyPrice * 0.7));
    const playerParty = this.game?.playerParty;

    if ((deltaQty || 1) > 0) {
      const available = Math.max(0, Math.floor(stockEntry?.qty ?? 0));
      const buyQty = Math.min(qty, available);
      if (buyQty <= 0) {
        this.game?.setLastEventLog?.('Market out of stock');
        return false;
      }
      const cost = buyPrice * buyQty;
      if ((playerParty?.gold ?? 0) < cost) {
        this.game?.setLastEventLog?.('Not enough gold');
        return false;
      }
      playerParty.gold -= cost;
      if (stockEntry) stockEntry.qty = Math.max(0, available - buyQty);
      this.addItem(entry.id, entry.name, buyQty, entry.unitValue ?? entry.baseBuy);
      this.game?.setLastEventLog?.(`Bought ${entry.name} x${buyQty}`);
      return true;
    }

    const sellQty = Math.min(qty, this.getItemQty(entry.id));
    if (sellQty <= 0) {
      this.game?.setLastEventLog?.('No items to sell');
      return false;
    }
    this.removeItem(entry.id, sellQty);
    if (stockEntry) stockEntry.qty = Math.max(0, Math.floor(stockEntry.qty ?? 0)) + sellQty;
    playerParty.gold = (playerParty.gold ?? 0) + (sellPrice * sellQty);
    this.game?.setLastEventLog?.(`Sold ${entry.name} x${sellQty}`);
    return true;
}

export function healCurrentUnit(unitId = null) {
    const wounded = this.game?.getWoundedUnits?.() || [];
    const unit = unitId === null ? wounded[this.cityHealerCursor] : wounded.find(entry => entry?.id != null && String(entry.id) === String(unitId));
    const playerParty = this.game?.playerParty;
    if (!unit) {
      this.game?.setLastEventLog?.('No wounded unit selected');
      return false;
    }
    const missing = Math.max(0, (unit.maxHp ?? 0) - (unit.hp ?? 0));
    if (missing <= 0) {
      unit.status = 'healthy';
      unit.healProgress = 0;
      return false;
    }
    const affordableHeal = Math.min(missing, Math.floor((playerParty?.gold ?? 0) / 0.2));
    if (affordableHeal <= 0) {
      this.game?.setLastEventLog?.('Not enough gold to heal');
      return false;
    }
    const cost = Math.ceil(affordableHeal * 0.2);
    unit.hp = Math.min(unit.maxHp, unit.hp + affordableHeal);
    if ((unit.hp / Math.max(1, unit.maxHp)) > 0.35) {
      unit.status = 'healthy';
      unit.healProgress = 0;
    }
    playerParty.gold -= cost;
    this.game?.setLastEventLog?.(`Healed ${unit.name}`);
    return true;
}
