// Model Studio uses the original model, splits and saved runs. The two-card
// warm-up only reads existing pictures and stores only its dismiss preference.
function trainingIntroSample(){
  return ym(1).find(i=>i%4===0&&mm(i)===0&&i!==Ch(0));
}
function trainingIntroDefaultOpen(s){
  if(!s||s.introDone)return false;
  if(typeof gf==='function'&&gf(s,0))return false;
  if((s.stage??0)!==0)return false;
  if(Array.isArray(s.tests)&&s.tests.length>0)return false;
  if(Array.isArray(s.runs)&&s.runs.some(r=>r.pack===0&&ah(r)))return false;
  return true;
}
function TrainingIntro({state:s,update,intro,setIntro}) {
  const h=x.createElement;
  const sample=trainingIntroSample();
  const answer=intro?.answer??null;
  const replay=!!intro?.replay;
  const correct=answer!=null&&answer===sample%4;
  const setAnswer=v=>setIntro(prev=>({...prev,answer:v}));
  const groupRef=x.useRef(null);
  function card(i,caption){
    return h('div',{className:'trCard','data-object':i},
      h(tI,{i,size:58}),h('small',null,caption),h('b',null,xF(i)));
  }
  function closeIntro(ev){
    const root=ev.currentTarget.closest('.recycle');
    const heading=s.stage===0?root?.querySelector('.dataRows h3'):null;
    setIntro({replay:false,answer:null});
    if(!s.introDone)update({introDone:true});
    if(heading){
      heading.tabIndex=-1;
      heading.focus({preventScroll:true});
      heading.scrollIntoView?.({block:'center'});
    }
  }
  function retry(){
    setAnswer(null);
    groupRef.current?.focus({preventScroll:true});
  }
  const hasWork=s.stage>0||(s.runs||[]).some(r=>r.pack===0&&ah(r))||(s.tests||[]).length>0;
  const continueLabel=replay&&hasWork
    ?'Gösterimi kapat|Close demo'
    :'Dört malzemeyle devam et|Continue with four materials';
  return h('section',{className:'trIntro','aria-label':G('Puansız gösterim|Unscored demo')},
    h('div',{className:'line spread'},
      h('b',null,G('Önce iki malzeme|Start with two materials')),
      h('span',{className:'tag'},G('Puansız gösterim · 0 XP|Unscored demo · 0 XP'))),
    h('p',null,G('Eğitimde malzeme etiketini görürsün. Testte yeni nesnenin etiketi saklanır; model bunu tahmin eder.|Training shows the material label. Testing hides the label of a new item so the model must predict it.')),
    h('div',{ref:groupRef,className:'trDemoGroup','data-k9-group':'tr-intro',tabIndex:-1},
      h('div',{className:'trDemo'},
        ...[0,1].map(i=>card(i,G('Eğitim · |Training · ')+G(J[i]))),
        card(sample,G('Yeni test · ?|New test · ?'))),
      h('b',null,G('Yeni şişeyi hangi kutuya koyarsın?|Which bin would you put the new bottle in?')),
      h('div',{className:'line'},...[0,1].map(i=>h('button',{type:'button','aria-pressed':answer===i,
        onClick:()=>setAnswer(i)},G(J[i]))))),
    h('div',{role:'status',className:'trIntroFeedback'},
      answer!=null&&h('span',null,G(correct
        ?'✓ Doğru. Yeni şişe plastik. Eğitimde etiketli örneklerden öğreniriz; testte etiketsiz yeni nesneyi ayırırız.|✓ Correct. The new bottle is plastic. Training uses labelled examples; testing asks us to sort an unseen item without its label.'
        :'Tekrar bak. Yeni şişe plastik; eğitimdeki şişeden farklı görünse de aynı malzemeden. Eğitimde etiket görünür, testte yeni nesnenin etiketi saklanır.|Look again. The new bottle is plastic—even though it differs from the training example, it is the same material. Training shows labels; testing hides the label.')),
      answer!=null&&h('button',{type:'button',className:'textAction','data-tr':'retry',onClick:retry},G('Yeniden dene|Try again'))),
    h('div',{className:'line trIntroActions'},
      h('button',{type:'button',className:'accent','data-tr':'desk',onClick:closeIntro},G(continueLabel)),
      !replay&&h('button',{type:'button',className:'textAction','data-tr':'skip',onClick:closeIntro},G('Gösterimi atla|Skip demo'))));
}

