import * as CONST from '../constants.js';
import { listAvailableRecruitOffers } from '../systems/recruitment.js';
import { constructBuildingOnParcel } from '../systems/city-state.js';

export function bind(dom) {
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

export function applyDiplomacyAction(action, factionId) {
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
