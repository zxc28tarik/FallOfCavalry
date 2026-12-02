import * as CONST from '../constants.js';

export function recruitCurrentUnit(hireMax = false) {
    this.ensureCityOffers();
    const offer = this.cityOffers[this.cityCursor];
    const playerParty = this.game?.playerParty;
    if (!offer || offer.count <= 0) {
      this.game?.setLastEventLog?.('No recruits available');
      return false;
    }
    const freeSlots = Math.max(0, 24 - (playerParty?.roster || []).length);
    const affordable = Math.floor((playerParty?.gold ?? 0) / Math.max(1, offer.hireCost));
    const qty = hireMax ? Math.min(offer.count, affordable, freeSlots) : Math.min(1, offer.count, affordable, freeSlots);
    if (qty <= 0) {
      this.game?.setLastEventLog?.((playerParty?.gold ?? 0) < offer.hireCost ? 'Not enough gold' : 'Roster is full');
      return false;
    }

    for (let i = 0; i < qty; i += 1) {
      const idx = (playerParty.roster || []).length + 1;
      playerParty.roster.push({
        id: `${offer.unitType}-${Date.now()}-${idx}-${i}`,
        name: `${offer.unitClassLabel} ${idx}`,
        class: offer.unitType,
        hp: offer.templateStats.maxHp,
        maxHp: offer.templateStats.maxHp,
        atk: offer.templateStats.atk,
        def: offer.templateStats.def,
        speed: offer.templateStats.speed,
        meleeRange: offer.templateStats.melee ? 20 : 14,
        isRanged: Boolean(offer.templateStats.ranged),
        rangedRange: offer.templateStats.ranged ? 220 : 0,
        rangedDamage: offer.templateStats.ranged ? Math.max(8, offer.templateStats.atk) : 0,
        rangedCooldown: offer.templateStats.ranged ? 1.2 : 0,
        armorType: offer.templateStats.ranged ? CONST.ARMOR_TYPE.LIGHT : CONST.ARMOR_TYPE.MEDIUM,
        damageType: offer.templateStats.ranged ? CONST.DAMAGE_TYPE.PIERCE : CONST.DAMAGE_TYPE.CUT,
        wagePerDay: offer.wagePerDay,
        quality: offer.quality,
        status: 'healthy',
        healProgress: 0,
      });
    }

    playerParty.gold -= qty * offer.hireCost;
    offer.count = Math.max(0, offer.count - qty);
    this.game?.setLastEventLog?.(`Recruited ${offer.unitClassLabel} x${qty}`);
    this.game?.runAutosave?.('recruit');
    return true;
}

export function tradeCurrentItem(deltaQty) {
    const itemCatalog = this.itemCatalog;
    const entry = itemCatalog[this.cityMarketCursor];
    const qty = Math.max(1, Math.floor(Math.abs(deltaQty || 1)));
    if (!entry) return false;

    const city = this.state?.city;
    this.ensureSettlementMarketState(city);
    const stockEntry = (city?.marketStock || []).find((s) => s.id === entry.id);
    const mult = Number(city?.priceMultiplier?.[entry.id] ?? 1);
    const buyPrice = Math.max(1, Math.round((entry.baseBuy ?? entry.unitValue ?? 1) * mult));
    const sellPrice = Math.max(1, Math.floor(buyPrice * 0.7));
    const playerParty = this.game?.playerParty;

    if ((deltaQty || 1) > 0) {
      const available = Math.max(0, Math.floor(stockEntry?.qty ?? 0));
      const buyQty = Math.min(qty, available);
      if (buyQty <= 0) {
        this.game?.setLastEventLog?.('Market out of stock');
        return false;
      }
      const cost = buyPrice * buyQty;
      if ((playerParty?.gold ?? 0) < cost) {
        this.game?.setLastEventLog?.('Not enough gold');
        return false;
      }
      playerParty.gold -= cost;
      if (stockEntry) stockEntry.qty = Math.max(0, available - buyQty);
      this.addItem(entry.id, entry.name, buyQty, entry.unitValue ?? entry.baseBuy);
      this.game?.setLastEventLog?.(`Bought ${entry.name} x${buyQty}`);
      return true;
    }

    const sellQty = Math.min(qty, this.getItemQty(entry.id));
    if (sellQty <= 0) {
      this.game?.setLastEventLog?.('No items to sell');
      return false;
    }
    this.removeItem(entry.id, sellQty);
    if (stockEntry) stockEntry.qty = Math.max(0, Math.floor(stockEntry.qty ?? 0)) + sellQty;
    playerParty.gold = (playerParty.gold ?? 0) + (sellPrice * sellQty);
    this.game?.setLastEventLog?.(`Sold ${entry.name} x${sellQty}`);
    return true;
}

export function healCurrentUnit(unitId = null) {
    const wounded = this.game?.getWoundedUnits?.() || [];
    const unit = unitId === null ? wounded[this.cityHealerCursor] : wounded.find(entry => entry?.id != null && String(entry.id) === String(unitId));
    const playerParty = this.game?.playerParty;
    if (!unit) {
      this.game?.setLastEventLog?.('No wounded unit selected');
      return false;
    }
    const missing = Math.max(0, (unit.maxHp ?? 0) - (unit.hp ?? 0));
    if (missing <= 0) {
      unit.status = 'healthy';
      unit.healProgress = 0;
      return false;
    }
    const affordableHeal = Math.min(missing, Math.floor((playerParty?.gold ?? 0) / 0.2));
    if (affordableHeal <= 0) {
      this.game?.setLastEventLog?.('Not enough gold to heal');
      return false;
    }
    const cost = Math.ceil(affordableHeal * 0.2);
    unit.hp = Math.min(unit.maxHp, unit.hp + affordableHeal);
    if ((unit.hp / Math.max(1, unit.maxHp)) > 0.35) {
      unit.status = 'healthy';
      unit.healProgress = 0;
    }
    playerParty.gold -= cost;
    this.game?.setLastEventLog?.(`Healed ${unit.name}`);
    return true;
}
