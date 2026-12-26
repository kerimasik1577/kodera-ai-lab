// The class task is independent from the next uncompleted curriculum mission.
const k8Lesson = Academy.nextLesson;

const k8CardDesc = [
  'Geri dönüşüm verisiyle robotunu eğit, etiket hatalarını düzelt ve test bandında modelleri karşılaştır.|Train a recycling robot with sample data, fix label errors and compare models on the test belt.',
  'Hava koşullarında tabela tanıma modelini eğit, fren eşiğini ayarla ve sürüş tekrarını incele.|Train a road-sign model across weather, tune the braking threshold and inspect trip replays.',
  'Sözcük olasılıklarını ve sıcaklığı sına, iddiaları belgelerle doğrula ve mini metin modelini dene.|Test word probabilities and temperature, verify claims with sources and try your own mini text model.',
  'Klipleri izle, önerilerin nasıl değiştiğini keşfet ve kendi akış kurallarını tasarla.|Watch clips, see why recommendations change and design your own feed rules.',
  'Ödül ve ceza ile öğrenen bir ajanı eğit, keşif oranını sına ve kendi parkurunu tasarla.|Train an agent with rewards and penalties, test exploration and design your own arena.',
  'Yapay sinir ağında katmanları ayarla, hataların nasıl düzeltildiğini izle ve aşırı öğrenmeyi test et.|Tune neural network layers, watch how errors are corrected and test overfitting.',
  'Etiketsiz yıldızları mıknatıslarla grupla, kelime ilişkilerini gez ve radarla aykırıları yakala.|Group unlabeled stars with magnets, explore word relationships and catch anomalies with a radar.',
  'Frekans grafiğinde sesleri incele, örnek komutları sınıflandır, gürültüyü filtrele ve melodi bestele.|Inspect sound frequencies, classify sample commands, filter noise and compose melodies.',
  'Gürültü bulutundan adım adım şekiller çıkar, kavramları karıştır ve istem gücü ayarını keşfet.|Denoise point clouds into shapes step by step, blend concepts and explore prompt guidance.',
  'Güneş gölgelerini, ayna yansımalarını, C2PA filigranını ve bot davranışlarını inceleyip kanıtları değerlendir.|Inspect shadow physics, mirror reflections, C2PA watermarks and bot behaviour to weigh evidence.',
  'Adalet Terazisi’nde önyargılı veriyi düzelt, gizli ipuçlarını bul ve kişisel verileri kalkanla koru.|Fix biased datasets on the Justice Scale, catch hidden proxy leaks and protect private data.',
  'Eko-Ada’da sürü dronlarını iş birliği kurallarıyla yönet, fırtınadan kaçın ve final projeni kur.|Guide swarm drones on Eco-Island with flocking rules, avoid storms and build your final project.'
];

const k8Units = [
  ['Ünite 1 · Veri ve Öğrenme|Unit 1 · Data & Learning', 'Hafta 1–3|Weeks 1–3', [0, 6, 5]],
  ['Ünite 2 · Duyular ve Hareket|Unit 2 · Senses & Action', 'Hafta 4–6|Weeks 4–6', [1, 7, 4]],
  ['Ünite 3 · Üretken AI ve Akışlar|Unit 3 · Generative AI & Feeds', 'Hafta 7–9|Weeks 7–9', [2, 8, 3]],
  ['Ünite 4 · Güvenlik, Etik & Büyük Final|Unit 4 · Safety, Ethics & Finale', 'Hafta 10–12|Weeks 10–12', [9, 10, 11]]
];

function k8Flush(){
  if(k6Projection)return;
  if(!xu)td();
  else rd();
}

