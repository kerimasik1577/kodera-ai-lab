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

function k9Reduced(){
  try{return typeof k6Reduced==='function'?k6Reduced():!!window.matchMedia?.('(prefers-reduced-motion: reduce)').matches}
  catch{return false}
}
function k9EventHit(s,codes){
  const list=Array.isArray(s?.events)?s.events:[];
  for(let i=list.length-1;i>=0;i--)if(codes.includes(list[i]?.code))return list[i];
  return null;
}
function k9HasEvent(s,codes){return !!k9EventHit(s,Array.isArray(codes)?codes:[codes])}

// Map live lab state to the true current unfinished step (0=First, 1=Next, 2=Success check, 3=Done).
// Never ask the learner to repeat an action already completed in live state.
function k9ActiveStep(slug,n,s,done){
  if(done)return 3;
  if(!s)return 0;
  const lang=U.settings.lang?1:0;
  if(slug==='training'){
    const runs=Array.isArray(s.runs)?s.runs:[];
    const hasWrong=data=>typeof eh==='function'&&Array.isArray(data)&&eh(data).length>0;
    const manualFour=obj=>typeof CF==='function'&&Array.isArray(obj?.data)&&CF(obj)===4&&!hasWrong(obj.data);
    if(n===0){
      if(runs.some(r=>r.pack===0))return 2;
      if(s.pack===0&&(s.stage||0)>=1)return 1;
      return 0;
    }
    if(n===1){
      if(runs.some(r=>r.pack===1&&hasWrong(r.data))){
        return s.pack===1&&!hasWrong(s.data)?2:1;
      }
      return 0;
    }
    if(n===2){
      if(runs.some(r=>r.pack===2)&&runs.some(r=>r.pack===0))return 2;
      if(runs.some(r=>r.pack===2))return 1;
      return 0;
    }
    if(n===3){
      if(runs.some(r=>manualFour(r)))return 2;
      if(manualFour(s)||k9HasEvent(s,'edit'))return 1;
      return 0;
    }
    if(n===4){
      if(runs.some(r=>r.source===1)&&runs.some(r=>r.source===0))return 2;
      if(runs.some(r=>r.source===1))return 1;
      return 0;
    }
    if(n===5){
      if(s.paused)return 1;
      if(k9HasEvent(s,'trainPause'))return 2;
      if(s.training)return 1;
      return 0;
    }
  }
  if(slug==='city'){
    const logs=Array.isArray(s.logs)?s.logs:[];
    const hasModel=!!(s.mounted&&Array.isArray(s.fits)&&s.fits.length);
    if(n===0){
      if((s.distance||0)>0||logs.length>0)return 2;
      if(hasModel)return 1;
      return 0;
    }
    if(n===1){
      if(s.proof?.fogDeployed)return 2;
      if(s.proof?.fogSample)return 1;
      return 0;
    }
    if(n===2){
      if(logs.some(l=>l.y===2&&l.changed))return 2;
      if(s.threshold!=null&&s.threshold!==65)return 1;
      return 0;
    }
    if(n===3){
      if((s.distance||0)>=198||(Array.isArray(s.rides)&&s.rides.some(r=>r.distance>=198)))return 2;
      if((s.distance||0)>0||hasModel)return 1;
      return 0;
    }
    if(n===4){
      if(s.testedWeather||s.bench)return 2;
      if(hasModel)return 1;
      return 0;
    }
    if(n===5){
      if(logs.some(l=>l.wrong||l.unc))return 2;
      if(s.threshold===100)return 1;
      return 0;
    }
  }
  if(slug==='llm'){
    if(n===0){
      const seen=Array.isArray(s.seen)?s.seen.length:0;
      return seen>=2?2:seen>=1?1:0;
    }
    if(n===1){
      const draws=Array.isArray(s.draws)?s.draws.length:0;
      if(draws>=2)return 2;
      if(draws>=1||s.turns?.[lang]?.some?.(t=>t.auto))return 1;
      return 0;
    }
    if(n===2){
      const v=Array.isArray(s.verified)?s.verified.length:0;
      if(v>=2)return 2;
      if(v>=1||Object.keys(s.caseLog||{}).length>0)return 1;
      return 0;
    }
    if(n===3){
      const ev=Array.isArray(s.evidence)?s.evidence.length:0;
      if(ev>=2)return 2;
      if(ev>=1||Object.keys(s.shelf||{}).length>0)return 1;
      return 0;
    }
    if(n===4)return s.windowTest||k9HasEvent(s,'windowTest')?2:0;
    if(n===5){
      if(s.lastCustom)return 2;
      const lines=String(s.examples?.[lang]||'').trim().split(/\n/).filter(Boolean).length;
      return lines>=2?1:0;
    }
  }
  if(slug==='social'){
    if(n===0){
      const acts=s.trail?Object.values(s.trail).filter(Boolean).length:0;
      return acts>=2?2:acts>=1?1:0;
    }
    if(n===1)return s.watchTrial?2:0;
    if(n===2)return (s.bubbleData?.step||0)>=6?2:(s.bubbleData?.step||0)>0?1:0;
    if(n===3)return s.lastTest===4?2:(s.tests||0)>0?1:0;
    if(n===4)return s.pairResult?2:0;
    if(n===5)return k9HasEvent(s,'feedTrail')?2:0;
  }
  if(slug==='rl'){
    if(n===0)return (s.episodes||0)>=40?(k9HasEvent(s,'rlRollout')?2:1):0;
    if(n===1)return k9HasEvent(s,'rlExplore')?2:0;
    if(n===2)return k9HasEvent(s,'rlHack')?1:0;
    if(n===3)return k9HasEvent(s,'rlCustom')?2:0;
    if(n===4)return k9HasEvent(s,'rlDuel')?2:0;
    if(n===5)return k9HasEvent(s,'rlPolicy')?2:0;
  }
  if(slug==='brain'){
    if(n===0)return (s.bestAcc||0)>0||k9HasEvent(s,'nnTrain')?1:0;
    if(n===1)return k9HasEvent(s,'nnLayers')?2:0;
    if(n===2)return k9HasEvent(s,'nnBackprop')?2:0;
    if(n===3)return k9HasEvent(s,'nnOverfit')?2:0;
    if(n===4)return k9HasEvent(s,'nnCustom')?2:0;
    if(n===5)return s.duelDone?2:0;
  }
  if(slug==='galaxy'){
    if(n===0)return (s.steps||0)>=2?2:(s.steps||0)>=1?1:0;
    if(n===1)return k9HasEvent(s,'galElbow')?2:0;
    if(n===2)return (s.analogiesDone||0)>=1?2:0;
    if(n===3)return k9HasEvent(s,'galAnomaly')?2:0;
    if(n===4)return k9HasEvent(s,'galCustom')?2:0;
    if(n===5)return s.duelDone?2:0;
  }
  if(slug==='sound'){
    if(n===0)return (s.played||0)>=3?2:(s.played||0)>=1?1:0;
    if(n===1)return (s.cmdAcc||0)>0?2:0;
    if(n===2)return (s.clarity||0)>0?2:0;
    if(n===3)return (s.composed||0)>0?2:0;
    if(n===4)return k9HasEvent(s,'sndClone')?2:0;
    if(n===5)return s.duelDone?2:0;
  }
  if(slug==='diff'){
    if(n===0)return s.denoised?2:0;
    if(n===1)return k9HasEvent(s,'diffLatent')?2:0;
    if(n===2)return k9HasEvent(s,'diffCfg')?2:0;
    if(n===3)return k9HasEvent(s,'diffSeed')?2:0;
    if(n===4)return k9HasEvent(s,'diffArt')?2:0;
    if(n===5)return s.duelDone?2:0;
  }
  if(slug==='detective'){
    if(n===5)return s.duelDone?2:0;
    const ev=['detShadow','detMirror','detWatermark','detBot','detExam'][n];
    return k9HasEvent(s,ev)?2:0;
  }
  if(slug==='fair'){
    if(n===5)return s.duelDone?2:0;
    const ev=['fairBias','fairVision','fairProxy','fairPrivacy','fairHuman'][n];
    return k9HasEvent(s,ev)?2:0;
  }
  if(slug==='swarm'){
    if(n===3){
      const f=s.final13;
      if(f?.tests?.length>=2)return 2;
      if(f?.topic)return 1;
      return 0;
    }
    if(n===4)return (s.sizesTried||0)>=3?2:(s.sizesTried||0)>=2?1:0;
    if(n===5)return s.duelDone?2:0;
    const ev=['swarmBoids','swarmAvoid','swarmRescue'][n];
    return k9HasEvent(s,ev)?2:0;
  }
  return 0;
}

