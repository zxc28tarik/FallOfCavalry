import { escapeUiText } from './ui-primitives.js';

export default class AccountingUI {
  constructor() {
    this.bound = false;
    this.dom = {};
  }

  bind({ modal, body, btnContinue }) {
    if (this.bound) return;
    this.dom.modal = modal || null;
    this.dom.body = body || null;
    this.dom.btnContinue = btnContinue || null;

    this.bound = true;
  }

  show(summary = {}) {
    if (!this.dom.modal || !this.dom.body) return false;

    const fmt = (v, digits = 2) => (Number.isFinite(v) ? Number(v).toFixed(digits).replace(/\.00$/, '') : '-');
    const yesNo = v => v === true ? 'Evet' : v === false ? 'Hayır' : '—';
    const raidText = summary.raid?.happened
      ? `Oldu (${escapeUiText(summary.raid.lossText || 'kayıp var')})`
      : summary.raid?.happened === false ? 'Yok' : '—';
    const notes = Array.isArray(summary.notes) ? summary.notes : [];
    const negativeGold = (summary.goldAfter ?? 0) < 0;
    const tradePL = summary.tradePL;
    const tradePLText = Number.isFinite(tradePL) ? `${tradePL >= 0 ? '+' : ''}${fmt(tradePL, 0)}` : '—';
    const goldDelta = Number.isFinite(summary.goldBefore) && Number.isFinite(summary.goldAfter)
      ? summary.goldAfter - summary.goldBefore : null;

    const moraleDelta = Number.isFinite(summary.moraleBefore) && Number.isFinite(summary.moraleAfter)
      ? summary.moraleAfter - summary.moraleBefore : null;
    const moraleChanges = summary.moraleChanges;
    const moraleDetail = moraleChanges && typeof moraleChanges === 'object'
      ? `<div><b>Kaydedilen moral değişimleri:</b> Maaş ${fmt(moraleChanges.wages, 0)} · Erzak ${fmt(moraleChanges.supplies, 0)} · Kamp ${fmt(moraleChanges.camp, 0)} · Negatif bakiye ${fmt(moraleChanges.negativeBalance, 0)}</div>`
      : '';
    this.dom.body.innerHTML = `
      <div><b>Kaynak:</b> Oyuncunun günlük muhasebe kaydı</div>
      <div><b>Rapor günü:</b> ${Number.isSafeInteger(summary.day) && summary.day > 0 ? summary.day : '—'}</div>
      <div>Bu kayıt güncel dünya durumunun tamamı değildir.</div>
      <div><b>Food:</b> ${fmt(summary.foodBefore)} → ${fmt(summary.foodAfter)} (hesaplanan: ${fmt(summary.consumed)}; tüketim sırasında stoktan düşen: ${fmt(summary.actualFoodDebit)})</div>
      <div><b>Starvation:</b> ${yesNo(summary.starved)} (hesaplanan moral etkisi: ${fmt(summary.starvationMoraleDelta, 0)})</div>
      <div><b>Carry:</b> ${fmt(summary.weight)} / ${fmt(summary.capacity)} (hız çarpanı: ${fmt(summary.overcapSpeedMult)})</div>
      <div><b>Camp:</b> ${summary.camp?.active === true ? 'Açık' : summary.camp?.active === false ? 'Kapalı' : '—'} / nöbet: ${escapeUiText(summary.camp?.watch || '-')}</div>
      <div><b>Raid:</b> ${raidText}</div>
      <div><b>Altın:</b> ${fmt(summary.goldBefore, 0)} → ${fmt(summary.goldAfter, 0)} (Δ: ${fmt(goldDelta, 0)})</div>
      <div><b>Maaş kesintisi:</b> ${fmt(summary.wageDebit, 0)} / kesinti anındaki altın açığı: ${fmt(summary.wageFundingGap, 0)}</div>
      <div><b>Ticaret net nakit akışı (kapanan dönem):</b> ${tradePLText}</div>
      <div><b>Morale:</b> ${fmt(summary.moraleBefore, 0)} → ${fmt(summary.moraleAfter, 0)} (Δ: ${fmt(moraleDelta, 0)})</div>
      ${moraleDetail}
      ${negativeGold ? '<div style="margin-top:8px;color:#ff7675;"><b>Uyarı:</b> Gün sonu altın bakiyesi negatif.</div>' : ''}
      ${notes.length ? `<div style="margin-top:8px;opacity:.9;"><b>Notlar:</b><ul style="margin:6px 0 0 18px;">${notes.map((n) => `<li>${escapeUiText(n)}</li>`).join('')}</ul></div>` : ''}
    `;

    this.dom.modal.classList.remove('hidden');
    return true;
  }

  hide() {
    if (!this.dom.modal) return false;
    this.dom.modal.classList.add('hidden');
    return true;
  }
}