function k8HasActivity(user){
  if(!user)return false;
  if(user.resume8?.path&&iB.includes(user.resume8.path)){
    const slug=user.resume8.path.split('/')[0];
    if(ff.includes(slug))return true;
  }
  return user.labs.some(item=>
    Academy.count(item)>0||
    Academy.extraCount(item)>0||
    (item.events?.length||0)>0||
    (item.journal?.length||0)>0||
    Object.keys(item.attempts||{}).length>0||
    Object.keys(item.final13?.drafts||{}).length>0||
    Object.keys(item.final13?.reports||{}).length>0
  );
}

function k8HasClassAssignment(group){
  if(xu)return true;
  if(!group||typeof group!=='object')return false;
  if(group.assigned)return true;
  if(typeof group.desc==='string'&&group.desc.trim())return true;
  if(typeof group.date==='string'&&group.date.trim())return true;
  if(Number.isInteger(group.lab)&&group.lab!==0&&k7Weeks.includes(group.lab))return true;
  if(Number.isInteger(group.mission)&&group.mission!==0&&group.mission>=0&&group.mission<Academy.missions.length)return true;
  return false;
}

function k8Last(user){
  const saved=user?.resume8;
  if(saved&&typeof saved.path==='string'&&iB.includes(saved.path)){
    const [slug,sub]=saved.path.split('/'), lab=ff.indexOf(slug);
    if(lab>=0){
      const isActivity=sub==='practice'||sub==='trail'||Academy.discoveryIndex(lab,sub)>0;
      const mission=isActivity?null:Academy.selectedMission(lab,sub,saved.mission??user.labs[lab]?.mission);
      return {lab,path:saved.path,sub,mission};
    }
  }
  // Previous installations tracked lab events, but did not record discovery routes.
  let ts=0,lab=-1;
  user.labs.forEach((item,i)=>{
    const at=item.events.at(-1)?.time||0;
    if(at>ts){ts=at;lab=i}
  });
  if(lab<0)return null;
  const mission=Academy.selectedMission(lab,undefined,user.labs[lab]?.mission);
  return {lab,path:Academy.missionPath(lab,mission),sub:undefined,mission};
}

function k8Remember(lab,tab,mission){
  const {activity,user}=pd(), sub=activity||tab;
  x.useLayoutEffect(()=>{
    if(k6Projection)return;
    const isActivity=!!activity||Academy.discoveryIndex(lab,tab)>0;
    const path=isActivity?ff[lab]+'/'+sub:Academy.missionPath(lab,mission);
    const next=isActivity?{path}:{path,mission};
    if(user.resume8?.path!==next.path||user.resume8?.mission!==next.mission){
      user.resume8=next;
      k8Flush();
    }
  },[user,lab,sub,mission,activity,tab]);
}

// Resume preserves an intermediate workspace, while choosing a mission starts at its entry.
let k8ResumeRecord=null;
function k8Resuming(record){
  const yes=record===k8ResumeRecord;
  k8ResumeRecord=null;
  return yes;
}

function k8Open(ctx,lab,mission){
  const state=ctx.user.labs[lab];
  Object.assign(state,k7Workspace(lab,state,mission));
  const path=Academy.missionPath(lab,mission);
  ctx.user.resume8={path,mission};
  k8Flush();
  ctx.redraw(false);
  ctx.move(path);
}

function k8Resume(ctx,last){
  const state=ctx.user.labs[last.lab];
  if(last.mission!=null)state.mission=last.mission;
  ctx.user.resume8=last.mission!=null?{path:last.path,mission:last.mission}:{path:last.path};
  k8ResumeRecord=state;
  k8Flush();
  ctx.redraw(false);
  ctx.move(last.path);
}

function k8MissionLabel(lab,mission){
  return G(Academy.missionLabel(mission))+' · '+G(hf[lab][mission][0]);
}

function k8ResumeTitle(last,user){
  const {lab,sub}=last,slug=ff[lab];
  if(sub==='practice')return G(koderaPracticeSpecs()[slug][0]);
  if(sub==='trail')return G('Deney rotası|Experiment trail');
  const discovery=Academy.discoveryIndex(lab,sub);
  if(discovery)return G(af[lab][discovery]);
  const mission=last.mission??Academy.selectedMission(lab,sub,user.labs[lab].mission);
  return k8MissionLabel(lab,mission);
}

