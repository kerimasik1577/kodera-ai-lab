// A projected session uses a temporary, blank in-memory learner.
let k6Projection=null,k6Revision=0;
function k6Board(redraw,show,move){
 if(xu)return;
 if(k6Projection){U=k6Projection;k6Projection=null}
 else{
  td();k6Projection=U;U=bu();
  U.settings={...k6Projection.settings,present:true,large:true,contrast6:true,dark:false};
  U.users={Demo:U.users[U.who]};U.who='Demo';
 }
 k6Revision++;show(null);move('home');redraw(false);
}
function K6Access(){
 const {redraw,show,move}=pd(),h=x.createElement,s=U.settings;
 return h('div',{className:'k6choices'},
   !xu&&h('button',{type:'button',id:'k6board',onClick:()=>k6Board(redraw,show,move)},G(k6Projection?'Tahtadan çık|Exit board':'Akıllı tahta · Geçici oturum|Smartboard · Temporary session')),
   ...[['contrast6','Yüksek kontrast|High contrast'],['palette6','Renk körlüğüne uygun palet|Color-blind friendly palette'],['reduce6','Hareketi azalt|Reduce motion']].map(([k,label])=>
     h('label',{key:k},h('input',{type:'checkbox',checked:k==='reduce6'?k6Reduced():!!s[k],onChange:e=>{s[k]=e.target.checked;redraw()}}),G(label))),
   h('small',null,G('Klavye ile Tab ve Enter kullan. 2B modunda sürükleme yerine düğmeleri ve ok tuşlarını kullanabilirsin.|Use Tab and Enter. In 2D, use buttons and arrow keys instead of dragging.'))
 )
}
function k6Delta(ms,step){
 if(k6Time.paused)return step!==k6Time.step ? .1 : 0;
 return ms*k6Time.rate;
}
function K6Bar(){
 const {idx,path,redraw,show,move,s,cfg}=pd(),h=x.createElement;
 const [hide,set]=x.useState(true),[explain,tell]=x.useState(false);
 const lab=idx>=0, board=!!k6Projection;
 x.useLayoutEffect(()=>{k6Time.paused=false;k6Time.step=0;k6Time.rate=1},[idx]);
 x.useLayoutEffect(()=>{
   const root=document.body.dataset;
   root.board=String(board);root.contrast=String(!!cfg.contrast6);
   root.palette=String(!!cfg.palette6);root.reduce=String(k6Reduced());
   root.panels=String(board&&hide);root.explain=String(board&&explain);
 },[board,hide,explain,cfg.contrast6,cfg.palette6,cfg.reduce6]);
 x.useEffect(()=>{
   if(!lab)return;
   const update=()=>{
     const main=document.querySelector('main');
     for(const el of main?.querySelectorAll('canvas:not([aria-label])')||[]){
       const caption=el.closest('[aria-label]')?.getAttribute('aria-label')||G(pf[idx][0]);
       el.setAttribute('role','img');el.setAttribute('aria-label',caption+' · '+G('Metin ve kontroller için 2B görünüm|Use 2D view for text and controls'));
     }
   };
   update();const watch=new MutationObserver(update);watch.observe(document.querySelector('main'),{childList:true,subtree:true});
   return ()=>watch.disconnect();
 },[path,idx,cfg.lang]);
 function btn(name,cb,props){return h('button',{type:'button',onClick:cb,...props},G(name))}
 const order=[0,6,5,1,7,4,2,8,3,9,10,11],at=order.indexOf(idx);
 function reset(){U.users[U.who].labs[idx]=_u(idx);k6Revision++;redraw(false)}
 function go(dir){move(ff[order[at+dir]])}
 function toggle(paused,step=false){
   k6Time.paused=paused;if(step)k6Time.step++;redraw(false);
 }
 const control=lab&&idx!==3&&h('details',{className:'k6ctrl'},
   h('summary',null,G('Görünüm ve hareket|View and motion')),
   h('div',{className:'k6row'},
     btn(k6Flat()?'3B otomatik|Auto 3D':'2B görünüm|2D view',()=>{cfg.graphics6=k6Flat()?'auto':'flat';redraw()}),
     h('label',null,G('Sahne hızı |Scene speed '),h('select',{value:k6Time.rate,onChange:e=>{k6Time.rate=+e.target.value;redraw(false)}},...[.25,.5,1,1.5,2].map(v=>h('option',{key:v,value:v},v+'×')))),
     btn(k6Time.paused?'Devam|Resume':'Duraklat|Pause',()=>toggle(!k6Time.paused)),
     btn('Tek adım|Single step',()=>toggle(true,true)),
     btn('Animasyonu başa al|Restart animation',()=>{k6Time.restart++;toggle(false)})),
   h('small',{role:'status'},G('Sahne animasyonu ve sürüş için. Eğitim, ses ve deney hesapları kendi kontrollerini kullanır.|For scene animation and driving. Training, audio and calculations have separate controls.')),
   idx===7&&h('p',null,G('Sesin metin karşılığı için 2B grafikte her bandın numarası ve şiddeti yazılıdır. Soldaki bantlar pes, sağdakiler tiz sesleri gösterir.|The 2D chart lists each band and its strength. Low pitches appear on the left and high pitches on the right.'))
 );
 if(!board)return control;
 return h('section',{className:'k6board','aria-label':G('Akıllı tahta|Smartboard')},
   h('div',{className:'k6row'},h('strong',null,G('Tahta · Kaydedilmez|Board · Unsaved')),
    lab&&btn('← Geri|← Back',()=>go(-1),{disabled:at<=0}),
    btn('İleri →|Next →',()=>go(1),{disabled:at===11}),
    lab&&btn(hide?'Panelleri aç|Show panels':'Panelleri gizle|Hide panels',()=>set(!hide)),
    lab&&btn(explain?'Yanıtları göster|Show answers':'Anlatım · Yanıtları gizle|Explain · Hide answers',()=>tell(!explain)),
    lab&&btn('Deneyi sıfırla|Reset experiment',reset),
    document.fullscreenEnabled&&btn(document.fullscreenElement?'Ekranı küçült|Exit full screen':'Tam ekran|Full screen',()=>{(document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen()).catch(()=>{})}),
    btn('Tahtadan çık|Exit board',()=>k6Board(redraw,show,move))),control)
}
