// Keep the original catalogue, help dialog, projection and simulation controllers.
export function wire8(app,read) {
  const once=(from,to)=>{
    if(app.split(from).length!==2)throw Error('Phase 8 integration point changed: '+from.slice(0,65));
    app=app.replace(from,()=>to);
  };
  const slice=(from,to)=>{
    const a=app.indexOf(from), b=app.indexOf(to,a+from.length);
    if(a<0||b<0||a!==app.lastIndexOf(from))throw Error('Phase 8 boundary: '+from);
    return app.slice(a,b);
  };
  const old=slice('function ep(){let{user:e,group:t','function tp(e,t,n){let{sin:');
  const cards=slice('W.jsx(`div`,{className:`unitStack`',',W.jsxs(`div`,{className:`taskBanner`');
  const intro=old.slice(old.indexOf('o&&W.jsxs(Sd,{title:`Koda ile ilk deney'),-4);
  if(!intro.endsWith('})'))throw Error('Missing onboarding dialog');
  once(old,read('src/features/phase8-home.js')+'\nfunction K8Catalogue({user:e}){return '+cards+'}\n'+
    'function K8Intro({open:o,show:s,lab:l}){return '+intro+'}\n');
  once('k7UseWorkspace(t,n,r,c,p,o);','k7UseWorkspace(t,n,r,c,p,o);k8Remember(t,o,p);');
  once('if(discovery || mission<0 || mission>5) return;', 'if(k8Resuming(state) || discovery || mission<0 || mission>5) return;');
  return app;
}
