import fs from 'node:fs';
import vm from 'node:vm';
import assert from 'node:assert/strict';
import {webcrypto} from 'node:crypto';
const read=f=>fs.readFileSync(new URL('../'+f,import.meta.url),'utf8');
const html=read('index.html');
const code=html.slice(html.indexOf('<script>')+8,html.lastIndexOf('</script>'));
const memory=new Map();
const env={
  console,crypto:webcrypto,URL, URLSearchParams, TextEncoder, TextDecoder,
  setTimeout,clearTimeout,performance, location:{hash:'',search:'',href:'https://example.org/'},
  navigator:{userAgent:'test',language:'tr-TR'}, HTMLElement:class{},MutationObserver:class{observe(){}}, addEventListener(){}, document:{querySelectorAll:()=>[],addEventListener(){},documentElement:{},createElement:()=>({style:{},setAttribute(){},toDataURL:()=>"",getContext:()=>new Proxy({getImageData:()=>({data:new Uint8Array(400)}),createLinearGradient:()=>({addColorStop(){}})},{get:(obj,k)=>obj[k]??(()=>{})})})},
  localStorage:{getItem:k=>memory.get(k)??null,setItem:(k,v)=>memory.set(k,String(v)),removeItem:k=>memory.delete(k)},
  assert
};
env.window=env;env.self=env;
const run=(source)=>{try{vm.runInNewContext(source,env,{timeout:15000})}catch(e){console.error(e.stack.split('\n').map(x=>x.slice(0,145)).join('\n'));process.exit(1)}};
run(read('samples/teaching.js'));
run(code.slice(0,code.lastIndexOf('var cB=pm.createRoot'))+`
{const learner=vu("7A");
for(let i=0;i<12;i++){
  assert.equal(koderaStartGuides[ff[i]].length,6);
  for(let n=0;n<6;n++){
    const state=learner.labs[i];
    Object.assign(state,k7Workspace(i,state,n));
    assert.equal(state.mission,n);
    if(i===0)assert.equal(state.stage,n<4?0:1);
    if(i===1)assert.equal(state.panel,0);
    if(i===2)assert.equal(k7LanguageMission(state.page,state.mode),n);
    if(i>=3)assert.ok(iB.includes(ff[i]+'/'+rf[i][n||6]));
  }
  for(const [id,section] of [['rec-p3-','trail'],['rec-p4-','practice'],['rec-hints-','trail']]){
    const path=k7Recommendation({id:id+i,labIdx:i},learner).path;
    assert.equal(path,ff[i]+'/'+section);assert.ok(iB.includes(path));
  }
  for(const o of window.__KODERA_P5_OUTCOME_MAP__[i]){
    const subject=k7Recommendation({id:'rec-outcome-'+o.id,labIdx:i,outcomeId:o.id},learner);
    assert.ok(o.marks.includes(subject.mission));
  }
}
assert.equal(k7Workspace(1,{mounted:1},4).panel,2);
assert.equal(k7Workspace(2,{page:1},0).page,0);
learner.labs[0].marks={0:1,2:2};
assert.equal(k7Recommendation({id:'rec-mission-0',labIdx:0},learner).mission,1);
console.log('OK · 72 task routes, activity links for 12 labs, 48 outcome targets');
k7Identities(U);
const src=vu('7A'), dest={groups:{},users:{}};
src.labs[0].marks[0]=100;
const pkt=p5ExportStudentPacket("Deniz",src);
assert.equal(pkt.studentId,p5ExportStudentPacket("Deniz",src).studentId);
for(const slug of ff) assert.ok(k7ValidPractice(koderaPracticeSpecs()[slug][2],koderaPracticeSpecs()[slug][2]),slug);
pkt.phase4.training={metals:1,wrong:1,object:4,_savedAt:2};
assert.equal(p5MergeStudentPacket(dest,pkt).status,'imported');
assert.equal(p5MergeStudentPacket(dest,pkt).status,'duplicate');
const next=JSON.parse(JSON.stringify(pkt));
next.phase4.training={metals:4,wrong:0,object:4,_savedAt:4};
assert.equal(p5MergeStudentPacket(dest,next).status,'updated');
assert.ok(p5ReadPhase4('Deniz','device','training').pass);
assert.equal(p5MergeStudentPacket(dest,pkt).status,'duplicate');
assert.ok(p5ReadPhase4('Deniz','device','training').pass);
const other=p5ExportStudentPacket('Deniz',vu('8B'));
other.phase4={};other.userData.labs[0].marks[1]=200;
const second=p5MergeStudentPacket(dest,other);
assert.notEqual(second.name,'Deniz');assert.equal(dest.users.Deniz.group,'7A');
assert.equal(dest.users[second.name].labs[0].marks[0],undefined);
assert.ok(!p5ReadPhase4(second.name,'device','training').saved);
assert.notEqual(dest.groups['7A'].classId,dest.groups['8B'].classId);
assert.equal(p5MergeStudentPacket(dest,other,'device','7A').status,'imported');
assert.equal(Object.keys(dest.users).length,3);
const v1={...other,studentId:undefined,schema:'kodera.student.export.v1'};
assert.equal(p5MergeStudentPacket(dest,v1).status,'imported');
assert.equal(p5MergeStudentPacket(dest,v1).status,'duplicate');
assert.equal(p5MergeStudentPacket(dest,{...pkt,studentName:'__proto__'}).status,'error');
assert.equal(p5MergeStudentPacket(dest,{...pkt,phase4:{training:{}}}).status,'error');
assert.equal(p5MergeStudentPacket(U,other,'device','7A').status,'imported');
assert.ok(k6Validate(JSON.parse(localStorage.getItem(k6Main))).users.Deniz);
console.log('OK · identity, class isolation, v1/v2, reimports, recent practicals, invalid files and persistence');
const report=u=>p5ComputeStudentAnalytics(u,'Assess');
const profile=vu('7A'), lab=profile.labs[0];
assert.equal(report(profile).completionPct,0);
lab.marks[0]=1;
assert.equal(report(profile).completionPct,0.8);
lab.attempts[0]={first:1,last:0};
for(const item of [report(profile).labs[0],report(profile).outcomes[0]])assert.equal(item.status,'insufficient');
assert.equal(report(profile).overallStatus,'insufficient');
const group=p5ComputeClassAnalytics([['Assess',profile]],'7A');
assert.equal(group.strongClassOutcomes.length,0);
assert.equal(group.outcomeStats[0].status,'insufficient');
lab.attempts[2]={first:0,last:0};lab.attempts[10]={first:0,last:0};
assert.equal(report(profile).outcomes[0].status,'proficient');
localStorage.setItem('kodera.practice.v1:'+JSON.stringify(['device','Assess','training']),JSON.stringify(next.phase4.training));
assert.equal(report(profile).outcomes[0].status,'advanced');
delete lab.marks[0];assert.equal(report(profile).outcomes[0].status,'developing');
assert.equal(k7Progress(48,0,0,0,0,12),40);
assert.equal(k7Progress(0,24,0,0,0,12),10);
assert.equal(k7Progress(0,0,0,12,0,12),20);
assert.equal(k7Progress(0,0,12,0,0,12),15);
assert.equal(k7Progress(0,0,0,0,144,12),15);
assert.equal(k7Progress(48,24,12,12,143,12),99.9);
assert.equal(k7Progress(48,24,12,12,144,12),100);
console.log('OK · weighted completion, quiz accuracy, evidence thresholds, class and learner levels');
location.hash='#teacher';
assert.equal(aB(),'home');
assert.equal(k7PackPath(),'samples/learning.js');
location.search='?view=teacher';
assert.equal(aB(),'teacher');
assert.equal(k7PackPath(),'samples/teaching.js');
location.search='';location.hash='';
assert.deepEqual(k7Weeks.map(i=>window.__KODERA_P5_TEACHER__[i].week),Array.from({length:12},(_,i)=>i+1));
assert.ok(window.__KODERA_P5_MATERIALS__[0].answerKey);
console.log('OK · protected route selection, teaching vs learning data and curriculum order');
assert.equal(k7FlatView(),false);
assert.ok(k7GuideSteps('galaxy',5)[0].includes('3B'));
k7Fallbacks.add('test');
assert.ok(k7GuideSteps('galaxy',5)[0].includes('2B'));
assert.ok(k7MapStory({kind:'det',storyText:'3B parkı döndür'}).includes('gölge'));
k7Fallbacks.clear();
U.settings.graphics6='flat';
for(let i=0;i<12;i++)for(let n=0;n<6;n++){
  const steps=k7GuideSteps(ff[i],n);
  assert.equal(steps.length,3);
  assert.equal(steps.some(s=>/3[BD]|döndür/.test(s)),false);
  assert.equal(k7Missions(i)[n][1].split('|')[0],steps.map(e=>G(e,0)).join(' '));
}
assert.ok(k7GuideSteps('galaxy',4)[0].includes('Nokta ekle'));
console.log('OK · 2D/3D and fallback help, spoken text and 72 sets of steps');
// Execute the actual component functions with synchronous hooks for a markup smoke test.
// This catches missing references even inside conditionally rendered views. No DOM effects here.
const init=v=>typeof v==='function'?v():v, noop=()=>{};
let context;
x=Object.assign({},x,{
  useState:initValue=>[init(initValue),noop],useEffect:noop,useLayoutEffect:noop,
  useMemo:fn=>fn(),useCallback:fn=>fn,useRef:current=>({current}),
  useContext:()=>context,useId:()=>'test-id'
});
const plain=node=>{
  if(node==null||typeof node==='boolean')return '';
  if(Array.isArray(node))return node.map(plain).join(' ');
  if(typeof node!=='object')return String(node);
  if(node.type===fd.Provider)context=node.props.value;
  if(typeof node.type==='function'&&!node.type.prototype?.isReactComponent)
    return plain(node.type(node.props));
  return plain(node.props?.children);
};
function render(route){
  location.hash='#'+route;
  try{return plain(sB())}catch(e){console.error('render failed',route);throw e}
}
assert.ok(!render('home').includes('Öğretmen'));
assert.ok(render('progress').includes('Gelişimim'));
location.search='?view=teacher';
assert.ok(render('teacher').includes('Öğretmen paneli'));
location.search='';
for(const lang of [0,1]){
  U.settings.lang=lang;
  for(let i=0;i<12;i++){
    const record=U.users[U.who].labs[i];
    for(let n=0;n<6;n++){
      Object.assign(record,k7Workspace(i,record,n));
      const words=render(ff[i]+(i<3?'':'/'+rf[i][n||6]));
      const cur=k9ResolveGuide(ff[i],n,record,false).current;
      assert.ok(words.includes(k7LabText(cur.text)),ff[i]+' guide '+n);
    }
    assert.ok(render(ff[i]+'/practice').includes(G(koderaPracticeSpecs()[ff[i]][1])),ff[i]);
    assert.ok(render(ff[i]+'/trail').includes(G(koderaInvestigations()[ff[i]][0])),ff[i]);
    if(i<3)for(const sub of rf[i].slice(1))
      assert.ok(render(ff[i]+'/'+sub).includes(G(k7GuideSteps(sub,0)[0])),sub);
  }
}
console.log('OK · 214 Turkish/English task, activity and discovery views, plus dashboards (component smoke tests)');
// Phase 8 uses the same built React components and learner fixtures as the earlier checks.
const parts=(node,fn)=>{
  if(!node||typeof node!=='object')return [];
  if(Array.isArray(node))return node.flatMap(n=>parts(n,fn));
  if(node.type===fd.Provider)context=node.props.value;
  if(typeof node.type==='function'&&!node.type.prototype?.isReactComponent)return parts(node.type(node.props),fn);
  return [...(fn(node)?[node]:[]),...parts(node.props?.children,fn)];
};
const byClass=key=>node=>node.props?.className?.split?.(' ').includes(key);
const testUser=vu('7A');
assert.deepEqual(k8Lesson(testUser),{lab:0,mission:0});
assert.equal(k8Last(testUser),null);
testUser.labs[0].marks={0:1,1:1,2:1,3:1};
assert.deepEqual(k8Lesson(testUser),{lab:6,mission:0});
testUser.labs[1].events.push({time:500});
assert.equal(k8Last(testUser).lab,1);
testUser.resume8={path:'llm/attention'};
assert.equal(k8Last(testUser).sub,'attention');
testUser.resume8={path:'teacher'};
assert.equal(k8Last(testUser).lab,1);
for(const layer of testUser.labs)layer.marks={0:1,1:1,2:1,3:1};
assert.deepEqual(k8Lesson(testUser),{lab:0,mission:4});
for(const layer of testUser.labs)Object.assign(layer.marks,{4:1,5:1});
assert.equal(k8Lesson(testUser),null);
let destination='';
k8Open({user:testUser,redraw:noop,move:v=>destination=v},2,5);
assert.equal(destination,'llm');assert.equal(testUser.labs[2].mode,1);
const saved=U.users[U.who];
// Hooks are stubbed. Set the same ready flag as the 768-sample loader to render the training controls.
xm.length=768;
// Task A: verify new profile, merged targets, distinct class task, half-finished task, 4/4 core, 48/48 core, profile switch & 12 cards (TR/EN + 2D)
{
  const prevWho=U.who, prevUsers=U.users, prevGroups=U.groups, prevGfx=U.settings.graphics6;
  for(const lang of [0,1]){
    U.settings.lang=lang;
    // 1. Fresh self-guided profile: single start path, no fabricated class assignment, 6-8 grades, no photo/race contradictions
    U.groups={'7A':yu()};
    U.users={Yeni:vu('7A')};
    U.who='Yeni';
    U.settings.graphics6='auto';
    const freshText=render('home');
    const freshTree=sB();
    assert.equal(parts(freshTree,byClass('k8singleTop')).length,1,'new profile uses single hero card');
    assert.equal(parts(freshTree,byClass('k8shortcuts')).length,0,'new profile has no duplicate shortcut cards');
    assert.ok(freshText.includes(G('Derse başla|Start lesson')));
    assert.ok(!freshText.includes(G('Öğrenmeye devam et|Continue learning')));
    assert.ok(!freshText.includes(G('Sınıf görevim|My class assignment')),'no fabricated class task for self-guided learner');
    assert.ok(!freshText.includes(G('Kaldığım yerden devam et|Continue where I left off')));
    assert.ok(freshText.includes(G('Tüm laboratuvarlar|All labs'))&&freshText.includes(G('12 laboratuvar · Serbest keşif|12 labs · Explore freely')));
    assert.ok(freshText.includes(G('12. hafta · Final projem|Week 12 · My final project')));
    assert.ok(freshText.includes(G('Bu cihazda otomatik kaydedilir|Saved automatically on this device')));
    assert.ok(freshText.includes('0/48')&&freshText.includes('0/24'));
    assert.ok(freshText.includes(G('6–8. sınıf|Grades 6–8'))&&!freshText.includes('5–7')&&!freshText.includes('5–8'));
    assert.ok(!/fotoğrafla|yarıştır|Photograph objects|compete with a friend/i.test(freshText));
    assert.ok(k8CardDesc.every(d=>!/\b3[BD]\b/.test(d)),'all 12 home card descriptions are dimension-neutral');
    const freshOrder=(lang?['Today’s lesson','My weekly learning journey','Week 12 · My final project','All labs','My earned badges']:
      ['Bugünkü dersim','Haftalık öğrenme yolculuğum','12. hafta · Final projem','Tüm laboratuvarlar','Kazandığım rozetler']).map(t=>freshText.indexOf(t));
    assert.ok(freshOrder.every((n,i)=>n>=0&&(!i||n>freshOrder[i-1])),'home section order');
    assert.equal(parts(freshTree,byClass('quickModes')).length,0);
    assert.deepEqual(parts(freshTree,byClass('labCard')).map(n=>n.props.href),k7Weeks.map(i=>'#'+ff[i]));
    assert.ok(parts(freshTree,byClass('k13home')).some(n=>n.props.href==='#swarm/architect'));
    // 2D flat mode strips 3B/3D on all 12 cards
    U.settings.graphics6='flat';
    const flatHome=render('home');
    assert.ok(!/\b3[BD]\b/.test(flatHome),'no 3D/3B claims on cards in 2D mode');
    U.settings.graphics6='auto';
    // Short & skippable How to Play modal
    const introText=plain(K8Intro({open:true,show:noop,lab:0,onStart:noop,startLabel:'Derse başla|Start lesson'}));
    assert.ok(introText.includes(G('Görevi aç → Vurgulanan aracı dene → Sonucu karşılaştır|Open mission → Try highlighted tool → Compare result')));
    assert.ok(introText.includes(G('Atla|Skip')));

    // 2. Same three targets (today = resume = class assignment): merged into one card with Continue learning
    const mergedUser=vu('7A');
    mergedUser.labs[0].marks={0:10};
    mergedUser.labs[0].mission=1;
    mergedUser.resume8={path:'training',mission:1};
    U.groups={'7A':{...yu(),lab:0,mission:1,assigned:true,desc:'Etiket kontrolü yap|Check labels',date:'2026-05-01'}};
    U.users={Ada:mergedUser};U.who='Ada';
    const mergedText=render('home'), mergedTree=sB();
    assert.equal(parts(mergedTree,byClass('k8singleTop')).length,1,'same three targets merge into one card');
    assert.equal(parts(mergedTree,byClass('k8shortcuts')).length,0);
    assert.ok(mergedText.includes(G('Öğrenmeye devam et|Continue learning')));
    assert.ok(mergedText.includes(G('Kaldığım yer|Where I left off')));
    assert.ok(mergedText.includes(G('Sınıf görevim|My class assignment')));

    // 3. Different class assignment + different half-finished task
    const diffUser=vu('7A');
    diffUser.labs[4].mission=1;
    diffUser.resume8={path:'rl/explore',mission:1};
    U.groups={'7A':{...yu(),lab:1,mission:2,assigned:true,desc:'Fren eşiğini sına'}};
    U.users={Ada:diffUser};U.who='Ada';
    const diffText=render('home'), diffTree=sB();
    assert.equal(parts(diffTree,byClass('k8singleTop')).length,0);
    assert.equal(parts(diffTree,byClass('k8resumeCard')).length,1);
    assert.equal(parts(diffTree,byClass('k8classCard')).length,1);
    assert.ok(diffText.includes(G('Bugünkü derse başla|Start today’s lesson')));
    assert.ok(diffText.includes(G('Kaldığım göreve dön|Return to my mission')));
    assert.ok(diffText.includes(G('Sınıf görevim|My class assignment')));
    assert.ok(diffText.includes(G('Otonom Şehir|Autonomous City')));
    assert.ok(diffText.includes(G('Oyun Zekâsı Arenası|Game AI Arena')));
    assert.ok(diffText.includes(G('Ana görev 2/4|Core 2/4')));
    assert.ok(!/Ek deney [56]|Extra [56]|Ek [56]/.test(diffText));

    // 4. 4/4 core done in Lab 0: advances to Week 2, Lab 0 card shows 4/4 core done & optional 0/2 extra
    const fourUser=vu('7A');
    fourUser.labs[0].marks={0:1,1:2,2:3,3:4};
    fourUser.resume8={path:'training',mission:3};
    U.groups={'7A':yu()};
    U.users={Ada:fourUser};U.who='Ada';
    const fourText=render('home'), fourTree=sB();
    assert.equal(parts(fourTree,byClass('k8singleTop')).length,1,'completed resume does not nag');
    assert.ok(fourText.includes('✓ 4/4 '+G('ana görev|core missions')));
    assert.ok(fourText.includes('0/2 '+G('ek deney (isteğe bağlı)|extra (optional)')));
    assert.ok(plain(parts(fourTree,byClass('k8today'))[0]).includes(G('Anlam Galaksisi|Meaning Galaxy')));

    // 5. 48/48 core done (0/24 extra): extras not mandatory, progress explains weighted % separately from core %
    const fullCore=vu('7A');
    for(const l of fullCore.labs)l.marks={0:1,1:2,2:3,3:4};
    U.users={Ada:fullCore};U.who='Ada';
    const fullText=render('home'), fullTree=sB();
    assert.ok(fullText.includes(G('48 ana görevi tamamladın!|You finished all 48 core missions!')));
    assert.ok(fullText.includes(G('İsteğe bağlı ek deney|Optional extra')));
    assert.ok(fullText.includes(G('Ek deney 1/2|Extra 1/2')));
    assert.ok(!/Ek deney [56]|Extra [56]|Ek [56]/.test(fullText));
    assert.ok(fullText.includes('48/48')&&fullText.includes('0/24'));
    assert.equal(parts(fullTree,byClass('k8optBtn')).length,1);
    const progText=render('progress');
    assert.ok(progText.includes(G('Ana görev ilerlemem|My core mission progress')));
    assert.ok(progText.includes(G('Bu haftaki ilerlemem|This week’s progress')));
    assert.ok(progText.includes(G('Kazandığım XP|XP earned')));
    assert.ok(progText.includes(G('Ayrıntılı ilerleme ve ağırlıklı hesaplama|Detailed progress & weighted breakdown')));
    assert.ok(progText.includes('48/48')&&progText.includes('0/24'));
    assert.ok(progText.includes(lang?'100%':'%100')&&progText.includes(lang?'40%':'%40'));
    assert.ok(progText.includes(lang?'40%':'%40')&&progText.includes(lang?'20%':'%20')&&progText.includes(lang?'15%':'%15')&&progText.includes(lang?'10%':'%10'));

    // 6. Profile switch isolates returning profile from new profile
    U.users={Ada:fullCore,Ece:vu('7A')};
    U.who='Ece';
    const switched=render('home');
    assert.ok(switched.includes(G('Derse başla|Start lesson'))&&switched.includes('0/48'));
    U.who='Ada';
    assert.ok(render('home').includes('48/48'));
  }
  U.who=prevWho;U.users=prevUsers;U.groups=prevGroups;U.settings.graphics6=prevGfx;
}
for(const lang of [0,1]){
  U.settings.lang=lang;
  const home=sB();
  assert.ok(plain(K8Badges()).length>0);
  for(const lab of k7Weeks){
    const record=saved.labs[lab];
    for(let m=0;m<6;m++){
      Object.assign(record,k7Workspace(lab,record,m));
      location.hash='#'+ff[lab]+(lab<3?'':'/'+rf[lab][m||6]);
      const desk=sB();
      const elements=parts(desk,n=>!!n.props?.className);
      const match=key=>elements.filter(byClass(key));
      assert.equal(match('k8rail').length,1);
      assert.equal(match('k9coach').length,1);
      const target=k9Cards[ff[lab]][m][0];
      if(!target.startsWith('@')){
        const items=parts(match('k8stage')[0],el=>['button','input','select','textarea'].includes(el.type))
          .map(el=>({disabled:el.props.disabled,textContent:plain(el),getClientRects:()=>[1],getAttribute:key=>el.props[key]}));
        assert.ok(k9Find({querySelectorAll:()=>items},target),ff[lab]+' '+target);
      }
      assert.equal(match('k8stage').length,1);
      assert.equal(match('k8picker').length,1);
      assert.equal(match('kj').length+match('kp').length,0);
      assert.ok(plain(match('k8rail')[0]).includes(k7LabText(k9ResolveGuide(ff[lab],m,record,false).current.text)));
      assert.ok(match('k8goal').every(n=>plain(n).includes(G(k7GuideSteps(ff[lab],m)[2]))));
      if(lab===11&&m===3){
        assert.equal(match('k13topics').length,1);
        const practice=swarmArchitectTab({s:record,u:noop,go:noop});
        assert.equal(parts(practice,byClass('k8part')).length,4);
        assert.equal(parts(practice,byClass('k8controls')).length,1);
      }else if(lab>=5||lab===3&&m===2)assert.equal(match('k8controls').length,1);
      assert.ok(!plain(match('k8rail')[0]).trim().endsWith(' 0'));
    }
  }
}
U.settings.lang=0;
let snap=JSON.stringify(saved);
k6Projection=U;
assert.ok(!render('brain/studio').includes('Koda rehberi'));
assert.equal(parts(sB(),byClass('k9coach')).length,0);
assert.ok(render('brain/studio').includes(G(hf[5][0][1])));
k6Projection=null;
assert.equal(JSON.stringify(saved),snap);
console.log('OK · Phase 8 home order, resume, class task, all 72 desks in both languages and smartboard isolation');
${read('scripts/test-phase9.js')}
${read('scripts/test-phase13.js')}
}})();`);
const learnerPack={window:{}};
vm.runInNewContext(read('samples/learning.js'),learnerPack);
assert.equal(learnerPack.window.__KODERA_P5_GLOSSARY__.length,96);
assert.equal(learnerPack.window.__KODERA_P5_MATERIALS__.length,12);
for(const [i,m] of learnerPack.window.__KODERA_P5_MATERIALS__.entries()){
  assert.ok(!m.answerKey&&!m.worksheet);
  assert.equal(learnerPack.window.__KODERA_P5_TEACHER__[i].lesson.outcomes.length,4);
}
