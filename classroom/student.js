// Loaded only inside the classroom edition. All ordinary browser records
// (free text, drafts, journals and media) are scoped to this page in memory.
const k15={
  current:-1,asked:false,dirty:false,busy:false,again:false,leaving:false,
  status:'',sent:[],timer:0,ctx:null,reason:'',lastAck:0
};
const k15Memory=new Map();
const k15Storage={
  getItem:key=>k15Memory.get(key)??null,
  setItem(key,value){
    k15Memory.set(key,String(value));
    if(key.startsWith('kodera.practice.')||key.startsWith('kodera.inquiry.'))k15Changed();
  },
  removeItem:key=>k15Memory.delete(key),key:n=>Array.from(k15Memory.keys())[n]??null,
  get length(){return k15Memory.size}
};
function k15Changed(){
  if(!k15.data||k15.leaving)return;
  k15.dirty=true;
  if(!k15.timer)k15.timer=setTimeout(()=>{k15.timer=0;k15Sync()},350);
}
function k15Snapshot(lab){
  const s=U.users[U.who].labs[lab],slug=ff[lab];
  const practice=p5ReadPhase4(U.who,'school',slug);
  const attempts=Object.entries(s.attempts||{}).filter(([,a])=>a?.n>0);
  const quiz=Object.fromEntries(attempts.map(([key,a])=>[key,{
    n:a.n,first:a.first,last:a.last,wrongN:Math.min(a.n,a.wrongN??Number(a.last!==0))
  }]));
  return {lab,mission:s.mission,done:Academy.missions.filter(n=>gf(s,n)),quiz,
    extras:(Academy.getLab(lab).discovery||[]).flatMap((tab,i)=>s.extras?.[tab]?[i]:[]),
    errors:s.errors15||{},trail:!!s.trail15||p5ReadPhase3(U.who,'school',slug).history.length>0,
    practice:practice.saved?practice.pass:!!s.practice15};
}
function k15Route(path){
  const room=k15.data?.room;
  if(!room)return path;
  if(room.policy==='paused')return 'home';
  const lab=ff.indexOf(path.split('/')[0]);
  if(room.policy==='focus'&&lab>=0&&lab!==room.lab)return Academy.missionPath(room.lab,room.task);
  return path;
}
function k15Assign(room,first=false){
  U.groups.S={...yu(),lab:room.lab,mission:room.task};
  const state=U.users[U.who].labs[room.lab];
  const path=room.policy==='paused'?'home':Academy.missionPath(room.lab,room.task);
  if(room.policy!=='paused') Object.assign(state,Academy.workspace(room.lab,state,room.task));
  if(first)history.replaceState(null,'','#'+path);
  else {
    k15.ctx.move(path);
    k15.ctx.redraw(false);
  }
}
async function k15Start(){
  const response=await fetch('/api/student',{cache:'no-store'});
  if(!response.ok){location.replace('/?expired=1');throw Error('Session ended')}
  const data=await response.json();
  const person=vu('S');
  Su={role:'student',name:data.alias};
  U.who=data.alias;
  U.users={[data.alias]:person};
  U.groups={S:yu()};
  k15.data=data;
  for(const [lab,item] of Object.entries(data.progress)){
    const state=person.labs[lab];
    Object.assign(state,{marks:item.marks,attempts:item.attempts,mission:item.mission??0,
      answers:Object.fromEntries(Object.entries(item.attempts).map(([key,value])=>[key,value.last])),
      errors15:item.errors,trail15:item.trail,practice15:item.practice,
      extras:Object.fromEntries(item.extras.map(i=>[Academy.getLab(+lab).discovery[i],true]))});
  }
  k15Assign(data.room,true);
  k15.lastAck=Date.now();
  k15.sent=ff.map((_,i)=>JSON.stringify(k15Snapshot(i)));
  // Always leave a shared computer with an explicit exit. A page restored
  // from the back-forward cache must fetch its current authorization again.
  window.addEventListener('pageshow',e=>{if(e.persisted)location.reload()});
  window.addEventListener('beforeunload',e=>{if(k15.dirty&&!k15.leaving){e.preventDefault();e.returnValue=''}});
  document.addEventListener('visibilitychange',()=>k15Sync());
  window.addEventListener('online',()=>k15Sync());
  setInterval(()=>{if(!document.hidden||k15.dirty)k15Sync()},6000);
}
function k15Tick(ctx){
  k15.ctx=ctx;
  if(k15.current!==ctx.idx){k15.current=ctx.idx;k15Changed()}
}
function k15Mistake(s,n){
  s.errors15??={};
  s.errors15[n]=Math.min(1000000,1+(s.errors15[n]||0));
  k15Changed();
}
async function k15Sync(){
  if(k15.leaving||!k15.data||!k15.ctx)return;
  if(k15.busy){k15.again=true;return}
  k15.busy=true;
  k15.again=false;
  try{
    const {seat,version,room}=k15.data;
    const pending=[],delta=[];
    if(room.policy!=='paused'){
      for(let i=0;i<ff.length;i++){
        if(room.policy==='focus'&&room.lab!==i)continue;
        const record=k15Snapshot(i),value=JSON.stringify(record);
        if(value!==k15.sent[i]){pending.push([i,value]);delta.push(record)}
      }
    }
    const lab=k15.ctx.idx;
    const body={seat,version,revision:room.revision,delta,lab,task:k15.ctx.s?.mission??0,ask:k15.asked};
    const response=await fetch('/api/student/sync',{method:'POST',cache:'no-store',
      headers:{'Content-Type':'application/json'},body:JSON.stringify(body),keepalive:true,signal:AbortSignal.timeout(12000)});
    if(response.status===401){
      k15.leaving=true;
      location.replace('/?expired=1');return;
    }
    if(!response.ok&&response.status!==409)throw Error('sync');
    const update=await response.json();
    if(update.seat!==seat)throw Error('seat');
    const changed=room.revision!==update.room.revision;
    Object.assign(k15.data,update);
    if(response.ok){
      for(const [i,value] of pending)k15.sent[i]=value;
      if(body.ask)k15.asked=false;
      k15.dirty=!!k15.timer||k15.again;
    }else k15.again=true;
    k15.status='';
    k15.lastAck=Date.now();
    if(changed)k15Assign(update.room);
    k15.ctx.redraw(false);
  }catch{
    k15.status='Bağlantı kesildi. Tekrar denenecek.|Disconnected. Retrying.';
    k15.ctx.redraw(false);
  }finally{
    k15.busy=false;
    if(k15.again)setTimeout(k15Sync,250);
  }
}
async function k15Exit(){
  if(k15.leaving)return;
  if(k15.dirty||k15.busy){
    if(k15.busy){k15.status='Eşitleniyor, birazdan tekrar dene.|Syncing, please retry shortly.';k15.ctx.redraw(false);return}
    await k15Sync();
    if(k15.dirty&&!confirm(G('Son değişiklikler kaydedilmedi. Yine de çıkılsın mı?|Last changes not saved. Leave anyway?')))return;
  }
  try{
    k15.leaving=true;
    const response=await fetch('/api/student/leave',{method:'POST',headers:{'Content-Type':'application/json'},body:'{}'});
    if(!response.ok)throw Error();
    location.replace('/');
  }catch{
    k15.leaving=false;
    k15.status='Çıkış yapılamadı. Bağlantını kontrol et.|Could not sign out. Check the connection.';
    k15.ctx.redraw(false);
  }
}
function K15Bar(){
  const h=x.createElement,{room,alias,reply,help}=k15.data;
  const paused=room.policy==='paused';
  const label=k15.status||(k15.dirty?'Eşitleniyor…|Saving…':'Kaydedildi|Saved');
  return h('section',{className:'class15','aria-label':G('Sınıfım|My classroom')},
    h('div',null,h('b',null,room.label+' · '+alias),
      !paused&&h('button',{onClick:()=>k15Assign(room)},G('Sınıf görevim|Class mission')+' · '+(room.task+1)),
      room.policy==='focus'&&h('span',null,G('Yalnız bu laboratuvar|Assigned lab only')),
      h('span',{role:'status'},G(label)),
      !paused&&h('button',{className:'ask15',disabled:help||k15.asked,onClick:()=>{
        k15.asked=true;k15Changed();k15.ctx.redraw(false)
      }},G(help?'Yardım istendi|Help requested':k15.asked?'Gönderiliyor…|Sending…':'Yardım iste|Ask for help')),
      h('button',{onClick:k15Exit},G('Çıkış|Sign out'))),
    reply&&h('p',{role:'status'},G('Öğretmeninden · |Teacher · '),reply),
    paused&&h('h2',null,G('Öğretmenin derse ara verdi. Ders başlayınca görev açılacak.|Your teacher paused the lesson. Your task will open when class resumes.')));
}
