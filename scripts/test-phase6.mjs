import test from 'node:test'
import assert from 'node:assert/strict'
import fs from 'node:fs'
import vm from 'node:vm'
const read=f=>fs.readFileSync(new URL('../'+f,import.meta.url),'utf8')
const html=read('index.html'),ctx={U:{settings:{}},navigator:{hardwareConcurrency:8},window:{},document:{hidden:false}}
vm.runInNewContext(read('src/features/phase6.js'),ctx)
test('All 12 training sheets stay byte-identical to the standalone source',()=>{
 const original=read('src/core/app-base.js')
 for(let i=0;i<12;i++){
  const path='samples/tile-'+i+'.webp'
  assert.ok(html.includes(path))
  assert.ok(original.includes(fs.readFileSync(path).toString('base64')))
 }
})
test('Five modes and conservative automatic rendering',()=>{
 for(const mode of ['auto','low','high','balanced','flat']){
  ctx.U.settings.graphics6=mode
  assert.equal(ctx.k6Flat(),mode==='flat')
  assert.equal(ctx.k6Low(),mode==='low')
 }
 ctx.U.settings.graphics6='auto';ctx.navigator.hardwareConcurrency=2
 assert.ok(ctx.k6Low())
})
test('Shared graphics resources released once and canvas removed',()=>{
 let released=0,removed=false,lost=false
 const geom={dispose:()=>released++}
 const clock=ctx.k6Clock({addEventListener:(k,f)=>f({preventDefault(){}}),removeEventListener(){},remove:()=>removed=true},{},()=>lost=true)
 assert.ok(lost)
 clock.close({traverse:f=>{f({geometry:geom});f({geometry:geom})},clear(){}})
 assert.ok(removed);assert.equal(released,1)
})
test('Every new 3D controller has a 2D path, cancel and cleanup',()=>{
 for(const tag of ['rl','nn','gal','snd','diff','det','fair','swarm']){
  const s=read('src/features/'+tag+'-3d-scene.js')
  for(const mark of ['k6Flat()','perf6.advance','perf6.close','cancelAnimationFrame'])assert.ok(s.includes(mark),tag)
 }
})
vm.runInNewContext(read('src/features/phase6-access.js'),ctx)
test('Pause & step leave the normal and double speeds independent',()=>{
 for(const v of [.25,.5,1,1.5,2])assert.equal(vm.runInNewContext('k6Time.rate='+v+';k6Delta(1,0)',ctx),v)
 assert.equal(vm.runInNewContext('k6Time.paused=true;k6Delta(1,0)',ctx),0)
 assert.equal(vm.runInNewContext('k6Time.step++;k6Delta(1,0)',ctx),.1)
 assert.equal(ctx.k6Delta(1,1),0)
})
test('Board disallows normal saves and does not mount individual records',()=>{
 for(const part of ['if(k6Projection)return','!k6Projection&&W.jsx(KoderaJourney','!k6Projection&&W.jsx(KoderaPractice','U=bu();'])assert.ok(html.includes(part))
})
test('All deferred files are present and the teaching pack parses',()=>{
 for(const file of new Set(html.match(/samples\/(?:art|tile)-\d+\.webp/g)))assert.ok(fs.statSync(file).size>0)
 new vm.Script(read('samples/teaching.js'))
})
vm.runInNewContext(read('src/features/phase6-storage.js'),ctx)
const sample=()=>({version:3,users:{Ada:{group:'7A',labs:[{marks:{0:123}},{},{}]}},groups:{'7A':{}},who:'Ada'})
const mem=()=>{const m=new Map();return{getItem:k=>m.get(k)??null,setItem:(k,v)=>m.set(k,v),removeItem:k=>m.delete(k),get length(){return m.size},key:i=>[...m.keys()][i]}}
const primary='kodera-studio-3'
test('Legacy migration accepts 3–12 labs and blocks corrupt or foreign data',()=>{
 assert.equal(ctx.k6Decode(JSON.stringify(sample())).data.who,'Ada')
 for(const data of [{},null,{...sample(),version:2},{...sample(),groups:{}},{...sample(),who:'X'}])assert.throws(()=>ctx.k6Decode(JSON.stringify(data)))
 assert.throws(()=>ctx.k6Decode('{"__proto__":{}}'))
})
test('Invalid local records and cross-tab conflicts block automatic overwrites',()=>{
 for(const raw of ['{',JSON.stringify(sample())]){
  const m=mem();m.setItem(primary,raw)
  vm.runInNewContext('k6Save.blocked=false',ctx)
  if(raw==='{')assert.throws(()=>ctx.k6Load(m))
  else{ctx.k6Load(m);m.setItem(primary,'newer')}
  assert.throws(()=>ctx.k6Write(m,sample()));assert.equal(m.getItem(primary),raw==='{'?raw:'newer')
 }
})
test('Validated restore excludes pilot data, is idempotent and rolls back on quota failure',()=>{
 const m=mem(),key='kodera.p5.student.v1'
 m.setItem(key,'{"first":1}');m.setItem('pilot','{}')
 const p=ctx.k6Snapshot(m,sample());assert.deepEqual(Object.keys(p.extra),[key])
 m.setItem(key,'{}');const put=m.setItem
 m.setItem=(k,v)=>{if(k===primary)throw Error('quota');put(k,v)}
 assert.throws(()=>ctx.k6Restore(m,p,null));assert.equal(m.getItem(key),'{}')
 m.setItem=put;ctx.k6Restore(m,p,null);ctx.k6Restore(m,p,m.getItem(primary));assert.equal(m.length,3)
 assert.equal(JSON.parse(m.getItem(primary)).users.Ada.labs[0].marks[0],123)
 assert.throws(()=>ctx.k6Restore(m,{...p,extra:{evil:{}}},m.getItem(primary)))
})
for(const mod of ['cases','measure','report','pilot'])vm.runInNewContext(read('src/features/phase6-'+mod+'.js'),ctx)
test('180 case items per language, 24 concept prompts, 24 transfers with scoring support',()=>{
 const cases=vm.runInNewContext('k6Cases',ctx)
 for(const lang of [0,1]){
  const seen=new Set()
  for(let lab=0;lab<12;lab++){
   const c=cases[lab];for(const s of [c[5],c[6],...c[7],...c[8]])assert.ok(s.split('|')[lang].length>5)
   for(let stage=0;stage<3;stage++){
    const qs=ctx.k6Questions(lab,stage,lang)
    for(const q of qs){
     assert.equal(new Set(q.options).size,3,q.id+' '+q.options)
     assert.ok(q.options.every(v=>v&&v!=='undefined'))
     seen.add(q.intro+q.prompt)
    }
    assert.equal(ctx.k6Score(lab,stage,qs.map(q=>q.key)),100)
    assert.equal(ctx.k6Score(lab,stage,qs.map(q=>(q.key+1)%3)),0)
   }
  }
  assert.equal(seen.size,180)
 }
})
test('Partial and unmatched responses do not create artificial zeros or gains',()=>{
 const s=ctx.k6Blank('test')
 assert.equal(ctx.k6Mean([undefined,null]),null)
 assert.equal(ctx.k6Mean([0,undefined,80]),40)
 assert.equal(ctx.k6Score(0,0,[0,1]),null)
 assert.equal(ctx.k6Calc(0,s).gain,null)
 const record=(i,count)=>({at:'2026-12-25T10:30:00Z',answers:ctx.k6Questions(0,i).map((q,j)=>j<count?q.key:(q.key+1)%3)})
 s.tests[1]=record(1,4);assert.equal(ctx.k6Calc(0,s).gain,null)
 s.tests[0]=record(0,2);s.tests[2]=record(2,3)
 const z=ctx.k6Calc(0,s);assert.equal(z.gain,40);assert.equal(z.retention,-20);assert.equal(z.due,'2027-01-01')
})
test('Anonymous records isolated, CSV columns consistent and text sanitized',()=>{
 const a=ctx.k6Blank('1'),b=ctx.k6Blank('2')
 a.comments[0]='=2+2';a.obs[2]=0;a.open[1]='a,"b"'
 assert.equal(b.comments[0],undefined)
 const rows=ctx.k6Rows({id:'trial',lab:5,grade:7,people:[a,b]})
 for(const group of rows)for(const row of group)assert.equal(row.length,group[0].length)
 assert.match(ctx.k6Csv(rows[3]),/'=2/)
 assert.match(ctx.k6Csv(rows[1]),/a,""b""/)
 assert.equal(ctx.k6Calc(5,a).motivation,null)
})
test('Pilot imports reject duplicate learner codes, incomplete test records and practice/live mixing',()=>{
 const row=ctx.k6Blank('K-1234567')
 const p={schema:'kodera.pilot.v1',id:'P-1234567',grade:7,lab:0,date:'2026-12-22',people:[row],demo:true}
 assert.equal(ctx.k6PilotImport(JSON.stringify(p),true).people.length,1)
 assert.throws(()=>ctx.k6PilotImport(JSON.stringify(p),false))
 p.people.push(row);assert.throws(()=>ctx.k6PilotImport(JSON.stringify(p),true))
 p.people.pop();row.tests[1]={at:'2026-12-22',answers:[0,1]};assert.throws(()=>ctx.k6PilotImport(JSON.stringify(p),true))
})
