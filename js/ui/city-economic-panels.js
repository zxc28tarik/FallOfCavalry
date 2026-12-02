import * as CONST from '../constants.js';
import { listAvailableRecruitOffers } from '../systems/recruitment.js';
import { getRecruitClassLabel } from './recruit-info-model.js';
import { formatCityNumber, getCityPopulationInfo } from './city-info-model.js';
import { getPlayerStanceToFaction, canBuyTruce } from '../systems/diplomacy.js';
import { CITY_SERVICE_LABELS } from '../data/city-building-catalog.js';
import { getCityServiceRequirementText } from '../systems/city-state.js';
import { escapeHtml } from './city-panel-html.js';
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