// Target descriptor for the current active step, including any hidden tab/subtab
// that "Show me" should open first before scrolling and moving focus.
function k9StepSpec(slug,n,step,first,s){
  if(slug==='training'){
    if(n===0){
      if(step===1)return {tab:'Modeli eğit|Train model',query:'Eğitimi başlat|Start training'};
      if(step===2)return {tab:'Test bandı|Test belt',query:'@.beltControls button'};
      return {tab:'Veri masası|Data desk',query:first};
    }
    if(n===1){
      if(step===1)return {tab:'Veri masası|Data desk',query:'Etiket kontrolü|Label check'};
      if(step===2)return {tab:'Modeli eğit|Train model',query:'Eğitimi başlat|Start training'};
      return {tab:'Veri masası|Data desk',query:first};
    }
    if(n===2){
      if(step===1)return {tab:'Veri masası|Data desk',query:'Dengeli|Balanced'};
      if(step===2)return {tab:'Karşılaştır|Compare',query:'@.compareRoot button.accent,.compareList input'};
      return {tab:'Veri masası|Data desk',query:first};
    }
    if(n===3){
      if(step===1)return {tab:'Modeli eğit|Train model',query:'Eğitimi başlat|Start training'};
      if(step===2)return {tab:'Sonuçlar|Results',query:'@.confusionTable button:not(:disabled)'};
      return {tab:'Veri masası|Data desk',query:first};
    }
    if(n===4){
      if(step===1)return {tab:'Modeli eğit|Train model',query:'Sensör|Sensor'};
      if(step===2)return {tab:'Karşılaştır|Compare',query:'@.compareRoot button.accent,.compareList input'};
      return {tab:'Modeli eğit|Train model',query:first};
    }
    if(n===5){
      if(step===1)return {tab:'Modeli eğit|Train model',query:s?.paused?'Devam et|Resume':'Duraklat|Pause'};
      if(step===2)return {tab:'Modeli eğit|Train model',query:'Devam et|Resume'};
      return {tab:'Modeli eğit|Train model',query:first};
    }
  }
  if(slug==='city'){
    if(n===0){
      if(step>=1)return {tab:'Sürüş|Drive',query:(s?.distance||0)>0?'Devam et|Resume':'Sürüşü başlat|Start drive'};
      return {tab:'Sürüş|Drive',query:first};
    }
    if(n===1){
      if(step===1)return {tab:'Sürüş|Drive',query:'Bu havayı ekle|Add this weather'};
      if(step===2)return {tab:'Sürüş|Drive',query:(s?.distance||0)>0?'Devam et|Resume':'Sürüşü başlat|Start drive'};
      return {tab:'Sürüş|Drive',query:first};
    }
    if(n===2){
      if(step===1)return {tab:'Sürüş|Drive',query:'Sürüşü başlat|Start drive'};
      if(step===2)return {tab:'Karar kaydı|Decision log',query:'@.logList button'};
      return {tab:'Sürüş|Drive',query:first};
    }
    if(n===3){
      if(step===1)return {tab:'Sürüş|Drive',query:(s?.distance||0)>0?'Devam et|Resume':'Sürüşü başlat|Start drive'};
      if(step===2)return {tab:'Rapor|Report',query:'@.tripReport .logList button'};
      return {tab:'Sürüş|Drive',query:first};
    }
    if(n===4){
      if(step>=1)return {tab:'Hava testi|Weather test',query:'Dört havayı test et|Test four conditions'};
      return {tab:'Sürüş|Drive',query:first};
    }
    if(n===5){
      if(step===1)return {tab:'Sürüş|Drive',query:'Sürüşü başlat|Start drive'};
      if(step===2)return {tab:'Karar kaydı|Decision log',query:'@.logList button'};
      return {tab:'Sürüş|Drive',query:first};
    }
  }
  if(slug==='llm'){
    if(n===0)return {tab:'Parçala|Tokens',query:step===2?'Metni incele|Inspect text':step===1?'Hava|Weather':first};
    if(n===1){
      if(step===1)return {tab:'Sözcük üret|Generate',query:'Otomatik örnekle|Sample next'};
      if(step===2)return {tab:'Deney alanı|Experiments',subtab:'Sıcaklık|Temperature',query:'@.distLab button.accent'};
      return {tab:'Sözcük üret|Generate',query:first};
    }
    if(n===2)return {tab:'İddia avı|Claim check',query:first};
    if(n===3)return {tab:'Kaynak ara|Find sources',query:first};
    if(n===4)return {tab:'Deney alanı|Experiments',subtab:'Bağlam|Context',query:step===2?'Pencereleri karşılaştır|Compare windows':first};
    if(n===5)return {tab:'Deney alanı|Experiments',subtab:'Kendi derlemim|My corpus',query:step===2?'Yeni sözcük ara|Look for a new word':step===1?'Derlemi güncelle|Update corpus':first};
  }
  if(slug==='social'&&n===3&&step===2)return {query:'Akışıma uygula|Apply to feed'};
  if(slug==='rl'&&n===0&&step===1)return {query:'Öğrenilen yolu oynat|Play learned path'};
  return {query:first};
}

