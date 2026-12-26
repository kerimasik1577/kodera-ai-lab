// Language desk. The original model supplies TM, rN, iN, oN, sN, lN and uN.
// All presentation is derived from the same rows that the sampler consumes.
function LlmPieces({text,selected,select}){
  const h=x.createElement;
  return h(x.Fragment,null,
    h('div',{className:'pieces llParts'},TM(text).map(({v,type,at},i)=>
      h('button',{key:at,type:'button',className:'piece type'+type+(i===selected?' highlighted':''),
        'aria-pressed':i===selected,'aria-label':(i+1)+' · '+v+' · '+G(yN[type]),onClick:()=>select(i)},
        v,h('span',null,G(type===2?'Noktalama / işaret|Punctuation / symbol':yN[type])),h('sub',null,i+1)))),
    h('p',{className:'llRule'},G('Burada her rakam ve her noktalama işareti ayrı bir parça. Başka modeller aynı metni farklı bölebilir.|Here each digit and punctuation mark is a separate piece. Other models may split the same text differently.')));
}
const llColors=['#5c46c8','#087572','#c45b1f','#2461b9','#a93572','#667315','#884c10','#53647e'];
function llPrediction(model,text,size,temp){
  const result=iN(model,text,size,temp);
  // iN backs off all the way to the global unigram table. Do not pass that
  // table off as evidence for an empty or unmatched prefix.
  return result.n?result:{...result,rows:[],total:0};
}
function llSlices(pred){
  let end=0;
  return pred.rows.map((row,i)=>{
    const start=end;
    end+=row.p;
    return {row,start,end,color:llColors[i%llColors.length]};
  });
}
function LlmWheel({pred,draw,open}){
  const h=x.createElement,parts=llSlices(pred);
  if(!parts.length)return null;
  const stops=parts.map(p=>p.color+' '+100*p.start+'% '+100*p.end+'%').join(',');
  const picked=draw?.row;
  return h('div',{className:'llWheelArea'},
    h('div',{className:'llWheel',style:{background:'conic-gradient('+stops+')'},'aria-hidden':true},
      draw&&h('i',{className:'llNeedle',style:{transform:'rotate('+360*draw.u+'deg)'}}),
      h('b',null,picked?parts.findIndex(p=>p.row===picked)+1:G('Şans|Chance')),
      parts.map(({start,end},i)=>end-start>=.055&&h('span',{key:i,style:{
        left:(50+38*Math.sin((start+end)*Math.PI))+'%',top:(50-38*Math.cos((start+end)*Math.PI))+'%'}},i+1))),
    h('ol',{className:'llOdds','aria-label':G('Adaylar ve seçilme olasılıkları|Candidates and selection probabilities')},
      parts.map(({row,color},i)=>h('li',{key:i,'data-picked':row===picked,'data-prob':row.p},
        h('button',{type:'button',onClick:()=>open(row),title:G('Gerçek örnekleri gör|Inspect examples')},
          h('span',{style:{background:color}},i+1),h('b',null,row.v),h('strong',null,K(row.p,row.p<.01?3:1)),row===picked?'✓':'')))));
}
function LlmComparison({pair,model,seed,count}){
  const h=x.createElement,base=pair[0];
  const trials=pair.map(v=>{
    const pred=llPrediction(model,base.prefix,base.n,v.t);
    return {rows:pred.rows,hits:sN(pred,seed,count),t:v.t};
  });
  const diff=lN(...trials);
  return h('section',{className:'llStack llCompare',role:'status'},
    h('h3',null,G('Aynı başlangıç, iki sıcaklık|Same start, two temperatures')),
    h('small',null,'“'+base.prefix+'…” · '+count+G(' çekiliş / sıcaklık| draws per temperature')),
    h('table',null,h('thead',null,h('tr',null,h('th',null,G('Aday|Candidate')),trials.map(v=>h('th',{key:v.t},G('Sıcaklık |Temperature ')+SN(v.t))))),
      h('tbody',null,trials[0].rows.map((row,i)=>h('tr',{key:i},h('th',{scope:'row'},row.v),
        trials.map(v=>h('td',{key:v.t},K(v.rows[i].p,1),h('small',null,v.hits[i]+'/'+count))))))),
    h('small',null,G('Yüzde modelin verdiği şans. Altındaki sayı, kelimenin bu çekilişlerde kaç kez seçildiği.|The percentage is the chance assigned by the model. The count below shows how often it was drawn.')),
    h('p',null,G(diff?'Şanslar değişti. İki çekilişte aynı kelime de gelebilir. Bir kelimenin sık seçilmesi cümlenin doğru olduğunu kanıtlamaz.|The chances changed. The same word can still win twice. A frequent choice does not prove that the sentence is true.':
      'Şanslar aynı kaldı. Adaylar eşit sıklıktaysa iki pozitif sıcaklıkta da eşit şansları olur. Doğruluğu anlamak için kanıt gerekir.|The chances stayed the same. Equally frequent words stay equally likely at positive temperatures. You still need evidence to check a claim.')));
}
function lP({s,u,l,model}){
  const h=x.createElement;
  const prefix=s.text[l],size=s.n,temp=s.temp,seed=s.seed;
  const key=fN(s.examples[l],s.only?.[l]),norm=dN(prefix);
  const computed=x.useMemo(()=>llPrediction(model,prefix,size,temp),[model,prefix,size,temp]);
  const [draw,setDraw]=x.useState(null),[index,setIndex]=x.useState(0),[count,setCount]=x.useState(10);
  const [show,setShow]=x.useState(false),[inspect,open]=x.useState(null);
  const [remaining,run]=x.useState(0);
  const visible=draw?.t===temp?draw:null;
  const pred=visible?.pred||computed;
  const turns=s.turns[l],multi=pred.rows.length>1;
  const canContinue=prefix.length<480&&turns.length<32&&pred.rows.length>0;
  const equal=multi&&pred.rows.every(row=>row.count===pred.rows[0].count);
  const recent=s.draws.filter(d=>d.lang===l&&d.prefix===norm&&d.key===key&&d.n===size);
  const pair=multi&&uP(recent,l);
  const last=recent[0];
  const alternative=last?.t===temp?(temp<=1?1.7:.4):temp;
  const ready=!!(pair&&pair.some(d=>d.t===temp));

  k9UseLive('llm',1,{multi,ready,first:!!last,equal});
  function change(patch){
    run(0);setDraw(null);setShow(false);setIndex(0);u(patch);
  }
  function start(text){change({text:xN(s.text,l,text),turns:xN(s.turns,l,[])});}
  function sample(t){
    if(!pred.rows.length)return;
    run(0);
    const dist=t===temp?pred:llPrediction(model,prefix,size,t);
    const result=oN(dist,seed,index);
    const entry={lang:l,n:size,prefix:norm,key,t,token:result.row.v,p:result.row.p,u:result.u};
    const draws=multi?[entry,...s.draws.filter(d=>!(d.prefix===norm&&d.t===t&&d.lang===l&&d.key===key&&d.n===size))].slice(0,24):s.draws;
    setDraw({...result,pred:dist,t});setIndex(index+1);setShow(false);
    u({draws,temp:t},'drawToken',null,entry.token.slice(0,40));
  }
  function compare(){
    if(!ready)return;
    const [lo,hi]=pair.map(d=>d.t);
    const changed=lN(...pair.map(d=>llPrediction(model,norm,size,d.t)));
    u({repeatTest:{lo,hi,prompt:norm,n:size,count,seed,changed}},'tempTrial',1,lo+'/'+hi);
    setShow(true);
  }
  function append(row,auto,random=null,continuing=false){
    const next=cN(prefix,row.v);
    if(next.length>480||turns.length>=32){run(0);return;}
    const turn={v:row.v,p:row.p,u:random,auto,t:temp,n:size,seed,at:Date.now(),...(turns.length?{}:{start:prefix})};
    setShow(false);setDraw(null);setIndex(0);
    run(continuing&&!/[.?!…]$/.test(row.v)?remaining-1:0);
    u({turns:xN(s.turns,l,[...turns,turn]),text:xN(s.text,l,next)},auto?'drawToken':'chooseToken',null,row.v.slice(0,40));
  }
  x.useEffect(()=>{
    if(!remaining)return;
    if(!canContinue){run(0);return;}
    const timer=setTimeout(()=>{
      const next=oN(pred,seed,turns.filter(t=>t.auto).length);
      append(next.row,true,next.u,true);
    },680);
    return ()=>clearTimeout(timer);
  },[remaining,canContinue,pred,seed,turns]);
  const fallback=yM[l].find(v=>llPrediction(model,v,size,1).rows.length>1);
  const msg=!norm?'Bir başlangıç yaz veya hazır örnek seç.|Enter a start or choose a preset.':
    !pred.rows.length?'Bu başlangıcın sonu örneklerde yok. Hazır bir başlangıç seç.|No example matches the end of this start. Try a preset.':
    !multi?'Tek adayın şansı %100. Sıcaklık başka bir kelime oluşturamaz. Birkaç adaylı örneğe geç.|The only candidate has a 100% chance. Temperature cannot add a word. Try a start with several choices.':
    equal&&temp>0?'Adaylar eşit sıklıkta. Sıcaklık sıfırdan büyükken paylar eşit kalır.|The counts are equal. At positive temperatures the shares stay equal.':
    temp===0?'Sıfırda en sık aday seçilir. Eşitlikte ilk sıradaki seçilir.|At zero the most frequent candidate wins. Ties go to the first one.':
    'Büyük dilim daha çok seçim şansı demek. Bu yüzde, bilginin doğru olma ihtimali değildir.|A larger slice means a better chance of being picked. It does not measure the chance that a claim is true.';
  return h(K8Split,{className:'lexGrid llDesk'},
    h('section',{className:'panel llStack'},
      h('h3',null,G('Sırada hangi kelime var?|Which word comes next?')),
      h('input',{value:prefix,maxLength:480,'aria-label':G('Başlangıç metni|Starting text'),onChange:e=>start(e.target.value)}),
      h('small',null,G(msg)),
      !multi&&h('button',{className:'accent llReset',onClick:()=>fallback?start(fallback):change({only:xN(s.only||[false,false],l,false),text:xN(s.text,l,yM[l][0]),turns:xN(s.turns,l,[])})},
        G(fallback?'Birkaç adaylı örneği aç|Use a multi-word example':'Hazır cümleleri de kullan|Include the built-in examples')),
      h(LlmWheel,{pred,draw:visible,open}),
      h('div',{className:'llResponse',role:'status'},visible?
        h(x.Fragment,null,'“'+prefix+'” → ',h('strong',null,visible.row.v),' · '+K(visible.row.p,1),h('small',null,G('Modelin seçtiği devam. Doğru bilgi için belgeyi kontrol et.|The model’s continuation. Check a source for accuracy.'))):
        G('Her çekiliş aynı başlangıcı kullanır. Adaya dokunarak geçtiği örnekleri görebilirsin.|Each draw uses the same start. Tap a candidate to inspect examples.')),
      show&&ready&&h(LlmComparison,{pair,model,seed,count}),
      inspect&&h(aP,{model,token:inspect,lang:l,close:()=>open(null)})),
    h('aside',{className:'panel llStack'},
      h(sP,{value:prefix,l,set:start}),
      h(bd,{label:'Sıcaklık|Temperature',min:0,max:2,step:.1,value:temp,format:SN,set:t=>change({temp:t})}),
      h('small',null,G('Sıcaklık seçim şanslarını ayarlar. Düşükken sık görülen kelimeler daha çok öne çıkar.|Temperature adjusts selection chances. A low value favours frequent words.')),
      h('button',{className:!last?'accent llSample':'llSample',disabled:!pred.rows.length,onClick:()=>sample(temp)},G('Model bir kelime seçsin|Let the model pick a word')),
      last&&multi&&h('p',null,G('Son seçim|Last choice')+' · '+SN(last.t)+' → '+last.token+' ('+K(last.p,1)+')'),
      last&&multi&&h('button',{className:ready?'llSecond':'accent llSecond',onClick:()=>sample(alternative)},
        G('Diğer sıcaklıkla dene|Try another temperature')+' · '+SN(alternative)),
      ready&&h('div',{className:'llStack'},
        h('b',null,SN(pair[0].t)+' ↔ '+SN(pair[1].t)),
        h('select',{'aria-label':G('Çekiliş sayısı|Number of draws'),value:count,onChange:e=>{setCount(+e.target.value);setShow(false);}},
          [10,100,1000].map(n=>h('option',{value:n,key:n},n+G(' çekiliş| draws')))),
        h('button',{className:'accent llRun',disabled:!!remaining,onClick:compare},G('Sıcaklıkları karşılaştır|Compare temperatures'))),
      h('details',{onToggle:e=>{if(!e.currentTarget.open)run(0);}},h('summary',null,G('Cümleyi sürdür|Continue the sentence')),
        h('div',{className:'llStack'},
          h('button',{className:'llContinue',disabled:!canContinue,onClick:()=>run(remaining?0:Math.min(8,32-turns.length))},G(remaining?'Duraklat|Pause':'Model cümleyi sürdürsün|Continue automatically')),
          visible&&h('button',{disabled:!canContinue,onClick:()=>append(visible.row,true,visible.u)},G('Seçilen kelimeyi ekle|Append the selected word')),
          h(iP,{v:pred,manual:r=>append(r,false),compact:true,auto:!!remaining||!canContinue}),
          h('button',{disabled:!turns.length,onClick:()=>change({text:xN(s.text,l,turns.slice(0,-1).reduce((v,t)=>cN(v,t.v),turns[0].start)),turns:xN(s.turns,l,turns.slice(0,-1))})},G('Geri al|Undo')),
          h('button',{disabled:!turns.length,onClick:()=>start(turns[0].start)},G('Başlangıca dön|Return to start')))),
      h('details',null,h('summary',null,G('Teknik ayrıntılar|Technical details')),
        h('p',null,G('Bu n-gram modeli son metin parçalarını örneklerde arar. Çarkın dilimleri ve çekiliş aynı olasılıkları kullanır.|This n-gram model matches the last tokens against examples. Wheel sectors and draws use the same probabilities.')),
        visible&&h('p',null,G('Rastgele sayı|Random draw')+' · '+SN(visible.u,5)),
        h(bd,{label:'Bağlam penceresi|Context window',min:1,max:8,value:size,set:n=>change({n})}),
        h(bd,{label:'Başlangıç numarası|Seed',min:1,max:999,value:seed,set:v=>change({seed:v})}),
        h(cP,null))));
}

