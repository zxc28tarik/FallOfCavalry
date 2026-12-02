import * as CONST from '../constants.js';
import * as capacitySystem from '../systems/capacity.js';

export function getSettlementTier(settlement) {
    const type = String(settlement?.type || '').toLowerCase();
    if (type.includes('city') || type.includes('castle')) return 3;
    if (type.includes('town')) return 2;
    return 1;
}

export function getSettlementOpportunityKey(settlement) {
    if (!settlement || typeof settlement !== 'object') return null;
    if (settlement.id !== null && settlement.id !== undefined && String(settlement.id).trim()) return String(settlement.id);
    if (Number.isFinite(settlement.tx) && Number.isFinite(settlement.ty)) return `${settlement.tx},${settlement.ty}`;
    if (Number.isFinite(settlement.x) && Number.isFinite(settlement.y)) {
      const tx = Math.floor(settlement.x / CONST.WORLD.TILE_SIZE);
      const ty = Math.floor(settlement.y / CONST.WORLD.TILE_SIZE);
      return `${tx},${ty}`;
    }
    return null;
}

export function ensureTradeRoutes() {
    if (!Array.isArray(this.state.tradeRoutes)) {
      const seen = new Set();
      const settlements = (this.state?.map?.settlements || []).filter(settlement => {
        if (settlement?.id == null || !String(settlement.id).trim() || seen.has(String(settlement.id))) return false;
        seen.add(String(settlement.id));
        return true;
      });
      this.state.tradeRoutes = [];
      for (let i = 0; i < settlements.length - 1; i += 1) {
        this.state.tradeRoutes.push({
          id: `route:${settlements[i].id}:${settlements[i + 1].id}`,
          fromCityId: settlements[i].id,
          toCityId: settlements[i + 1].id,
          quality: 1,
          damage: 0,
        });
      }
    }
    return this.state.tradeRoutes;
}

export function improveTradeRoute(routeId, amount = 1) {
    if (!Number.isFinite(amount) || amount <= 0) return false;
    const route = this.ensureTradeRoutes().find((entry) => entry?.id === routeId);
    if (!route) return false;
    const quality = Number(route.quality ?? 1) + amount;
    const damage = Number(route.damage ?? 0);
    if (!Number.isFinite(quality) || !Number.isFinite(damage)) return false;
    route.quality = Math.max(0, quality);
    route.damage = Math.max(0, damage - amount);
    route.status = route.damage > 0 ? 'damaged' : 'open';
    return true;
}

export function damageTradeRoute(routeId, amount = 1) {
    if (!Number.isFinite(amount) || amount <= 0) return false;
    const route = this.ensureTradeRoutes().find((entry) => entry?.id === routeId);
    if (!route) return false;
    const damage = Number(route.damage ?? 0) + amount;
    if (!Number.isFinite(damage)) return false;
    route.damage = Math.max(0, damage);
    route.status = 'damaged';
    return true;
}

export function pickQuestTargetRoute(rule, context = {}) {
    const routes = this.ensureTradeRoutes();
    if (!routes.length) return null;
    if (rule === 'route_connected_to_target_city' && context.targetCityId != null) {
      const route = routes.find(entry => entry && [entry.fromCityId, entry.toCityId].some(id => id != null && String(id) === String(context.targetCityId)));
      return route?.id || null;
    }
    if (rule === 'route_with_recent_loss') {
      const route = routes.find((entry) => entry?.recentLoss || Number(entry?.damage ?? 0) > 0);
      return route?.id || routes[0]?.id || null;
    }
    return routes[0]?.id || null;
}

export function cleanupExpiredMarketOpportunities(day = this.state?.day) {
    if (!this.state) return;
    if (!this.state.marketOpportunities || typeof this.state.marketOpportunities !== 'object') {
      this.state.marketOpportunities = {};
      return;
    }
    const nowDay = Number(day ?? 1);
    Object.keys(this.state.marketOpportunities).forEach((key) => {
      const opportunity = this.state.marketOpportunities[key];
      if (!opportunity || !Number.isFinite(opportunity.expiresDay) || nowDay > Number(opportunity.expiresDay)) {
        delete this.state.marketOpportunities[key];
      }
    });
}

export function getActiveSettlementForCity() {
    const settlements = this.state?.map?.settlements || [];
    const px = this.game?.playerParty?.x ?? 0;
    const py = this.game?.playerParty?.y ?? 0;
    let nearest = settlements[0] || null;
    let nearestDist = Number.POSITIVE_INFINITY;
    for (const s of settlements) {
      if (s && !s.ownerFactionId && s.owner) s.ownerFactionId = s.owner;
      const dx = (s?.x ?? 0) - px;
      const dy = (s?.y ?? 0) - py;
      const dist = Math.hypot(dx, dy);
      if (dist < nearestDist) {
        nearestDist = dist;
        nearest = s;
      }
    }
    return nearest || null;
}