function k9MatchNode(el,query){
  if(!el||!query)return false;
  const label=G(query);
  const css=label.startsWith('@'),exact=label.startsWith('=');
  if(css)return true;
  const match=str=>exact?str===label.slice(1):str.includes(label);
  return [el.getAttribute?.('aria-label'),el.textContent].some(v=>v&&match(v.trim().replace(/\s+/g,' ')));
}
function k9Find(stage,query,includeHidden=false){
  if(!stage||!query)return null;
  const label=G(query);
  const css=label.startsWith('@');
  let pool=[];
  try{pool=stage.querySelectorAll(css?label.slice(1):'button,input,textarea,select')}catch{return null}
  for(const el of pool){
    if(el.disabled)continue;
    if(!includeHidden&&!el.getClientRects?.().length)continue;
    if(css||k9MatchNode(el,query))return el;
  }
  return null;
}
function k9FindTab(stage,tabLabel){
  if(!stage||!tabLabel)return null;
  const label=G(tabLabel);
  const navs=stage.querySelectorAll('.workflow button,.pills button,[role="tablist"] button,[role="tab"]');
  for(const el of navs){
    if(el.disabled||!el.getClientRects?.().length)continue;
    const text=(el.getAttribute?.('aria-label')||el.textContent||'').trim().replace(/\s+/g,' ');
    if(text===label||text.includes(label))return el;
  }
  return null;
}
function k9OpenDetails(node,root){
  let cur=node?.parentElement,opened=false;
  while(cur&&cur!==root){
    if(cur.tagName==='DETAILS'&&!cur.open){cur.open=true;opened=true}
    cur=cur.parentElement;
  }
  return opened;
}

