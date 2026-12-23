// Keep one controller for each simulation. Only the surrounding panels change.
function K8Goal({guide,mission}){
  const {idx,s}=pd(),h=x.createElement;
  const key=guide||ff[idx],n=mission??s.mission??0;
  const passed=guide&&guide!==ff[idx]?!!s.extras?.[guide]:gf(s,n);
  const target=k7GuideSteps(key,n)?.[2];
  if(!target)return null;
  return h('section',{className:'k8goal'+(passed?' isDone':'')},
    h('strong',null,h(passed?H:oc,{}),G(passed?'Hedefe ulaştın|Goal achieved':'Hedef|Goal')),
    h('p',null,G(target)));
}

// Leave the board, graph and results at centre. Move only standalone control rows,
// never the children of a canvas, a form, or another component with local state.
function k8Control(child){
  if(!child?.props)return false;
  const name=child.props.className||'';
  return child.type==='button'||child.type===bd||
    (child.type==='div'&&['line wrapLine','line','line gapTop wrapLine'].includes(name)
      &&x.Children.toArray(child.props.children).some(e=>e.type==='button'||e.type===bd||e.type==='select'));
}
function K8Split({className,children,...attrs}){
  const h=x.createElement;
  if(k6Projection)return h('div',{className,...attrs},children);
  const duel=className==='socFlow';
  const [first,second,...extra]=children;
  const input=[],reels=className.includes('reelsFeedGrid');
  let scene=duel?second:first,settings=duel?first:second;
  if(/nnMainGrid|rlMainGrid/.test(className)&&first?.props){
    const parts=x.Children.toArray(first.props.children);
    for(const part of parts)if(k8Control(part))input.push(part);
    if(input.length)scene=x.cloneElement(first,{},parts.filter(p=>!input.includes(p)));
  }
  return h('div',{className:className+' k8split'+(duel?' k8duel':''),...attrs},
    scene,
    h('div',{className:'k8controls',role:'region','aria-label':G('Deney kontrolleri|Experiment controls')},
      h(K8Goal,null),
      input.length>0&&h('section',{className:'panel k8inputs'},input),
      settings,
      reels&&h('details',{className:'k8queue'},h('summary',null,G('Sıradaki klipler|Up next')),extra)),
    !reels&&extra.length>0&&h('div',{className:'k8result'},extra));
}
// The topic selector and playback used to sit on opposite sides of the results.
// Both control the same experiment. Preserve its original component state.
function K8Bubble({className,children}){
  const h=x.createElement;
  if(k6Projection)return h('div',{className},children);
  const [heading,explanation,topics,charts,playback,...results]=children;
  return h(K8Split,{className:'k8bubble'},
    h('section',{className},heading,explanation,charts,...results),
    h('section',{className},h('h3',null,G('Tur ayarları|Round settings')),topics,playback));
}
function K8Rail({mode,mission,missions,select,show,hint,toggle}){
  const h=x.createElement,{idx:lab,s,group}=pd();
  const key=mode?rf[lab][mode]:ff[lab],n=mode?0:mission;
  const steps=k7GuideSteps(key,n);
  const complete=mode?!!s.extras?.[key]:gf(s,n);
  const title=mode?af[lab][mode]:missions[n][0];
  const next=[0,1,2,3,4,5].find(i=>i>n&&!gf(s,i))??[0,1,2,3,4,5].find(i=>!gf(s,i));
  const count=missions.filter((_,i)=>gf(s,i)).length;
  const [fold,collapse]=x.useState(false);
  const read=mode?[0,1].map(lang=>steps.map(v=>G(v,lang)).join(' ')).join('|'):missions[n][1];
  return h('aside',{className:'k8rail','aria-label':G('Görev rehberi|Task guide')},
    h('div',{className:'k8task'},
      h('div',{className:'k8row'},
        mode?h('strong',null,G('Serbest keşif|Free exploration')):
          h('button',{className:'k8picker',onClick:()=>show('steps'),'aria-haspopup':'dialog'},
            h(oc,{}),G('Görev |Mission '),n+1,' / 6',h(st,{})),
        h(ef,{text:read})),
      h('h2',null,G(title)),
      h('div',{className:'k8meter'},h('progress',{max:6,value:count,'aria-label':G('Biten görevler|Completed missions')}),
        h('small',null,count,'/6 ',G('bitti|done'))),
      complete&&h('div',{className:'k8success',role:'status'},'✓ ',G('Tamamlandı|Completed')),
      h('button',{className:'k8foldGuide','aria-expanded':!fold,onClick:()=>collapse(!fold)},
        G(fold?'Rehberi aç|Show guide':'Rehberi gizle|Hide guide'),fold?' +':' −'),
      !fold&&h('ol',null,...steps.slice(0,2).map((step,i)=>h('li',{key:i},
        h('span',{'aria-hidden':true},i+1),
        h('div',null,h('strong',null,G(i?'Sonra|Then':'İlk adım|First step')),h('p',null,G(step)))))),
      !mode&&h(K7Return,{lab,state:s,mission:n,select}),
      !mode&&h('div',{className:'k8tools'},
        h('button',{'aria-expanded':hint,onClick:()=>toggle(!hint)},h(li,{}),G('İpucu|Hint')),
        s.note&&h('button',{onClick:()=>show('journal')},G('Öğretmen notu|Feedback')),
        complete&&h('button',{className:'accent',onClick:()=>next==null?show('steps'):select(next)},
          G(next==null?'Görevler|Missions':'Sonraki|Next'),h(F,{}))),
      !mode&&hint&&h('div',{className:'k8hint'},
        h('b',null,G(missions[n][2])),h('p',null,G(missions[n][3])),
        group.level===2&&h('p',null,G(oF[lab].upper)),
        h('button',{onClick:()=>show('journal')},h(oa,{}),G('Tahmin yaz|Predict')))),
    lab<3&&h('details',{className:'k8discovery',key:mode},
      h('summary',null,G(mode?'Çalışma alanını değiştir|Switch workspace':'Diğer deneyler|More experiments')),h(iF,{mode})),
    mode>0&&h('a',{className:'btn',href:'#'+ff[lab]},'← ',G('Ana göreve dön|Back to mission')));
}
function K8Lab({Scene,mode,mission,missions,select,show,hint,toggle}){
  const {idx:lab,s,u,group,activity,move,tab,user}=pd(),h=x.createElement,slug=ff[lab];
  const [panel,setPanel]=x.useState(activity||'');
  const ref=x.useRef(null);
  function changePanel(kind){
    if(activity){
      // A link to a practice or trail can be copied. Closing it returns to the base lab.
      move(slug+(kind?'/'+kind:''));
    }else{
      setPanel(kind);
      user.resume8={path:slug+(kind||tab?'/'+(kind||tab):'')};
      rd();
    }
  }
  function tool(kind,title,Icon){
    const active=panel===kind;
    return h('button',{type:'button','data-action':kind,'aria-expanded':active,className:active?'activeTab':'',
      onClick:()=>{ref.current=kind;changePanel(active?'':kind)}},
      h(Icon,{}),G(title),active?' −':' +');
  }
  function close(){ref.current=panel;changePanel('')}
  x.useLayoutEffect(()=>{
    if(!ref.current)return;
    if(panel)document.querySelector(panel==='practice'?'.kp-header':'.kj-head')?.focus({preventScroll:true});
    else document.querySelector('.k8head [data-action="'+ref.current+'"]')?.focus({preventScroll:true});
    ref.current=null;
  },[panel]);
  const openJournal=()=>show('journal');
  return h('div',{className:'k8lab'},
    h('div',{className:'k8head'},
      h('a',{href:'#home',className:'back','aria-label':G('Laboratuvarlar|Labs')},h(lt,{})),
      h('h1',null,G(pf[lab][0])),
      h('small',null,vf(s),' XP'),
      h('div',{className:'k8tools'},
        tool('trail','Deney rotası|Experiment trail',oc),
        tool('practice','Uygulama|Hands-on',_e),
        h('button',{onClick:openJournal},h(oa,{}),G('Defterim|Notebook'),s.journal.length?' · '+s.journal.length:''),
        h('button',{onClick:()=>show('quiz')},h(yt,{}),G('Kısa test|Quiz'))),
      h(K6Bar,null)),
    panel==='trail'&&h(KoderaJourney,{lab:slug,onClose:close}),
    panel==='practice'&&h(KoderaPractice,{lab:slug,onClose:close}),
    h('div',{className:'k8work'},
      h(K8Rail,{mode,mission,missions,select,show,hint,toggle,key:slug+'-'+mode+'-'+mission}),
      h('div',{className:'k8bench'},
        h('div',{className:'k8stage'},mode?h(aF,{mode}):
          h(Scene,{s,u,level:group.level,go:select,k:mission,openJournal})),
        h('aside',{className:'k8single'},
          h(K8Goal,{guide:mode?rf[lab][mode]:slug,mission:mode?0:mission}),
          h('div',{className:'panel'},
            h('h3',null,G('Deney notlarım|Lab notes')),
            h('p',null,G('Hangi ayarı değiştirdin? Sonuçta ne fark ettin?|What did you change? What did you notice?')),
            h('button',{onClick:openJournal},h(oa,{}),G('Gözlem yaz|Record an observation')))))));
}
