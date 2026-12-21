import fs from 'node:fs';
import vm from 'node:vm';
import assert from 'node:assert/strict';
const src=fs.readFileSync(new URL('../src/features/phase3.js',import.meta.url),'utf8');
const db=new Map();
const U={who:'learner',settings:{lang:0}};
let state=[],index;
const ctx={U,xu:false,G:t=>t.split('|')[U.settings.lang]??t.split('|')[0],localStorage:{getItem:k=>db.get(k),setItem:(k,v)=>db.set(k,v)},x:{
 createElement:(tag,props,...children)=>({tag,props,children:children.flat()}),
 useState:init=>{const i=index++;if(!(i in state))state[i]=typeof init==='function'?init():init;return [state[i],v=>state[i]=v]}
}};
vm.runInNewContext(src,ctx);
const labs=ctx.koderaInvestigations();
assert.equal(Object.keys(labs).length,12);
for(const lang of [0,1])for(const [lab,ex] of Object.entries(labs)){
 U.settings.lang=lang;U.who='learner'+lang;
 let tree;
 function render(){index=0;tree=ctx.KoderaJourney({lab})}
 function nodes(t){return t?.children?[t,...t.children.flatMap(nodes)]:[]}
 function click(label){
  const el=nodes(tree).find(e=>e.tag==='button'&&e.children.includes(ctx.G(label)));
  assert(el&&!el.props.disabled,lab+' '+label);el.props.onClick();render();
 }
 function mount(){state=[];render();nodes(tree).find(e=>e.tag==='button').props.onClick();render()}
 mount();
 const d=()=>state[2].d;
 const scores=ex[2].map(ex[6]);assert.equal(new Set(scores).size,3);
 for(const v of scores)assert(v>=0&&v<=ex[5]);
 click('Aynı kalır|Stays the same');click('Tahminimi kaydet|Save prediction');
 click('A deneyini çalıştır|Run trial A');mount();assert.equal(d().stage,2);
 click('B deneyini çalıştır|Run trial B');assert.equal(d().rb,scores[1]);
 nodes(tree).find(e=>e.tag==='textarea').props.onChange({target:{value:'A vs B'}});render();
 click(ex[8]);assert.equal(d().stage,3);assert.equal(d().hints,1);
 click(ex[7]);click(ex[11]);assert.equal(d().stage,4);
 click(ex[10]);mount();assert.equal(d().stage,5);assert.equal(state[2].history.length,1);
 click('Yeni deney|New experiment');assert.equal(d().stage,0);
}
assert.equal(db.size,24);
console.log('24 trail flows passed');
