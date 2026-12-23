// Koda observes explicit checks. Never infer a mistake from an unearned mark,
// an exploratory slider, an intermediate step or a model's incorrect prediction.
const k9Listeners=new WeakMap();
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
function k9Observe(s,event,mark,patch){
  if(!k9Listeners.has(s))return;
  if(Object.hasOwn(k9Graded,event)){
    const n=k9Graded[event];
    k9Check(s,n,mark===n);
  }else if(event==='compare'&&(s.mission===2||s.mission===4)){
    k9Check(s,s.mission,mark?.includes(s.mission));
  }else if(event==='feedBuild'){
    k9Check(s,3,patch.lastTest===4);
  }else if(event==='inspectCell'){
    k9Check(s,3,mark===3);
  }
}
function k9Transition(prev,action){
  if(action.correct)return {misses:0,level:0,why:'',control:'',notice:'progress'};
  const misses=Math.min(3,prev.misses+1);
  return {misses,level:misses,why:action.why,control:action.control,notice:'checked'};
}
