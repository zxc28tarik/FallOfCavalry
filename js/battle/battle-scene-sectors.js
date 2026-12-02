import { BattleSimulation } from './core/BattleSimulation.js';
import { SectorManager } from './sector/SectorManager.js';
import * as FormationController from './unit/FormationController.js';
import { TacticalOrderController } from './input/TacticalOrderController.js';
import { extractBattleResult } from './BattleAdapter.js';

export function _onDeployConfirmed(sectorCount, assignments) {
    const playerGroups = this._unitGroups.filter(g => g.side === 'player');
    const enemyGroups  = this._unitGroups.filter(g => g.side === 'enemy');

    // Sektör nesnelerini oluştur (boş gruplarla)
    this.sectorManager.initSectors(sectorCount, [], []);

    // Oyuncu gruplarını kullanıcının seçimine göre ata
    for (let i = 0; i < sectorCount; i++) {
      this.sectorManager.sectors[i].playerUnitGroups = playerGroups
        .filter(g => assignments.get(g.id) === i);
    }

    // Düşman grupları round-robin
    enemyGroups.forEach((g, i) => {
      this.sectorManager.sectors[i % sectorCount].enemyUnitGroups.push(g);
    });

    console.info(
      `SectorManager: ${sectorCount} sektör | ` +
      `recommended=${this.sectorManager.recommendedCount} | ` +
      `allowed=${this.sectorManager.minAllowed}-${this.sectorManager.maxAllowed}`,
    );

    // Aktif sektörü görsel olarak kur
    this.sectorRenderer.mountSector(this.sectorManager.activeSectorId);

    // BattleSimulation — onBattleComplete callback'li olarak burada oluşturulur
    const pg = this._unitGroups.filter(g => g.side === 'player');
    const eg = this._unitGroups.filter(g => g.side === 'enemy');
    this.simulation = new BattleSimulation(
      this,
      pg,
      eg,
      this.sectorManager,
      () => this._onBattleComplete(),
    );
    this.simulation.start();

    // Taktik emir kontrolcüsü — Q/W/E/R/T tuşlarını dinler
    this.tacticalController = new TacticalOrderController(
      this,
      () => this.inputController?.selectedGroup ?? null,
    );

    this._battleStarted = true;
}

export function _onBattleComplete() {
    if (!this.sectorManager) return;

    const result = extractBattleResult(this.sectorManager);

    console.info(
      '[Battle] Sonuç:\n' + JSON.stringify(result, null, 2),
    );
    console.info(
      '// Ana oyundan çağrı:\n' +
      '// import { launchBattle } from \'./battle/BattleBoot.js\';\n' +
      '// launchBattle({ attackerArmy, defenderArmy });\n' +
      '//\n' +
      '// Sonuç dinleme:\n' +
      '// window.addEventListener(\'battleComplete\', (e) => {\n' +
      '//   const result = e.detail;\n' +
      '//   applyBattleResult(attackerArmy, defenderArmy, result);\n' +
      '// });',
    );

    window.dispatchEvent(
      new CustomEvent('battleComplete', { detail: result }),
    );
}

export function _switchSectorRelative(direction) {
    if (!this.sectorManager || !this.sectorRenderer) return;
    const sectors = this.sectorManager.sectors;
    if (sectors.length <= 1) return;

    const idx    = sectors.findIndex(s => s.id === this.sectorManager.activeSectorId);
    const newIdx = (idx + direction + sectors.length) % sectors.length;
    this.sectorRenderer.switchToSector(sectors[newIdx].id);
}

export function _spawnUnitGroup(group) {
    const spacing  = FormationController.getFormationSpacing(group);
    const acquired = [];

    for (let i = 0; i < group.soldiers.length; i++) {
      const soldier = group.soldiers[i];
      const slot = FormationController.getSlotPosition(
        i, group.position, group.formationType, spacing, group.size,
      );
      const vs = this.visualSoldierPool.acquire(soldier.visualProfileId, slot.x, slot.y);
      if (!vs) {
        console.warn(`[BattleScene] Pool doldu — "${group.id}" grubunun ${i}. askeri atlandı`);
      }
      acquired.push(vs);
    }

    group.bindVisuals(acquired);
    FormationController.updateGroupPositions(group, acquired);
}
