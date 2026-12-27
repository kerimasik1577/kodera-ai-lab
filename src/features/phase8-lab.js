// Keep one controller for each simulation. Only the surrounding panels change.
function K8BrainResult({s,n,target}){
  const h=x.createElement;
  const live=x.useSyncExternalStore(fn=>{
    k9LiveSubs.add(fn);
    return ()=>k9LiveSubs.delete(fn);
  },()=>k9ReadLive('brain',n),()=>null);
  const passed=k9LivePasses('brain',n,live);
  const current=live && k9CompletedLive.get(s)?.get(n)===k9TrialSig('brain',n,live);
  const score=live && (n===0||n===1||n===4)
    ? G('Doğruluk |Accuracy ')+nnPct(live.acc)
    : k9DescribeNewTrial('brain',n,live);
  return h('section',{className:'k8goal'+(passed?' isDone':''),'aria-live':'polite'},
    h('strong',null,h(passed?H:oc,{}),G(current&&passed?'Hedefe ulaştın|Goal achieved':'Önceki denemende hedefe ulaştın.|You reached the goal in a previous attempt.')),
    h('p',null,G(target)),
    h('b',null,G('Şu anki denemen: |Current experiment: '),score||G('Henüz sonuç yok.|No result yet.')));
}
function K8Goal({guide,mission}){
  const {idx,s}=pd(),h=x.createElement;
  const key=guide||ff[idx],n=mission??s.mission??0;
  const passed=guide&&guide!==ff[idx]?!!s.extras?.[guide]:gf(s,n);
  const target=k7GuideSteps(key,n)?.[2];
  if(!target)return null;
  if(key==='brain'&&passed)return h(K8BrainResult,{s,n,target});
  return h('section',{className:'k8goal'+(passed?' isDone':'')},
    h('strong',null,h(passed?H:oc,{}),G(!passed?'Hedef|Goal':key==='galaxy'?'Görev tamamlandı|Mission completed':'Hedefe ulaştın|Goal achieved')),
    h('p',null,G(target)));
}

// Remember the learner's exact mission workspace before opening an alternate
// scenario (trail, practice, or discovery workspace) so "Return to my mission"
// restores both the mission and its active sub-view without touching XP.
const k8SavedReturn=new Map();

function k8ActivityDuration(lab,kind){
  const plan=window.__KODERA_P5_TEACHER__?.[lab]?.lesson?.session2;
  if(Array.isArray(plan)){
    const re=kind==='trail'?/Rotas|Trail/i:/Uygulama|Practice/i;
    const hit=plan.find(st=>re.test(st?.phase||''));
    if(hit&&Number.isFinite(hit.min)&&hit.min>0)return hit.min;
  }
  return kind==='trail'?10:kind==='practice'?12:null;
}

function k8ScenarioMeta(lab,kind,mode,mission){
  const slug=ff[lab];
  const info=typeof k10Info==='function'?k10Info(slug,mission):null;
  const concept=info?.concept||'';
  if(kind==='trail'){
    const inv=typeof koderaInvestigations==='function'?koderaInvestigations()[slug]:null;
    return {
      title:'Deney rotası|Experiment trail',
      purpose:inv?.[0]||'',
      minutes:k8ActivityDuration(lab,'trail'),
      concept,
      separate:'Ana görevden ayrı · İsteğe bağlı kontrollü deney (ana görev durumun korunur)|Separate from core mission · Optional controlled trial (your mission state stays saved)'
    };
  }
  if(kind==='practice'){
    const spec=typeof koderaPracticeSpecs==='function'?koderaPracticeSpecs()[slug]:null;
    return {
      title:'Uygulama|Hands-on',
      subtitle:spec?.[0]||'',
      purpose:spec?.[1]||'',
      minutes:k8ActivityDuration(lab,'practice'),
      concept,
      separate:'Ana görevden ayrı · İsteğe bağlı uygulama (ana görev durumun korunur)|Separate from core mission · Optional practice (your mission state stays saved)'
    };
  }
  if(mode>0){
    const key=rf[lab]?.[mode];
    const step0=key?k7GuideSteps(key,0)?.[0]:'';
    return {
      title:af[lab]?.[mode]||'Serbest keşif|Free exploration',
      purpose:step0||'',
      minutes:null,
      concept,
      separate:'Ana görevden ayrı · Ek keşif senaryosu (ana görev durumun korunur)|Separate from core mission · Extra discovery scenario (your mission state stays saved)'
    };
  }
  return null;
}