function k8SameTarget(a,b){
  return !!(a&&b&&a.mission!=null&&b.mission!=null&&a.lab===b.lab&&a.mission===b.mission);
}

function k8HomePlan(user,group){
  const sum=Academy.totals(user);
  const next=k8Lesson(user);
  const allCoreDone=sum.core>=sum.coreTotal;
  const today=!allCoreDone&&next?{lab:next.lab,mission:next.mission}:null;
  const optionalExtra=allCoreDone&&next?{lab:next.lab,mission:next.mission}:null;
  const last=k8Last(user);
  const lastPending=!!last&&(last.mission==null||!gf(user.labs[last.lab],last.mission));
  const hasClass=k8HasClassAssignment(group);
  const classLab=hasClass&&k7Weeks.includes(group.lab)?group.lab:0;
  const classMission=hasClass&&Number.isInteger(group.mission)&&hf[classLab]?.[group.mission]?group.mission:0;
  const classTask=hasClass?{
    lab:classLab,mission:classMission,done:gf(user.labs[classLab],classMission),
    group:user.group,desc:typeof group.desc==='string'?group.desc.trim():'',date:group.date||''
  }:null;
  const returning=k8HasActivity(user);
  const mergesResume=!!(today&&lastPending&&k8SameTarget(last,today));
  const mergesClass=!!(today&&classTask&&k8SameTarget(classTask,today));
  const classMergesResume=!!(!mergesClass&&classTask&&lastPending&&k8SameTarget(last,classTask));
  const separateResume=lastPending&&!mergesResume&&!classMergesResume?last:null;
  const separateClass=classTask&&!mergesClass?{...classTask,mergesResume:classMergesResume,resume:classMergesResume?last:null}:null;
  return {
    sum,allCoreDone,today,optionalExtra,last,returning,
    mergesResume,mergesClass,classTask,separateResume,separateClass
  };
}

function K8Badges(){
  const h=x.createElement,{user}=pd(),classic=dR(user),items=[];
  for(const i of [...k7Weeks,12,13,14]){
    if(classic[i][0]===classic[i][1])items.push(h('li',{key:i},
      h('img',{src:CR[i],loading:'lazy',alt:''}),G(lR[i])));
  }
  if(window.__KODERA_P5_MASTERY_BADGES__){
    const special=p5EvaluateMasteryBadges(user,U.who,xu?'school':'device');
    for(const badge of special.filter(b=>b.earned))
      items.push(h('li',{key:badge.id},h(P5MasteryBadgeSvg,badge),G(badge.name)));
  }
  return h('div',{className:'k8awards'},items.length?h('ul',null,items):
    h('p',null,G('İlk rozetin için bir laboratuvarda dört ana görevi tamamla.|Finish four core missions in one lab to earn your first badge.')),
    h('a',{href:'#progress'},G('Gelişimimi incele|See my progress'),' →'));
}

