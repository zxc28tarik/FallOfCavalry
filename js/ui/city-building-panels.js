import * as CONST from '../constants.js';
import { getRecordedBuildingServices, getInfrastructureStatusRows } from './city-service-info.js';
import { CITY_SERVICE_LABELS, getCityBuildingDef } from '../data/city-building-catalog.js';
import { CITY_AREA_FILL_LABELS, canPlayerManageSettlement, ensureSettlementCityState, getCityServiceRequirementText, listBuildOptionsForParcel } from '../systems/city-state.js';
import { escapeHtml } from './city-panel-html.js';
export function renderOverview() {
    const cityState = ensureSettlementCityState(this.currentSettlement);
    const availableServices = Object.values(cityState.services || {}).filter((service) => service.available);
    const infrastructureRows = getInfrastructureStatusRows(cityState.infrastructure);
    const infrastructureStatus = { recorded: 'Kayıtlı', 'not-recorded': 'Kurulum kaydı yok', unknown: 'Bilinmiyor' };
    const buildable = (cityState.parcels || []).filter((parcel) => !parcel.buildDisabled && listBuildOptionsForParcel(this.currentSettlement, parcel.id).length > 0).length;
    const ownership = canPlayerManageSettlement(this.currentSettlement, this.party?.factionId || CONST.FACTION.ID.PLAYER);
    this.setPanelChrome(
      'Şehir bilgileri',
      this.state?.devMode ? `<div class="city-panel-meta-line">Tema: ${escapeHtml(cityState.sceneTheme || '-')}</div>
       <div class="city-panel-meta-line">Art set: ${escapeHtml(cityState.artSetKey || '-')}</div>` : '',
      `
        <div class="city-overview-grid">
          <div class="city-overview-card">
            <div class="city-overview-card__label">Aktif Servisler</div>
            <div class="city-overview-card__value">${availableServices.length}</div>
            <div class="city-overview-card__sub">${availableServices.map((service) => escapeHtml(service.label)).join(', ') || 'Yok'}</div>
          </div>
          <div class="city-overview-card">
            <div class="city-overview-card__label">Geliştirilebilir alan</div>
            <div class="city-overview-card__value">${ownership ? buildable : '—'}</div>
            <div class="city-overview-card__sub">${ownership ? 'Alanlara yeni bina eklenebilir.' : 'Sadece kendi sehrinde gelisim yapabilirsin.'}</div>
          </div>
        </div>
        <div class="city-overview-section">
          <div class="city-overview-section__title">Yönetim yetkisi</div>
          <div class="text-sm opacity-80">${ownership ? 'Bu şehirde mevcut bina geliştirme yetkin var.' : 'Bina geliştirme yetkin yok.'}</div>
        </div>
        <div class="city-overview-section">
          <div class="city-overview-section__title">Servis Kilitleri</div>
          ${Object.values(cityState.services || []).map((service) => `
            <div class="city-overview-row">
              <span>${escapeHtml(service.label)}</span>
              <strong>${service.available ? 'Açık · ' + escapeHtml((service.sourceBuildingIds || []).map(id => getCityBuildingDef(id)?.name || id).join(', ')) : `Gerekli: ${escapeHtml(getCityServiceRequirementText(service.id))}`}</strong>
            </div>
          `).join('')}
        </div>
        <div class="city-overview-section">
          <div class="city-overview-section__title">Sehir Kethudasi</div>
          <div class="text-sm opacity-80">
            Şehir altyapısı ayrı yönetilir. Aşağıdaki durumlar mevcut kurulum kayıtlarını gösterir; hizmet kalitesi ölçümü değildir.
          </div>
          ${infrastructureRows.map(row => `
            <div class="city-overview-row"><span>${escapeHtml(row.name)}</span><strong>${infrastructureStatus[row.status]}</strong></div>
          `).join('')}
        </div>
        <div class="city-overview-section">
          <div class="city-overview-section__title">Yapman gereken</div>
          <div class="text-sm opacity-80">
            Bir alana tikla. Sag panelde o bolgenin binalari, servisleri ve gelisim secenekleri acilir.
          </div>
        </div>
      `,
    );
}