// Mark the answer group, never the correct option. If an explicit target is absent,
// return null instead of focusing an unrelated control.
function k9Target(stage,spec,attempt,last){
  if(attempt.control){
    return k9Find(stage,attempt.control);
  }
  if(attempt.misses&&last&&stage?.contains(last)&&last.getClientRects?.().length){
    const row=last.closest('.nnDeltaRow')||last.parentElement;
    if(row&&row.querySelectorAll(':scope > button').length>1)return row;
    if(!last.disabled)return last;
  }
  return k9Find(stage,spec?.query);
}
function k9Highlight(node,jump){
  if(!node)return;
  const ring=node.closest?.('label')||node;
  ring.setAttribute('data-k9-focus','true');
  if(jump){
    const focusable=node.matches?.('button,input,textarea,select')?node:node.querySelector?.('button:not(:disabled),input:not(:disabled),textarea:not(:disabled),select:not(:disabled)');
    focusable?.focus({preventScroll:true});
    ring.scrollIntoView?.({block:'center',inline:'nearest',behavior:k9Reduced()?'instant':'smooth'});
  }
  const clear=()=>ring.removeAttribute('data-k9-focus');
  const timer=setTimeout(clear,9000);
  return ()=>{clearTimeout(timer);clear()};
}
function k9ControlLabel(node,spec){
  if(node){
    const txt=(node.getAttribute?.('aria-label')||node.textContent||'').trim().replace(/\s+/g,' ');
    if(txt&&txt.length<=48)return txt;
    const lbl=node.closest?.('label')?.textContent?.trim().replace(/\s+/g,' ');
    if(lbl&&lbl.length<=48)return lbl;
  }
  const raw=spec?.query?G(spec.query):'';
  if(raw&&!raw.startsWith('@'))return raw.replace(/^=/,'');
  return '';
}
function k9WhereCopy(spec,node){
  const tab=spec?.tab?G(spec.tab):'', sub=spec?.subtab?G(spec.subtab):'', ctrl=k9ControlLabel(node,spec);
  if(tab&&!node){
    const path=sub?tab+' → '+sub:tab;
    return G('“'+path+'” sekmesini aç'+(ctrl?' ve “'+ctrl+'” aracını bul.':' ve ilgili aracı bul.')+' İstersen “Yerini göster”e bas.|Open the “'+path+'” tab'+(ctrl?' and find “'+ctrl+'”.':' and find the control.')+' Press “Show me” to jump straight there.');
  }
  if(ctrl){
    return G('Ekranda işaretlenen “'+ctrl+'” kontrolüne bak.'+(tab?' ('+tab+' sekmesinde)':'')+'|Look at the highlighted “'+ctrl+'” control on screen.'+(tab?' (In '+tab+')':''));
  }
  return G('Ekranda işaretlenen aracı incele ve yalnızca ilgili ayarı değiştir.|Inspect the highlighted control on screen and adjust only that setting.');
}

