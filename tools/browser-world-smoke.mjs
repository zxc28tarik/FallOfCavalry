// Real browser check of the COMPLETE existing game world, not a new pilot world.
// Requires Playwright and Chromium, installed in the GitHub Actions browser job.
import { chromium } from 'playwright';
import { mkdirSync, writeFileSync } from 'node:fs';
import { dirname, resolve } from 'node:path';

const getArg = (key, fallback) => {
  const idx = process.argv.indexOf(key);
  return idx >= 0 && process.argv[idx + 1] ? process.argv[idx + 1] : fallback;
};
const url = getArg('--url', 'http://127.0.0.1:4173');
const out = resolve(getArg('--report', 'output/browser-smoke/report.json'));
const imageDir = resolve('output/browser-smoke/screenshots');
const seed = Number(getArg('--seed', '1337'));
const report = {
  version: 'browser-world-smoke-v1', scope: 'entire existing procedural world, not a data pilot',
  seed, url, stages: [], pageErrors: [], consoleErrors: [], firstPartyFailures: [], map: null, status: 'RUNNING',
};

const stage = (name, details = {}) => {
  report.stages.push({ name, ...details });
  console.log('[browser-world-smoke] ' + name + ' ' + JSON.stringify(details));
};

async function main() {
  mkdirSync(dirname(out), { recursive: true });
  mkdirSync(imageDir, { recursive: true });
  const browser = await chromium.launch({ channel: 'chrome', headless: true, args: ['--use-gl=angle', '--use-angle=swiftshader'] });
  let page;
  try {
    page = await browser.newPage({ viewport: { width: 1366, height: 768 }, deviceScaleFactor: 1 });
    const expectedOrigin = new URL(url).origin;
    page.on('pageerror', err => report.pageErrors.push(String(err)));
    page.on('console', msg => {
      if (msg.type() === 'error') report.consoleErrors.push(msg.text());
    });
    page.on('response', response => {
      if (response.status() >= 400 && new URL(response.url()).origin === expectedOrigin &&
          !response.url().endsWith('/favicon.ico')) {
        report.firstPartyFailures.push({ url: response.url(), status: response.status() });
      }
    });
    page.on('requestfailed', request => {
      if (new URL(request.url()).origin === expectedOrigin &&
          !request.url().endsWith('/favicon.ico')) {
        report.firstPartyFailures.push({ url: request.url(), error: request.failure()?.errorText || 'request failed' });
      }
    });

    await page.goto(url, { waitUntil: 'domcontentloaded', timeout: 30000 });
    await page.waitForFunction(() => Boolean(window.game?.initialized), null, { timeout: 30000 });
    const menu = page.locator('#mainMenuOverlay');
    const startModal = page.locator('#startModal');
    const newGame = page.locator('#menuBtnStart');
    await menu.waitFor({ state: 'visible', timeout: 30000 });
    if (await startModal.isVisible()) throw new Error('Faction screen overlaps initial main menu');
    if (await page.locator('#menuBtnContinue').isEnabled()) throw new Error('Continue enabled without a save');
    await page.screenshot({ path: imageDir + '/00-main-menu.png', fullPage: true });
    // P2-01.01–04: use the live initial menu, preserve original interaction smoke.
    await page.locator('.menu-emblem').evaluate(async img => { await img.decode(); });
    await page.evaluate(async () => { await document.fonts.ready; });
    const menuLayouts = [];
    for (const [width, height, split] of [[1366, 768, false], [390, 844, false], [640, 360, true], [320, 240, false], [560, 360, true], [240, 320, false]]) {
      await page.setViewportSize({ width, height });
      const layout = await menu.evaluate(async (root) => {
        const card = root.querySelector('.menu-card');
        const identity = root.querySelector('.menu-identity');
        const controls = root.querySelector('.menu-controls');
        const box = el => el.getBoundingClientRect();
        const a = box(identity), b = box(controls);
        const buttons = [...root.querySelectorAll('.menu-actions button')];
        const logo = root.querySelector('.menu-emblem');
        const title = root.querySelector('.menu-title');
        const name = title.querySelector('.menu-title-name');
        const range = document.createRange();
        range.selectNodeContents(name);
        const titleBounds = box(title);
        const icon = document.querySelector('link[rel="icon"]');
        // Bundlers may inline one copy and fingerprint the other; compare the actual SVG, not its URL.
        const sharedIcon = Boolean(icon?.href && logo.currentSrc) && (icon.href === logo.currentSrc || await (async () => {
          const [a, b] = await Promise.all([fetch(icon.href), fetch(logo.currentSrc)]);
          if (!a.ok || !b.ok) return false;
          const [left, right] = await Promise.all([a.text(), b.text()]);
          const normalize = raw => new DOMParser().parseFromString(raw, 'image/svg+xml').documentElement.outerHTML.replace(/>\s+</g, '><').trim();
          return normalize(left) === normalize(right) && !left.includes('<parsererror');
        })());
        return {
          identityTitle: title.textContent.replace(/\s+/g, ' ').trim(),
          titleFits: [...range.getClientRects()].every(r => r.left >= titleBounds.left - 1 && r.right <= titleBounds.right + 1),
          logoLoaded: logo.complete && logo.naturalWidth > 0 && Math.abs(box(logo).width - box(logo).height) < 1,
          logoDecorative: logo.alt === '' && logo.getAttribute('aria-hidden') === 'true',
          sharedIcon,
          split: a.right <= b.left,
          noHorizontalOverflow: root.scrollWidth <= root.clientWidth + 1,
          topReachable: box(card).top >= box(root).top,
          oneScrollOwner: getComputedStyle(card).overflowY === 'visible',
          backgroundColor: getComputedStyle(root).backgroundColor,
          lightX: getComputedStyle(root).getPropertyValue('--menu-light-x').trim(),
          lightY: getComputedStyle(root).getPropertyValue('--menu-light-y').trim(),
          backgroundLayers: (getComputedStyle(root).backgroundImage.match(/gradient\(/g) || []).length,
          allTargets: buttons.length === 4 && buttons.every(btn => box(btn).height >= 46),
        };
      });
      if (layout.split !== split || !layout.noHorizontalOverflow || !layout.topReachable ||
          !layout.oneScrollOwner || !layout.allTargets) throw new Error('Menu layout mismatch: ' + JSON.stringify({width, height, ...layout}));
      if (layout.identityTitle !== 'Fall of Cavalry' || !layout.titleFits || !layout.logoLoaded ||
          !layout.logoDecorative || !layout.sharedIcon) {
        throw new Error('Menu identity mismatch: ' + JSON.stringify({width, height, ...layout}));
      }
      if (layout.backgroundColor !== 'rgb(16, 18, 16)' || layout.backgroundLayers !== 3 ||
          layout.lightX !== (split ? '30%' : '50%') || layout.lightY !== (split ? '50%' : '32%')) {
        throw new Error('Menu background mismatch: ' + JSON.stringify({width, height, ...layout}));
      }
      await page.locator('#menuBtnSettings').scrollIntoViewIfNeeded();
      const bottomReachable = await page.locator('#menuBtnSettings').evaluate(el => {
        const bounds = el.getBoundingClientRect();
        return bounds.top >= 0 && bounds.bottom <= innerHeight;
      });
      if (!bottomReachable) throw new Error('Menu bottom action outside viewport after scroll');
      await menu.evaluate(root => { root.scrollTop = 0; });
      await page.screenshot({ path: imageDir + '/00-menu-' + width + 'x' + height + '.png' });
      menuLayouts.push({width, height, ...layout, bottomReachable});
    }
    await page.setViewportSize({ width: 1366, height: 768 });
    stage('main-menu-responsive-layout', {viewports: menuLayouts});
    await page.locator('#menuBtnSettings').focus();
    await page.keyboard.press('Enter');
    const settings = page.locator('#mainMenuSettingsPanel');
    if (!(await settings.isVisible()) || await startModal.isVisible()) throw new Error('Enter on Settings opened wrong screen');
    if (await page.locator('#menuBtnSettings').getAttribute('aria-expanded') !== 'true') throw new Error('Settings accessibility state did not open');
    await page.locator('#menuMasterVolume').evaluate(el => { el.value = '1'; el.dispatchEvent(new Event('input', { bubbles: true })); });
    const volume = await page.evaluate(() => window.game.audioSystem.masterVolume);
    if (volume !== 0.01) throw new Error('1 percent master volume mismatch: ' + volume);
    await settings.locator('[data-role="fx"]').uncheck();
    await settings.locator('[data-role="shake"]').uncheck();
    if (await page.evaluate(() => window.game.settings.fxEnabled || window.game.settings.cameraShakeEnabled)) throw new Error('Visual settings not applied');
    await page.screenshot({ path: imageDir + '/00-settings.png', fullPage: true });
    await page.keyboard.press('Escape');
    if (await settings.isVisible()) throw new Error('Settings did not close via Escape');
    await page.reload({ waitUntil: 'domcontentloaded' });
    await page.waitForFunction(() => Boolean(window.game?.initialized), null, { timeout: 30000 });
    await page.locator('#menuBtnSettings').click();
    if (await page.locator('#menuMasterVolume').inputValue() !== '1') throw new Error('Master volume did not persist');
    if (await settings.locator('[data-role="fx"]').isChecked()) throw new Error('FX preference did not persist');
    await settings.locator('[data-role="reset"]').click();
    if (await page.locator('#menuMasterVolume').inputValue() !== '100') throw new Error('Default master volume not restored');
    if (!(await settings.locator('[data-role="fx"]').isChecked())) throw new Error('Default FX not restored');
    await page.locator('#menuBtnCloseSettings').click();
    if (await settings.isVisible()) throw new Error('Settings did not close');
    stage('settings-device-roundtrip', { volume, persisted: true, reset: true });
    await newGame.click();
    await startModal.waitFor({ state: 'visible', timeout: 30000 });
    if (await menu.isVisible()) throw new Error('Main menu overlaps faction screen');
    await page.locator('#btnBackToMainMenu').click();
    await menu.waitFor({ state: 'visible', timeout: 30000 });
    if (await startModal.isVisible()) throw new Error('Faction screen remains visible after Back');
    stage('main-menu-actions', { noSaveContinueDisabled: true, settingsKeyboard: true, back: true });
    await newGame.click();
    const cards = page.locator('#factionGrid .faction-card');
    await cards.first().waitFor({ state: 'visible', timeout: 30000 });
    const factions = await cards.count();
    stage('menu-loaded', { factions });
    await page.screenshot({ path: imageDir + '/01-start-screen.png', fullPage: true });

    await page.locator('#seedInput').fill(String(seed));
    if (await page.locator('#btnStart').isEnabled()) throw new Error('Start enabled before faction selection');
    await cards.first().click();
    if (await cards.first().getAttribute('aria-pressed') !== 'true') throw new Error('Faction selection not announced');
    await page.locator('#seedInput').fill('1337abc');
    if (await page.locator('#btnStart').isEnabled()) throw new Error('Invalid seed accepted');
    await page.locator('#seedInput').fill(String(seed));
    if (!(await page.locator('#btnStart').isEnabled())) throw new Error('Start button disabled after faction selection');
    const initialPreview = {
      gold: Number(await page.locator('#selectedFactionGold').textContent()),
      renown: Number(await page.locator('#selectedFactionRenown').textContent()),
      roster: await page.locator('#selectedFactionArmy').textContent(),
    };
    await page.screenshot({ path: imageDir + '/01-selected-start.png', fullPage: true });
    await page.locator('#btnStart').click();
    stage('start-button-clicked');

    await page.waitForFunction(() => {
      const g = window.game;
      const world = g?.worldManager?.state?.mapData || g?.state?.mapData;
      return Boolean(g?.started && world?.terrain?.length && world?.width && world?.height);
    }, null, { timeout: 120000 });

    const initialActual = await page.evaluate(() => {
      const g = window.game, p = g.playerParty;
      const map = g.state.mapData;
      const tileSize = g.state.map?.tileSize || 32;
      return { gold: p.gold, renown: p.renown, roster: p.roster?.length,
        x: p.x, y: p.y, width: map.width, height: map.height, tileSize };
    });
    if (initialPreview.gold !== initialActual.gold || initialPreview.renown !== initialActual.renown || initialActual.roster !== 9) {
      throw new Error('Starting resources do not match preview: ' + JSON.stringify({ initialPreview, initialActual }));
    }
    if (!(initialActual.x > 0 && initialActual.y > 0)) throw new Error('Starting position not initialized');
    stage('start-preview-matches-runtime', { initialPreview, initialActual });
    const worldHud = page.locator('#worldHud');
    await worldHud.waitFor({ state: 'visible', timeout: 10000 });
    await page.waitForFunction(() => {
      const g = window.game;
      const text = id => document.getElementById(id)?.textContent;
      return text('worldHudGold') === Number(g.playerParty.gold).toLocaleString('tr-TR') &&
        text('worldHudArmy') === String(g.playerParty.roster.filter(u => u.status !== 'dead' && (!Number.isFinite(u.hp) || u.hp > 0)).length) &&
        text('worldHudDay') === String(g.state.day) &&
        text('worldHudPosition') === Math.floor(g.playerParty.x / 32) + ', ' + Math.floor(g.playerParty.y / 32);
    }, null, { timeout: 10000 });
    if (await page.locator('#worldHudFood').textContent() === '—') throw new Error('Food HUD missing');
    await page.screenshot({ path: imageDir + '/02-world-hud.png', fullPage: true });
    await page.locator('#worldHudPause').click();
    await page.waitForFunction(() => window.game.mode === 'paused' && !window.game.gameLoop.running);
    await page.locator('#worldHudResume').click();
    await page.waitForFunction(() => window.game.mode === 'playing' && window.game.gameLoop.running);
    await page.locator('#worldHudSettings').click();
    await settings.waitFor({ state: 'visible' });
    await page.keyboard.press('Escape');
    if (await settings.isVisible()) throw new Error('World HUD settings failed to close');
    stage('world-hud-live-data-and-pause', { visible: true, liveResources: true, pauseResume: true, settings: true });
    await page.locator('#worldHudGuide').click();
    const codex = page.locator('#codexOverlay');
    await codex.waitFor({ state: 'visible' });
    const search = codex.locator('[data-role="search"]');
    await search.fill('diplomacy');
    if (!(await codex.locator('[data-role="detail"]').textContent()).includes('Diplomacy')) throw new Error('Codex detail stale after search');
    await search.fill('zz-no-such-topic-zz');
    if (!(await codex.locator('[data-role="detail"]').textContent()).includes('bulunamadı')) throw new Error('Codex empty state stale');
    await search.fill('camera');
    await page.keyboard.press('m');
    if (await page.locator('#worldMapOverlay').isVisible()) throw new Error('Map shortcut leaked through Codex');
    await page.keyboard.press('Escape');
    if (await codex.isVisible()) throw new Error('Codex did not close');
    const postCodexFocus = await page.evaluate(() => ({
      active: document.activeElement?.id || document.activeElement?.tagName,
      inClosedCodex: document.getElementById('codexOverlay')?.contains(document.activeElement),
      codexVisible: window.game.uiManager.codexUI?.visible,
      helpVisible: window.game.uiManager.helpOverlayVisible,
      worldMapVisible: window.game.uiManager.isWorldMapVisible(),
    }));
    stage('codex-closed-focus', postCodexFocus);
    if (postCodexFocus.inClosedCodex) throw new Error('Closed Codex retained focus');
    await page.keyboard.press('F1');
    await page.locator('#helpOverlay').waitFor({ state: 'visible' });
    await page.keyboard.press('m');
    if (await page.locator('#worldMapOverlay').isVisible()) throw new Error('Map shortcut leaked through Help');
    await page.keyboard.press('Escape');
    if (await page.locator('#helpOverlay').isVisible()) throw new Error('Help did not close');
    stage('shared-ui-dialog-and-search', { searchSelection: true, emptyState: true, keyboardIsolation: true });
    // A deterministic presentation fixture, NOT a simulated or naturally played battle.
    // Restore the real world state synchronously before the next animation frame.
    const battleHudFixture = await page.evaluate(() => {
      const g = window.game, hud = g.hudManager, bar = g.battleManager.battleCommandsUI;
      const originalMode = g.state.mode, originalBattle = g.state.battle;
      const unit = (id, extra = {}) => ({unitId:id,name:id,class:'infantry',hp:80,maxHp:100,morale:50,moraleMax:100,moraleState:'steady',...extra});
      const val = id => document.getElementById(id)?.textContent;
      const root = document.getElementById('battleLiveHud');
      const fire = document.querySelector('#battleCommandBar [data-toggle="hold-fire"]');
      try {
        g.state.mode = 'battle';
        g.state.battle = {phase:'active',playerUnits:[unit('p1'),unit('p2',{class:'archer',isRanged:true,holdFire:true,command:'hold'})],enemyUnits:[unit('e1')],hudInitialPlayerCount:3,playerAmmo:12,playerAmmoStart:20,selection:{unitId:'p2'}};
        hud.updateBattleLiveHud(true);bar.show();bar.syncFromBattle();
        const selected = {visible:!root.classList.contains('hidden'),player:val('battleLivePlayerCount'),outside:val('battleLivePlayerOutside'),ammo:val('battleLiveAmmo'),health:val('battleLiveHealth'),morale:val('battleLiveMorale'),type:val('battleLiveSelectedType'),fire:fire?.getAttribute('aria-pressed'),fireDisabled:fire?.disabled};
        g.state.battle.selection.unitId='p1';hud.updateBattleLiveHud(true);bar.syncFromBattle();
        const nonRangedDisabled = fire?.disabled;
        g.state.battle.phase='result';hud.updateBattleLiveHud(true);
        return {selected, nonRangedDisabled, resultHidden:root.classList.contains('hidden')};
      } finally {
        g.state.mode=originalMode;g.state.battle=originalBattle;bar.hide();hud.updateBattleLiveHud(true);
      }
    });
    if (!battleHudFixture.selected.visible || battleHudFixture.selected.player !== '2' || battleHudFixture.selected.outside !== '1' ||
      battleHudFixture.selected.ammo !== '12/20' || battleHudFixture.selected.health !== '80/100' || battleHudFixture.selected.morale !== '50/100' ||
      battleHudFixture.selected.type !== 'Okçu' || battleHudFixture.selected.fire !== 'true' || battleHudFixture.selected.fireDisabled ||
      !battleHudFixture.nonRangedDisabled || !battleHudFixture.resultHidden) throw new Error('Battle HUD presentation fixture mismatch: ' + JSON.stringify(battleHudFixture));
    stage('battle-hud-presentation-fixture', battleHudFixture);
    // Exercise actual city service entry and DOM navigation in the live campaign.
    // Entry is invoked through the runtime API, not natural map travel.
    const cityEntry = await page.evaluate(() => {
      const g = window.game;
      const cities = g.state.map?.settlements || g.state.mapData?.settlements || [];
      const city = cities.find(s => s.cityState?.parcels?.some(p=>p.id==='inner_citadel_core')) || cities[0];
      if (!city) return {ok:false};
      return {ok:g.economyManager.enterCityServicesForSettlement(city),name:city.name};
    });
    if (!cityEntry.ok) throw new Error('City entry failed');
    await page.locator('#citySceneModal').waitFor({state:'visible',timeout:10000});
    const cityTitle = await page.locator('#citySceneTitle').textContent();
    if (cityTitle !== cityEntry.name) throw new Error('City title mismatch');
    const cityPanel = page.locator('#cityScenePanelBody');
    if (await page.locator('#citySceneWarnings').isVisible()) throw new Error('Technical city warnings visible in player mode');
    await page.locator('[data-city-parcel-id="inner_citadel_core"]').click();
    const building = cityPanel.locator('[data-action="open-building"]').first();
    await building.click();
    if (!(await cityPanel.textContent()).includes('Katalog: amaçlanan faydalar')) throw new Error('City building detail not rendered');
    await cityPanel.locator('[data-action="show-overview"]').click();
    if (await page.locator('#cityScenePanelTitle').textContent() !== 'Şehir bilgileri') throw new Error('City overview navigation failed');
    const infrastructureText=await cityPanel.textContent();
    if (!infrastructureText.includes('Yönetim yetkisi')) throw new Error('City management permission missing');
    if (!infrastructureText.includes('hizmet kalitesi ölçümü değildir') || !infrastructureText.includes('Kuyu') || !infrastructureText.includes('Sarnic')) throw new Error('City infrastructure records missing');
    await page.screenshot({path:imageDir+'/03-city-ui.png',fullPage:true});
    await page.locator('#btnCloseCityScene').click();
    await page.locator('#citySceneModal').waitFor({state:'hidden'});
    await page.waitForFunction(()=>window.game.state.mode==='map');
    stage('city-service-entry-navigation-exit',{entry:true,building:true,overview:true,diagnosticsHidden:true,exit:true});
    // Invalid transfer must neither overwrite an existing slot nor close its dialog.
    await page.evaluate(()=>{const g=window.game;g.saveManager.openSaveLoadPanel();g.saveManager.saveLoadCursor=2;g.saveManager.openSaveTransfer(g.saveManager.getSelectedSaveSlot());});
    await page.locator('#saveTransferModal').waitFor({state:'visible'});
    if (await page.locator('#saveTransferSlot').textContent()!=='manual2') throw new Error('Save transfer selected slot mismatch');
    await page.locator('#saveTransferText').fill('invalid-json-fixture');
    await page.locator('#btnImportSave').click();
    if (!(await page.locator('#saveTransferModal').isVisible()) || !(await page.locator('#saveTransferStatus').textContent()).includes('aktarılamadı')) throw new Error('Invalid save transfer feedback missing');
    if (await page.locator('#saveTransferText').inputValue()!=='invalid-json-fixture') throw new Error('Invalid save text was lost');
    await page.keyboard.press('Escape');
    await page.locator('#saveTransferModal').waitFor({state:'hidden'});
    await page.evaluate(()=>window.game.saveManager.closeSaveLoadPanel());
    stage('save-transfer-invalid-input',{slot:'manual2',failureVisible:true,textPreserved:true,escape:true});
    // Actual runtime input and camera API; avoid comparing moving world objects.
    const cameraControl = await page.evaluate(()=>{
      const g=window.game,w=g.worldManager,c=w.getCameraSafe(),sim=w.simManager;
      const original={x:c.x,y:c.y,zoom:c.zoom,follow:g.followParty,over:g.input.mouse.over,mouseX:g.input.mouse.x,mouseY:g.input.mouse.y};
      try {
        g.followParty=false;
        c.x=2000;c.y=3000;c.zoom=1;w.clampCameraToWorld();
        const center=()=>({x:c.x+g.canvas.width/(2*c.zoom),y:c.y+g.canvas.height/(2*c.zoom)});
        const before=center();w.zoomMapCamera(1.1);const after=center();
        const centered=Math.abs(before.x-after.x)<.01&&Math.abs(before.y-after.y)<.01;
        g.saveManager.openSaveLoadPanel();
        g.input.mouse.over=true;g.input.mouse.x=0;g.input.mouse.y=0;
        const panBefore={x:c.x,y:c.y};
        const moved=sim.updateMapCameraPan(.1);
        const isolated=!moved&&c.x===panBefore.x&&c.y===panBefore.y;
        const im=g.inputManager;im.rightPointerTracking=true;im.rightPointerMoved=true;
        im.partyPointerLeaveHandler();
        const cancelled=!im.rightPointerTracking&&!im.rightPointerMoved;
        return {centered,isolated,cancelled};
      } finally {
        g.saveManager.closeSaveLoadPanel();
        c.x=original.x;c.y=original.y;c.zoom=original.zoom;g.followParty=original.follow;
        g.input.mouse.over=original.over;g.input.mouse.x=original.mouseX;g.input.mouse.y=original.mouseY;
      }
    });
    if (!Object.values(cameraControl).every(Boolean)) throw new Error('Map control/camera mismatch: '+JSON.stringify(cameraControl));
    stage('map-control-camera-isolation',cameraControl);
    // Inspect the actual overview backing canvas against the runtime exploration layer.
    const knowledge = await page.evaluate(()=>{
      const g=window.game,ui=g.uiManager, map=g.state.map, fog=g.state.mapData?.fog || map?.fog;
      if (!ui.toggleWorldMapOverlay(true)) return {opened:false};
      try {
        const base=ui.worldMapOverlay.cache.baseCanvas;
        if (!base || !fog) return {opened:true,base:false};
        const ctx=base.getContext('2d');
        const pixels=ctx.getImageData(0,0,base.width,base.height).data;
        let hidden=0, leaked=0, visible=0;
        for(let y=0;y<base.height;y++)for(let x=0;x<base.width;x++){
          const tx=Math.min(map.width-1,Math.floor(x/base.width*map.width));
          const ty=Math.min(map.height-1,Math.floor(y/base.height*map.height));
          const i=(y*base.width+x)*4,level=fog[ty*map.width+tx];
          const dark=pixels[i]===16&&pixels[i+1]===18&&pixels[i+2]===20;
          if(level===0){hidden++;if(!dark)leaked++;}
          if(level===2&&!dark)visible++;
        }
        return {opened:true,base:true,hidden,leaked,visible};
      } finally {ui.toggleWorldMapOverlay(false);}
    });
    if (!knowledge.opened || !knowledge.base || !knowledge.hidden || knowledge.leaked!==0 || !knowledge.visible) throw new Error('World overview knowledge mismatch: '+JSON.stringify(knowledge));
    stage('world-overview-knowledge',knowledge);
    report.map = await page.evaluate(() => {
      const g = window.game, map = g?.worldManager?.state?.mapData || g?.state?.mapData;
      const canvas = document.getElementById('gameCanvas');
      return {
        started: Boolean(g?.started), mode: g?.state?.mode ?? null,
        width: map?.width ?? 0, height: map?.height ?? 0, terrainLength: map?.terrain?.length ?? 0,
        settlements: map?.settlements?.length ?? 0, roads: map?.roads?.length ?? 0,
        rivers: map?.rivers?.length ?? 0, crossings: map?.crossings?.length ?? 0,
        canvasWidth: canvas?.width ?? 0, canvasHeight: canvas?.height ?? 0,
        startModalHidden: document.getElementById('startModal')?.classList.contains('hidden') ?? false,
        bootErrorVisible: !(document.getElementById('bootNotice')?.classList.contains('hidden') ?? true),
      };
    });
    stage('full-runtime-world', report.map);
    await page.waitForTimeout(350);
    await page.screenshot({ path: imageDir + '/02-runtime-world.png', fullPage: true });
    if (report.map.width * report.map.height !== report.map.terrainLength) throw new Error('World layer dimensions mismatch');
    if (!report.map.settlements) throw new Error('World has no settlements');
    if (!report.map.canvasWidth || !report.map.canvasHeight) throw new Error('Canvas has zero dimensions');
    if (report.map.bootErrorVisible) throw new Error('Boot error banner visible');
    // Reference captures only: temporary procedural rendering, not final art acceptance.
    const zoomState = await page.evaluate(() => {
      const g=window.game,c=g.worldManager.getCameraSafe();
      const saved={x:c.x,y:c.y,zoom:c.zoom,follow:g.followParty,over:g.input.mouse.over};
      g.followParty=false;g.input.mouse.over=false;
      return saved;
    });
    report.worldVisualReferences=[];
    try {
      for (const [label,factor] of [['near',1.25],['far',0.60]]) {
        const zoom=await page.evaluate(f=>{
          const g=window.game,w=g.worldManager,c=w.getCameraSafe();
          w.zoomMapCamera(f);return c.zoom;
        },factor);
        if (!Number.isFinite(zoom)||zoom<=0) throw new Error('Invalid visual reference zoom');
        await page.waitForTimeout(450);
        const path=imageDir+'/world-'+label+'.png';
        await page.screenshot({path,fullPage:true});
        report.worldVisualReferences.push({label,zoom,path});
      }
      stage('temporary-world-visual-references',{captures:report.worldVisualReferences});
    } finally {
      await page.evaluate(saved=>{
        const g=window.game,c=g.worldManager.getCameraSafe();
        c.x=saved.x;c.y=saved.y;c.zoom=saved.zoom;
        g.followParty=saved.follow;g.input.mouse.over=saved.over;
        g.worldManager.clampCameraToWorld();
      },zoomState);
    }
    // CI runs in a disposable browser context: saving is safe and does not touch user files.
    const roundtrip = await page.evaluate(() => {
      const g = window.game;
      const capture = () => {
        const m = g.worldManager?.state?.mapData || g.state?.mapData;
        return {
          day: g.state?.day ?? null,
          gold: g.playerParty?.gold ?? null,
          x: g.playerParty?.x ?? null,
          y: g.playerParty?.y ?? null,
          factionId: g.playerParty?.factionId ?? null,
          worldWidth: m?.width ?? 0,
          worldHeight: m?.height ?? 0,
          settlements: m?.settlements?.length ?? 0,
          mode: g.state?.mode ?? null,
        };
      };
      const before = capture();
      const saveOk = g.saveManager?.quickSave?.() === true;
      const slotExists = g.saveManager?.saveSystem?.hasSlot?.('manual1') === true;
      const loadOk = saveOk ? g.saveManager?.quickLoad?.() === true : false;
      return { saveOk, slotExists, loadOk, before, after: capture() };
    });
    report.saveRoundtrip = roundtrip;
    stage('save-roundtrip', { saveOk: roundtrip.saveOk, slotExists: roundtrip.slotExists, loadOk: roundtrip.loadOk });
    if (!roundtrip.saveOk || !roundtrip.slotExists || !roundtrip.loadOk) {
      throw new Error('Quick save/load failed in disposable browser context');
    }
    for (const key of ['day', 'gold', 'factionId', 'worldWidth', 'worldHeight', 'settlements']) {
      if (roundtrip.before[key] !== roundtrip.after[key]) {
        throw new Error('Save round-trip mismatch at ' + key);
      }
    }
    await page.screenshot({ path: imageDir + '/03-after-save-load.png', fullPage: true });

    if (report.pageErrors.length) throw new Error('Uncaught page errors: ' + report.pageErrors.join('; '));
    if (report.firstPartyFailures.length) throw new Error('First-party requests failed');
    report.status = 'PASS_BOOT_WORLD_SAVELOAD';
    stage('completed', { status: report.status, consoleErrorCount: report.consoleErrors.length });
  } catch (error) {
    report.status = 'FAIL';
    report.pageErrors.push(String(error));
    console.error('[browser-world-smoke] ' + String(error));
    // Keep the original assertion and record the live mode if a transition interrupts the UI test.
    try {
      if (!page) throw new Error('Browser page not created');
      report.failureRuntime = await page.evaluate(() => {
        const g=window.game;
        return { mode:g?.state?.mode ?? null, gameMode:g?.mode ?? null,
          encounter:Boolean(g?.state?.encounter), day:g?.state?.day ?? null,
          hudHidden:document.getElementById('worldHud')?.hidden ?? null };
      });
      console.error('[browser-world-smoke] failure-runtime ' + JSON.stringify(report.failureRuntime));
      await page.screenshot({path:imageDir+'/failure-runtime.png',fullPage:true});
    } catch (diagnosticError) {
      console.error('[browser-world-smoke] diagnostic failure ' + String(diagnosticError));
    }
    process.exitCode = 1;
  } finally {
    writeFileSync(out, JSON.stringify(report, null, 2) + '\n');
    await browser.close();
  }
}

main().catch(err => {
  report.status = 'FAIL';
  report.pageErrors.push(String(err));
  mkdirSync(dirname(out), { recursive: true });
  writeFileSync(out, JSON.stringify(report, null, 2) + '\n');
  console.error(err);
  process.exitCode = 1;
});
