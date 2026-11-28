#!/usr/bin/env node
import { chromium } from 'playwright';
import { mkdir, writeFile } from 'node:fs/promises';
import { resolve } from 'node:path';
import { pathToFileURL } from 'node:url';
import assert from 'node:assert/strict';
const output=resolve('output/foc-imp01-hud');
await mkdir(output,{recursive:true});
const report={checks:[],errors:[]};
let browser;
try {
  browser=await chromium.launch({headless:false,executablePath:process.env.CHROME_PATH||'/usr/bin/google-chrome',args:['--no-sandbox','--disable-dev-shm-usage','--enable-webgl','--enable-unsafe-swiftshader','--use-gl=angle','--use-angle=swiftshader']});
  const page=await browser.newPage({viewport:{width:1400,height:900},deviceScaleFactor:1});
  page.on('pageerror',e=>report.errors.push(e.message));
  const check=(name,v)=>{assert.ok(v,name);report.checks.push(name)};
  await page.goto(pathToFileURL(resolve('FOC-Visual-Sandbox/FallOfCavalry_PLAYABLE_RTS.html')).href,{waitUntil:'domcontentloaded',timeout:45000});
  await page.locator('#btnStartBattleMain').waitFor({state:'visible',timeout:30000});
  await page.locator('#btnStartBattleMain').click({timeout:15000});
  await page.waitForFunction(()=>window.focBattleEngine?.gameState==='IN_BATTLE');
  await page.locator('#btnPauseBattle').click();
  check('live compact HUD visible',await page.locator('#rtsBattleHUD').isVisible());
  check('permanent army counters removed',await page.locator('#hudPlayerCount,#hudEnemyCount').count()===0);
  check('legacy console hidden by default',!(await page.locator('#rtsBottomConsole').isVisible()));
  check('pause is actual engine state',await page.evaluate(()=>window.focBattleEngine.isPaused===true && document.getElementById('btnPauseBattle').textContent==='Devam et'));
  await page.screenshot({path:resolve(output,'live-default.png')});
  await page.locator('#btnToggleLegacyControls').click();
  check('legacy console remains reachable',await page.locator('#rtsBottomConsole').isVisible());
  check('toggle accessibility state',await page.locator('#btnToggleLegacyControls').getAttribute('aria-expanded')==='true');
  await page.evaluate(()=>{const b=window.focBattleEngine;const sm=b.controller.renderer.selectionManager;if(sm?.clearSelection)sm.clearSelection();else sm?.clear?.();b.hud.render()});
  check('no selection does not invent army count',await page.locator('#rtsUnitTitle').textContent()==='Birlik seçilmedi');
  check('no selection disables all 14 command and formation controls',await page.locator('#rtsCommandBar button:disabled,#rtsFormationBar button:disabled').count()===14);
  check('no selection has no highlighted command',await page.locator('#rtsCommandBar button.active,#rtsFormationBar button.active').count()===0);
  const groups=await page.evaluate(()=>{
    const b=window.focBattleEngine, sm=b.controller.renderer.selectionManager;
    const c=sm.context(), entries=[...c.eligible.entries()], a=entries[0], d=entries.find(([,r])=>r.groupId!==a?.[1].groupId);
    if(!a||!d) throw Error('need two distinct visible friendly groups');
    const enemy=[...b.controller.renderer.soldierRegistry.records.entries()].find(([,r])=>r.side==='enemy');
    const expected=id=>c.groups.get(id).length;
    sm.select(a[0]);
    const one=sm.selectedGroupIds.size===1&&sm.getSelectedBattleSoldiers().length===expected(a[1].groupId);
    sm.select(d[0],true);
    const two=sm.selectedGroupIds.size===2&&sm.getSelectedBattleSoldiers().length===expected(a[1].groupId)+expected(d[1].groupId);
    sm.select(a[0],true);
    const toggle=sm.selectedGroupIds.size===1&&sm.selectedGroupIds.has(d[1].groupId);
    sm.select(enemy?.[0],true);
    const excludesEnemy=!!enemy&&sm.selectedGroupIds.size===1&&sm.getSelectedBattleSoldiers().every(s=>s.side==='player'&&s.alive&&!s.isReserve);
    sm.select(a[0],true); sm.assignControlGroup(1); sm.clear(); sm.recallControlGroup(1);
    const recall=sm.selectedGroupIds.size===2;
    // Real authoritative command changes only the selected groups.
    const outside=b.playerSoldiers.find(s=>s.alive&&!s.isReserve&&!sm.selectedGroupIds.has(s.groupId));
    if(outside)outside.currentOrder='move';
    b.applyOrderToSelected('hold','Konumu koru');
    const command=sm.getSelectedBattleSoldiers().every(s=>s.currentOrder==='hold')&&(!outside||outside.currentOrder==='move');
    const targetGroup=c.groups.get(a[1].groupId);
    const states=targetGroup.map(s=>({s,alive:s.alive,hp:s.hp}));
    targetGroup.forEach(s=>{s.alive=false;s.hp=0});
    const extinct=sm.getSelectedBattleSoldiers().every(s=>s.groupId!==a[1].groupId)&&!sm.selectedGroupIds.has(a[1].groupId);
    states.forEach(({s,alive,hp})=>{s.alive=alive;s.hp=hp});
    const noStale=sm.getSelectedBattleSoldiers().every(s=>s.groupId!==a[1].groupId);
    sm.select(null);const empty=sm.selectedGroupIds.size===0&&sm.getSelectedBattleSoldiers().length===0;
    // Use the real screen projection to select one visible group by marquee.
    const r=b.controller.renderer, w=r.mount.clientWidth,h=r.mount.clientHeight;
    // Independent camera-space projection; the game's helper is closure-private.
    const cam=r.cameraController.current;
    const {yaw,pitch,distance,targetX,targetZ}=cam;
    const sy=Math.sin(yaw),cy=Math.cos(yaw),sp=Math.sin(pitch),cp=Math.cos(pitch);
    const eye=[targetX+sy*cp*distance,sp*distance,targetZ+cy*cp*distance];
    const dot=(a,b)=>a.reduce((sum,v,i)=>sum+v*b[i],0);
    const project=s=>{
      const v=[s.x-eye[0],s.y-eye[1],s.z-eye[2]];
      const depth=dot(v,[-sy*cp,-sp,-cy*cp]);
      if(depth<=0.1)return null;
      const scale=1/Math.tan(21*Math.PI/180);
      return {x:w/2+dot(v,[cy,0,-sy])*scale*h/(2*depth),
              y:h/2-dot(v,[-sy*sp,cp,-cy*sp])*scale*h/(2*depth)};
    };
    const pick=entries.map(([id,s])=>({id,s,p:project(s)})).find(o=>o.p&&o.p.x>5&&o.p.x<w-5&&o.p.y>5&&o.p.y<h-5);
    if(!pick)throw Error('no projected friendly soldier on screen');
    sm.selectInScreenRect(pick.p.x-2,pick.p.y-2,pick.p.x+2,pick.p.y+2,false,r.cameraController,w,h);
    const marquee=sm.selectedGroupIds.has(pick.s.groupId)&&sm.getSelectedBattleSoldiers().filter(s=>s.groupId===pick.s.groupId).length===expected(pick.s.groupId);
    sm.selectGroup(d[1].groupId,true);
    // Shift marquee is a union and must not toggle off already selected groups.
    const beforeUnion=new Set(sm.selectedGroupIds);
    sm.selectInScreenRect(pick.p.x-2,pick.p.y-2,pick.p.x+2,pick.p.y+2,true,r.cameraController,w,h);
    const marqueeUnion=[...beforeUnion].every(id=>sm.selectedGroupIds.has(id))&&sm.selectedGroupIds.has(pick.s.groupId);
    sm.clear(); b.hud.render();
    return {one,two,toggle,excludesEnemy,recall,command,extinct,noStale,empty,marquee,marqueeUnion};
  });
  for(const [name,passed] of Object.entries(groups))check('IMP-02 '+name,passed);
  const mixed=await page.evaluate(()=>{
    const b=window.focBattleEngine, pair=b.playerSoldiers.filter(s=>s.alive&&!s.isReserve).slice(0,2);
    if(pair.length!==2)throw Error('need two live soldiers');
    b.controller.renderer.selectionManager.selectGroup(pair[0].groupId);
    pair[0].currentOrder='move';pair[1].currentOrder='hold';
    pair[0].formation='line';pair[1].formation='column';
    b.hud.render();
    return {order:document.getElementById('rtsUnitOrder').textContent,formation:document.getElementById('rtsUnitFormation').textContent};
  });
  check('mixed live values not falsely homogeneous',mixed.order==='Emir: Karışık'&&mixed.formation==='Diziliş: Karışık');
  check('selected commands enabled',await page.locator('#btnCmdHold').isEnabled());
  await page.evaluate(()=>{
    const b=window.focBattleEngine,r=b.controller.renderer;
    window.__imp01calls={battle:0,preview:0,formation:0,previewFormation:0};
    const orig=b.applyOrderToSelected.bind(b);
    b.applyOrderToSelected=(...a)=>{window.__imp01calls.battle++;return orig(...a)};
    const fo=b.applyFormationToSelected.bind(b);
    b.applyFormationToSelected=(...a)=>{window.__imp01calls.formation++;return fo(...a)};
    if(r.commandManager){const p=r.commandManager.executeCommand.bind(r.commandManager);r.commandManager.executeCommand=(...a)=>{window.__imp01calls.preview++;return p(...a)}}
    if(r.formationManager){const p=r.formationManager.setFormation.bind(r.formationManager);r.formationManager.setFormation=(...a)=>{window.__imp01calls.previewFormation++;return p(...a)}}
  });
  await page.locator('#btnCmdHold').click();
  await page.locator('#btnFormLine').click();
  const outcome=await page.evaluate(()=>{const b=window.focBattleEngine,v=b.hud.snapshot();b.controller._updateRTSHUD();return {calls:window.__imp01calls,order:v.order,formation:v.formation,text:document.getElementById('rtsUnitOrder').textContent}});
  check('live buttons do not run preview command handlers',outcome.calls.battle===1&&outcome.calls.formation===1&&outcome.calls.preview===0&&outcome.calls.previewFormation===0);
  check('card reflects actual state after command',outcome.order==='hold'&&outcome.formation==='line'&&outcome.text==='Emir: Konumu koru');
  const orders=await page.evaluate(()=>{
    const b=window.focBattleEngine,sm=b.controller.renderer.selectionManager;
    const members=sm.getSelectedBattleSoldiers(),s=members[0];
    const outside=b.playerSoldiers.find(u=>u.alive&&!u.isReserve&&!sm.selectedGroupIds.has(u.groupId));
    const outsideOrder=outside?.currentOrder;
    const enemy=b.enemySoldiers.find(u=>u.alive&&u.hp>0&&!u.isReserve);
    const bounds=b.orderBounds(),x=(bounds.minX+bounds.maxX)/2,z=(bounds.minZ+bounds.maxZ)/2;
    const pending=b.applyOrderToSelected('move').pending&&s.currentOrder==='hold';
    const bad=!b.issueGroundOrTargetOrder(Infinity,z).ok&&!!b.pendingOrder;
    const cancelled=b.cancelOrderTarget().ok&&!b.pendingOrder&&s.currentOrder==='hold';
    const move=b.issueMoveOrder(x,z).ok&&members.every(u=>u.currentOrder==='move'&&u.targetPos);
    const destination=JSON.stringify(s.targetPos);
    const cease=b.applyOrderToSelected('hold_fire').ok&&s.currentOrder==='move'&&s.firePolicy==='hold_fire'&&JSON.stringify(s.targetPos)===destination;
    const resume=b.applyOrderToSelected('fire_at_will').ok&&s.currentOrder==='move'&&s.firePolicy==='fire_at_will';
    const hold=b.applyOrderToSelected('hold').ok&&members.every(u=>u.currentOrder==='hold'&&!u.targetPos&&!u.targetWaypoints.length&&!u.isCharging);
    const invalid=!b.issueAttackOrder('not-a-real-group').ok&&s.currentOrder==='hold';
    const attack=b.issueAttackOrder(enemy.groupId).ok&&members.every(u=>u.currentOrder==='attack'&&u.attackGroupId===enemy.groupId);
    b.updatePlayerOrderTargets();
    const pursuit=members.every(u=>u.attackGroupId===enemy.groupId);
    const retreat=b.applyOrderToSelected('retreat').ok&&members.every(u=>u.currentOrder==='retreat'&&!u.attackGroupId&&b.validOrderPoint(u.targetPos.x,u.targetPos.z));
    const regroup=b.applyOrderToSelected('regroup').ok&&members.every(u=>u.currentOrder==='regroup'&&u.targetPos);
    const isolated=!outside||outside.currentOrder===outsideOrder;
    const attackMove=b.applyOrderToSelected('attack_move').pending&&b.issueGroundOrTargetOrder(x,z).ok&&s.currentOrder==='attack_move';
    b.applyOrderToSelected('hold');
    const origin=sm.selectedGroupIds.values().next().value;
    b.applyOrderToSelected('move');
    const other=[...sm.context().groups.keys()].find(id=>id!==origin);
    sm.selectGroup(other);
    const before=sm.getSelectedBattleSoldiers().map(u=>({u,order:u.currentOrder,target:u.targetPos}));
    const stale=!b.issueGroundOrTargetOrder(x,z).ok&&!b.pendingOrder&&before.every(({u,order,target})=>u.currentOrder===order&&u.targetPos===target);
    sm.selectGroup(origin);
    return {pending,bad,cancelled,move,cease,resume,hold,invalid,attack,pursuit,retreat,regroup,isolated,attackMove,stale};
  });
  for(const [name,passed] of Object.entries(orders))check('IMP-03 '+name,passed);
  const formations=await page.evaluate(()=>{
    const b=window.focBattleEngine,sm=b.controller.renderer.selectionManager;
    const groups=[...sm.context().groups.keys()];
    const first=groups[0],second=groups[1];
    sm.selectGroup(first);
    const members=sm.getSelectedBattleSoldiers();
    const layouts={};
    for(const form of ['line','column','wedge','loose','skirmish','circle']){
      const ok=b.applyFormationToSelected(form).ok;
      const slots=members.map(s=>[s.targetPos.x,s.targetPos.z]);
      layouts[form]={ok:ok&&members.every(s=>s.formation===form),slots};
    }
    const distinct=Object.values(layouts).every(x=>x.ok)&&new Set(Object.values(layouts).map(x=>JSON.stringify(x.slots))).size===6;
    b.applyFormationToSelected('column');
    sm.selectGroup(second);
    b.applyFormationToSelected('wedge');
    sm.selectGroup(first,true);
    const bounds=b.orderBounds(),x=(bounds.minX+bounds.maxX)/2,z=(bounds.minZ+bounds.maxZ)/2;
    const accepted=b.issueMoveOrder(x,z).ok;
    const all=sm.getSelectedBattleSoldiers();
    const firstMembers=all.filter(s=>s.groupId===first),secondMembers=all.filter(s=>s.groupId===second);
    const preserved=accepted&&firstMembers.every(s=>s.formation==='column')&&secondMembers.every(s=>s.formation==='wedge');
    const gap=Math.min(...firstMembers.flatMap(a=>secondMembers.map(d=>Math.hypot(a.targetPos.x-d.targetPos.x,a.targetPos.z-d.targetPos.z))));
    const separate=gap>=4.99;
    const edge=b.issueMoveOrder(bounds.maxX,bounds.maxZ).ok&&all.every(s=>b.validOrderPoint(s.targetPos.x,s.targetPos.z))&&new Set(all.map(s=>JSON.stringify(s.targetPos))).size===all.length;
    const next=b.applyFormationToSelected('loose').ok&&all.every(s=>s.currentOrder==='move'&&s.formation==='loose');
    b.applyOrderToSelected('hold');sm.selectGroup(first);
    return {distinct,preserved,separate,edge,next};
  });
  for(const [name,passed] of Object.entries(formations))check('IMP-04 '+name,passed);
  await page.screenshot({path:resolve(output,'legacy-opt-in.png')});
  await page.locator('#btnToggleLegacyControls').click();
  check('console can close',!(await page.locator('#rtsBottomConsole').isVisible()));
  await page.evaluate(()=>window.focBattleEngine.returnToMenu());
  check('HUD hidden on return',!(await page.locator('#rtsBattleHUD').isVisible()));
  await page.locator('#btnStartBattleMain').click();
  check('restart resets temporary panel',!(await page.locator('#rtsBottomConsole').isVisible()));
  check('restart resets pause',await page.evaluate(()=>!window.focBattleEngine.isPaused));
  await page.locator('#btnPauseBattle').click();
  const sectorReset=await page.evaluate(()=>{
    const b=window.focBattleEngine, sm=b.controller.renderer.selectionManager;
    const g=[...sm.context().groups.keys()][0];
    if(!g)throw Error('no group on restart');
    const restartEmpty=sm.selectedGroupIds.size===0&&sm.controlGroups.size===0;
    sm.selectGroup(g);sm.assignControlGroup(1);
    const prior=b.activeSector.sectorId;
    b.controller.selectSector(1);
    const switched=b.activeSector.sectorId!==prior;
    const cleared=sm.getSelectedBattleSoldiers().length===0&&sm.selectedGroupIds.size===0&&!sm.recallControlGroup(1);
    b.controller.selectSector(0);
    return {restartEmpty,switched,cleared,backEmpty:sm.getSelectedBattleSoldiers().length===0};
  });
  for(const [name,passed] of Object.entries(sectorReset))check('IMP-02 '+name,passed);
  assert.deepEqual(report.errors,[]);
  report.pass=true;
}catch(e){report.pass=false;report.errors.push(String(e.stack||e));process.exitCode=1}
finally{await browser?.close();await writeFile(resolve(output,'report.json'),JSON.stringify(report,null,2));console.log(JSON.stringify(report,null,2))}
