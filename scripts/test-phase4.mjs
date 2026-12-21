// Run after npm run build. No browser, network or third-party packages required.
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import vm from 'node:vm';
import {test} from 'node:test';

const read=p=>readFileSync(new URL('../'+p,import.meta.url),'utf8');
const db=new Map(), ctx={window:{},U:{who:'Ada',settings:{lang:0}},xu:false,
  localStorage:{getItem:k=>db.get(k),setItem:(k,v)=>db.set(k,v)}};
const run=f=>vm.runInNewContext(read(f),ctx,{filename:f});
for(const lab of ['swarm','snd','diff','gal','rl']) run('src/data/'+lab+'-lab-data.js');
run('src/features/phase4-models.js');
run('src/features/phase4.js');
const specs=ctx.koderaPracticeSpecs(), models=ctx.koderaPracticeModels(ctx.window);
const calc=(lab,patch={})=>models[lab]({...specs[lab][2],...patch});

test('12 optional practicals mount without replacing the inquiry trail',()=>{
  const html=read('index.html');
  assert.equal(Object.keys(specs).length,12);
  assert.equal(Object.keys(models).length,12);
  for(const s of ['W.jsx(KoderaJourney,','W.jsx(KoderaPractice,',read('src/styles/phase4.css'),
    read('src/features/phase4-models.js'),read('src/features/phase4.js')]) assert.ok(html.includes(s));
  for(const lab of Object.keys(specs))assert.equal(calc(lab).pass,false,lab);
});
test('32 • rescue flight actually stops at the battery deadline and respects budget',()=>{
  let solved=0;
  for(const fleet of [0,1])for(const sensor of [0,1,2])for(const battery of [0,1,2]){
    const {cost,pass,flight,plan}=calc('swarm',{fleet,sensor,battery});
    if(cost>12){assert.equal(flight,null);assert.equal(pass,false);continue}
    assert.ok(flight.stepsUsed<=plan.maxSteps);
    assert.ok(flight.timeline.every(e=>e.step<=plan.maxSteps));
    assert.equal(flight.timeline.length,flight.rescuedCount);
    assert.equal(pass,flight.solved);
    if(pass)solved++;
  }
  assert.ok(solved>0);
  assert.equal(calc('swarm',{fleet:1,sensor:2,battery:0}).pass,false);
});
test('25 • sound confidence is for one held-out spectrum, accuracy is for the entire batch',()=>{
  const snd=ctx.window.__KODERA_SND__;
  const labels=snd.COMMANDS.map(c=>c.id);
  for(const noise of [0,40,60,80,100])for(let sample=0;sample<6;sample++){
    const {clean,test,item}=calc('sound',{noise,sample});
    assert.equal(test.correct,test.items.filter(e=>e.ok).length);
    assert.equal(test.testAcc,Math.round(100*test.correct/6));
    assert.equal(clean.correct,6);
    assert.equal(item.conf,snd.classifyCommand(item.spec,labels,noise/100).bestConf);
    assert.ok(calc('sound',{noise,sample,guess:labels.indexOf(item.expected)}).pass);
  }
  assert.ok(calc('sound').test.correct<6);
});
test('28 • seed replay, fixed controls, denoising and CFG quality',()=>{
  for(const mode of [0,1,2])for(const value of [0,1,2]){
    const {a,b,same,variable,pass}=calc('diff',{mode,value});
    for(const k of ['seed','steps','cfg'])if(k!==variable)assert.equal(a[k],b[k]);
    assert.equal(same,a[variable]===b[variable]);
    assert.deepEqual(b.dots,calc('diff',{mode,value}).b.dots);
    assert.equal(b.score,Math.round(b.quality.score/(1+b.error)));
    assert.equal(pass,b.score>=90);
  }
  const score=(mode,value)=>calc('diff',{mode,value}).b.score;
  assert.ok(score(1,0)<score(1,1)&&score(1,1)<score(1,2));
  assert.ok(score(2,0)<score(2,1)&&score(2,1)>score(2,2));
});
test('22 • cluster agreement is invariant under relabelling, including the outlier',()=>{
  for(const k of [0,1,2])for(const outlier of [0,1]){
    const {r,total}=calc('galaxy',{k,outlier});
    const groups=r.assignments.map(i=>(i+1)%4);
    const f=calc('galaxy',{k,outlier,groups});
    assert.ok(f.pass);assert.equal(f.agree,total);
    assert.equal(total,outlier?45:36);
    assert.ok(!calc('galaxy',{k,outlier,groups:Array(10).fill(1)}).pass);
  }
});
test('31 • proxy bias, both error types, privacy, review and reasoned ruling',()=>{
  const start=calc('fair');
  assert.equal(start.stats[0].falseYes,2);assert.equal(start.stats[1].missed,2);
  assert.equal(start.gap,67);
  const ok={proxy:0,review:1,privacy:0,ruling:1,reason:2};
  assert.ok(calc('fair',ok).pass);
  for(const k of Object.keys(ok))assert.ok(!calc('fair',{...ok,[k]:specs.fair[2][k]}).pass);
});
test('30 • verification requires sources and permits genuinely insufficient evidence',()=>{
  for(const caseId of [0,1,2])for(const verdict of [0,1,2])for(let opened=0;opened<8;opened++)
    assert.equal(calc('detective',{caseId,verdict,opened}).pass,(opened&6)===6&&verdict===[1,2,0][caseId]);
});
test('26 • gradient update is real and spurious features can inflate training accuracy',()=>{
  const m=calc('brain',{epochs:10}),bad=calc('brain',{sticker:1,epochs:10});
  assert.equal(m.history[1].w,m.history[0].w+m.history[0].dw);
  assert.ok(m.pass&&m.test===6);
  assert.ok(bad.last.loss<bad.history[0].loss && bad.last.testLoss>bad.history[0].testLoss);
  assert.ok(!bad.pass && bad.train===6 && bad.test<6);
});
test('21 • changing labels and balance alters predictions without moving objects into training',()=>{
  const good=calc('training',{metals:4,wrong:0});
  assert.ok(good.pass);
  assert.ok(good.test.every(r=>r.near.length===3&&!good.set.some(s=>s.x===r.x)));
  for(const patch of [{metals:1,wrong:0},{metals:4,wrong:1}])assert.ok(calc('training',patch).correct<6);
});
test('23 • the higher reward can lose the mission. Exploration affects learning',()=>{
  const {a,b,pass}=calc('rl',{repeat:0});
  assert.ok(a.reward>b.reward&&a.looped&&!a.goal&&pass);
  assert.notEqual(calc('rl',{repeat:0,explore:80}).b.wins,b.wins);
});
test('24 • classify all crossings, inclusive threshold, impossible condition in fog',()=>{
  assert.ok(calc('city',{weather:0,threshold:54}).pass);
  for(let threshold=0;threshold<=100;threshold++){
    const {pass,rows,fn,fp}=calc('city',{threshold});
    assert.ok(!pass);
    assert.equal(fp+fn,rows.filter(r=>r.brake!==r.obstacle).length);
  }
  assert.notEqual(calc('city',{drift:20}).fn,calc('city').fn);
});
test('27 • next-word frequency, context and current sources are separate',()=>{
  assert.equal(calc('llm').next,1);
  assert.equal(calc('llm',{context:1}).next,0);
  for(const topic of [0,1]){
    const config={topic,stage:3,context:1,source:topic,answer:topic?0:2};
    assert.ok(calc('llm',config).pass);
    assert.ok(!calc('llm',{...config,source:2}).pass);
    assert.ok(!calc('llm',{...config,answer:calc('llm',config).next}).pass);
  }
});
test('29 • two profiles, watch time, diversity and independent reset',()=>{
  const {a,b}=calc('social');
  assert.notDeepEqual(a.order,b.order);
  assert.ok(a.unique===1 && b.unique===1);
  assert.ok(calc('social',{diversity:5}).pass);
  const reset=calc('social',{left:[]});
  assert.deepEqual(b,reset.b);assert.equal(reset.a.unique,4);
  assert.ok(calc('social',{left:[[0,1]]}).a.scores[0]<calc('social',{left:[[0,2]]}).a.scores[0]);
});

