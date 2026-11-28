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
 if(plan==="advance"||plan==="defend")for(const s of sm.sectors)e.setSectorPlan(s.index,plan);
 if(plan==="mixed"){for(const s of sm.sectors)e.setSectorPlan(s.index,s.index===0?"defend":"advance");}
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

function tacticalChecks(lib){
 const {e,sm,E}=setup(lib,"plain");const s=sm.sectors[0],a=s.playerGroups[3].soldiers[0],b=s.enemyGroups[0].soldiers[0];e.battleTime=10;a.position={x:0,y:0,z:0};b.position={x:2,y:0,z:0};a.currentOrder='attack';a.chargeReadyUntil=12;a.chargeHeading={x:1,z:0};b.currentOrder='hold';e.bracePike(b,-Math.PI/2);const braced=e.calculateChargeDamage(a,b);const repeat=e.calculateChargeDamage(a,b);a.currentOrder='attack';a.chargeReadyUntil=12;a.chargeHeading={x:1,z:0};b.isBraced=false;const open=e.calculateChargeDamage(a,b);a.currentOrder='move';a.chargeReadyUntil=12;a.chargeHeading={x:1,z:0};const move=e.calculateChargeDamage(a,b);
 sm.activeSectorIndex=1;s.terrainSpec=E.terrainSpec(1,true);sm.activeSectorIndex=0;const shooter=s.playerGroups[1].soldiers[0];shooter.position={x:-16,y:0,z:-8};const hidden={alive:true,hp:100,position:{x:-10,z:-8}},seen={alive:true,hp:100,position:{x:-15,z:-2}};const target=e.combatContact(shooter,[hidden,seen]).target;
 return {braced:braced.chargeBroken&&braced.cavCounterDamage>open.cavCounterDamage,oneShock:repeat.cavCounterDamage===0,ordinaryMove:move.cavCounterDamage===0,visibleAlternative:target===seen};
}
function cameraInvariant(lib){function one(index){return seeded(78,()=>{const {e,sm}=setup(lib,"plain");sm.activeSectorIndex=index;for(let i=0;i<800&&e.gameState==='IN_BATTLE';i++)e.update(.1);return JSON.stringify({winner:e.result?.winner,time:e.battleTime,units:sm.sectors.flatMap(s=>s.getAllSoldiers().map(u=>[u.id,u.hp,u.position.x,u.position.z,u.withdrawn,u.capturedBy]))});});}return one(0)===one(2);}


function terrainBattle(lib,seed,index){return seeded(seed,()=>{
 const {e,sm,E}=setup(lib,"landscape"),s=sm.sectors[index];
 for(const t of sm.sectors)if(t!==s){t.playerGroups=[];t.enemyGroups=[];}
 for(const [groups,x,z] of [[s.playerGroups,-30,0],[s.enemyGroups,30,12]])for(const g of groups){const dx=x-g.anchor.x,dz=z-g.anchor.z;g.anchor={x,z};for(const u of g.soldiers){u.position.x+=dx;u.position.z+=dz;}}
 e.initSoldierInstances();e.setSectorPlan(index,"advance");const cross=new Set(),units=s.getAllSoldiers();let bad=0,initial=0;
 for(const u of units)if(!E.passable(s.terrainSpec,u.position.x,u.position.z))initial++;
 for(let i=0;i<3000&&e.gameState==="IN_BATTLE";i++){e.update(.1);for(const u of units)if(u.alive&&!u.isReserve){if(!E.passable(s.terrainSpec,u.position.x,u.position.z))bad++;if(u.side==="player"&&u.position.x>3.2||u.side==="enemy"&&u.position.x< -3.2)cross.add(u.id);}}
 return {seed,index,initial,bad,cross:cross.size,duration:+e.battleTime.toFixed(1),winner:e.result?.winner||"unfinished"};
})}
function rangedStops(lib){const {e,sm}=setup(lib,"plain"),s=sm.sectors[0],pg=s.playerGroups[0],eg=s.enemyGroups[1];s.playerGroups=[pg];s.enemyGroups=[eg];const p1=pg.soldiers[0],p2=pg.soldiers[1],n1=eg.soldiers[0],n2=eg.soldiers[1];pg.soldiers=[p1,p2];eg.soldiers=[n1,n2];p1.position={x:0,y:0,z:0};p2.position={x:-50,y:0,z:0};n1.position={x:12,y:0,z:0};n2.position={x:50,y:0,z:0};for(const u of [p1,p2,n1,n2]){u.isReserve=false;u.alive=true;u.hp=100;}e.updateEnemyAI();return n1.targetPos===null&&n2.targetPos!==null;}


