// Intent arrays are public information and execute without hidden attack rolls.
export const ENEMIES={
 hound:{name:'Thorn Hound',hp:24,shape:'hound',color:'#ae725d',pattern:[['attack',7],['debuff',2],['attack',5,2]]},
 wraith:{name:'Bell Wraith',hp:22,shape:'wraith',color:'#b6bacb',pattern:[['debuff',2],['attack',10],['defend',9]]},
 beetle:{name:'Gear Beetle',hp:28,shape:'beetle',color:'#c5a260',pattern:[['defend',8],['attack',6,2],['buff',2]]},
 moth:{name:'Mirror Moth',hp:23,shape:'moth',color:'#9ba6da',pattern:[['attack',4,2],['buff',3],['attack',9]]},
 giant:{name:'Root Giant',hp:38,shape:'giant',color:'#75a28a',pattern:[['charge',3],['attack',15],['defend',12]]},
 imp:{name:'Candle Imp',hp:22,shape:'imp',color:'#e1b46a',pattern:[['attack',6],['debuff',1],['attack',4,3]]},
 spider:{name:'Spindle Spider',hp:27,shape:'spider',color:'#bf89ab',pattern:[['debuff',2],['attack',4,3],['defend',7]]},
 knight:{name:'Rust Sentinel',hp:33,shape:'knight',color:'#b5876c',pattern:[['attack',11],['defend',10],['buff',2]]},
 gardener:{name:'The Brass Gardener',hp:100,shape:'giant',color:'#d8b76f',elite:true,pattern:[['attack',7,2],['buff',3],['summon',1],['attack',21]]},
 pendulum:{name:'Widow Pendulum',hp:92,shape:'moth',color:'#c4a7d5',elite:true,pattern:[['debuff',2],['attack',6,3],['defend',18],['attack',23]]},
 hourmother:{name:'THE HOURMOTHER',hp:220,shape:'boss',color:'#e2c98d',boss:true,pattern:[['attack',14],['summon',1],['debuff',2],['attack',7,3]]}
};
export function createEnemy(id,terrace=1,index=0){const d=ENEMIES[id],scale=1+(terrace-1)*.12;return {...d,id,uid:`${id}-${index}`,maxHp:Math.round(d.hp*scale),hp:Math.round(d.hp*scale),block:0,status:{},step:0,phase:1,flash:0};}
export function intent(e,target=null){const pattern=e.phase===2?[['attack',8,3],['summon',2],['buff',4],['attack',30]]:e.pattern;let [type,n,hits=1]=pattern[e.step%pattern.length];if(type==='attack')n=Math.max(1,Math.round(n*.72))+(e.status.strength||0);if(type==='attack')n=Math.floor(n*(e.status.weak?.75:1)*(target?.status.vulnerable?1.5:1));return {type,n,hits};}