test('Both languages render, remount and isolate learner, lab and session type',()=>{
  // Render the actual hook component in a minimal synchronous harness.
  let state=[],idx=0;
  ctx.x={createElement:(tag,props,...children)=>({tag,props,children:children.flat()}),
    useState:init=>{const i=idx++;if(!(i in state))state[i]=typeof init==='function'?init():init;return [state[i],v=>state[i]=v]},
    useRef:()=>({current:null}),useEffect:()=>{}};
  function nodes(node){return node?.children?[node,...node.children.flatMap(nodes)]:[]}
  for(const lang of [0,1])for(const lab of Object.keys(specs)){
    ctx.G=s=>s.split('|')[lang]??s.split('|')[0];
    ctx.U.who=lang?'Ben':'Ada';ctx.xu=false;
    state=[];
    const draw=()=>{idx=0;return nodes(ctx.KoderaPractice({lab}))};
    const open=()=>{draw().find(n=>n.props?.className==='kp-header').props.onClick();return draw()};
    const initial=open();
    assert.ok(initial.find(n=>n.props?.role==='status'));
    const control=initial.find(n=>n.tag==='button'&&n.props['aria-pressed']===false)
      ||initial.find(n=>n.tag==='input');
    if(control.tag==='button')control.props.onClick();
    else control.props.onChange({target:{value:control.props.max}});
    const saved=JSON.stringify(state[1]);
    state=[];open();assert.equal(JSON.stringify(state[1]),saved);
    ctx.xu=true;state=[];open();assert.deepEqual(state[1],specs[lab][2]);
  }
  assert.equal(db.size,24);
  db.set('broken','{');assert.equal(ctx.koderaPracticeRead('broken',specs.llm[2]),specs.llm[2]);
});