function K8Catalogue({user}){
  const h=x.createElement;
  return h('div',{className:'unitStack'},
    k8Units.map(([uTitle,uRange,uLabs],uIdx)=>{
      const unitCore=uLabs.reduce((acc,li)=>acc+Academy.count(user.labs[li]),0);
      const unitExtra=uLabs.reduce((acc,li)=>acc+Academy.extraCount(user.labs[li]),0);
      return h('section',{key:uIdx,className:'unitSection unit'+uIdx},
        h('div',{className:'unitHead'},
          h('span',{className:'unitBadge'},G(uRange)),
          h('h3',null,G(uTitle)),
          h('small',{className:'unitProgress'},
            unitCore,'/12 ',G('ana|core'),' · ',unitExtra,'/6 ',G('ek|extra'))),
        h('div',{className:'three fourLabs'},
          uLabs.map((a,pos)=>{
            const [title,cat]=pf[a], o=user.labs[a];
            const core=Academy.count(o), extra=Academy.extraCount(o);
            const coreComplete=core===Academy.coreCount;
            const started=core>0||extra>0||(o.events?.length||0)>0;
            const Icon=wf[a], wk=uIdx*3+pos+1;
            return h('a',{key:ff[a],className:'labCard tone'+a+(coreComplete?' k8cardDone':''),href:'#'+ff[a]},
              h('div',{className:'cover'},
                h('img',{src:Cf[a],alt:'',draggable:false,loading:wk>3?'lazy':'eager',decoding:'async',width:640,height:306}),
                h('span',{className:'labCode'},G('HAFTA|WEEK'),' ',wk<10?'0'+wk:wk),
                coreComplete?h('span',{className:'cardAward','aria-hidden':true},h(re,{})):null),
              h('section',null,
                h('div',{className:'line micro'},
                  h(Icon,{'aria-hidden':true}),G(cat),h('span',{className:'growFlex'}),
                  h(xt,{'aria-hidden':true}),'2 × 40 ',G('dk|min')),
                h('h2',null,k7LabText(title)),
                h('p',null,k7LabText(k8CardDesc[a])),
                h('div',{className:'line lastRow'},
                  h('div',{className:'k8cardMeta'},
                    h('div',{className:'line segDots','aria-hidden':true},
                      [0,1,2,3].map(idx=>h('i',{key:idx,className:gf(o,idx)?'filled':''}))),
                    h('small',{className:'k8coreStat'},
                      (coreComplete?'✓ ':'')+core+'/4 '+G('ana görev|core missions')+' · '+G('6–8. sınıf|Grades 6–8')),
                    h('small',{className:'k8extraStat'},
                      extra+'/2 '+G('ek deney (isteğe bağlı)|extra (optional)'))),
                  h('span',{className:'cta'},
                    coreComplete?G('Tekrar aç|Revisit'):started?G('Devam et|Continue'):G('Başla|Start'),
                    h(F,{'aria-hidden':true})))));
          })));
    }));
}

function K8Intro({open,show,lab,onStart,startLabel}){
  if(!open)return null;
  const h=x.createElement;
  const steps=[
    ['Görevi aç|Open the mission','Ana sayfadaki ders düğmesine bas ve soldaki görev hedefini oku.|Press the lesson button on Home and read your goal on the left.'],
    ['Vurgulanan aracı dene|Try the highlighted tool','İşaret edilen düğmeyi veya ayarı değiştirip deneyi çalıştır.|Adjust the highlighted control and run the experiment.'],
    ['Sonucu karşılaştır|Compare the result','Değişimi incele. Takılırsan Koda ipucu düğmesini açabilirsin.|Inspect what changed. Open Koda hints anytime if needed.']
  ];
  return h(Sd,{title:'Nasıl oynanır?|How to play',close:()=>show(false)},
    h('div',{className:'k8introFlow',role:'note'},
      h(Tf,{size:74}),
      h('div',null,
        h('strong',null,G('Görevi aç → Vurgulanan aracı dene → Sonucu karşılaştır|Open mission → Try highlighted tool → Compare result')),
        h('p',null,G('Her laboratuvarda 4 ana görev ve 2 isteğe bağlı ek deney vardır.|Each lab has 4 core missions and 2 optional extra experiments.')))),
    steps.map(([title,body],idx)=>h('div',{key:idx,className:'stepRow'},
      h('b',null,idx+1),
      h('div',null,h('h4',null,G(title)),h('p',null,G(body))))),
    h('div',{className:'k8introActions'},
      h('button',{type:'button',className:'primary btn',onClick:()=>{show(false);onStart()}},
        G(startLabel||'Derse başla|Start lesson'),' · ',k7LabText(pf[lab][0]),' ',h(F,{'aria-hidden':true})),
      h('button',{type:'button',className:'btn k8skip',onClick:()=>show(false)},G('Atla|Skip'))));
}