export function renderAreaMenu(parcelId) {
    const cityState = ensureSettlementCityState(this.currentSettlement);
    const parcel = cityState.parcels.find((entry) => entry.id === parcelId);
    if (!parcel) {
      this.currentView = { type: 'overview', serviceId: null, parcelId: null, buildingId: null };
      this.renderOverview();
      return;
    }

    const ownership = canPlayerManageSettlement(this.currentSettlement, this.party?.factionId || CONST.FACTION.ID.PLAYER);
    const options = listBuildOptionsForParcel(this.currentSettlement, parcelId);
    const present = new Set(parcel.buildingIds || []);
    const available = new Set(options.map(option => option.id));
    const pool = (parcel.allowedBuildingIds || []).filter(id => !present.has(id));
    const unavailable = pool.filter(id => !available.has(id))
      .map(id => getCityBuildingDef(id)?.name).filter(Boolean);
    const visualCapacity = Number.isFinite(parcel.maxVisibleBuildings) ? parcel.maxVisibleBuildings : null;

    const buildingRows = (parcel.buildingIds || []).map((buildingId) => {
      const def = getCityBuildingDef(buildingId);
      if (!def) return '';
      const serviceButtons = getRecordedBuildingServices(cityState, parcel.id, buildingId)
        .map((serviceId) => `
          <button class="action-btn btn-gold text-xs" data-action="open-service" data-id="${serviceId}" data-parcel-id="${escapeHtml(parcel.id)}">
            ${escapeHtml(CITY_SERVICE_LABELS[serviceId] || serviceId)}
          </button>
        `)
        .join('');
      return `
        <div class="frame-dark p-3 mb-2">
          <div class="flex items-start justify-between gap-3">
            <div>
              <div class="font-bold text-sm">${escapeHtml(def.name)}</div>
              <div class="text-xs opacity-75">Kategori: ${escapeHtml(def.category)}</div>
            </div>
            <div class="flex items-center gap-2">
              <button class="action-btn btn-dark text-xs" data-action="open-building" data-id="${escapeHtml(def.id)}" data-parcel-id="${escapeHtml(parcel.id)}">Detay</button>
              ${serviceButtons}
            </div>
          </div>
        </div>
      `;
    }).join('');

    const buildRows = !ownership || !options.length
      ? ''
      : `
        <div class="city-overview-section">
          <div class="city-overview-section__title">Gelistirme Secenekleri</div>
          ${options.map((option) => {
            const affordable = Number(this.party?.gold ?? 0) >= Number(option.buildCostGold || 0);
            return `
              <div class="frame-dark p-3 mb-2 flex items-start justify-between gap-3">
                <div>
                  <div class="font-bold text-sm">${escapeHtml(option.name)}</div>
                  <div class="text-xs opacity-75">Maliyet: ${Number(option.buildCostGold || 0)}g</div>
                  <div class="text-xs opacity-70">Amaçlanan fayda: ${escapeHtml((option.bonuses || []).join(', ') || '—')}</div>
                  <div class="text-xs opacity-70">Olası bedel: ${escapeHtml((option.penalties || []).join(', ') || '—')}</div>
                </div>
                <button
                  class="action-btn ${affordable ? 'btn-gold' : 'btn-dark'} text-xs"
                  data-action="build-construct"
                  data-id="${option.id}"
                  data-parcel-id="${escapeHtml(parcel.id)}"
                  ${affordable ? '' : 'disabled'}
                >Ekle</button>
              </div>
            `;
          }).join('')}
        </div>
      `;

    this.setPanelChrome(
      parcel.label,
      `<div class="city-panel-meta-line">Alan tipi: ${escapeHtml(parcel.areaType || 'alan')}</div>
       <div class="city-panel-meta-line">Doluluk: ${escapeHtml(CITY_AREA_FILL_LABELS[parcel.fill] || parcel.fillLabel || 'Bos')}</div>
       <div class="city-panel-meta-line">Mevcut yapı: ${present.size}${visualCapacity === null ? '' : ` · Tam görünüm: ${visualCapacity}`}</div>`,
      `
        <div class="city-overview-section">
          <div class="city-overview-section__title">Bolge Ozeti</div>
          <div class="text-sm opacity-80">${escapeHtml((parcel.notes || []).join(' ') || 'Bu alan icin ek not yok.')}</div>
        </div>
        <div class="city-overview-section">
          <div class="city-overview-section__title">Mevcut Binalar</div>
          ${buildingRows || '<div class="text-sm opacity-70">Bu alan henuz bos.</div>'}
        </div>
        ${!ownership && options.length ? '<div class="text-xs opacity-70">Bu sehir sana ait olmadigi icin gelisim yapamazsin.</div>' : ''}
        ${buildRows}
        ${unavailable.length ? `<div class="city-overview-section"><div class="city-overview-section__title">Şu anda eklenemeyen yapılar</div><div class="text-sm opacity-75">${escapeHtml(unavailable.join(', '))}</div></div>` : ''}
        <div class="city-panel-actions">
          <button class="action-btn btn-dark text-xs" data-action="show-overview">Genel Bakis</button>
        </div>
      `,
    );
}

