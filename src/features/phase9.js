// Koda observes explicit checks. Never infer a mistake from an unearned mark,
// an exploratory slider, an intermediate step or a model's incorrect prediction.
const k9Listeners=new WeakMap();
const k9LiveStore=new Map();
const k9LiveSubs=new Set();
const k9PendingSave=new Map();
const k9CompletedLive=new WeakMap();

function k9ShallowEq(a,b){
  if(a===b)return true;
  if(!a||!b)return false;
  const ka=Object.keys(a),kb=Object.keys(b);
  if(ka.length!==kb.length)return false;
  for(const k of ka)if(a[k]!==b[k])return false;
  return true;
}
function k9TrialSig(slug,n,L){
  if(!L||typeof L!=='object')return '';
  const skip=new Set(['playing','animating','launching','brush','selectedTile','nextLabel','revisitLabel','nextInst','missingLabel','nextK']);
  const out={};
  for(const k of Object.keys(L).sort())if(!skip.has(k))out[k]=L[k];
  return slug+':'+n+':'+JSON.stringify(out);
}
function k9MarkCompletedSig(s,slug,n,L){
  if(!s)return;
  let m=k9CompletedLive.get(s);
  if(!m){m=new Map();k9CompletedLive.set(s,m)}
  m.set(n,L?k9TrialSig(slug,n,L):'state');
}
function k9PublishLive(slug,n,data){
  const key=slug+':'+n;
  let savedNow=false;
  if(data==null){
    k9PendingSave.delete(key);
  }else if(k9PendingSave.has(key)){
    const pending=k9PendingSave.get(key);
    k9PendingSave.delete(key);
    savedNow=k9SaveSnapshot(pending.s,pending.slot,pending.n,data,pending.at,true);
  }
  const same=k9ShallowEq(k9LiveStore.get(key),data);
  if(same&&!savedNow)return;
  if(data==null)k9LiveStore.delete(key);
  else k9LiveStore.set(key,data);
  for(const fn of k9LiveSubs)fn(key);
}
function k9ReadLive(slug,n){return k9LiveStore.get(slug+':'+n)||null}
function k9UseLive(slug,n,data){
  const key=slug+':'+n;
  x.useLayoutEffect(()=>{k9PublishLive(slug,n,data)});
  x.useLayoutEffect(()=>()=>k9PublishLive(slug,n,null),[key]);
}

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