function ep(){
  const h=x.createElement,ctx=pd(),{user,group,openLearners}=ctx;
  const [help,setHelp]=x.useState(false),[badges,setBadges]=x.useState(false),[allOpen,setAllOpen]=x.useState(true);
  const plan=k8HomePlan(user,group);
  const {sum,allCoreDone,today,optionalExtra,last,returning,mergesResume,mergesClass,classTask,separateResume,separateClass}=plan;
  const lab=today?.lab??optionalExtra?.lab??last?.lab??0;
  const week=k7Weeks.indexOf(lab)+1;
  const hasShortcuts=!!(separateResume||separateClass);
  const primaryLabel=today
    ?(separateResume
      ?'Bugünkü derse başla|Start today’s lesson'
      :mergesResume
        ?'Öğrenmeye devam et|Continue learning'
        :returning
          ?'Bugünkü derse başla|Start today’s lesson'
          :'Derse başla|Start lesson')
    :'Gelişimimi gör|Review progress';
  const startPrimary=()=>{
    if(today){
      if(mergesResume&&last)k8Resume(ctx,last);
      else k8Open(ctx,today.lab,today.mission);
    }else ctx.move('progress');
  };
  const action=(label,onClick,style='')=>h('button',{type:'button',className:'k8action '+style,onClick},
    G(label),h(F,{'aria-hidden':true}));
  const subTitle=(i,subtitle)=>h('p',null,h('b',null,k7LabText(pf[i][0])),' · ',subtitle);
  const tag=(icon,name)=>h('h2',null,h(icon,{'aria-hidden':true}),G(name));
  const storageText=xu
    ?G('Sınıf oturumunda kaydedilir|Saved in classroom session')
    :(k6Save.blocked||wu)
      ?G('Geçici oturum · Kayıt duraklatıldı|Temporary session · Saving paused')
      :G('Bu cihazda otomatik kaydedilir|Saved automatically on this device');

  return h('div',{className:'k8home'},
    h('div',{className:'k8top'+(hasShortcuts?'':' k8singleTop')},
      h('section',{className:'k8today'},
        h('img',{className:'k8heroArt',alt:'',src:Cf[lab],width:640,height:306}),
        h('div',{className:'k8copy'},
          h('div',{className:'k8eyebrow'},
            h('span',null,G(allCoreDone?'48 ana görev tamamlandı|All 48 core missions done':'Bugünkü dersim|Today’s lesson')),
            today&&h('span',null,G('Hafta |Week ')+week+' / 12'),
            mergesResume&&h('span',{className:'k8mergeChip'},'↺ ',G('Kaldığım yer|Where I left off')),
            mergesClass&&classTask&&h('span',{className:'k8mergeChip k8classChip'},
              classTask.done?'✓ ':'★ ',G('Sınıf görevim|My class assignment'),' · ',classTask.group,classTask.date?' · '+classTask.date:'')),
          h('h1',null,today?k7LabText(pf[lab][0]):G('48 ana görevi tamamladın!|You finished all 48 core missions!')),
          today
            ?h('p',null,k8MissionLabel(lab,today.mission))
            :optionalExtra
              ?h('p',null,G('Tüm ana dersler bitti. İstersen isteğe bağlı ek deneyleri keşfedebilir veya gelişimini inceleyebilirsin.|All core lessons are complete. You can optionally explore extra experiments or review your progress.'))
              :h('p',null,G('48 ana görev ve 24 ek deneyin tamamını bitirdin. Deneylerini ve raporlarını inceleyebilirsin.|You finished all 48 core missions and 24 extra experiments. Review your experiments and reports.')),
          mergesClass&&classTask?.desc&&h('details',{className:'k8heroDetails'},
            h('summary',null,G('Sınıf görevi açıklaması|Class assignment details')),
            h('p',null,classTask.desc)),
          h('div',{className:'k8actions'},
            action(primaryLabel,startPrimary,'k8start'),
            optionalExtra&&h('button',{type:'button',className:'k8how k8optBtn',onClick:()=>k8Open(ctx,optionalExtra.lab,optionalExtra.mission)},
              G('İsteğe bağlı ek deney|Optional extra'),': ',k7LabText(pf[optionalExtra.lab][0]),' · ',G(Academy.missionLabel(optionalExtra.mission)),h(F,{'aria-hidden':true})),
            h('button',{type:'button',className:'k8how',onClick:()=>setHelp(true)},h(li,{'aria-hidden':true}),G('Nasıl oynanır?|How to play'))))),
      hasShortcuts&&h('div',{className:'k8shortcuts'},
        separateResume&&h('section',{className:'k8resumeCard'},
          tag(xt,'Kaldığım görev|Where I left off'),
          subTitle(separateResume.lab,k8ResumeTitle(separateResume,user)),
          h('div',{className:'k8actions'},
            action('Kaldığım göreve dön|Return to my mission',()=>k8Resume(ctx,separateResume)),
            h('small',null,'⏳ ',G('Devam ediyor|In progress')))),
        separateClass&&h('section',{className:'k8classCard'},
          tag(or,'Sınıf görevim|My class assignment'),
          h('div',{className:'k8chipRow'},
            h('span',{className:'k8statusTag'+(separateClass.done?' isDone':'')},
              separateClass.done?'✓ '+G('Tamamlandı|Completed'):'★ '+G('Atanan görev|Assigned task')),
            separateClass.mergesResume&&h('span',{className:'k8statusTag'},'↺ ',G('Kaldığım yer|Where I left off'))),
          subTitle(separateClass.lab,k8MissionLabel(separateClass.lab,separateClass.mission)),
          separateClass.desc&&h('details',null,
            h('summary',null,G('Görev açıklaması|Assignment details')),
            h('p',null,separateClass.desc)),
          h('div',{className:'k8actions'},
            action(separateClass.done?'Tekrar aç|Revisit':separateClass.mergesResume?'Öğrenmeye devam et|Continue learning':'Sınıf görevini aç|Open class assignment',
              ()=>separateClass.mergesResume&&separateClass.resume?k8Resume(ctx,separateClass.resume):k8Open(ctx,separateClass.lab,separateClass.mission)),
            h('small',null,separateClass.group,separateClass.date?' · '+separateClass.date:''))))),
    h(Academy.WeekProgress,{user,current:today?.lab,translate:G,title:i=>k7LabText(pf[i][0])}),
    h('a',{className:'k13home',href:'#swarm/architect'},
      h('strong',null,G('12. hafta · Final projem|Week 12 · My final project')),
      h('span',null,G('Tasarla, sına ve sun|Design, test and present'),h(F,{'aria-hidden':true}))),
    h('details',{className:'k8fold k8all',open:allOpen,onToggle:e=>setAllOpen(e.currentTarget.open)},
      h('summary',null,
        h('span',null,h(_e,{'aria-hidden':true}),G('Tüm laboratuvarlar|All labs')),
        h('small',null,G('12 laboratuvar · Serbest keşif|12 labs · Explore freely'))),
      h(K8Catalogue,{user})),
    h('details',{className:'k8fold',onToggle:e=>setBadges(e.currentTarget.open)},
      h('summary',null,h('span',null,h(re,{'aria-hidden':true}),G('Kazandığım rozetler|My earned badges'))),
      badges&&h(K6Page,{view:K8Badges,home:false})),
    h('div',{className:'k8who'},
      h('span',{className:'k8whoInfo'},
        h('strong',null,U.who),' · ',user.group,' · ',h('span',{className:'k8storageNote'},storageText)),
      !xu&&h('button',{type:'button',onClick:openLearners},G('Profil değiştir|Switch learner'))),
    h(K8Intro,{open:help,show:setHelp,lab,onStart:startPrimary,startLabel:primaryLabel}));
}
