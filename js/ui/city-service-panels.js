import * as CONST from '../constants.js';
import { listAvailableRecruitOffers } from '../systems/recruitment.js';
import { getRecruitClassLabel } from './recruit-info-model.js';
import { formatCityNumber, getCityPopulationInfo } from './city-info-model.js';
import { getRecordedBuildingServices, getInfrastructureStatusRows } from './city-service-info.js';
import { getPlayerStanceToFaction, canBuyTruce } from '../systems/diplomacy.js';
import { CITY_SERVICE_LABELS, getCityBuildingDef } from '../data/city-building-catalog.js';
import { CITY_AREA_FILL_LABELS, canPlayerManageSettlement, ensureSettlementCityState, getCityServiceRequirementText, listBuildOptionsForParcel } from '../systems/city-state.js';

export function escapeHtml(value) {
  return String(value ?? '')
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;');
}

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

export function renderLockedService(serviceId) {
    this.setPanelChrome(
      CITY_SERVICE_LABELS[serviceId] || serviceId,
      '',
      `
        <div class="text-sm opacity-80">Bu servis sert kilitli. Gerekli bina olmadan acilamaz.</div>
        <div class="text-sm opacity-70 mt-2">Gerekli bina: ${escapeHtml(getCityServiceRequirementText(serviceId))}</div>
        <div class="city-panel-actions">
          <button class="action-btn btn-gold text-xs" data-action="show-overview">Genel Bakis</button>
        </div>
      `,
    );
}

export function renderRecruit() {
    const pool = listAvailableRecruitOffers(this.currentRecruitPool, this.party?.roster);
    if (!pool.length) {
      this.setPanelChrome('Askeri Alan', '', '<div class="text-sm opacity-80">Bu yerlesimde kiralanabilir birlik yok.</div>');
      return;
    }

    this.setPanelChrome(
      'Askeri Alan',
      '<div class="city-panel-meta-line">Servis: Asker Toplama</div>',
      pool.map((unit) => {
        const canHire = this.recruitmentSystem.canHire(this.party?.gold || 0, unit);
        return `
          <div class="frame-dark p-3 mb-2 flex items-center justify-between gap-2">
            <div>
              <div class="font-bold text-sm">${escapeHtml(unit.label || unit.name)}</div>
                  <div class="text-xs opacity-80">Sınıf: ${escapeHtml(getRecruitClassLabel(unit.class))} - Maliyet: ${formatCityNumber(unit.cost)}g</div>
            </div>
            <button class="action-btn ${canHire ? 'btn-gold' : 'btn-dark'} text-xs" data-action="hire" data-id="${escapeHtml(unit.uid)}" ${canHire ? '' : 'disabled'}>Kirala</button>
          </div>
        `;
      }).join(''),
    );
}