function defenseChecks(lib){return seeded(91,()=>{
 const {e,sm}=setup(lib,"plain"),s=sm.sectors[0],g=s.playerGroups[0],u=g.soldiers[0],c=s.enemyGroups[3].soldiers[0];
 e.setSectorPlan(0,'defend');const guard=u.isBraced&&u.currentOrder==='hold'&&u.defensePlanReady&&u.holdPolicy==='balanced';
 const cavalry=s.playerGroups[3].soldiers.find(v=>!v.isReserve);const bounded=cavalry.holdPolicy==='limited'&&!cavalry.isBraced&&!!cavalry.holdAnchor;
 const gun=s.playerGroups[1].soldiers[0],gunHold=gun.holdPolicy==='balanced'&&!gun.isBraced&&!gun.targetPos;
 s.manualGroups.add(g.id);u.currentOrder='move';e.setSectorPlan(0,'advance');const manual=u.currentOrder==='move';
 u.currentOrder='hold';u.targetPos=null;u.isMoving=false;u.position={x:0,y:0,z:0};e.bracePike(u,Math.PI/2);c.position={x:2,y:0,z:0};const front=e.pikeReadyAgainst(u,c);c.position.x=-2;const rear=!e.pikeReadyAgainst(u,c);c.position.x=2;u.isMoving=true;const moving=!e.pikeReadyAgainst(u,c);u.isMoving=false;
 g.formation='line';g.formationYaw=Math.PI/2;g.soldiers=g.soldiers.slice(0,3);for(const [i,v] of g.soldiers.entries()){v.alive=true;v.hp=100;v.isReserve=false;v.position={x:0,y:0,z:i*1.7};}const line=e.formationProtection(u,c,false,s)<1;c.position.x=-2;const flank=e.formationProtection(u,c,false,s)===1;c.position.x=2;g.soldiers[1].position.z=10;g.soldiers[2].position.z=20;const broken=e.formationProtection(u,c,false,s)===1;g.formation='skirmish';const sparse=e.formationProtection(u,c,true,s)<1;g.soldiers[1].position.z=1;const crowded=e.formationProtection(u,c,true,s)===1;g.soldiers[1].isReserve=true;g.soldiers[2].isReserve=true;const alone=e.formationProtection(u,c,true,s)===1;
 const armor=e.armorProtection(gun,false)<e.armorProtection(gun,true)&&e.armorProtection(u,false)===1;
 const eg=s.enemyGroups[0],enemy=eg.soldiers[0];for(const v of eg.soldiers){v.position={x:10,y:0,z:0};v.isReserve=false;}s.playerGroups=[s.playerGroups[3]];for(const v of s.playerGroups[0].soldiers){v.position={x:40,y:0,z:0};v.isReserve=true;}cavalry.position={x:20,y:0,z:0};cavalry.isReserve=false;cavalry.isCharging=true;cavalry.currentOrder='attack';e.updateEnemyAI();const enemyBrace=enemy.isBraced&&enemy.currentOrder==='hold';cavalry.isCharging=false;e.updateEnemyAI();const enemyRelease=!enemy.isBraced&&enemy.currentOrder==='attack';
 return {guard,bounded,gunHold,manual,front,rear,moving,line,flank,broken,sparse,crowded,alone,armor,enemyBrace,enemyRelease};
})}


