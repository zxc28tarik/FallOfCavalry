import * as CONST from '../constants.js';
import { STARTING_ROSTER_COUNTS } from '../systems/new-game-start.js';
import { setContractsRuntimeContext } from '../systems/contracts.js';

export function initEnemyParties() {
    if (!this.world.state) return;
    if (Array.isArray(this.world.state.aiParties) && this.world.state.aiParties.length > 0) {
      this.world.enemyParties = this.world.state.aiParties;
      this.world.state.aiParties = this.world.enemyParties;
      if (this.game) this.game.enemyParties = this.world.enemyParties;
      return;
    }
    this.worldPartyManager?.ensureWorldParties();
}

export function initPlayerParty() {
    if (this.game?.playerParty) {
      if (!Number.isFinite(this.game.playerParty.vx)) this.game.playerParty.vx = 0;
      if (!Number.isFinite(this.game.playerParty.vy)) this.game.playerParty.vy = 0;
      if (typeof this.game.playerParty.moveState !== 'string' || !this.game.playerParty.moveState) {
        this.game.playerParty.moveState = this.game.playerParty.hasDestination ? 'moving' : 'idle';
      }
      return;
    }

    const fallback = {
      x: 320,
      y: 320,
      radius: 12,
      speed: 180,
      selected: false,
      destX: null,
      destY: null,
      hasDestination: false,
      arrivalFeedbackTimer: 0,
      hovered: false,
      vx: 0,
      vy: 0,
      moveState: 'idle',
    };

    const statePlayer = this.world.state?.player;
    if (statePlayer && Number.isFinite(statePlayer.x) && Number.isFinite(statePlayer.y)) {
      fallback.x = statePlayer.x;
      fallback.y = statePlayer.y;
      fallback.destX = null;
      fallback.destY = null;
    }

    this.game.playerParty = fallback;
    this.game?.ensureFactionState?.();
    if (!Number.isFinite(this.game.playerParty.gold)) this.game.playerParty.gold = 0;
    if (!Number.isFinite(this.game.playerParty.xp)) this.game.playerParty.xp = 0;
    if (!Number.isFinite(this.game.playerParty.morale)) this.game.playerParty.morale = 64;
    if (!Number.isFinite(this.game.playerParty.renown)) this.game.playerParty.renown = 0;
    if (!Number.isFinite(this.game.playerParty.starveDays)) this.game.playerParty.starveDays = 0;
    if (!Array.isArray(this.game.playerParty.contracts)) this.game.playerParty.contracts = [];
    if (typeof this.game.playerParty.factionId !== 'string' || !this.game.playerParty.factionId) this.game.playerParty.factionId = CONST.FACTION.ID.PLAYER;
    if (!Number.isFinite(this.game.playerParty.renown)) this.game.playerParty.renown = Number(CONST.GAME.STARTING_RENOWN ?? 0);
    if (!Array.isArray(this.game.playerParty.roster) || this.game.playerParty.roster.length === 0) {
      const roster = [];
      for (let i = 0; i < STARTING_ROSTER_COUNTS.infantry; i += 1) {
        roster.push({ id: `inf-${i + 1}`, name: `Infantry ${i + 1}`, class: 'infantry', hp: 100, maxHp: 100, atk: 14, def: 8, speed: 72, meleeRange: 20, isRanged: false, status: 'healthy', healProgress: 0 });
      }
      for (let i = 0; i < STARTING_ROSTER_COUNTS.archer; i += 1) {
        roster.push({ id: `arc-${i + 1}`, name: `Archer ${i + 1}`, class: 'archer', hp: 78, maxHp: 78, atk: 10, def: 4, speed: 68, meleeRange: 14, rangedRange: 220, rangedDamage: 12, rangedCooldown: 1.2, isRanged: true, status: 'healthy', healProgress: 0 });
      }
      this.game.playerParty.roster = roster;
    }
    this.ensureRosterState();
    if (!this.game.playerParty.inventory || typeof this.game.playerParty.inventory !== 'object') {
      this.game.playerParty.inventory = { items: [], capacity: null };
    }
    this.game?.ensureInventoryModel?.();
    if (this.world.state) {
      this.world.state.playerParty = this.game.playerParty;
      setContractsRuntimeContext({ party: this.game.playerParty, map: this.world.state?.map, worldSeed: this.world.state?.seed });
      if (typeof this.world.state.lastEventLog !== 'string') this.world.state.lastEventLog = '';
      if (!Number.isFinite(this.world.state.lastEventLogUntil)) this.world.state.lastEventLogUntil = 0;
    }

    this.initEnemyParties();
    this.game?.initRosters?.();
}

export function ensureRosterState() {
    const roster = this.game?.playerParty?.roster;
    if (!Array.isArray(roster)) return;
    roster.forEach((unit) => this.game?.ensureRosterUnitState?.(unit));
    this.game.playerParty.roster = roster.filter((unit) => unit?.status !== 'dead');
}
