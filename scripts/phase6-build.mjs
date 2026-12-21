// Small assertions guard integrations with the original compiled runtime.
import fs from 'node:fs';
import path from 'node:path';
export function wire6(app,read,root,offline){
 const once=(from,to)=>{
  if(app.split(from).length!==2)throw Error('Phase 6 integration point changed: '+from);
  app=app.replace(from,()=>to);
 };
 let count=0;
 if(!offline)app=app.replace(/("\.\.\/media\/sample(\d+)\.webp":`)(data:image\/webp;base64,)([a-zA-Z0-9+/=]+)`/g,(_,head,i,prefix,data)=>{
  const file='samples/tile-'+i+'.webp';
  fs.mkdirSync(path.join(root,'samples'),{recursive:true});
  fs.writeFileSync(path.join(root,file),Buffer.from(data,'base64'));
  count++;
  return head+file+'`';
 });
 if(!offline&&count!==12)throw Error('Expected 12 training sheets');
 once('function sB(){',read('src/features/phase6.js')+'\n'+read('src/features/phase6-access.js')+'\n'+['cases','measure','report','pilot'].map(n=>read('src/features/phase6-'+n+'.js')).join('\n')+'\nfunction sB(){');
 once('close:e,children:[[[n.dark?nc:Ti','close:e,children:[W.jsx(K6Prefs,{}),[[n.dark?nc:Ti');
 // Keep existing 2D renderers for the first three labs.
 once("},[e.route,e.map])","},[e.route,e.map,k6quality()])");
 once('e.map?null:bO(', 'e.map||k6Flat()?null:bO(');
 once('let e=vk(d.current,c)', 'let e=k6Flat()?null:vk(d.current,c)');
 once('u.current=null}},[l.lang])','u.current=null}},[l.lang,k6quality()])');
 once('try{r=Sj(e)}','try{r=k6Flat()?null:Sj(e)}');
 once('h.current=null}},[c,r])','h.current=null}},[c,r,k6quality()])');
 once('Math.min(I,Math.sqrt(156e4','Math.min(I,k6Dpr(),Math.sqrt(156e4');
 once('Math.min(devicePixelRatio,1.5,Math.sqrt(96e4','Math.min(devicePixelRatio,k6Dpr(),1.5,Math.sqrt(96e4');
 once('Math.min(window.devicePixelRatio||1,1.25,1080/C)','Math.min(window.devicePixelRatio||1,k6Dpr(),1.25,1080/C)');
 once('W.jsx(k,{}):W.jsx(`a`,{href:Su.role','W.jsx(K6Page,{view:k,home:m===`home`}):W.jsx(`a`,{href:Su.role');
 once('function td(){if(xu)', 'function td(){if(k6Projection)return;if(xu)');
 once('W.jsx(oB,{children:A?', 'W.jsx(K6Bar,{}),W.jsx(oB,{children:k6Projection&&_<0&&m!==`home`?W.jsx(`a`,{href:`#home`,children:G(`Laboratuvarlar|Labs`)}):A?');
 once('},m+U.who)]','},JSON.stringify([m,U.who,k6Revision]))]');
 once('W.jsx(KoderaJourney,{lab:', '!k6Projection&&W.jsx(KoderaJourney,{lab:');
 once('W.jsx(KoderaPractice,{lab:', '!k6Projection&&W.jsx(KoderaPractice,{lab:');
 once('G(`English version|Türkçe sürüm`)','G(`EN · English version|TR · Türkçe sürüm`)');
 once('children:[`Kodera`,W.jsx(`em`','children:[`Kodera `,W.jsx(`em`');
 once('let v=``;function y(e){l=requestAnimationFrame(y);let n=o.current','let v=``,tick6=k6Time.step;function y(e){l=requestAnimationFrame(y);let n=o.current');
 once('let h=i?0:a,g=!1;','let h=i?0:k6Delta(a,tick6),g=!1;tick6=k6Time.step;');
 once('let e,t=0,n=r=>{t||=r;let i=Math.min((r-t)/(a?400:3210),1);','let e,t=0,ms6=0,step6=k6Time.step,n=r=>{t||=r;ms6+=1000*k6Delta((r-t)/1000,step6);step6=k6Time.step;t=r;let i=Math.min(ms6/(a?400:3210),1);');
 once('let e,n=0,r=0,a=0,o=0,u=0;function d(c)','let e,n=0,r=0,a=0,o=0,u=0,tick6=k6Time.step;function d(c)');
 once('Math.min(.18,(c-n)/1e3)*R.current:0;if(n=c','k6Delta(Math.min(.18,(c-n)/1e3),tick6)*R.current:0;tick6=k6Time.step;if(n=c');
 once('var hu=`kodera-studio-3`',read('src/features/phase6-storage.js')+'\nvar hu=`kodera-studio-3`');
 once('load:()=>JSON.parse(e.getItem(hu)||`null`),save:t=>e.setItem(hu,JSON.stringify(t))','load:()=>k6Load(e),save:t=>k6Write(e,t)');
 once('W.jsx(K6Bar,{}),W.jsx(oB,','W.jsx(K6Notice,{}),W.jsx(K6Bar,{}),W.jsx(oB,');
 once('children:G(`Yenile|Reload`)})]}):this.props.children', 'children:G(`Yenile|Reload`)}),W.jsx(`button`,{onClick:()=>{U.settings.graphics6="flat";td();location.reload()},children:G("2B görünüm|2D view")})]}):this.props.children');
 once('try{xu||Tu(gu?.load())}catch{Object.assign(U,bu()),wu=!0}', 'try{xu||Tu(gu?.load())}catch{Object.assign(U,bu());wu=!0;k6Save.blocked=true;k6Save.status="broken"}');
 once('n.src=eg(e*64),await n.decode(),t.clearRect', 'n.src=eg(e*64);try{await n.decode()}catch{tg=null;window.dispatchEvent(new Event("k6media"));throw Error("image")};t.clearRect');
 once('src:Cf[a],alt:``,draggable:!1','src:Cf[a],alt:``,draggable:!1,loading:wk>3?"lazy":"eager",decoding:"async",width:640,height:306');
 return app;
}