// Archive record -> sentence indices relevant to its claim. For missing facts,
// highlight the closest passage as context, never as proof of the missing fact.
const llPassages=[[1],[0],[1],[0,1],[0],[0,1],[0],[1],[1],[1,2],[0],[1],[1],[0],[1],[0,1],[1],[0],[0,1],[0]];
function LlmDocument({id,review=false}){
  const h=x.createElement,[title,text]=cM[id];
  const lines=G(text).split(/(?<=[.!?])\s+/u);
  return h('article',{className:'llDocument llStack'},
    h('div',{className:'line'},h(eP,{i:id,size:66}),h('div',null,h('small',null,CN(id)),h('h3',null,G(title))),h(ef,{text})),
    h('p',null,lines.map((line,i)=>h(review&&llPassages[id].includes(i)?'mark':'span',{key:i},line+' '))),
    review&&cM[id][6]===2&&h('small',null,G('İşaretli bölüm konuyla ilgili. İddiadaki ayrıntı burada yazmıyor.|The highlighted passage is related. It leaves out the detail in the claim.')));
}
function LlmPick({order,selected,choose,completed,questions=false}){
  const h=x.createElement;
  const title=G(questions?'Araştırma soruları|Research questions':'İddialar|Claims');
  return h('div',{className:'llStack'},
    h('div',{className:'line llChoices'},order.slice(0,3).map((id,i)=>
      h('button',{key:id,'aria-pressed':i===selected,className:i===selected?'activeTab':'',onClick:()=>choose(i)},
        (completed.includes(id)?'✓ ':'')+G(cM[id][0])))),
    h('label',null,title+' · '+order.length,
      h('select',{className:'llPick',value:selected,onChange:e=>choose(+e.target.value)},
        order.map((id,i)=>h('option',{key:id,value:i},(completed.includes(id)?'✓ ':'')+(i+1)+' · '+G(cM[id][questions?2:0]))))));
}
function vP({s,u}){
  const h=x.createElement,id=lM[s.case],card=cM[id],correct=card[6];
  const solved=[...new Set(s.verified)],done=solved.includes(id);
  const [opened,setOpen]=x.useState(done),[choice,pick]=x.useState(done?correct:null);
  const next=lM.findIndex(i=>!solved.includes(i));
  k9UseLive('llm',2,{opened,judged:choice!=null,done});
  function choose(i){
    const seen=solved.includes(lM[i]);
    setOpen(seen);pick(seen?cM[lM[i]][6]:null);u({case:i});
  }
  function judge(answer){
    if(!opened||done)return;
    pick(answer);
    const ok=answer===correct,verified=ok?[...solved,id]:solved;
    const log=[...(s.caseLog[id]||[]),answer].slice(-8);
    k9Check(s,2,ok);
    u({caseLog:{...s.caseLog,[id]:log},verified},'verdict',ok&&verified.length>=3?2:null,CN(id)+'/'+answer);
    _d(ok?1:3);
  }
  return h(K8Split,{className:'llDesk'},
    h('section',{className:'panel llStack'},
      h('div',{className:'line spread'},h('h3',null,G('İddia|Claim')+' '+(s.case+1)),
        h('b',{className:'tag',role:'status'},Math.min(3,solved.length)+'/3 '+G('farklı doğru karar|distinct correct decisions'))),
      h('div',{className:'llResponse'},h('strong',null,G(card[5])),h(ef,{text:card[5]})),
      !opened?h('button',{className:'accent llOpen',onClick:()=>setOpen(true)},G('Belgeyi aç|Open document')):
        h(LlmDocument,{id,review:choice!==null}),
      h('div',{className:'judgeBtns llJudge','data-k9-group':'ll-claim'},dM.map((label,i)=>
        h('button',{disabled:!opened||done,key:i,'aria-pressed':choice===i,
          className:choice===i?(done?'selectedTrue':'selectedFalse'):'',onClick:()=>judge(i)},G(label)))),
      choice!==null&&h('div',{className:'llResponse',role:'status'},
        h('b',null,G(done?'Doğru karar. |Correct. ':'İşaretli cümleyi tekrar oku. |Read the highlighted passage again. ')),
        G(done?card[7]:'Belge aynı bilgiyi mi veriyor, tersini mi söylüyor, yoksa ayrıntı eksik mi?|Does the text agree, say the opposite, or leave a detail out?')),
      done&&next>=0&&h('button',{className:'accent llNext',onClick:()=>choose(next)},G('Sonraki iddia|Next claim'))),
    h('aside',{className:'panel llStack'},
      h('h3',null,G('Üç farklı örnek dene|Try these three examples')),
      h('small',null,G('Bu üç belgede destek, çelişki ve yetersiz kanıt için birer örnek var.|These three documents include one example each of support, contradiction and insufficient evidence.')),
      h(LlmPick,{order:lM,selected:s.case,completed:solved,choose}),
      h('p',null,G('“Toplantı salı günü” yazıyorsa salı iddiası desteklenir. Tek toplantının cuma olduğu iddiası bununla çelişir. Saat yazmıyorsa saati bilemeyiz.|If the only meeting is on Tuesday, Tuesday is supported. Friday contradicts the text. If no time is given, the hour is unknown.')),
      h('b',null,G('Belgede yoksa kanıt yetersizdir. Belge tersini söylüyorsa çelişki vardır.|Missing information means insufficient evidence. An opposite statement means contradiction.')),
      h('details',null,h('summary',null,G('İnceleme geçmişi|Review history')),
        Object.entries(s.caseLog).map(([key,list])=>h('p',{key},G(cM[key][0])+' · '+list.map(i=>G(dM[i])).join(' → '))))));
}

