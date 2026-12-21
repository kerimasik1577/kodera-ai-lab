// Local teacher-led sessions. Nothing is sent to a server.
function k6Id(prefix){
 const n=crypto.getRandomValues(new Uint32Array(1))[0];
 return prefix+'-'+n.toString(36).toUpperCase().padStart(7,'0');
}
function k6ReadPilots(store,key){
 const arr=JSON.parse(store.getItem(key)??'[]');k6Safe(arr);
 if(!Array.isArray(arr)||!arr.every(p=>p.schema==='kodera.pilot.v1'&&Array.isArray(p.people)&&Number.isInteger(p.lab)&&k6Cases[p.lab]&&typeof p.id==='string'&&p.people.every(r=>r.code&&r.stats&&r.tests&&r.obs&&r.open&&r.ratings&&r.feel&&r.draft&&r.comments)))throw Error('invalid pilots');
 return arr;
}
function K6PilotEntry(){
 const [open,set]=x.useState(false),h=x.createElement;
 return h('div',{className:'k6entry'},h('div',null,h('strong',null,G('Öğrenci pilotu|Student pilot')),h('small',null,G('Ön test · Deney · Son test · 7 gün sonra|Pretest · Experiment · Posttest · After 7 days'))),
  h('button',{className:'btn',id:'k6launch',onClick:()=>set(true)},G('Pilotu aç|Open pilot')),
  open&&h(Sd,{size:'wide',kind:'k6dialog',title:'Öğrenci pilotu|Student pilot',close:()=>set(false)},h(K6Pilot)))
}
function K6Pilot(){
 const h=x.createElement,t=G;
 const [demo,toggle]=x.useState(true),[lab,L]=x.useState(0),[grade,gradeSet]=x.useState(7),[date,setDate]=x.useState(k6Day());
 const key='kodera.pilot.v1.'+(demo?'demo':'live');
 const [disk,setDisk]=x.useState(null),[pid,P]=x.useState(''),[code,C]=x.useState(''),[view,V]=x.useState('list'),[error,E]=x.useState('');
 const current=x.useRef(null);
 const keyError='Kayıt açılamadı veya başka sekmede değişti. Yazma durduruldu. Bu pencereyi yeniden aç.|Record unavailable or changed elsewhere. Writes stopped. Reopen this panel.';
 x.useEffect(()=>{
   try{
     const list=k6ReadPilots(localStorage,key);
     current.current={key,raw:localStorage.getItem(key),list};setDisk(current.current);E('');
   }catch{setDisk(null);current.current=null;E(keyError)}
   P('');C('');V('list');
 },[key]);
 const list=disk?.key===key?disk.list:[],p=list.find(a=>a.id===pid),r=p?.people.find(b=>b.code===code);
 function write(update){
   try{
    const old=current.current;
    if(old?.key!==key||localStorage.getItem(key)!==old.raw)throw Error();
    const list=JSON.parse(JSON.stringify(old.list));
    const a=list.find(b=>b.id===pid);update(list,a,a?.people.find(b=>b.code===code));
    const raw=JSON.stringify(list);localStorage.setItem(key,raw);
    current.current={key,list,raw};setDisk(current.current);E('');return true;
   }catch{E(keyError);return false}
 }
 function edit(fn){return write((list,p,r)=>fn(r))}
 function tab(to){
  V(to);requestAnimationFrame(()=>{
    const el=document.querySelector('.k6pilot h3');el?.focus();el?.scrollIntoView({block:'nearest'})
  })
 }
 // Count visible experiment time only. A heartbeat also saves partial work.
 x.useEffect(()=>{
   if(view!=='learn'||!r||r.stats.finished)return;
   let last=performance.now(),frames=0,elapsed=0,id;
   const frame=()=>{if(!document.hidden)frames++;id=requestAnimationFrame(frame)};
   const flush=()=>{
     const now=performance.now();if(last!==null)elapsed+=Math.max(0,now-last);
     last=document.hidden?null:now;
     if(elapsed>0)edit(v=>{
       const d=v.stats;d.ms+=Math.round(elapsed);d.frames=(d.frames||0)+frames;
       d.fps=Math.round(d.frames*1000/Math.max(1,d.ms))
     });elapsed=0;frames=0;
   };
   const timer=setInterval(flush,5000);id=requestAnimationFrame(frame);
   document.addEventListener('visibilitychange',flush);window.addEventListener('pagehide',flush);
   return ()=>{clearInterval(timer);cancelAnimationFrame(id);document.removeEventListener('visibilitychange',flush);window.removeEventListener('pagehide',flush);flush()}
 },[view,code,pid]);
 function btn(text,click,props={}){return h('button',{type:'button',onClick:click,...props},t(text))}
 function row(...children){return h('div',{className:'k6row'},...children)}
 function select(label,value,opts,onChange,id){
  return h('label',{className:'k6field'},t(label),h('select',{value:value??'',id,onChange:e=>onChange(e.target.value)},...opts.map(([v,s])=>h('option',{value:v,key:v},t(s)))))
 }
 function title(v){return h('h3',{tabIndex:-1},t(v))}
 function msg(v){return h('p',null,t(v))}
 async function upload(e){
   const f=e.target.files[0];e.target.value='';
   if(!f)return;
   try{
    if(f.size>8000000)throw Error();
    const p=k6PilotImport(await f.text(),demo);
    if(list.some(a=>a.id===p.id)){E('Bu pilot zaten var. Kayıt değiştirilmedi.|Pilot already exists. No records changed.');return}
    if(!confirm(p.id+' · '+t(pf[p.lab][0])+' · '+p.people.length+t(' katılımcı. Yeni kayıt olarak açılsın mı?| participants. Restore as a new record?')))return;
    if(write(a=>a.push(p))){P(p.id);C('');tab('group')}
   }catch{E('Yedek bozuk veya farklı kayıt alanına ait. Deneme ve gerçek pilot ayrı tutulur.|Backup invalid or from the other storage area. Practice and live pilots are separate.')}
 }
 function create(){
  if(!date||!disk)return;
  const id=k6Id('P');if(write(d=>d.push({schema:'kodera.pilot.v1',id,demo,grade,lab,date,people:[]}))){P(id);C('');tab('group')}
 }
 function add(){
  const id=k6Id('K');
  if(write((a,p)=>p.people.push(k6Blank(id)))){C(id);tab('person')}
 }
 const privacy=msg('İsim yazmayın. Kayıtlar bu tarayıcıda kalır. Paylaşılan cihazda paneli öğretmen yönetir. Erişim şifresi yoktur.|Leave out names. Records stay in this browser. Teachers control shared devices. This panel has no password.');
 const which=select('Kayıt alanı|Storage',demo?'demo':'live',[['demo','Deneme · Ayrı kayıt|Practice · Separate data'],['live','Gerçek pilot|Live pilot']],v=>toggle(v==='demo'),'k6area');
 const start=()=>h(x.Fragment,null,title('Pilotlar|Pilots'),privacy,which,
   list.length?list.map(a=>btn(a.id+' · '+t(pf[a.lab][0])+' · '+a.date+' ('+a.people.length+')',()=>{P(a.id);C('');tab('group')},{key:a.id})):msg('Henüz pilot yok. Ölçümler katılımcı yanıtladıkça oluşur.|No pilots yet. Measures appear as participants respond.'),
   h('fieldset',null,h('legend',null,t('Yeni pilot|New pilot')),
    row(select('Laboratuvar|Lab',lab,[0,6,5,1,7,4,2,8,3,9,10,11].map(i=>[i,pf[i][0]]),v=>L(+v),'k6lab'),
    select('Sınıf|Grade',grade,[5,6,7,8].map(i=>[i,String(i)]),v=>gradeSet(+v),'k6grade'),
    h('label',{className:'k6field'},t('Başlangıç|Start date'),h('input',{type:'date',value:date,onChange:e=>setDate(e.target.value)}))),
    btn('Pilot oluştur|Create pilot',create,{className:'k6primary',disabled:!date||disk?.key!==key,id:'k6create'})),
   h('details',null,h('summary',null,t('Pilot yedeğini geri yükle|Restore pilot backup')),h('label',{className:'k6field'},t('Yeni pilot olarak JSON seç|Choose JSON for a new pilot'),h('input',{type:'file',id:'k6import',accept:'.json,application/json',onChange:upload}))));
 function del(person){
   if(!confirm(t('Bu yerel kayıt kalıcı olarak silinsin mi?|Permanently delete this local record?')))return;
   if(write((a,b)=>person?b.people=b.people.filter(v=>v.code!==code):a.splice(a.indexOf(b),1))){
     C('');if(!person)P('');tab(person?'group':'list')
   }
 }
 function group(){
  return h(x.Fragment,null,title('Katılımcılar|Participants'),msg(t(pf[p.lab][0])+' · '+p.grade+' · '+p.date),
    row(btn('Katılımcı ekle|Add participant',add,{id:'k6add',className:'k6primary'}),btn('Analiz ve dışa aktarım|Analysis and exports',()=>tab('report'),{id:'k6report'})),
    !p.people.length&&msg('Katılımcı yok. Sonuçlar henüz hesaplanmadı.|No participants. No results yet.'),
    ...p.people.map(v=>{
      const due=k6Due(v.tests[1]);return btn(v.code+' · '+Object.keys(v.tests).length+'/3'+(due&&!v.tests[2]?' · '+(due<=k6Day()?t('Kalıcılık zamanı|Retention due'):due):''),()=>{C(v.code);tab('person')},{key:v.code})}),
    btn('Pilotu sil|Delete pilot',()=>del(false),{className:'k6danger'}))
 }
 function learn(){
  if(!r.stats.started&&!edit(v=>v.stats.started=new Date().toISOString()))return;
  tab('learn')
 }
 function person(){
  const d=k6Calc(p.lab,r),due=d.due,days=due?Math.max(0,(Date.parse(due)-Date.parse(k6Day()))/86400000):null;
  const testBtn=i=>btn(t(k6Forms[i])+(r.tests[i]?' ✓':''),()=>tab('test'+i),{id:'k6test'+i,disabled:!!r.tests[i]||p.date>k6Day()||i===1&&!r.stats.finished||i===2&&(!due||days>0)});
  return h(x.Fragment,null,title('Uygulama sırası|Session order'),privacy,
   p.date>k6Day()&&msg('Başlangıç tarihi bekleniyor.|Waiting for the start date.'),
   row(testBtn(0),btn('Deney rotası|Experiment trail',learn,{id:'k6learn',disabled:!r.tests[0]||!!r.stats.finished}),testBtn(1),testBtn(2)),
   due&&msg(t('Son test |Posttest ')+k6Day(r.tests[1].at)+' · '+t('Kalıcılık |Retention ')+due+' · '+(r.tests[2]?t('Tamamlandı|Complete'):days+' '+t('gün kaldı|days remaining'))),
   row(btn('Kavram ve transfer|Concepts and transfer',()=>tab('open'),{disabled:!r.tests[1]}),btn('Öğrenci görüşü|Student feedback',()=>tab('feedback'),{disabled:!r.stats.started})),
   title('Öğretmen|Teacher'),row(btn('Gözlem ve rubrik|Observation and rubric',()=>tab('observe')),btn('Katılımcıyı sil|Delete participant',()=>del(true),{className:'k6danger'})))
 }
 function test(i){
  const qs=k6Questions(p.lab,i,U.settings.lang),a=r.draft[i]||{};
  function finish(){
   const answers=qs.map((_,j)=>a[j]);
   if(k6Score(p.lab,i,answers)==null||r.tests[i])return;
   if(edit(v=>{v.tests[i]={at:new Date().toISOString(),answers};delete v.draft[i]}))tab('person')
  }
  return h(x.Fragment,null,title(k6Forms[i]),h('div',{className:'k6intro'},qs[0].intro),
   ...qs.map((q,j)=>h('fieldset',{key:q.id},h('legend',null,(j+1)+'. '+q.prompt),
    ...q.options.map((v,k)=>h('label',{className:'k6option',key:k},h('input',{type:'radio',name:q.id,value:k,checked:a[j]===k,onChange:()=>edit(b=>{b.draft[i]??={};b.draft[i][j]=k})}),v)))),
   btn('Testi tamamla|Submit test',finish,{id:'k6submit',className:'k6primary',disabled:!qs.every((_,j)=>Number.isInteger(a[j]))}))
 }
 function journey(){
  function save(data,prev,action){
   edit(v=>{
    const d=v.stats,b=data.d;
    if(action==='error')d.errors++;
    if(action==='hint')d.hints++;
    if(b.stage===0&&prev.stage>0)d.retries++;
    if(b.stage>prev.stage||action==='error')d.attempts++;
    if(b.stage===5&&!d.finished)d.finished=new Date().toISOString();
    v.work=data
   })
  }
  return h(x.Fragment,null,title('Deney rotası|Experiment trail'),msg('Yalnız deneyle ilgili gözlemini yaz. İsim ekleme.|Write only about the experiment. Leave out names.'),
    h(KoderaJourney,{lab:ff[p.lab],pilot:{data:r.work,save},key:r.code}),
    r.stats.finished&&btn('Son teste geç|Continue to posttest',()=>tab('test1'),{className:'k6primary'}))
 }
 function forms(){
   const obs=view==='observe',c=k6Cases[p.lab],labels=[c[5],c[6],c[7][0],c[8][0]];
   function field(label,k,i){
    return h('label',{className:'k6field'},t(label),h('textarea',{rows:3,maxLength:800,value:(i==null?r[k]:r[k][i])||'',onChange:e=>edit(v=>i==null?v[k]=e.target.value:v[k][i]=e.target.value)}))
   }
   function scale(label,k,i,opts){
    return select(label,r[k][i],[['','—'],...opts.map((v,j)=>[j,v])],s=>edit(v=>{if(s==='')delete v[k][i];else v[k][i]=+s}))
   }
   return h(x.Fragment,null,title(obs?'Öğretmen gözlemi|Teacher observation':view==='feedback'?'Görüşler|Feedback':'Kavram ve transfer|Concepts and transfer'),
    msg('Otomatik kaydedilir. Kimlik bilgisi yazma.|Saved automatically. Do not include identifiers.'),
    obs&&h(x.Fragment,null,...k6Observe.map((s,i)=>scale(s,'obs',i,k6Ratings)),
      select('Zorluğun kaynağı|Source of difficulty',r.source,[['','—'],['tech','Teknik|Technical'],['concept','Kavramsal|Conceptual'],['ui','Arayüz|Interface']],s=>edit(v=>v.source=s)),field('Gözlem notu|Observation note','note')),
    view==='feedback'?h(x.Fragment,null,msg('1 hiç katılmıyorum · 5 tamamen katılıyorum|1 strongly disagree · 5 strongly agree'),
      ...k6Feel.map((s,i)=>select(s,r.feel[i],[['','—'],...[1,2,3,4,5].map(j=>[j,String(j)])],a=>edit(v=>{if(a==='')delete v.feel[i];else v.feel[i]=+a}))),
      ...k6Comments.map((s,i)=>field(s,'comments',i))):
     h(x.Fragment,null,msg('Kararını ve gerekçeni verilerle açıkla. Alternatif bir çözüm öner.|Use evidence to explain your decision. Suggest another solution.'),
      ...labels.map((s,i)=>h('fieldset',{key:i},h('legend',null,(i<2?t('Kavram|Concept'):t('Transfer|Transfer'))+' '+(1+i%2)),
       obs?h(x.Fragment,null,msg(s),h('blockquote',null,r.open[i]||'—'),
        i>=2&&msg(t('Beklenen çözüm · |Expected · ')+t(c[i+5][1])+' / '+t('Alternatif · |Alternative · ')+t(c[i+5][2])),
        scale('Rubrik|Rubric','ratings',i,k6Rubric)):field(s,'open',i)))),
    btn('Bitir|Done',()=>tab('person'),{className:'k6primary'}))
 }
 function body(){
   if(!p||view==='list')return start();
   if(view==='report')return h(K6Report,{p});
   if(!r||view==='group')return group();
   if(view.startsWith('test'))return test(+view.at(-1));
   if(view==='learn')return journey();
   if(view==='person')return person();
   return forms()
 }
 return h('section',{className:'k6pilot'},
  row(h('strong',null,t(demo?'DENEME|PRACTICE':'GERÇEK PİLOT|LIVE PILOT')+(p?' · '+(r?.code||p.id):'')),
    view!=='list'&&btn('← Geri|← Back',()=>{if(view==='group'){P('');C('');tab('list')}else if(view==='person'||view==='report'){C('');tab('group')}else tab('person')},{id:'k6back'})),
  error&&h('p',{role:'alert'},t(error)),body())
}
