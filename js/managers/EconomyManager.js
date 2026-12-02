import * as CONST from '../constants.js';
import * as suppliesSystem from '../systems/supplies.js';
import * as campSystem from '../systems/camp.js';
import { getSettlementTier, getSettlementOpportunityKey, ensureTradeRoutes, improveTradeRoute, damageTradeRoute, pickQuestTargetRoute, cleanupExpiredMarketOpportunities, getActiveSettlementForCity, ensureInventoryModel, getItemName, getItemQty, addItem, removeItem, listInventoryForUI, getLogisticsSpeedMult } from './economy-inventory-routes.js';
import { getOrCreateMarketForSettlement, generateRecruitOffersForSettlement, ensureSettlementRecruitState, ensureSettlementMarketState, ensureCityOffers } from './economy-city-offers.js';
import { enterCityServicesForSettlement, enterCityServices, exitCityServices, buildCityPanelData } from './economy-city-panel.js';
import { recruitCurrentUnit, tradeCurrentItem, healCurrentUnit } from './economy-city-transactions.js';
import { processDailyEconomy } from './economy-daily.js';

export class EconomyManager {
  constructor(gameState) {
    this.state = gameState;
    this.game = null;
    this.cityOffers = [];
    this.cityCursor = 0;
    this.cityMarketCursor = 0;
    this.cityHealerCursor = 0;
    this.itemCatalog = this.createItemCatalog();
  }

  createItemCatalog() {
    return (CONST.TRADE_ITEMS || []).map((item) => ({
      ...item,
      unitValue: Number(item.basePrice ?? item.unitValue ?? 1),
      baseBuy: Number(item.basePrice ?? item.baseBuy ?? item.unitValue ?? 1),
      baseSell: Math.max(1, Math.floor(Number(item.basePrice ?? item.baseBuy ?? item.unitValue ?? 1) * 0.68)),
    }));
  }

  normalizeCatalogItemId(itemId) {
    const raw = String(itemId || '').trim();
    if (!raw) return raw;
    if ((this.itemCatalog || []).some((item) => item.id === raw)) return raw;
    return CONST.normalizeTradeGoodId?.(raw) || raw;
  }

  init(game) {
    this.game = game;
    if (!this.state.markets || typeof this.state.markets !== 'object') this.state.markets = {};
    if (!this.state.marketOpportunities || typeof this.state.marketOpportunities !== 'object') this.state.marketOpportunities = {};
    if (!this.state.dailyLedger || typeof this.state.dailyLedger !== 'object') this.state.dailyLedger = { tradePL: 0 };
    suppliesSystem.ensureSuppliesState(this.state);
    campSystem.ensureCampState(this.state);
  }

  // -- Phase 5A: Pure economy utilities & inventory -----

  getSettlementTier(settlement) {
    return getSettlementTier.call(this, settlement);
  }

  getSettlementOpportunityKey(settlement) {
    return getSettlementOpportunityKey.call(this, settlement);
  }

  ensureTradeRoutes() {
    return ensureTradeRoutes.call(this);
  }

  improveTradeRoute(routeId, amount = 1) {
    return improveTradeRoute.call(this, routeId, amount);
  }

  damageTradeRoute(routeId, amount = 1) {
    return damageTradeRoute.call(this, routeId, amount);
  }

  pickQuestTargetRoute(rule, context = {}) {
    return pickQuestTargetRoute.call(this, rule, context);
  }

  cleanupExpiredMarketOpportunities(day = this.state?.day) {
    return cleanupExpiredMarketOpportunities.call(this, day);
  }

  getActiveSettlementForCity() {
    return getActiveSettlementForCity.call(this);
  }

  ensureInventoryModel() {
    return ensureInventoryModel.call(this);
  }

  getItemName(itemId) {
    return getItemName.call(this, itemId);
  }

  getItemQty(itemId) {
    return getItemQty.call(this, itemId);
  }

  addItem(itemId, name, qty = 1, unitValue = null) {
    return addItem.call(this, itemId, name, qty, unitValue);
  }

  removeItem(itemId, qty) {
    return removeItem.call(this, itemId, qty);
  }

  listInventoryForUI() {
    return listInventoryForUI.call(this);
  }

  // -- Phase 5B: Settlement, market, city-offer methods -----

  getOrCreateMarketForSettlement(settlement) {
    return getOrCreateMarketForSettlement.call(this, settlement);
  }

  generateRecruitOffersForSettlement(settlement) {
    return generateRecruitOffersForSettlement.call(this, settlement);
  }

  ensureSettlementRecruitState(settlement, dayNow) {
    return ensureSettlementRecruitState.call(this, settlement, dayNow);
  }

  ensureSettlementMarketState(settlement) {
    return ensureSettlementMarketState.call(this, settlement);
  }

  ensureCityOffers() {
    return ensureCityOffers.call(this);
  }

  // -- Phase 5C: City services, trading, healing -----

  enterCityServicesForSettlement(settlement) {
    return enterCityServicesForSettlement.call(this, settlement);
  }

  enterCityServices() {
    return enterCityServices.call(this);
  }

  exitCityServices() {
    return exitCityServices.call(this);
  }

  buildCityPanelData() {
    return buildCityPanelData.call(this);
  }

  recruitCurrentUnit(hireMax = false) {
    return recruitCurrentUnit.call(this, hireMax);
  }

  tradeCurrentItem(deltaQty) {
    return tradeCurrentItem.call(this, deltaQty);
  }

  healCurrentUnit(unitId = null) {
    return healCurrentUnit.call(this, unitId);
  }

  // -- Phase 5A continued -----

  getLogisticsSpeedMult() {
    return getLogisticsSpeedMult.call(this);
  }

  // -- Phase 5D: Daily economy hub -----

  processDailyEconomy(day) {
    return processDailyEconomy.call(this, day);
  }
}