function bP({s,u,l}){
  const h=x.createElement,id=uM[s.challenge],card=cM[id];
  const [free,setFree]=x.useState(false),[query,setQuery]=x.useState(G(card[3]));
  const [search,setSearch]=x.useState(null),[source,setSource]=x.useState(null),[feedback,setFeedback]=x.useState('');
  const done=!free&&s.evidence.includes(id),chosen=done?id:source;
  const hits=search===null?[]:search==='*'?cM.map((_,i)=>({i,hits:[]})):vM(search,l);
  const supported=TN(s),missing=EN(s);
  const next=uM.findIndex(i=>!s.evidence.includes(i)&&(cM[i][4]?supported<2:missing<1));
  k9UseLive('llm',3,{free,searched:search!==null,found:!!hits.length,opened:chosen!=null,done});
  function clear(){setSource(null);setSearch(null);setFeedback('');}
  function choose(i){clear();setFree(false);setQuery(G(cM[uM[i]][3]));u({challenge:i});}
  function find(value){clear();setSearch(value);}
  function verify(answer){
    if(done||free||chosen==null)return;
    const ok=chosen===id&&answer===!!card[4],type=chosen!==id?'other':ok?'ok':'judge';
    setFeedback(type);
    const evidence=ok?[...new Set([...s.evidence,id])]:s.evidence;
    const item={chosen,answer,first:s.shelf[id]?.first??ok,time:Date.now(),attempts:(s.shelf[id]?.attempts||0)+1};
    const passed=TN({evidence})>=2&&EN({evidence})>=1;
    k9Check(s,3,ok,'',type==='other'?'@.docResults button':'@.llVerify');
    u({shelf:{...s.shelf,[id]:item},evidence},'cite',ok&&passed?3:null,CN(id)+'/'+type);
    _d(ok?1:3);
  }
  return h(K8Split,{className:'llDesk'},
    h('section',{className:'panel llStack llArchive'},
      h('div',{className:'line spread'},h('h3',null,G('1. Kaynağı bul|1. Find a source')),
        h('button',{className:'llMode',onClick:()=>{clear();setQuery(free?G(card[3]):'');setFree(!free);}},
          G(free?'Araştırma soruları|Research questions':'Serbest arama|Free search'))),
      !free&&h('strong',null,G(card[2])),
      !done&&h(x.Fragment,null,
        h('form',{className:'line',onSubmit:e=>{e.preventDefault();find(query.trim());}},
          h('input',{className:'growFlex','aria-label':G('Anahtar sözcükler|Keywords'),maxLength:100,value:query,onChange:e=>{clear();setQuery(e.target.value);}}),
          h('button',{className:'accent llFind',disabled:!query.trim()},G('Ara|Search')),
          h('button',{type:'button',onClick:()=>find('*')},G('Tüm belgeler|All documents'))),
        search!==null&&(hits.length?h(yP,{results:hits,selected:chosen,choose:i=>{setSource(i);setFeedback('');}}):
          h('p',{role:'status'},G('Eşleşme yok. Daha kısa bir sözcük dene veya tüm belgeleri aç.|No match. Try a shorter word or open all documents.')))),
      !free&&h('h3',null,G('2. Cevabı doğrula|2. Verify the answer')),
      chosen===null?h('small',null,G('Arama sonuçlarından bir belge aç. Ortak kelimeler tek başına kanıt sayılmaz.|Open a search result. Shared words alone are not evidence.')):
        h(LlmDocument,{id:chosen}),
      chosen!==null&&!free&&!done&&h(x.Fragment,null,
        h('b',null,G('Sorunun cevabı bu belgede var mı?|Does this document answer the question?')),
        h('div',{className:'line llVerify','data-k9-group':'ll-proof'},
          h('button',{onClick:()=>verify(true)},G('Kanıt buldum|I found evidence')),
          h('button',{onClick:()=>verify(false)},G('Bilgi yetersiz|Not enough information')))),
      !done&&feedback&&h('p',{role:'status'},G(feedback==='other'?'Bu belge farklı bir konuyla ilgili. Sorunun konusundaki belgeyi aç.|This source is about something else. Open a document on the question’s topic.':
        'Sorulan gün, sayı veya yer belgede gerçekten yazıyor mu? Tekrar dene.|Is the requested detail in the document? Read it again.')),
      done&&h('div',{className:'llResponse',role:'status'},h('strong',null,G(card[4]||'Belgede bu bilgi yok. Tahmin etmek yerine eksik olduğunu belirt.|The document does not say. Point out what is missing.')),
        h('small',null,CN(id)+' · '+G(card[0]))),
      done&&next>=0&&h('button',{className:'accent llNext',onClick:()=>choose(next)},G('Sonraki soru|Next question'))),
    h('aside',{className:'panel llStack'},
      h('div',{className:'llCounters',role:'status'},
        h('b',null,Math.min(2,supported)+'/2 '+G('Destekli yanıt|Supported answers')),
        h('b',null,Math.min(1,missing)+'/1 '+G('Yetersiz kanıt|Insufficient evidence'))),
      h(LlmPick,{order:uM,selected:s.challenge,completed:s.evidence,questions:true,choose}),
      h('p',null,h('b',null,'RAG · '),G('Cevap verirken bulunan belgelerden yararlanma|Using retrieved documents to answer a question')),
      h('small',null,G('Arama benzer kelimeleri bulur. Belgeyi okuyup cevabı destekleyip desteklemediğine sen karar ver.|Search finds similar words. Read the source and decide whether it supports an answer.'))));
}

