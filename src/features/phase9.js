// Koda observes explicit checks. Never infer a mistake from an unearned mark,
// an exploratory slider, an intermediate step or a model's incorrect prediction.
const k9Listeners=new WeakMap();
function k9Check(s,n,correct,why='',control=''){
  const active=k9Listeners.get(s);
  if(!active||active.n!==n||gf(s,n)||k6Projection)return;
  active.receive({correct,why,control});
}
function k9Label(s,correct){
  if(s.mission===1||s.mission===3)k9Check(s,s.mission,correct);
}
const k9Graded={
  difficultWeather:4,windowTest:4,customTest:5,tempTrial:1,
  feedWatch:1,feedBubble:2,feedAB:4,feedTrail:5,
  rlRollout:0,rlExplore:1,rlCustom:3,rlDuel:4,rlPolicy:5,
  nnCustom:4,galCustom:4
};
const k9Retry={
  windowTest:'@.contextLab input[type=range]',customTest:'@.corpusEditor textarea',
  rlExplore:'@input[type=range]',rlCustom:'@.rlCell',rlRollout:'+20',
  nnCustom:'@.k6map input,canvas.nn3DCanvas',galCustom:'@.k6map input,canvas.nn3DCanvas'
};
function k9Observe(s,event,mark,patch){
  if(!k9Listeners.has(s))return;
  if(Object.hasOwn(k9Graded,event)){
    const n=k9Graded[event];
    k9Check(s,n,mark===n,'',k9Retry[event]);
  }else if(event==='compare'&&(s.mission===2||s.mission===4)){
    k9Check(s,s.mission,mark?.includes(s.mission));
  }else if(event==='feedBuild'){
    k9Check(s,3,patch.lastTest===4,'','Konu başına kart sınırı|Cards per topic');
  }else if(event==='inspectCell'){
    k9Check(s,3,mark===3,'','Veri masası|Data desk');
  }
}
function k9Transition(prev,action){
  if(action.correct)return {misses:0,level:0,why:'',control:'',notice:'progress'};
  const misses=Math.min(3,prev.misses+1);
  return {misses,level:misses,why:action.why,control:action.control,notice:'checked'};
}

