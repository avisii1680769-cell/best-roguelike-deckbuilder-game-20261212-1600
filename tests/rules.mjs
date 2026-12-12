import assert from 'node:assert/strict';
import {createHash} from 'node:crypto';
import {newRun,beginCombat,playCard,endTurn,damage,resolve,checkCombat,visit,chooseReward} from '../game/src/combat.js';
import {CARDS,cost} from '../game/src/cards.js';
import {random,shuffle} from '../game/src/rng.js';
import {roomAction} from '../game/src/shop-events.js';
import {reachable} from '../game/src/map-gen.js';
function invariant(s){const zones=[s.draw,s.hand,s.discard,s.exhaust,s.powers,s.limbo].flat();assert.equal(zones.length,s.deck.length);assert.equal(new Set(zones.map(c=>c.uid)).size,s.deck.length);assert.ok(s.energy>=0);}
let actions=0,damageTotal=0,blockTotal=0;
function replay(seed){let s=newRun(seed);for(let fight=0;fight<20;fight++){s.hp=s.maxHp=99999;beginCombat(s,['giant','beetle']);for(let t=0;t<50&&s.mode==='combat';t++){invariant(s);for(let n=0;n<10;n++){let i=s.hand.findIndex(c=>cost(s,c)<=s.energy),target=s.enemies.findIndex(e=>e.hp>0);if(i<0)break;const hp=s.enemies.reduce((n,e)=>n+e.hp,0),b=s.block;playCard(s,i,target);damageTotal+=hp-s.enemies.reduce((n,e)=>n+e.hp,0);blockTotal+=Math.max(0,s.block-b);invariant(s);actions++;if(s.mode!=='combat')break;}if(s.mode==='combat'){endTurn(s);invariant(s);actions++;}s.events=[];}}return createHash('sha256').update(JSON.stringify({...s,rng:null,uid:null})).digest('hex');}
for(let i=0;i<30;i++)replay(i+1);const a=replay(100),b=replay(100);assert.equal(a,b);
const counts=new Map(),r=random(54);for(let i=0;i<24000;i++){const key=shuffle([0,1,2,3],r).join('');counts.set(key,(counts.get(key)||0)+1);}const chi=[...counts.values()].reduce((n,c)=>n+(c-1000)**2/1000,0);assert.equal(counts.size,24);assert.ok(chi<41);
let s=newRun(5);beginCombat(s,['hound']);s.block=10;const hp=s.hp;damage(s,s,7,s.enemies[0]);assert.equal(s.hp,hp);assert.equal(s.block,3);s.enemies[0].status.poison=5;const ehp=s.enemies[0].hp;endTurn(s);assert.equal(s.enemies[0].hp,ehp-5);assert.equal(s.enemies[0].status.poison,4);
s=newRun(5);beginCombat(s,['giant']);s.enemies[0].status.bloom=2;resolve(s,{id:'seed'},s.enemies[0]);assert.equal(s.enemies[0].status.bloom,0);s.last={id:'prune'};const eb=s.enemies[0].hp;resolve(s,{id:'echo'},s.enemies[0]);assert.equal(s.enemies[0].hp,eb-8);resolve(s,{id:'echo'},s.enemies[0],8);assert.ok(s.log.includes('Echo depth cap reached'));
for(const id of Object.keys(CARDS))for(const up of [false,true]){s=newRun(7);beginCombat(s,['giant','hound']);s.last={id:'prune'};resolve(s,{id,up},s.enemies[0]);assert.ok(Number.isFinite(s.hp)&&Number.isFinite(s.energy));}
let wins=0,losses=0,turns=0;for(let seed=1;seed<=40;seed++){s=newRun(seed);let limit=0;while(!['victory','defeat'].includes(s.mode)&&limit++<2000){if(s.mode==='map'){const ns=s.map.filter(n=>reachable(s,n));const n=ns.sort((a,b)=>['rest','treasure','event','battle','shop','elite','boss'].indexOf(a.type)-['rest','treasure','event','battle','shop','elite','boss'].indexOf(b.type))[0];assert.ok(n);visit(s,n.id);}else if(s.mode==='combat'){let played=false;for(let i=0;i<s.hand.length;i++){if(cost(s,s.hand[i])<=s.energy){playCard(s,i,s.enemies.findIndex(e=>e.hp>0));played=true;break;}}if(!played){endTurn(s);turns++;}}else if(s.mode==='reward')chooseReward(s,0);else {if(s.mode==='rest')roomAction(s,'heal');if(s.mode==='event')roomAction(s,'safe');roomAction(s,'leave');}}if(s.mode==='victory')wins++;else losses++;}
// Killing the Hourmother ends the run even with living summons.
s=newRun(77);beginCombat(s,['hourmother','imp']);damage(s,s.enemies[0],999,null,true);checkCombat(s);assert.equal(s.mode,'victory');assert.ok(s.enemies[1].hp>0);
// Visible Weak-modified intent equals the actual unblocked hit.
s=newRun(78);beginCombat(s,['hound']);s.enemies[0].status.weak=2;s.block=0;const old=s.hp;endTurn(s);assert.equal(old-s.hp,3);
console.log(JSON.stringify({cardDefinitions:Object.keys(CARDS).length,randomLegalActions:actions,zoneInvariant:'pass',shuffleOrders:counts.size,shuffleChiSquare:chi,replayHash:a,damagePerAction:damageTotal/actions,blockPerAction:blockTotal/actions,fullRuns:{wins,losses,turns},statusAndAllCardEffects:'pass'},null,2));