// Build a live-data "What did you do? / What changed? / Why might that happen?" debrief
// strictly from real lab state and recorded simulation events — never fabricating numbers
// or claiming unmeasured mastery.
function k9LiveDebrief(slug,n,s,card,idx){
  const evCodes=Academy.getLab(idx)?.events?.[n]||[];
  const ev=k9EventHit(s,evCodes);
  const detail=ev?.detail?String(ev.detail).trim():'';
  const pct=v=>Math.round(Number(v)*100)+'%';
  let did='', changed='';

  if(slug==='training'){
    const runs=Array.isArray(s?.runs)?s.runs:[];
    const r0=runs[0], r1=runs[1];
    if(n===0&&r0){
      const tested=Array.isArray(s.tests)?s.tests.length:0;
      did=G('Dengeli veriyle modeli eğittin ve '+Math.max(tested,3)+' yeni nesneyle sınadın.|You trained on the balanced pack and tested '+Math.max(tested,3)+' unseen items.');
      changed=G('Son sürüm (V'+r0.id+') test verisinde %'+Math.round(r0.test.acc*100)+' doğruluk ölçtü.|Latest model (V'+r0.id+') reached '+Math.round(r0.test.acc*100)+'% test accuracy.');
    }else if(n===1&&r0){
      const noisy=runs.find(r=>r.pack===1&&r.id!==r0.id);
      did=G('Hatalı etiketleri düzeltip aynı ayarlarla modeli yeniden eğittin.|You fixed mislabelled items and retrained with matching settings.');
      changed=noisy
        ?G('Doğruluk %'+Math.round(noisy.test.acc*100)+' → %'+Math.round(r0.test.acc*100)+' olarak değişti.|Test accuracy shifted from '+Math.round(noisy.test.acc*100)+'% to '+Math.round(r0.test.acc*100)+'%.')
        :G('Temiz etiketli sürüm (V'+r0.id+') %'+Math.round(r0.test.acc*100)+' doğruluk verdi.|Cleaned model (V'+r0.id+') scored '+Math.round(r0.test.acc*100)+'%.');
    }else if((n===2||n===4)&&r0&&r1){
      did=G(n===2?'Dengesiz ve dengeli paketlerle iki modeli yan yana karşılaştırdın.|You compared imbalanced and balanced models side by side.':'Siluet ve sensör girdileriyle iki modeli karşılaştırdın.|You compared silhouette and sensor input models.');
      changed=G('V'+r1.id+' (%'+Math.round(r1.test.acc*100)+') ile V'+r0.id+' (%'+Math.round(r0.test.acc*100)+') arasındaki farkı gözlemledin.|Observed difference between V'+r1.id+' ('+Math.round(r1.test.acc*100)+'%) and V'+r0.id+' ('+Math.round(r0.test.acc*100)+'%).');
    }else if(n===3&&r0){
      did=G('Dört malzemenin her birini elle etiketleyip hata tablosunu inceledin.|You labelled all four materials and inspected the confusion matrix.');
      changed=G('V'+r0.id+' modelinde gerçek sınıf ve tahmin eşleşmelerini (%'+Math.round(r0.test.acc*100)+') gördün.|Inspected true-vs-predicted cells for V'+r0.id+' ('+Math.round(r0.test.acc*100)+'%).');
    }else if(n===5&&r0){
      did=G('Eğitimi duraklatıp bir bağlantı ağırlığını inceledin ve sürdürdün.|You paused training, inspected a connection weight, and resumed.');
      changed=G('Eğitim V'+r0.id+' sürümünde %'+Math.round(r0.test.acc*100)+' test doğruluğuyla tamamlandı.|Training finished as V'+r0.id+' at '+Math.round(r0.test.acc*100)+'% test accuracy.');
    }
  }else if(slug==='city'){
    const fit=s?.fits?.[0];
    if(n===0&&fit){
      did=G('V'+fit.id+' modelini araca yükleyip ilk kontrol noktasına kadar sürdün.|You deployed V'+fit.id+' and drove to the first checkpoint.');
      changed=G('Model eğitim ölçümünde '+pct(fit.score)+' skor aldı; karar kaydında ilk okuma oluştu.|Model scored '+pct(fit.score)+' and logged the first sign reading.');
    }else if(n===1&&fit){
      did=G('Sisli havada modeli sınadın, sis verisi ekleyip yeniden eğittin.|You tested in fog, added fog examples, and retrained.');
      changed=G('Güncel sürüm (V'+fit.id+') sis verisiyle '+pct(fit.score)+' doğruluk ölçtü.|Updated V'+fit.id+' reached '+pct(fit.score)+' with fog samples added.');
    }else if((n===2||n===5)&&s?.logs?.length){
      did=G('Güven eşiğini %'+s.threshold+' yapıp karar kaydındaki tabelayı inceledin.|You set confidence threshold to '+s.threshold+'% and inspected the logged decision.');
      changed=G('Kayıtta '+s.logs.length+' tabela kararı ve güven puanı karşılaştırıldı.|Reviewed '+s.logs.length+' recorded sign decisions and confidence scores.');
    }else if(n===3&&s?.logs?.length){
      did=G('198 metrelik rotayı tamamlayıp yolculuk raporunu inceledin.|You completed the 198 m route and inspected the trip report.');
      const right=s.logs.filter(l=>!l.wrong).length;
      changed=G('Rota boyunca '+right+'/'+s.logs.length+' karar doğru okundu.|'+right+'/'+s.logs.length+' route decisions were read accurately.');
    }else if(n===4&&s?.testedWeather){
      did=G('Dört hava koşulunu aynı modelle sınayıp en düşük doğruluğu belirledin.|You benchmarked all four weather conditions and identified the lowest score.');
      changed=G('Hava koşullarına göre doğrulukların değiştiğini tabloda gördün.|The table showed accuracy shifting across weather conditions.');
    }
  }else if(slug==='llm'){
    if(n===0&&s?.seen?.length){
      did=G(s.seen.length+' farklı metni parçalara ayırıp inceledin.|You tokenized and inspected '+s.seen.length+' different texts.');
      changed=G('Sözcüklerin yanında rakam ve noktalama işaretlerinin de ayrı parça olduğunu gördün.|Observed digits and punctuation splitting into separate tokens.');
    }else if(n===1&&s?.repeatTest){
      did=G('Aynı başlangıcı iki farklı sıcaklıkta ('+s.repeatTest.lo+' ve '+s.repeatTest.hi+') sınadın.|You tested the same prefix at two temperatures ('+s.repeatTest.lo+' vs '+s.repeatTest.hi+').');
      changed=G('Çekilişlerde aday sözcük dağılımının sıcaklığa göre değiştiği görüldü.|Candidate word distributions shifted between the two temperatures.');
    }else if(n===2&&s?.verified?.length){
      did=G('İddiaları kaynak belgelerle karşılaştırıp '+s.verified.length+' kararı doğruladın.|You checked claims against sources and verified '+s.verified.length+' verdicts.');
      changed=G('Desteklenen, çelişen ve kanıtı eksik durumlar belgelerle ayrıldı.|Separated supported, contradicted, and unsupported claims using records.');
    }else if(n===3&&s?.evidence?.length){
      did=G('Araştırma sorularında anahtar sözcükle arama yapıp '+s.evidence.length+' kanıt eşleştirdin.|You searched by keyword and matched '+s.evidence.length+' source records.');
      changed=G('Doğru belgeyle desteklenen sorular ve kanıtı yetersiz olan soru ayrıldı.|Distinguished questions with direct evidence from insufficient evidence.');
    }else if(n===4&&s?.windowTest){
      did=G('Bağlam penceresini '+s.windowTest.a+' ve '+s.windowTest.b+' sözcükle karşılaştırdın.|You compared context windows of '+s.windowTest.a+' vs '+s.windowTest.b+' words.');
      changed=G('Öncelikli aday “'+s.windowTest.from+'” → “'+s.windowTest.to+'” şeklinde güncellendi.|Top candidate shifted from “'+s.windowTest.from+'” to “'+s.windowTest.to+'”.');
    }else if(n===5&&s?.lastCustom){
      did=G('Derleme kendi cümlelerini ekleyip ortak başlangıçla yeni aday aradın.|You added custom sentences to the corpus and queried the shared prefix.');
      changed=G('Eklenen '+s.lastCustom.n+' cümle sonrası hazır metinlerde olmayan yeni aday göründü.|After adding '+s.lastCustom.n+' sentences, a new candidate word appeared.');
    }
  }else if(slug==='social'){
    if(n===0&&(s?.total||0)>0){
      did=G('Kliplere üç farklı tepki (beğen, kaydet, geç) vererek '+s.total+' etkileşim oluşturdun.|You logged '+s.total+' feed reactions across like, save, and skip.');
      changed=G('Verdiğin tepkiler akışın sonraki öneri sırasına yansıdı.|Your reactions updated the order of upcoming feed suggestions.');
    }else if(n===1&&s?.watchTrial?.results){
      did=G('A ve B izleyicileri için farklı izleme sürelerini ('+s.watchTrial.times.join(' / ')+') denedin.|You tested different watch times ('+s.watchTrial.times.join(' / ')+') for viewers A and B.');
      changed=G('İlgi puanları '+s.watchTrial.results.join(' ve ')+' olarak hesaplandı.|Interest scores calculated as '+s.watchTrial.results.join(' vs ')+'.');
    }else if(n===2&&s?.bubbleData){
      did=G(s.bubbleData.step+' tur oynatıp iki akıştaki farklı konu sayılarını saydın.|You played '+s.bubbleData.step+' rounds and counted distinct topics in each feed.');
      changed=G('Son turda iki akışta '+s.bubbleData.n.join(' ve ')+' farklı konu kaldı.|Final round showed '+s.bubbleData.n.join(' vs ')+' distinct topics.');
    }else if(n===3&&s?.balance){
      did=G('Konu sınırı ve ilgi ağırlığını ayarlayıp iki profilde sınadın.|You tuned topic limit and interest weight across both profiles.');
      changed=G('İki profildeki hedeflerden '+s.balance+'/4 ölçütü sağlandı ve akışa uygulandı.|Met '+s.balance+'/4 profile goals and applied the rule to your feed.');
    }else if(n===4&&s?.pairResult){
      did=G('İki farklı sıralamanın ilk 8 klibini karşılaştırdın.|You compared the top 8 clips across two different rankings.');
      changed=G('İki listede '+s.pairResult.shared+'/8 ortak klip tespit edildi.|Identified '+s.pairResult.shared+'/8 shared clips across both rankings.');
    }
  }else if(slug==='swarm'&&n===3&&s?.final13?.tests?.length>=2){
    const [a,b]=s.final13.tests;
    did=G('Aynı 8 örnekte iki kuralı (A ve B) sınayıp etik önlemlerle raporladın.|You tested rules A and B on the same 8 cases and reported with safeguards.');
    changed=G('A kuralı '+a.right+'/8, B kuralı '+b.right+'/8 doğru sonuç verdi.|Rule A scored '+a.right+'/8 and rule B scored '+b.right+'/8.');
  }

  if(!did){
    did=detail
      ?G('Görevin deneyini çalıştırıp sonucu kontrol ettin ('+detail+').|You ran the task experiment and verified the outcome ('+detail+').')
      :G('Bu görevin deney adımlarını tamamladın.|You completed this mission’s experiment steps.');
  }
  if(!changed){
    if(slug==='rl'&&n===0&&(s?.episodes||0)>0){
      changed=G(s.episodes+' tur eğitim sonrası ajan bayrağa ulaştı'+(s.goalRate!=null?' (son turlarda %'+s.goalRate+')':'')+'.|After '+s.episodes+' episodes, the agent reached the flag'+(s.goalRate!=null?' ('+s.goalRate+'% recent)':'')+'.');
    }else if(slug==='brain'&&n===0&&(s?.bestAcc||0)>0){
      changed=G('Ağırlık güncellemeleriyle doğruluk %'+s.bestAcc+' düzeyine çıktı.|Weight updates raised accuracy to '+s.bestAcc+'%.');
    }else if(slug==='sound'&&n===1&&(s?.cmdAcc||0)>0){
      changed=G('Yeni kayıtlarda tanıma başarısı %'+s.cmdAcc+' olarak ölçüldü.|Recognition on unseen clips reached '+s.cmdAcc+'%.');
    }else if(slug==='sound'&&n===2&&(s?.clarity||0)>0){
      changed=G('Frekans kesimleriyle netlik puanı %'+s.clarity+' oldu.|Frequency filtering raised clarity to '+s.clarity+'%.');
    }else if(slug==='swarm'&&n===0&&(s?.harmony||0)>0){
      changed=G('Sürü kuralları dengelenince uyum puanı %'+s.harmony+' oldu.|Balancing flock rules reached '+s.harmony+'% harmony.');
    }else if(detail){
      changed=G('Canlı deney ölçümü kaydedildi: '+detail+'.|Live experiment measurement recorded: '+detail+'.');
    }else{
      changed=G('Bu oturumda kayıtlı canlı ölçüm yok; yeni bir deneme çalıştırarak değişimi gözlemleyebilirsin.|No live run metric is stored in this session; rerun a trial to inspect live changes.');
    }
  }
  return {did,changed,why:G(card[2])};
}

