import {setContext} from './draw.js';
import {newRun,beginCombat,visit,playCard,endTurn,chooseReward,damage,checkCombat} from './combat.js';
import {render} from './render.js';
import {bindInput} from './input.js';
import {sound} from './audio.js';
import {shotState} from './shots.js';
const canvas=document.querySelector('canvas');setContext(canvas.getContext('2d'));
const query=new URLSearchParams(location.search);let seed=Number(query.get('seed'))||73519;let s=query.has('shot')?shotState(query.get('shot'),seed):newRun(seed);if(!query.has('shot'))s.mode='title';let clock=query.has('shot')?2:0;const mouse=bindInput(canvas,()=>s,()=>{s=newRun(++seed);});
function update(ms){const dt=query.has('shot')?0:Math.min(ms/1000,.1);if(s.overlay!=='pause'){clock+=dt;s.elapsed+=dt;}for(const event of s.events.splice(0)){s.fx.push({...event,life:event.type==='sweep'?.6:1,max:event.type==='sweep'?.6:1});if(event.type==='hit')s.shake=s.reduceMotion?0:.7;if(!query.has('shot'))sound(event.type);}s.shake=Math.max(0,(s.shake||0)-dt*3);s.fx=s.fx.filter(f=>(f.life-=dt)>0);s.enemies.forEach(e=>e.flash=Math.max(0,e.flash-dt));render(s,clock,mouse);}
let last=0;function frame(now){update(now-last);last=now;requestAnimationFrame(frame);}requestAnimationFrame(frame);
window.advanceTime=ms=>{for(let n=0;n<ms;n+=16.6667)update(16.6667);};
window.render_game_to_text=()=>JSON.stringify({coordinateSystem:'1280x800; origin top-left, x right, y down',mode:s.mode,overlay:s.overlay,mapOpen:s.mapOpen,seed:s.seed,floor:s.floor,hp:s.hp,block:s.block,energy:s.energy,status:s.status,turn:s.turn,hand:s.hand.map((c,i)=>({index:i,id:c.id,up:c.up})),selected:s.selected,target:s.target,deck:s.deck.length,draw:s.draw.length,discard:s.discard.length,exhaust:s.exhaust.length,powers:s.powers.length,gold:s.gold,relics:s.relics,potions:s.potions,enemies:s.enemies.map(e=>({id:e.id,hp:e.hp,block:e.block,status:e.status,phase:e.phase})),current:s.current,score:s.score,log:s.log});
// Local deterministic testing hooks use exactly the production rules and renderer.
window.thornclock={get state(){return s;},newRun:n=>s=newRun(n),shot:n=>s=shotState(n,73519),begin:ids=>beginCombat(s,ids),visit:id=>visit(s,id),play:(i,t)=>playCard(s,i,t),end:()=>endTurn(s),reward:i=>chooseReward(s,i),damage:(target,n)=>damage(s,target,n,null,true),check:()=>checkCombat(s)};
