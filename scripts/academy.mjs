import {buildSync} from 'esbuild';
import {runInNewContext} from 'node:vm';

// One compiled module serves both the build (asset/scene manifest) and the
// classic browser bundle. No network requests or second React runtime.
export function compileAcademy(root) {
  const {outputFiles} = buildSync({
    absWorkingDir:root, entryPoints:['src/academy/index.ts'],
    bundle:true, write:false, format:'iife', globalName:'Academy',
    tsconfigRaw:{compilerOptions:{jsxFactory:'x.createElement',jsxFragmentFactory:'x.Fragment'}}, platform:'browser', target:'es2020', charset:'utf8', legalComments:'none'
  });
  const source = outputFiles[0].text;
  const {labs, slugs, weeks, paths} = runInNewContext(source + '\nAcademy', {});
  if (labs.length !== 12 || new Set(slugs).size !== labs.length ||
      weeks.some((slot,i) => labs[slot].week !== i+1) || new Set(paths).size !== paths.length ||
      labs.some(lab => !/^[a-zA-Z][a-zA-Z0-9]*$/.test(lab.scene) ||
        lab.events.some(events => !events.length))) throw Error('Invalid academy catalog');
  return {source,labs};
}

// Only the legacy bundle uses positional variables. Replace each section once,
// fail on a changed boundary and keep all routing rules in the typed module.
export function wireAcademy(app, {source,labs}) {
  function section(start,end,value) {
    const i=app.indexOf(start), j=app.indexOf(end,i+start.length);
    if(i<0 || j<0 || app.lastIndexOf(start)!==i || j-i>3500)throw Error('Academy integration changed at '+start);
    app=app.slice(0,i)+value+app.slice(j);
  }
  section('var rf=[[``,`photo`',',af=[','\n/* academy:start */\n'+source+'\n/* academy:end */\nvar rf=Academy.legacyTabs');
  section('ff=[`training`,`city`',',pf=[','ff=Academy.slugs');
  section('iB=[...tB,...ff,',',aB=','iB=[...tB,...Academy.paths]');
  section('function bf(e,t,n){let r={mission:n};','var xf=', 'function bf(e,t,n){return Academy.workspace(t,e,n)}');
  section('c=t>=3?0:Math.max(0,rf[t].indexOf(o))',',[l,u]=','c=Academy.discoveryIndex(t,o)');
  section('p=t===3&&o?o===`feed`',';k7UseWorkspace','p=Academy.selectedMission(t,o,n.mission)');
  section('function _(e){let a=k7Workspace(t,n,e);','r(a,`selectMission`',
    'function _(e){let a=k7Workspace(t,n,e);if(Academy.getLab(t).tabs||c)s(Academy.missionPath(t,e));');
  section('k=[hI,EL,xP,sm,','[_]||{home:ep','k=['+labs.map(l=>l.scene).join(',')+']');
  section('s=rf[r].indexOf(a),c=r!==3&&s>0,','[l,u]=x.useState(o)',
    's=Academy.discoveryIndex(r,a),c=s>0,');
  section('gf=(e,t)=>!!e?.marks?.[t]',',J=[`Plastik', 'gf=Academy.done,_f=Academy.count,vf=Academy.xp');
  section('if(e&&e.marks){let pm=b.marks', 'w()}},redraw:w',
    'const earned=Academy.applyUpdate(b,_,e,t,n,!!k6Projection);'+
    'if(typeof k9AfterUpdate==="function")k9AfterUpdate(b,_,e,t,n,earned,!!k6Projection);'+
    'if(t)ud(b,t,r);for(const task of earned){ud(b,"mission",String(task));_d(2);'+
    'T(G(hf[_][task][0])+"  +"+Academy.points(task)+" XP",task)}');
  return app;
}
