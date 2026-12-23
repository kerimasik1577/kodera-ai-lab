// Derive the classroom edition from the exact student build. Fail loudly if
// an integration point moves instead of silently publishing a local-only app.
import {readFileSync,writeFileSync,mkdirSync} from 'node:fs';
import {Script} from 'node:vm';
import {runtime} from '../tests/runtime.mjs';
const read=name=>readFileSync(new URL(name,import.meta.url),'utf8');
const output=new URL('./generated/',import.meta.url);
mkdirSync(output,{recursive:true});
const {Academy,labels}=runtime();
const catalog=Array.from(Academy.weeks,slot=>({slot,...labels[slot]}));
writeFileSync(new URL('catalog.json',output),JSON.stringify(catalog));
let app=read('../index.html');
function swap(from,to) {
  const start=app.indexOf(from);
  if(start<0||start!==app.lastIndexOf(from))throw Error('Classroom integration: '+from.slice(0,48));
  app=app.slice(0,start)+to+app.slice(start+from.length);
}
function section(from,end,to) {
  const i=app.indexOf(from),j=app.indexOf(end,i+from.length);
  if(i<0||j<i)throw Error(from);
  swap(app.slice(i,j),to);
}
swap('/*load-teaching-pack*/',read('../samples/learning.js'));
swap('xu=location.search.includes(`school`)&&location.protocol.startsWith(`http`)','xu=true');
app=app.replaceAll('window.localStorage','k15Storage').replaceAll(/\blocalStorage\b/g,'k15Storage');
swap('var hu=`kodera-studio-3`',read('./student.js')+'\nvar hu=`kodera-studio-3`');
swap('if(xu)Cu=!0;else if(!gu)','if(xu)k15Changed();else if(!gu)');
swap('function k7Route(route) {','function k7Route(route) {\n  route=k15Route(route);');
swap('active.receive({correct,why,control});','if(correct===false)k15Mistake(s,n);\n  active.receive({correct,why,control});');
swap('let p3Done = p3Runs > 0 ? 1 : 0;', 'let p3Done = p3Runs > 0 || lab.trail15 ? 1 : 0;');
swap('let p4Pass = p4.pass ? 1 : 0;', 'let p4Pass = (p4.saved ? p4.pass : lab.practice15) ? 1 : 0;');
swap('show:r};return W.jsxs(fd.Provider,','show:r};k15Tick(j);if(k15.data.room.policy==="paused")return W.jsx(K15Bar,{});return W.jsxs(fd.Provider,');
section('xu&&W.jsxs(`div`,{className:`line`,children:[W.jsx(`b`,{children:Su.name})','W.jsx(K6Notice,{})','W.jsx(K15Bar,{}),');
section("h('button',{type:'button',onClick:()=>k6Offline(redraw)}",'\n  )\n}',"h('small',null,G('Özel notların ve taslakların bu sekmede kalır. Çıkmadan önce çalışmalarını dışa aktar.|Private notes and drafts stay in this tab. Export work before leaving.'))");
section('(async function(){if(!xu)return;Su=await id(`state`);', '.then(()=>cB.render(W.jsx(sB,{})))','k15Start()');
swap('</head>',`<style>
.class15{font-size:.9rem;background:#102e52;color:white;padding:5px 3%;position:relative}
.class15>div{display:flex;align-items:center;justify-content:center;flex-wrap:wrap;gap:6px 14px}
.class15 button{font:inherit;color:white;background:#244b75;border:1px solid #7196bd;border-radius:8px;min-height:32px;height:auto;padding:5px 10px}
.class15 button:hover,.class15 .ask15{background:#9df1d8;color:#102e52}
.class15 h2,.class15 p{color:white;text-align:center;margin:8px auto;overflow-wrap:anywhere}
.class15:has(h2){min-height:100vh;padding-top:25vh}
</style></head>`);
new Script(app.slice(app.indexOf('<script>')+8,app.lastIndexOf('</script>')));
writeFileSync(new URL('lab.html',output),app);