export function renderBuildingInfo(parcelId, buildingId = this.currentView?.buildingId) {
    const cityState = ensureSettlementCityState(this.currentSettlement);
    const parcel = cityState.parcels.find((entry) => entry.id === parcelId);
    const resolvedBuildingId = buildingId || parcel?.currentBuildingId || parcel?.buildingIds?.[0] || null;
    const def = getCityBuildingDef(resolvedBuildingId);
    if (!parcel || !def || !(parcel.buildingIds || []).includes(resolvedBuildingId)) {
      this.currentView = { type: 'overview', serviceId: null, parcelId: null, buildingId: null };
      this.renderOverview();
      return;
    }

    const serviceButtons = getRecordedBuildingServices(cityState, parcel.id, resolvedBuildingId).map((serviceId) => `
      <button class="action-btn btn-gold text-xs" data-action="open-service" data-id="${serviceId}" data-parcel-id="${escapeHtml(parcel.id)}">
        ${escapeHtml(CITY_SERVICE_LABELS[serviceId] || serviceId)}
      </button>
    `).join('');

    this.setPanelChrome(
      def.name,
      `<div class="city-panel-meta-line">${escapeHtml(parcel.label)}</div>`,
      `
        <div class="city-overview-section">
          <div class="city-overview-section__title">Bina Kimligi</div>
          <div class="text-sm opacity-85">Kategori: ${escapeHtml(def.category)}</div>
          <div class="text-sm opacity-85">Erisim: ${escapeHtml(def.accessType)}</div>
        </div>
        <div class="city-overview-section">
          <div class="city-overview-section__title">Katalog: amaçlanan faydalar</div>
          ${(def.bonuses || []).map((bonus) => `<div class="city-overview-row"><span>+</span><strong>${escapeHtml(bonus)}</strong></div>`).join('') || '<div class="text-sm opacity-70">Kayit yok.</div>'}
        </div>
        <div class="city-overview-section">
          <div class="city-overview-section__title">Katalog: olası bedeller</div>
          ${(def.penalties || []).map((penalty) => `<div class="city-overview-row"><span>-</span><strong>${escapeHtml(penalty)}</strong></div>`).join('') || '<div class="text-sm opacity-70">Yok.</div>'}
        </div>
        <div class="city-panel-actions">
          <button class="action-btn btn-dark text-xs" data-action="open-area" data-id="${escapeHtml(parcel.id)}">Alana Don</button>
          <button class="action-btn btn-gold text-xs" data-action="show-overview">Genel Bakis</button>
          ${serviceButtons}
        </div>
      `,
    );
}

export function renderLockedParcel(parcelId) {
    const cityState = ensureSettlementCityState(this.currentSettlement);
    const parcel = cityState.parcels.find((entry) => entry.id === parcelId);
    this.setPanelChrome(
      parcel?.label || 'Kilitli Alan',
      '',
      `
        <div class="city-overview-section">
          <div class="text-sm opacity-85">Bu alan henuz aktif degil.</div>
          <div class="text-sm opacity-70 mt-2">${escapeHtml((parcel?.notes || []).join(' ') || 'Sehir seviyesi veya ozel rol gerektirir.')}</div>
        </div>
        <div class="city-panel-actions">
          <button class="action-btn btn-gold text-xs" data-action="show-overview">Genel Bakis</button>
        </div>
      `,
    );
}

export function renderBuildPanel(parcelId) {
    const cityState = ensureSettlementCityState(this.currentSettlement);
    const parcel = cityState.parcels.find((entry) => entry.id === parcelId);
    const options = listBuildOptionsForParcel(this.currentSettlement, parcelId);
    const ownership = canPlayerManageSettlement(this.currentSettlement, this.party?.factionId || CONST.FACTION.ID.PLAYER);

    const body = !ownership
      ? `
        <div class="text-sm opacity-80">Bu sehir sana ait degil. Gelisim sadece sahip olunan sehirlerde acilir.</div>
        <div class="city-panel-actions">
          <button class="action-btn btn-gold text-xs" data-action="show-overview">Genel Bakis</button>
        </div>
      `
      : !options.length
        ? `
          <div class="text-sm opacity-80">Bu alana uygun aktif gelisim secenegi yok.</div>
          <div class="city-panel-actions">
            <button class="action-btn btn-gold text-xs" data-action="show-overview">Genel Bakis</button>
          </div>
        `
        : options.map((option) => {
          const affordable = Number(this.party?.gold ?? 0) >= Number(option.buildCostGold || 0);
          return `
            <div class="frame-dark p-3 mb-2">
              <div class="flex items-start justify-between gap-3">
                <div>
                  <div class="font-bold text-sm">${escapeHtml(option.name)}</div>
                  <div class="text-xs opacity-80">Maliyet: ${Number(option.buildCostGold || 0)}g · Min tier: ${Number(option.minTier || 1)}</div>
                  <div class="text-xs opacity-70 mt-1">Amaçlanan fayda: ${escapeHtml((option.bonuses || []).join(', ') || '—')}</div>
                  <div class="text-xs opacity-70">Olası bedel: ${escapeHtml((option.penalties || []).join(', ') || '—')}</div>
                </div>
                <button
                  class="action-btn ${affordable ? 'btn-gold' : 'btn-dark'} text-xs"
                  data-action="build-construct"
                  data-id="${option.id}"
                  data-parcel-id="${escapeHtml(parcelId)}"
                  ${affordable ? '' : 'disabled'}
                >Gelisitir</button>
              </div>
            </div>
          `;
        }).join('');

    this.setPanelChrome(
      parcel?.label || 'Bos Alan',
      `<div class="city-panel-meta-line">Kalan altin: ${Math.floor(Number(this.party?.gold ?? 0))}</div>`,
      body,
    );
}
