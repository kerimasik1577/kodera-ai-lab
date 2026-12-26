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
  once(old,read('src/features/phase8-home.js')+'\n');
  once('Object.assign(i,a),n(),t(),r(G(`Sınıf görevi günce','Object.assign(i,a,{assigned:!0}),n(),!xu&&td(),t(),r(G(`Sınıf görevi günce');
  once('U.who!==e&&(U.who=e,w(),E(`home`)','U.who!==e&&(U.who=e,w(),!xu&&td(),E(`home`)');
  once('r(a,`selectMission`,null,e+``)','r(a,`selectMission`,null,e+``),!xu&&td()');
  once('k7UseWorkspace(t,n,r,c,p,o);','k7UseWorkspace(t,n,r,c,p,o);k8Remember(t,o,p);');
  once('if(discovery || mission<0 || mission>5) return;', 'if(k8Resuming(state) || discovery || mission<0 || mission>5) return;');
  once('function vF({Scene:e})',read('src/features/phase8-lab.js')+'\nfunction vF({Scene:e})');
  once('e?.isConnected&&e.focus?.({preventScroll:!0})',
    '(e?.isConnected?e:document.querySelector(`.k8picker,.k8head [data-modal],.k8head button,.k8how,.k8start,main button,main a`))?.focus?.({preventScroll:!0})');
  once('W.jsx(K6Notice,{}),W.jsx(K6Bar,{})','W.jsx(K6Notice,{}),(_<0||k6Projection)&&W.jsx(K6Bar,{})');
  once('let v=_f(n)===4;return W.jsxs(W.Fragment,{children:[',
    'let v=_f(n)===4;return W.jsxs(W.Fragment,{children:[!k6Projection?W.jsx(K8Lab,{Scene:e,mode:c,mission:m,missions:h,select:_,show:u,hint:d,toggle:f}):W.jsxs(W.Fragment,{children:[');
  once('openJournal:()=>u(`journal`)})]}),l===`steps`','openJournal:()=>u(`journal`)})]})]}),l===`steps`');
  const many=(prefix,count)=>{
    if(app.split(prefix).length!==count+1)throw Error('Expected '+count+' layout slots for '+prefix);
    app=app.replaceAll(prefix,prefix.replace('"div"','K8Split').replace('`div`','K8Split'));
  };
  const grid='return W.jsxs("div", {\n    className: "';
  many(grid+'nnMainGrid"',35);
  many(grid+'socSplit rlMainGrid"',4);
  many(grid+'socFlow",\n    children: [\n      W.jsxs("div", {\n        className: "panel line spread wrapLine"',7);
  many('W.jsxs("div", {\n        className: "feedGrid reelsFeedGrid"',1);
  for(const type of ['workGrid','workGrid trainingGrid','workGrid sortPanel','cityGrid ','lexGrid','lexGrid generate','two corpusEditor','socSplit'])
    many('W.jsxs(`div`,{className:`'+type+'`',type==='socSplit'?2:1);
  const bubble='return W.jsxs(`div`,{className:`panel socFlow`,children:[W.jsxs(`div`,{className:`line spread`,children:[W.jsx(`h2`,{children:G(`Bir filtre balonu nasıl oluşur?';
  once(bubble,bubble.replace('`div`','K8Bubble'));
  return app;
}