function dP({s,u,l,model}){
  const h=x.createElement;
  const [text,setText]=x.useState(yM[l][0]),[a,setA]=x.useState(1),[b,setB]=x.useState(4);
  const [checked,setChecked]=x.useState(false),[inspect,open]=x.useState(null);
  const preds=[a,b].map(n=>llPrediction(model,text,n,1)),[short,long]=preds;
  const valid=short.n>0&&long.n>0,changed=valid&&lN(short,long);
  const pass=a<b&&changed;
  const example=yM[l].find(v=>{
    const first=llPrediction(model,v,1,1),last=llPrediction(model,v,4,1);
    return first.n&&last.n&&lN(first,last);
  });
  const hint=!text.trim()?'Metin boş. Hazır bir başlangıç seç veya birkaç kelime yaz.|The text is empty. Pick a start or enter a few words.':
    !valid?'Son parça örneklerde bulunamadı. Bu metne bağlı bir aday yok.|The last piece was not found in the examples. No candidate matches this text.':
    a>=b?'A penceresi B’den kısa olmalı. A için 1, B için 4 dene.|Window A should be shorter than B. Try 1 and 4.':
    short.n===long.n?'İki pencere de aynı son parçaları kullandı. Daha uzun bir başlangıç dene.|Both windows matched the same ending. Try a longer start.':
    !changed?'Ek kelimeler aynı adayları aynı oranlarda verdi. Başka bir başlangıç dene.|The extra words led to the same proportions. Try another start.':
    short.rows[0].v===long.rows[0].v?'İlk aday aynı kaldı. Diğer adayların veya yüzdelerinin nasıl değiştiğine bak.|The leading candidate stayed the same. Compare the other words and their percentages.':
    'En güçlü aday değişti. Uzun pencere hangi ek ipuçlarını kullandı?|The top candidate changed. What additional clues did the longer window use?';
  function reset(){
    setChecked(false);setA(1);setB(4);setText(example||yM[l][0]);
    if(!example)u({only:xN(s.only||[false,false],l,false)});
  }
  function compare(){
    setChecked(true);
    if(!valid)return;
    const trial={prompt:text,a,b,from:short.rows[0].v,to:long.rows[0].v,changed,pa:short.rows[0].p,pb:long.rows[0].p};
    u({windowTest:trial},'windowTest',pass?4:null,a+'→'+b);
  }
  k9UseLive('llm',4,{valid,ordered:a<b,retry:checked&&!pass});
  return h('section',{className:'panel contextLab llStack'},
    h('div',{className:'line spread'},h('h3',null,G('Aynı metin, iki pencere|One text, two windows')),
      h(sP,{value:text,l,set:v=>{setChecked(false);setText(v);}})),
    h('input',{'aria-label':G('Ortak başlangıç|Shared start'),value:text,maxLength:240,onChange:e=>{setChecked(false);setText(e.target.value);}}),
    h('small',null,G('Üstü çizili parçalar tahmin için kullanılmadı. Model, örneklerde bulabildiği en uzun son bölümü kullanır.|Crossed-out pieces were not used. The model uses the longest ending it can match.')),
    h('div',{className:'llWindows'},preds.map((pred,i)=>h('section',{key:i,className:'box llStack'},
      h(bd,{label:i?'B · Uzun pencere|B · Long window':'A · Kısa pencere|A · Short window',min:1,max:8,value:i?b:a,
        set:n=>{setChecked(false);(i?setB:setA)(n);}}),
      h(nP,{text,n:pred.n,limit:true}),
      h('small',null,pred.n+G(' parça kullanıldı| pieces used')+' · '+pred.rows.length+G(' aday| candidates')),
      pred.n>0&&h(iP,{v:pred,open,amount:4,compact:true})))),
    h('button',{className:'accent llWindowsRun',disabled:!valid,onClick:compare},G('Pencereleri karşılaştır|Compare windows')),
    (!pass||checked)&&h('div',{className:'llResponse',role:'status'},G(hint),' ',
      !pass&&h('button',{className:'llReset',onClick:reset},G(example?'Başka bir örnekle dene|Try a working example':'Hazır cümleleri de kullan|Include built-in examples'))),
    inspect&&h(aP,{model,token:inspect,lang:l,close:()=>open(null)}));
}

