// All effects pass through the same bounded interpreter. Upgrades improve op values.
const rows=[
['prune','Pruning Knife','Attack',1,'Bloom','Common','Deal 8 damage.',['hit',8]],
['shelter','Glass Shelter','Skill',1,'Thorn','Common','Gain 8 Block.',['block',8]],
['seed','Seed the Hours','Attack',1,'Bloom','Common','Deal 5. Plant 2 Bloom.',['hit',5],['bloom',2]],
['wind','Wind the Key','Skill',0,'Gear','Common','Gain 2 Charge. Exhaust.',['charge',2]],
['petal','Petal Volley','Attack',1,'Bloom','Common','Deal 4 damage twice.',['hit',4],['hit',4]],
['sprout','Second Spring','Skill',1,'Bloom','Common','Plant 3 Bloom. Draw 1.',['bloom',3],['draw',1]],
['pollen','Pollen Hour','Skill',1,'Bloom','Common','Apply 5 Ticking Thorns.',['poison',5]],
['briar','Briar Mantle','Power',1,'Thorn','Uncommon','Gain 3 Thorns this combat.',['thorns',3]],
['cog','Cogwheel Cut','Attack',1,'Gear','Common','Deal 8. Gain 1 Charge.',['hit',8],['charge',1]],
['rewind','Rewind','Skill',1,'Thorn','Uncommon','Echo your last non-Echo card.',['echo',1]],
['bulwark','Bronze Bulwark','Skill',2,'Gear','Common','Gain 15 Block. Retain.',['block',15]],
['sap','Sapping Tendril','Attack',1,'Bloom','Common','Deal 5. Apply 2 Weak.',['hit',5],['weak',2]],
['crack','Cracked Dial','Attack',1,'Gear','Common','Deal 7. Apply 2 Vulnerable.',['hit',7],['vulnerable',2]],
['dew','Dew Collector','Skill',1,'Bloom','Uncommon','Gain 3 Regen. Exhaust.',['regen',3]],
['gear','Pocket Escapement','Power',2,'Gear','Rare','Gain 1 extra energy each turn. Innate.',['engine',1]],
['overclock','Overclock','Skill',0,'Gear','Uncommon','Gain 2 energy. Lose 3 HP. Exhaust.',['energy',2],['hurt',3]],
['harvest','Brass Harvest','Attack',2,'Bloom','Uncommon','Deal 13. Plant 3 Bloom.',['hit',13],['bloom',3]],
['thorn','Thorn Reversal','Attack',1,'Thorn','Uncommon','Deal damage equal to Block + 4.',['shieldhit',4]],
['mirror','Mirror Nursery','Power',2,'Thorn','Rare','First card each turn is echoed.',['mirror',1]],
['lattice','Living Lattice','Skill',1,'Thorn','Common','Gain 7 Block and 1 Thorns.',['block',7],['thorns',1]],
['burst','Bloom Detonation','Attack',2,'Bloom','Rare','Deal 10. Plant 6 Bloom.',['hit',10],['bloom',6]],
['clock','Clocksmith\u2019s Focus','Skill',0,'Gear','Uncommon','Draw 2. Exhaust.',['draw',2]],
['reserve','Reserve Spring','Skill',1,'Gear','Common','Gain 9 Block and 2 Charge.',['block',9],['charge',2]],
['sickle','Crescent Sickle','Attack',2,'Bloom','Uncommon','Deal 11 to ALL enemies.',['allhit',11]],
['garden','Endless Garden','Power',2,'Bloom','Rare','Plant 2 Bloom on ALL each turn.',['garden',2]],
['veil','Mothwing Veil','Skill',1,'Thorn','Uncommon','Gain 8 Block. Draw 1. Retain.',['block',8],['draw',1]],
['rust','Rust Sermon','Skill',1,'Gear','Uncommon','Apply 3 Weak to ALL enemies.',['allweak',3]],
['steel','Tempered Petal','Power',1,'Gear','Uncommon','Gain 2 Strength this combat.',['strength',2]],
['needle','Needle of Noon','Attack',0,'Thorn','Common','Deal 4. Exhaust.',['hit',4]],
['sun','Stolen Sunlight','Skill',1,'Bloom','Rare','Heal 7 HP. Exhaust.',['heal',7]],
['root','Rootbound Oath','Power',2,'Thorn','Rare','Gain 5 Thorns and 6 Block.',['thorns',5],['block',6]],
['minute','Borrowed Minute','Skill',1,'Gear','Uncommon','Draw 3. Gain 1 Charge.',['draw',3],['charge',1]],
['eclipse','Eclipse Engine','Attack',3,'Gear','Rare','Deal 30. Retain.',['hit',30]],
['spore','Spore Cathedral','Skill',2,'Bloom','Rare','Apply 8 Ticking Thorns to ALL.',['allpoison',8]],
['echo','Echo in Amber','Skill',0,'Thorn','Rare','Echo your last card. Exhaust.',['echo',1]],
['bastion','Thousandfold Hedge','Skill',3,'Thorn','Rare','Gain 28 Block and 3 Thorns.',['block',28],['thorns',3]],
['oil','Silver Lubricant','Skill',1,'Gear','Uncommon','Cards cost 1 less this turn. Exhaust.',['discount',1]],
['wake','Wake the Orchard','Attack',1,'Bloom','Uncommon','Plant 2 Bloom on ALL. Deal 5 to ALL.',['allbloom',2],['allhit',5]],
['chime','Funeral Chime','Attack',2,'Thorn','Rare','Deal 8 three times. Exhaust.',['hit',8],['hit',8],['hit',8]]
];
export const CARDS=Object.fromEntries(rows.map(([id,name,type,cost,family,rarity,text,...ops])=>[id,{id,name,type,cost,family,rarity,text,ops,exhaust:text.includes('Exhaust'),retain:text.includes('Retain'),innate:text.includes('Innate')} ]));
export const starter=['prune','prune','prune','prune','shelter','shelter','shelter','seed','wind','lattice'];
export function def(c){return CARDS[c.id];}
export function cardName(c){return def(c).name+(c.up?'+':'');}
export function value(c,op,n){return n+(c.up?(['hit','allhit','block','shieldhit','heal'].includes(op)?3:['hurt'].includes(op)?0:1):0);}
export function rules(c){const d=def(c);if(!c.up)return d.text;const changed=new Map(d.ops.map(([op,n])=>[String(n),String(value(c,op,n))]));let t=d.text.replace(/\d+/g,n=>changed.get(n)||n);if(d.ops.some(o=>o[0]==='echo'))t='Echo your last non-Echo card twice.'+(d.exhaust?' Exhaust.':'');if(d.ops.some(o=>o[0]==='mirror'))t='First 2 cards each turn are echoed.';return t;}
export function cost(s,c){return Math.max(0,def(c).cost-(s.discount||0));}