export function renderTrade() {
    const market = this.currentMarket;
    const items = CONST.TRADE_ITEMS || [];
    if (!market || !items.length) {
      this.setPanelChrome('Pazar ve Ticaret Alani', '', '<div class="text-sm opacity-80">Pazar verisi yok.</div>');
      return;
    }

    const tradeContext = this.getTradePriceOptions?.(this.currentSettlement);
    const day = Number(tradeContext?.day ?? this.state?.day ?? 1);
    const settlementKey = tradeContext?.settlementKey ?? this.currentSettlement?.id ?? `${this.currentSettlement?.tx},${this.currentSettlement?.ty}`;
    const activeOpportunity = this.state?.marketOpportunities?.[settlementKey];
    const opportunityDaysLeft = activeOpportunity
      ? Math.max(0, Number(activeOpportunity.expiresDay ?? day) - day)
      : 0;

    this.setPanelChrome(
      'Pazar ve Ticaret Alani',
      '<div class="city-panel-meta-line">Servis: Ticaret</div>',
      items.map((item) => {
        const stock = Math.max(0, Math.floor(market.stocks?.[item.id] ?? 0));
        const priceOpts = tradeContext || {
          day,
          settlementKey,
          marketOpportunities: this.state?.marketOpportunities,
          tuning: this.state?.tuning,
          factions: this.state?.factions,
          playerFactionId: 'player',
          ownerFactionId: this.currentSettlement?.ownerFactionId || this.currentSettlement?.owner || null,
          diplomacyCfg: this.state?.tuning?.DIPLOMACY_ACTIONS || CONST.DIPLOMACY_ACTIONS,
          diplomacyRelations: CONST.DIPLOMACY_RELATIONS,
          worldEvents: this.state?.events?.activeEvents || [],
          eventsCfg: this.state?.tuning?.EVENTS || CONST.EVENTS,
        };
        const buyPrice = this.tradeSystem.getPrice(this.currentSettlement, market, item.id, 'buy', priceOpts);
        const sellPrice = this.tradeSystem.getPrice(this.currentSettlement, market, item.id, 'sell', priceOpts);
        const buyValid = Number.isSafeInteger(buyPrice) && buyPrice > 0;
        const sellValid = Number.isSafeInteger(sellPrice) && sellPrice > 0;
        const invQty = Math.max(0, Math.floor((this.party?.inventory?.items || []).find((entry) => entry.id === item.id)?.qty ?? 0));
        const hasOpportunity = activeOpportunity && activeOpportunity.itemId === item.id && opportunityDaysLeft > 0;
        return `
          <div class="frame-dark p-3 mb-2">
            <div class="flex items-center justify-between gap-2">
              <div>
                <div class="font-bold text-sm">${escapeHtml(item.name)}</div>
                <div class="text-xs opacity-80">Stok: ${stock} - Envanter: ${invQty} - Al: ${buyValid ? buyPrice + 'g' : '—'} - Sat: ${sellValid ? sellPrice + 'g' : '—'}</div>
                ${hasOpportunity ? `<div class="text-xs text-amber-300">Firsat: +%${Math.round(activeOpportunity.bonusPct)} (${opportunityDaysLeft} gun)</div>` : ''}
              </div>
              <div class="flex items-center gap-2">
                <input data-qty-for="${item.id}" type="number" value="1" min="1" class="select-dark text-xs w-16" />
                <button class="action-btn btn-gold text-xs" data-action="buy" data-id="${item.id}" ${buyValid ? '' : 'disabled'}>Al</button>
                <button class="action-btn btn-dark text-xs" data-action="sell" data-id="${item.id}" ${sellValid ? '' : 'disabled'}>Sat</button>
              </div>
            </div>
          </div>
        `;
      }).join(''),
    );
}

export function renderContracts() {
    const offers = Array.isArray(this.currentContracts) ? this.currentContracts : [];
    const activeContracts = Array.isArray(this.party?.contracts) ? this.party.contracts : [];
    const acceptedIds = new Set(activeContracts.map((contract) => contract.id));

    this.setPanelChrome(
      'Hanlar ve Kervan Alani',
      '<div class="city-panel-meta-line">Servis: Han Isleri</div>',
      `
        <div class="text-xs opacity-75 mb-2">Pano Kontratlari</div>
        ${offers.map((contract) => {
          const accepted = acceptedIds.has(contract.id);
          const label = this.describeContract(contract);
          return `
            <div class="frame-dark p-3 mb-2 flex items-center justify-between gap-2">
              <div>
                <div class="font-bold text-sm">${escapeHtml(label.title)}</div>
                <div class="text-xs opacity-80">${escapeHtml(label.desc)}</div>
                <div class="text-[11px] opacity-70">${this.contractTypeBadge(contract)}</div>
              </div>
              <button class="action-btn ${accepted ? 'btn-dark' : 'btn-gold'} text-xs" data-action="accept-contract" data-id="${contract.id}" ${accepted ? 'disabled' : ''}>${accepted ? 'Accepted' : 'Accept'}</button>
            </div>
          `;
        }).join('') || '<div class="text-sm opacity-80 mb-3">Bugun icin kontrat bulunmuyor.</div>'}
        <div class="text-xs opacity-75 mt-4 mb-2">Kabul Edilenler</div>
        ${activeContracts.map((contract) => {
          const ready = Boolean(contract.completed);
          const label = this.describeContract(contract);
          return `
            <div class="frame-dark p-3 mb-2 flex items-center justify-between gap-2">
              <div>
                <div class="font-bold text-sm">${escapeHtml(label.title)}</div>
                <div class="text-xs opacity-80">${escapeHtml(this.contractProgressText(contract))} - Odul: ${contract.rewardGold}g, ${contract.rewardRenown} renown</div>
              </div>
              <button class="action-btn ${ready ? 'btn-gold' : 'btn-dark'} text-xs" data-action="claim-contract" data-id="${contract.id}" ${ready ? '' : 'disabled'}>${ready ? 'Teslim Al' : 'Devam Ediyor'}</button>
            </div>
          `;
        }).join('') || '<div class="text-sm opacity-80">Aktif kontrat yok.</div>'}
      `,
    );
}

