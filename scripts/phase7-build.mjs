// Named, single-match integration points for the bundled legacy controller.
export function wire7(app, read) {
  function once(from, to) {
    if (app.split(from).length !== 2) throw Error('Stage 7 integration: ' + from);
    app = app.replace(from, () => to);
  }
  once('function vF({Scene:e})', read('src/features/phase7.js') + '\nfunction vF({Scene:e})');
  once('iB=[...tB,...ff,', 'iB=[...tB,...ff,...ff.flatMap(l=>[l+"/trail",l+"/practice"]),');
  once('j={path:m,tab:h,move:E', 'j={path:m,activity:k7Activity(h),tab:k7Activity(h)?undefined:h,move:E');
  once('W.jsx(vF,{Scene:k},_)','W.jsx(vF,{Scene:k},_+":"+k7Activity(h))');
  once('x.useLayoutEffect(()=>{t>=3&&p>=0&&p!==n.mission&&r({mission:p})},[o]);',
       'k7UseWorkspace(t,n,r,c,p,o);');
  once('set:e=>t({page:e},`languageTab`','set:e=>t({page:e,mission:k7LanguageMission(e,0),...(e===2?{mode:0}:{})},`languageTab`');
  once('value:r,set:e=>n({mode:e})}),r===0?W.jsx(dP',
       'value:r,set:e=>n({mode:e,...(e<2?{mission:4+e}:{})})}),r===0?W.jsx(dP');
  once('href:`#`+of[t],children:', 'href:`#`+ff[t],children:');
  once(':af[t][1]),W.jsx(F,{}', ':pf[t][0]),W.jsx(F,{}');
  once('W.jsx(ef,{text:h[m][1]})','!k6Projection&&W.jsx(K7Return,{lab:t,state:n,mission:m,select:_}),W.jsx(ef,{text:h[m][1]})');
  once("let a=bf(n,t,e);","let a=k7Workspace(t,n,e);");
  once("function sB(){let[e,t]", "function sB(){if(!xu)k7Identities(U);let[e,t]");
  once('return iB.includes(e)?e:`home`','return k7Route(iB.includes(e)?e:k7Staff()?"teacher":"home")');
  once('function E(e,n=!0){if(iB.includes(e))','function E(e,n=!0){e=k7Route(e);if(iB.includes(e))');
  once('return xu&&Su.role===`teacher`!=(e===`teacher`)?null:',
       'return (xu?Su.role===`teacher`!=(e===`teacher`):e==="teacher"&&!k7Staff())?null:');
  once('A=!xu||(Su.role===`teacher`?', 'A=!xu?(m!=="teacher"||k7Staff()):(Su.role===`teacher`?');
  once('href:Su.role===`teacher`?', 'href:Su?.role===`teacher`?');
  once('className:`teachPicker`,children:pf.map(([e],t)=>W.jsxs(`button`',
       'className:`teachPicker`,children:k7Weeks.map(t=>W.jsxs(`button`');
  once('s({lab:t,mission:0}),children:[W.jsx(`img`,{src:Cf[t],alt:``}),G(e)]',
       's({lab:t,mission:0}),children:[W.jsx(`img`,{src:Cf[t],alt:``}),G(pf[t][0])]');
  once('onChange:e=>l(+e.target.value),children:hz.map((e,t)=>W.jsx(`option`,{value:t,children:G(e)},e))',
       'onChange:e=>l(+e.target.value),children:k7Weeks.map(t=>W.jsx(`option`,{value:t,children:G(hz[t])},t))');
  once('t.labs.map((e,t)=>{let n=wf[t];return W.jsxs(`span`,{className:`labPips',
       'k7Weeks.map(tIndex=>{let e=t.labs[tIndex];return ((t)=>{let n=wf[t];return W.jsxs(`span`,{className:`labPips');
  once('children:[W.jsx(n,{}),_f(e),`/4`]},t)}),','children:[W.jsx(n,{}),_f(e),`/4`]},t)})(tIndex)}),');
  const roster='`Model|Model`,`Şehir|City`,`Dil|Language`,`Sosyal|Social`,`Ajan|Arena`,`Beyin|Brain`,`Galaksi|Galaxy`,`Ses|Sound`,`Sanat|Diff`,`Dedektif|Detect`,`Adalet|Fair`,`Sürü|Swarm`';
  once(roster,'...k7Weeks.map(i=>['+roster+'][i])');
  once('h=k6Projection?hf[t]:koderaMissionCopy[t]','h=k6Projection?hf[t]:k7Missions(t)');
  const scene='let [webglFailed, setWebglFailed] = x.useState(!1);';
  if(app.split(scene).length!==9)throw Error("Expected eight 3D stages");
  app=app.replaceAll(scene,scene+" k7UseFallback(webglFailed);");
  return app;
}