function trainingCount(tests,id){
  return new Set(tests.filter(t=>t.v===id).map(t=>t.i)).size;
}
function TrainingSteps({state:s,model:m,ready=true,intro,setIntro,introOpen=false}){
  const h=x.createElement;
  const hasBalRun=(s.runs||[]).some(r=>r.pack===0&&ah(r));
  const count=m&&m.pack===0&&ah(m)?trainingCount(s.tests,m.id):0;
  const sample=trainingIntroSample();
  const introAnswer=intro?.answer??null;
  const introCorrect=introAnswer!=null&&introAnswer===sample%4;
  const introReplay=!!intro?.replay;
  const replayBtn=x.useRef(null);
  const wasIntroOpen=x.useRef(introOpen);
  x.useEffect(()=>{
    if(wasIntroOpen.current&&!introOpen&&s.stage!==0&&(!document.activeElement||document.activeElement===document.body)){
      replayBtn.current?.focus({preventScroll:true});
    }
    wasIntroOpen.current=introOpen;
  },[introOpen,s.stage]);
  x.useEffect(()=>()=>{setIntro?.({replay:false,answer:null})},[]);
  k9UseLive('training',0,{ready:!!ready,introOpen:!!introOpen,introAnswer,introCorrect,introReplay});
  const subtitle=introOpen
    ?'Eğitimde etiketi görürsün, testte yeni nesnenin etiketi saklanır. Hazırsan gösterimi atlayabilirsin.|Training shows labels; testing hides the label of a new item. Skip anytime if ready.'
    :!hasBalRun&&s.stage===0
      ?'Dört malzemenin örneklerine bak. Hazır olduğunda Modeli eğit’i aç.|Look at the four materials’ examples. Open Train model when ready.'
      :!hasBalRun&&s.stage===1
        ?'Eğitimi başlat ve doğruluk ile hatanın nasıl değiştiğini izle.|Start training and watch accuracy and error change.'
        :hasBalRun&&s.stage!==2
          ?'Model hazır. Üç farklı yeni nesneyi sınamak için Test bandı’nı aç.|Model ready. Open Test belt to test three different new items.'
          :'Yeni nesneler eğitimde kullanılmadı. Aynı nesne yalnız bir kez sayılır.|These objects were left out of training. Each item counts once.';
  return h('div',{className:'trSteps',role:'status'},
    h('b',null,G(introOpen?'Puansız gösterim · İki malzeme|Unscored demo · Two materials':'Örnekleri incele → Modeli eğit → Test bandı|Review examples → Train model → Test belt')),
    h('span',{className:'tag','data-tr':'count'},Math.min(3,count)+'/3 '+G('farklı nesne|different items')),
    !introOpen&&ready&&setIntro&&h('button',{ref:replayBtn,type:'button',className:'textAction','data-tr':'replay',
      onClick:()=>setIntro({replay:true,answer:null})},G('Gösterimi yeniden göster|Replay demo')),
    h('small',null,G(subtitle)));
}

