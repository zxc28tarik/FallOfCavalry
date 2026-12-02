import { CITY_PARCEL_STATE, ensureSettlementCityState } from '../systems/city-state.js';
import { renderOverview, renderAreaMenu, renderBuildingInfo, renderLockedParcel, renderBuildPanel } from './city-building-panels.js';
import { renderLockedService, renderRecruit, renderTrade, renderContracts, renderDiplomacy, renderHealing, renderTaxPanel } from './city-economic-panels.js';
import { escapeHtml } from './city-panel-html.js';
import { bind, applyDiplomacyAction } from './city-service-actions.js';
import { renderHeader, renderScene, renderPanel } from './city-scene-presentation.js';



export default class CityServicesUI {
  constructor({
    state,
    party,
    recruitmentSystem,
    tradeSystem,
    contractsSystem,
    onRecruit,
    onBuy,
    onSell,
    onAcceptContract,
    onCompleteContract,
    onDiplomacyAction,
    getFactionContext,
    getTradePriceOptions,
    onClose,
    onHeal,
    onConstruct,
  }) {
    this.state = state;
    this.party = party;
    this.recruitmentSystem = recruitmentSystem;
    this.tradeSystem = tradeSystem;
    this.contractsSystem = contractsSystem;
    this.onRecruit = onRecruit;
    this.onBuy = onBuy;
    this.onSell = onSell;
    this.onAcceptContract = onAcceptContract;
    this.onCompleteContract = onCompleteContract;
    this.onDiplomacyAction = onDiplomacyAction;
    this.getFactionContext = getFactionContext;
    this.getTradePriceOptions = getTradePriceOptions;
    this.onClose = onClose;
    this.onHeal = onHeal;
    this.onConstruct = onConstruct;

    this.dom = {};
    this.bound = false;
    this.currentSettlement = null;
    this.currentRecruitPool = [];
    this.currentMarket = null;
    this.currentContracts = [];
    this.managementFeedback = '';
    this.currentView = { type: 'overview', serviceId: null, parcelId: null, buildingId: null };
  }

  bind(dom) {
    return bind.call(this, dom);
  }

  getPanelBodyEl() {
    return this.dom.cityPanelBody || this.dom.cityList || null;
  }

  show(settlement, { recruitPool, market, contracts } = {}) {
    this.currentSettlement = settlement || null;
    this.managementFeedback = '';
    this.currentRecruitPool = Array.isArray(recruitPool) ? recruitPool : [];
    this.currentMarket = market || null;
    this.currentContracts = Array.isArray(contracts) ? contracts : [];
    this.currentView = { type: 'overview', serviceId: null, parcelId: null, buildingId: null };
    this.dom.cityRoot?.classList.remove('hidden');
    this.render();
  }

  hide() {
    this.managementFeedback = '';
    this.dom.cityRoot?.classList.add('hidden');
    this.currentView = { type: 'overview', serviceId: null, parcelId: null, buildingId: null };
  }

  setData({ settlement, recruitPool, market, contracts }) {
    if (settlement) this.currentSettlement = settlement;
    if (Array.isArray(recruitPool)) this.currentRecruitPool = recruitPool;
    if (market) this.currentMarket = market;
    if (Array.isArray(contracts)) this.currentContracts = contracts;
    this.render();
  }

  openParcel(parcelId) {
    this.managementFeedback = '';
    const cityState = ensureSettlementCityState(this.currentSettlement);
    const parcel = cityState?.parcels?.find((entry) => entry.id === parcelId);
    if (!parcel) return;
    if (parcel.state === CITY_PARCEL_STATE.LOCKED) {
      this.currentView = { type: 'locked', serviceId: null, parcelId, buildingId: null };
      this.render();
      return;
    }
    this.currentView = { type: 'area', serviceId: null, parcelId, buildingId: null };
    this.render();
  }

  openService(serviceId, parcelId = null) {
    this.currentView = { type: 'service', serviceId, parcelId, buildingId: null };
    this.render();
  }

  render() {
    if (!this.currentSettlement || !this.getPanelBodyEl()) return;
    ensureSettlementCityState(this.currentSettlement);
    this.renderHeader();
    this.renderScene();
    this.renderPanel();
  }

  renderHeader() {
    return renderHeader.call(this);
  }

  renderScene() {
    return renderScene.call(this);
  }