// Shared current-step resolver for all 72 missions.
// Drives instructions, progress indicators, Level 1 evidence hints, Level 2 highlights,
// and "Yerini göster" focus from one single source of truth derived from live state.
function k9ResolveGuide(slug,n,s,done,live){
  const card=k9Cards[slug]?.[n]||['','',''];
  const first=card[0];
  const baseSteps=k7GuideSteps(slug,n)||['','',''];
  const goal=baseSteps[2]||'';
  const lang=U.settings.lang?1:0;
  const L=live||k9ReadLive(slug,n)||null;
  const mk=(id,text,isDone,query,extra={})=>({id,text,done:!!isDone,query,...extra});

  let steps=null;
  let progress='';

  if(slug==='training'){
    const runs=Array.isArray(s?.runs)?s.runs:[];
    const hasWrong=data=>typeof eh==='function'&&Array.isArray(data)&&eh(data).length>0;
    const manualFour=obj=>typeof CF==='function'&&Array.isArray(obj?.data)&&CF(obj)===4&&!hasWrong(obj.data);
    const activeRun=runs.find(r=>r.id===s?.selected)||runs[0]||null;
    const stage=s?.stage??0;
    if(n===0){
      const balRuns=runs.filter(r=>r.pack===0&&ah(r));
      const hasBalRun=balRuns.length>0;
      const balReady=s?.pack===0&&ah(s);
      const onBalRun=!!(activeRun&&activeRun.pack===0&&ah(activeRun));
      const uniq=onBalRun?trainingCount(s?.tests||[],activeRun.id):0;
      const rem=Math.max(0,3-uniq);
      const defaultIntro=typeof trainingIntroDefaultOpen==='function'?trainingIntroDefaultOpen(s):false;
      const introOpen=L&&typeof L.introOpen==='boolean'?L.introOpen:defaultIntro;
      const cardsReady=L&&typeof L.ready==='boolean'?L.ready:true;
      if(introOpen){
        const answered=L&&L.introAnswer!=null;
        const introCorrect=!!L?.introCorrect;
        const introReplay=!!L?.introReplay;
        steps=[
          mk('intro',
            !cardsReady
              ?'Plastik ve metal örneklerine bak. Yeni şişeyi hangi kutuya koyarsın?|Look at the plastic and metal examples. Which bin would you put the new bottle in?'
              :introCorrect
                ?'Yeni şişeyi plastik kutusuna koydun.|You placed the new bottle in the plastic bin.'
                :answered
                  ?'Tekrar dene: plastik ve metal örneklerine bakıp yeni şişeyi doğru kutuya koy.|Try again: compare the plastic and metal examples and pick the right bin for the new bottle.'
                  :'Plastik ve metal örneklerine bak. Yeni şişeyi hangi kutuya koyarsın?|Look at the plastic and metal examples. Which bin would you put the new bottle in?',
            introCorrect,
            cardsReady?'@[data-k9-group="tr-intro"]':'',
            {running:!cardsReady,loading:!cardsReady,hint1:'Eğitim örneklerinde malzeme etiketi görünür. Yeni test şişesinin etiketi saklı; şekline ve malzemesine bak.|Training examples show their label. The new test bottle’s label is hidden; check its shape and material.'}),
          mk('intro-next',
            introReplay
              ?'Hazırsan “Gösterimi kapat”a bas.|Press “Close demo” when ready.'
              :'Hazırsan “Dört malzemeyle devam et”e bas.|Press “Continue with four materials” when ready.',
            false,
            cardsReady?'@[data-tr="desk"]':'',
            {running:!cardsReady,loading:!cardsReady,hint1:'Gösterim puansızdır. Dört malzemeli gerçek çalışma ekranında 0 XP ile başlarsın.|The demo is unscored. You start the four-material workspace with 0 XP.'})
        ];
        progress=G('Tanıtım · Puansız|Intro · Unscored');
      }else{
        const packStep=!balReady&&!hasBalRun
          ?[mk('pack','“Dengeli” paketini seç.|Select the “Balanced” pack.',false,cardsReady?'Dengeli|Balanced':'',{tab:'Veri masası|Data desk',running:!cardsReady,loading:!cardsReady,hint1:'Veri masasında dört sınıfın da eşit sayıda doğru örneği olduğuna bak.|Check that all four classes have equal correct items at the data desk.'})]
          :[];
        steps=[
          ...packStep,
          mk('open-train','Dört malzemenin örneklerine bak. Hazır olduğunda Modeli eğit’i aç.|Look at the four materials’ examples. Open Train model when ready.',hasBalRun||stage===1,cardsReady?'Modeli eğit|Train model':'',{running:!cardsReady,loading:!cardsReady,hint1:'Veri masasında dört malzemenin etiketli örneklerine bak. Hazır olduğunda Modeli eğit sekmesini aç.|Review the labelled examples of all four materials at the data desk. Open Train model when ready.'}),
          mk('train',s?.training?'Eğitim sürüyor. Bitmesini bekle.|Training is running. Wait for it to finish.':'“Eğitimi başlat”a bas.|Press “Start training”.',hasBalRun,s?.training||!cardsReady?'':'Eğitimi başlat|Start training',{tab:'Modeli eğit|Train model',running:!!s?.training||!cardsReady,loading:!cardsReady,hint1:'Eğitim sırasında hata düşüşünü ve doğruluğun nasıl değiştiğini izle.|Watch accuracy and error change during training.'}),
          mk('open-belt','“Test bandı” sekmesini aç.|Open the “Test belt” tab.',hasBalRun&&stage===2,cardsReady?'Test bandı|Test belt':'',{running:!cardsReady,loading:!cardsReady,hint1:'Eğitim bitti. Modelin yeni nesnelerde nasıl çalıştığını görmek için test bandına geç.|Training finished. Open the test belt to try unseen items.'}),
          mk('sort',!onBalRun?'Yüklü model listesinden dengeli sürümünü seç.|Choose your balanced version from Loaded model.':s?.sorting?'Nesne ayrılıyor. Tahmini izle.|Sorting object. Watch the prediction.':rem===0?'3 farklı nesneyi sınadın (3/3).|You tested 3 unique objects (3/3).':rem+' farklı nesne daha sına ('+uniq+'/3).|Test '+rem+' more unique object(s) ('+uniq+'/3).',done,!cardsReady?'':!onBalRun?'@.chooseBoard select':s?.sorting?'':'@.beltControls button.accent',{tab:'Test bandı|Test belt',running:!!s?.sorting||!cardsReady,loading:!cardsReady,hint1:'Modelin tahmini ile gerçek malzeme eşleşiyor mu? Her yeni nesnede sonucu karşılaştır.|Does the model’s prediction match the true material on each new object?'})
        ];
        if(hasBalRun)progress=uniq+'/3 '+G('nesne|items');
      }
    }else if(n===1){
      const noisyRun=!!trainingBaseline(s);
      const wrongLeft=s?.pack===1&&typeof eh==='function'?eh(s.data).length:0;
      const cleaned=noisyRun&&s?.pack===1&&wrongLeft===0&&th(s.data)===th(wm(0,s.packSize||32));
      steps=[
        mk('noisy-pack','“Hatalı” paketini seç.|Select the “Noisy” pack.',s?.pack===1,'Hatalı|Noisy',{tab:'Veri masası|Data desk'}),
        mk('noisy-train',stage!==1?'“Modeli eğit” sekmesini aç.|Open “Train model”.':s?.training?'Eğitim sürüyor. Bitmesini bekle.|Training is running.':'Hatalı paketi düzeltmeden “Eğitimi başlat”a bas.|Train the noisy pack as-is first.',noisyRun,stage!==1?'Modeli eğit|Train model':s?.training?'':'Eğitimi başlat|Start training',{tab:stage===1?'Modeli eğit|Train model':undefined,running:!!s?.training}),
        mk('fix-labels',cleaned?'Hatalı etiketlerin tümünü düzelttin.|You fixed all mislabelled items.':!s?.audit?'“Veri masası”nda “Etiket kontrolü”nü aç.|Open “Check labels” at the data desk.':wrongLeft+' hatalı etiketi doğru sınıfa taşı.|Fix '+wrongLeft+' mislabelled item(s).',cleaned,!s?.audit?'Etiket kontrolü|Check labels':'@.dataRows .tile.mistake',{tab:'Veri masası|Data desk',hint1:'Çerçeveli nesnelerin görüntüsüne bakıp hangi malzemeye ait olduğunu karşılaştır.|Compare each flagged object’s look with its assigned class.'}),
        mk('retrain','Ayarları değiştirmeden “Modeli eğit”te “Eğitimi başlat”a bas.|Retrain in “Train model” with matching settings.',done,'Eğitimi başlat|Start training',{tab:'Modeli eğit|Train model'})
      ];
      if(noisyRun&&!cleaned&&s?.pack===1)progress=wrongLeft+' '+G('hatalı kaldı|wrong left');
    }else if(n===2){
      const imbalanced=runs.find(r=>r.pack===2), hasImb=!!imbalanced, hasBal=runs.some(r=>r.pack===0&&r.id>imbalanced?.id&&oh(imbalanced,r));
      steps=[
        mk('imb',s?.pack!==2?'“Dengesiz” paketini seç.|Select the “Imbalanced” pack.':stage!==1?'“Modeli eğit” sekmesini aç.|Open “Train model”.':'Dengesiz paketi “Eğitimi başlat” ile eğit.|Train the imbalanced pack.',hasImb,s?.pack!==2?'Dengesiz|Imbalanced':stage!==1?'Modeli eğit|Train model':'Eğitimi başlat|Start training',{tab:s?.pack!==2?'Veri masası|Data desk':stage===1?'Modeli eğit|Train model':undefined}),
        mk('bal',s?.pack!==0?'“Dengeli” paketini seç.|Select the “Balanced” pack.':stage!==1?'“Modeli eğit” sekmesini aç.|Open “Train model”.':'Aynı ayarlarla “Eğitimi başlat”a bas.|Train the balanced pack with matching settings.',hasImb&&hasBal,s?.pack!==0?'Dengeli|Balanced':stage!==1?'Modeli eğit|Train model':'Eğitimi başlat|Start training',{tab:s?.pack!==0?'Veri masası|Data desk':stage===1?'Modeli eğit|Train model':undefined}),
        mk('cmp',stage!==4?'“Karşılaştır” sekmesini aç.|Open the “Compare” tab.':'Dengesiz ve dengeli iki sürümü seçip “Karşılaştır”a bas.|Select both versions and press “Compare”.',done,stage!==4?'Karşılaştır|Compare':'@[data-tr=compare]',{tab:stage===4?'Karşılaştır|Compare':undefined})
      ];
    }else if(n===3){
      const mCnt=typeof CF==='function'?CF(s):0;
      const mClean=!hasWrong(s?.data);
      const mRun=runs.some(r=>manualFour(r));
      const remMat=Math.max(1,4-mCnt);
      const mDone=mRun||(mCnt>=4&&mClean);
      steps=[
        mk('manual',mDone?(mCnt>=4?mCnt:4)+' malzemeyi elle doğru etiketledin.|You labelled '+(mCnt>=4?mCnt:4)+' materials correctly yourself.':!mClean?'Hatalı etiketi düzelt veya temiz bir paket seç.|Fix any wrong label or choose a clean pack.':remMat+' malzeme daha elle doğru etiketle ('+mCnt+'/4).|Label '+remMat+' more material(s) yourself ('+mCnt+'/4).',mDone,!mClean?'Etiket kontrolü|Check labels':'@.handPanel .labelPick',{tab:'Veri masası|Data desk'}),
        mk('train',stage!==1?'“Modeli eğit” sekmesini aç.|Open “Train model”.':'“Eğitimi başlat”a bas.|Press “Start training”.',mRun,stage!==1?'Modeli eğit|Train model':'Eğitimi başlat|Start training',{tab:stage===1?'Modeli eğit|Train model':undefined}),
        mk('cell',stage!==3?'“Sonuçlar” sekmesini aç.|Open “Results”.':'Hata tablosunda dolu bir hücreye tıkla.|Click a non-empty cell in the table.',done,stage!==3?'Sonuçlar|Results':'@.confusionTable button:not(:disabled)',{tab:stage===3?'Sonuçlar|Results':undefined})
      ];
      if(!mRun)progress=mCnt+'/4 '+G('malzeme|materials');
    }else if(n===4){
      const sil=runs.find(r=>r.source===1), hasSil=!!sil, hasSen=runs.some(r=>r.id>sil?.id&&sh(sil,r));
      steps=[
        mk('sil',s?.source!==1?'Girdi olarak “Siluet”i seç.|Choose “Silhouette” input.':'Siluet girdisiyle “Eğitimi başlat”a bas.|Train with silhouette input.',hasSil,s?.source!==1?'Siluet|Silhouette':'Eğitimi başlat|Start training',{tab:'Modeli eğit|Train model'}),
        mk('sen',s?.source!==0?'Girdiyi “Sensör” olarak değiştir.|Switch input to “Sensor”.':'Yalnızca sensörle “Eğitimi başlat”a bas.|Retrain with sensor input.',hasSil&&hasSen,s?.source!==0?'Sensör|Sensor':'Eğitimi başlat|Start training',{tab:'Modeli eğit|Train model'}),
        mk('cmp',stage!==4?'“Karşılaştır” sekmesini aç.|Open “Compare”.':'Siluet ve sensör sürümlerini seçip “Karşılaştır”a bas.|Compare silhouette and sensor runs.',done,stage!==4?'Karşılaştır|Compare':'@[data-tr=compare]',{tab:stage===4?'Karşılaştır|Compare':undefined})
      ];
    }else if(n===5){
      const started=!!s?.training;
      const recent=k9EventHit(s,['trainStart','trainPause']);
      const pausedOnce=started&&(s.paused||recent?.code==='trainPause');
      steps=[
        mk('start','Eğitimi başlat veya “Yeniden eğit”e bas.|Start training or press “Retrain”.',started,'@[data-tr=start]',{tab:'Modeli eğit|Train model'}),
        mk('pause','Eğitim bitmeden “Duraklat”a bas.|Press “Pause” before training finishes.',pausedOnce,'Duraklat|Pause',{tab:'Modeli eğit|Train model'}),
        mk('resume',s?.paused?'Ağdaki bir bağlantıyı incele, sonra “Devam et”e bas.|Inspect a connection, then press “Resume”.':'Eğitimin bitmesini bekle.|Wait for training to finish.',done,s?.paused?'Devam et|Resume':'',{tab:'Modeli eğit|Train model',running:!s?.paused&&!!s?.training})
      ];
    }
  }else if(slug==='city'){
    const logs=Array.isArray(s?.logs)?s.logs:[];
    const activeFit=(Array.isArray(s?.fits)?s.fits:[]).find(f=>f.id===s?.mounted)||s?.fits?.[0]||null;
    const hasModel=!!(s?.mounted&&activeFit);
    const panel=s?.panel??0;
    const driveQ=(s?.distance||0)>0?'Devam et|Resume':'Sürüşü başlat|Start drive';
    const threshQ='Karar için gereken en düşük güven|Minimum confidence to act';
    if(n===0){
      steps=[
        mk('deploy','“Eğit ve araca yükle”ye bas.|Press “Train and deploy”.',hasModel,'@.deployBtn',{tab:'Sürüş|Drive'}),
        mk('drive','“Sürüşü başlat”a basıp ilk kontrol noktasında duruş akışını incele.|Start driving and inspect the stop flow at the first checkpoint.',done,driveQ,{tab:'Sürüş|Drive'})
      ];
    }else if(n===1){
      const fogOn=s?.weather===3, fogSample=!!s?.proof?.fogSample, hasFogPool=(s?.pool||[]).includes(3), fogDep=!!s?.proof?.fogDeployed;
      steps=[
        mk('fog','Hava durumunu “Sis” yap.|Select “Fog” weather.',fogOn||fogSample,'=Sis|=Fog',{tab:'Sürüş|Drive'}),
        mk('fog-read','Sis örneği eklemeden sür ve bir tabela okut.|Drive in fog to read one sign first.',fogSample,driveQ,{tab:'Sürüş|Drive'}),
        mk('add-fog','“Bu havayı ekle”ye bas.|Press “Add this weather”.',hasFogPool||fogDep,'Bu havayı ekle|Add this weather',{tab:'Sürüş|Drive'}),
        mk('retrain','Yeni sis örneklerinin araca geçmesi için modeli yeniden eğitip yükle.|Retrain and deploy so the new fog examples reach the car.',fogDep,'@.deployBtn',{tab:'Sürüş|Drive'}),
        mk('fog-drive','Sis açıkken sürüp bir tabela daha okut ve gerçek farkı gör.|Drive again in fog to read another sign and check the real difference.',done,driveQ,{tab:'Sürüş|Drive'})
      ];
    }else if(n===2){
      const changedT=!!s?.changed||(s?.threshold!=null&&s.threshold!==65);
      const pedLogged=logs.some(l=>l.y===2&&l.changed);
      steps=[
        mk('thresh','Sürüşten önce “Karar için gereken en düşük güven”i değiştir.|Change “Minimum confidence to act” before driving.',changedT,threshQ,{tab:'Sürüş|Drive'}),
        mk('drive','Yaya tabelasına kadar sür.|Drive to a pedestrian sign.',pedLogged,driveQ,{tab:'Sürüş|Drive'}),
        mk('log',panel!==3?'“Karar kaydı” sekmesini aç.|Open “Decision log”.':'Vurgulanan eşik sonrası yaya olayını seç.|Select the highlighted post-change crossing event.',done,panel!==3?'Karar kaydı|Decision log':'@.logList .logPedChanged, .logList button',{tab:panel===3?'Karar kaydı|Decision log':undefined})
      ];
    }else if(n===3){
      const dist=Math.min(198,Math.round(s?.distance||0));
      const finished=dist>=198;
      steps=[
        mk('route',finished?'198 metrelik rotayı tamamladın.|You completed the 198 m route.':dist>0?'Duruşlarda “Devam et”e basarak 198 metreyi tamamla ('+dist+'/198 m).|Resume after stops to finish 198 m ('+dist+'/198 m).':'“Sürüşü başlat” ile 198 metrelik rotaya çık.|Press “Start drive” to start the 198 m route.',finished,driveQ,{tab:'Sürüş|Drive'}),
        mk('report',panel!==4?'“Rapor” sekmesini aç.|Open “Report”.':'8 kontrol noktasından birini seçip kamera karesini ve uygulanan kuralı incele.|Select one of the 8 checkpoints to inspect its camera frame and applied rule.',done,panel!==4?'Rapor|Report':'@.tripReport .logList button',{tab:panel===4?'Rapor|Report':undefined})
      ];
      if(!finished)progress=dist+'/198 m';
    }else if(n===4){
      const hasBench=!!(s?.bench&&activeFit&&s.bench.id===activeFit.id&&(s.bench.res==null||s.bench.res===s?.res));
      steps=[
        mk('deploy','Modeli eğitip araca yükle.|Train and deploy a model.',hasModel,'@.deployBtn',{tab:'Sürüş|Drive'}),
        mk('bench','“Hava testi”nde “Dört havayı test et”e bas.|In “Weather test”, press “Test four conditions”.',hasBench,'Dört havayı test et|Test four conditions',{tab:'Hava testi|Weather test'}),
        mk('pick','Aynı sürümün dört doğru/toplam sonucunu karşılaştırıp en düşüğü seç.|Compare all four correct/total scores for the same version and choose the lowest.',done,'@.weatherPick button, .weatherCards',{tab:'Hava testi|Weather test',hint1:'Dört karttaki doğru/toplam sayılarını karşılaştır; en küçük değer birden çok havada eşitse hepsi kabul edilir.|Compare the four correct/total scores; if multiple conditions tie for lowest, any of them is accepted.'})
      ];
    }else if(n===5){
      const curRunId=s?.runId??0;
      const hasFlag=logs.some(l=>(l.runId??0)===curRunId&&l.threshold===100&&(l.wrong||l.unc));
      const is100=s?.threshold===100;
      const dist=Math.max(0,Number(s?.distance)||0);
      const finished=dist>=198;
      const moving=!!s?.running||!!s?.hold;
      const redWait=!!s?.waiting&&!!s?.running;
      const pausedMid=!moving&&dist>0&&!finished;
      if(hasFlag){
        steps=[
          mk('inspect-tab','“Karar kaydı” sekmesini aç.|Open “Decision log”.',panel===3,'Karar kaydı|Decision log'),
          mk('inspect-row','%100 eşikli düşük güven veya yanlış sınıflandırma kaydını açıp “Araç neden böyle davrandı?” kartını incele.|Open the 100% low-confidence or misclassification event and inspect “Why did the car act this way?”.',done,'@.logList .logSafety100, .logList button',{tab:'Karar kaydı|Decision log'})
        ];
      }else{
        const driveStep=finished
          ?mk('restart','Rota bitti. Yeni deneme için “Tekrar sür”e bas.|Route finished. Press “Drive again” for a new trial.',false,'Tekrar sür|Drive again',{tab:'Sürüş|Drive'})
          :redWait
            ?mk('wait-red','Araç kırmızı ışıkta bekliyor; yeşil yanınca sonraki tabelaya ilerleyecek.|The car is waiting at a red light; it will proceed once green.',false,'',{tab:'Sürüş|Drive',running:true})
            :moving
              ?mk('moving','Araç sonraki tabelaya ilerliyor. Yeni olayın kaydedilmesini bekle.|The car is driving to the next sign. Wait for the event to be recorded.',false,'',{tab:'Sürüş|Drive',running:true})
              :pausedMid
                ?mk('resume','“Devam et”e bas.|Press “Resume”.',false,'Devam et|Resume',{tab:'Sürüş|Drive'})
                :mk('start','“Sürüşü başlat”a bas.|Press “Start drive”.',false,'Sürüşü başlat|Start drive',{tab:'Sürüş|Drive'});
        steps=[
          ...(!hasModel?[mk('deploy','“Eğit ve araca yükle”ye bas.|Press “Train and deploy”.',false,'@.deployBtn',{tab:'Sürüş|Drive'})]:[]),
          mk('t100','“Karar için gereken en düşük güven”i %100 yap.|Set “Minimum confidence to act” to 100%.',is100,threshQ,{tab:'Sürüş|Drive'}),
          driveStep,
          mk('inspect',panel!==3?'“Karar kaydı” sekmesini aç.|Open “Decision log”.':'%100 eşikli olayı açıp “Araç neden böyle davrandı?” kartını incele.|Open the 100% event and inspect “Why did the car act this way?”.',done,panel!==3?'Karar kaydı|Decision log':'@.logList .logSafety100, .logList button',{tab:panel===3?'Karar kaydı|Decision log':undefined})
        ];
      }
    }
  }else if(slug==='llm'){
    if(n===0){
      const seen=Array.isArray(s?.seen)?s.seen:[];
      const hasComplexSeen=seen.some(x=>x.complex);
      const draftStr=String(s?.drafts?.[lang]||'');
      const hasComplexDraft=/[0-9!?.…,:;🤖]/.test(draftStr);
      const curNorm=typeof dN==='function'?dN(draftStr):draftStr.trim();
      const curSeen=seen.some(x=>x.lang===lang&&String(x.v||'').toLowerCase()===curNorm.toLowerCase());
      steps=[
        mk('pick-2026','“2026!” hazır örneğini seç.|Select the “2026!” preset.',hasComplexSeen||hasComplexDraft,'2026!',{tab:'Parçala|Tokens',hint1:'Rakam ve noktalama işaretinin nasıl bölündüğünü görmek için hazır “2026!” örneğini kullan.|Use the “2026!” preset to see how digits and punctuation split.'}),
        mk('inspect-2026','“Metni incele”ye bas.|Press “Inspect text”.',hasComplexSeen,'Metni incele|Inspect text',{tab:'Parçala|Tokens',hint1:'Parça kutularında her rakamın ve ünlemin ayrı sayıldığına dikkat et.|Notice how each digit and the exclamation mark count as separate tokens.'}),
        mk('pick-hava','“Hava” hazır örneğini seç.|Select the “Weather” preset.',seen.length>=2||(hasComplexSeen&&!curSeen),'Hava|Weather',{tab:'Parçala|Tokens',hint1:'Sadece sözcüklerden oluşan “Hava” metniyle parça sayısını karşılaştırabilirsin.|Compare with the plain-word “Weather” preset.'}),
        mk('inspect-hava','“Hava” metni için “Metni incele”ye bas.|Press “Inspect text” for “Weather”.',done,'Metni incele|Inspect text',{tab:'Parçala|Tokens',hint1:'İkinci metni de inceleyince iki örneğin parça yapısı tamamlanmış olur.|Inspect the second text to complete the 2/2 comparison.'})
      ];
      progress=Math.min(2,seen.length)+'/2 '+G('metin|texts');
    }else if(n===1){
      const tab='Sözcük üret|Generate';
      steps=[
        mk('prompt','Birkaç adaylı hazır örneğe geç.|Choose a start with multiple candidates.',L?.multi!==false,'@.llReset',{tab}),
        mk('sample1','“Model bir kelime seçsin”e bas. Hangi dilim daha büyük?|Press “Let the model pick a word”. Which slice is largest?',L?.first,'@.llSample',{tab}),
        mk('sample2','Başlangıcı koru. “Diğer sıcaklıkla dene”ye bas.|Keep the same start. Press “Try another temperature”.',L?.ready,'@.llSecond',{tab}),
        mk('dist','“Sıcaklıkları karşılaştır”a bas. İki sütundaki yüzdeleri karşılaştır.|Press “Compare temperatures”. Compare the two columns.',done,'@.llRun',{tab})
      ];
    }else if(n===2){
      const count=new Set(s?.verified||[]).size,tab='İddia avı|Claim check';
      steps=L?.done?[mk('next','Bir sonraki iddiayı aç.|Open the next claim.',done,'@.llNext',{tab})]:[
        mk('open','İddiayı oku ve belgeyi aç.|Read the claim and open its document.',L?.opened,'Belgeyi aç|Open document',{tab}),
        mk('judge','Belge iddiayı destekliyor mu, tersini mi söylüyor, bilgi mi eksik?|Does it support the claim, contradict it or leave out information?',done,'@.llJudge',{tab})
      ];
      progress=Math.min(3,count)+'/3 '+G('farklı doğru karar|distinct correct decisions');
    }else if(n===3){
      const ans=TN(s),ins=EN(s),tab='Kaynak ara|Find sources';
      steps=L?.free?[mk('return','Araştırma sorularına dön.|Return to research questions.',done,'@.llMode',{tab})]:
        L?.done?[mk('next','Sonraki soruya geç.|Open the next question.',done,'@.llNext',{tab})]:[
        mk('search','Soruyu oku. Anahtar sözcüklerle ara.|Read the question and search using keywords.',L?.found,'@.llFind',{tab,altQuery:'@.llArchive input'}),
        mk('source','Konuyla ilgili belgeyi aç.|Open a relevant document.',L?.opened,'@.docResults button',{tab}),
        mk('verify','Belge sorulan bilgiyi gerçekten veriyor mu? Kararını seç.|Does the document actually answer the question? Choose your verdict.',done,'@.llVerify',{tab})
      ];
      progress=Math.min(2,ans)+'/2 '+G('destekli|supported')+' · '+Math.min(1,ins)+'/1 '+G('yetersiz|insufficient');
    }else if(n===4){
      const desk={tab:'Deney alanı|Experiments',subtab:'Bağlam|Context'};
      steps=[
        mk('win','Aynı metinde A kısa, B uzun olsun. Gerekirse hazır örneğe geç.|Use a shorter A and longer B. Try the preset if needed.',L?.valid&&L.ordered&&!L.retry,L?.retry||L?.valid===false?'@.llReset':'@.contextLab input[type=range]',desk),
        mk('run','“Pencereleri karşılaştır”a bas. Yüzdeler aynı mı?|Press “Compare windows”. Are the percentages identical?',done,'@.llWindowsRun',desk)
      ];
    }else if(n===5){
      const desk={tab:'Deney alanı|Experiments',subtab:'Örnek cümle koleksiyonum|My example sentences'};
      const filled=L?L.lines>=2:tN(s.examples[lang]).length>=2;
      steps=[
        mk('write','Örneği doldur veya aynı sözlerle başlayan iki hayalî cümle yaz.|Use the example or write two fictional sentences with the same start.',filled,'@.llFill',desk),
        mk('update','“Koleksiyonu güncelle”ye bas.|Press “Update collection”.',filled&&!L?.dirty,'@.llUpdate',desk),
        mk('prefix','İki cümlenin ortak başlangıcını yaz.|Enter the shared start.',L?.prompt&&L.shared,'@.llPrefix',desk),
        mk('find','“Yeni sözcük ara”ya bas. Önce ve sonra hangi adaylar var?|Press “Look for a new word”. Compare the candidates before and after.',done,'@.llCustom',desk)
      ];
    }
  }else if(slug==='social'){
    if(n===0){
      const trail=Array.isArray(s?.trail)?s.trail:[];
      const hasLike=trail.some(x=>x.like), hasSave=trail.some(x=>x.save), hasSkip=trail.some(x=>x.skip);
      const uniq=new Set(trail.map(x=>x.id)).size;
      steps=[
        mk('like',L?.likedNow?'Beğenini kaydetmek için “Sonraki klip”e bas.|Press “Next clip” to log your like.':'İlk klipte “Beğen”e bas.|Press “Like” on the first clip.',hasLike,L?.likedNow?'Sonraki klip|Next clip':'=Beğen|=Like'),
        mk('save',L?.savedNow?'Kaydını onaylamak için “Sonraki klip”e bas.|Press “Next clip” to log your save.':'Bu klipte “Kaydet”e bas.|Press “Save” on this clip.',hasSave,L?.savedNow?'Sonraki klip|Next clip':'=Kaydet|=Save'),
        mk('skip',!hasSkip?'Üçüncü klipte “Geç”e bas.|Press “Skip” on the third clip.':'3 farklı klibe ulaşmak için başka bir klipte “Geç”e bas ('+uniq+'/3).|Press “Skip” on another clip to reach 3 distinct clips ('+uniq+'/3).',done,'=Geç|=Skip')
      ];
      progress=Math.min(3,uniq)+'/3 '+G('klip|clips');
    }else if(n===1){
      steps=[
        mk('times','A ve B için farklı izleme süreleri ayarla, tahminini seç.|Set different watch times for A & B and pick a prediction.',!!s?.watchTrial,'A · İzlenen oran|A · Watched'),
        mk('run','“Deneyi çalıştır”a bas.|Press “Run experiment”.',done,'Deneyi çalıştır|Run experiment')
      ];
    }else if(n===2){
      // bubbleData belongs to the last answer. A new scene always starts at zero.
      const stepCnt=L?.step??0, ready=stepCnt>=6;
      const watched='Karar vermek için '+stepCnt+'/6 tur izledin.|You’ve watched '+stepCnt+'/6 rounds. Decide after round 6.';
      const action=stepCnt?'Devam etmek için “Turları oynat”a bas.|Press “Play rounds” to continue.':'“Turları oynat”a bas.|Press “Play rounds”.';
      const instruction=ready?stepCnt+' tur izledin.|You watched '+stepCnt+' rounds.':
        L?.playing?watched:[0,1].map(lang=>G(watched,lang)+' '+G(action,lang)).join('|');
      steps=[
        mk('play',instruction,ready,L?.playing?'Duraklat|Pause':'Turları oynat|Play rounds'),
        mk('count-'+stepCnt,'Hangi akışta daha çok farklı konu var? Sayılar aynıysa Eşit’i seç.|Which feed has more distinct topics? If the counts match, choose Equal.',done,'@[data-k9-group="social-bubble"]')
      ];
      if(!ready)progress=stepCnt+'/6 '+G('tur|rounds');
    }else if(n===3){
      const met=s?.lastTest||0, tested=(s?.tests||0)>0;
      steps=[
        mk('tune',met===4?'Konu sınırı ve ilgi ayarlarını düzenledin.|You adjusted topic limits and interest settings.':tested&&met<4?'Eksik hedefler ('+met+'/4) için konu sınırını veya ilgi ağırlığını ayarla.|Adjust topic limit or interest weight for unmet goals ('+met+'/4).':'“Konu başına kart sınırı” ayarını düzenle.|Adjust “Cards per topic”.',met===4,'Konu başına kart sınırı|Cards per topic'),
        mk('test',met===4?'Kuralları sınadın (4/4 hedef).|You tested the rules (4/4 goals).':'“Kuralları sına”ya bas ('+met+'/4 hedef).|Press “Test rules” ('+met+'/4 goals).',met===4,'Kuralları sına|Test rules'),
        mk('apply','4/4 hedef sağlandı! “Akışıma uygula”ya bas.|4/4 goals met! Press “Apply to feed”.',done,'Akışıma uygula|Apply to feed')
      ];
      if(tested)progress=met+'/4 '+G('hedef|goals');
    }else if(n===4){
      steps=[
        mk('setup','Bir profil ve iki farklı sıralama seç, ortak klip sayısını tahmin et.|Choose a profile, two rankings, and predict the overlap.',false,'Uzay meraklısı|Space fan'),
        mk('reveal','“Ortakları göster”e bas.|Press “Reveal overlap”.',done,'Ortakları göster|Reveal overlap')
      ];
    }else if(n===5){
      const hasH=(s?.trail?.length||0)>0;
      steps=[
        mk('hist','“Örnek geçmiş”i aç.|Open “Sample history”.',hasH,'Örnek geçmiş|Sample history'),
        mk('check','Bir satır seçip etkisini incele ve alttaki soruyu yanıtla.|Inspect one decision row and answer the question below.',done,'@.k8stage .historyList button,@.k8stage .line button')
      ];
    }
  }else if(slug==='rl'){
    if(n===0){
      const eps=L?L.episodes:(s?.episodes||0);
      const gStat=L?L.greedyStatus:(k9HasEvent(s,'rlRollout')&&!done?'miss':'');
      const rem=Math.max(0,40-eps);
      const trainText=eps>=40
        ?'Robotu '+eps+' tur eğittin.|You trained the robot for '+eps+' episodes.'
        :eps===0
          ?'“+20 tur eğit” düğmesine iki kez bas.|Press “+20 episodes” twice.'
          :rem<=20
            ?rem+' tur kaldı. Bir kez daha eğit.|'+rem+' episodes left. Train once more.'
            :rem+' tur kaldı. “+20 tur eğit”e bas.|'+rem+' episodes left. Press “+20 episodes”.';
      const needMore=eps>=40&&gStat==='miss';
      steps=[
        mk('train-40',trainText,eps>=40,'+20',{hint1:'İlk 20 tur ile sonraki 20 turu karşılaştır. Kaçında bayrağa ulaştı?|Compare the first and next 20 episodes. How often did it reach the flag?'}),
        mk('rollout',L?.playing?'Robot öğrenilen yolu izliyor. Bayrağa ulaşıyor mu bak.|The agent is following its learned path. Watch if it reaches the flag.':needMore?'Robot bayrağa ulaşamadı. “+20 tur eğit” ile biraz daha eğit.|The agent missed the flag. Train more with “+20 episodes”.':'“Öğrenilen yolu oynat”a bas.|Press “Play learned path”.',done,L?.playing?'':needMore?'+20':'Öğrenilen yolu oynat|Play learned path',{running:!!L?.playing,hint1:needMore?'Daha fazla eğitim turu, robotun bayrağa giden en iyi yolu pekiştirmesine yardımcı olur.|More training episodes help the agent refine a reliable route to the flag.':eps+' tur tamamlandı; robotun kendi öğrendiği rotayı test et.|'+eps+' episodes done; test the route the robot learned.'})
      ];
      progress=Math.min(eps,40)+'/40 '+G('tur|ep');
    }else if(n===1){
      const gap=L?L.gap:35, guess=L?L.guess:-1;
      steps=[
        mk('gap',gap>=15?'A ve B keşif oranları arasında '+gap+' puan fark bıraktın.|You set a '+gap+'-point gap between A and B exploration rates.':'A ve B keşif oranları arasında en az 15 puan fark bırak (fark: '+gap+').|Keep A and B exploration rates at least 15 points apart (gap: '+gap+').',gap>=15,'@input[type=range]'),
        mk('guess','Hangi ajan kazanır? Tahminini seç.|Predict which agent will win.',guess>=0,'@[data-k9-group="rl-explore-guess"]'),
        mk('run','“Deneyi çalıştır”a bas.|Press “Run experiment”.',done,'Deneyi çalıştır|Run experiment')
      ];
    }else if(n===2){
      const ran=L?L.ran:k9HasEvent(s,'rlHack');
      const changedRule=!!L?.changed||!!L?.fixed;
      steps=[
        mk('see-trap','“120 tur eğit ve sına”ya bas ve robotun yıldızda oyalanmasını gör.|Press “Train 120 & inspect” and watch the star loop.',ran,'@[data-rl=test-star]'),
        mk('fix-rule','Yalnızca yıldız ödülünü düşür. Tekrar sayısı azalacak mı?|Lower only the star reward. Will the robot return less often?',ran&&changedRule,'@.rlStar input'),
        mk('retest','Yeniden sına. Bayrağı buldu mu? Son 20 turda en az 12 kez ulaştı mı?|Test again. Did it find the flag and reach it at least 12 times in the last 20 episodes?',done,'@[data-rl=test-star]')
      ];
    }else if(n===3){
      const walls=L?L.walls:0, hazards=L?L.hazards:0, brush=L?L.brush:1, ran=L?L.ran:false, goalOk=L?L.goal:false;
      steps=[
        mk('walls',walls>=3?'Haritaya '+walls+' duvar yerleştirdin.|You placed '+walls+' walls on the map.':'Haritaya '+Math.max(1,3-walls)+' duvar daha yerleştir ('+walls+'/3).|Place '+Math.max(1,3-walls)+' more wall(s) ('+walls+'/3).',walls>=3,brush===1?'@.rlCell.cell-0':'=Duvar|=Wall'),
        mk('hazards',hazards>=1?'Haritaya '+hazards+' tuzak yerleştirdin.|You placed '+hazards+(hazards===1?' hazard':' hazards')+' on the map.':'Haritaya en az 1 tuzak yerleştir ('+hazards+'/1).|Place at least 1 hazard ('+hazards+'/1).',hazards>=1,brush===2?'@.rlCell.cell-0':'=Tuzak|=Hazard'),
        mk('train',ran&&!goalOk?'Yol açık ama robot bayrağa varamadı. Haritayı değiştirip yeniden eğit.|A path exists but the robot missed the flag. Change the map and retrain.':'“80 tur eğit ve sına”ya bas.|Press “Train 80 & test”.',done,'80 tur|Train 80')
      ];
      if(L?.open===false)steps.unshift(mk('reopen','Bir duvarı kaldırıp yol aç.|Remove a wall to open a path.',false,brush===1||brush===0?'@.rlCell.cell-1':'=Duvar|=Wall'));
      progress=Math.min(3,walls)+'/3 · '+Math.min(1,hazards)+'/1';
    }else if(n===4){
      const ran=L?L.ran:false;
      steps=[
        mk('race','“100 tur yarıştır”a bas.|Press “Race 100 episodes”.',ran,'100 tur|Race 100'),
        mk('quiz','Tuzak sayılarını karşılaştırıp alttaki soruyu yanıtla.|Compare hazard hits and answer the question below.',done,'@[data-k9-group="rl-duel-quiz"]')
      ];
    }else if(n===5){
      const tileOk=L?L.tileTouched:false, gamOk=L?L.gammaTouched:false;
      steps=[
        mk('tile','Bir kare seçip dört yönün puanlarına bak.|Select a tile and check all four move scores.',tileOk,'@.rlCell'),
        mk('gamma','İlerideki ödüllerin önemini değiştir. Yeni puanlara bak.|Adjust how much future rewards matter. Check the new scores.',gamOk,'@input[type=range]'),
        mk('quiz','En iyi hareket sorusunu yanıtla.|Answer the best-action question.',done,'@[data-k9-group="rl-policy-quiz"]')
      ];
    }
  }else if(slug==='brain'){
    if(n===0){
      const acc=L?L.acc:(s?.bestAcc||0), touched=L?L.touched:(acc>0);
      steps=[
        mk('train-30',touched?'Doğruluk %'+acc+' (hedef %90+). “Robotu 30 adım eğit”e veya “+10 adım”a bas.|Accuracy is '+acc+'% (goal 90%+). Train more steps.':'Önce çizgiyi dene, sonra “Robotu 30 adım eğit”e bas.|Try the line first, then press “Train robot 30 steps”.',done,'Robotu 30 adım eğit|Train robot 30 steps')
      ];
      if(touched)progress='%'+acc+' / %90+';
    }else if(n===1){
      const pred=L?L.predicted:false, arch=L?L.archIdx:0, flatDone=L?L.flatBest!==null:false;
      steps=[
        mk('predict','Önce tahminini seç.|Choose your prediction first.',pred,'@[data-k9-group="nn-layers-predict"]'),
        mk('train-flat',arch&&!flatDone?'“Tek çizgiyle ayır”ı seç.|Select “Separate with one line”.':'Tek çizgiyle “100 adım eğit”e bas.|Train one line for 100 steps.',flatDone,arch&&!flatDone?'Tek çizgiyle ayır|Separate with one line':'100 adım eğit|Train 100 steps'),
        mk('pick-hidden','“Yardımcılarla ayır”ı seç.|Select “Separate with helpers”.',arch>0,'Yardımcılarla ayır|Separate with helpers'),
        mk('train-hidden','Yardımcılarla tekrar eğit.|Train again with helpers.',done,arch===2?'120 adım eğit|Train 120 steps':'100 adım eğit|Train 100 steps')
      ];
    }else if(n===2){
      const st=L?L.stage:'idle', bpCnt=L?L.bpCount:(s?.backpropSteps||0);
      const rem=Math.max(1,2-bpCnt);
      steps=[
        mk('fwd',st==='forward'?'İleri geçişi çalıştırdın.|You ran the forward pass.':bpCnt>0?'1 düzeltme daha kaldı ('+bpCnt+'/2). “1. İleri geçiş”e bas.|1 more fix left ('+bpCnt+'/2). Press “1. Forward”.':'“1. İleri geçiş (Tahmin et)”e bas.|Press “1. Forward (Guess)”.',st==='forward','1. İleri geçiş|1. Forward'),
        mk('bwd','“2. Geri yayılım (Hatayı düzelt)”e bas ('+bpCnt+'/2).|Press “2. Backprop (Fix error)” ('+bpCnt+'/2).',done,'2. Geri yayılım|2. Backprop')
      ];
      progress=Math.min(2,bpCnt)+'/2 '+G('düzeltme|fixes');
    }else if(n===3){
      const seen=L?.seenCount||0, previous=L?.lastModel||'huge';
      const changed=L?.modelSize!==previous || L?.l2On!==L?.lastL2;
      steps=[
        mk('first-run','Tahminini düşün, sonra “260 adım eğit ve sınav yap”a bas.|Make a prediction, then press “Train 260 & run exam”.',seen>=1,'260 adım eğit|Train 260'),
        mk('switch-setup',previous==='huge'?'“Sade beyin”i seç.|Choose “Simple”.':'Karşılaştırmak için “Dev beyin”i seç.|Choose “Huge” to compare.',seen>=1&&changed,previous==='huge'?'Sade beyin|Simple (3)':'Dev beyin|Huge (8+8)'),
        mk('second-run','Yeni ayarı sınamak için “260 adım eğit ve sınav yap”a bas.|Press “Train 260 & run exam” to compare.',done,'260 adım eğit|Train 260')
      ];
      if(seen>0)progress=Math.min(2,seen)+'/2 '+G('ayar|setups');
    }else if(n===4){
      const added=L?L.addedCount:0, both=L?(L.hasCyan&&L.hasCoral):true;
      const rem=Math.max(1,4-added);
      const dropDone=added>=4&&both;
      const dropTxt=dropDone
        ?(k7FlatView()
          ?added+' yeni nokta ekledin.|You added '+added+' new points.'
          :added+' yeni top ekledin.|You added '+added+' new spheres.')
        :k7FlatView()
          ?rem+' yeni nokta daha ekle (“Nokta ekle” · '+added+'/4).|Add '+rem+' more point(s) (“Add point” · '+added+'/4).'
          :rem+' yeni top daha ekle ('+added+'/4).|Add '+rem+' more sphere(s) ('+added+'/4).';
      steps=[
        ...(L?.conflicts?[mk('conflict','Mor halkada iki renk aynı konumda. Rengi düzelt veya noktayı silip başka yere ekle.|Two colours share a position. Correct the colour or move a point by removing and adding it elsewhere.',false,'@.nnConflict button')]:[]),
        mk('drop',!both?'İki renkten de nokta olacak şekilde ekle.|Make sure both colours are present.':dropTxt,dropDone,'@.k6map input,canvas.nn3DCanvas'),
        mk('train','“90 adım eğit”e bas.|Press “Train 90 steps”.',done,'90 adım eğit|Train 90 steps')
      ];
      progress=Math.min(4,added)+'/4 '+G('top|spheres');
    }else if(n===5){
      const ran=L?L.ran:false;
      steps=[
        mk('race','“İki beyni 3B yarıştır”a bas.|Press “Race both 3D brains”.',ran,'İki beyni|Race both'),
        mk('quiz','İki sonucu karşılaştırıp alttaki soruyu yanıtla.|Compare both results and answer the question below.',done,'@[data-k9-group="nn-duel-quiz"]')
      ];
    }
  }else if(slug==='galaxy'){
    if(n===0){
      const phase=L?L.phase:'start', round=L?L.round:0;
      const moved=phase==='moved'||phase==='done';
      steps=[
        mk('assign','“1. Yıldızları bağla”ya bas.|Press “1. Assign stars”.',phase!=='start','Yıldızları bağla|Assign stars',{hint1:'Her yıldız en yakın mıknatısın rengini alır.|Each star takes the colour of its nearest magnet.'}),
        mk('move','“2. Mıknatısları ortaya kaydır”a bas.|Press “2. Move magnets”.',moved,'Mıknatısları ortaya kaydır|Move magnets',{hint1:'Mıknatıslar kendi renklerindeki yıldızların ortasına kayar.|Magnets move to the middle of their own stars.'}),
        mk('auto','“Otomatik grupla” ile devam et veya bir tur daha elle dene.|Choose “Auto-cluster” or try another manual round.',phase==='done','Otomatik grupla|Auto-cluster')
      ];
      progress=G('Tamamlanan tur |Rounds done ')+round;
    }else if(n===1){
      const tried=L?.triedCount??1, nextK=L?.nextK??3;
      steps=[
        mk('try-k',tried>=3?'2, 3 ve 4 grubu denedin.|You tried 2, 3 and 4 groups.':'Grup sayısı (K) olarak '+nextK+' seç ve puandaki değişime bak.|Select '+nextK+' groups and check the score change.',tried>=3,'@[data-gal-k="'+nextK+'"]'),
        mk('verdict','Yeni grup eklemek nereden sonra az fark yarattı? Grafiğe bakıp seç.|After how many groups did adding another make little difference? Read the chart and choose.',done,'@[data-k9-group="gal-elbow-verdict"]')
      ];
      progress=Math.min(3,tried)+'/3 '+G('deneme|tests');
    }else if(n===2){
      const step=L?.arrowStep||0;
      steps=[
        mk('pair','İki meyveyi ve iki hayvanı eşleştir.|Pair the two fruits and the two animals.',L?.mapReady,'@.galCards button:not(:disabled)'),
        mk('word','Bir kelime seçip en yakın 3 komşusunu incele.|Pick a word and inspect its 3 nearest neighbours.',L?.exploredWord,'=Kedi|=Cat'),
        mk('analogy','Bir başlangıç kelimesi seç.|Choose a starting word.',step>=1,'@[data-k9-group="gal-embed-analogies"]'),
        mk('change','“Değişen özelliği göster”e bas.|Press “Show the change”.',step>=2,'Değişen özelliği göster|Show the change'),
        mk('arrival','Varış kelimesini tahmin et, sonra göster.|Predict the destination, then reveal it.',done,'Varış kelimesini göster|Show the destination')
      ];
      if(!L?.mapReady)progress=(L?.matched||0)+'/2 '+G('eşleşme|pairs');
    }else if(n===3){
      const fp=L?L.fp:null, fn=L?L.fn:null;
      const msg=fp>0?fp+' yanlış alarm var. Radar yarıçapını biraz artır.|'+fp+' false alarm(s). Increase radar radius slightly.'
        :fn>0?fn+' yıldız kaçtı. Eşiği biraz azalt.|'+fn+' stars missed. Lower the threshold a little.'
        :'Gruba uymayan 4 yıldızı bul. İki sayacı da sıfırla.|Find all 4 stars that do not fit. Bring both counts to zero.';
      steps=[mk('radar',msg,done,'@input[type=range]')];
      if(L)progress='△ '+L.fp+' · □ '+L.fn;
    }else if(n===4){
      const added=L?L.added:0, rem=Math.max(1,6-added);
      const starTxt=added>=6?added+' yıldız ekledin.|You added '+added+' stars.':
        rem+' yıldız daha ekle. Sahneye dokun veya “Nokta ekle”yi kullan.|Add '+rem+' more stars. Tap the scene or use “Add point”.';
      steps=[
        mk('stars',starTxt,added>=6,'@.k6map input,.galPosition input'),
        mk('cluster','“Galaksimi grupla (K-Means)” düğmesine bas.|Press “Cluster my galaxy”.',done,'Galaksimi grupla|Cluster my galaxy')
      ];
      progress=Math.min(6,added)+'/6 '+G('yıldız|stars');
    }else if(n===5){
      const ran=L?L.ran:false;
      steps=[
        mk('race','İlk merkezlerin yerlerine bak, sonra “İki sonucu göster”e bas.|Compare the starting centres, then press “Show both results”.',ran,'İki sonucu göster|Show both results'),
        mk('quiz','Toplam uzaklıkları karşılaştırıp alttaki soruyu yanıtla.|Compare total distances and answer the question below.',done,'@[data-k9-group="gal-duel-quiz"]')
      ];
    }
  }else if(slug==='sound'){
    if(n===0){
      const played=L?L.playedCount:0, nextI=L?.nextInst||'Bas Davul|Bass Drum', rem=Math.max(1,3-played);
      steps=[
        mk('play',played>=3?played+' farklı ses çaldın.|You played '+played+' different sounds.':played===0?'“Bas Davul”u çalıp frekans dağılımında hangi bölgenin yükseldiğine bak.|Play “Bass Drum” and watch which region rises in the frequency distribution.':rem+' ses daha çal ('+played+'/3): “'+G(nextI)+'”.|Play '+rem+' more sound(s) ('+played+'/3): “'+G(nextI)+'”.',played>=3,nextI),
        mk('obs','Alttaki “En yüksek sütun hangi bölgede?” sorusunu yanıtla.|Answer the “Which region has the tallest bar?” check below.',done,'@[data-k9-group="snd-wave-obs"]')
      ];
      progress=Math.min(3,played)+'/3 '+G('ses|sounds');
    }else if(n===1){
      const tr=L?L.trainedCount:1, miss=L?.missingLabel||'Dur!|Stop!', tested=L?L.tested:false, acc=L?L.testAcc:null;
      steps=[
        mk('train-cmd',tr>=3?'3 komutun tümünü öğrettin.|You trained all 3 commands.':'Eksik komutu öğret ('+tr+'/3): “'+G(miss)+'”.|Train the missing command ('+tr+'/3): “'+G(miss)+'”.',tr>=3,miss),
        mk('eval',tested&&acc!=null&&acc<80?'Doğruluk %'+acc+'. Ortam gürültüsünü azaltıp tekrar sına.|Accuracy is '+acc+'%. Lower background noise and retest.':'“6 Yeni Test Kaydını Sına”ya bas.|Press “Evaluate 6 Unseen Clips”.',done,tested&&acc!=null&&acc<80?'@input[type=range]':'6 Yeni Test Kaydını Sına|Evaluate 6 Unseen Clips')
      ];
      progress=tr+'/3 '+G('komut|cmds')+(acc!=null?' · %'+acc:'');
    }else if(n===2){
      const lo=L?.lowCut??0, hi=L?.highCut??11;
      const st=typeof window!=='undefined'&&window.__KODERA_SND__?.getDenoiseStatus?window.__KODERA_SND__.getDenoiseStatus(lo,hi):null;
      const sig=L?.sigPct??st?.sigPct??100;
      const clar=L?.clarity??st?.clarity??55;
      const solved=L?.solved??st?.solved??(clar>=90);
      const cutLow=lo>3, cutHigh=hi<8, hasRumble=lo<3, hasHiss=hi>8;
      const lostTr=st?.lostBandsTr||'', lostEn=st?.lostBandsEn||'';
      const lowCtrl='Uğultuyu azalt|Reduce rumble', highCtrl='Cızırtıyı azalt|Reduce hiss';
      const cutLowStep=mk(
        'cut-low',
        'Melodinin başlangıcı kesildi. Uğultuyu azalt ayarını 4. bant görünene kadar sola çek.|The start of the melody is cut off. Drag Reduce rumble left until band 4 is visible.',
        false,
        lowCtrl,
        {hint1:(lostTr?'Kaybolan: '+lostTr+' · ':'')+'Korunan melodi %'+sig+', Netlik %'+clar+'. “Uğultuyu azalt”ı 4. bant görünene kadar sola çek.|'+(lostEn?'Lost: '+lostEn+' · ':'')+'Melody kept '+sig+'%, Clarity '+clar+'%. Drag “Reduce rumble” left until band 4 is visible.'}
      );
      const cutHighStep=mk(
        'cut-high',
        'Melodinin sonu kesildi. Cızırtıyı azalt ayarını 9. bant görünene kadar sağa çek.|The end of the melody is cut off. Drag Reduce hiss right until band 9 is visible.',
        false,
        highCtrl,
        {hint1:(lostTr?'Kaybolan: '+lostTr+' · ':'')+'Korunan melodi %'+sig+', Netlik %'+clar+'. “Cızırtıyı azalt”ı 9. bant görünene kadar sağa çek.|'+(lostEn?'Lost: '+lostEn+' · ':'')+'Melody kept '+sig+'%, Clarity '+clar+'%. Drag “Reduce hiss” right until band 9 is visible.'}
      );
      const lowTrimStep=mk(
        'low',
        '“Uğultuyu azalt” ayarını 4. banda doğru sağa çekerek soldaki uğultuyu azalt (Netlik %'+clar+').|Drag “Reduce rumble” right toward band 4 to trim left-side rumble (Clarity '+clar+'%).',
        false,
        lowCtrl,
        {hint1:'1–3. bantlardaki uğultu hâlâ açık (Korunan melodi %'+sig+', Netlik %'+clar+'). “Uğultuyu azalt”ı 4. banda doğru sağa çek.|Rumble on bands 1–3 is still open (Melody kept '+sig+'%, Clarity '+clar+'%). Drag “Reduce rumble” right toward band 4.'}
      );
      const highTrimStep=mk(
        'high',
        '“Cızırtıyı azalt” ayarını 9. banda doğru sola çekerek sağdaki cızırtıyı azalt (Netlik %'+clar+').|Drag “Reduce hiss” left toward band 9 to trim right-side hiss (Clarity '+clar+'%).',
        false,
        highCtrl,
        {hint1:'10–12. bantlardaki cızırtı hâlâ açık (Korunan melodi %'+sig+', Netlik %'+clar+'). “Cızırtıyı azalt”ı 9. banda doğru sola çek.|Hiss on bands 10–12 is still open (Melody kept '+sig+'%, Clarity '+clar+'%). Drag “Reduce hiss” left toward band 9.'}
      );
      const lowDoneStep=mk('low-done','“Uğultuyu azalt” ile alt gürültüyü azalttın.|You trimmed low-end rumble with “Reduce rumble”.',true,lowCtrl);
      const highDoneStep=mk('high-done','“Cızırtıyı azalt” ile üst cızırtıyı azalttın.|You trimmed high-end hiss with “Reduce hiss”.',true,highCtrl);
      if(done||solved){
        steps=[mk('solved','Hedefe ulaşıldı: Netlik %'+clar+', korunan melodi %'+sig+'.|Goal reached: Clarity '+clar+'%, melody kept '+sig+'%.',true,'')];
      }else if(cutLow&&cutHigh){
        steps=[cutLowStep,cutHighStep];
      }else if(cutLow){
        steps=hasHiss?[cutLowStep,highTrimStep]:[highDoneStep,cutLowStep];
      }else if(cutHigh){
        steps=hasRumble?[cutHighStep,lowTrimStep]:[lowDoneStep,cutHighStep];
      }else if(hasRumble&&hasHiss){
        steps=[lowTrimStep,highTrimStep];
      }else if(hasHiss){
        steps=[lowDoneStep,highTrimStep];
      }else{
        steps=[highDoneStep,lowTrimStep];
      }
      progress=G('Melodi %'+sig+' · Netlik %'+clar+'|Melody '+sig+'% · Clarity '+clar+'%');
    }else if(n===3){
      const cnt=L?L.noteCount:4, canC=L?L.canCompose:false, rem=Math.max(1,6-cnt);
      steps=[
        mk('notes',canC?cnt+' nota ekledin.|You added '+cnt+' notes.':cnt>=6?'En az 2 farklı nota türü ekle ('+cnt+'/6).|Add at least 2 different notes ('+cnt+'/6).':rem+' nota daha ekle ('+cnt+'/6).|Add '+rem+' more note(s) ('+cnt+'/6).',canC,'=Re'),
        mk('compose','“AI Bestelesin!”e bas.|Press “Let AI Compose!”.',done,'AI Bestelesin!|Let AI Compose!')
      ];
      progress=Math.min(6,cnt)+'/6 '+G('nota|notes');
    }else if(n===4){
      const solved=L?L.solvedCount:0, curOk=L?L.curSolved:false, nextL=L?.nextLabel||'Kayıt A|Clip A';
      steps=[
        mk('clone',curOk?'Doğru! Sıradaki kayda geç ('+solved+'/3): “'+G(nextL)+'”.|Correct! Switch to the next clip ('+solved+'/3): “'+G(nextL)+'”.':'Nefes ve ritim ipuçlarına birlikte bakıp karar ver ('+solved+'/3).|Check both breath and rhythm clues, then decide ('+solved+'/3).',done,curOk?nextL:'@[data-k9-group="snd-clone-vote"]')
      ];
      progress=solved+'/3 '+G('kayıt|clips');
    }else if(n===5){
      const ran=L?L.ran:false;
      steps=[
        mk('cmp','“İki ortamı karşılaştır”a bas.|Press “Compare both”.',ran,'İki ortamı|Compare both'),
        mk('quiz','Aynı 6 kayıtta değişen komutları inceleyip soruyu yanıtla.|Inspect changed commands across the 6 clips and answer below.',done,'@[data-k9-group="snd-duel-quiz"]')
      ];
    }
  }else if(slug==='diff'){
    if(n===0){
      const step=L?.noiseStep??20, anim=!!L?.animating, clean=step===0&&!anim;
      const scatter=!anim&&!clean&&step<14&&L?.sawNoisy===false;
      const next=step===20?'Gürültüyü temizle|Denoise':L?.reduced&&step<=10?'0’a geç|Go to 0':'Temizlemeye devam et|Continue denoising';
      const instruction=anim?'Adım '+step+'/20 · Noktaların nasıl toplandığını izle.|Step '+step+'/20 · Watch the dots gather.'
        :clean?'Şekil ortaya çıktı.|The shape emerged.'
        :step===20?'Gürültüyü temizle.|Denoise.'
        :step===10&&L?.reduced?'10. adımı incele. Hazır olunca “0’a geç” düğmesine bas.|Inspect step 10. When ready, choose “Go to 0”.'
        :'Adım '+step+'/20 · Temizlemeye devam et.|Step '+step+'/20 · Continue denoising.';
      steps=[
        ...(scatter?[mk('scatter','Gürültüye dağıt.|Scatter noise.',false,'Gürültüye dağıt|Scatter noise')]:[]),
        mk('denoise',instruction,clean,anim?'':next,{running:anim,hint1:'20, 10 ve 0 anlarında noktaların arasındaki boşluğa bak.|Look at the gaps between dots at 20, 10 and 0.'}),
        mk('obs','Adım 0 · Üç görüntüyü karşılaştır. Gözlem sorusunu yanıtla.|Step 0 · Compare all three views and answer the observation question.',done,'@[data-k9-group="diff-denoise-obs"]')
      ];
      progress=G('Adım |Step ')+step+'/20';
    }else if(n===1){
      const left=L?.hasLeft??true, mid=!!L?.hasMid, right=!!L?.hasRight;
      steps=[
        mk('left','%0’daki ilk şekle bak.|Look at the first shape at 0%.',left,'@[data-blend="0"]'),
        mk('mid','%50’yi seç. Hangi özellik ilk şekilden kaldı?|Choose 50%. Which feature of the first shape remains?',mid,'@[data-blend="0.5"]'),
        mk('right','%100’ü seç. İkinci şekli karışımla karşılaştır.|Select 100%. Compare the second shape to the blend.',right,'@[data-blend="1"]')
      ];
      progress=(+left + +mid + +right)+'/3 '+G('gözlem|observations');
    }else if(n===2){
      const bad=!!L?.testedBad;
      steps=[
        mk('unbal','Önce 3 veya 16’yı seç. Uyum mu, doğallık mı düştü?|First select 3 or 16. Did fit or naturalness drop?',bad,'@[data-cfg="3"]'),
        mk('bal','8’i dene. Üç robotu karşılaştır. Bu simülasyonda hedef en az %90.|Try 8. Compare all three robots. Aim for at least 90% in this simulation.',done,'@[data-cfg="8"]')
      ];
      progress=G('Dengesiz deneme|Unbalanced trial')+(bad?' ✓':' ○');
    }else if(n===3){
      const count=L?.triedCount||0, first=L?.firstId, next=L?.nextLabel||'Başlangıç numarası #101|Starting number #101';
      const back=L?.revisitLabel||'Başlangıç numarası #101|Starting number #101';
      steps=[
        mk('seeds',count>=3?'Üç farklı numara denedin.|You tried three distinct numbers.':count===0?'İlk başlangıç numaranı seç.|Choose your first starting number.':'Ayarları koru. Farklı bir numara seç.|Keep the settings. Choose a different number.',count>=3,next),
        mk('revisit','İlk numarana dön'+(first?' (#'+first+')':'')+'. İki görüntü aynı mı?|Return to your first number'+(first?' (#'+first+')':'')+'. Do the images match?',done,back)
      ];
      if(L?.restore)steps.unshift(mk('restore','Diğer ayarlar değişti. Önce ilk ayarları geri yükle.|Other settings changed. Restore your first settings before comparing.',false,'@[data-diff="restore"]'));
      progress=Math.min(3,count)+'/3 '+G('numara|numbers');
    }else if(n===4){
      const anim=!!L?.animating;
      const hasShape=!!L?.shape, hasPalette=!!L?.palette;
      const cfgVal=L?.cfg??8;
      const score=L?.score??(typeof window!=='undefined'&&window.__KODERA_DIFF__?.evaluateCfgQuality?window.__KODERA_DIFF__.evaluateCfgQuality(cfgVal).score:94);
      const solvedCfg=L?.cfgSolved!=null?!!L.cfgSolved:(L?.solved!=null&&hasShape&&hasPalette?!!L.solved:score>=90);
      const lowTried=L?.lastScore!=null&&L.lastScore<90;
      const readyStep=anim
        ?mk('gen','Görselin oluşuyor. Noktaları izle.|Your image is forming. Watch the dots.',false,'',{running:true})
        :lowTried
          ?mk('cfg-fix','Denge puanı %'+L.lastScore+' (%90’ın altında). Bağlılığı 6–10 arasına getir.|Balance score is '+L.lastScore+'% (below 90%). Move guidance into 6–10.',false,'@input[type=range]',{hint1:'Bu simülasyonda en az %90 için 6–10 aralığını (ör. Dengeli · 8) dene.|Try 6–10 (e.g. Balanced · 8) for at least 90% in this simulation.'})
          :!solvedCfg
            ?mk('cfg-low','Bağlılık '+cfgVal+' (Denge puanı %'+score+'). Sonucu görmek için üretebilir ya da en az %90 için 6–10 arasına getirebilirsin.|Guidance is '+cfgVal+' (Balance score '+score+'%). Generate to see the result, or move it into 6–10 for at least 90%.',false,'@input[type=range]',{hint1:'Bu ayarla sonucu deneyebilirsin; görev hedefi (%90+) için bağlılığı 6–10 arasına getir.|You can generate to test this setting; move guidance into 6–10 for the 90%+ goal.'})
            :mk('gen','Bağlılık '+cfgVal+'. İstersen değiştir veya Görselimi üret’e bas.|Guidance is '+cfgVal+'. Change it if you like, or press Generate my image.',done,'@[data-diff="generate"]',{hint1:'Şekil ve palet hazır (Denge puanı %'+score+'). İstersen bağlılığı değiştir veya “Görselimi üret”e bas.|Shape and palette are ready (Balance score '+score+'%). Adjust guidance if you like, or press “Generate my image”.'});
      steps=[
        mk('shape','Önce bir şekil seç.|First pick a shape.',hasShape,'@[data-diff="shape"]'),
        mk('palette','Şimdi renk paletini seç.|Choose a color palette.',hasShape&&hasPalette,'@[data-diff="palette"]',{hint1:'Üretimi açmak için önce bir renk paleti seç.|Choose a color palette first to enable generation.'}),
        readyStep
      ];
    }else if(n===5){
      steps=[
        mk('compare','“4 ve 20 adımı karşılaştır” düğmesine bas.|Press “Compare 4 and 20 steps”.',L?.ran,'@[data-diff="duel"]'),
        mk('quiz','İşlemleri say. Roketlerin ayrıntılarını karşılaştır ve soruyu yanıtla.|Count the operations. Compare the rocket details and answer the question.',done,'@[data-k9-group="diff-duel-quiz"]')
      ];
    }
  }else if(slug==='detective'){
    if(n===0){
      const scan=L?L.scan:false, curOk=L?L.curOk:false, cnt=L?L.okCount:0, nextL=L?.nextLabel||'Vaka B|Case B';
      steps=[
        mk('scan','İstersen önce tahminini seç, sonra “Işık Tarayıcısını Aç”a basıp ışık ve gölge çizgilerini incele.|Pick a prediction if you like, then press “Enable Light Scanner” to inspect the light and shadow lines.',scan||curOk,'Işık Tarayıcısını Aç|Enable Light Scanner'),
        mk('judge',curOk?'Doğru! Şimdi “'+G(nextL)+'” vakasını aç ('+cnt+'/2).|Correct! Now open “'+G(nextL)+'” ('+cnt+'/2).':'Işık yönü ve gölge kanıtına göre bu vaka için kararını seç ('+cnt+'/2).|Choose your verdict for this case from the light and shadow evidence ('+cnt+'/2).',done,curOk?nextL:'@[data-k9-group="det-shadow-opts"]')
      ];
      progress=cnt+'/2 '+G('vaka|cases');
    }else if(n===1){
      const scan=L?L.scan:false, curOk=L?L.curOk:false, cnt=L?L.okCount:0, nextL=L?.nextLabel||'Vaka B|Case B';
      steps=[
        mk('scan','“Eşleştirme Kılavuzunu Aç”a basıp görünen nesneleri yansımalarıyla karşılaştır.|Press “Show Matching Guide” to compare visible objects with their reflections.',scan||curOk,'Eşleştirme Kılavuzunu|Matching Guide'),
        mk('judge',curOk?'Doğru! Şimdi “'+G(nextL)+'” vakasını aç ('+cnt+'/2).|Correct! Now open “'+G(nextL)+'” ('+cnt+'/2).':'Yalnızca görünen ayrıntılara göre kararını seç ('+cnt+'/2).|Choose your verdict from visible details only ('+cnt+'/2).',done,curOk?nextL:'@[data-k9-group="det-mirror-opts"]')
      ];
      progress=cnt+'/2 '+G('vaka|cases');
    }else if(n===2){
      const sc=L?L.scanned:false, curOk=L?L.curOk:false, cnt=L?L.okCount:0, nextL=L?.nextLabel||'Kart 2|Card 2';
      steps=[
        mk('scan','“Kaydı incele”ye basıp C2PA geçmiş kaydı ile dijital filigranı ayrı oku.|Press “Inspect record” to read the C2PA record and digital watermark separately.',sc||curOk,'Kaydı incele|Inspect record'),
        mk('judge',curOk?'Doğru! Sıradaki karta geç ('+cnt+'/3): “'+G(nextL)+'”.|Correct! Switch to “'+G(nextL)+'” ('+cnt+'/3).':'İncelediğin kayda göre bu kartı sınıflandır ('+cnt+'/3).|Classify this card based on the inspected record ('+cnt+'/3).',done,curOk?nextL:'@[data-k9-group="det-wm-opts"]')
      ];
      progress=cnt+'/3 '+G('kart|cards');
    }else if(n===3){
      const curOk=!!L?.curOk, cnt=L?.okCount||0, nextL=L?.nextLabel||'deniz_bil';
      const hasTiming=!!L?.hasTiming, hasRepeat=!!L?.hasRepeat, accTag=L?.accountId?'-'+L.accountId:'';
      let stepId='bot-timing'+accTag, stepText, stepQuery;
      if(curOk){
        stepId='bot-next'+accTag;
        stepText='Doğru! Sıradaki hesaba geç ('+cnt+'/3): “'+nextL+'”.|Correct! Inspect the next account ('+cnt+'/3): “'+nextL+'”.';
        stepQuery=nextL.replace(/^@/,'');
      }else if(!hasTiming){
        stepId='bot-timing'+accTag;
        stepText='Saatlere bak. Hesap hiç ara vermiş mi?|Look at the hours. Does the account ever take a break?';
        stepQuery='@[data-k9-group="det-bot-timing"]';
      }else if(!hasRepeat){
        stepId='bot-repeat'+accTag;
        stepText='Mesajlara bak. Aynı cümle sık sık yazılmış mı?|Look at the posts. Is the same sentence repeated often?';
        stepQuery='@[data-k9-group="det-bot-repeat"]';
      }else{
        stepId='bot-verdict'+accTag;
        stepText='İki gözlemi birleştir. Hangi karar daha iyi destekleniyor?|Combine both observations. Which verdict is better supported?';
        stepQuery='@[data-k9-group="det-bot-opts"]';
      }
      steps=[mk(stepId,stepText,done,stepQuery)];
      progress=cnt+'/3 '+G('hesap|accounts');
    }else if(n===4){
      const curOk=L?L.curOk:false, cnt=L?L.okCount:0, nextL=L?.nextLabel||'Vaka 2|Case 2';
      steps=[
        mk('exam',curOk?'Doğru! Sıradaki vakaya geç ('+cnt+'/4): “'+G(nextL)+'”.|Correct! Open “'+G(nextL)+'” ('+cnt+'/4).':'Sahneyi ve bağlam notunu inceleyip önce cevabını seç ('+cnt+'/4).|Inspect the scene and context note, then answer first ('+cnt+'/4).',done,curOk?nextL:'@[data-k9-group="det-exam-opts"]')
      ];
      progress=cnt+'/4 '+G('vaka|cases');
    }else if(n===5){
      const ran=L?L.ran:false;
      steps=[
        mk('scan','“İki sahneyi eş ölçekte tara”ya bas.|Press “Scan both at equal scale”.',ran,'İki sahneyi|Scan both'),
        mk('quiz','Gördüğün kanıta ve başka açıklamalara göre alttaki soruyu yanıtla.|Answer the detective question below based on the evidence and alternative explanations.',done,'@[data-k9-group="det-duel-quiz"]')
      ];
    }
  }else if(slug==='fair'){
    if(n===0||n===1){
      const gap=L?.gap;
      steps=[mk(n===0?'bias':'light',n===0
        ? 'Grup B’nin eğitimdeki payını artır. B’nin kabul oranını A’nınkinden çıkar.|Raise B’s training share. Subtract B’s acceptance rate from A’s.'
        : 'Loş eğitim örneği sayısını artır. Önceki ve şimdiki farkı karşılaştır.|Add dim training examples. Compare the initial and current gaps.',
        done,'@.fairLab .slider input[type=range]')];
      if(gap!=null)progress=G('Fark '+gap+' yüzde puan|Gap '+gap+' percentage points');
    }else if(n===2){
      const key=L?.grade===false?'grade':L?.project===false?'project':L?.neighbourhood===false?'busMinutes':'neighbourhood';
      steps=[mk('proxy',L?.hasMerit===false
        ? 'Ders ve proje başarısını tekrar aç. Fark tek başına yetmez.|Turn both scores back on. A small gap alone is not enough.'
        : key==='neighbourhood'?'Önce mahalleyi kapat. Fark ne kadar kaldı?|Turn off neighbourhood first. What gap remains?'
        : 'Şimdi servis süresini kapat. İki başarı ölçütü açık kalsın.|Now turn off bus time. Keep both scores on.',done,'@[data-fair="'+key+'"]')];
      if(L?.gap!=null)progress=G('Fark '+L.gap+' yüzde puan|Gap '+L.gap+' percentage points');
    }else if(n===3){
      const cnt=L?.okCount||0;
      steps=[mk('priv','Sıradaki kartın amacını oku. Bilgi gerekli mi?|Read the purpose on the next card. Is the data needed?',done,'@[data-k9-group="fair-privacy-pending"]')];
      progress=cnt+'/6 '+G('doğru|correct');
    }else if(n===4){
      steps=[mk('human',L?.band>35
        ? 'İş yükü %49’u geçti. Daha az karar incelet.|Workload exceeds 49%. Have fewer decisions checked.'
        : 'İncelemeyi artır. Hata ile iş yükünü birlikte izle.|Increase review. Watch both errors and workload.',done,'@.fairLab .slider input[type=range]')];
      if(L?.autoError!=null)progress=G('Hata %'+L.autoError+' · Yük %'+L.humanLoad+'|Error '+L.autoError+'% · Load '+L.humanLoad+'%');
    }else if(n===5){
      steps=[
        mk('cmp','“İki sistemi karşılaştır”a bas.|Press “Compare both systems”.',!!L?.ran,'@[data-fair="compare"]'),
        mk('quiz','Farklara bak. Tek bir yanlış ret gizli kalabilir mi?|Compare gaps. Could one wrongful rejection go unnoticed?',done,'@[data-k9-group="fair-duel-quiz"]')
      ];
    }
  }else if(slug==='swarm'){
    if(n===0){
      const sepOk=L?L.sepSafe:false, aliOk=L?L.aliOk:false, cohOk=L?L.cohOk:false, har=L?L.harmony:0;
      steps=[
        mk('sep','Çarpışma uyarısı kalkana dek “1. Mesafeni koru”yu artır.|Increase “1. Keep your distance” until collisions clear.',sepOk,'1. Mesafeni koru|1. Keep your distance'),
        mk('ali','Dronlar aynı yöne dönene dek “2. Aynı yöne uç”u ayarla.|Adjust “2. Fly the same way” until drones match heading.',sepOk&&aliOk,'2. Aynı yöne uç|2. Fly the same way'),
        mk('coh','Sürü uyumu %85+ olana dek “3. Takıma yakın kal”ı dengele (Uyum %'+har+').|Tune “3. Stay close to the team” to reach 85%+ harmony ('+har+'%).',done,'3. Takıma yakın kal|3. Stay close to the team')
      ];
      if(L)progress=G('Uyum |Harmony ')+'%'+har;
    }else if(n===1){
      const sen=L?L.sensorOn:false, ran=L?L.ran:false, cols=L?L.collisions:null;
      steps=[
        mk('sen','Fırtına engel sensörünü aç ve kaçınma halkasını gör.|Enable the storm avoidance sensor and view the avoidance ring.',sen,'@input[type=checkbox]'),
        mk('rad',ran&&cols>0?cols+' fırtına çarpışması oldu (hedef 0). Tehlikeden kaçınma mesafesini artır.|'+cols+' storm hit(s) (goal 0). Widen the turning distance.':'“Tehlikeden ne kadar uzakta dönsün?” mesafesini ayarla.|Set “How far from danger should it turn?”.',ran&&cols===0,'@input[type=range]'),
        mk('fly','Sonucu görmek için “Uçuşu dene”ye bas.|Press “Test flight” to test your settings.',done,'Uçuşu dene|Test flight')
      ];
      if(ran&&cols!=null)progress=cols+' '+G('çarpışma|hits');
    }else if(n===2){
      const sen=L?L.sensorOn:false, ran=L?L.ran:false, launch=L?L.launching:false, cols=L?L.collisions:0, res=L?L.rescuedCount:0;
      const simMsg=launch
        ?'Kurtarma uçuşu simüle ediliyor. 4 hedefin her birini izle.|Simulating rescue flight. Watch all 4 targets.'
        :ran&&cols>0&&res===4
          ?'4/4 hedefe ulaşıldı ama '+cols+' çarpışma oldu! Kaçınma mesafesini artırıp tekrar simüle et.|4/4 reached, but '+cols+' collision(s) occurred! Widen the distance and retry.'
          :ran&&cols>0
            ?cols+' çarpışma oldu ve '+(4-res)+' hedef ziyaret edilmedi. Sensör ve mesafeyi düzeltip tekrar simüle et.|'+cols+' collision(s) and '+(4-res)+' unvisited target(s). Adjust sensor/distance and retry.'
            :ran&&res<4
              ?'0 çarpışma ama '+(4-res)+' hedef ziyaret edilmedi ('+res+'/4). Görev paylaşımını değiştirip tekrar simüle et.|0 collisions, but '+(4-res)+' target(s) not visited ('+res+'/4). Switch task sharing and retry.'
              :'1) Sensör, 2) Mesafe, 3) Görev paylaşımı sırasını ayarlayıp “Kurtarma Uçuşunu Simüle Et”e bas.|Set 1) Sensor, 2) Distance, 3) Task sharing in order, then press “Simulate Rescue Flight”.';
      steps=[
        mk('sen','1. adımda fırtına sensörünü aç.|Enable the storm sensor in step 1.',sen,'@input[type=checkbox]'),
        mk('sim',simMsg,done,launch?'':ran&&cols>0?'@input[type=range]':ran&&res<4?'@[data-k9-group="swarm-rescue-strategy"]':'Kurtarma Uçuşunu Simüle Et|Simulate Rescue Flight',{running:launch})
      ];
      if(ran)progress=res+'/4 · '+cols+' '+G('çarpışma|hits');
    }else if(n===3){
      const book=s?.final13||{}, t=typeof k13Topics!=='undefined'?k13Topics.find(v=>v.id===book.active):null;
      const d=typeof k13Draft==='function'?k13Draft(book.drafts?.[t?.id]):{step:0};
      const chk=t&&typeof k13Checks==='function'?k13Checks(t,d):[];
      const inc=chk.findIndex(ok=>!ok);
      const st=t?Math.min(d.step,inc<0?6:inc):0;
      const a=t&&typeof k13Trial==='function'?k13Trial(t,d.first):null;
      const b=t&&typeof k13Trial==='function'?k13Trial(t,d.second):null;
      const sameAB=a&&typeof k13Same==='function'&&k13Same(d.first,{mask:d.mask,limit:d.limit});
      let txt='Beş konudan birini seç.|Pick one of the five project topics.', qSel='@.k13topics button';
      if(st===0&&t){
        if(!chk[0]){txt='Kimin hangi sorununu çözeceğini en az 3 sözcükle yaz.|Describe whose problem you will solve (at least 3 words).';qSel='@.k13field textarea'}
        else{txt='“Devam et”e bas.|Press “Continue”.';qSel='@.k13next'}
      }else if(st===1){
        if(!chk[1]){txt='En az iki veri işareti seç.|Select at least two input signals.';qSel='@.k13model input'}
        else{txt='“Devam et”e bas.|Press “Continue”.';qSel='@.k13next'}
      }else if(st===2){
        if(!chk[2]){txt='Karar eşiğini seç.|Choose the decision threshold.';qSel='@.k13model button'}
        else{txt='“Devam et”e bas.|Press “Continue”.';qSel='@.k13next'}
      }else if(st===3){
        if(!a){txt='“A modelini sına”ya bas.|Press “Test model A”.';qSel='@.k13test'}
        else{txt='“Devam et”e bas.|Press “Continue”.';qSel='@.k13next'}
      }else if(st===4){
        if(!b&&sameAB){txt='B için en az bir veriyi veya eşiği değiştir.|Change at least one signal or threshold for B.';qSel='@.k13model button,@.k13model input'}
        else if(!b){txt='“B modelini sına”ya bas.|Press “Test model B”.';qSel='@.k13test'}
        else if(d.choice<0){txt='En az 6/8 doğru veren sürümü seç.|Choose a version with at least 6/8 correct.';qSel='@.k13body > .k13options'}
        else if(!chk[4]){txt='A ile B arasındaki farkı ve seçimini açıkla.|Explain what changed between A and B.';qSel='@.k13field textarea'}
        else{txt='“Devam et”e bas.|Press “Continue”.';qSel='@.k13next'}
      }else if(st===5){
        if(d.guard!==t?.safe){txt='Uygun etik önlemi seç.|Select a suitable ethical safeguard.';qSel='@.k13guards'}
        else if(!chk[5]){txt='Bu önlemin kimi nasıl koruduğunu yaz.|Explain who this safeguard protects.';qSel='@.k13field textarea'}
        else{txt='“Devam et”e bas.|Press “Continue”.';qSel='@.k13next'}
      }else if(st===6){
        if(!chk[6]){txt='Bir sonraki denemede neyi değiştireceğini yaz.|Write what you would change next.';qSel='@.k13field textarea'}
        else{txt='“Raporu oluştur”a bas.|Press “Create report”.';qSel='@.k13create'}
      }
      steps=[mk('p13-'+st,txt,done,qSel)];
      progress=G('Bölüm |Part ')+(st+1)+'/7';
    }else if(n===4){
      const tried=L?L.triedCount:1, nextL=L?.nextLabel||'8 Drone', rem=Math.max(1,3-tried);
      steps=[
        mk('sizes',tried>=3?tried+' filo boyutu denedin.|You tried '+tried+' fleet sizes.':rem+' filo boyutu daha dene ('+tried+'/3): “'+nextL+'”.|Try '+rem+' more fleet size(s) ('+tried+'/3): “'+nextL+'”.',tried>=3,nextL),
        mk('obs','Ölçtüğün süreleri karşılaştırıp gözlem kontrolünü yanıtla.|Compare measured times and answer the observation check.',done,'@[data-k9-group="swarm-scale-obs"]')
      ];
      progress=Math.min(3,tried)+'/3 '+G('filo|sizes');
    }else if(n===5){
      const ran=L?L.ran:false;
      steps=[
        mk('race','“Final Yarışını Başlat”a bas.|Press “Start Finale Race”.',ran,'Final Yarışını|Start Finale'),
        mk('quiz','Yarış sonucuna göre mezuniyet sorusunu yanıtla.|Answer the graduation question based on the race.',done,'@[data-k9-group="swarm-duel-quiz"]')
      ];
    }
  }

  if(!steps){
    steps=[
      mk('s0',baseSteps[0],false,first),
      mk('s1',baseSteps[1],false,first)
    ];
  }
  const activeIndex=done?steps.length:Math.max(0,steps.findIndex(st=>!st.done));
  const resolvedIndex=activeIndex<0?steps.length-1:activeIndex;
  const current=done?null:(steps[resolvedIndex]||steps[steps.length-1]);
  if(!progress&&!done){
    progress=G('Adım |Step ')+(resolvedIndex+1)+'/'+steps.length;
  }
  const stepKey=done?'done':resolvedIndex+':'+(current?.id||'')+':'+(current?.query||'')+':'+(current?.running?'run':'');
  return {steps,activeIndex:done?steps.length:resolvedIndex,current,goal,progress,stepKey};
}