// One timer per visible, unfinished task. Background time and time inside a
// dialog do not count. No interaction history is persisted.
function k9Watch(doc,offer,clock=window){
  let timer;
  function reset(){
    clock.clearTimeout(timer);
    if(!doc.hidden)timer=clock.setTimeout(()=>{
      if(doc.hidden)return;
      if(doc.querySelector('dialog[open]'))reset();
      else offer();
    },45000);
  }
  const events=['pointerdown','pointermove','keydown','input','wheel','touchmove','click','visibilitychange','close'];
  for(const name of events)doc.addEventListener(name,reset,{capture:true,passive:true});
  reset();
  return ()=>{
    clock.clearTimeout(timer);
    for(const name of events)doc.removeEventListener(name,reset,true);
  };
}
function k9Find(stage,query){
  if(!stage||!query)return null;
  const label=G(query);
  const css=label.startsWith('@'),exact=label.startsWith('=');
  const match=str=>exact?str===label.slice(1):str.includes(label);
  const pool=stage.querySelectorAll(css?label.slice(1):'button,input,textarea,select');
  for(const el of pool){
    if(el.disabled||!el.getClientRects().length)continue;
    if(css||[el.getAttribute('aria-label'),el.textContent].some(v=>v&&match(v.trim().replace(/\s+/g,' '))))return el;
  }
  return null;
}
// Mark the answer group, never the correct option. A directed retry takes
// priority over the original first step after the workspace has changed.
function k9Target(stage,first,attempt,last){
  let target=k9Find(stage,attempt.control);
  if(!target&&attempt.misses&&last&&stage?.contains(last)&&last.getClientRects().length){
    const row=last.closest('.nnDeltaRow')||last.parentElement;
    if(row&&row.querySelectorAll(':scope > button').length>1)target=row;
    else if(!last.disabled)target=last;
  }
  return target||k9Find(stage,first);
}
function k9Highlight(node,jump){
  if(!node)return;
  const ring=node.closest('label')||node;
  ring.setAttribute('data-k9-focus','true');
  if(jump){
    const focusable=node.matches('button,input,textarea,select')?node:node.querySelector('button:not(:disabled),input,textarea,select');
    focusable?.focus({preventScroll:true});
    ring.scrollIntoView({block:'center',inline:'nearest',behavior:'instant'});
  }
  const clear=()=>ring.removeAttribute('data-k9-focus');
  const timer=setTimeout(clear,9000);
  return ()=>{clearTimeout(timer);clear()};
}
function K9Coach({n,steps,mission,show,paused,initialHint}){
  const h=x.createElement,{idx,s,group}=pd();
  const [first,example,summary,explain]=k9Cards[ff[idx]][n],done=gf(s,n);
  const [folded,fold]=x.useState(false),[idle,ask]=x.useState(false);
  const [info,update]=x.useState({misses:0,level:0,notice:'',control:'',why:''});
  const [jump,request]=x.useState(0),[missing,warn]=x.useState(false),[peek,setPeek]=x.useState(false);
  const box=x.useRef(null),pressed=x.useRef(null),retry=x.useRef(null),handled=x.useRef(0);
  const level=done?0:info.level,offer=idle&&!done&&!paused;
  const stage=()=>box.current?.closest('.k8work')?.querySelector('.k8stage');
  x.useLayoutEffect(()=>{
    if(done||paused)return;
    const pane=stage();
    const remember=e=>{pressed.current=e.target.closest?.('button,select,input,textarea')||null};
    pane?.addEventListener('click',remember,true);
    const listener={n,receive:action=>{
      retry.current=action.correct?null:pressed.current;
      ask(false);warn(false);fold(false);
      update(prev=>k9Transition(prev,action));
    }};
    k9Listeners.set(s,listener);
    return ()=>{
      if(k9Listeners.get(s)===listener)k9Listeners.delete(s);
      pane?.removeEventListener('click',remember,true);
    };
  },[s,n,paused,done]);
  x.useEffect(()=>{
    if(done||paused||folded)return;
    if(idle){
      const pane=stage(),resume=()=>ask(false);
      pane?.addEventListener('pointerdown',resume);
      pane?.addEventListener('keydown',resume);
      return ()=>{pane?.removeEventListener('pointerdown',resume);pane?.removeEventListener('keydown',resume)};
    }
    return k9Watch(document,()=>ask(true));
  },[done,paused,idle,folded,info]);
  x.useEffect(()=>{
    if(paused){ask(false);setPeek(false);return}
    if(done){fold(false);ask(false)}
    if(!offer&&info.notice!=='checked'&&!done)return;
    const node=box.current;
    if(!node||!window.IntersectionObserver)return;
    const observer=new IntersectionObserver(([entry])=>setPeek(!entry.isIntersecting));
    observer.observe(node);
    return ()=>observer.disconnect();
  },[done,paused,offer,info]);
  x.useEffect(()=>{
    const explicit=jump!==handled.current;
    handled.current=jump;
    if(paused||done||folded||(!explicit&&level!==2))return;
    const node=k9Target(stage(),first,info,retry.current);
    warn(!node);
    return k9Highlight(node,explicit);
  },[info,jump,paused,done,folded,U.settings.lang]);
  function more(){
    ask(false);fold(false);warn(false);
    update(prev=>({...prev,notice:'manual',level:Math.min(3,prev.level+1)}));
  }
  function reset(){
    ask(false);warn(false);setPeek(false);
    update(prev=>({...prev,level:0,notice:''}));
  }
  function locate(){ask(false);request(i=>i+1)}
  const title=G(done?'Ne öğrendin?|What you learned':offer?'Yardım ister misin?|Need a hand?':
    level===3?'Çözümlü örnek|Worked example':level===2?'Nereye bakmalı?|Where to look':
    level===1&&info.misses?'Tekrar düşün|Try again':level===1?'İpucu|Hint':
    info.notice==='progress'?'Doğru adım|Good step':'Görev rehberi|Task guide');
  const btn=(text,click,cls='')=>h('button',{type:'button',className:cls,onClick:click},G(text));
  const message=done?summary:level===3?example:info.misses?(info.why||explain||mission[3]):mission[3];
  const attention=offer||done||info.notice==='checked';
  return h('section',{ref:box,className:'k9coach'+(done?' k9done':''),'data-level':level,'aria-label':G('Koda rehberi|Koda guide')},
    h('button',{type:'button',className:'k9head','aria-expanded':!folded,onClick:()=>{fold(!folded);ask(false);setPeek(false)}},
      h(Tf,{size:40,happy:done||info.notice==='progress',alt:''}),
      h('span',null,'Koda',h('small',null,title)),h('span',{'aria-hidden':true},folded?'+':'−')),
    !folded&&h(x.Fragment,null,
      h('div',{className:'k9say',role:'status','aria-atomic':true},
        offer&&h('div',{className:'k9offer'},h('strong',null,G('Birlikte bakalım mı?|Shall we take a look?')),
          h('div',{className:'k9buttons'},btn(level===3?'Yerini göster|Show me':'Yardım al|Get help',level===3?locate:more),
            btn('Şimdi değil|Not now',()=>{ask(false);setPeek(false)}))),
        (level>0||done)&&h('div',{className:'k9bubble'},
          !done&&h('b',null,G(level===3?'Örnek|Example':level===2&&!missing?'İşaretli alanı incele|Check the highlighted area':info.misses?'Kontrol noktası|Check this':'Düşün|Consider')),
          h('p',null,G(message))),
        missing&&!done&&h('p',null,G('Bu adım şu an görünmüyor. Görevin başlangıç ekranını veya açık paneli kontrol et.|This step is out of view. Check the starting screen or open panel.'))),
      h('ol',{hidden:!!level||done},...steps.slice(0,2).map((step,i)=>h('li',{key:i},
        h('span',{'aria-hidden':true},i+1),h('div',null,h('strong',null,G(i?'Sonra|Then':'İlk adım|First step')),h('p',null,G(step)))))),
      !done&&!level&&initialHint&&h('p',{className:'k9starter'},G(mission[3])),
      !done&&!offer&&h('div',{className:'k9buttons'},
        level<3&&btn(level===0?'İpucu al|Get a hint':level===1?'Vurgula|Highlight':'Örnek gör|See example',more,'k9primary'),
        level!==1&&btn('Yerini göster|Show me',locate),
        level>0&&btn('Adımlar|Steps',reset)),
      (level>0||done)&&h('details',{className:'k9think'},
        h('summary',null,G('Sence neden?|Why do you think so?')),
        h('p',null,G(mission[2])),group.level===2&&h('p',null,G(oF[idx].upper)),
        btn('Tahmin yaz|Predict',()=>show('journal')))),
    attention&&peek&&!paused&&!folded&&h('div',{className:'k9peek'},
      btn('Koda · '+title,()=>{box.current.querySelector('.k9head')?.focus({preventScroll:true});box.current.scrollIntoView({block:'center',behavior:'instant'})}),
      h('button',{type:'button','aria-label':G('Bildirimi kapat|Dismiss notification'),onClick:()=>{setPeek(false);ask(false)}},'×')));
}