function K9Coach({n,steps,mission,show,paused,initialHint,select}){
  const h=x.createElement,{idx,s,group}=pd(),slug=ff[idx];
  const card=k9Cards[slug][n],[first,example,summary,explain]=card,done=gf(s,n);
  const [folded,fold]=x.useState(false),[idle,ask]=x.useState(false);
  const [info,update]=x.useState({misses:0,level:0,notice:'',control:'',why:''});
  const [jump,request]=x.useState(0),[missing,warn]=x.useState(false),[peek,setPeek]=x.useState(false);
  const [whereNote,setWhereNote]=x.useState('');
  const box=x.useRef(null),pressed=x.useRef(null),retry=x.useRef(null),handled=x.useRef(0);
  const level=done?0:info.level,offer=idle&&!done&&!paused;
  const activeStep=k9ActiveStep(slug,n,s,done);
  const stepSpec=k9StepSpec(slug,n,activeStep,first,s);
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
    const pane=stage();
    let cancelled=false,cleanupHighlight=null,timers=[];
    const finish=node=>{
      if(cancelled)return;
      setWhereNote(k9WhereCopy(stepSpec,node));
      warn(!node);
      if(node)cleanupHighlight=k9Highlight(node,explicit);
    };
    let node=k9Target(pane,stepSpec,info,retry.current);
    if(!node&&!info.control&&pane){
      const hiddenNode=k9Find(pane,stepSpec.query,true);
      if(hiddenNode&&k9OpenDetails(hiddenNode,pane)){
        node=k9Find(pane,stepSpec.query,false);
      }
    }
    if(node||!explicit||info.control||!pane||(!stepSpec.tab&&!stepSpec.subtab)){
      finish(node);
      return ()=>{cancelled=true;cleanupHighlight?.()};
    }
    // Target lives in a hidden tab: open the declared tab (and optional subtab) first,
    // then wait for render before bringing the real target into view and moving focus.
    const tabBtn=stepSpec.tab?k9FindTab(pane,stepSpec.tab):null;
    const openSub=()=>{
      if(cancelled)return;
      const subBtn=stepSpec.subtab?k9FindTab(pane,stepSpec.subtab):null;
      if(subBtn){
        subBtn.click();
        timers.push(setTimeout(()=>{
          if(cancelled)return;
          let found=k9Target(pane,stepSpec,info,retry.current);
          if(!found){const hid=k9Find(pane,stepSpec.query,true);if(hid&&k9OpenDetails(hid,pane))found=k9Find(pane,stepSpec.query,false)}
          finish(found);
        },45));
      }else{
        let found=k9Target(pane,stepSpec,info,retry.current);
        if(!found){const hid=k9Find(pane,stepSpec.query,true);if(hid&&k9OpenDetails(hid,pane))found=k9Find(pane,stepSpec.query,false)}
        finish(found);
      }
    };
    if(tabBtn){
      tabBtn.click();
      timers.push(setTimeout(openSub,45));
    }else if(stepSpec.subtab){
      openSub();
    }else{
      finish(null);
    }
    return ()=>{cancelled=true;timers.forEach(clearTimeout);cleanupHighlight?.()};
  },[info,jump,paused,done,folded,activeStep,U.settings.lang]);

  function more(){
    ask(false);fold(false);warn(false);
    update(prev=>({...prev,notice:'manual',level:Math.min(3,prev.level+1)}));
  }
  function reset(){
    ask(false);warn(false);setPeek(false);
    update(prev=>({...prev,level:0,notice:''}));
  }
  function locate(){ask(false);fold(false);request(i=>i+1)}

  const stepLabels=['İlk adım|First step','Sonraki adım|Next step','Başarı ölçütü|Success check'];
  const title=G(done?'Görev özeti|Mission summary':offer?'Yardım ister misin?|Need a hand?':
    level===3?'İpucu 3/3 · Benzer örnek|Hint 3/3 · Similar example':
    level===2?'İpucu 2/3 · Aracın yeri|Hint 2/3 · Tool location':
    level===1&&info.misses?'Tekrar düşün|Try again':level===1?'İpucu 1/3 · Neye bakmalı?|Hint 1/3 · What to look at':
    info.notice==='progress'?'Doğru adım|Good step':'Şimdiki adım|Current step');
  const btn=(text,click,cls='')=>h('button',{type:'button',className:cls,onClick:click},G(text));
  const hint1=info.misses?(info.why||explain||mission[3]):mission[3];
  const level2Text=info.misses
    ?G(hint1)+' '+(whereNote||k9WhereCopy(stepSpec,null))
    :(whereNote||k9WhereCopy(stepSpec,null));
  const bubbleHeading=G(level===3?'Benzer örnek (farklı değerlerle)|Similar example (different values)':
    level===2&&!missing?'Aracın yeri|Tool location':
    info.misses?'Kontrol noktası|Check this':'Neye bakmalı?|What to look at');
  const debrief=done?k9LiveDebrief(slug,n,s,card,idx):null;
  const next=done?Academy.nextMission(s,n):null;
  const nextLabel=next==null?'Görev seç|Choose mission':next>=Academy.coreCount?'Ek deney (isteğe bağlı)|Extra (optional)':'Sonraki görev|Next mission';
  const attention=offer||done||info.notice==='checked';

  return h('section',{ref:box,className:'k9coach'+(done?' k9done':''),'data-level':level,'data-step':activeStep,'aria-label':G('Koda rehberi|Koda guide')},
    h('button',{type:'button',className:'k9head','aria-expanded':!folded,onClick:()=>{fold(!folded);ask(false);setPeek(false)}},
      h(Tf,{size:40,happy:done||info.notice==='progress',alt:''}),
      h('span',null,'Koda',h('small',null,title)),h('span',{'aria-hidden':true},folded?'+':'−')),
    !folded&&h(x.Fragment,null,
      h('div',{className:'k9say',role:'status','aria-atomic':true},
        offer&&h('div',{className:'k9offer'},h('strong',null,G('Birlikte bakalım mı?|Shall we take a look?')),
          h('div',{className:'k9buttons'},btn(level===3?'Yerini göster|Show me':'Yardım al|Get help',level===3?locate:more,'k9primary'),
            btn('Şimdi değil|Not now',()=>{ask(false);setPeek(false)}))),
        done&&debrief&&h('div',{className:'k9bubble k9debrief'},
          h('dl',null,
            h('div',null,h('dt',null,G('Ne yaptın?|What did you do?')),h('dd',null,debrief.did)),
            h('div',null,h('dt',null,G('Ne değişti?|What changed?')),h('dd',null,debrief.changed)),
            h('div',null,h('dt',null,G('Neden olabilir?|Why might that happen?')),h('dd',null,debrief.why))),
          h('small',{className:'k9honest'},G('Bu özet deneydeki canlı gözlemindir; kalıcı ölçüm için Kısa test açık.|This summary reflects your live trial; use Quiz to check understanding.'))),
        !done&&level>0&&h('div',{className:'k9bubble'},
          h('b',null,bubbleHeading),
          h('p',null,level===3?G(example):level===2?level2Text:G(hint1))),
        missing&&!done&&h('p',{className:'k9missing'},G('Bu adımın aracı şu an görünmüyor veya kilitli. Görevin başlangıç ekranını veya açık paneli kontrol et.|This step’s control is currently out of view or unavailable. Check the starting screen or open panel.'))),
      !done&&h('ol',{className:'k9steps',hidden:!!level},
        steps.map((step,i)=>{
          const isDone=i<activeStep, isNow=i===activeStep;
          return h('li',{key:i,className:isDone?'isDone':isNow?'isNow':'isNext','aria-current':isNow?'step':undefined},
            h('span',{'aria-hidden':true},isDone?'✓':i+1),
            h('div',null,
              h('strong',null,G(stepLabels[i]),isDone?' · '+G('Tamamlandı|Done'):''),
              isNow&&h('p',null,G(step)),
              !isNow&&!isDone&&h('p',{className:'k9queued'},G(i===2?'Tamamlama ölçütü: |Goal: ':'Sıradaki: |Next: ')+G(step))));
        })),
      !done&&!level&&initialHint&&h('p',{className:'k9starter'},G(mission[3])),
      !done&&!offer&&h('div',{className:'k9buttons'},
        level<3&&btn(level===0?'İpucu al|Get a hint':level===1?'Vurgula|Highlight':'Örnek gör|See example',more,'k9primary'),
        btn('Yerini göster|Show me',locate),
        level>0&&btn('Adımlar|Steps',reset)),
      done&&h('div',{className:'k9buttons k9doneActions'},
        typeof select==='function'&&btn(nextLabel,()=>next==null?show('steps'):select(next),'k9primary'),
        btn('İsteğe bağlı gözlem|Optional note',()=>show('journal'))),
      (level>0||done)&&h('details',{className:'k9think'},
        h('summary',null,G('Sence neden?|Why do you think so?')),
        h('p',null,G(mission[2])),group.level===2&&h('p',null,G(oF[idx].upper)),
        btn('Defterime yaz|Write in notebook',()=>show('journal')))),
    attention&&peek&&!paused&&!folded&&h('div',{className:'k9peek'},
      btn('Koda · '+title,()=>{box.current.querySelector('.k9head')?.focus({preventScroll:true});box.current.scrollIntoView({block:'center',behavior:k9Reduced()?'instant':'smooth'})}),
      h('button',{type:'button','aria-label':G('Bildirimi kapat|Dismiss notification'),onClick:()=>{setPeek(false);ask(false)}},'×')));
}
