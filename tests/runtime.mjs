import {readFileSync} from 'node:fs';
import {runInNewContext} from 'node:vm';
import {webcrypto} from 'node:crypto';
import assert from 'node:assert/strict';
const read = file => readFileSync(new URL('../'+file,import.meta.url),'utf8');

export function runtime(offline=false,schoolFetch=null) {
  const memory = new Map();
  const noop = () => {};
  const context2d = new Proxy({
    getImageData:()=>({data:new Uint8Array(400)}),createLinearGradient:()=>({addColorStop:noop})
  }, {get:(target,k)=>target[k]??noop});
  const env = {
    fetch:schoolFetch, AbortSignal, history:{replaceState:noop}, scrollTo:noop,
    console, crypto:webcrypto, URL, URLSearchParams, TextEncoder, TextDecoder, performance,
    setTimeout:noop, clearTimeout:noop, setInterval:noop, clearInterval:noop,
    location:{hash:'',search:'',href:'https://example.org/'},
    navigator:{userAgent:'test',language:'tr-TR'}, HTMLElement:class{}, MutationObserver:class{observe(){}},
    addEventListener:noop, document:{
      querySelectorAll:()=>[],addEventListener:noop,documentElement:{},
      createElement:()=>({style:{},setAttribute:noop,toDataURL:()=>'',getContext:()=>context2d})
    },
    localStorage:{
      getItem:k=>memory.get(k)??null,setItem:(k,v)=>memory.set(k,String(v)),removeItem:k=>memory.delete(k)
    }
  };
  env.window=env.self=env;
  const run=source=>runInNewContext(source,env,{timeout:15000,displayErrors:false});
  if(!offline&&!schoolFetch) run(read('samples/teaching.js'));
  const html=read(schoolFetch?'classroom/generated/lab.html':offline?'offline.html':'index.html');
  const begin=html.indexOf('<script>'),end=html.lastIndexOf('var cB=pm.createRoot');
  assert.ok(begin>=0 && end>begin,'Expected the release app and React entry point');
  // Load the actual release up to the DOM mount. No test APIs are shipped to students.
  run(html.slice(begin+8,end)+`
  {
    const noop=()=>{};
    let context;
    x={...x, useState:v=>[typeof v==='function'?v():v,noop],useEffect:noop,useLayoutEffect:noop,
      useSyncExternalStore:(_,read)=>read(),useMemo:fn=>fn(),useCallback:fn=>fn,useRef:current=>({current}),useContext:()=>context,useId:()=>'id'};
    function render(path) {
      location.hash='#'+path;
      const nodes=[];
      function visit(node) {
        if (!node||typeof node!=='object')return;
        if (Array.isArray(node))return node.forEach(visit);
        if (node.type===fd.Provider)context=node.props.value;
        if (typeof node.type==='function'&&!node.type.prototype?.isReactComponent)
          return visit(node.type(node.props));
        nodes.push(node);
        visit(node.props?.children);
      }
      visit(sB());
      const find=cls=>nodes.filter(node=>node.props?.className?.split?.(' ').includes(cls));
      return {context,find};
    }
    const student=vu('7A');
    U.users.Ada=student;U.who='Ada';U.groups['7A']={lab:0,mission:0,level:1};
    U.settings.graphics6='flat';
    window.testApi={
      ${schoolFetch?'start:k15Start,sync:k15Sync,room:k15,route:k15Route,mistake:k15Mistake,store:k15Storage,':''}
      Academy,labels:ff.map((_,i)=>({name:pf[i][0],tasks:k7Missions(i).map(m=>m[0])})),student,render,open:k8Open,state:U,validate:k6Validate,quiz:uF,
      question:k11QuestionMeta,outcomes:k11OutcomeList,practice:koderaPracticeSpecs(),valid:k7ValidPractice,
      models:koderaPracticeModels(window),saved:p5ReadPhase4,trails:koderaInvestigations(),
      draft:k13Draft,topics:k13Topics,reports:k13Reports};
  }})();`);
  return {...env.testApi, storage:env.localStorage, materials:env.__KODERA_P5_MATERIALS__, city:env.__KODERA_CITY__};
}