  renderPanel() {
    return renderPanel.call(this);
  }

  setPanelChrome(title, meta = '', body = '') {
    if (this.dom.cityPanelTitle) this.dom.cityPanelTitle.textContent = title;
    if (this.dom.cityPanelMeta) this.dom.cityPanelMeta.innerHTML = meta;
    const target = this.getPanelBodyEl();
    if (target) target.innerHTML = (this.managementFeedback
      ? `<div role="status" class="city-overview-row"><span>${escapeHtml(this.managementFeedback)}</span></div>`
      : '') + body;
  }

  renderOverview() {
    return renderOverview.call(this);
  }

  renderAreaMenu(parcelId) {
    return renderAreaMenu.call(this, parcelId);
  }

  renderBuildingInfo(parcelId, buildingId = this.currentView?.buildingId) {
    return renderBuildingInfo.call(this, parcelId, buildingId);
  }

  renderLockedParcel(parcelId) {
    return renderLockedParcel.call(this, parcelId);
  }

  renderBuildPanel(parcelId) {
    return renderBuildPanel.call(this, parcelId);
  }

  renderLockedService(serviceId) {
    return renderLockedService.call(this, serviceId);
  }

  renderRecruit() {
    return renderRecruit.call(this);
  }

  renderTrade() {
    return renderTrade.call(this);
  }

  renderContracts() {
    return renderContracts.call(this);
  }

  renderDiplomacy() {
    return renderDiplomacy.call(this);
  }

  renderHealing() {
    return renderHealing.call(this);
  }

  renderTaxPanel() {
    return renderTaxPanel.call(this);
  }

  applyDiplomacyAction(action, factionId) {
    return applyDiplomacyAction.call(this, action, factionId);
  }

  contractTypeBadge(contract) {
    const type = String(contract?.type || 'UNKNOWN');
    const icons = {
      BANDIT: 'Skirmish',
      DELIVER: 'Kervan',
      SCOUT: 'Kesif',
      DEFEND: 'Savun',
      ESCORT: 'Eskort',
      ASSASSINATE: 'Suikast',
    };
    const war = contract?.isWarContract ? ' (War)' : '';
    return `${icons[type] || 'Kontrat'} - ${type}${war}`;
  }

  contractProgressText(contract) {
    const progress = Math.floor(contract?.progress || 0);
    if (contract?.type === 'DEFEND') {
      const required = Math.floor(contract?.requiredCount || 1);
      return `Savunma savasi: ${progress}/${required}`;
    }
    if (contract?.type === 'ESCORT') {
      const status = contract?.completed ? 'Tamamlandi' : 'Aktif';
      return `Rota: ${contract?.routeFromName || contract?.cityId || '?'} -> ${contract?.routeToName || contract?.targetCityId || '?'} (${status})`;
    }
    if (contract?.type === 'ASSASSINATE') {
      return `Hedef: ${contract?.targetRegionId || 'bilinmeyen bolge'}`;
    }
    const goal = contract?.type === 'DELIVER' ? (contract?.requiredAmount ?? contract?.requiredCount ?? 1) : (contract?.requiredCount ?? 1);
    return `Ilerleme: ${progress}/${Math.floor(goal)}`;
  }

  describeContract(contract) {
    if (!contract || typeof contract !== 'object') return { title: 'Unknown', desc: '' };
    if (contract.type === 'BANDIT') return { title: 'Bandit Patrol', desc: `Haydutlara karsi ${contract.requiredCount || 1} savas kazan.` };
    if (contract.type === 'DELIVER') return { title: 'Food Caravan', desc: `${contract.requiredAmount || contract.requiredCount || 1} erzak teslim et.` };
    if (contract.type === 'DEFEND') return { title: contract.title || 'Defend City', desc: contract.desc || `Sehri savun (${contract.requiredCount || 1} savas).` };
    if (contract.type === 'ESCORT') return { title: contract.title || 'Escort Caravan', desc: contract.desc || `Kervani ${contract.cityId || 'A'} -> ${contract.targetCityId || 'B'} koru.` };
    if (contract.type === 'ASSASSINATE') return { title: contract.title || 'Eliminate Target', desc: contract.desc || 'Bandit liderini ortadan kaldir.' };
    return { title: 'Scout', desc: `Hedef: ${contract.targetPoiId || 'ruin'}` };
  }
}
