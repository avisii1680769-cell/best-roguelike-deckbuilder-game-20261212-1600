export const RELICS=[
['heart','Clockseed Heart','Heal 3 HP after every combat.','✿'],
['lens','Dewglass Lens','Draw 1 extra card at combat start.','◇'],
['spring','Golden Spring','Gain 1 Charge at combat start.','⚙'],
['hedge','Pocket Hedge','Start combat with 3 Thorns.','♠'],
['coin','Miser\u2019s Bell','Gain 12 extra gold after combat.','◉'],
['vial','Rootwater Vial','Rest sites heal 12 more HP.','♜'],
['anvil','Petal Anvil','Start combat with 2 Strength.','◆'],
['shield','Porcelain Aegis','Start each combat with 10 Block.','⬡'],
['crown','Crown of Seconds','Gain 1 extra energy on turn one.','♛'],
['book','Pressed Almanac','Draw 1 additional card each turn.','▤'],
['seedpod','Copper Seedpod','All enemies start with 2 Bloom.','❧'],
['moon','Amber Moon','Gain 1 Regen at combat start.','☾'],
['thornbell','Thornbell','Gain 2 Block whenever you play a Power.','♧']
].map(([id,name,text,icon])=>({id,name,text,icon}));
export const relic=id=>RELICS.find(r=>r.id===id);
export const has=(s,id)=>s.relics.includes(id);