export function renderDiplomacy() {
    const factions = Array.isArray(CONST.FACTIONS) ? CONST.FACTIONS.filter((faction) => faction?.id && faction.id !== 'bandit') : [];
    if (!factions.length) {
      this.setPanelChrome('Reisulkuttab Dairesi', '', '<div class="text-sm opacity-80">Faction data unavailable.</div>');
      return;
    }

    const cfg = this.state?.tuning?.DIPLOMACY_ACTIONS || CONST.DIPLOMACY_ACTIONS;
    this.setPanelChrome(
      'Reisulkuttab Dairesi',
      '<div class="city-panel-meta-line">Servis: Diplomasi ve Yazisma</div>',
      factions.map((faction) => {
        const stanceData = getPlayerStanceToFaction(this.state?.factions, faction.id, CONST.DIPLOMACY_RELATIONS);
        const truceEnabled = canBuyTruce({ factions: this.state?.factions, targetFactionId: faction.id, party: this.party, cfg });
        const canImprove = stanceData.stance === 'NEUTRAL' || stanceData.stance === 'WAR';
        const canWar = stanceData.stance === 'NEUTRAL' || stanceData.stance === 'ALLY';
        return `
          <div class="frame-dark p-3 mb-2 flex items-center justify-between gap-2">
            <div>
              <div class="font-bold text-sm">${escapeHtml(faction.name)}</div>
              <div class="text-xs opacity-80">Relation: ${stanceData.relation} - Stance: ${escapeHtml(stanceData.stance)}</div>
            </div>
            <div class="flex items-center gap-2">
              <button class="action-btn btn-dark text-xs" data-action="diplomacy-truce" data-id="${faction.id}" ${truceEnabled ? '' : 'disabled'}>Ateskes (${cfg.TRUCE_COST_GOLD}g)</button>
              <button class="action-btn btn-gold text-xs" data-action="diplomacy-improve" data-id="${faction.id}" ${canImprove ? '' : 'disabled'}>Iyilestir (${cfg.IMPROVE_RELATION_COST_GOLD}g)</button>
              <button class="action-btn btn-dark text-xs" data-action="diplomacy-war" data-id="${faction.id}" ${canWar ? '' : 'disabled'}>Savas Ilan Et</button>
            </div>
          </div>
        `;
      }).join(''),
    );
}

export function renderHealing() {
    const actualWounded = !this.state?.battle && Array.isArray(this.party?.roster)
      ? this.party.roster.filter(unit => unit?.status === 'wounded' && unit.id != null && String(unit.id).trim() &&
        Number.isFinite(unit.hp) && Number.isFinite(unit.maxHp) && unit.maxHp > 0 && unit.hp >= 0)
      : [];
    this.setPanelChrome(
      'Saglik Alani',
      '<div class="city-panel-meta-line">Servis: Saglik ve Iyilestirme</div>',
      actualWounded.length
        ? actualWounded.map((unit, index) => {
          const missing = Math.max(0, Number(unit.maxHp ?? 0) - Number(unit.hp ?? 0));
          const cost = Math.max(0, Math.ceil(missing * 0.2));
          return `
            <div class="frame-dark p-3 mb-2 flex items-center justify-between gap-2">
              <div>
                <div class="font-bold text-sm">${escapeHtml(unit.name || `Birim ${index + 1}`)}</div>
                <div class="text-xs opacity-80">HP ${Math.floor(Number(unit.hp ?? 0))}/${Math.floor(Number(unit.maxHp ?? 1))} - Maliyet: ${cost}g</div>
              </div>
              <button class="action-btn btn-gold text-xs" data-action="heal-unit" data-id="${escapeHtml(unit.id)}">İyileştir</button>
            </div>
          `;
        }).join('')
        : '<div class="text-sm opacity-80">Iyilestirilecek yarali birlik yok.</div>',
    );
}

export function renderTaxPanel() {
    const settlement = this.currentSettlement || {};
    const populationInfo = getCityPopulationInfo(settlement);
    this.setPanelChrome(
      'Defterhane-i Amire',
      '<div class="city-panel-meta-line">Servis: Vergi ve Idare</div>',
      `
        <div class="city-overview-section">
          <div class="city-overview-row"><span>Vergi oranı</span><strong>${formatCityNumber(settlement.taxRate, { percent: true })}</strong></div>
          <div class="city-overview-row"><span>Kayıtlı nüfus</span><strong>${formatCityNumber(populationInfo.population)}</strong></div>
          <div class="city-overview-row"><span>Kayıtlı garnizon</span><strong>${formatCityNumber(populationInfo.garrison)}</strong></div>
        </div>
        <div class="text-sm opacity-80">
          Nüfus ve garnizon ayrı kayıtlardır. Sivil nüfus, meslek ve mahalle dağılımları hesaplanmış değildir. Bu ekran salt bilgi sunar.
        </div>
      `,
    );
}
