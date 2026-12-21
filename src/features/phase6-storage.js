// Read the v3 record defensively BEFORE the original application starts its autosave.
const k6Main='kodera-studio-3';
const k6Save={blocked:false,raw:null,status:''};
function k6Object(v){return !!v&&typeof v==='object'&&!Array.isArray(v)}
function k6Safe(value,depth=0){
 if(depth>45)throw Error('depth');
 if(value&&typeof value==='object')for(const k of Object.keys(value)){
  if(['__proto__','constructor','prototype'].includes(k))throw Error('key');
  k6Safe(value[k],depth+1);
 }
}
function k6Validate(data){
 k6Safe(data);
 if(data?.version!==3||!k6Object(data.groups)||!k6Object(data.users)||!Object.hasOwn(data.users,data.who))throw Error('schema');
 if(data.settings!==undefined&&(!k6Object(data.settings)||![0,1].includes(data.settings.lang??0)))throw Error('settings');
 for(const u of Object.values(data.users)){
  if(!k6Object(u)||!Object.hasOwn(data.groups,u.group)||!k6Object(data.groups[u.group])||!Array.isArray(u.labs)||u.labs.length<3||u.labs.length>12)throw Error('profile');
  for(const l of u.labs){
   if(!k6Object(l))throw Error('lab');
   for(const k of ['journal','events'])if(k in l&&!Array.isArray(l[k]))throw Error('array');
   for(const k of ['marks','answers','attempts'])if(k in l&&!k6Object(l[k]))throw Error('record');
   if('mission'in l&&(!Number.isInteger(l.mission)||l.mission<0||l.mission>5))throw Error('mission');
  }
 }
 return data;
}
function k6Load(store){
 k6Save.raw=store.getItem(k6Main);
 if(k6Save.raw===null)return null;
 try{return k6Validate(JSON.parse(k6Save.raw))}
 catch{ k6Save.blocked=true;k6Save.status='broken';throw Error('invalid stored data') }
}
function k6Write(store,data){
 if(k6Save.blocked)throw Error('protected');
 if(store.getItem(k6Main)!==k6Save.raw){k6Save.blocked=true;k6Save.status='conflict';throw Error('newer')}
 try{
  const raw=JSON.stringify(data);
  if(raw!==k6Save.raw)store.setItem(k6Main,raw);
  k6Save.raw=raw;k6Save.status='';
 }catch(e){k6Save.status='quota';throw e}
}
function k6Key(key){
 if(/^kodera\.p5\.(student|rubrics|prepcheck)\.v1$/.test(key))return true;
 if(!/^kodera\.(inquiry|practice)\.v1:/.test(key))return false;
 try{const a=JSON.parse(key.slice(key.indexOf(':')+1));return Array.isArray(a)&&a.length===3&&a[0]==='device'&&a.slice(1).every(v=>typeof v==='string')}catch{return false}
}
function k6Snapshot(store,data){
 const extra={};
 for(let i=0;i<store.length;i++){
  const key=store.key(i);if(k6Key(key))extra[key]=JSON.parse(store.getItem(key));
 }
 return {schema:'kodera.device.v1',created:new Date().toISOString(),data,extra}
}
function k6Decode(raw){
 if(typeof raw!=='string'||raw.length>12582912)throw Error('size');
 let p=JSON.parse(raw);
 if(p?.version===3)p={schema:'kodera.device.v1',data:p,extra:{}};
 if(p?.schema!=='kodera.device.v1'||!k6Object(p.extra))throw Error('schema');
 k6Validate(p.data);k6Safe(p.extra);
 for(const [key,obj] of Object.entries(p.extra)){
   if(!k6Key(key)||!k6Object(obj))throw Error('extra');
   if(key.startsWith('kodera.inquiry.')&&(!Array.isArray(obj.history)||!k6Object(obj.d)))throw Error('history');
 }
 return p;
}
function k6Restore(store,p,previous){
 const safe=k6Decode(JSON.stringify(p));
 const writes=[...Object.entries(safe.extra),[k6Main,safe.data]];
 if(store.getItem(k6Main)!==previous)throw Error('newer');
 const undo=[];
 try{
   for(const [key,v] of writes){
    const old=store.getItem(key),raw=JSON.stringify(v);
    if(raw===old)continue;
    store.setItem(key,raw);undo.push([key,old]);
   }
 }catch(e){
   for(const [key,v] of undo.reverse())v===null?store.removeItem(key):store.setItem(key,v);
   throw e;
 }
 k6Save.blocked=true;
}
function K6Backup(){
 const h=x.createElement,[preview,set]=x.useState(null),[msg,note]=x.useState(''),[ok,accept]=x.useState(false);
 if(xu||k6Projection)return null;
 const bad=()=>note('Dosya okunamadı veya kayıt değişti. Verileri kontrol et.|Cannot read file or records changed. Check your data.');
 function download(){
  try{
    const text=JSON.stringify(k6Snapshot(localStorage,U));
    k6Decode(text);sd(text,'application/json','Kodera-device.json');
  }catch{bad()}
 }
 async function choose(e){
  const file=e.target.files[0];set(null);accept(false);note('');
  if(!file)return;
  try{
   if(file.size>12582912)throw Error();
   const p=k6Decode(await file.text());td();
   set({p,previous:localStorage.getItem(k6Main)});
  }catch{bad()}
 }
 function restore(){
  if(!ok||!preview)return;
  try{k6Restore(localStorage,preview.p,preview.previous);location.reload()}catch{bad()}
 }
 return h('details',{className:'k6backup'},h('summary',null,G('Yedek ve geri yükleme|Backup and restore')),
  h('p',null,G('Cihazdaki tüm öğrenci profilleri, deneyler ve ayarlar. Dosyayı gizli tut. Pilotlar ayrıca yedeklenir.|Includes all local learner profiles, experiments and settings. Keep private. Back up pilots separately.')),
  h('button',{onClick:download},G('Cihaz yedeği indir|Download device backup')),
  k6Save.blocked&&k6Save.raw&&h('button',{onClick:()=>sd(k6Save.raw,'text/plain','Kodera-protected.txt')},G('Korunan kaydı indir|Download protected record')),
  h('label',null,G('Yedek seç|Choose backup'),h('input',{id:'k6file',type:'file',accept:'.json,application/json',onChange:choose})),
  preview&&h('div',null,
   h('p',null,Object.keys(preview.p.data.users).length+G(' profil · | profiles · ')+Object.keys(preview.p.extra).length+G(' ek kayıt| additional records')),
   h('label',null,h('input',{type:'checkbox',checked:ok,onChange:e=>accept(e.target.checked)}),G('Mevcut profiller, ayarlar ve aynı anahtarlı kayıtlar değiştirilecek. Yedeğimi aldım.|Replace all profiles, settings and matching records. I have a backup.')),
   h('button',{disabled:!ok,onClick:restore},G('Geri yükle ve aç|Restore and reopen'))),
  h('div',{role:'status'},G(msg)))
}
function K6Notice(){
 const h=x.createElement,{show,redraw}=pd(),[state,set]=x.useState(''),[issue,flag]=x.useState('');
 x.useEffect(()=>{
  const sync=()=>set(k6Save.status||(!gu?'quota':''));
  const id=setInterval(sync,900);sync();
  const offline=()=>flag('Bağlantı kesildi. Yüklenmemiş içerik için tekrar bağlan.|Offline. Reconnect for resources that have not loaded.');
  const online=()=>flag('');
  const error=e=>{
    if(e.target?.tagName==='VIDEO')return;
    if(e.type==='k6media'||e.target?.tagName==='IMG'||e.target?.tagName==='AUDIO')flag('Medya açılamadı. Bağlantıyı kontrol et.|Could not load media. Check your connection.');
    else if(e.error||e.reason)flag('Bir işlem tamamlanamadı. Tekrar deneyebilir veya 2B moda geçebilirsin.|An action failed. Retry or switch to 2D.');
  };
  const listeners=[['k6media',error],['error',error],['unhandledrejection',error],['online',online],['offline',offline]];
  listeners.forEach(([k,f])=>window.addEventListener(k,f,true));
  return ()=>{clearInterval(id);listeners.forEach(([k,f])=>window.removeEventListener(k,f,true))};
 },[]);
 if(xu||k6Projection||(!state&&!issue))return null;
 return h('div',{className:'k6notice',role:'alert'},
  h('strong',null,G(({broken:'Bozuk kayıt korundu. Yeni çalışma geçici.|Damaged record protected. New work is temporary.',conflict:'Başka sekmede değişiklik var. Üzerine yazma durduruldu.|Changed in another tab. Saving paused to avoid overwriting.',quota:'Kayıt yapılamadı. Çıkmadan önce yedek al.|Unable to save. Export a backup before leaving.'})[state]||issue)),
  h('div',{className:'k6row'},
    h('button',{onClick:()=>show('prefs')},G('Yedek ve ayarlar|Backup and settings')),
    h('button',{onClick:()=>{if(!state||confirm(G('Kaydedilmemiş işlemler kaybolabilir. Yeniden açılsın mı?|Unsaved changes may be lost. Reload?')))location.reload()}},G('Tekrar dene|Retry')),
    h('button',{onClick:()=>{U.settings.graphics6='flat';flag('');redraw()}},G('2B görünüm|2D view')),
    h('a',{href:'#home'},G('Ana ekran|Home'))))
}
