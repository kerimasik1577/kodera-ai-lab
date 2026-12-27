function k13Signals(t,c){
  return t.signals.filter((_,i)=>c.mask&(1<<i)).map(v=>G(v)).join(', ');
}
function k13Rule(t,c){
  return k13Signals(t,c)+' · '+G('Eşik|Threshold')+' '+c.limit+'/'+k13Count(c.mask);
}
function k13Score(t,c){
  const r=k13Trial(t,c);
  return r.right+'/8 '+G('doğru|correct')+' · '+r.extra+' '+G('gereksiz işlem|false positives')+' · '+r.miss+' '+G('kaçan|missed');
}
function K13Icon({t}){
  return x.createElement('svg',{viewBox:'0 0 24 24','aria-hidden':true,fill:'none',stroke:'currentColor',
    strokeWidth:1.7,strokeLinecap:'round',strokeLinejoin:'round',width:30,height:30},x.createElement('path',{d:t.icon}));
}
function K13Results({t,c,compare}){
  const h=x.createElement,r=k13Trial(t,c),base=compare&&k13Trial(t,compare);
  const status=v=>G(v.ok?'✓ Doğru|✓ Correct':v.yes?'Fazladan|Extra':'Kaçtı|Missed');
  const yn=v=>G(v?'Evet|Yes':'Hayır|No');
  return h('div',{className:'k13results'},
    h('strong',{role:'status'},k13Score(t,c)),
    h('p',null,G('Karar|Decision'),' · ',G(t.action)),
    h('div',{className:'k13table',tabIndex:0,role:'region','aria-label':G('Sekiz test örneği|Eight test cases')},
      h('table',null,h('thead',null,h('tr',null,...['#|#','Görülen işaretler|Observed signals','Gerekli mi?|Needed?',
        ...(base?['A kararı|A decision']:[]),base?'B kararı|B decision':'Kararım|My decision',base?'B sonucu|B result':'Sonuç|Result'].map(v=>h('th',{key:v,scope:'col'},G(v))))),
        h('tbody',null,r.rows.map(v=>h('tr',{key:v.id,className:v.ok?'':'k13error'},
          h('th',{scope:'row'},v.id+1),
          h('td',null,k13Signals(t,{mask:v.id})||G('Yok|None')),
          h('td',null,yn(v.actual)),base&&h('td',null,yn(base.rows[v.id].yes)),
          h('td',null,yn(v.yes),' (',v.count,')'),h('td',null,status(v))))))),
    h('p',{className:'k13muted'},G('Parantezde, modelin seçtiğin işaretlerden kaçını gördüğü yazıyor. Gereksiz bir işlem fazladan karardır. Gereken işlemi yapmazsan bir örnek kaçar.|Parentheses count the selected signals found. An extra is an unnecessary action. A miss is a needed action not taken.')));
}
function K13Model({t,c,set,signals=true,threshold=true}){
  const h=x.createElement,n=k13Count(c.mask);
  return h('div',{className:'k13model'},
    signals&&h('fieldset',null,h('legend',null,G('En az iki veri seç.|Select at least two signals.')),
      h('div',{className:'k13options'},...t.signals.map((v,i)=>h('label',{key:i},
        h('input',{type:'checkbox',checked:!!(c.mask&(1<<i)),onChange:()=>{
          const mask=c.mask^(1<<i);
          set({mask,limit:Math.min(c.limit,k13Count(mask))});
        }}),G(v))))),
    threshold&&h('fieldset',null,h('legend',null,G('Karar için en az kaç işaret gerekli?|How many signals must be present to act?')),
      h('div',{className:'k13options'},...[1,2,3].slice(0,n).map(v=>h('button',{type:'button',key:v,disabled:n<2,
        'aria-pressed':c.limit===v,onClick:()=>set({limit:v})},v+' / '+n))),
      c.limit>0&&n>=2&&h('p',{className:'k13rule'},G('En az |At least '),c.limit,G(' işaret varsa → | signals → '),G(t.action))));
}
function K13Final({s,u,go}){
  const h=x.createElement,book=s.final13||{},t=k13Topics.find(v=>v.id===book.active);
  const d=k13Draft(book.drafts?.[t?.id]);
  const check=t?k13Checks(t,d):[];
  const incomplete=check.findIndex(ok=>!ok);
  const step=t?Math.min(d.step,incomplete<0?6:incomplete):0;
  const [practice,toggle]=x.useState(false);
  const [dialog,open]=x.useState('');
  const [sampleKey,setSampleKey]=x.useState('');
  const head=x.useRef(null),jump=x.useRef(false);
  x.useLayoutEffect(()=>{
    if(!jump.current)return;
    jump.current=false;
    head.current?.focus({preventScroll:true});
    head.current?.scrollIntoView({block:'start',behavior:'instant'});
  },[step,t?.id,practice]);
  const btn=(copy,click,attrs={})=>h('button',{type:'button',onClick:click,...attrs},G(copy));
  const switcher=btn(practice?'← Final projeme dön|← Back to my project':'Mimari alıştırması|Architecture practice',
    ()=>{jump.current=true;toggle(!practice)},{className:'k13practice'});
  if(practice)return h('div',null,h('div',{className:'k13intro',ref:head,tabIndex:-1},switcher,
    h('p',null,G('Bu isteğe bağlı alıştırmada dört parçayı seçip en az 88 puan ve sıfır risk hedefle. Görev puanını proje raporunla kazanırsın.|In this optional exercise, aim for 88 points and no risks with four components. Earn mission points with your project report.'))),
    h(swarmArchitectTab,{s,u,go}));
  const report=t&&k13Report(t,book.reports?.[t.id]),finished=!!report&&report.updated===d.updated;
  function save(topic,patch,finish=false){
    const old=k13Draft(book.drafts?.[topic.id]);
    const v=k13Draft({...old,...patch,updated:Math.max(Date.now(),old.updated+1)});
    const final13={...book,active:topic.id,drafts:{...book.drafts,[topic.id]:v}};
    if(finish){
      if(!k13Ready(topic,v)||finished)return;
      final13.reports={...book.reports,[topic.id]:v};
      const result=k13Trial(topic,v.choice===1?v.second:v.first);
      u({final13},'project13',3,topic.id+' '+result.right+'/8');
      open('print');
    }else u({final13});
  }
  const edit=patch=>save(t,{step,...patch});
  function nav(n){
    if(!t||n<0||n>6||n>step&&!check.slice(0,n).every(Boolean))return;
    jump.current=true;
    edit({step:n});
  }
  function field(key,label,hint){
    const enough=k13Sentence(d[key]);
    return h('label',{className:'k13field'},h('strong',null,G(label)),
      h('textarea',{rows:2,maxLength:200,value:d[key],placeholder:G(hint),
        onChange:e=>edit({[key]:e.target.value})}),
      h('small',null,enough?'✓ ':null,G('En az üç farklı sözcük yaz. Kişisel bilgi ekleme.|Use at least three distinct words. Leave out personal data.'),' ',d[key].length,'/200'));
  }
  function sampleBox(stepIdx){
    const text=t?.samples?.[stepIdx];
    if(!text)return null;
    const key=t.id+':'+stepIdx,shown=sampleKey===key;
    return h('div',{className:'k13sample'},
      h('button',{type:'button',className:'k13sampleBtn','aria-expanded':shown,
        onClick:()=>setSampleKey(shown?'':key)},
        G(shown?'Örneği gizle|Hide example':'Bir örnek göster|Show an example')),
      shown&&h('div',{className:'k13sampleBox',role:'note'},
        h('strong',null,G('Örnek · Otomatik cevap olarak kaydedilmez|Example · Not saved automatically as your answer')),
        h('p',null,G(text))));
  }
  const cfg={mask:d.mask,limit:d.limit},a=k13Trial(t,d.first),b=k13Trial(t,d.second);
  const base=d.first||d;
  const sigCount=k13Count(base.mask),hasLimit=k13Valid(base);
  function plan(patch){
    // Changing A invalidates B. Revisiting a page by itself never deletes a trial.
    edit({...patch,first:null,second:null,reason:'',choice:-1,pitch:''});
  }
  const settings=patch=>plan({mask:base.mask,limit:base.limit,...patch});
  const modelEdit=patch=>edit({...patch,second:null,choice:-1,reason:'',pitch:''});
  const test=B=>btn(B?'B modelini sına|Test model B':'A modelini sına|Test model A',()=>{
    edit(B?{second:cfg}:{first:cfg});
  },{className:'accent k13test',disabled:!k13Valid(cfg)||(B&&k13Same(d.first,cfg))});
  let part;
  if(step===0)part=h(x.Fragment,null,
    h('p',null,G('Bir sorun seç. Her konu için ayrı bir taslak tutabilirsin.|Choose a problem. Each topic has its own draft.')),
    h('div',{className:'k13topics'},...k13Topics.map(v=>{
      const saved=k13Draft(book.drafts?.[v.id]);
      return h('button',{type:'button',key:v.id,'data-topic':v.id,'aria-pressed':t===v,onClick:()=>{
        if(t===v)return;
        jump.current=!!saved.step;
        if(saved.updated)u({final13:{...book,active:v.id}});
        else save(v,{step:0});
      }},h(K13Icon,{t:v}),h('span',null,G(v.title),saved.updated>0&&h('small',null,
        k13Report(v,book.reports?.[v.id])?G('✓ Rapor var|✓ Report available'):G('Taslak · |Draft · ')+(saved.step+1)+'/7')));
    })),
    t&&h('div',{className:'k13brief'},h('p',null,G(t.brief)),
      sampleBox(0),
      field('problem','Kimin hangi sorununu çözmek istiyorsun?|Whose problem do you want to solve?',
        'Bu sistemle … için … yapacağım.|My system will help … by …')));
  if(step===1||step===2)part=h(x.Fragment,null,
    h('p',null,G('Sistemin vereceği karar|Decision to make'),' · ',h('b',null,G(t.action))),
    step===1?h('p',null,G('Hazır örneklerde her işaret ya var ya yok. Yalnızca seçtiklerin karara katılacak.|Each signal is either present or absent in the examples. Only selected signals count.')):
      h('p',null,G('Seçtiğin veriler|Your data'),' · ',k13Signals(t,base)),
    step===1
      ?h('p',{className:'k13req'+(sigCount>=2?' isOk':''),role:'status'},sigCount>=2?'✓ ':'○ ',
        G('En az 2 veri seçimi gerekli · Seçilen: |At least 2 signals required · Selected: '),sigCount,'/3')
      :h('p',{className:'k13req'+(hasLimit?' isOk':''),role:'status'},hasLimit?'✓ ':'○ ',
        hasLimit?G('Karar eşiği seçildi: |Decision threshold set: ')+base.limit+'/'+sigCount:G('Bir karar eşiği seç.|Select a decision threshold.')),
    sampleBox(step),
    a&&h('p',{className:'k13warn'},G('A ayarını değiştirirsen iki testi de yeniden yapman gerekir. Önceki raporun portfolyoda kalır.|Changing A requires two new tests. Your previous report stays in your portfolio.')),
    h(K13Model,{t,c:base,set:settings,signals:step===1,threshold:step===2}),
    step===2&&h('p',null,G('Bu bir eşik modeli. Eşik yükselirse sistemin işlem yapması zorlaşır. Sence hangi hatalar azalır?|This is a threshold model. A higher threshold makes action less likely. Which errors might decrease?')));
  if(step===3)part=h(x.Fragment,null,
    h('p',null,h('b',null,'A · '),k13Rule(t,base)),
    h('p',null,G('Sekiz kurgu örneği uzman etiketleriyle karşılaştır. Bunlar sınıf içi denemelerdir.|Compare eight fictional examples with reference labels. This is a classroom simulation.')),
    h('p',{className:'k13req'+(a?' isOk':''),role:'status'},a?'✓ ':'○ ',
      G(a?'1. model (A) sınandı. Sonraki adımda 2. modeli (B) kurup kıyaslayacaksın.|Model 1 (A) tested. Next you will build and compare Model 2 (B).':'İki modelin ilki: A modelini sına.|First of two models: test Model A.')),
    sampleBox(3),
    a?h(K13Results,{t,c:d.first}):test(false));
  if(step===4&&a)part=h(x.Fragment,null,
    h('div',{className:'k13brief'},h('b',null,'A · ',k13Rule(t,d.first)),h('p',null,k13Score(t,d.first)),
      h('p',null,G(a.right===8?'A hepsini bildi. Bir ayarı değiştirip sonucun nasıl bozulabileceğini araştır.|A got all eight right. Change a setting and see what could go wrong.':
        a.miss>a.extra?'A bazı örnekleri kaçırdı. Eşiği düşürmek veya veriyi değiştirmek işe yarar mı?|A missed cases. Would a lower threshold or a change of data help?':
        'Gereksiz işlemleri incele. Eşiği veya kullandığın veriyi değiştir.|Inspect unnecessary actions. Change the threshold or input data.'))),
    h('p',{className:'k13req'+(b?' isOk':''),role:'status'},b?'✓ ':'○ ',
      G(b?'İki model (A ve B) sınandı. Şimdi en az 6/8 doğru veren sürümü seçip farkı açıkla.|Two models (A and B) tested. Pick a version with at least 6/8 correct and explain what changed.':'2. model (B): A’dan farklı en az bir veri veya eşik seçip B modelini sına.|Model 2 (B): change at least one signal or threshold from A and test Model B.')),
    sampleBox(4),
    h('h3',null,G('B · Tek bir ayarı değiştirmeyi dene|B · Try changing one setting')),
    h(K13Model,{t,c:d,set:modelEdit}),
    !b&&k13Same(d.first,cfg)&&h('p',{className:'k13muted'},G('B şu an A ile aynı. Önce bir veriyi ya da eşiği değiştir.|B matches A. Change an input or the threshold first.')),
    !b&&test(true),
    b&&h(x.Fragment,null,
      h(K13Results,{t,c:d.second,compare:d.first}),
      h('h3',null,G('Hangi sürümü kullanacaksın? En az 6 doğru gerekli.|Which version will you use? You need at least 6 correct.')),
      h('div',{className:'k13options'},...[a,b].map((result,i)=>btn('AB'[i]+' · '+result.right+'/8',()=>edit({choice:i,reason:'',pitch:''}),
        {key:i,'aria-pressed':d.choice===i,disabled:result.right<6}))),
      Math.max(a.right,b.right)<6?h('p',{role:'status'},G('İki sürüm de hedefin altında. B ayarını değiştirip tekrar sına.|Both versions are below the goal. Adjust B and test again.')):
        field('reason','A ile B arasında hangi hata değişti? Seçimini açıkla.|Which error changed between A and B? Explain your choice.',
          '… seçtim çünkü … örneği …|I chose … because case …')));
  if(step===5)part=h(x.Fragment,null,
    h('p',null,G(t.impact)),h('h3',null,G(t.risk)),
    sampleBox(5),
    h('div',{className:'k13guards'},...t.choices.map((v,i)=>btn(v,()=>{
      edit({guard:i});k9Check(s,3,i===t.safe,t.cue,'@.k13guards');
    },{key:i,'aria-pressed':d.guard===i}))),
    d.guard>=0&&h('p',{role:'status'},G(d.guard===t.safe?'✓ İnsan kontrolü önlemini seçtin. Şimdi gerekçeni yaz.|✓ Human oversight safeguard selected. Now write your rationale.':t.cue)),
    field('ethics','Neden insan kontrolü gerekiyor ve bu önlem kimi korur?|Why is human oversight needed, and who does this safeguard protect?',
      'Model yanılırsa insan kontrolü … korur.|If the model is wrong, human oversight protects …'));
  if(step===6&&a&&b)part=h(x.Fragment,null,
    h('h3',null,G('Portfolyo özetin (gerçek seçimlerin)|Your portfolio summary (your real choices)')),
    h(K13Summary,{t,d}),
    sampleBox(6),
    field('pitch','Sınıfa sun. Bir sonraki denemede neyi değiştirirdin?|Tell your class what you would change in the next test.',
      'Bir sonraki denememde …|In my next test …'),
    h('p',{className:'k13muted'},G('Gerçek seçimlerin, iki modelin ve gerekçelerin portfolyo özetine eklenir.|Your real choices, both models, and rationales are saved into your portfolio summary.')),
    finished?h(x.Fragment,null,
      h('div',{className:'k13actions'},h('strong',{role:'status'},G('✓ Rapor portfolyonda|✓ Report in your portfolio')),
        btn('Raporu aç|Open report',()=>open('print')),
        btn('Sınıfa sun|Present',()=>open('slides'),{className:'accent k13present'}),
        h('a',{href:'#progress',className:'btn k13portfolio',onClick:()=>{window.__KODERA_PROGRESS_TAB__='portfolio'}},
          G('Portfolyo özetine git →|Go to portfolio summary →'))),
      h('p',{className:'k13muted k13selfcheck'},
        h('strong',null,G('İsteğe bağlı öz kontrol: |Optional self-check: ')),
        G('Sorunu, seçtiğin modeli ve göze aldığın hatayı kendi sözlerinle açıkla.|Explain the problem, your chosen model, and the error you accept in your own words.'))):
      h('div',{className:'k13actions'},
        btn(report?'Raporu güncelle|Update report':'Raporu oluştur|Create report',()=>save(t,{},true),
          {disabled:!k13Ready(t,d),className:'accent k13create'}),
        report&&h('a',{href:'#progress',className:'btn k13portfolio',onClick:()=>{window.__KODERA_PROGRESS_TAB__='portfolio'}},
          G('Portfolyo özetine git →|Go to portfolio summary →'))));
  return h('section',{className:'k13project','aria-label':G('Final projem|My final project')},
    h('div',{className:'k13intro'},h('strong',null,G('Final projem|My final project'),t?' · '+G(t.title):''),switcher),
    h('ol',{className:'k13path'},...k13Steps.map((v,i)=>h('li',{key:i,'aria-current':i===step?'step':undefined},
      h('b',null,i<step?'✓':i+1),h('span',null,G(v))))),
    h('div',{className:'k13body'},
      h('h2',{ref:head,tabIndex:-1},step+1,' / 7 · ',G(k13Steps[step])),
      part||h('p',null,G('Önce eksik deneyini tamamla.|Complete the missing trial first.')),
      h('div',{className:'k13foot'},
        step>0?btn('← Geri|← Back',()=>nav(step-1),{className:'k13prev'}):h('span',null),
        step<6&&btn('Devam et →|Continue →',()=>nav(step+1),{disabled:!check[step],className:'accent k13next'}))),
    report&&dialog==='print'&&h(P5PrintModal,{...k13Paper(t,report),close:()=>open('')}),
    report&&dialog==='slides'&&h(K13Slides,{t,d:report,close:()=>open('')}));
}
