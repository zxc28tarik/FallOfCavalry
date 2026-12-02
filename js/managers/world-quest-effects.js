

export function pickQuestTargetRegion(rule, _context = {}) {
    const current = this.getCurrentRegionContext?.();
    if (current?.regionId) return current.regionId;
    const settlements = Array.isArray(this.state?.map?.settlements) ? this.state.map.settlements : [];
    const target = settlements.find((settlement) => settlement?.id);
    return target?.id ? `region:${target.id}` : null;
}

export function pickQuestTargetFort(_rule, _context = {}) {
    const settlements = Array.isArray(this.state?.map?.settlements) ? this.state.map.settlements : [];
    const fort = settlements.find((settlement) => {
      const type = String(settlement?.type || '').toLowerCase();
      return settlement?.id && (type.includes('fort') || type.includes('castle'));
    });
    return fort?.id || null;
}

export function pickQuestTargetCommander(_rule, _context = {}) {
    const commanders = Array.isArray(this.state?.commanders) ? this.state.commanders : [];
    return commanders.find((commander) => commander?.id)?.id || null;
}

export function applyEffect(effect) {
    if (!effect || !effect.type) return;
    const amount = Number(effect.amount ?? 0);
    switch (effect.type) {
      case 'increase_city_security':
        this.game?.cityManager?.increaseSecurity?.(effect.cityId, amount);
        break;
      case 'decrease_city_security':
        this.game?.cityManager?.decreaseSecurity?.(effect.cityId, amount);
        break;
      case 'improve_trade_route':
        this.game?.economyManager?.improveTradeRoute?.(effect.routeId, amount);
        break;
      case 'damage_trade_route':
        this.game?.economyManager?.damageTradeRoute?.(effect.routeId, amount);
        break;
      case 'change_faction_relation':
        (this.game?.factionManager || this.game?.diplomacyManager)?.changeRelation?.(effect.factionId, amount);
        break;
      case 'decrease_army_morale':
        this.decreaseMorale(amount);
        break;
      case 'decrease_elite_unit_approval':
        this.decreaseEliteApproval(amount);
        break;
      case 'spawn_world_party':
        this.simManager?.worldPartyManager?.spawnParty?.(effect.partyTemplateId, effect.location);
        break;
      case 'change_player_gold':
        this.changeGold(amount);
        break;
      case 'change_player_reputation':
        this.changeReputation(amount);
        break;
      case 'change_player_honor':
        this.changeHonor(amount);
        break;
      case 'change_player_nam':
        this.changeNam(amount);
        break;
      default:
        console.warn('Unknown world effect:', effect);
        break;
    }
}

export function changeGold(amount) {
    if (!this.game?.playerParty || !Number.isFinite(amount)) return;
    this.game.playerParty.gold = Math.floor(Number(this.game.playerParty.gold ?? 0) + amount);
}

export function changeReputation(amount) {
    if (!this.game?.playerParty || !Number.isFinite(amount)) return;
    this.game.playerParty.renown = Math.max(0, Math.floor(Number(this.game.playerParty.renown ?? 0) + amount));
}

export function changeHonor(amount) {
    if (!this.game?.playerParty || !Number.isFinite(amount)) return;
    this.game.playerParty.honor = Math.floor(Number(this.game.playerParty.honor ?? 0) + amount);
}

export function changeNam(amount) {
    if (!this.game?.playerParty || !Number.isFinite(amount)) return;
    this.game.playerParty.nam = Math.floor(Number(this.game.playerParty.nam ?? 0) + amount);
}

export function decreaseMorale(amount) {
    if (!this.game?.playerParty || !Number.isFinite(amount)) return;
    this.game.playerParty.morale = Math.max(0, Math.floor(Number(this.game.playerParty.morale ?? 0) - Math.abs(amount)));
}

export function decreaseEliteApproval(amount) {
    if (!this.game?.playerParty || !Number.isFinite(amount)) return;
    this.game.playerParty.eliteApproval = Math.max(0, Math.floor(Number(this.game.playerParty.eliteApproval ?? 50) - Math.abs(amount)));
}
