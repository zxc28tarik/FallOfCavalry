import * as CONST from '../constants.js';
import { listAvailableRecruitOffers } from '../systems/recruitment.js';
import { formatCityNumber, getSettlementTypeLabel, getCityPopulationInfo } from './city-info-model.js';
import { getCitySceneDef } from '../data/city-scene-defs.js';
import { resolveCityHotspotRect } from '../systems/city-layout-validation.js';
import { CITY_SERVICE, CITY_SERVICE_LABELS, getCityBuildingDef } from '../data/city-building-catalog.js';
import { CITY_AREA_FILL_LABELS, CITY_PARCEL_STATE, canUseCityService, constructBuildingOnParcel, ensureSettlementCityState } from '../systems/city-state.js';
import { renderOverview, renderAreaMenu, renderBuildingInfo, renderLockedParcel, renderBuildPanel, renderLockedService, renderRecruit, renderTrade, renderContracts, renderDiplomacy, renderHealing, renderTaxPanel, escapeHtml } from './city-service-panels.js';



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
    if (this.bound) return;
    this.bound = true;
    this.dom = dom || {};

    this.dom.cityClose?.addEventListener('click', () => this.onClose?.());
    this.dom.citySceneHotspots?.addEventListener('click', (event) => {
      const hotspot = event.target?.closest?.('[data-city-parcel-id]');
      if (!hotspot) return;
      this.openParcel(hotspot.dataset.cityParcelId);
    });
    this.dom.cityServiceChips?.addEventListener('click', (event) => {
      const btn = event.target?.closest?.('button[data-action="open-service"]');
      if (!btn) return;
      this.openService(btn.dataset.id);
    });

    this.getPanelBodyEl()?.addEventListener('click', (event) => {
      const btn = event.target?.closest?.('button[data-action]');
      if (!btn) return;
      const action = btn.dataset.action;
      this.managementFeedback = '';
      const id = btn.dataset.id;
      const qtyEl = this.getPanelBodyEl().querySelector?.(`[data-qty-for="${id}"]`);
      const qty = Math.max(1, Math.floor(Number(qtyEl?.value || 1)));

      if (action === 'hire') {
        const unit = listAvailableRecruitOffers(this.currentRecruitPool, this.party?.roster).find(entry => entry.uid === id);
        if (unit) {
          const result = this.onRecruit?.(unit);
          if (result?.message) this.managementFeedback = result.message;
        }
      } else if (action === 'buy') {
        this.onBuy?.(id, qty);
      } else if (action === 'sell') {
        this.onSell?.(id, qty);
      } else if (action === 'accept-contract') {
        this.onAcceptContract?.(id);
      } else if (action === 'claim-contract') {
        this.onCompleteContract?.(id);
      } else if (action === 'diplomacy-truce') {
        const ok = this.applyDiplomacyAction('truce', id);
        this.onDiplomacyAction?.({ ok, message: ok ? `Ateskes satin alindi: ${id}` : 'Ateskes alinmadi.' });
      } else if (action === 'diplomacy-improve') {
        const ok = this.applyDiplomacyAction('improve', id);
        this.onDiplomacyAction?.({ ok, message: ok ? `Iliskiler iyilestirildi: ${id}` : 'Iliskiler iyilestirilemedi.' });
      } else if (action === 'diplomacy-war') {
        const ok = this.applyDiplomacyAction('war', id);
        this.onDiplomacyAction?.({ ok, message: ok ? `Savaş ilan edildi: ${id}` : 'Diplomatik işlem gerçekleştirilemedi.' });
      } else if (action === 'heal-unit') {
        this.onHeal?.(id);
      } else if (action === 'show-overview') {
        this.currentView = { type: 'overview', serviceId: null, parcelId: null, buildingId: null };
      } else if (action === 'open-service') {
        this.currentView = { type: 'service', serviceId: id, parcelId: btn.dataset.parcelId || null, buildingId: null };
      } else if (action === 'open-area') {
        this.currentView = { type: 'area', serviceId: null, parcelId: id || btn.dataset.parcelId || null, buildingId: null };
      } else if (action === 'open-building') {
        this.currentView = {
          type: 'building',
          serviceId: null,
          parcelId: btn.dataset.parcelId || null,
          buildingId: id,
        };
      } else if (action === 'build-construct') {
        const parcelId = btn.dataset.parcelId;
        const buildingId = id;
        const result = constructBuildingOnParcel(this.currentSettlement, parcelId, buildingId, {
          playerFactionId: this.party?.factionId || CONST.FACTION.ID.PLAYER,
          availableGold: Number(this.party?.gold ?? 0),
        });
        this.managementFeedback = result.message || (result.ok ? 'İşlem tamamlandı.' : 'İşlem yapılamadı.');
        if (result.ok) {
          this.party.gold = Math.max(0, Number(this.party?.gold ?? 0) - Number(result.cost ?? 0));
          this.onConstruct?.(result);
          this.currentView = { type: 'area', serviceId: null, parcelId, buildingId: null };
        }
      }

      this.render();
    });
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
    const settlement = this.currentSettlement || {};
    const cityState = ensureSettlementCityState(settlement) || {};
    const factionCtx = typeof this.getFactionContext === 'function' ? this.getFactionContext(settlement) : null;
    const debug = Boolean(this.state?.devMode);
    const populationInfo = getCityPopulationInfo(settlement);

    if (this.dom.cityTitle) this.dom.cityTitle.textContent = settlement.name || 'Sehir';
    if (this.dom.citySubtitle) {
      this.dom.citySubtitle.textContent = `${getSettlementTypeLabel(settlement.type)} - ${cityState.tierLabel || '-'} - ${cityState.roleLabel || '-'}`;
    }
    if (this.dom.cityRelation) {
      if (factionCtx) {
        this.dom.cityRelation.textContent = `${factionCtx.ownerFactionName} - REL ${Math.floor(factionCtx.relation)} - ${factionCtx.stance}`;
      } else {
        this.dom.cityRelation.textContent = 'Sahiplik bilgisi yok';
      }
    }
    if (this.dom.citySummary) {
      const areaCount = cityState.parcels?.length || 0;
      const occupied = cityState.parcels?.filter((parcel) => parcel.state === CITY_PARCEL_STATE.OCCUPIED || parcel.state === CITY_PARCEL_STATE.LANDMARK).length || 0;
      this.dom.citySummary.innerHTML = `
        <div class="city-scene-summary__line"><span>Sehir Rolu</span><strong>${escapeHtml(cityState.roleLabel || '-')}</strong></div>
        <div class="city-scene-summary__line"><span>Dolu Alan</span><strong>${occupied}/${areaCount}</strong></div>
        <div class="city-scene-summary__line"><span>Aktif Servis</span><strong>${Object.values(cityState.services || {}).filter((service) => service.available).length}</strong></div>
        <div class="city-scene-summary__line"><span>Kayıtlı nüfus</span><strong>${formatCityNumber(populationInfo.population)}</strong></div>
        ${debug ? `<div class="city-scene-summary__line"><span>Art Uyarisi</span><strong>${cityState.validation?.warningCount || 0}</strong></div>` : ''}
      `;
    }
    if (this.dom.cityWarnings) {
      const warnings = cityState.validation?.warnings || [];
      this.dom.cityWarnings.hidden = !debug;
      this.dom.cityWarnings.innerHTML = !debug ? '' : warnings.length
        ? `<span>${warnings.length} teknik sahne uyarısı</span>`
        : '<span>Art validation temiz</span>';
    }
  }

  renderScene() {
    const cityState = ensureSettlementCityState(this.currentSettlement);
    if (!this.dom.citySceneStage || !this.dom.citySceneHotspots || !cityState) return;
    this.dom.citySceneStage.dataset.theme = cityState.sceneTheme || 'ottoman';
    this.dom.citySceneStage.classList.toggle('has-base-image', Boolean(cityState.baseImage));
    if (cityState.baseImage) this.dom.citySceneStage.style.backgroundImage = `url('${cityState.baseImage}')`;
    else this.dom.citySceneStage.style.backgroundImage = '';

    const scene = getCitySceneDef(cityState.sceneId);
    const areas = new Map((scene?.areas || []).map(area => [area.id, area]));
    const hotspotMarkup = (cityState.parcels || []).map((parcel) => {
      const rect = resolveCityHotspotRect(parcel, areas.get(parcel.id));
      if (!rect) return '';
      const def = getCityBuildingDef(parcel.currentBuildingId);
      const selected = this.currentView?.parcelId === parcel.id;
      const serviceLabel = def?.primaryService ? (CITY_SERVICE_LABELS[def.primaryService] || def.primaryService) : '';
      const buildingCount = Array.isArray(parcel.buildingIds) ? parcel.buildingIds.length : (parcel.currentBuildingId ? 1 : 0);
      const stateLabel = parcel.state === CITY_PARCEL_STATE.LOCKED
        ? 'Kilitli'
        : buildingCount > 0
          ? `${buildingCount} yapi`
          : (CITY_AREA_FILL_LABELS[parcel.fill] || parcel.fillLabel || 'Bos');
      return `
        <button
          class="city-scene-hotspot state-${parcel.state}${selected ? ' is-selected' : ''}"
          style="left:${rect.x}%;top:${rect.y}%;width:${rect.w}%;height:${rect.h}%"
          data-city-parcel-id="${escapeHtml(parcel.id)}"
          title="${escapeHtml(parcel.label)}"
        >
          <span class="city-scene-hotspot__label">${escapeHtml(parcel.label)}</span>
          <span class="city-scene-hotspot__meta">${escapeHtml(serviceLabel || stateLabel)}</span>
        </button>
      `;
    }).join('');
    this.dom.citySceneHotspots.innerHTML = hotspotMarkup;

    if (this.dom.cityServiceChips) {
      this.dom.cityServiceChips.innerHTML = Object.values(cityState.services || {}).map((service) => `
        <button
          class="city-service-chip${service.available ? ' is-available' : ' is-locked'}${this.currentView?.serviceId === service.id ? ' is-active' : ''}"
          data-action="open-service"
          data-id="${service.id}"
        >${escapeHtml(service.label)}</button>
      `).join('');
    }
  }

  renderPanel() {
    const cityState = ensureSettlementCityState(this.currentSettlement);
    const target = this.getPanelBodyEl();
    if (!target || !cityState) return;

    if (this.currentView?.type === 'service' && this.currentView.serviceId) {
      if (!canUseCityService(this.currentSettlement, this.currentView.serviceId)) {
        this.renderLockedService(this.currentView.serviceId);
        return;
      }
      if (this.currentView.serviceId === CITY_SERVICE.TRADE) {
        this.renderTrade();
        return;
      }
      if (this.currentView.serviceId === CITY_SERVICE.RECRUIT) {
        this.renderRecruit();
        return;
      }
      if (this.currentView.serviceId === CITY_SERVICE.CONTRACTS) {
        this.renderContracts();
        return;
      }
      if (this.currentView.serviceId === CITY_SERVICE.DIPLOMACY) {
        this.renderDiplomacy();
        return;
      }
      if (this.currentView.serviceId === CITY_SERVICE.HEALING) {
        this.renderHealing();
        return;
      }
      if (this.currentView.serviceId === CITY_SERVICE.TAX) {
        this.renderTaxPanel();
        return;
      }
    }

    if (this.currentView?.type === 'area' && this.currentView.parcelId) {
      this.renderAreaMenu(this.currentView.parcelId);
      return;
    }
    if (this.currentView?.type === 'locked' && this.currentView.parcelId) {
      this.renderLockedParcel(this.currentView.parcelId);
      return;
    }
    if (this.currentView?.type === 'building' && this.currentView.parcelId) {
      this.renderBuildingInfo(this.currentView.parcelId, this.currentView.buildingId);
      return;
    }
    this.renderOverview();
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
    if (!this.state?.factions || !factionId) return false;
    const cfg = this.state?.tuning?.DIPLOMACY_ACTIONS || CONST.DIPLOMACY_ACTIONS;
    if (action === 'truce') {
      return this.state?.diplomacyOps?.buyTruce
        ? Boolean(this.state.diplomacyOps.buyTruce({ factions: this.state.factions, targetFactionId: factionId, party: this.party, cfg }))
        : false;
    }
    if (action === 'improve') {
      return this.state?.diplomacyOps?.improveRelations
        ? Boolean(this.state.diplomacyOps.improveRelations({ factions: this.state.factions, targetFactionId: factionId, party: this.party, cfg }))
        : false;
    }
    if (action === 'war') {
      return this.state?.diplomacyOps?.declareWar
        ? Boolean(this.state.diplomacyOps.declareWar({ factions: this.state.factions, targetFactionId: factionId, cfg }))
        : false;
    }
    return false;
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
