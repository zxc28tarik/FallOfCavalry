import * as CONST from '../constants.js';
import { getBattleHudModel } from './battle-hud-model.js';

export default class BattleCommandsUI {
  constructor({ onCommand, onToggle, getBattle } = {}) {
    this.getBattle = typeof getBattle === 'function' ? getBattle : () => null;
    this.onCommand = typeof onCommand === 'function' ? onCommand : null;
    this.onToggle = typeof onToggle === 'function' ? onToggle : null;
    this.bound = false;
    this.activeCommand = null;
    this.lastSyncSignature = null;
    this.toggles = { holdFire: false };
    this.dom = {};
  }

  bind({ root }) {
    if (this.bound) return;
    this.dom.root = root || null;
    if (!this.dom.root) return;

    this.dom.root.innerHTML = `
      <button class="action-btn btn-dark text-xs" data-cmd="${CONST.BATTLE_COMMANDS.HOLD}">[H] Konumu koru</button>
      <button class="action-btn btn-dark text-xs" data-cmd="${CONST.BATTLE_COMMANDS.FOCUS}">[F] Odaklan</button>
      <button class="action-btn btn-dark text-xs" data-cmd="${CONST.BATTLE_COMMANDS.SKIRMISH}">[K] Vur-kaç</button>
      <button class="action-btn btn-dark text-xs" data-cmd="${CONST.BATTLE_COMMANDS.RETREAT}">[R] Geri çekil</button>
      <button class="action-btn btn-dark text-xs" data-toggle="hold-fire">[X] Ateşi durdur</button>
      <span class="text-xs opacity-70 px-2">[?] Yardım</span>
    `;

    this.dom.root.addEventListener('click', (e) => {
      const toggleBtn = e.target?.closest?.('[data-toggle]');
      if (toggleBtn) {
        const toggle = toggleBtn.dataset.toggle;
        const model = getBattleHudModel(this.getBattle());
        if (!model.holdFireAvailable) return;
        this.onToggle?.(toggle, !model.holdFire);
        this.syncFromBattle();
        return;
      }

      const btn = e.target?.closest?.('[data-cmd]');
      if (!btn) return;
      const cmd = btn.dataset.cmd;
      if (!getBattleHudModel(this.getBattle()).commandsAvailable) return;
      this.onCommand?.(cmd);
      this.syncFromBattle();
    });

    this.bound = true;
  }

  show() { this.dom.root?.classList.remove('hidden'); this.syncFromBattle(); }
  hide() { this.dom.root?.classList.add('hidden'); this.lastSyncSignature = null; }

  syncFromBattle() {
    const model = getBattleHudModel(this.getBattle());
    const signature = JSON.stringify([model.activeCommand,model.commandsAvailable,model.holdFire,model.mixedHoldFire,model.holdFireAvailable]);
    if (signature === this.lastSyncSignature) return;
    this.lastSyncSignature = signature;
    this.setActiveCommand(model.activeCommand);
    this.setToggleState('hold-fire', model.holdFire);
    this.dom.root?.querySelectorAll?.('[data-cmd]').forEach(button => { button.disabled = !model.commandsAvailable; });
    const button = this.dom.root?.querySelector?.('[data-toggle="hold-fire"]');
    if (button) {
      button.disabled = !model.holdFireAvailable;
      button.setAttribute('aria-pressed', model.mixedHoldFire ? 'mixed' : String(model.holdFire));
      if (model.mixedHoldFire) button.textContent = '[X] Ateş durumu: Karışık';
    }
  }

  setActiveCommand(cmd) {
    this.activeCommand = cmd;
    const buttons = this.dom.root?.querySelectorAll?.('[data-cmd]') || [];
    buttons.forEach((b) => {
      const active = b.dataset.cmd === cmd;
      b.classList.toggle('is-active', active);
      b.setAttribute('aria-pressed', String(active));
    });
  }

  setToggleState(toggle, active) {
    if (toggle !== 'hold-fire') return;
    this.toggles.holdFire = Boolean(active);
    const button = this.dom.root?.querySelector?.('[data-toggle="hold-fire"]');
    if (!button) return;
    button.classList.toggle('is-active', this.toggles.holdFire);
    button.setAttribute('aria-pressed', String(this.toggles.holdFire));
    button.textContent = this.toggles.holdFire ? '[X] Ateş durduruldu' : '[X] Ateşi durdur';
  }
}
