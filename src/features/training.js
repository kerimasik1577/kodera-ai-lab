// Model Studio uses the original model, splits and saved runs. The two-card
// warm-up only reads existing pictures and keeps its choice in component state.
function TrainingIntro({state:s,choose}) {
  const h=x.createElement,[answer,setAnswer]=x.useState(null);
  const sample=ym(1).find(i=>i%4===0&&mm(i)===0&&i!==Ch(0));
  const [finished,finish]=x.useState(false);
  if(finished)return h('button',{type:'button',className:'textAction',onClick:()=>{finish(false);setAnswer(null)}},G('Gösterimi tekrar izle|Replay demo'));
  const ready=s.pack===0&&ah(s);
  function card(i,caption){
    return h('div',{className:'trCard','data-object':i},
      h(tI,{i,size:58}),h('small',null,caption),h('b',null,xF(i)));
  }
  return h('div',{className:'trIntro'},
    h('div',{className:'line spread'},h('b',null,G('Önce iki malzeme|Start with two materials')),
      h('span',{className:'tag'},G('Puansız gösterim|Unscored demo'))),
    h('p',null,G('Eğitimde etiketi gösteririz. Testte yeni nesnenin etiketini saklarız.|Training shows the label. Testing hides the label of a new item.')),
    h('div',{className:'trDemo'},
      ...[0,1].map(i=>card(i,G('Eğitim · |Training · ')+G(J[i]))),
      card(sample,G('Yeni test · ?|New test · ?'))),
    h('b',null,G('Yeni nesne hangi kutuya gider?|Which bin fits the new item?')),
    h('div',{className:'line'},...[0,1].map(i=>h('button',{type:'button','aria-pressed':answer===i,
      onClick:()=>setAnswer(i)},G(J[i])))),
    h('div',{role:'status'},answer!=null&&G(answer===sample%4?
      '✓ Doğru. Yeni nesne plastik. Şimdi dört malzemeyle çalış.|✓ Correct. The new item is plastic. Now use four materials.':
      'Tekrar bak. Yeni nesne plastik. Eğitimdeki örnekten farklı.|Look again. This new bottle is plastic. It differs from the training example.')),
    h('button',{type:'button',className:'accent','data-tr':'desk',onClick:ev=>{
      if(!ready)choose(0);
      else {
        const heading=ev.currentTarget.closest('.dataRows').querySelector('h3');
        finish(true);
        heading.tabIndex=-1;
        heading.focus();
        heading.scrollIntoView({block:'center'});
      }
    }},G('Dört sınıflı Dengeli pakete geç|Go to the four-class Balanced set')));
}

function trainingCount(tests,id){
  return new Set(tests.filter(t=>t.v===id).map(t=>t.i)).size;
}
function TrainingSteps({state:s,model:m}){
  const h=x.createElement;
  const count=m&&m.pack===0&&ah(m)?trainingCount(s.tests,m.id):0;
  return h('div',{className:'trSteps',role:'status'},
    h('b',null,G('Örnekleri incele → Modeli eğit → Test bandı|Review examples → Train model → Test belt')),
    h('span',{className:'tag','data-tr':'count'},Math.min(3,count)+'/3 '+G('farklı nesne|different items')),
    h('small',null,G(s.stage===2?'Yeni nesneler eğitimde kullanılmadı. Aynı nesne yalnız bir kez sayılır.|These objects were left out of training. Each item counts once.':
      'Eğitimde dört malzemenin etiketli örneklerini kullan. Sonra üç yeni nesneyi sına.|Train on labelled examples of four materials. Then test three new items.')));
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
