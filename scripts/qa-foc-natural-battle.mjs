import { readFile, mkdir, writeFile } from 'node:fs/promises';
import assert from 'node:assert/strict';

function loadEngine(html){
 const st=html.indexOf("class SoldierInstance"),en=html.indexOf("function projectActiveSector3D",st),b=html.indexOf("class RTSBattleEngine"),be=html.indexOf("class Battle3DPreviewController",b),bounds=html.indexOf("const DEFAULT_SECTOR_BOUNDS"),fn=html.indexOf("function deriveSectorViewBounds"),boundsEnd=html.indexOf("\n        }",fn)+10;
 return new Function(html.slice(st,en)+"\n"+html.slice(bounds,boundsEnd)+"\n"+html.slice(b,be)+"\nreturn {RTSBattleEngine,SectorManager,createTestBattleData};")();
}
function setup(lib,mode,reserve=false){
 const {RTSBattleEngine:E,SectorManager,createTestBattleData}=lib,data=createTestBattleData(),sm=new SectorManager();
 if(reserve)for(const g of data.playerGroups)if(g.sectorIndex!==0)g.tacticalReserve=true;
 sm.initSectors(3,data.playerGroups,data.enemyGroups);
 const e=Object.create(E.prototype);Object.assign(e,{controller:{sectorManager:sm},utilities:{terrainMode:mode,notify(){},close(){}},audio:new Proxy({}, {get:()=>()=>{}}),gameState:"IN_BATTLE",battleTime:0,aiCooldown:0,reportClock:0,events:[],activeTracers:[],stats:{},battleId:"qa",updateHUD(){},clearTargetPreview(){},showPostBattleScreen(){},syncLivingSoldiersToRenderer(){}});
 e.initSoldierInstances();return {e,sm,E};
}
function seeded(seed,fn){let x=seed,old=Math.random;Math.random=()=>((x=(Math.imul(1664525,x)+1013904223)>>>0)/4294967296);try{return fn()}finally{Math.random=old}}
function run(lib,seed,mode,plan,reserve){return seeded(seed,()=>{
 const {e,sm,E}=setup(lib,mode,reserve);
 if(plan==="advance")for(const s of sm.sectors)e.setSectorPlan(s.index,"advance");
 if(plan==="hold")e.battleObjective={x:0,z:0,radius:12,limit:180,state:"neutral",player:0,enemy:0};
 const initial=sm.sectors.flatMap(s=>s.getAllSoldiers()),ids=new Set(initial.map(u=>u.id));let violations=0;
 for(let i=0;i<3000&&e.gameState==="IN_BATTLE";i++){e.update(.1);if(i%100===0)for(const s of sm.sectors)for(const u of s.getAllSoldiers())if(u.alive&&!u.isReserve&&(!Number.isFinite(u.position.x)||!E.passable(s.terrainSpec,u.position.x,u.position.z)))violations++;}
 const final=sm.sectors.flatMap(s=>s.getAllSoldiers()),totals=side=>{const units=final.filter(u=>u.side===side);return {total:units.length,dead:units.filter(u=>!u.alive).length,captured:units.filter(u=>u.alive&&u.capturedBy).length,withdrawn:units.filter(u=>u.alive&&u.withdrawn).length,remaining:units.filter(u=>u.alive&&!u.capturedBy&&!u.withdrawn).length};};
 const p=totals("player"),en=totals("enemy");
 const integrity=ids.size===final.length&&final.every(u=>ids.has(u.id)&&Number.isFinite(u.hp)&&u.hp>=0&&u.hp<=u.maxHp&&u.alive===(u.hp>0))&&[p,en].every(v=>v.total===v.dead+v.captured+v.withdrawn+v.remaining);
 return {seed,mode,plan,reserve,duration:+e.battleTime.toFixed(1),winner:e.result?.winner||"unfinished",reason:e.result?.reason,violations,integrity,p,en};
})}
function duel(lib){return seeded(55,()=>{
 const {e,sm}=setup(lib,"plain"),s=sm.sectors[0],p=s.playerGroups[0].soldiers[0],n=s.enemyGroups[0].soldiers[0];s.playerGroups=[s.playerGroups[0]];s.enemyGroups=[s.enemyGroups[0]];s.playerGroups[0].soldiers=[p];s.enemyGroups[0].soldiers=[n];for(const [u,x] of [[p,-.5],[n,.5]]){u.hp=1;u.activeWeapon="pike";u.mountType="foot";u.position={x,y:0,z:0};u.timeSinceLastAttack=99;u.isReserve=false;u.currentOrder="hold";}
 e.updateCombat(.1);return {playerAlive:p.alive,enemyAlive:n.alive,playerKills:p.battleKills,enemyKills:n.battleKills};
})}

const html=await readFile('FOC-Visual-Sandbox/FallOfCavalry_PLAYABLE_RTS.html','utf8');
const engine=loadEngine(html),scenarios=[[1,"plain","manual",false],[1,"plain","manual",true],[2,"landscape","advance",false],[3,"landscape","hold",false],[4,"plain","advance",false],[5,"landscape","manual",false],[6,"plain","manual",true],[7,"landscape","advance",false]];
const results=scenarios.map(x=>run(engine,...x));const strike=duel(engine);
const report={scope:'actual battle engine, deterministic .1s simulation, rendering and audio omitted; not FPS',results,strike};
await mkdir('output/foc-natural-battle',{recursive:true});await writeFile('output/foc-natural-battle/report.json',JSON.stringify(report,null,2));console.log(JSON.stringify(report,null,2));
assert.ok(results.every(v=>v.winner!=='unfinished'&&v.integrity&&v.violations===0));assert.deepEqual(strike,{playerAlive:false,enemyAlive:false,playerKills:1,enemyKills:1});