function trainingBaseline(s){
  const expected=th(wm(1,s.packSize||32));
  const originals=(s.runs||[]).filter(r=>r.pack===1&&th(r.data)===expected);
  return originals.find(r=>nh(r)===nh(s))||originals[0];
}
function trainingCorrected(before,id,label){
  return before&&label===id%4&&before.data.some(([i,v])=>i===id&&v!==label);
}
function TrainingAudit({state:s,update,stage}){
  const h=x.createElement,old=trainingBaseline(s);
  if(s.pack!==1)return h('small',null,G('Veri masasında Hatalı paketi seç.|Choose the Noisy pack at the data desk.'));
  if(!old)return h('div',{className:'trNote'},G('Önce Hatalı paketi olduğu gibi eğit. Sonra Etiket kontrolü açılır.|Train the Noisy set as it is first. Then you can check labels.'));
  const matches=nh(old)===nh(s);
  const clean=th(s.data)===th(wm(0,s.packSize||32));
  const latest=clean&&s.runs.find(m=>m.id>old.id&&m.pack===1&&rh(m)===rh(s));
  const fixed=s.data.filter(([i,y])=>trainingCorrected(old,i,y)).length;
  const ids=ym(1);
  return h('div',{className:'trNote','data-tr':'audit',role:'status'},
    h('b',null,'V'+old.id+' · '+G('Hatalı etiketler|Wrong labels')+' · '+K(old.test.acc,1)),
    h('span',null,G('Düzeltilen kartlar|Cards corrected')+' · '+fixed+'/'+eh(old.data).length),
    h('small',null,G(matches?'Aynı ayarlar|Same settings':'⚠ Ayarlar değişti|⚠ Settings changed')+' · '+
      G(bm[old.source])+' · '+G(gm[old.kind])+' · '+old.epochs+G(' tur| epochs')+' · '+
      G('Hız |Rate ')+wF(old.rate)+(old.kind?' · '+old.units+G(' nöron| neurons'):'')),
    h('small',null,G('Aynı test nesneleri|Same test items')+' · '+ids.length+' (#'+SF(ids[0])+'–#'+SF(ids.at(-1))+')'),
    !matches&&h('button',{type:'button',onClick:()=>update({source:old.source,kind:old.kind,epochs:old.epochs,rate:old.rate,units:old.units})},
      G('İlk ayarları geri getir|Restore original settings')),
    latest&&matches?h('b',null,'V'+latest.id+' · '+G('Düzeltilmiş etiketler|Corrected labels')+' · '+K(latest.test.acc,1)):
      !clean&&s.stage===1&&!s.training&&h('button',{type:'button',onClick:()=>stage(0)},G('Etiketleri düzeltmeye git|Go to label check')));
}

function TrainingMaterials({data}){
  const h=x.createElement;
  return h('div',{className:'trMaterials',role:'status'},...J.map((name,i)=>{
    const row=data.find(([id,v,added])=>added&&id%4===i&&v===i);
    return h('div',{'data-filled':!!row},h('b',null,G(name)),
      h('small',null,row?'✓ #'+SF(row[0]):G('□ Ekle|□ Add')));
  }));
}
function trainingCell(actual,predicted){
  const names=J.map(name=>G(name).toLocaleLowerCase(U.settings.lang?'en':'tr'));
  const right=actual===predicted;
  const real=['plastikti','metaldi','kağıttı','camdı'][actual];
  return G((right?'✓ Doğru. ':'Hata. ')+'Gerçekte '+real+', robot '+names[predicted]+' dedi.|'+
    (right?'✓ Correct. ':'Error. ')+'It was '+names[actual]+'. The robot said '+names[predicted]+'.');
}