function K8ScenarioBar({lab,kind,mode,mission,missions,onReturn}){
  const h=x.createElement;
  const meta=k8ScenarioMeta(lab,kind,mode,mission);
  if(!meta)return null;
  const missionTag=G(Academy.missionLabel(mission));
  const missionTitle=missions?.[mission]?.[0]?G(missions[mission][0]):'';
  return h('section',{className:'k8scenario',role:'region','aria-label':G('Senaryo bağlantısı|Scenario context')},
    h('div',{className:'k8scMain'},
      h('div',{className:'k8scChips'},
        h('span',{className:'k8scBadge'},G('Ana görevden ayrı · İsteğe bağlı|Separate from core mission · Optional')),
        meta.minutes!=null&&h('span',{className:'k8scTime'},'~'+meta.minutes+' '+G('dk|min')),
        meta.concept&&h('span',{className:'k8scConcept'},G('Ortak kavram:|Shared concept:'),' ',G(meta.concept))),
      meta.purpose&&h('p',{className:'k8scPurpose'},h('b',null,G('Amaç:|Purpose:'),' '),G(meta.purpose)),
      h('small',{className:'k8scNote'},G(meta.separate))),
    h('button',{type:'button',className:'k8returnBtn',onClick:onReturn},
      '← ',G('Görevime dön|Return to my mission'),
      missionTitle?' · '+missionTag:''));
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
  const [queueOpen,setQueueOpen]=x.useState(true);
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
      reels&&h('details',{className:'k8queue',open:queueOpen,onToggle:e=>setQueueOpen(!!e.currentTarget.open)},h('summary',null,G('Sıradaki klipler|Up next')),extra)),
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
function K8Rail({mode,mission,missions,select,show,hint,paused,onReturn}){
  const h=x.createElement,{idx:lab,s}=pd();
  const key=mode?rf[lab][mode]:ff[lab],n=mode?0:mission;
  const steps=k7GuideSteps(key,n);
  const complete=mode?!!s.extras?.[key]:gf(s,n);
  const title=mode?af[lab][mode]:missions[n][0];
  const [fold,collapse]=x.useState(false);
  const read=mode?[0,1].map(lang=>steps.map(v=>G(v,lang)).join(' ')).join('|'):missions[n][1];
  const concept=mode&&typeof k10Info==='function'?k10Info(ff[lab],mission)?.concept:'';
  return h('aside',{className:'k8rail','aria-label':G('Görev rehberi|Task guide')},
    h('div',{className:'k8task'},
      h(Academy.MissionHeader,{mission:n,title,lesson:s,exploration:!!mode,complete,translate:G,
        openPicker:()=>show('steps'),menu:h(oc,{}),arrow:h(st,{}),voice:h(ef,{text:read})}),
      !mode?h(K9Coach,{n,steps,mission:missions[n],show,paused,initialHint:hint,select,key:ff[lab]+'-'+n}):h(x.Fragment,null,
      concept&&h('p',{className:'k8railConcept'},h('b',null,G('Ortak kavram:|Shared concept:'),' '),G(concept)),
      h('button',{className:'k8foldGuide','aria-expanded':!fold,onClick:()=>collapse(!fold)},
        G(fold?'Rehberi aç|Show guide':'Rehberi gizle|Hide guide'),fold?' +':' −'),
      !fold&&h('ol',null,...steps.slice(0,2).map((step,i)=>h('li',{key:i},
        h('span',{'aria-hidden':true},i+1),
        h('div',null,h('strong',null,G(i?'Sonra|Then':'İlk adım|First step')),h('p',null,G(step))))))),
      !mode&&h(K7Return,{lab,state:s,mission:n,select}),
      !mode&&s.note&&h('div',{className:'k8tools'},
        h('button',{onClick:()=>show('journal')},G('Öğretmen notu|Feedback')))),
    lab<3&&h('details',{className:'k8discovery',key:mode},
      h('summary',null,G(mode?'Çalışma alanını değiştir|Switch workspace':'Diğer deneyler|More experiments')),h(iF,{mode})),
    mode>0&&h('button',{type:'button',className:'btn k8returnRail',onClick:onReturn},'← ',G('Görevime dön|Return to my mission')));
}
function K8Lab({Scene,mode,mission,missions,select,show,hint}){
  const {idx:lab,s,u,group,activity,move,tab,user}=pd(),h=x.createElement,slug=ff[lab];
  const [panel,setPanel]=x.useState(activity||'');
  const ref=x.useRef(null);
  const trailMeta=k8ScenarioMeta(lab,'trail',0,mission);
  const practiceMeta=k8ScenarioMeta(lab,'practice',0,mission);

  x.useEffect(()=>{setPanel(activity||'')},[lab,activity]);

  // Snapshot the active mission workspace whenever the learner is in their core/extra mission
  // so switching to trail, practice, or discovery and clicking "Return to my mission" restores it.
  x.useLayoutEffect(()=>{
    if(mode===0&&!panel&&!activity){
      k8SavedReturn.set(lab,{
        mission,
        stage:s.stage,
        panel:s.panel,
        page:s.page,
        mode:s.mode
      });
    }
  },[lab,mode,panel,activity,mission,s.stage,s.panel,s.page,s.mode]);

  function changePanel(kind){
    if(activity){
      // A link to a practice or trail can be copied. Closing it returns to the learner's saved mission.
      if(kind){
        move(slug+'/'+kind);
      }else{
        returnToMission();
      }
    }else{
      setPanel(kind);
      const path=kind?slug+'/'+kind:Academy.missionPath(lab,mission);
      user.resume8=kind?{path}:{path,mission};
      rd();
    }
  }
  function returnToMission(){
    const snap=k8SavedReturn.get(lab);
    const targetMission=snap?.mission??mission;
    const patch={mission:targetMission};
    if(snap){
      if(snap.stage!==undefined)patch.stage=snap.stage;
      if(snap.panel!==undefined)patch.panel=snap.panel;
      if(snap.page!==undefined)patch.page=snap.page;
      if(snap.mode!==undefined)patch.mode=snap.mode;
    }
    if(panel&&!activity){
      ref.current='mission';
      setPanel('');
      const path=Academy.missionPath(lab,targetMission);
      user.resume8={path,mission:targetMission};
      rd();
      return;
    }
    setPanel('');
    if(typeof k8ResumeRecord!=='undefined')k8ResumeRecord=s;
    u(patch);
    const path=Academy.missionPath(lab,targetMission);
    user.resume8={path,mission:targetMission};
    rd();
    ref.current='mission';
    move(path);
  }
  function tool(kind,title,Icon,meta){
    const active=panel===kind;
    const tipParts=[G('Ana görevden ayrı · İsteğe bağlı|Separate from core mission · Optional')];
    if(meta?.minutes!=null)tipParts.push('~'+meta.minutes+' '+G('dk|min'));
    if(meta?.purpose)tipParts.push(G(meta.purpose));
    return h('button',{type:'button','data-action':kind,'aria-expanded':active,className:active?'activeTab':'',
      title:tipParts.join(' · '),
      onClick:()=>{ref.current=kind;changePanel(active?'':kind)}},
      h(Icon,{}),
      G(title),
      meta?.minutes!=null&&h('span',{className:'k8dur'},' · ~'+meta.minutes+G(' dk|m')),
      active?' −':' +');
  }
  function close(){ref.current=panel;changePanel('')}
  x.useLayoutEffect(()=>{
    if(!ref.current)return;
    if(panel)document.querySelector(panel==='practice'?'.kp-header':'.kj-head')?.focus({preventScroll:true});
    else if(ref.current==='mission')document.querySelector('.k8picker')?.focus({preventScroll:true});
    else document.querySelector('.k8head [data-action="'+ref.current+'"]')?.focus({preventScroll:true});
    ref.current=null;
  },[panel,mode]);
  const openJournal=()=>show('journal');
  const scenarioKind=panel||(mode>0?'discovery':'');
  return h('div',{className:'k8lab'},
    h('div',{className:'k8head'},
      h('a',{href:'#home',className:'back','aria-label':G('Laboratuvarlar|Labs')},h(lt,{})),
      h('h1',null,G(pf[lab][0])),
      h('small',null,vf(s),' XP'),
      h('div',{className:'k8tools'},
        tool('trail','Deney rotası|Experiment trail',oc,trailMeta),
        tool('practice','Uygulama|Hands-on',_e,practiceMeta),
        h('button',{type:'button','data-modal':'journal',onClick:openJournal},h(oa,{}),G('Defterim|Notebook'),s.journal.length?' · '+s.journal.length:''),
        h('button',{type:'button','data-modal':'quiz',onClick:()=>show('quiz')},h(yt,{}),G('Kısa test|Quiz'))),
      h(K6Bar,null)),
    scenarioKind&&h(K8ScenarioBar,{lab,kind:panel,mode,mission:k8SavedReturn.get(lab)?.mission??mission,missions,onReturn:returnToMission}),
    panel==='trail'&&h(KoderaJourney,{lab:slug,onClose:close}),
    panel==='practice'&&h(KoderaPractice,{lab:slug,onClose:close}),
    h('div',{className:'k8work'},
      h(K8Rail,{mode,mission,missions,select,show,hint,paused:!!panel,onReturn:returnToMission,key:slug+'-'+mode}),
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