// Legacy wrappers delegating to the shared resolver so existing callers & tests remain consistent.
function k9ActiveStep(slug,n,s,done,live){
  const r=k9ResolveGuide(slug,n,s,done,live);
  if(done)return r.steps.length;
  return r.activeIndex;
}
function k9StepSpec(slug,n,step,first,s,live){
  const r=k9ResolveGuide(slug,n,s,false,live);
  const st=r.steps[step]||r.current;
  if(!st)return {query:first};
  return {tab:st.tab,subtab:st.subtab,query:st.query||first,altQuery:st.altQuery,running:st.running};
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
    if(!includeHidden&&(!el.getClientRects?.().length||el.closest?.('.rlKeys:not([open])')))continue;
    if(css){
      // If a container/group is matched, ensure at least one enabled focusable control exists inside (or it is itself interactive)
      if(!el.matches?.('button,input,textarea,select,canvas')&&el.querySelectorAll){
        const inner=el.querySelectorAll('button:not(:disabled),input:not(:disabled),textarea:not(:disabled),select:not(:disabled)');
        if(inner.length===0)continue;
      }
      return el;
    }
    if(k9MatchNode(el,query))return el;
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
    const row=last.closest('.nnDeltaRow,[data-k9-group]')||last.parentElement;
    if(row&&(row.hasAttribute?.('data-k9-group')||row.querySelectorAll(':scope > button').length>1))return row;
    if(!last.disabled)return last;
  }
  if(!spec?.query&&!spec?.altQuery)return null;
  return k9Find(stage,spec.query)||(spec.altQuery?k9Find(stage,spec.altQuery):null);
}
function k9Highlight(node,jump){
  if(!node)return;
  const ring=node.closest?.('label')||node;
  ring.setAttribute('data-k9-focus','true');
  if(jump){
    const isGroupTarget=node.hasAttribute?.('data-k9-group')&&node.hasAttribute?.('tabindex');
    const focusable=isGroupTarget||node.matches?.('button,input,textarea,select')?node:node.querySelector?.('button:not(:disabled),input:not(:disabled),textarea:not(:disabled),select:not(:disabled)');
    focusable?.focus({preventScroll:true});
    ring.scrollIntoView?.({block:'center',inline:'nearest',behavior:k9Reduced()?'instant':'smooth'});
  }
  const clear=()=>ring.removeAttribute('data-k9-focus');
  const timer=setTimeout(clear,9000);
  return ()=>{clearTimeout(timer);clear()};
}
function k9ControlLabel(node,spec){
  if(node){
    const isGroup=node.hasAttribute?.('data-k9-group')||(!node.matches?.('button,input,textarea,select')&&node.querySelectorAll?.('button').length>1);
    if(isGroup)return '';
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
  if(spec?.loading){
    return G('Örnek kartlar hazırlanıyor. Açıldığında ilgili alan vurgulanacak.|Sample cards are loading. The area will be highlighted once ready.');
  }
  if(spec?.running){
    return G('Simülasyon şu an çalışıyor; tamamlandığında sıradaki araç etkinleşecek.|The simulation is currently running; the next control will unlock once it finishes.');
  }
  const tab=spec?.tab?G(spec.tab):'', sub=spec?.subtab?G(spec.subtab):'', ctrl=k9ControlLabel(node,spec);
  if(tab&&!node){
    const path=sub?tab+' → '+sub:tab;
    return G('“'+path+'” sekmesini aç'+(ctrl?' ve “'+ctrl+'” aracını bul.':' ve ilgili aracı bul.')+' İstersen “Yerini göster”e bas.|Open the “'+path+'” tab'+(ctrl?' and find “'+ctrl+'”.':' and find the control.')+' Press “Show me” to jump straight there.');
  }
  if(ctrl){
    return G('Ekranda işaretlenen “'+ctrl+'” kontrolüne bak.'+(tab?' ('+tab+' sekmesinde)':'')+'|Look at the highlighted “'+ctrl+'” control on screen.'+(tab?' (In '+tab+')':''));
  }
  return G('Ekranda işaretlenen alana bak ve yalnızca ilgili ayarı ya da seçeneği dene.|Look at the highlighted area on screen and try that control or choice.');
}

// Compact successful-result snapshot extraction & rendering shared across all 12 labs.
// Snapshots store only actual numeric/canonical metrics per student & mission so summaries
// survive reload/navigation in TR & EN without ever overwriting with initial state.
function k9Num(v){return typeof v==='number'&&Number.isFinite(v)?v:null}
function k9LivePasses(slug,n,L){
  if(!L)return false;
  if(slug==='brain'){
    if(n===0)return L.acc>=90&&(L.touched||L.sessionSteps>0);
    if(n===1)return L.archIdx>0&&L.trained&&L.acc>=90;
    if(n===2)return L.bpCount>=2;
    if(n===3)return !L.pending&&L.lastTestAcc>=90&&(L.seenCount>=2||L.sawGap);
    if(n===4)return L.trained&&L.addedCount>=4&&L.hasCyan&&L.hasCoral&&L.acc>=85;
    if(n===5)return !!L.ran&&L.answered;
  }
  if(slug==='rl'){
    if(n===0)return L.episodes>=40&&L.greedyStatus==='goal';
    if(n===1)return !!L.ran&&L.rateA!=null&&L.rateB!=null;
    if(n===2)return !!L.fixed;
    if(n===3)return !!L.ran&&!!L.goal;
    if(n===4)return !!L.ran&&L.hazC!=null;
    if(n===5)return !!L.tileTouched&&!!L.gammaTouched;
  }
  if(slug==='galaxy'){
    if(n===0)return L.phase==='done';
    if(n===1)return L.triedCount>=3;
    if(n===2)return !!L.exploredWord&&!!L.ranAnalogy;
    if(n===3)return !!L.perfect;
    if(n===4)return L.added>=6&&!!L.clustered;
    if(n===5)return !!L.ran;
  }
  if(slug==='sound'){
    if(n===0)return L.playedCount>=3;
    if(n===1)return !!L.tested&&L.testAcc!=null&&L.testAcc>=80;
    if(n===2)return !!L.solved;
    if(n===3)return !!L.composed;
    if(n===4)return L.solvedCount>=3;
    if(n===5)return !!L.ran;
  }
  if(slug==='diff'){
    if(n===0)return !!L.reachedClean;
    if(n===1)return !!L.hasLeft&&!!L.hasMid&&!!L.hasRight;
    if(n===2)return !!L.testedBad&&!!L.solved;
    if(n===3)return L.triedCount>=3&&!!L.reverified;
    if(n===4)return L.lastScore!=null&&!!L.solved;
    if(n===5)return !!L.ran;
  }
  if(slug==='detective'){
    if(n===0||n===1)return L.okCount>=2;
    if(n===2||n===3)return L.okCount>=3;
    if(n===4)return L.okCount>=4;
    if(n===5)return !!L.ran;
  }
  if(slug==='fair'){
    if(n===0||n===1||n===2)return !!L.fair;
    if(n===3)return L.okCount>=6;
    if(n===4)return !!L.solved;
    if(n===5)return !!L.answered;
  }
  if(slug==='swarm'){
    if(n===0||n===1||n===2)return !!L.solved;
    if(n===4)return L.triedCount>=3&&L.t2!=null;
    if(n===5)return !!L.ran;
  }
  return false;
}

function k9Swarm3Snapshot(s,patch){
  if(typeof k13Outcome!=='function'||typeof k13Topics==='undefined')return null;
  if(patch?.final13){
    const tid=patch.final13.active;
    const t=tid?k13Topics.find(v=>v.id===tid):null;
    return t?k13Outcome(t,patch.final13.reports?.[t.id]):null;
  }
  const activeId=s?.final13?.active;
  const activeTopic=activeId?k13Topics.find(v=>v.id===activeId):null;
  if(activeTopic){
    const activeOut=k13Outcome(activeTopic,s?.final13?.reports?.[activeTopic.id]);
    if(activeOut)return activeOut;
  }
  const saved=s?.missionResults?.[3];
  if(saved){
    if(saved.topicId){
      const savedTopic=k13Topics.find(v=>v.id===saved.topicId);
      const savedOut=savedTopic?k13Outcome(savedTopic,s?.final13?.reports?.[savedTopic.id]):null;
      if(savedOut&&(!saved.updated||savedOut.updated>=saved.updated))return savedOut;
    }
    if(k9Num(saved.rightA)!=null&&k9Num(saved.rightB)!=null)return saved;
  }
  return null;
}

function k9ExtractSnapshot(slug,n,s,L,patch){
  if(slug==='training'){
    const runs=Array.isArray(s?.runs)?s.runs:[];
    const r0=runs.find(r=>r.id===s?.selected)||runs[0];
    if(n===0&&r0&&r0.pack===0&&ah(r0)){
      const tested=trainingCount(s.tests||[],r0.id);
      return tested>=3?{tested,acc:r0.test.acc}:null;
    }
    if(n===1&&r0){
      const noisy=trainingBaseline({...r0,runs});
      return noisy?{beforeAcc:noisy.test.acc,afterAcc:r0.test.acc}:{afterAcc:r0.test.acc};
    }
    if(n===2||n===4){
      const [a,b]=(s.pair||[]).map(id=>runs.find(r=>r.id===id));
      return a&&b?{acc1:a.test.acc,acc2:b.test.acc}:null;
    }
    if((n===3||n===5)&&r0)return {acc:r0.test.acc};
    return null;
  }
  if(slug==='city'){
    const fit=s?.fits?.find(f=>f.id===s?.mounted)||s?.fits?.[0];
    if(n===0&&fit)return {score:fit.score};
    if(n===1&&fit)return {score:fit.score,fogDiff:s?.proof?.fogDiff||null};
    if(n===2&&s?.logs?.length)return {threshold:s.threshold,logCount:s.logs.length};
    if(n===5&&s?.logs?.length){
      const curRun=s.runId??0;
      const ev=s.logs[s.replay??0];
      const picked=(ev&&(ev.runId??0)===curRun&&ev.threshold===100&&(ev.wrong||ev.unc))
        ?ev
        :s.logs.find(l=>(l.runId??0)===curRun&&l.threshold===100&&(l.wrong||l.unc));
      if(picked){
        return {
          threshold:picked.threshold,
          logCount:s.logs.length,
          y:picked.y,
          b:picked.b,
          confidence:Math.round(Number(picked.confidence)*1000)/10,
          wrong:!!picked.wrong,
          unc:!!picked.unc
        };
      }
      return {threshold:s.threshold,logCount:s.logs.length};
    }
    if(n===3&&s?.logs?.length)return {right:s.logs.filter(l=>!l.wrong).length,total:s.logs.length};
    if(n===4&&(s?.testedWeather||s?.bench))return {testedWeather:true};
    return null;
  }
  if(slug==='llm'){
    if(n===0&&s?.seen?.length)return {seenCount:s.seen.length};
    if(n===1&&s?.repeatTest)return {lo:s.repeatTest.lo,hi:s.repeatTest.hi,changed:s.repeatTest.changed};
    if(n===2&&s?.verified?.length)return {verifiedCount:s.verified.length};
    if(n===3&&s?.evidence?.length)return {evidenceCount:s.evidence.length};
    if(n===4&&s?.windowTest)return {a:s.windowTest.a,b:s.windowTest.b,pa:s.windowTest.pa,pb:s.windowTest.pb,from:String(s.windowTest.from||''),to:String(s.windowTest.to||'')};
    if(n===5&&s?.lastCustom)return {addedCount:s.lastCustom.n};
    return null;
  }
  if(slug==='social'){
    if(n===0){
      const trail=Array.isArray(s?.trail)?s.trail:[];
      const total=Math.max(0,Number(s?.total)||0);
      if(total<=0&&!trail.length)return null;
      const uniq=new Set(trail.map(item=>item?.id).filter(id=>typeof id==='number')).size;
      const policy=Number.isInteger(s?.policy)?s.policy:0;
      const cmp=typeof socFeedComparison==='function'
        ?socFeedComparison(trail,policy,s?.own,3)
        :null;
      if(!cmp||!cmp.valid){
        return {total:total||trail.length,uniq,compared:false,policy};
      }
      return {
        total:total||trail.length,
        uniq,
        compared:true,
        limit:cmp.limit,
        policy,
        usesInterest:cmp.usesInterest,
        orderChanged:cmp.orderChanged,
        movedPositions:cmp.movedPositions,
        topic:cmp.topic,
        clipId:cmp.clipId,
        scoreBefore:cmp.scoreBefore,
        scoreAfter:cmp.scoreAfter,
        scoreDelta:cmp.scoreDelta,
        scoreChanged:cmp.scoreChanged,
        beforeIds:cmp.beforeIds,
        afterIds:cmp.afterIds
      };
    }
    if(n===1&&s?.watchTrial?.results)return {times:s.watchTrial.times.slice(0,2),results:s.watchTrial.results.slice(0,2)};
    if(n===2&&s?.bubbleData)return {step:s.bubbleData.step,n:s.bubbleData.n.slice(0,2)};
    if(n===3&&s?.balance)return {balance:s.balance};
    if(n===4&&s?.pairResult)return {shared:s.pairResult.shared};
    if(n===5)return {trailCount:s?.trail?.length||0};
    return null;
  }
  if(slug==='rl'){
    if(n===0){
      const eps=k9Num(L?.episodes)||k9Num(s?.episodes)||0;
      if(eps<=0)return null;
      const stp=k9Num(L?.lastSteps)||k9Num(s?.bestSteps)||0;
      const gr=k9Num(L?.recentGoalRate)??k9Num(s?.goalRate);
      return {episodes:eps,steps:stp,...(gr!=null?{goalRate:gr}:{})};
    }
    if(n===1&&L?.rateA!=null&&L?.rateB!=null)return {epsA:L.epsA,epsB:L.epsB,rateA:L.rateA,rateB:L.rateB};
    if(n===2&&L)return {...(k9Num(L.recentGoals)!=null?{recentGoals:L.recentGoals}:{}),fixed:true};
    if(n===3&&L?.rate!=null)return {walls:L.walls,hazards:L.hazards,rate:L.rate};
    if(n===4&&L?.hazC!=null)return {hazC:L.hazC,hazB:L.hazB};
    if(n===5)return {duel:true};
    return null;
  }
  if(slug==='brain'){
    if(n===0){
      if(!L||k9Num(L.total)==null||k9Num(L.correct)==null||k9Num(L.acc)==null)return null;
      const stepsCnt=k9Num(L.sessionSteps)||0;
      const initC=k9Num(L.initCorrect);
      return {steps:stepsCnt,manualCorrect:k9Num(L.manualCorrect),trainedCorrect:k9Num(L.trainedCorrect),total:L.total,correct:L.correct,acc:L.acc,...(initC!=null?{initCorrect:initC}:{})};
    }
    if(n===1&&L)return {...(k9Num(L.flatBest)!=null?{flatBest:L.flatBest}:{}),...(k9Num(L.deepBest)!=null?{deepBest:L.deepBest}:{}),done:true};
    if(n===2&&L)return {...(L.lossBefore!=null&&L.lossAfter!=null?{lossBefore:L.lossBefore,lossAfter:L.lossAfter,trueY:L.trueY,probBefore:L.probBefore,probAfter:L.probAfter}:{}),bpCount:k9Num(L.bpCount)||2};
    if(n===3&&(L?.lastTestAcc!=null||s?.testAcc!=null)){
      return {compared:L?.seenCount>=2,...(k9Num(L?.lastTrainAcc)!=null?{trainAcc:L.lastTrainAcc}:{}),testAcc:k9Num(L?.lastTestAcc)??s.testAcc};
    }
    if(n===4&&L?.pointsLen)return {pointsLen:L.pointsLen,addedCount:L.addedCount,conflicts:L.conflicts,acc:L.acc};
    if(n===5)return {duel:true};
    return null;
  }
  if(slug==='galaxy'){
    if(n===0&&L)return {...(L.firstInertia!=null&&L.inertia!=null?{round:L.round,firstInertia:L.firstInertia,inertia:L.inertia}:{}),done:true};
    if(n===1)return {triedCount:k9Num(L?.triedCount)||3,kVal:4};
    if(n===2)return {done:true};
    if(n===3&&L&&k9Num(L.radius)!=null)return {radius:L.radius,tp:L.tp,fp:L.fp};
    if(n===4&&L&&L.pointsLen)return {added:L.added,pointsLen:L.pointsLen,kVal:L.kVal};
    if(n===5)return {duel:true,distA:L?.distA,distB:L?.distB};
    return null;
  }
  if(slug==='sound'){
    if(n===0)return {playedCount:k9Num(L?.playedCount)||3};
    if(n===1&&(L?.correct!=null||(s?.cmdAcc||0)>0)){
      return L?.correct!=null?{correct:L.correct,total:L.total,testAcc:L.testAcc}:{testAcc:s.cmdAcc};
    }
    if(n===2&&(L?.clarity||s?.clarity||0)>0)return {clarity:L?.clarity||s.clarity};
    if(n===3)return {noteCount:k9Num(L?.noteCount)||6};
    if(n===4)return {solvedCount:k9Num(L?.solvedCount)||3};
    if(n===5)return {duel:true};
    return null;
  }
  if(slug==='diff'){
    if(n===0)return {steps:20};
    if(n===1)return {zones:3};
    if(n===2&&L&&k9Num(L.cfg)!=null&&k9Num(L.score)!=null)return {cfg:L.cfg,score:L.score};
    if(n===3)return {triedCount:k9Num(L?.triedCount)||3,firstId:L?.firstId||null};
    if(n===4&&L&&(k9Num(L.lastScore)??k9Num(L.score))!=null){
      const cfgSaved=k9Num(L.lastCfg)??k9Num(L.cfg);
      return {score:k9Num(L.lastScore)??L.score,...(cfgSaved!=null?{cfg:cfgSaved}:{})};
    }
    if(n===5)return {duel:true};
    return null;
  }
  if(slug==='detective'){
    if(n===0||n===1)return {okCount:k9Num(L?.okCount)||2,total:2};
    if(n===2||n===3)return {okCount:k9Num(L?.okCount)||3,total:3};
    if(n===4)return {okCount:k9Num(L?.okCount)||4,total:4};
    if(n===5)return {duel:true};
    return null;
  }
  if(slug==='fair'){
    if(n===0&&L&&k9Num(L.shareB)!=null)return {shareB:L.shareB,rateA:L.rateA,rateB:L.rateB,gap:L.gap};
    if(n===1&&L&&k9Num(L.dimSamples)!=null)return {dimSamples:L.dimSamples,rateA:L.rateA,rateB:L.rateB,gap:L.gap};
    if(n===2&&L&&k9Num(L.gap)!=null)return {gap:L.gap};
    if(n===3)return {okCount:k9Num(L?.okCount)??6,total:6};
    if(n===4&&L&&k9Num(L.band)!=null)return {band:L.band,autoError:L.autoError,humanLoad:L.humanLoad};
    if(n===5)return {duel:true};
    return null;
  }
  if(slug==='swarm'){
    if(n===0&&(L?.harmony||s?.harmony||0)>0)return {harmony:L?.harmony||s.harmony};
    if(n===1)return {collisions:0,safetyPct:L?.safetyPct||98};
    if(n===2&&L?.stepsUsed)return {rescuedCount:L.rescuedCount,stepsUsed:L.stepsUsed};
    if(n===3&&typeof k13Outcome==='function'){
      const book=patch?.final13||s?.final13;
      const tid=book?.active;
      const t=tid&&typeof k13Topics!=='undefined'?k13Topics.find(v=>v.id===tid):null;
      return t?k13Outcome(t,book?.reports?.[t.id]):null;
    }
    if(n===4&&L?.t2!=null)return {t2:L.t2,t8:L.t8,t14:L.t14};
    if(n===5)return {duel:true};
    return null;
  }
  return null;
}

function k9SaveSnapshot(s,slot,n,live,now=Date.now(),fromPending=false,patch=null){
  if(!s||!Academy.isMission(n))return false;
  const slug=ff[slot];
  if(!slug)return false;
  // Never overwrite an already-saved successful snapshot unless finalizing the same pending completion or updating a verified report.
  if(s.missionResults?.[n]&&!fromPending)return false;
  const snap=k9ExtractSnapshot(slug,n,s,live,patch);
  if(!snap)return false;
  s.missionResults??={};
  s.missionResults[n]={...snap,savedAt:now};
  k9MarkCompletedSig(s,slug,n,live);
  if(typeof td==='function')td();
  return true;
}

function k9AfterUpdate(s,slot,patch,event,verdict,earned,projection){
  if(!s||verdict==null||!event)return;
  const lab=Academy.getLab(slot);
  if(!lab)return;
  const slug=lab.slug;
  const stateDriven=['training','city','llm','social'].includes(slug);
  const passed=[];
  for(const m of Array.isArray(verdict)?verdict:[verdict]){
    if(!Academy.isMission(m))continue;
    const rehearsal=projection&&slug==='swarm'&&m===3&&event==='swarmCapstone';
    if(!rehearsal&&!lab.events[m]?.includes(event))continue;
    if(!passed.includes(m))passed.push(m);
  }
  if(!passed.length)return;
  const now=Date.now();
  for(const m of passed){
    const projectUpdate=slug==='swarm'&&m===3&&event==='project13';
    // Only capture on first completion, when upgrading a legacy completion without a snapshot,
    // or when a verified final project report is saved/updated.
    if(!earned.includes(m)&&s.missionResults?.[m]&&!projectUpdate)continue;
    const key=slug+':'+m;
    const isState=stateDriven||(slug==='swarm'&&m===3);
    if(isState){
      k9SaveSnapshot(s,slot,m,k9ReadLive(slug,m),now,projectUpdate,patch);
    }else{
      const curLive=k9ReadLive(slug,m);
      if(curLive&&k9LivePasses(slug,m,curLive)){
        k9SaveSnapshot(s,slot,m,curLive,now,false);
      }
      // Queue for post-commit layoutEffect so freshly updated React state is always persisted.
      k9PendingSave.set(key,{s,slot,n:m,at:now});
    }
  }
}

function k9DescribeNewTrial(slug,n,L){
  if(!L)return '';
  if(slug==='brain'){
    if(n===0&&(L.touched||L.sessionSteps>0)){
      if(L.manualCorrect!=null&&L.total>0)return nnFirstScores(L).join(' · ');
      return L.sessionSteps>0
        ?G(L.sessionSteps+' adım · '+L.correct+'/'+L.total+' (%'+L.acc+')|'+L.sessionSteps+' steps · '+L.correct+'/'+L.total+' ('+L.acc+'%)')
        :G('Elle ayar · '+L.correct+'/'+L.total+' (%'+L.acc+')|Manual tuning · '+L.correct+'/'+L.total+' ('+L.acc+'%)');
    }
    if(n===1&&(L.flatBest!=null||L.deepBest!=null))return G('Doğruluk %'+L.acc+'|Accuracy '+L.acc+'%');
    if(n===2&&L.bpCount>0)return nnProbabilityChange(L)||Math.min(2,L.bpCount)+'/2';
    if(n===3&&L.pending)return G('Yeni ayarı sınamak için tekrar eğit.|Train again to test the new setting.');
    if(n===3&&L.lastTestAcc!=null)return G('Sınav %'+L.lastTestAcc+' (çalışma %'+L.lastTrainAcc+')|Exam '+L.lastTestAcc+'% (study '+L.lastTrainAcc+'%)');
    if(n===4&&L.addedCount>0)return G(L.pointsLen+' top · %'+L.acc+'|'+L.pointsLen+' balls · '+L.acc+'%');
    if(n===5&&L.ran&&L.accA!=null)return G('A %'+L.accA+' · B %'+L.accB+'|A '+L.accA+'% · B '+L.accB+'%');
  }else if(slug==='rl'){
    if(n===0&&L.episodes>0){
      if(L.greedyStatus==='goal'&&L.lastSteps)return G(L.episodes+' tur · bayrağa '+L.lastSteps+' adımda ulaştı|'+L.episodes+' episodes · reached flag in '+L.lastSteps+' steps');
      if(L.greedyStatus==='miss')return G(L.episodes+' tur · henüz bayrağa ulaşmadı|'+L.episodes+' episodes · did not reach flag yet');
      return G(L.episodes+' tur eğitildi|'+L.episodes+' episodes trained');
    }
    if(n===1&&L.ran&&L.rateA!=null)return G('A %'+L.rateA+' · B %'+L.rateB+'|A '+L.rateA+'% · B '+L.rateB+'%');
    if(n===2&&L.ran&&L.recentGoals!=null)return G('Son turlarda %'+L.recentGoals+' bayrak|'+L.recentGoals+'% recent goal rate');
    if(n===3&&L.ran&&L.rate!=null)return G(L.walls+' duvar, '+L.hazards+' tuzak · %'+L.rate+'|'+L.walls+' walls, '+L.hazards+' hazard(s) · '+L.rate+'%');
    if(n===4&&L.ran&&L.hazC!=null)return G('Temkinli '+L.hazC+' · Cesur '+L.hazB+' tuzak|Cautious '+L.hazC+' · Bold '+L.hazB+' hazards');
  }else if(slug==='galaxy'){
    if(n===0&&L.round>0&&L.inertia!=null)return G(L.round+' tur · uzaklık '+L.inertia+'|'+L.round+' rounds · distance '+L.inertia);
    if(n===4&&L.clustered&&L.added>0)return G(L.pointsLen+' yıldız · Grup sayısı (K) '+L.kVal+'|'+L.pointsLen+' stars · Group count (K) '+L.kVal);
  }else if(slug==='sound'){
    if(n===1&&L.tested&&L.correct!=null)return G(L.correct+'/'+L.total+' (%'+L.testAcc+')|'+L.correct+'/'+L.total+' ('+L.testAcc+'%)');
    if(n===3&&L.composed)return G(L.noteCount+' notayla yeni melodi üretildi|New melody composed from '+L.noteCount+' notes');
  }else if(slug==='diff'){
    if(n===4&&L.lastScore!=null)return G((L.lastCfg!=null?'Bağlılık '+L.lastCfg+' · ':'')+'Denge puanı %'+L.lastScore+'|'+(L.lastCfg!=null?'Guidance '+L.lastCfg+' · ':'')+'Balance score '+L.lastScore+'%');
  }else if(slug==='swarm'){
    if(n===2&&L.ran)return G(L.rescuedCount+'/4 hedef · '+L.collisions+' çarpışma|'+L.rescuedCount+'/4 targets · '+L.collisions+' hits');
    if(n===4&&L.t2!=null&&L.t8!=null&&L.t14!=null)return G(L.t2+' sn → '+L.t8+' sn → '+L.t14+' sn|'+L.t2+' s → '+L.t8+' s → '+L.t14+' s');
  }
  return '';
}

function k9RenderSummary(slug,n,snap,card){
  const pct=v=>Math.round(Number(v)*100)+'%';
  const trPct=v=>(U.settings.lang?Math.round(Number(v)*100)+'%':'%'+Math.round(Number(v)*100));
  let did='', changed='', why='';

  if(slug==='training'){
    if(n===0&&snap.acc!=null){
      did=G('Dengeli örneklerle robotu eğittin ve '+snap.tested+' yeni nesneyle sınadın.|You trained the robot on balanced items and tested '+snap.tested+' new objects.');
      changed=G('Model yeni test nesnelerinde '+trPct(snap.acc)+' doğru tahmin yaptı.|The model predicted '+trPct(snap.acc)+' of test objects correctly.');
      why=G('Eğitimde etiketler öğrenmeye yardım eder. Testte yeni nesnelerle tahmini kontrol ederiz.|Labels help the model learn. We check its predictions on new items.');
    }else if(n===1&&snap.afterAcc!=null){
      did=G('Yanlış etiketleri düzeltip aynı ayarlarla robotu yeniden eğittin.|You fixed the wrong labels and retrained with matching settings.');
      changed=snap.beforeAcc!=null
        ?G('Doğru tahmin oranı '+trPct(snap.beforeAcc)+' → '+trPct(snap.afterAcc)+' olarak değişti.|Accuracy changed from '+trPct(snap.beforeAcc)+' to '+trPct(snap.afterAcc)+'.')
        :G('Temiz etiketli sürüm '+trPct(snap.afterAcc)+' doğruluk verdi.|The cleaned model scored '+trPct(snap.afterAcc)+'.');
      why=G('Etiketleri düzeltmenin etkisini aynı test nesneleriyle inceledin.|You tested the effect of fixing labels on the same test items.');
    }else if((n===2||n===4)&&snap.acc1!=null&&snap.acc2!=null){
      did=G(n===2?'Dengesiz ve dengeli veri paketleriyle iki modeli karşılaştırdın.|You compared models trained on imbalanced vs balanced packs.':'Siluet ve sensör bilgileriyle çalışan iki modeli karşılaştırdın.|You compared models using silhouette vs sensor clues.');
      changed=G('İlk sürüm '+trPct(snap.acc1)+', ikinci sürüm '+trPct(snap.acc2)+' doğruluk verdi.|The first version scored '+trPct(snap.acc1)+' and the second scored '+trPct(snap.acc2)+'.');
      why=G(n===2?'Dengeli veri her zaman daha yüksek puan getirmez. Her malzemeyi ayrı kontrol et.|Balance does not guarantee higher scores. Check each material separately.':'Modelin görebildiği ipuçları değişince aynı nesne için verdiği karar da değişebilir.|Changing what clues a model receives can change its decision on the same object.');
    }else if(n===3&&snap.acc!=null){
      did=G('Dört malzemeden kendi örneklerini etiketleyip hata tablosunu inceledin.|You labelled your own examples of all four materials and checked the result table.');
      changed=G('Model '+trPct(snap.acc)+' doğruluk verdi. Hücrede tahmin ile gerçek malzemeyi karşılaştırdın.|The model reached '+trPct(snap.acc)+'. You compared the prediction with the actual material.');
      why=G('Hata tablosu sadece toplam puana değil, hangi sınıfın hangisiyle karıştığına bakmamızı sağlar.|The table shows not just total accuracy, but which exact materials were confused.');
    }else if(n===5&&snap.acc!=null){
      did=G('Eğitimi ortada duraklatıp içerideki bir bağlantıyı inceledin ve devam ettin.|You paused training mid-way, inspected a connection, and resumed.');
      changed=G('Eğitim tamamlandı ve model '+trPct(snap.acc)+' test doğruluğuna ulaştı.|Training finished at '+trPct(snap.acc)+' test accuracy.');
      why=G('Her bağlantı, bir ipucunun son kararda ne kadar söz hakkı olacağını belirler.|Each connection controls how strongly a clue influences the final choice.');
    }
  }else if(slug==='city'){
    if(n===0&&snap.score!=null){
      did=G('Modeli araca yükleyip ilk kontrol noktasına kadar sürdün.|You loaded the model into the car and drove to the first checkpoint.');
      changed=G('İlk duruşta kamera karesi → tahmin → güven → karar akışı açıldı (test skoru '+pct(snap.score)+').|The first stop opened the camera → prediction → confidence → decision flow (test score '+pct(snap.score)+').');
      why=G('Model yalnızca tabelayı tahmin eder; durma veya devam etme kararını ayrı sürüş kuralları verir.|The model only predicts the sign; separate driving rules decide whether to stop or proceed.');
    }else if(n===1&&snap.score!=null){
      const fd=snap.fogDiff;
      did=G('Sisli havada modeli sınadın, sis örnekleri ekleyip yeniden eğittin.|You tested in fog, added fog examples, and retrained.');
      changed=fd
        ?(fd.afterCorrect>fd.beforeCorrect
          ?G('Sis testinde gerçek fark: '+fd.beforeCorrect+'/'+fd.total+' → '+fd.afterCorrect+'/'+fd.total+' (+'+(fd.afterCorrect-fd.beforeCorrect)+' doğru).|Real fog test difference: '+fd.beforeCorrect+'/'+fd.total+' → '+fd.afterCorrect+'/'+fd.total+' (+'+(fd.afterCorrect-fd.beforeCorrect)+' correct).')
          :fd.afterCorrect===fd.beforeCorrect
            ?G('Sis testinde toplam doğru sayısı değişmedi ('+fd.beforeCorrect+'/'+fd.total+' → '+fd.afterCorrect+'/'+fd.total+'); tek tek tahmin güvenleri değişebilir.|Total fog accuracy stayed '+fd.beforeCorrect+'/'+fd.total+' → '+fd.afterCorrect+'/'+fd.total+'; individual confidence scores can still shift.')
            :G('Sis testinde gerçek fark: '+fd.beforeCorrect+'/'+fd.total+' → '+fd.afterCorrect+'/'+fd.total+' ('+(fd.afterCorrect-fd.beforeCorrect)+' doğru).|Real fog test difference: '+fd.beforeCorrect+'/'+fd.total+' → '+fd.afterCorrect+'/'+fd.total+' ('+(fd.afterCorrect-fd.beforeCorrect)+' correct).'))
        :G('Sis verisi eklendikten sonra güncellenen model '+pct(snap.score)+' test doğruluğu ölçtü.|After adding fog examples and retraining, the updated model measured '+pct(snap.score)+'.');
      why=G('Eğitim setine yeni hava eklemek tek başına yetmez; yeniden eğitim sonrası oluşan gerçek farkı verilerle ölçmek gerekir.|Adding weather examples alone is not enough; you must retrain and measure the real difference.');
    }else if(n===5&&snap.logCount){
      const hasEv=snap.y!=null&&snap.b!=null&&typeof hT!=='undefined';
      did=G('“Karar için gereken en düşük güven”i %'+snap.threshold+' yapıp Karar kaydındaki olayı “Araç neden böyle davrandı?” kartında inceledin.|You set “Minimum confidence to act” to '+snap.threshold+'% and inspected the event in “Why did the car act this way?”.');
      if(hasEv){
        const tSign=G(hT[snap.y]),pSign=G(hT[snap.b]);
        changed=!snap.wrong&&snap.unc
          ?G('Gerçek tabela ('+tSign+') doğru tahmin edildi, ancak güven (%'+snap.confidence+') %'+snap.threshold+' eşiğinin altında kaldığı için araç düşük güven kuralıyla durdu.|The true sign ('+tSign+') was predicted correctly, yet confidence ('+snap.confidence+'%) fell below the '+snap.threshold+'% threshold, so the low-confidence rule stopped the car.')
          :snap.wrong&&snap.unc
            ?G('Gerçek tabela '+tSign+' iken model '+pSign+' tahmin etti ve güven (%'+snap.confidence+') %'+snap.threshold+' eşiğinin altında kaldı; hem yanlış sınıflandırma hem düşük güven freni uygulandı.|The true sign was '+tSign+', the model predicted '+pSign+', and confidence ('+snap.confidence+'%) fell below '+snap.threshold+'%; both misclassification and low-confidence braking applied.')
            :G('Gerçek tabela '+tSign+' iken model '+pSign+' tahmin etti (%'+snap.confidence+' güven, %'+snap.threshold+' eşik); yanlış sınıflandırma nedeniyle güvenlik freni uygulandı.|The true sign was '+tSign+' while the model predicted '+pSign+' ('+snap.confidence+'% confidence, '+snap.threshold+'% threshold); the safety brake stopped the car for misclassification.');
        why=G('Doğru tahmin ile yeterli güven ayrıdır: düşük güven doğru tahminde bile aracı durdurabilir, yanlış sınıflandırma ise hatalı tabela tahmininden kaynaklanır.|Correct recognition and enough confidence are separate: low confidence can stop even a right prediction, whereas misclassification comes from predicting the wrong sign.');
      }else{
        changed=G('Kayıtta '+snap.logCount+' olayın model tahmini, eşik çizgisi ve uygulanan fren kuralı ayrı ayrı görüldü.|Reviewed '+snap.logCount+' events separating model prediction, threshold line, and applied brake rule.');
        why=G('Tabelayı doğru tanımak ile yüksek güvenle geçmek ayrı şeylerdir; eşik yalnızca sürüş kuralını değiştirir.|Recognising a sign correctly and meeting the confidence threshold are separate; the threshold only changes the driving rule.');
      }
    }else if(n===2&&snap.logCount){
      did=G('“Karar için gereken en düşük güven”i %'+snap.threshold+' yapıp karar kaydındaki olayı inceledin.|You set “Minimum confidence to act” to '+snap.threshold+'% and inspected the log.');
      changed=G('Kayıtta '+snap.logCount+' olayın model tahmini, eşik çizgisi ve uygulanan fren kuralı ayrı ayrı görüldü.|Reviewed '+snap.logCount+' events separating model prediction, threshold line, and applied brake rule.');
      why=G('Tabelayı doğru tanımak ile yüksek güvenle geçmek ayrı şeylerdir; eşik yalnızca sürüş kuralını değiştirir.|Recognising a sign correctly and meeting the confidence threshold are separate; the threshold only changes the driving rule.');
    }else if(n===3&&snap.total){
      did=G('198 metrelik rotayı tamamlayıp yolculuk raporunda seçili olayın kamera karesini ve kuralını inceledin.|You finished the 198 m route and inspected a selected event’s camera frame and rule in the report.');
      changed=G('Rota boyunca '+snap.total+' tabelanın '+snap.right+' tanesi doğru sınıflandırıldı.|Across the route, '+snap.right+' out of '+snap.total+' signs were classified correctly.');
      why=G('Tüm yolculuğu incelemek, tek bir tabelada görünmeyen tanıma ve karar örüntülerini ortaya çıkarır.|Reviewing the full trip reveals recognition and decision patterns a single sign cannot show.');
    }else if(n===4&&snap.testedWeather){
      did=G('Aynı model sürümünü dört farklı hava koşulunda sınayıp en düşük doğru/toplam sonucunu buldun.|You tested the same model version in four weather conditions and identified the lowest correct/total result.');
      changed=G('Aynı model sürümünün dört hava koşulundaki doğru/toplam sonuçları yan yana karşılaştırıldı.|Compared the same model version’s four correct/total scores side by side.');
      why=G('Görüntü koşulları değiştikçe aynı modelin sınıflandırma başarısı değişebilir.|Changing visual conditions can change the same model’s classification accuracy.');
    }
  }else if(slug==='llm'){
    if(n===0&&snap.seenCount){
      did=G(snap.seenCount+' farklı metnin parçalarını inceledin.|You inspected the pieces of '+snap.seenCount+' different texts.');
      changed=G('Bu model rakamları ve noktalama işaretlerini ayrı birer parça sayar.|This model treats each digit and punctuation mark as a separate piece.');
      why=G('Dil modelleri metni doğrudan cümle olarak değil, önce küçük parçalara ayırarak okur.|Language models read text by breaking it into small pieces first.');
    }else if(n===1&&snap.lo!=null){
      did=G('Aynı başlangıcı iki farklı sıcaklıkta ('+snap.lo+' ve '+snap.hi+') denedin.|You tested the same prompt at two temperatures ('+snap.lo+' vs '+snap.hi+').');
      changed=G(snap.changed===false?'İki sıcaklıkta da şanslar aynı kaldı. Eşit sıklıktaki adaylar pozitif sıcaklıklarda eşit şansı korur.|The chances stayed the same. Equal counts retain equal chances at positive temperatures.':snap.changed?'Adayların seçilme şansı değişti.|The candidates’ selection chances changed.':'İki çekilişin sonuçlarını karşılaştırdın.|You compared the draws.');
      why=G('Sıcaklık kelime seçimini etkiler. Bilginin doğruluğunu anlamak için kanıt gerekir.|Temperature affects word selection. Accuracy requires evidence.');
    }else if(n===2&&snap.verifiedCount){
      did=G(snap.verifiedCount+' iddiayı kaynak belgelerle karşılaştırıp doğruladın.|You checked '+snap.verifiedCount+' claims against source records.');
      changed=G('Desteklenen, çelişen ve kanıtı eksik iddialar birbirinden ayrıldı.|Supported, contradicted, and unsupported claims were clearly separated.');
      why=G('Akıcı bir cümle tek başına doğru demek değildir; güvenmek için belge kanıtı gerekir.|A fluent sentence is not proof—claims need matching evidence in a source.');
    }else if(n===3&&snap.evidenceCount){
      did=G('Anahtar sözcüklerle belge arayıp '+snap.evidenceCount+' soruyu kanıtla eşleştirdin.|You searched sources and matched '+snap.evidenceCount+' questions with evidence.');
      changed=G('Kanıtı bulunan sorular ile bilgisi eksik olan soru ayrıldı.|Distinguished questions backed by evidence from those lacking enough proof.');
      why=G('Benzer sözcük bulmak yetmez; soruyu gerçekten yanıtlayan cümleyi okumak gerekir.|Matching keywords is not enough; the source sentence must actually answer the question.');
    }else if(n===4&&snap.a!=null){
      did=G('Kısa ('+snap.a+') ve uzun ('+snap.b+') sözcük penceresiyle tahminleri karşılaştırdın.|You compared predictions using '+snap.a+' vs '+snap.b+' earlier words.');
      changed=snap.from===snap.to?G('İlk aday aynı kaldı. Aday listesi veya yüzdeler değişti.|The leader stayed the same. The list or the percentages changed.'):G('En güçlü aday “'+snap.from+'” → “'+snap.to+'” olarak değişti.|The top suggestion changed from “'+snap.from+'” to “'+snap.to+'”.');
      why=G('Daha uzun bir eşleşme hangi örneklerin hesaba katıldığını değiştirebilir.|A longer match can change which examples are counted.');
    }else if(n===5&&snap.addedCount){
      did=G('Metin havuzuna kendi '+snap.addedCount+' cümleni ekleyip ortak başlangıcı arattın.|You added '+snap.addedCount+' of your own sentences and tested the shared start.');
      changed=G('Hazır metinlerde olmayan yeni bir sözcük adayı ortaya çıktı.|A brand-new candidate word appeared that was not in the built-in texts.');
      why=G('Dil modeli yalnızca okuduğu örneklerden öğrenir; yeni cümleler yeni tahminler üretir.|A language model only learns from its texts, so new sentences create new predictions.');
    }
  }else if(slug==='social'){
    if(n===0&&(snap.total>0||snap.compared===false||typeof snap.orderChanged==='boolean')){
      did=snap.total>0&&snap.uniq>0
        ?G(snap.uniq+' farklı klipte beğen, kaydet ve geç dahil '+snap.total+' tepki verdin.|You gave '+snap.total+' reactions across '+snap.uniq+' distinct clips, including like, save, and skip.')
        :snap.total>0
          ?G('Kliplere beğen, kaydet ve geç tepkileriyle '+snap.total+' etkileşim verdin.|You gave '+snap.total+' reactions across like, save, and skip.')
          :G('Akışta tepki verip ilk üç öneriyi inceledin.|You reacted to clips and inspected the top three recommendations.');
      if(snap.compared===true){
        changed=typeof socFeedVerdictText==='function'
          ?socFeedVerdictText(snap,snap.policy??0,false)
          :(snap.orderChanged
            ?G('İlk üç önerinin sırası değişti.|The order of the top three recommendations changed.')
            :G('İlk üç öneri aynı sırada kaldı.|The top three recommendations stayed in the same order.'));
      }else if(snap.compared===false){
        changed=G('Geçerli bir önce/sonra karşılaştırması oluşmadığı için ilk üç önerideki değişim ölçülemedi.|No valid before/after comparison was available, so changes in the top three recommendations could not be measured.');
      }else if(snap.orderChanged===true){
        changed=G('Önerilen kliplerin sırası güncellendi.|The order of recommended clips updated.');
      }else if(snap.orderChanged===false){
        changed=G('İlk önerilerin sırası aynı kaldı.|The top recommendations stayed in the same order.');
      }else{
        changed=G('Geçerli bir önce/sonra karşılaştırması kayıtlı olmadığı için sıra değişimi ölçülemedi.|No valid before/after comparison was saved, so ranking change could not be measured.');
      }
      why=snap.compared===true&&snap.usesInterest===false
        ?(snap.orderChanged
          ?G('Bu kural ilgi puanını kullanmasa da diğer etkin sinyaller ilk üç öneriyi değiştirebilir.|Even though this rule does not use interest scores, other active signals can change the top three recommendations.')
          :G('Etkin sıralama kuralı ilgi puanını kullanmadığı için tepki puanları ilk üç öneriyi değiştirmedi.|Because the active ranking rule does not use interest scores, reaction scores did not change the top three recommendations.'))
        :snap.compared===true&&snap.orderChanged===false
          ?G('Tepkiler ilgi puanını değiştirebilir; ancak puan değişse bile fark küçükse veya diğer klipler öndeyse ilk üç öneri aynı kalabilir.|Reactions can change interest scores; even when a score changes, the top three can stay the same if the gap is small or other clips still rank higher.')
          :G('Tepkiler ilgi puanını değiştirebilir; etkin kurala ve puan farkına göre ilk üç öneri değişebilir ya da aynı kalabilir.|Reactions can change interest scores; depending on the active rule and score gap, the top three recommendations can change or stay the same.');
    }else if(n===1&&Array.isArray(snap.results)){
      did=G('İki izleyici için farklı izleme süreleri ('+snap.times.join(' / ')+') denedin.|You compared two watch times ('+snap.times.join(' / ')+').');
      changed=G('İlgi puanları '+snap.results.join(' ve ')+' olarak hesaplandı.|Interest scores came out to '+snap.results.join(' vs ')+'.');
      why=G('Bir klibi daha uzun izlemek, algoritma için daha yüksek ilgi işareti sayılır.|Watching more of a clip counts as a stronger interest signal.');
    }else if(n===2&&Array.isArray(snap.n)){
      did=G(snap.step+'. turda iki akıştaki farklı konu sayılarını karşılaştırdın.|You compared distinct topic counts in round '+snap.step+'.');
      changed=G('A akışında '+snap.n[0]+', B akışında '+snap.n[1]+' farklı konu vardı.|Feed A had '+snap.n[0]+' distinct topics and feed B had '+snap.n[1]+'.');
      why=G('Hep aynı tür klipler önerildikçe diğer konular akıştan kaybolabilir.|Repeating similar recommendations gradually crowds out other topics.');
    }else if(n===3&&snap.balance){
      did=G('Konu sınırı ve ilgi ayarlarını düzenleyip iki profilde sınadın.|You tuned topic limits and interest balance across both profiles.');
      changed=G('İki profilde '+snap.balance+'/4 hedef sağlandı ve kural akışına uygulandı.|Met '+snap.balance+'/4 goals and applied the rule to your feed.');
      why=G('Tek bir konuya sınır koymak, hem ilgiyi hem de çeşitliliği birlikte korur.|Capping a single topic protects variety without losing relevance.');
    }else if(n===4&&snap.shared!=null){
      did=G('İki farklı sıralamanın ilk 8 klibini karşılaştırdın.|You compared the top 8 clips from two different rankings.');
      changed=G('İki listede '+snap.shared+'/8 ortak klip bulundu.|Found '+snap.shared+'/8 overlapping clips across both lists.');
      why=G('Aynı klipler farklı kurallarla sıralandığında ekranda bambaşka sıralarda görünebilir.|Different ranking rules can place the same clips in very different positions.');
    }else if(n===5){
      did=G('Kayıtlı etkileşim geçmişini açıp bir karar satırının etkisini inceledin.|You inspected the reaction history and evaluated one decision row.');
      changed=G('İzleme süresi gibi dijital izlerin tek başına niyeti kanıtlamadığını doğruladın.|You confirmed that digital traces like watch time alone do not prove intent.');
      why=G(card[2]);
    }
  }else if(slug==='rl'){
    if(n===0&&snap.episodes>0){
      did=G('Robota '+snap.episodes+' tur boyunca labirentte alıştırma yaptırdın ve öğrendiği yolu oynattın.|You trained the robot for '+snap.episodes+' episodes and played its learned path.');
      changed=G('Robot bayrağa'+(snap.steps?' '+snap.steps+' adımda':'')+' ulaştı'+(snap.goalRate!=null?' (son turlarda %'+snap.goalRate+' başarı)':'')+'.|The robot reached the flag'+(snap.steps?' in '+snap.steps+' steps':'')+(snap.goalRate!=null?' ('+snap.goalRate+'% recent success)':'')+'.');
      why=G('Denemelerden aldığı ödül ve cezalar sayesinde robot bayrağa götüren adımları seçmeyi öğrendi.|Through rewards and penalties across trials, the robot learned which moves lead to the flag.');
    }else if(n===1&&snap.rateA!=null&&snap.rateB!=null){
      did=G('A (%'+snap.epsA+') ve B (%'+snap.epsB+') ajanlarını aynı haritada yarıştırdın.|You compared agents A ('+snap.epsA+'%) and B ('+snap.epsB+'%) on the same maze.');
      changed=G('Büyük hedef başarısı A için %'+snap.rateA+', B için %'+snap.rateB+' ölçüldü.|Big-goal success measured '+snap.rateA+'% for A vs '+snap.rateB+'% for B.');
      why=G('Yeni yollar denemek bayrağı bulmaya yardım edebilir. Tek deneyle hangi ayarın hep kazanacağını bilemeyiz.|Exploring may help find the flag. One trial cannot tell us which setting always wins.');
    }else if(n===2){
      did=G('Yıldız ödül kuralını değiştirip 120 tur yeniden sınadın.|You adjusted the star reward rule and retested for 120 episodes.');
      changed=snap.recentGoals!=null
        ?G('Robot yıldız etrafında dönmeyi bırakıp son turlarda %'+snap.recentGoals+' bayrağa ulaştı.|The robot stopped looping and reached the flag '+snap.recentGoals+'% of recent episodes.')
        :G('Robot puan hilesi yerine gerçek hedef bayrağa gitmeye başladı.|The robot stopped gaming points and headed for the real flag.');
      why=G('Yıldız döngüsü artık daha kârlı olmadığı için robot asıl hedefe yöneldi.|Once looping stopped paying more, the robot followed the true goal.');
    }else if(n===3&&snap.rate!=null){
      did=G(snap.walls+' duvar ve '+snap.hazards+' tuzakla kendi parkurunu kurup 80 tur eğittin.|You built a custom maze with '+snap.walls+' walls and '+snap.hazards+' hazard(s) and trained 80 episodes.');
      changed=G('Robot son 20 turda %'+snap.rate+' başarıyla bayrağa giden yolu buldu.|The robot reached the flag in '+snap.rate+'% of the last 20 episodes.');
      why=G('Duvar geçişi engeller. Tuzaktan geçilebilir ama robot puan kaybeder.|Walls block movement. Crossing a hazard costs points.');
    }else if(n===4&&snap.hazC!=null){
      did=G('Temkinli ve Cesur iki ajanı aynı tuzaklı haritada 100 tur yarıştırdın.|You raced Cautious and Bold agents for 100 episodes on the same map.');
      changed=G('Temkinli ajan '+snap.hazC+' kez, Cesur ajan '+snap.hazB+' kez tuzağa düştü.|Cautious hit '+snap.hazC+' hazards while Bold hit '+snap.hazB+'.');
      why=G('Son yollar aynı uzunlukta olsa bile eğitimdeki risk farklı olabilir.|Even with equally long final routes, training risks can differ.');
    }else if(n===5&&snap.duel){
      did=G('Seçtiğin kareden dört yönü karşılaştırdın.|You compared four moves from one tile.');
      changed=G('En yüksek puanlı bir hareketi buldun.|You found a top-scoring move.');
      why=G('Aynı en yüksek puanı alan birden çok yön olabilir.|Several moves can share the top score.');
    }
  }else if(slug==='brain'){
    if(n===0&&snap.acc!=null){
      did=snap.steps>0
        ?G('Robota '+snap.steps+' kez alıştırma yaptırdın.|You practised with the robot '+snap.steps+' times.')
        :G('Ayırma çizgisinin eğimini elle ayarladın.|You adjusted the dividing line by hand.');
      if(snap.total>0&&snap.correct!=null){
        changed=snap.initCorrect!=null&&snap.initCorrect!==snap.correct
          ?G('Doğru ayrılan toplar '+snap.total+' topta '+snap.initCorrect+' → '+snap.correct+' oldu (%'+snap.acc+').|Correctly sorted balls rose from '+snap.initCorrect+'/'+snap.total+' to '+snap.correct+'/'+snap.total+' ('+snap.acc+'%).')
          :G('Robot '+snap.total+' topun '+snap.correct+' tanesini doğru ayırdı (%'+snap.acc+').|The robot sorted '+snap.correct+' out of '+snap.total+' balls correctly ('+snap.acc+'%).');
      }else{
        changed=G('Robotun doğru ayırma oranı %'+snap.acc+' düzeyine çıktı.|The robot’s sorting accuracy reached '+snap.acc+'%.');
      }
      if(snap.manualCorrect!=null && snap.total>0){
        changed=nnFirstScores(snap).join(' · ');
      }else if(snap.steps>0){
        changed+=G(' Elle ayar kaydı yok.|No manual adjustment recorded.');
      }
      why=snap.steps>0?G('Robot, hatalarına bakarak ayırma çizgisini değiştirdi.|The robot shifted its dividing line based on its mistakes.'):G('Çizgiyi kaydırınca iki tarafta kalan toplar değişti.|Moving the line changed which balls were on each side.');
    }else if(n===1){
      did=G(snap.flatBest!=null?'Aynı deseni tek çizgiyle ve yardımcılarla denedin.|You tried the same pattern with one line and with helpers.':'Deseni yardımcılarla ayırdın.|You sorted the pattern with helpers.');
      changed=snap.flatBest!=null&&snap.deepBest!=null
        ?G('Tek çizgi %'+snap.flatBest+' · Yardımcılar %'+snap.deepBest+'|One line '+snap.flatBest+'% · Helpers '+snap.deepBest+'%')
        :G('Gizli katman eklenince çapraz renkler %90+ doğrulukla ayrıldı.|Adding a hidden layer separated the diagonal colours at 90%+ accuracy.');
      why=G('Tek düz çizgi bükülemez; ara katman sayesinde ayırma çizgisi kıvrılıp köşeleri ayırabildi.|A single straight line cannot bend; an extra layer let the line curve around the corners.');
    }else if(n===2){
      did=G('Örnek bir top için tahmin yaptırıp hatayı adım adım düzelttirdin.|You ran a prediction on a ball and stepped through error correction.');
      changed=nnProbabilityChange(snap)||G('İki düzeltme döngüsünü tamamladın.|You completed two correction cycles.');
      why=G('Robot gerçek renk ile tahminini karşılaştırıp bağlantılarını ayarladı.|The robot compared its guess with the actual colour and adjusted its connections.');
    }else if(n===3&&snap.testAcc!=null){
      did=G(snap.compared?'İki farklı ayarı aynı sınavda karşılaştırdın.|You compared two setups on the same test.':'Modeli yeni örneklerle sınadın.|You tested the model on new examples.');
      changed=snap.trainAcc!=null
        ?G('Yeni sınavda doğruluk %'+snap.testAcc+' oldu (çalışma puanı %'+snap.trainAcc+').|Unseen exam accuracy reached '+snap.testAcc+'% (study score '+snap.trainAcc+'%).')
        :G('Görmediği sınav örneklerinde doğruluk %'+snap.testAcc+' oldu.|Unseen exam accuracy reached '+snap.testAcc+'%.');
      why=G(snap.compared?'Küçük model her zaman daha iyi değildir. Modelleri görmedikleri örneklerle değerlendirmeliyiz.|Smaller models are not always better. Evaluate models on unseen examples.':'Başka bir ayarla aynı sınavı tekrarla ve iki sonucu karşılaştır.|Repeat the test with another setup and compare.');
    }else if(n===4&&snap.pointsLen){
      did=G('Toplam '+snap.pointsLen+' topla 90 adım eğitim yaptın.|You trained for 90 steps on '+snap.pointsLen+' balls in total.');
      changed=G('Model senin toplarında %'+snap.acc+' doğru ayırma sağladı.|The model sorted '+snap.acc+'% of your balls correctly.');
      why=snap.conflicts?G('Aynı yerdeki farklı renkleri yalnızca konumla ayırmak mümkün değil.|Position alone cannot distinguish different colours at the same spot.'):
        G('Topların yeri ve rengi, modelin çizdiği sınırı etkiledi.|The positions and colours of the balls shaped the boundary.');
    }
  }else if(slug==='galaxy'){
    if(n===0){
      did=G('Yıldızları en yakın mıknatısa bağlayıp mıknatısları grupların ortasına kaydırdın.|You linked stars to their nearest magnet and slid magnets to group centres.');
      changed=snap.firstInertia!=null&&snap.inertia!=null
        ?G(snap.round+' turda toplam uzaklık '+snap.firstInertia+' → '+snap.inertia+' oldu ve 3 aile ayrıldı.|In '+snap.round+' rounds, total distance dropped from '+snap.firstInertia+' to '+snap.inertia+' across 3 families.')
        :G('Etiket olmadan 3 yıldız ailesi birbirinden ayrıldı.|Three star families separated cleanly without any labels.');
      why=G('Mıknatıslar her turda kendi yıldızlarının ortasına yaklaştığı için doğal gruplar ortaya çıktı.|Moving each magnet to its stars’ centre naturally settles on the real groups.');
    }else if(n===1){
      did=G('Aynı yıldızları farklı grup sayılarıyla denedin.|You tried different group counts on the same stars.');
      changed=G('Bu örnekte 4 gruptan sonra uzaklık puanındaki düşüş küçüldü.|In this example the drops in distance score became small after 4 groups.');
      why=G('Fazladan bir grup, benzer yıldızları gereksiz yere bölebilir. En düşük puan tek başına yeterli değildir.|An extra group can split similar stars unnecessarily. The lowest score alone does not decide.');
    }else if(n===2){
      did=G('Bir kelimenin yakın komşularını inceledin ve kelime oku deneyini çalıştırdın.|You checked a word’s close neighbours and ran a direction-arrow test.');
      changed=G('Benzer anlamlı kelimelerin birbirine yakın durduğunu ve okun ilişkili kelimeye gittiğini gördün.|You saw related words sit close together and the arrow point to the matching word.');
      why=G('Kelimeler harita üzerindeki konumlarla temsil edildiğinde benzerlik mesafe, ilişki ise yön olur.|When words sit on a map, closeness reflects similarity and arrows capture relationships.');
    }else if(n===3&&snap.radius!=null){
      did=G('Radar yarıçapını '+snap.radius+' değerine ayarlayıp kümelerin dışındaki yıldızları taradın.|You tuned the radar radius to '+snap.radius+' to scan outside normal clusters.');
      changed=G('Gruba uymayan 4 yıldızı buldun. Yanlış alarm ve kaçırılan yıldız sayısı sıfır.|All four unusual stars found, with no false alarms or misses.');
      why=G('Dengeli bir eşik, normal yıldızları içeride bırakıp sıradışı olanları dışarıda yakalar.|A balanced threshold keeps normal stars inside while catching the unusual ones.');
    }else if(n===4&&snap.pointsLen){
      did=G('Toplam '+snap.pointsLen+' yıldızı '+snap.kVal+' gruba ayırdın.|You grouped '+snap.pointsLen+' stars into '+snap.kVal+' groups.');
      changed=G('Yıldızlar yakınlıklarına göre '+snap.kVal+' renge ayrıldı.|The stars split into '+snap.kVal+' colour groups by closeness.');
      why=G('Gruplama kuralı etiket bilmeden birbirine yakın duran yıldızları aynı takıma toplar.|Clustering gathers nearby stars into the same group without needing labels.');
    }else if(n===5&&snap.distA!=null&&snap.distB!=null){
      did=G('Aynı yıldızları 3 mıknatısla iki kez grupladın.|You grouped the same stars twice with three magnets.');
      changed='A '+snap.distA+' · B '+snap.distB+' · '+galDuelOutcome(snap.distA,snap.distB);
      why=G('İlk konumlar değişince en yakın mıknatıs değişebilir. Farklı başlangıçlar eşit puan da verebilir.|A different start may change the closest magnet. Different starts can also tie.');
    }
  }else if(slug==='sound'){
    if(n===0){
      did=G('En az 3 farklı enstrüman çalıp grafikteki çubukları karşılaştırdın.|You played at least 3 instruments and compared the bars.');
      changed=G('Kalın seslerin sol, ince seslerin sağ çubukları yükselttiğini doğruladın.|You confirmed low pitches lift left bars and high pitches lift right bars.');
      why=G('Her sesin kalınlık ve inceliği farklı frekans bantlarında tepe oluşturur.|Different pitches create peaks in different frequency bands.');
    }else if(n===1&&snap.testAcc!=null){
      did=G('Üç komutu öğretip modelin daha önce duymadığı 6 yeni kayıtta sınadın.|You taught all three commands and tested on 6 unseen recordings.');
      changed=snap.correct!=null
        ?G('Model yeni kayıtlarda '+snap.correct+'/'+snap.total+' (%'+snap.testAcc+') doğru tanıdı.|The model recognised '+snap.correct+'/'+snap.total+' ('+snap.testAcc+'%) unseen clips correctly.')
        :G('Yeni kayıtlarda tanıma başarısı %'+snap.testAcc+' olarak ölçüldü.|Recognition on unseen clips reached '+snap.testAcc+'%.');
      why=G('Üç komutun da ses izini öğrenen model, temiz ortamda yeni kayıtları eşleştirebildi.|Learning all three sound patterns let the model match unseen clips in low noise.');
    }else if(n===2&&snap.clarity>0){
      did=G('“Uğultuyu azalt” ve “Cızırtıyı azalt” kaydırıcılarıyla gürültüyü temizledin.|You used “Reduce rumble” and “Reduce hiss” sliders to trim noise.');
      changed=G('Ses netliği %'+snap.clarity+' düzeyine çıktı.|Audio clarity reached '+snap.clarity+'%.');
      why=G('Gürültülü uç bantları kesip melodinin bulunduğu orta bantları (4–9) korumak sesi netleştirdi.|Cutting outer noise bands while keeping middle melody bands (4–9) cleared the sound.');
    }else if(n===3){
      did=G('Kendi nota dizini girip yapay besteciyi çalıştırdın.|You entered your note sequence and ran the AI composer.');
      changed=G('Besteci senin geçiş sıklıklarına göre yeni bir 8 notalık melodi üretti.|The composer generated a new 8-note melody from your transitions.');
      why=G('Sistem hangi notadan sonra hangisini sık çaldığını sayıp yeni melodiyi bu olasılıkla seçti.|The system counted which notes followed each other and picked new notes by those odds.');
    }else if(n===4){
      did=G('Üç ses kaydında ton canlılığını ve nefes boşluklarını inceleyip karar verdin.|You inspected pitch life and breath pauses across three audio clips.');
      changed=G('3/3 ses kaydı doğru değerlendirildi.|All 3/3 audio clips were evaluated accurately.');
      why=G(card[2]);
    }
  }else if(slug==='diff'){
    if(n===0){
      did=G('Gürültü bulutunu 20. adımdan 0. adıma kadar temizleyip gözlemini doğruladın.|You denoised the cloud from step 20 down to 0 and verified what you saw.');
      changed=G('Kalan gürültü %100 → %0 oldu ve şeklin çizgileri adım adım netleşti.|Noise dropped from 100% to 0% as the outline clarified step by step.');
      why=G('Bu yöntem hazır bir resim açmaz; her adımda gürültüyü biraz azaltarak şekli ortaya çıkarır.|Rather than loading a saved photo, denoising removes a bit of noise each step.');
    }else if(n===1){
      did=G('İki saf şekli (%0 ve %100) ve ortadaki melez karışımı karşılaştırdın.|You compared both pure shapes (0% and 100%) alongside the hybrid blend.');
      changed=G('Kaydırıcı ortadayken iki şeklin ortak özelliklerini taşıyan ara biçim oluştu.|In the middle range, a hybrid shape combined traits from both shapes.');
      why=G('İki şeklin sayısal konumları arasında ilerleyince ara görünümler elde edilir.|Moving between two shape coordinates produces smooth in-between forms.');
    }else if(n===2&&snap.cfg!=null){
      did=G('Dengesiz bir ayar denedin. Sonra tarife bağlılığı '+snap.cfg+' yaptın.|You tested an unbalanced setting first, then tuned prompt strength (CFG) to '+snap.cfg+'.');
      changed=G('Bu simülasyondaki denge puanın %'+snap.score+' oldu.|Your balance score in this simulation was '+snap.score+'%.');
      why=G('Çok düşük ayar şekli belirsiz, çok yüksek ayar ise aşırı keskin ve bozuk yapar; orta aralık denge kurar.|Too weak loses the prompt and too strong distorts it; the middle range balances both.');
    }else if(n===3){
      did=snap.firstId?G('Üç farklı numaradan sonra ilk numarana (#'+snap.firstId+') döndün.|After three different numbers, you returned to your first (#'+snap.firstId+').'):G('Farklı başlangıç numaralarını karşılaştırdın.|You compared starting numbers.');
      changed=G('Bu simülasyonda aynı numara ve aynı ayarlar aynı görüntüyü verir.|In this simulation the same number and settings reproduce the same view.');
      why=G('Başlangıç numarası noktaların ilk dağılımını belirler.|The starting number sets the initial arrangement of the dots.');
    }else if(n===4&&snap.score!=null){
      did=snap.cfg!=null
        ?G('Kendi şeklini, renk paletini ve bağlılık '+snap.cfg+' ayarını kullanarak üretim yaptın.|You generated an image using your chosen shape, palette, and guidance '+snap.cfg+'.')
        :G('Kendi şeklini, renk paletini ve dengeli ayarını seçip üretim yaptın.|You picked your own shape, palette, and balanced setting to generate artwork.');
      changed=G('Bu simülasyondaki denge puanın %'+snap.score+' oldu.|Your balance score in this simulation was '+snap.score+'%.');
      why=G('Şekil, renk stili ve uyum dengesi birlikte net ve tutarlı bir sonuç oluşturdu.|Combining shape, palette, and balanced guidance produced a crisp result.');
    }else if(n===5){
      did=G('Aynı başlangıçtan 4 ve 20 adımı karşılaştırdın.|You compared 4 and 20 steps from the same start.');
      changed=G('Bu örnekte 16 ek işlemle roketin hatları belirginleşti.|In this example 16 extra operations made the rocket clearer.');
      why=G('Ek adımların etkisi modele göre değişir. Bu deneyde süre ölçülmedi.|The effect of extra steps depends on the model. This experiment did not measure time.');
    }
  }else if(slug==='detective'){
    if(n===0){
      did=G('İki hava vakasında tahmin yaptın, ışık ve gölge çizgilerini ayrı inceleyip karar verdin.|You predicted, inspected light and shadow lines separately, and decided in both weather cases.');
      changed=G('2/2 vaka doğru değerlendirildi; açık uyuşmazlık ile gölge yokluğundaki yetersiz kanıt ayrıldı.|2/2 cases evaluated correctly, separating a clear mismatch from insufficient overcast evidence.');
      why=G('Gölge yokluğu sahtecilik kanıtı değildir; görsel ipucu yetmediğinde kaynak ve bağlam ayrıca doğrulanır.|Missing shadows never prove fakery; when visual clues are unclear, verify source and context.');
    }else if(n===1){
      did=G('Eşleştirme kılavuz çizgisini kullanarak iki ayna vakasını inceledin.|You inspected both mirror cases using the toggleable matching guide line.');
      changed=G('2/2 vaka doğru değerlendirildi; görünen uyuşmazlık ile görünmeyen kadraj sınırı ayrıldı.|2/2 cases evaluated correctly, separating a visible mismatch from an unseen frame limit.');
      why=G('Görünmeyen ayrıntı hakkında sonuç üretilemez; yalnızca görünen kanıta göre karar verilir.|Never conclude about unseen details; judge strictly from visible evidence.');
    }else if(n===2){
      did=G('Üç kartta “Kaydı incele” ile C2PA geçmiş kaydı ve dijital filigranı ayrı inceledin.|You used “Inspect record” across 3 cards to read C2PA provenance and watermarks separately.');
      changed=G('3/3 kart doğru ayrıldı; kayıt yokluğu sahtecilik, kayıt varlığı ise olayın doğruluğu sayılmadı.|3/3 cards sorted correctly without treating missing records as fakes or present records as event proof.');
      why=G('Kayıt yokluğu paylaşımda silinmiş olabilir; kayıt varlığında bile olay ve tarih bağlamı doğrulanmalıdır.|Records can be stripped during sharing, and even verified records still need date and context checks.');
    }else if(n===3){
      did=G('Üç hesapta saatlik örüntü ve mesaj tekrarını karşılaştırıp iki gözlemi ayrı seçtin.|You compared hourly patterns and message repetition across 3 accounts and separated both observations.');
      changed=G('3/3 hesap doğru sınıflandırıldı; gece paylaşımı tek başına bot kanıtı sayılmadı.|3/3 accounts classified accurately without treating night posting alone as bot proof.');
      why=G('Farklı saat dilimindeki veya gece çalışan insanlar da gece paylaşabilir; saatlik ritim ile tekrar birlikte değerlendirilir.|Humans can post at night too; weighing hourly rest gaps together with repetition avoids false flags.');
    }else if(n===4){
      did=G('Dört vakada önce cevabını verdin, ardından “Ne gördün? Bundan ne çıkarabilirsin?” açıklamasını inceledin.|You answered first across 4 cases and reviewed “What did you observe? What can you conclude?”.');
      changed=G('4/4 vaka kanıta göre doğru değerlendirildi; önceki doğruların korundu.|4/4 cases evaluated accurately from the evidence with earlier correct answers preserved.');
      why=G('Gözlem, olası açıklama ve kesin kanıtı ayırmak hem görsel hem bağlam hatalarını yakalamayı sağlar.|Separating observation, possible explanation, and proof helps catch both visual and context errors.');
    }else if(n===5){
      did=G('İki parkı eş ölçekte tarayıp gölge çizgilerini ve olası açıklamaları karşılaştırdın.|You scanned both parks at equal scale and compared shadow lines and alternative explanations.');
      changed=G('Gölge uyuşmazlığının fotoğraf montajı gibi başka açıklamaları olabileceği ve “kesin yapay”ın zorunlu olmadığı doğrulandı.|Confirmed that a shadow mismatch may stem from photo montage too and never forces “definitely AI”.');
      why=G('Tek bir görsel ipucu yerine kaynak, tersine görsel arama ve varsa C2PA kaydı birlikte değerlendirilir.|Combining sources, reverse image search, and any C2PA record is more reliable than one visual clue alone.');
    }
  }else if(slug==='fair'){
    if(n===0&&snap.shareB!=null){
      did=G('Eğitim verisindeki Grup B oranını %'+snap.shareB+' düzeyine getirdin.|You raised Group B’s share in the training data to '+snap.shareB+'%.');
      changed=G('Kabul oranları %'+snap.rateA+' ve %'+snap.rateB+' oldu. Fark '+snap.gap+' yüzde puana indi.|Acceptance rates became '+snap.rateA+'% vs '+snap.rateB+'%, narrowing the gap to '+snap.gap+' percentage points.');
      why=G('Bu modelde fark azaldı. Tek tek kararların adil olup olmadığını hâlâ bilmiyoruz.|The gap narrowed in this model. Individual decisions can still be unfair.');
    }else if(n===1&&snap.dimSamples!=null){
      did=G('Loş ışıkta çekilen eğitim örneklerini '+snap.dimSamples+' adede çıkardın.|You increased dim-light training examples to '+snap.dimSamples+'.');
      changed=G('Parlak (%'+snap.rateA+') ve loş (%'+snap.rateB+') ışık farkı '+snap.gap+' yüzde puana düştü.|The gap between bright ('+snap.rateA+'%) and dim ('+snap.rateB+'%) dropped to '+snap.gap+' percentage points.');
      why=G('Bu denemede loş ışık örnekleri tanıma başarısını artırdı.|Dim examples improved recognition in this trial.');
    }else if(n===2&&snap.gap!=null){
      did=G('Mahalle ve servis süresini kapattın.|You turned off neighbourhood and bus time.');
      changed=G('Grup kabul farkı '+snap.gap+' yüzde puana indi.|The acceptance gap dropped to '+snap.gap+' percentage points.');
      why=G('Semt adı kapalı olsa bile servis süresi gibi başka bir bilgi aynı önyargıyı taşıyabilir.|Even without neighbourhood name, another linked clue like commute time can carry bias.');
    }else if(n===3){
      did=G('6 veri kartını görev için gerekli olup olmamasına göre ayırdın.|You sorted all 6 data cards by whether they are needed for the task.');
      changed=G('6/6 kart doğru ayrıldı: kimlik bilgileri engellendi, anonim başarı verileri korundu.|6/6 cards sorted: personal identity info blocked while anonymous learning data remained.');
      why=G('Yalnızca iş için gerçekten gereken bilgiyi toplamak kişisel gizliliği korur.|Collecting only what the task truly needs protects student privacy.');
    }else if(n===4&&snap.band!=null){
      did=G('Kararsız vakalar için insan inceleme oranını %'+snap.band+' olarak ayarladın.|You set human review to '+snap.band+'% for borderline cases.');
      changed=G('Haksız otomatik hata %'+snap.autoError+' oldu. İş yükü %'+snap.humanLoad+' kaldı.|Unfair auto-errors fell to '+snap.autoError+'% while teacher workload stayed at '+snap.humanLoad+'%.');
      why=G('Bu modelde inceleme arttıkça iş yükü de artıyor. Bazı hatalar önlenebiliyor.|Here more review increases workload and can prevent some errors.');
    }else if(n===5&&snap.duel){
      did=G('Eski ve yeni sistemin kabul oranlarını karşılaştırdın.|You compared acceptance rates in the two systems.');
      changed=G('Yeni sistemde iki grubun kabul oranları daha yakındı.|The two groups had closer acceptance rates in the new system.');
      why=G('Bir öğrenci yine de haksız yere reddedilebilir. İtirazları tek tek incelemek gerekir.|A student could still be wrongly rejected. Review individual appeals.');
    }
  }else if(slug==='swarm'){
    if(n===0&&snap.harmony>0){
      did=G('Mesafeni koru, Aynı yöne uç ve Takıma yakın kal kurallarını birlikte dengeledin.|You balanced Keep your distance, Fly the same way, and Stay close to the team together.');
      changed=G('Çarpışma riski kalktı ve sürü uyumu %'+snap.harmony+' düzeyine çıktı.|Collision risk cleared and flock harmony reached '+snap.harmony+'%.');
      why=G('Üç basit yerel kural dengelendiğinde tüm sürü tek bir takım gibi uçabiliyor.|Balancing three simple local rules lets the whole flock fly together smoothly.');
    }else if(n===1){
      did=G('Fırtına sensörünü açtın, kaçınma mesafesini ayarladın ve uçuşu denedin.|You enabled the storm sensor, set the turning distance, and tested the flight.');
      changed=G('Uçuş testinde fırtına çarpışmaları 0’a indi.|In the test flight, storm collisions dropped to 0.');
      why=G('Engeli yeterince uzaktan algılamak dronlara zamanında yön değiştirme payı verdi.|Detecting hazards early enough gave drones time to steer clear.');
    }else if(n===2&&snap.stepsUsed){
      did=G('Sensör, güvenli mesafe ve paralel görev paylaşımıyla kurtarma uçuşunu çalıştırdın.|You simulated the rescue flight with sensing, safe margin, and parallel sharing.');
      changed=G(snap.rescuedCount+'/4 hedefe 0 çarpışmayla '+snap.stepsUsed+' adımda ulaşıldı.|Reached '+snap.rescuedCount+'/4 targets with 0 collisions in '+snap.stepsUsed+' steps.');
      why=G('Güvenli kaçınma çarpışmaları önledi, işi paralel bölmek ise ziyaret edilmeyen hedef bırakmadı.|Safe avoidance prevented hits while splitting work left zero unvisited targets.');
    }else if(n===3&&snap.rightA!=null&&snap.rightB!=null){
      const topic=snap.topicId&&typeof k13Topics!=='undefined'?k13Topics.find(v=>v.id===snap.topicId):null;
      const tTitle=topic?G(topic.title):'';
      const chosen=snap.choice===1?'B':snap.choice===0?'A':'';
      const hasRules=snap.limitA>0&&snap.signalsA>0&&snap.limitB>0&&snap.signalsB>0;
      const hasErrors=k9Num(snap.extraA)!=null&&k9Num(snap.missA)!=null&&k9Num(snap.extraB)!=null&&k9Num(snap.missB)!=null;
      if(hasRules){
        did=G(
          (tTitle?tTitle+' konusunda ':'')+'A ('+snap.limitA+'/'+snap.signalsA+' eşiği) ve B ('+snap.limitB+'/'+snap.signalsB+' eşiği) modellerini aynı 8 örnekte sınadın'+(chosen?', '+chosen+' sürümünü seçip raporunu kaydettin.':' ve raporunu kaydettin.')+'|'+
          (tTitle?'For '+tTitle+', you ':'You ')+'tested models A ('+snap.limitA+'/'+snap.signalsA+' threshold) and B ('+snap.limitB+'/'+snap.signalsB+' threshold) on the same 8 cases'+(chosen?', chose version '+chosen+', and saved your report.':' and saved your report.')
        );
      }else{
        did=G('Aynı 8 örnekte A ve B modellerini sınayıp raporunu kaydettin.|You tested models A and B on the same 8 cases and saved your report.');
      }
      if(hasErrors){
        if(snap.rightA===snap.rightB){
          changed=G(
            'İkisi de '+snap.rightA+'/8 aldı. A: '+snap.rightA+'/8 ('+snap.extraA+' gereksiz, '+snap.missA+' kaçan) · B: '+snap.rightB+'/8 ('+snap.extraB+' gereksiz, '+snap.missB+' kaçan). Hangi hata senin için daha önemli?|'+
            'Both scored '+snap.rightA+'/8. A: '+snap.rightA+'/8 ('+snap.extraA+' extra, '+snap.missA+' missed) · B: '+snap.rightB+'/8 ('+snap.extraB+' extra, '+snap.missB+' missed). Which error matters more to you?'
          );
        }else{
          changed=G(
            'A: '+snap.rightA+'/8 ('+snap.extraA+' gereksiz, '+snap.missA+' kaçan) · B: '+snap.rightB+'/8 ('+snap.extraB+' gereksiz, '+snap.missB+' kaçan).'+(chosen?' Seçtiğin sürüm: '+chosen+'.':'')+'|'+
            'A: '+snap.rightA+'/8 ('+snap.extraA+' extra, '+snap.missA+' missed) · B: '+snap.rightB+'/8 ('+snap.extraB+' extra, '+snap.missB+' missed).'+(chosen?' Chosen version: '+chosen+'.':'')
          );
        }
      }else if(snap.rightA===snap.rightB){
        changed=G('İkisi de '+snap.rightA+'/8 aldı. Hangi hata türünün daha önemli olduğunu karşılaştır.|Both scored '+snap.rightA+'/8. Compare which error type matters more.');
      }else{
        changed=G('A modeli '+snap.rightA+'/8, B modeli '+snap.rightB+'/8 doğru sonuç verdi.|Model A scored '+snap.rightA+'/8 and Model B scored '+snap.rightB+'/8.');
      }
      why=G('Aynı doğruluk oranında bile eşik değişince hata türü değişebilir: düşük eşik gereksiz kararları, yüksek eşik ise kaçan örnekleri artırabilir.|Even with the same accuracy, changing the threshold can shift the error type: a lower threshold can raise extra actions, while a higher threshold can raise missed cases.');
    }else if(n===4&&snap.t2!=null){
      did=G('2, 8 ve 14 dronluk filoları otomatik kaydedip iki geçişteki süre kazancını karşılaştırdın.|You auto-recorded 2, 8, and 14 drones and compared the time saved in both transitions.');
      changed=G('Tarama süresi '+snap.t2+' sn → '+snap.t8+' sn → '+snap.t14+' sn oldu.|Scan time changed from '+snap.t2+' s → '+snap.t8+' s → '+snap.t14+' s.');
      why=G('Daha fazla drone işi hızlandırır ama sayı arttıkça koordinasyon payı kazancı yavaşlatır.|More drones speed up scanning, though coordination slows additional gains.');
    }else if(n===5&&snap.duel){
      did=G('Aynı adada 1 drone ile 10 dronu karşılaştırdın.|You compared 1 drone against 10 drones on the same island.');
      changed=G('Bu senaryoda 10 drone 4/4 hedefe ulaştı; 1 drone 2/4’te kaldı.|In this scenario, 10 drones reached 4/4 targets while 1 drone reached 2/4.');
      why=G('Görev paylaşımı tek arızaya karşı dayanıklılık sağlar; ancak tek bir senaryo her koşulda hız garantisi vermez.|Task sharing adds resilience against a single failure, though one scenario never guarantees universal speed.');
    }
  }

  if(!did){
    did=G('Bu görevin deney adımlarını çalıştırıp sonucu kontrol ettin.|You ran this mission’s experiment steps and checked the result.');
  }
  if(!changed&&n===5&&snap.duel){
    changed=G('İki yöntem arasındaki farkı sonuç ekranında karşılaştırıp doğru çıkarımı yaptın.|You compared both approaches on screen and drew the right conclusion.');
  }
  if(!why){
    why=G(card[2]);
  }
  return {did,changed,why,tech:G(card[2])};
}

// Build a live-data, jargon-free "What did you do? / What changed? / Why might that happen?" debrief.
// Completed missions read from their persisted successful-result snapshot (never initial state).
// Legacy completions without saved metrics show a neutral completion message without fake values.
function k9LiveDebrief(slug,n,s,card,idx,live){
  const L=live||k9ReadLive(slug,n)||null;
  const done=gf(s,n);
  const swarm3=slug==='swarm'&&n===3;
  const saved=swarm3?(done?k9Swarm3Snapshot(s):null):s?.missionResults?.[n];
  const compSig=k9CompletedLive.get(s)?.get(n);
  const curSig=L?k9TrialSig(slug,n,L):'state';
  const sameCompletedRun=!!(compSig&&compSig===curSig);
  const selfCheck=swarm3?G('Sorunu, seçtiğin modeli ve göze aldığın hatayı kendi sözlerinle açıkla.|Explain the problem, your chosen model, and the error you accept in your own words.'):'';

  if(saved){
    const res=k9RenderSummary(slug,n,saved,card);
    if(!res.changed){
      res.changed=G('Başarılı tamamlanma sonucun kaydedildi.|Your successful completion result was saved.');
    }
    const source=sameCompletedRun?'completed':'saved';
    const newTrial=sameCompletedRun?'':k9DescribeNewTrial(slug,n,L);
    const chosen=swarm3?(saved.choice===1?'B':saved.choice===0?'A':''):'';
    const sourceLabel=swarm3&&chosen
      ?(source==='completed'
        ?G('Kaydedilen rapor · Sürüm '+chosen+'|Saved report · Version '+chosen)
        :G('Kayıtlı rapor · Sürüm '+chosen+'|Saved report · Version '+chosen))
      :source==='completed'
        ?G('Kaydedilen sonuç|Saved result')
        :G('Kayıtlı başarılı sonuç|Saved completion result');
    const honestNote=source==='completed'
      ?G('Bu özet tamamlanan denemenden kaydedildi; kalıcı ölçüm için Kısa test açık.|Saved from your completed trial; use Quiz to check understanding.')
      :G('Görev tamamlandığında kaydedilen sonucun gösteriliyor; sahnedeki yeni denemeler bu kaydı silmez.|Showing your saved completion result; new experiments on stage won’t erase it.');
    return {...res,source,sourceLabel,newTrial,honestNote,...(selfCheck?{selfCheck}:{})};
  }

  if(done){
    if(swarm3&&s?.marks?.[n]!==true){
      return {
        did:G('Bu görev tamamlanmış görünüyor.|This mission is marked as completed.'),
        changed:G('Görev tamamlandı. Ayrıntılı ölçüm bulunamadı.|Mission completed. Detailed measurements could not be found.'),
        why:G(card[2]),
        tech:G(card[2]),
        source:'missing',
        sourceLabel:G('Tamamlandı|Completed'),
        newTrial:'',
        honestNote:G('Güvenilir ölçüm kaydı bulunamadığı için ayrıntılı sonuç gösterilmiyor; yeni bir rapor ek XP vermez.|No verified measurement record was found, so detailed scores are omitted; creating a new report won’t add duplicate XP.'),
        selfCheck
      };
    }
    // Legacy completion without saved metrics: never display initial stage state or fake values.
    const newTrial=k9DescribeNewTrial(slug,n,L);
    return {
      did:G('Bu görevi daha önceki bir oturumda tamamladın.|You completed this mission in an earlier session.'),
      changed:G('Bu görev tamamlandı; ayrıntılı deney ölçümleri bu eski kayıtta saklanmamış. Dilersen sahnede yeni bir deneme yapabilirsin.|This mission is complete; detailed trial metrics were not saved in this older record. You can still run a new experiment on stage.'),
      why:G(card[2]),
      tech:G(card[2]),
      source:'legacy',
      sourceLabel:G('Tamamlandı · Eski kayıt|Completed · Earlier save'),
      newTrial,
      honestNote:G('Bu görev önceki bir kayıtta tamamlanmış; yeni bir deneme ek XP vermez.|Completed in an earlier save; new experiments won’t add duplicate XP.'),
      ...(selfCheck?{selfCheck}:{})
    };
  }

  // Unmarked/direct preview (e.g. unit checks calling k9LiveDebrief with live/state data).
  const liveSnap=k9ExtractSnapshot(slug,n,s,L);
  const res=liveSnap
    ?k9RenderSummary(slug,n,liveSnap,card)
    :{did:G('Bu görevin deney adımlarını çalıştırıp sonucu kontrol ettin.|You ran this mission’s experiment steps and checked the result.'),changed:'',why:G(card[2]),tech:G(card[2])};
  if(!res.changed){
    const evCodes=Academy.getLab(idx)?.events?.[n]||[];
    const ev=k9EventHit(s,evCodes);
    if(ev?.detail&&!/\bep\b|MLP|r=|->/i.test(String(ev.detail))){
      res.changed=G('Canlı deney sonucu kaydedildi: '+String(ev.detail).trim()+'.|Live experiment result recorded: '+String(ev.detail).trim()+'.');
    }else{
      res.changed=G('Bu oturumda kayıtlı canlı sayı yok; yeni bir deneme çalıştırarak değişimi tekrar görebilirsin.|No live run metric is stored in this session; rerun a trial to watch live changes.');
    }
  }
  return {
    ...res,
    source:'live',
    sourceLabel:G('Canlı gözlem|Live trial'),
    newTrial:'',
    honestNote:G('Bu özet deneydeki canlı gözlemindir; kalıcı ölçüm için Kısa test açık.|This summary reflects your live trial; use Quiz to check understanding.')
  };
}

function K9Coach({n,steps,mission,show,paused,initialHint,select}){
  const h=x.createElement,{idx,s,group}=pd(),slug=ff[idx];
  const card=k9Cards[slug][n],[first,example,summary,explain]=card,done=gf(s,n);
  const liveKey=slug+':'+n;
  const [,bumpLive]=x.useState(0);
  const [folded,fold]=x.useState(false),[idle,ask]=x.useState(false);
  const [info,update]=x.useState({misses:0,level:0,notice:'',control:'',why:''});
  const [jump,request]=x.useState(0),[missing,warn]=x.useState(false),[peek,setPeek]=x.useState(false);
  const [whereNote,setWhereNote]=x.useState('');
  const box=x.useRef(null),pressed=x.useRef(null),retry=x.useRef(null),handled=x.useRef(0),justChecked=x.useRef(false);

  x.useLayoutEffect(()=>{
    const onLive=key=>{if(key===liveKey)bumpLive(v=>v+1)};
    k9LiveSubs.add(onLive);
    return ()=>k9LiveSubs.delete(onLive);
  },[liveKey]);

  const live=k9ReadLive(slug,n);
  const resolved=k9ResolveGuide(slug,n,s,done,live);
  const activeStep=resolved.activeIndex;
  const current=resolved.current;
  const stepSpec=current
    ?{tab:current.tab,subtab:current.subtab,query:current.query||'',altQuery:current.altQuery,running:current.running,loading:current.loading}
    :{query:first};
  const level=done?0:info.level,offer=idle&&!done&&!paused;
  const stage=()=>box.current?.closest('.k8work')?.querySelector('.k8stage');

  // Reset hint progression cleanly whenever the active step changes (progress, reset, phase shift),
  // without wiping out a graded miss reported during the exact same user click (e.g. auto-enabling a scanner)
  // or losing an active highlight/jump request while sample cards finish loading.
  const prevStepKey=x.useRef(resolved.stepKey);
  const prevStepId=x.useRef(done?'done':activeStep+':'+(current?.id||''));
  const prevLoading=x.useRef(!!stepSpec.loading);
  const pendingJump=x.useRef(false);
  x.useEffect(()=>{
    const curStepId=done?'done':activeStep+':'+(current?.id||'');
    const wasLoading=prevLoading.current;
    const nowLoading=!!stepSpec.loading;
    prevLoading.current=nowLoading;
    const finishedLoading=wasLoading&&!nowLoading&&prevStepId.current===curStepId;
    prevStepId.current=curStepId;
    if(prevStepKey.current!==resolved.stepKey){
      prevStepKey.current=resolved.stepKey;
      if(justChecked.current){justChecked.current=false;return}
      if(finishedLoading){
        if(pendingJump.current){pendingJump.current=false;request(i=>i+1)}
        return;
      }
      pendingJump.current=false;
      retry.current=null;
      warn(false);
      setWhereNote('');
      update(prev=>prev.level||prev.misses||prev.control?{misses:0,level:0,notice:'',control:'',why:''}:prev);
    }
  },[resolved.stepKey]);

  // Clear transient missing/where notes when returning from paused extra activities.
  x.useEffect(()=>{
    if(!paused){warn(false);setWhereNote('')}
  },[paused]);

  x.useLayoutEffect(()=>{
    if(done||paused)return;
    const pane=stage();
    const remember=e=>{justChecked.current=false;pressed.current=e.target.closest?.('button,select,input,textarea')||null};
    pane?.addEventListener('click',remember,true);
    const listener={n,receive:action=>{
      // A missed bubble answer never advances the round. A later slider keypress starts a fresh comparison.
      justChecked.current=!action.correct&&!(slug==='social'&&n===2);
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
    if(stepSpec.running&&!info.control){
      if(explicit&&stepSpec.loading)pendingJump.current=true;
      setWhereNote(k9WhereCopy(stepSpec,null));
      warn(false);
      return;
    }
    const pane=stage();
    let cancelled=false,cleanupHighlight=null,timers=[];
    const finish=node=>{
      if(cancelled)return;
      setWhereNote(k9WhereCopy(stepSpec,node));
      warn(!node);
      if(node)cleanupHighlight=k9Highlight(node,explicit);
    };
    const needTabSwitch=!!(explicit&&!info.control&&pane&&(stepSpec.tab||stepSpec.subtab));
    let node=k9Target(pane,stepSpec,info,retry.current);
    if(!node&&!info.control&&pane&&stepSpec.query){
      const hiddenNode=k9Find(pane,stepSpec.query,true);
      if(hiddenNode&&k9OpenDetails(hiddenNode,pane)){
        node=k9Find(pane,stepSpec.query,false);
      }
    }
    if(node||!needTabSwitch){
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
          if(!found&&stepSpec.query){const hid=k9Find(pane,stepSpec.query,true);if(hid&&k9OpenDetails(hid,pane))found=k9Find(pane,stepSpec.query,false)}
          finish(found);
        },45));
      }else{
        let found=k9Target(pane,stepSpec,info,retry.current);
        if(!found&&stepSpec.query){const hid=k9Find(pane,stepSpec.query,true);if(hid&&k9OpenDetails(hid,pane))found=k9Find(pane,stepSpec.query,false)}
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
  },[info,jump,paused,done,folded,resolved.stepKey,U.settings.lang]);

  function more(){
    ask(false);fold(false);warn(false);
    update(prev=>({...prev,notice:'manual',level:Math.min(3,prev.level+1)}));
  }
  function reset(){
    ask(false);warn(false);setPeek(false);
    update(prev=>({...prev,level:0,notice:''}));
  }
  function locate(){ask(false);fold(false);request(i=>i+1)}

  const title=G(done?'Görev özeti|Mission summary':offer?'Yardım ister misin?|Need a hand?':
    level===3?'İpucu 3/3 · Benzer örnek|Hint 3/3 · Similar example':
    level===2?'İpucu 2/3 · Aracın yeri|Hint 2/3 · Tool location':
    level===1&&info.misses?'Tekrar düşün|Try again':level===1?'İpucu 1/3 · Neye bakmalı?|Hint 1/3 · What to look at':
    info.notice==='progress'?'Doğru adım|Good step':'Şimdiki adım|Current step');
  const btn=(text,click,cls='')=>h('button',{type:'button',className:cls,onClick:click},G(text));
  const hint1=info.misses?(info.why||explain||mission[3]):(current?.hint1||mission[3]);
  const level2Text=info.misses
    ?G(hint1)+' '+(whereNote||k9WhereCopy(stepSpec,null))
    :(whereNote||k9WhereCopy(stepSpec,null));
  const bubbleHeading=G(level===3?'Benzer örnek (farklı değerlerle)|Similar example (different values)':
    level===2&&!missing?'Aracın yeri|Tool location':
    info.misses?'Kontrol noktası|Check this':'Neye bakmalı?|What to look at');
  const debrief=done?k9LiveDebrief(slug,n,s,card,idx,live):null;
  const next=done?Academy.nextMission(s,n):null;
  const nextLabel=next==null
    ?G('Görev seç|Choose mission')
    :next>=Academy.coreCount
      ?G(Academy.missionLabel(next))+' ('+G('isteğe bağlı|optional')+')'
      :G('Sonraki: |Next: ')+G(Academy.missionLabel(next));
  const attention=offer||done||info.notice==='checked';
  const doneSteps=resolved.steps.slice(0,activeStep);
  const futureSteps=resolved.steps.slice(activeStep+1);
  const say=str=>typeof k7LabText==='function'?k7LabText(str):G(str);

  return h('section',{ref:box,className:'k9coach'+(done?' k9done':''),'data-level':level,'data-step':activeStep,'aria-label':G('Koda rehberi|Koda guide')},
    h('button',{type:'button',className:'k9head','aria-expanded':!folded,onClick:()=>{fold(!folded);ask(false);setPeek(false)}},
      h(Tf,{size:40,happy:done||info.notice==='progress',alt:''}),
      h('span',null,'Koda',h('small',null,title)),h('span',{'aria-hidden':true},folded?'+':'−')),
    !folded&&h(x.Fragment,null,
      h('div',{className:'k9say',role:'status','aria-atomic':true},
        offer&&h('div',{className:'k9offer'},h('strong',null,G('Birlikte bakalım mı?|Shall we take a look?')),
          h('div',{className:'k9buttons'},btn(level===3?'Yerini göster|Show me':'Yardım al|Get help',level===3?locate:more,'k9primary'),
            btn('Şimdi değil|Not now',()=>{ask(false);setPeek(false)}))),
        done&&debrief&&h('div',{className:'k9bubble k9debrief','data-source':debrief.source},
          debrief.sourceLabel&&h('span',{className:'k9srcTag'},debrief.sourceLabel),
          h('dl',null,
            h('div',null,h('dt',null,G('Ne yaptın?|What did you do?')),h('dd',null,debrief.did)),
            h('div',null,h('dt',null,G('Ne değişti?|What changed?')),h('dd',null,debrief.changed)),
            h('div',null,h('dt',null,G('Neden olabilir?|Why might that happen?')),h('dd',null,debrief.why))),
          debrief.newTrial&&h('div',{className:'k9newTrial'},
            h('b',null,G(slug==='brain'?'Yeni deneme · Şu anki denemen:|New experiment · Current attempt:':'Yeni deneme (canlı)|New experiment (live)')),
            h('span',null,debrief.newTrial,' · ',G('Kayıtlı sonucun korundu.|Your saved result is kept.'))),
          debrief.selfCheck&&h('p',{className:'k9honest k9selfCheck'},h('strong',null,G('İsteğe bağlı öz kontrol: |Optional self-check: ')),debrief.selfCheck),
          h('small',{className:'k9honest'},debrief.honestNote)),
        !done&&level>0&&h('div',{className:'k9bubble'},
          h('b',null,bubbleHeading),
          h('p',null,level===3?G(example):level===2?level2Text:G(hint1))),
        !done&&level===0&&stepSpec.running&&whereNote&&h('p',{className:'k9starter'},whereNote),
        missing&&!done&&h('p',{className:'k9missing'},G('Bu adımın aracı şu an görünmüyor veya kilitli. Görevin başlangıç ekranını veya açık paneli kontrol et.|This step’s control is currently out of view or unavailable. Check the starting screen or open panel.'))),
      !done&&h('div',{className:'k9flow',hidden:!!level},
        h('div',{className:'k9progRow'},
          h('span',{className:'k9progPill'},resolved.progress),
          resolved.goal&&h('small',{className:'k9goalHint'},G('Hedef: |Goal: '),say(resolved.goal))),
        h('ol',{className:'k9steps'},
          doneSteps.map((st,i)=>h('li',{key:st.id+'-'+i,className:'isDone'},
            h('span',{'aria-hidden':true},'✓'),
            h('div',null,h('strong',null,say(st.text))))),
          current&&h('li',{key:current.id,className:'isNow','aria-current':'step'},
            h('span',{'aria-hidden':true},activeStep+1),
            h('div',null,
              h('strong',null,G('Şimdi yap|Do now')),
              h('p',null,say(current.text))))),
        futureSteps.length>0&&h('details',{className:'k9upcoming'},
          h('summary',null,G('Sonraki adımlar|Upcoming steps'),' (',futureSteps.length,')'),
          h('ol',{className:'k9futureList'},
            futureSteps.map((st,i)=>h('li',{key:st.id+'-f'+i},
              h('span',{'aria-hidden':true},activeStep+2+i),
              h('span',null,say(st.text))))))),
      !done&&!level&&initialHint&&h('p',{className:'k9starter'},say(current?.hint1||mission[3])),
      !done&&!offer&&h('div',{className:'k9buttons'},
        level<3&&btn(level===0?'İpucu al|Get a hint':level===1?'Vurgula|Highlight':'Örnek gör|See example',more,'k9primary'),
        btn('Yerini göster|Show me',locate),
        level>0&&btn('Adımlar|Steps',reset)),
      done&&h('div',{className:'k9buttons k9doneActions'},
        typeof select==='function'&&h('button',{type:'button',className:'k9primary',onClick:()=>next==null?show('steps'):select(next)},nextLabel),
        btn('İsteğe bağlı gözlem|Optional note',()=>show('journal'))),
      (level>0||done)&&h('details',{className:'k9think'},
        h('summary',null,G(done?'Teknik açıklama ve düşünme sorusu|Technical note & reflection':'Sence neden?|Why do you think so?')),
        done&&debrief&&debrief.tech&&h('p',{className:'k9tech'},h('b',null,G('Teknik ayrıntı: |Technical note: ')),debrief.tech),
        h('p',null,G(mission[2])),group.level===2&&h('p',null,G(oF[idx].upper)),
        btn('Defterime yaz|Write in notebook',()=>show('journal')))),
    attention&&peek&&!paused&&!folded&&h('div',{className:'k9peek'},
      btn('Koda · '+title,()=>{box.current.querySelector('.k9head')?.focus({preventScroll:true});box.current.scrollIntoView({block:'center',behavior:k9Reduced()?'instant':'smooth'})}),
      h('button',{type:'button','aria-label':G('Bildirimi kapat|Dismiss notification'),onClick:()=>{setPeek(false);ask(false)}},'×')));
}