function TrainingInputs({state:s}){
  const [pos,setPos]=x.useState(0),h=x.createElement;
  const i=ym(1)[pos];
  return h('div',{className:'trNote trInputs'},
    h('div',{className:'line spread'},h(tI,{i,size:64}),h('b',null,xF(i)+' #'+SF(i)),
      h('button',{type:'button',onClick:()=>setPos((pos+1)%ym(1).length)},G('Başka nesne|Another item'))),
    h('div',{className:'trViews'},...[1,0].map(source=>h('div',{'data-object':i},
      h('b',null,(s.source===source?'✓ ':'')+G(bm[source])),
      h(nI,{i,source})))),
    h('small',null,G('Siluet dış şekli gösterir. Sensör dört özellik ölçer. Aynı örneklerde yalnız girdiyi değiştir.|The silhouette shows shape. Sensors measure four features. Use the same items and change only the input.')));
}
function TrainingComparison({left,right,mission}){
  const h=x.createElement,models=[left,right];
  const balance=mission===2;
  const label=m=>!balance?G(bm[m.source]):m.pack===1&&ah(m)?
    G('Düzeltilmiş · Dengeli|Corrected · Balanced'):G(yf[m.pack]);
  const ok=balance?oh(left,right):sh(left,right);
  const stats=models.map(r=>xh(r));
  const score=(a,total)=>total?a+'/'+total:'—';
  function rowCounts(){
    return h('small',null,G('Eğitimde plastik, metal, kağıt, cam|Training items in plastic, metal, paper, glass order')+
      ' · '+models.map((m,i)=>(i?'B ':'A ')+Em(m.data).join(' / ')).join(' · '));
  }
  const row=(label,values)=>h('tr',null,h('th',{scope:'row'},label),...values.map(v=>h('td',null,v)));
  return h('div',{className:'trNote','data-tr':'comparison',role:'status'},
    h('table',null,
      h('thead',null,h('tr',null,h('th',{scope:'col'},G('Doğru / toplam|Correct / total')),
        ...models.map((m,i)=>h('th',{scope:'col'},(i?'B':'A')+' · V'+m.id,h('br'),label(m))))),
      h('tbody',null,
        row(G('Genel|Overall'),stats.map(m=>score(m.right,m.size)+' · '+K(m.acc,1))),
        ...J.map((name,i)=>row(G(name),stats.map(m=>score(m.cm[i][i],m.cm[i].reduce((a,b)=>a+b,0))))))),
    !ok&&h('b',{'data-tr':'warning'},G(balance?
      '⚠ Bir Dengesiz ve bir Dengeli sürüm seç. Toplam örnek sayısı ve ayarlar aynı kalsın.|⚠ Pick Imbalanced and Balanced versions with the same size and settings.':
      '⚠ Girdi tek fark olmalı. Aynı eğitim örnekleri, etiketler ve ayarlarla Siluet ve Sensör sürümlerini seç.|⚠ Only the input should change. Select Silhouette and Sensors with identical items, labels and settings.')),
    balance&&rowCounts(),
    h('small',null,G(balance?
      'Eşit sayıda örnek her zaman daha yüksek puan getirmez. Hangi malzemede sonuç değişti?|Equal class sizes do not guarantee a higher score. Which material changed?':
      'İki model de aynı test nesnelerini gördü. Hangi malzemede daha çok doğru var?|Both models saw the same test items. Which material has more correct predictions?')));
}

function TrainingLinks({layers,features,name,select,current}){
  const h=x.createElement,links=[];
  layers.forEach((layer,t)=>layer.forEach((weights,r)=>{
    const size=features[t].length;
    for(let slot=0;slot<Math.min(size,8);slot++){
      const i=size>8?Math.round(slot*(size-1)/7):slot;
      links.push({id:[t,i,r].join(','),label:name(t,i)+' → '+name(t+1,r)+' · '+wF(weights[i],3)});
    }
  }));
  return h('label',{className:'trNote'},G('Duraklatıldı. Kesik çizgilerden birini veya listeden bir bağlantı seç.|Paused. Choose a dashed line or pick a link from the list.'),
    h('select',{'data-tr':'links',value:current?current.slice(0,3).join(','):'',
      onChange:ev=>select(...ev.target.value.split(',').map(Number))},
      h('option',{disabled:true,value:''},G('Bağlantı seç|Choose a link')),
      ...links.map(item=>h('option',{value:item.id},item.label))));
}

function TrainingDetails({fold,label,children}){
  const h=x.createElement;
  return fold?h('details',{className:'trDetails'},h('summary',null,G(label)),children):children;
}
