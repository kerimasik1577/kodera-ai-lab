// Keep changes inside the bundled Model Studio views. Fail at build time if
// the original controls move, without rewriting the shared minified source.
export function wireTraining(app,read){
  const start=app.indexOf('function tI({i:e,size:t=72');
  const end=app.indexOf('function gI(e,t,n)',start);
  if(start<0||end<0)throw Error('Model Studio boundaries changed');
  let views=app.slice(start,end);
  function once(from,to){
    if(views.split(from).length!==2)throw Error('Model Studio anchor changed: '+from.slice(0,85));
    views=views.replace(from,()=>to);
  }
  function before(anchor,code){once(anchor,code+anchor)}
  function after(anchor,code){once(anchor,anchor+code)}
  function fold(first,next,condition,label){
    const a=views.indexOf(first),b=views.indexOf(next,a+1);
    if(a<0||b<0)throw Error('Model Studio controls changed: '+first);
    const part=views.slice(a,b);
    once(part,'W.jsx(TrainingDetails,{fold:'+condition+',label:"'+label+'",children:'+part+'})');
  }

  after('let{notify:r}=pd(),[i,a]=x.useState(xm.length===768),','[trIntro,setTrIntro]=x.useState({replay:false,answer:null}),');
  after('className:`recycle`,children:[','e.mission===0&&W.jsx(TrainingSteps,{state:e,model:d,ready:i,intro:trIntro,setIntro:setTrIntro,introOpen:trIntro.replay||trainingIntroDefaultOpen(e)}),');
  after('A=Math.max(...T)',',baseline=r.mission===1&&r.pack===1&&trainingBaseline(r),locked=r.mission===1&&r.pack===1&&!baseline');
  before('f===0&&W.jsx(oI,{changeStage:b,start:m,ready:i}),',
    'e.mission===0&&(trIntro.replay||trainingIntroDefaultOpen(e))&&W.jsx(TrainingIntro,{state:e,update:t,intro:trIntro,setIntro:setTrIntro}),');
  fold('W.jsx(`select`,{"aria-label":G(`Paket büyüklüğü',']})','r.mission===0','Paket boyutu|Set size');
  before('W.jsxs(`div`,{className:`line spread dataTip`','r.mission===1&&W.jsx(TrainingAudit,{state:r,update:i,stage:n}),');
  after('className:`textAction `+(r.audit?`isOn`:``),','disabled:locked,"aria-pressed":!!r.audit,');
  once('r.audit&&W.jsx(`div`,{className:`line checkRow','!locked&&r.audit&&W.jsx(`div`,{className:`line checkRow');
  once('let a=r.audit&&t%4!==n;', 'let a=!locked&&r.audit&&t%4!==n,fixed=trainingCorrected(baseline,t,n);');
  after('className:`tile `+(a?`mistake`:``),','disabled:locked,"data-id":t,');
  after('(a?G(` · yanlış| · incorrect`):``)','+(fixed?G(" · düzeltildi| · corrected"):"")');
  once('...L(t),onClick:()=>{f(!1)','...(!locked&&L(t)),onClick:()=>{f(!1)');
  after('a&&W.jsx(mc,{})',',fixed&&W.jsx("span",{className:"trFixed",children:"✓"})');
  once('p?112:9','p||baseline?112:9');
  once('A>9&&W.jsx','A>9&&!baseline&&W.jsx');
  after('SF(k)]})]}),','r.mission===3&&W.jsx(TrainingMaterials,{data:r.data}),');
  once('disabled:E>=112,onClick:()=>N(t)','disabled:locked||E>=112,onClick:()=>N(t)');
  once('if(e===`current`)return N(t);','if(locked)return;if(e===`current`)return N(t);');
  once('...L(`current`)','...(!locked&&L(`current`))');
  once('I?W.jsxs(`div`,{className:`line spread`,children:[W.jsxs(`small`,{children:[G(bm[r.source])',
    'I?r.mission===0?null:W.jsxs(`div`,{className:`line spread`,children:[W.jsxs(`small`,{children:[G(bm[r.source])');
  once('disabled:!I||!t,onClick:e','disabled:!I||!t,onClick:r.mission===0?()=>n(1):e');

  after('onClick:n,disabled:!r||!y,','"data-tr":"start",');
  after('className:`panel trainView`,children:[',
    'u.mission===1&&W.jsx(TrainingAudit,{state:u,update:d,stage:c}),u.mission===4&&W.jsx(TrainingInputs,{state:u}),');
  fold('W.jsxs(`fieldset`,{disabled:!!t,children:',',W.jsxs(`div`,{className:`trainCall`','u.mission===0','Eğitim ayarlarını göster|Show training settings');
  after('className:`panel assembly`,children:[','W.jsx("b",{children:G("Yeni test nesnesi|New test item")+" #"+SF(h)}),');
  once('n.mission===0&&!gf(n,0)&&W.jsx(`small`,{children:ah(e)&&e.pack===0?Math.min(3,new Set(v.map(e=>e.i)).size)+`/3 `+G(`farklı nesne|unique items`):',
    'n.mission===0&&!(ah(e)&&e.pack===0)&&W.jsx(`small`,{children:');
  once('i=new Set(t.filter(t=>t.v===e.id).map(e=>e.i)),a=e.pack===0&&ah(e)&&i.size>=3','i=trainingCount(t,e.id),a=e.pack===0&&ah(e)&&i>=3');
  before('W.jsx(`div`,{className:`line cellPicker`','W.jsx("b",{className:"trCell",children:trainingCell(s[0],s[1])}),');
  once('"aria-label":G(J[t])+` → `+G(J[n])+` · `+e,children:e||','"aria-label":trainingCell(t,n)+" · "+e,children:e||');
  after('className:`accent`,disabled:!d||!f||p,','"data-tr":"compare",');
  before('W.jsx(`div`,{className:`two compareSides`',
    '!p&&(t.mission===2||t.mission===4)&&W.jsx(TrainingComparison,{left:d,right:f,mission:t.mission}),');
  once('type:`good`,icon:it,children:', 'type:(t.mission===2&&!oh(d,f)||t.mission===4&&!sh(d,f))?"warn":"good",icon:it,children:');
  once('className:i===e.id?`chosen`:``,onClick:', '"aria-label":"A · V"+e.id,"aria-pressed":i===e.id,className:i===e.id?`chosen`:``,onClick:');
  once('className:o===e.id?`chosen`:``,onClick:', '"aria-label":"B · V"+e.id,"aria-pressed":o===e.id,className:o===e.id?`chosen`:``,onClick:');

  once('function cI({m:e,inspect:t,pulse:n})','function cI({m:e,inspect:t,pulse:n,paused=false})');
  after('W.jsx(cI,{m:v,inspect:l,','paused:u.paused,');
  after('className:`brain`,children:[','paused&&W.jsx(TrainingLinks,{layers:p,features:f,name:y,select:b,current:v}),');
  after('className:`weightLink`,','"data-paused":paused,"data-selected":!!c,');
  once('opacity:c?1:v?.24:.64','opacity:c?1:v?.24:.64,strokeDasharray:paused&&!c?"7 3":undefined');
  once('G(`Yeşil artı, turuncu eksi ağırlık.|Green means positive, orange negative.`)','G("Bir bağlantı seç. İşaret yönü, sayı gücü gösterir.|Pick a link. Its sign shows direction and its value shows strength.")');
  after('className:`box weightDetail`,children:[','W.jsx("b",{role:"status",children:G("Ağırlık · Bu bağlantının etkisi|Weight · The effect of this link")+" · "+wF(v[3],3)}),');
  once('G(u.paused?`Bir ağırlığı incele veya tek tur ilerle.|Inspect a weight or take a single step.`:', 'u.paused?G("Devam et ile kaldığın turdan sürdür · |Resume from this epoch · ")+t.e:G(');
  return app.slice(0,start)+read('src/features/training.js')+'\n'+views+app.slice(end);
}