function llCustomWords(model,prompt,size){
  const pred=llPrediction(model,prompt,size,1);
  const original=rN('',model.lang);
  const fresh=pred.rows.filter(row=>row.from.some(([doc])=>model.docs[doc].custom)&&!original.dict.has(eN(row.v,model.lang)));
  const prefix=EM(prompt).map(t=>eN(t,model.lang));
  const matches=model.docs.filter(d=>d.custom&&d.low.length>prefix.length&&prefix.every((v,i)=>d.low[i]===v));
  const shared=prefix.length>0&&matches.length>=2;
  const novel=matches.some(d=>!original.dict.has(d.low[prefix.length]));
  return {pred,fresh,shared,pass:shared&&novel&&!!pred.n&&uN(model,pred)};
}
function fP({s,u,l,model}){
  const h=x.createElement;
  const [text,setText]=x.useState(s.exampleDraft?.[l]??s.examples[l]);
  const [prompt,setPrompt]=x.useState(s.customPrompt?.[l]||'');
  const [only,setOnly]=x.useState(!!s.only?.[l]),[checked,setChecked]=x.useState(false);
  const [before,setBefore]=x.useState(null);
  const starter=yM[l][1],sample=l?'The robot found a starship.\nThe robot found a submarine.':'Robot bugün bir zeplin buldu.\nRobot bugün bir denizaltı buldu.';
  const lines=tN(text),dirty=text!==s.examples[l]||only!==!!s.only?.[l];
  const empty=!text.trim(),canUpdate=dirty&&(lines.length>=2||empty&&!only&&!!s.examples[l]);
  const baseline=dirty?model:before||rN('',l);
  const prior=llPrediction(baseline,prompt,s.n,1);
  const {pred,fresh,shared,pass}=llCustomWords(model,prompt,s.n);
  const additions=new Set(fresh.map(r=>eN(r.v,l)));
  const old=new Set(prior.rows.map(r=>eN(r.v,l)));
  function edit(value,head){
    setText(value);setPrompt(head);setChecked(false);
    u({exampleDraft:xN(s.exampleDraft||['',''],l,value),customPrompt:xN(s.customPrompt||['',''],l,head)});
  }
  function update(){
    if(!canUpdate)return;
    setBefore(model);setChecked(false);
    u({examples:xN(s.examples,l,text),only:xN(s.only||[false,false],l,only),turns:xN(s.turns,l,[]),draftClear:true},'newCorpus',null,''+lines.length);
  }
  function check(){
    if(!prompt.trim()||dirty)return;
    setChecked(true);
    u({lastCustom:{n:model.added.length,novel:pass}},'customTest',pass?5:null);
  }
  function list(rows,after){
    if(!rows.length)return h('small',null,G('Eşleşen aday yok.|No matching candidate.'));
    return h('div',{className:'llWordList'},rows.map(row=>{
      const word=eN(row.v,l),novel=after&&additions.has(word)&&!old.has(word);
      return h('span',{key:word,className:novel?'llNew':''},novel?G('★ Yeni · |★ New · '):'',row.v,' · ',K(row.p,1));
    }));
  }
  k9UseLive('llm',5,{dirty,lines:lines.length,prompt:!!prompt.trim(),shared,checked});
  return h(K8Split,{className:'llDesk corpusEditor'},
    h('section',{className:'panel llStack'},
      h('div',{className:'line spread'},h('h3',null,G('Örnek cümle koleksiyonum|My example sentences')),
        h('button',{className:'llFill',onClick:()=>edit(sample,starter)},G('Örneği doldur|Use example'))),
      h('small',null,G('Her satıra aynı sözlerle başlayan bir cümle yaz. Hayalî örnekler kullan. Kişisel bilgi yazma.|Start each line with the same words. Use fictional examples. Leave out personal information.')),
      h('textarea',{'aria-label':G('Örnek cümleler|Example sentences'),rows:4,maxLength:1800,value:text,placeholder:sample,onChange:e=>edit(e.target.value,prompt)}),
      h('div',{className:'line spread'},h('b',null,lines.length+G(' cümle| sentences')),
        h('button',{onClick:()=>{setOnly(false);edit('','');}},G('Temizle|Clear'))),
      h('label',null,h('input',{type:'checkbox',checked:only,onChange:e=>{setOnly(e.target.checked);setChecked(false);}}),' ',G('Yalnızca benim cümlelerim|Only my sentences')),
      h('button',{className:'accent llUpdate',disabled:!canUpdate,onClick:update},G('Koleksiyonu güncelle|Update collection')),
      h('small',null,G('Güncelleme, sözcük üretme ve bağlam deneylerinde kullanılan örnekleri değiştirir.|Updates change the examples used for generation and context.'))),
    h('aside',{className:'panel llStack'},
      h('label',null,G('Ortak başlangıç|Shared start'),h('input',{className:'llPrefix',maxLength:150,value:prompt,placeholder:starter,onChange:e=>edit(text,e.target.value)})),
      prompt.trim()&&h(x.Fragment,null,
        h('b',null,G(before||dirty?'Güncellemeden önce|Before update':'Hazır örneklerde|Built-in examples')),list(prior.rows,false),
        !dirty&&model.added.length>0&&h(x.Fragment,null,h('b',null,G('Güncellemeden sonra|After update')),list(pred.rows,true))),
      h('button',{className:'accent llCustom',disabled:dirty||!prompt.trim()||model.added.length<2,onClick:check},G('Yeni sözcük ara|Look for a new word')),
      h('div',{className:'llResponse',role:'status'},G(lines.length<2?'Aynı başlangıçla iki cümle yaz veya örneği doldur.|Write two sentences sharing a start or use the example.':
        dirty?'Önce koleksiyonu güncelle.|Update the collection first.':
        !prompt.trim()||checked&&!shared?'İki cümlenin başında ortak olan kelimeleri yaz.|Enter the words at the start of both sentences.':
        !checked?'Önceki adaylarla karşılaştır ve aramayı çalıştır.|Compare the candidates and run the check.':
        pass?'Yeni bir aday buldun. Model bu kelimeyi örneğinden öğrendi. Cümlenin doğru olduğunu kontrol etmedi.|New candidate found. The model learned the word from your example without checking the claim.':
        'Hazır örneklerde olmayan bir kelimeyi ortak başlangıcın hemen arkasına ekle.|Add a word absent from the built-in examples just after the shared start.')),
      checked&&pass&&h('button',{onClick:()=>u({text:xN(s.text,l,prompt),turns:xN(s.turns,l,[]),page:1,mission:1})},G('Üretimde dene|Try in Generate'))));
}