function simultaneousBrace(lib){return seeded(112,()=>{
 const {e,sm}=setup(lib,'plain'),s=sm.sectors[0],pg=s.playerGroups[0],rg=s.enemyGroups[0],cg=s.enemyGroups[3],p=pg.soldiers[0],rear=rg.soldiers[0],front=cg.soldiers[0];
 s.playerGroups=[pg];s.enemyGroups=[rg,cg];pg.soldiers=[p];rg.soldiers=[rear];cg.soldiers=[front];
 for(const [u,x] of [[p,0],[rear,-1.5],[front,2]]){u.alive=true;u.isReserve=false;u.hp=u.maxHp=100;u.position={x,y:0,z:0};u.isMoving=false;u.targetPos=null;u.fatigue=0;u.currentOrder='attack';u.timeSinceLastAttack=99;}
 p.currentOrder='hold';e.bracePike(p,Math.PI/2);rear.timeSinceLastAttack=0;front.chargeReadyUntil=2;front.chargeHeading={x:-1,z:0};front.activeWeapon='war_lance';
 e.updateCombat(.1);return front.hp===100-Math.round(65*e.constructor.COMBAT_PACING.damage)&&!p.isBraced;
})}

const html=await readFile('FOC-Visual-Sandbox/FallOfCavalry_PLAYABLE_RTS.html','utf8');
const engine=loadEngine(html),scenarios=[[11,"plain","manual",false],[12,"plain","manual",false],[13,"plain","manual",false],[11,"plain","advance",false],[12,"plain","advance",false],[13,"plain","advance",false],[11,"landscape","manual",false],[12,"landscape","manual",false],[13,"landscape","manual",false],[11,"landscape","advance",false],[12,"landscape","advance",false],[13,"landscape","advance",false],[1,"plain","manual",true],[3,"landscape","hold",false],[6,"plain","manual",true],[4,"plain","advance",false],[5,"landscape","manual",false],[21,"plain","mixed",false],[22,"plain","mixed",false],[23,"plain","mixed",false],[11,"plain","defend",false],[12,"plain","defend",false],[13,"plain","defend",false],[11,"landscape","defend",false],[12,"landscape","defend",false],[13,"landscape","defend",false]];
const results=scenarios.map(x=>run(engine,...x));const strike=duel(engine);const tactical=tacticalChecks(engine),camera=cameraInvariant(engine),rangedContact=rangedStops(engine),terrain=[31,32,33].flatMap(seed=>[1,2].map(index=>terrainBattle(engine,seed,index)));
const report={scope:'actual battle engine, deterministic .1s simulation, rendering and audio omitted; not FPS',results,strike,tactical,camera,rangedContact,terrain,defense:defenseChecks(engine),simultaneousBrace:simultaneousBrace(engine)};
await mkdir('output/foc-natural-battle',{recursive:true});await writeFile('output/foc-natural-battle/report.json',JSON.stringify(report,null,2));console.log(JSON.stringify(report,null,2));
assert.ok(results.every(v=>v.winner!=='unfinished'&&v.integrity&&v.violations===0));assert.deepEqual(strike,{playerAlive:false,enemyAlive:false,playerKills:1,enemyKills:1});

assert.ok(Object.values(tactical).every(Boolean));assert.ok(camera,'camera selection must not change simulated outcome');

assert.ok(rangedContact,'ranged AI stops in contact while out-of-range soldier moves');assert.ok(terrain.every(v=>v.initial===0&&v.bad===0&&v.cross>0&&v.winner!=='unfinished'),'forced terrain crossings');

assert.ok(Object.values(report.defense).every(Boolean),'directional guard, local formation support, armor, defense and manual priority');

assert.ok(report.simultaneousBrace,'same-step rear turn must not erase the front pike counter');
