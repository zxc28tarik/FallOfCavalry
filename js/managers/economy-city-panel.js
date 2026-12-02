import * as recruitmentSystem from '../systems/recruitment.js';
import { setContractsRuntimeContext, generateContractsForCity, emitContractEvent } from '../systems/contracts.js';
import { ensureSettlementCityState } from '../systems/city-state.js';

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
