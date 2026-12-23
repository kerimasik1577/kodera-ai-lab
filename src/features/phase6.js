// Controls are local to a device. The animation clock never changes training data, GP or XP.
const k6Modes=['auto','high','balanced','low','flat'];
function k6quality(){return k6Modes.includes(U.settings.graphics6)?U.settings.graphics6:'auto'}
function k6Flat(){return k6quality()==='flat'}
function k6Low(){return k6quality()==='low'||(k6quality()==='auto'&&
 (navigator.hardwareConcurrency<=4||navigator.deviceMemory<=4))}
function k6Dpr(){return k6Low()?.72:k6quality()==='high'?1.75:1.25}
function k6Reduced(){return U.settings.reduce6??!!window.matchMedia?.('(prefers-reduced-motion: reduce)').matches}
const k6Time={rate:1,paused:false,step:0,restart:0};
function k6Clock(dom,renderer,fail){
  let visible=true,last=0,slow=0,eco=k6Low(),restart=k6Time.restart,step=k6Time.step;
  const observer=window.IntersectionObserver&&new IntersectionObserver(([entry])=>{
    visible=entry.isIntersecting;last=0;
  });
  observer?.observe(dom);
  const lost=e=>{e.preventDefault();fail()};
  dom.addEventListener('webglcontextlost',lost);
  return {
    time:0,
    advance(now){
      if(document.hidden||!visible){last=0;return false}
      const dt=last?now-last:0;
      if(k6quality()==='auto' && dt>40 && dt<1000 && !eco && ++slow>=8){
        eco=true;renderer.shadowMap.enabled=false;
      }
      if(last && dt<(eco?32:k6quality()==='high'?0:15))return false;
      last=now;
      if(restart!==k6Time.restart){restart=k6Time.restart;this.time=0}
      this.delta=0;
      if(!k6Time.paused&&!k6Reduced()){this.delta=Math.min(100,dt)*k6Time.rate;this.time+=this.delta}
      else if(step!==k6Time.step){this.delta=100;this.time+=100}
      step=k6Time.step;
      this.economy=eco;
      this.cap=eco?.72:k6Dpr();
      return true;
    },
    close(scene){
      observer?.disconnect();
      dom.removeEventListener('webglcontextlost',lost);
      const assets=new Set();
      scene.traverse(o=>{
        if(o.geometry)assets.add(o.geometry);
        if(o.shadow)assets.add(o.shadow);
        for(const m of [o.material].flat())if(m){
          assets.add(m);for(const v of Object.values(m))if(v?.isTexture)assets.add(v);
        }
      });
      for(const a of assets)a.dispose?.();
      scene.clear();dom.remove();
    }
  }
}
function K6Prefs(){
  const {redraw}=pd(),h=x.createElement;
  const update=(key,value)=>{U.settings[key]=value;redraw()};
  return h('section',{className:'k6pref'},
    h('label',null,G('Grafik kalitesi|Graphics quality'),
      h('select',{value:k6quality(),id:'k6quality',onChange:e=>update('graphics6',e.target.value)},
        ...['Otomatik|Automatic','Yüksek|High','Dengeli|Balanced','Düşük donanım|Low power','2B uyumluluk|2D compatibility'].map((l,i)=>h('option',{value:k6Modes[i]},G(l))))),
    h('small',null,G('Otomatik mod yavaş sahnelerde çözünürlüğü düşürür. 2B için WebGL gerekmez.|Auto reduces resolution on slow scenes. 2D works without WebGL.')),
    h(K6Access,null),k7Staff()&&h(K6Backup,null),
    h('button',{type:'button',onClick:()=>k6Offline(redraw)},G('Çevrim dışı HTML indir|Download offline HTML')),
    h('small',{role:'status'},G(k6Offline.status||'Harici videolar için bağlantı gerekir.|External videos need a connection.'))
  )
}
async function k6Offline(redraw){
  try{
    const read=async url=>{const r=await fetch(url);if(!r.ok)throw Error();return r};
    let page=await (await read(location.href)).text();
    const paths=[...new Set(page.match(/samples\/(?:tile|art)-\d+\.webp/g)||[])];
    for(let start=0;start<paths.length;start+=6)await Promise.all(paths.slice(start,start+6).map(async src=>{
      const b=await (await read(src)).blob();if(!b.type.startsWith('image/')||!b.size)throw Error();
      const uri=await new Promise((resolve,reject)=>{const fr=new FileReader();fr.onload=()=>resolve(fr.result);fr.onerror=reject;fr.readAsDataURL(b)});
      page=page.replaceAll(src,()=>uri);
    }));
    const marker='/*load-'+'teaching-pack*/';
    if(page.includes(marker)){
      const pack=await (await read(k7PackPath())).text();
      if(!pack.includes('__KODERA_P5_TEACHER__'))throw Error();
      page=page.replace(marker,()=>pack);
    }
    if(k7Staff())page=page.replace('<html lang="tr">','<html lang="tr" data-edition="teacher">');
    sd(page,'text/html;charset=utf-8',k7Staff()?'Kodera-teacher.html':'Kodera-offline.html');
    k6Offline.status='Hazır. Dosyayı bu cihazda açabilirsin.|Ready. Open the file on this device.';
  }catch{k6Offline.status='Çevrim dışı dosya için siteyi internet bağlantısıyla aç.|Open the online site to save an offline copy.'}
  redraw(false)
}
// Live projections use the exact arrays from the original lab controllers.
function K6Map(p){
  const h=x.createElement, g=G, els=[], [xy,move]=x.useState([0,0,0]);
  let label='',actions=null;
  const dot=(cx,cy,fill,r=6)=>els.push(h('circle',{cx,cy,r,fill}));
  const line=(x1,y1,x2,y2)=>els.push(h('line',{x1,y1,x2,y2,stroke:'#94aecd',strokeWidth:2}));
  const txt=(x,y,s)=>els.push(h('text',{x,y,textAnchor:'middle',fill:'#122e52',fontSize:13,fontWeight:700},s));
  const colors=U.settings.palette6?['#005a94','#b34900','#663c7a','#006752','#212121']:['#1666b4','#a4470b','#6d3fb7','#0a7568','#9d3372'];
  const row=(...a)=>h('div',{className:'k6row'},...a);
  const add=(cb,n,limit)=>row(...['X','Y','Z'].slice(0,n).map((v,i)=>h('label',null,v+' '+xy[i],
    h('input',{type:'range',min:-limit,max:limit,step:.1,value:xy[i],onChange:e=>move(xy.map((z,j)=>i===j?+e.target.value:z))}))),
    h('button',{onClick:()=>cb(...xy.slice(0,n))},g('Nokta ekle|Add point')));
  if(p.kind==='gal'||p.kind==='nn'){
    const nn=p.kind==='nn',list=nn?(p.showTest&&p.testData||p.data):p.points;
    const points=list.map(v=>[+(v.x??v.x1??0),+(nn?(v.x2??0):(v.y??0))]);
    const scale=80/Math.max(.1,...points.flat().map(Math.abs));
    const coord=([x,y])=>[180+x*scale,105-y*scale];
    line(0,105,360,105);line(180,8,180,202);
    points.forEach((pt,i)=>{
      let [cx,cy]=coord(pt),v=list[i],id=nn?v.y:p.assignments[i],chosen=nn?i===p.sampleIdx:v.id===p.selectedWordId;
      if(p.centroids?.[id]){let c=p.centroids[id];line(cx,cy,...coord([c.x,c.y]))}
      dot(cx,cy,nn?(id?'#1666b4':'#b64535'):colors[id%5]||'#47638a',chosen?10:5);
      if(nn&&p.net){
        const pred=window.__KODERA_NN__.forward(p.net,v.x1,v.x2).prob>=.5?1:0;
        if(pred!==Number(id))els.push(h('circle',{cx,cy,r:chosen?13:8,stroke:'#bd7400',strokeWidth:2,fill:'none'}));
      }
      if(nn||id>=0||p.anomalyFlags?.[i])txt(cx,cy-7,p.anomalyFlags?.[i]?'!':String(id));
    });
    p.centroids?.forEach((v,i)=>txt(...coord([v.x,v.y]),'✚ '+i));
    label=(nn?g('Katmanlar|Layers')+' '+(p.net?.sizes||[]).join(' → '):g('Kümeler|Clusters')+' '+p.centroids.length)+' · '+list.length+g(' örnek| samples');
    if(p.onDropStar||p.onTerrainClick)actions=add(p.onDropStar||p.onTerrainClick,nn?2:3,nn?1:2);
    if(p.onPointClick||p.onPickWord)actions=h('label',null,g('Örnek seç|Select sample'),h('select',{value:nn?p.sampleIdx:p.selectedWordId,onChange:e=>nn?p.onPointClick(+e.target.value):p.onPickWord(e.target.value)},...list.map((v,i)=>h('option',{value:nn?i:v.id},v.label?g(v.label):'#'+(i+1)))));
  }else if(p.kind==='diff'){
    for(const v of p.orbs)dot(180+v.x*28,115-v.y*28,'#'+Number(v.c).toString(16).padStart(6,'0'),Math.max(3,(v.s||.15)*29));
    label=p.conceptLabel+' · '+g('Gürültü|Noise')+' '+p.noiseStep+'/20 · CFG '+p.cfgVal;
  }else if(p.kind==='snd'||p.kind==='fair'){
    const fair=p.kind==='fair',vals=fair?[p.rateA,p.rateB]:p.spectrum.map(v=>Math.round(v*100)),w=320/Math.max(1,vals.length);
    vals.forEach((v,i)=>{
      const x=20+i*w;
      els.push(h('rect',{x:x+3,y:164-v*1.36,width:w-6,height:Math.max(0,v*1.36),rx:3,fill:p.showFilter&&(i<p.lowCut||i>p.highCut)?'#8795ab':colors[i%2]}));
      txt(x+w/2,156-v*1.36,v);txt(x+w/2,186,fair?g(i?p.labelB:p.labelA):i+1)
    });
    label=(fair?g('Kabul oranı|Admission rate'):g('Frekans bantları|Frequency bands'))+' (%) · '+vals.join(', ');
  }else if(p.kind==='swarm'){
    for(const v of p.showStorms?window.__KODERA_SWARM__.STORMS:[])dot(180+v.x*33,104+v.z*29,'#f5b0a8',v.r*30);
    window.__KODERA_SWARM__.BEACONS.forEach((v,i)=>{
      const a=180+v.x*33,b=104+v.z*29;
      line(180,104,a,b);dot(a,b,p.rescuedMask[i]?colors[3]:colors[1],8);txt(a,b-11,(i+1)+(p.rescuedMask[i]?' ✓':''));
    });
    for(let i=0;i<p.droneCount;i++)dot(180+Math.cos(i*6.28/p.droneCount)*(9+p.separation*.15),104+Math.sin(i*6.28/p.droneCount)*(9+p.separation*.15),colors[0],3);
    label=p.droneCount+g(' araç · Teslimat | drones · Delivered ')+p.rescuedMask.filter(Boolean).length+'/4';
  }else{
    label=p.scannerOn?g('Tarayıcı açık|Scanner on'):g('Tarayıcı kapalı|Scanner off');
    const shadow=p.sceneKind.includes('shadow');
    if(shadow){
      dot(58,42,'#efac23',20);
      for(const x of [115,245]){line(x,60,x,135);line(x,135,x+((x===245&&p.sceneKind==='shadow_fake')?-65:65),163);dot(x,60,colors[0],15)}
      if(p.sceneKind.includes('ambiguous'))els.push(h('rect',{x:0,y:129,width:360,height:53,fill:'#c6d5e6'}));
    }else if(p.sceneKind.startsWith('mirror')){
      line(180,16,180,168);
      dot(94,81,'#176294',29);
      txt(113,145,'★');
      if(p.sceneKind==='mirror_ambiguous'){
         els.push(h('rect',{x:182,y:22,width:152,height:146,rx:10,fill:'#c1d6e6'}));
         txt(253,100,'?');
      }else{
         dot(266,81,p.sceneKind==='mirror_fake'?'#ad3d08':'#176294',29);
         if(p.sceneKind==='mirror_real')txt(247,145,'★');
      }
      label+=' · '+g('Ayna ekseni ortada. Renkleri ve şekilleri karşılaştır.|Mirror axis in the middle. Compare shapes and colors.');
    }else if(p.sceneKind==='bot'){
      for(let i=0;i<7;i++){
        const x=33+i*49,v=p.isBotAccount?93:30+((67*i)%105);
        line(x,158,x,158-v);dot(x,158-v,colors[0]);txt(x,176,i+1)
      }
      label+=' · '+g('Şematik etkinlik ritmi|Illustrative activity pattern');
    }else{txt(180,84,p.badgeText||g('İz incelemesi|Evidence review'));txt(180,124,p.scannerOn?p.watermarkPattern:'—')}
    txt(180,198,p.clueFound?g('✓ İpucu bulundu|✓ Clue found'):label);
  }
  return h('figure',{className:'k6map'},h('figcaption',null,'2D · '+label),
   h('svg',{viewBox:'0 0 360 210',role:'img','aria-label':label},...els),actions,
   p.storyText&&h('small',null,k7MapStory(p)),p.badgeText&&h('small',null,p.badgeText));
}
let k6Pack;
function K6Page({view,home}){
 const ready=()=>home||!!window.__KODERA_P5_MATERIALS__?.[11]&&!!window.__KODERA_P5_GLOSSARY__;
 const [state,set]=x.useState(ready()?1:0);
 x.useEffect(()=>{
   if(state!==0)return;
   let live=true;
   k6Pack??=new Promise((resolve,reject)=>{
     const s=document.createElement('script');
     s.src=k7PackPath();
     s.onload=()=>ready()?resolve():reject();
     s.onerror=reject;
     document.head.appendChild(s);
   });
   k6Pack.then(()=>{if(live)set(1)},()=>{k6Pack=null;if(live)set(-1)});
   return ()=>{live=false};
 },[state]);
 if(state===1)return W.jsx(view,{});
 return x.createElement('section',{role:'status',className:'panel'},state===0?G('Materyaller açılıyor…|Loading resources…'):
  x.createElement('button',{className:'btn',onClick:()=>set(0)},G('Materyaller yüklenemedi. Tekrar dene|Resources unavailable. Retry')));
}
