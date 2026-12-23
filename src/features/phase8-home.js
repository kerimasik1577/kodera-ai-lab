// The class task is independent from the next uncompleted curriculum mission.
function k8Lesson(user){
  for(const lab of k7Weeks){
    for(let mission=0;mission<4;mission++)
      if(!gf(user.labs[lab],mission))return {lab,mission};
  }
  for(const lab of k7Weeks){
    for(const mission of [4,5])
      if(!gf(user.labs[lab],mission))return {lab,mission};
  }
  return null;
}
function k8Last(user){
  const saved=user.resume8;
  if(saved&&typeof saved.path==='string'&&iB.includes(saved.path)){
    const [slug,sub]=saved.path.split('/'), lab=ff.indexOf(slug);
    if(lab>=0)return {lab,path:saved.path,sub};
  }
  // Previous installations tracked lab events, but did not record discovery routes.
  let ts=0,lab=-1;
  user.labs.forEach((item,i)=>{
    const at=item.events.at(-1)?.time||0;
    if(at>ts){ts=at;lab=i}
  });
  return lab<0?null:{lab,path:ff[lab]};
}
function k8Remember(lab,tab,mission){
  const {activity,user}=pd(), sub=activity||tab;
  x.useLayoutEffect(()=>{
    if(k6Projection)return;
    const path=ff[lab]+(sub?'/'+sub:'');
    if(user.resume8?.path!==path){user.resume8={path};rd()}
  },[user,lab,sub,mission]);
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
  ctx.redraw();
  ctx.move(ff[lab]);
}
function k8ResumeTitle(last,user){
  const {lab,sub}=last,slug=ff[lab];
  if(sub==='practice')return G(koderaPracticeSpecs()[slug][0]);
  if(sub==='trail')return G('Deney rotası|Experiment trail');
  if(lab<3&&sub&&rf[lab].indexOf(sub)>0)return G(af[lab][rf[lab].indexOf(sub)]);
  return G(hf[lab][user.labs[lab].mission||0][0]);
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
function ep(){
  const h=x.createElement,ctx=pd(),{user,group,openLearners}=ctx;
  const [help,setHelp]=x.useState(false),[badges,setBadges]=x.useState(false);
  const next=k8Lesson(user),last=k8Last(user);
  const lab=next?.lab??last?.lab??0,week=k7Weeks.indexOf(lab)+1;
  const classLab=k7Weeks.includes(group.lab)?group.lab:0;
  const classTask=Number.isInteger(group.mission)&&hf[classLab][group.mission]?group.mission:0;
  const assigned=gf(user.labs[classLab],classTask);
  const total=user.labs.reduce((sum,s)=>sum+_f(s),0);
  const xp=user.labs.reduce((sum,s)=>sum+vf(s),0);
  const action=(label,onClick,style='')=>h('button',{type:'button',className:'k8action '+style,onClick},
    G(label),h(F,{'aria-hidden':true}));
  const subTitle=(i,subtitle)=>h('p',null,h('b',null,G(pf[i][0])),' · ',subtitle);
  const tag=(icon,name)=>h('h2',null,h(icon,{'aria-hidden':true}),G(name));
  return h('div',{className:'k8home'},
    h('div',{className:'k8top'},
      h('section',{className:'k8today'},
        h('img',{className:'k8heroArt',alt:'',src:Cf[lab],width:640,height:306}),
        h('div',{className:'k8copy'},
          h('div',{className:'k8eyebrow'},h('span',null,G('Bugünkü dersim|Today’s lesson')),
            next&&h('span',null,G('Hafta |Week ')+week+' / 12')),
          h('h1',null,next?G(pf[lab][0]):G('72 görevi tamamladın!|You finished all 72 missions!')),
          next?h('p',null,G(next.mission<4?'Görev |Mission ':'Ek görev |Extra mission '),next.mission+1,' · ',G(hf[lab][next.mission][0])):
            h('p',null,G('Şimdi deneylerini ve öğrendiklerini gözden geçir.|Review your experiments and what you learned.')),
          h('div',{className:'k8actions'},
            next?action('Derse başla|Start lesson',()=>k8Open(ctx,lab,next.mission),'k8start'):
              action('Gelişimimi gör|Review progress',()=>ctx.move('progress'),'k8start'),
            h('button',{className:'k8how',onClick:()=>setHelp(true)},h(li,{}),G('Nasıl oynanır?|How to play'))))),
      h('div',{className:'k8shortcuts'},
        h('section',null,tag(xt,'Kaldığım yerden devam et|Continue where I left off'),
          last?subTitle(last.lab,k8ResumeTitle(last,user)):
            h('p',null,G('İlk dersi açtığında buradan devam edebilirsin.|Open your first lesson to resume it here.')),
          last&&action('Devam et|Resume',()=>{k8ResumeRecord=user.labs[last.lab];ctx.move(last.path)})),
        h('section',null,tag(or,'Sınıf görevim|My class assignment'),
          subTitle(classLab,G(hf[classLab][classTask][0])),
          group.desc&&h('details',null,h('summary',null,G('Görev açıklaması|Assignment details')),h('p',null,group.desc)),
          h('div',{className:'k8actions'},action(assigned?'Tekrar aç|Revisit':'Görevi aç|Open mission',()=>k8Open(ctx,classLab,classTask)),
            h('small',null,assigned?'✓ ':'',user.group,group.date?' · '+group.date:''))))),
    h('section',{className:'k8week'},
      h('div',{className:'k8row'},h('h2',null,G('Haftalık öğrenme yolculuğum|My weekly learning journey')),
        h('a',{href:'#progress'},total,`/48 `,G('ana görev|core missions'),' · ',xp,' XP →')),
      h('ol',null,...k7Weeks.map((i,n)=>{
        const done=_f(user.labs[i]),label=G(pf[i][0])+' · '+done+'/4';
        return h('li',{key:i,title:label,'aria-current':next&&lab===i?'step':undefined,
          className:done===4?'k8done':''},h('span',null,G('H|W')+(n+1),done===4?' ✓':''),
          h('progress',{value:done,max:4,'aria-label':label}));
      }))),
    h('a',{className:'k13home',href:'#swarm/architect'},
      h('strong',null,G('12. hafta · Final projem|Week 12 · My final project')),
      h('span',null,G('Tasarla, sına ve sun|Design, test and present'),h(F,{}))),
    h('details',{className:'k8fold k8all'},
      h('summary',null,h('span',null,h(_e,{}),G('Tüm laboratuvarlar|All labs')),h('small',null,G('12 laboratuvar · Serbest keşif|12 labs · Explore freely'))),
      h(K8Catalogue,{user})),
    h('details',{className:'k8fold',onToggle:e=>setBadges(e.currentTarget.open)},
      h('summary',null,h('span',null,h(re,{}),G('Kazandığım rozetler|My earned badges'))),
      badges&&h(K6Page,{view:K8Badges,home:false})),
    h('div',{className:'k8who'},h('button',{disabled:xu,onClick:openLearners},
      U.who,' · ',user.group,!xu&&' · '+G('Öğrenci değiştir|Switch learner'))),
    h(K8Intro,{open:help,show:setHelp,lab}));
}
