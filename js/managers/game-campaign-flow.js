import * as CONST from '../constants.js';
import { getRelation, setRelation } from '../systems/factions.js';
import { EVENT_TYPES, getActiveEvents, getEventTypeLabel, createInitialEventState } from '../systems/events.js';
import { showWinScreen, showLoseScreen } from '../ui/modals.js';

export function applyDailyEventEffects(day, activeEvents) {
    const g = this.game;
    if (!g.playerParty || !Array.isArray(activeEvents) || !activeEvents.length) return;
    const eventsCfg = g.tuningManager.getEffectiveTuning().EVENTS || CONST.EVENTS;
    const warTaxActive = activeEvents.some((event) => event?.type === EVENT_TYPES.WAR_TAX);
    if (warTaxActive) {
      g.playerParty.gold = Math.max(0, Math.floor(Number(g.playerParty.gold ?? 0) / Number(eventsCfg.WAR_TAX_GOLD_MULT ?? 1.15)));
    }

    const refugeeEvents = activeEvents.filter((event) => event?.type === EVENT_TYPES.REFUGEE_INFLUX);
    if (refugeeEvents.length > 0) {
      g.playerParty.renown = Math.max(0, Math.floor(Number(g.playerParty.renown ?? 0) + (Number(eventsCfg.REFUGEE_RENOWN_BONUS ?? 5) * refugeeEvents.length)));
      refugeeEvents.forEach((event) => {
        const sourceFaction = Array.isArray(event?.factionsInvolved)
          ? event.factionsInvolved.find((id) => id && id !== 'player')
          : null;
        if (!sourceFaction) return;
        const rel = getRelation(this.state.factions, 'player', sourceFaction, CONST.DIPLOMACY_RELATIONS);
        setRelation(this.state.factions, 'player', sourceFaction, rel + 2, CONST.DIPLOMACY_RELATIONS);
      });
    }

    if (warTaxActive || refugeeEvents.length > 0) {
      g.gameFlowManager.setLastEventLog(`Day ${day}: ${warTaxActive ? 'War tax applied. ' : ''}${refugeeEvents.length > 0 ? 'Refugees supported.' : ''}`.trim());
    }
}

export function getCurrentEvents(day = Number(this.state?.day ?? 1)) {
    this.state.events = this.state.events && typeof this.state.events === 'object' ? this.state.events : createInitialEventState();
    return getActiveEvents(this.state.events, day);
}

export function refreshCurrentEventsSummary(day = Number(this.state?.day ?? 1)) {
    const activeEvents = this.getCurrentEvents(day);
    const summary = activeEvents.slice(0, 3).map((event) => {
      const suffix = event?.cityId || event?.regionId || 'Active';
      return `${getEventTypeLabel(event?.type)} (${suffix})`;
    }).join(', ');
    this.state.currentEventsSummary = summary ? `Events: ${summary}` : 'Events: None';
    return activeEvents;
}

export function evaluateCampaignOutcome() {
    const g = this.game;
    if (!g.playerParty || this.state?.campaignEnded) return null;
    if ((g.playerParty.renown ?? 0) >= CONST.CAMPAIGN_OBJECTIVES.WIN_RENOWN) return 'win';
    if ((g.playerParty.gold ?? 0) >= CONST.CAMPAIGN_OBJECTIVES.WIN_GOLD) return 'win';

    const livingUnits = (g.playerParty.roster || []).filter((unit) => (unit?.hp ?? 0) > 0);
    if (livingUnits.length === 0) return 'lose';
    if ((g.playerParty.gold ?? 0) <= CONST.CAMPAIGN_OBJECTIVES.LOSE_GOLD
      && (g.playerParty.starveDays ?? 0) >= CONST.CAMPAIGN_OBJECTIVES.LOSE_STARVE_DAYS) return 'lose';
    return null;
}

export function restartRun() {
    if (typeof window !== 'undefined' && typeof window.location?.reload === 'function') {
      window.location.reload();
      return true;
    }
    return false;
}

export function showCampaignWin() {
    const g = this.game;
    if (this.state?.campaignEnded) return;
    if (this.state) this.state.campaignEnded = 'win';
    g.gameFlowManager.setPaused(true);
    showWinScreen({
      party: g.playerParty,
      day: this.state?.day ?? 1,
      onNewRun: () => this.restartRun(),
    });
}

export function showCampaignLose() {
    const g = this.game;
    if (this.state?.campaignEnded) return;
    if (this.state) this.state.campaignEnded = 'lose';
    g.gameFlowManager.setPaused(true);
    showLoseScreen({
      party: g.playerParty,
      day: this.state?.day ?? 1,
      onNewRun: () => this.restartRun(),
    });
}

export function setLastEventLog(message, durationMs = 3000) {
    if (!this.state) return;
    this.state.lastEventLog = typeof message === 'string' ? message : '';
    this.state.lastEventLogUntil = Date.now() + durationMs;
}