export function ensureInventoryModel() {
    const playerParty = this.game?.playerParty;
    if (!playerParty) return;
    const inv = playerParty.inventory;
    if (!inv || typeof inv !== 'object') {
      playerParty.inventory = { items: [], capacity: null };
      return;
    }

    if (!Array.isArray(inv.items)) {
      const itemCatalog = this.itemCatalog;
      const mapped = [];
      Object.entries(inv).forEach(([id, qty]) => {
        if (id === 'items' || id === 'capacity' || id === 'gold') return;
        if (!Number.isFinite(qty) || qty <= 0) return;
        const normalizedId = this.normalizeCatalogItemId(id);
        const cat = itemCatalog.find((i) => i.id === normalizedId);
        mapped.push({ id: normalizedId, name: cat?.name || normalizedId, qty: Math.floor(qty), unitValue: cat?.unitValue ?? cat?.baseBuy ?? 1 });
      });
      playerParty.inventory = {
        items: mapped,
        capacity: Number.isFinite(inv.capacity) ? inv.capacity : null,
      };
    }

    if (!Number.isFinite(playerParty.inventory.capacity)) playerParty.inventory.capacity = null;
    playerParty.inventory.items.forEach((item) => {
      const normalizedId = this.normalizeCatalogItemId(item?.id);
      if (normalizedId && normalizedId !== item.id) {
        item.id = normalizedId;
        item.name = this.getItemName(normalizedId);
      }
    });
}

export function getItemName(itemId) {
    const normalizedId = this.normalizeCatalogItemId(itemId);
    return (this.itemCatalog).find((item) => item.id === normalizedId)?.name || normalizedId;
}

export function getItemQty(itemId) {
    this.ensureInventoryModel();
    const normalizedId = this.normalizeCatalogItemId(itemId);
    if (!normalizedId) return 0;
    const item = (this.game?.playerParty?.inventory?.items || []).find((entry) => entry.id === normalizedId);
    return Math.max(0, Math.floor(item?.qty ?? 0));
}

export function addItem(itemId, name, qty = 1, unitValue = null) {
    if (!Number.isSafeInteger(qty) || qty <= 0) return false;
    this.ensureInventoryModel();
    const playerParty = this.game?.playerParty;
    const normalizedId = this.normalizeCatalogItemId(itemId);
    if (!normalizedId || !Number.isFinite(qty) || qty <= 0 || !playerParty?.inventory?.items) return false;
    const itemCatalog = this.itemCatalog;
    const list = playerParty.inventory.items;
    const existing = list.find((entry) => entry.id === normalizedId);
    const amount = Math.floor(qty);
    if (existing) {
      if (!Number.isSafeInteger(existing.qty) || existing.qty < 0 || !Number.isSafeInteger(existing.qty + amount)) return false;
      existing.qty += amount;
      if (!existing.name) existing.name = name || this.getItemName(normalizedId);
      if (!Number.isFinite(existing.unitValue)) existing.unitValue = unitValue ?? itemCatalog.find((i) => i.id === normalizedId)?.unitValue ?? 1;
      return true;
    }

    list.push({
      id: normalizedId,
      name: name || this.getItemName(normalizedId),
      qty: amount,
      unitValue: Number.isFinite(unitValue) ? unitValue : (itemCatalog.find((i) => i.id === normalizedId)?.unitValue ?? 1),
    });
    return true;
}

export function removeItem(itemId, qty) {
    if (!Number.isSafeInteger(qty) || qty <= 0) return false;
    this.ensureInventoryModel();
    const playerParty = this.game?.playerParty;
    const normalizedId = this.normalizeCatalogItemId(itemId);
    if (!normalizedId || !Number.isFinite(qty) || qty <= 0 || !playerParty?.inventory?.items) return false;
    const list = playerParty.inventory.items;
    const idx = list.findIndex((entry) => entry.id === normalizedId);
    if (idx < 0) return false;
    if (!Number.isSafeInteger(list[idx].qty) || list[idx].qty < 0) return false;
    const next = list[idx].qty - qty;
    if (next < 0) return false;
    if (next === 0) list.splice(idx, 1);
    else list[idx].qty = next;
    return true;
}

export function listInventoryForUI() {
    this.ensureInventoryModel();
    const itemCatalog = this.itemCatalog;
    return itemCatalog.map((item) => {
      const invItem = (this.game?.playerParty?.inventory?.items || []).find((entry) => entry.id === item.id);
      return {
        ...item,
        qty: Math.max(0, Math.floor(invItem?.qty ?? 0)),
      };
    });
}

export function getLogisticsSpeedMult() {
    const starvingMult = this.state?.status?.starving ? CONST.SUPPLIES.STARVATION_SPEED_MULT : 1;
    this.ensureInventoryModel();
    const playerParty = this.game?.playerParty;
    const weight = capacitySystem.computeCarryWeight(playerParty?.inventory);
    const cap = capacitySystem.computeCapacity(playerParty);
    const overcapMult = capacitySystem.computeOvercapSpeedMult(weight, cap);
    return { starvingMult, overcapMult, weight, cap };
}
