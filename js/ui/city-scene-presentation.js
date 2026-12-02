import { formatCityNumber, getSettlementTypeLabel, getCityPopulationInfo } from './city-info-model.js';
import { getCitySceneDef } from '../data/city-scene-defs.js';
import { resolveCityHotspotRect } from '../systems/city-layout-validation.js';
import { CITY_SERVICE, CITY_SERVICE_LABELS, getCityBuildingDef } from '../data/city-building-catalog.js';
import { CITY_AREA_FILL_LABELS, CITY_PARCEL_STATE, canUseCityService, ensureSettlementCityState } from '../systems/city-state.js';
import { renderOverview, renderAreaMenu, renderBuildingInfo, renderLockedParcel, renderLockedService, renderRecruit, renderTrade, renderContracts, renderDiplomacy, renderHealing, renderTaxPanel, escapeHtml } from './city-service-panels.js';

export function renderHeader() {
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

export function renderScene() {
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

export function renderPanel() {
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
