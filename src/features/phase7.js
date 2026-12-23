// A lab may open in its core task, a discovery workspace, or a specific activity.
const k7Weeks = [0,6,5,1,7,4,2,8,3,9,10,11];
function k7Activity(tab) {
  return tab === 'practice' || tab === 'trail' ? tab : '';
}
function k7LanguageMission(page,mode) {
  return [0,1,mode===1?5:4,2,3][page];
}
function k7Workspace(lab,state,mission) {
  const patch=bf(state,lab,mission);
  if (lab===1 && mission===4 && !state.mounted) patch.panel=0;
  return patch;
}
function k7UseWorkspace(lab,state,update,discovery,mission,tab) {
  // Only reset the workspace on entry. Mid-task moves to a test/report are intentional.
  x.useLayoutEffect(()=>{
    if(discovery || mission<0 || mission>5) return;
    const patch=k7Workspace(lab,state,mission);
    if(Object.keys(patch).some(k=>(state[k]??0)!==patch[k])) update(patch);
  },[lab,tab]);
}
function K7Return({lab,state,mission,select}) {
  if(lab>2 || state.training || state.sorting) return null;
  const start=k7Workspace(lab,state,mission);
  if(Object.keys(start).every(k=>(state[k]??0)===start[k]))return null;
  return x.createElement('button',{type:'button',className:'btn',onClick:()=>select(mission)},
    G('Görevin başladığı ekrana dön|Return to task start'));
}
function k7UseActivity(kind) {
  const {activity}=pd();
  const active=activity===kind;
  x.useLayoutEffect(()=>{
    if(!active)return;
    const target=document.querySelector(kind==='trail'?'.kj-head':'.kp-header');
    target?.focus({preventScroll:true});
    target?.scrollIntoView({block:'center'});
  },[active]);
  return active;
}
function k7Recommendation(item,user) {
  const lab=item.labIdx,slug=ff[lab];
  if(item.id.startsWith('rec-p4-'))return {path:slug+'/practice'};
  if(/^rec-(p3|hints)-/.test(item.id))return {path:slug+'/trail'};
  const marks=user.labs[lab].marks||{};
  const mapped=window.__KODERA_P5_OUTCOME_MAP__?.[lab]?.find(v=>v.id===item.outcomeId)?.marks;
  const pool=item.id.startsWith('rec-outcome-')&&mapped?.length?mapped:[0,1,2,3];
  return {path:slug,mission:pool.find(i=>!marks[i])??pool[0]};
}

// Static Pages supports separate views, not authentication. Existing school roles
// still come from the school service. A plain #teacher never opens the staff view.
function k7Staff() {
  if(xu)return Su?.role==='teacher';
  return new URLSearchParams(location.search).get('view')==='teacher'||
    document.documentElement.dataset?.edition==='teacher';
}
function k7Route(route) {
  if(route==='teacher'&&!k7Staff()) return 'home';
  return route;
}
function k7PackPath(){
  return k7Staff()?'samples/teaching.js':'samples/learning.js';
}
function k7Order(items){
  return items.slice().sort((a,b)=>k7Weeks.indexOf(a.labIdx)-k7Weeks.indexOf(b.labIdx));
}
