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
  const h=x.createElement, g=G, els=[], [xy,move]=x.useState(p.onDropStar?[0,1.5,0]:[0,0,0]);
  let label='',actions=null;
  const dot=(cx,cy,fill,r=6)=>els.push(h('circle',{cx,cy,r,fill}));
  const tri=(cx,cy,fill,r=6)=>els.push(h('polygon',{points:`${cx},${cy-r} ${cx-r},${cy+r*0.85} ${cx+r},${cy+r*0.85}`,fill}));
  const dia=(cx,cy,fill,r=6)=>els.push(h('polygon',{points:`${cx},${cy-r} ${cx+r},${cy} ${cx},${cy+r} ${cx-r},${cy}`,fill}));
  const sq=(cx,cy,fill,r=5)=>els.push(h('rect',{x:cx-r,y:cy-r,width:r*2,height:r*2,rx:1.5,fill}));
  const shape=(kind,cx,cy,fill,r)=>{if(kind===1)tri(cx,cy,fill,r);else if(kind===2)dia(cx,cy,fill,r);else if(kind===3)sq(cx,cy,fill,r-1);else dot(cx,cy,fill,r)};
  const line=(x1,y1,x2,y2,stroke='#94aecd',w=2,dash)=>els.push(h('line',{x1,y1,x2,y2,stroke,strokeWidth:w,strokeDasharray:dash||void 0}));
  const txt=(x,y,s,fill='#122e52',sz=12)=>els.push(h('text',{x,y,textAnchor:'middle',fill,fontSize:sz,fontWeight:700},s));
  const colors=U.settings.palette6?['#005a94','#b34900','#663c7a','#006752','#212121']:['#1666b4','#c8432b','#6d3fb7','#0a7568','#9d3372'];
  const row=(...a)=>h('div',{className:'k6row'},...a);
  const add=(cb,n,limit)=>row(...['X','Y','Z'].slice(0,n).map((v,i)=>h('label',null,v+' '+xy[i],
    h('input',{type:'range',min:p.onDropStar?[-3.9,0.4,-2][i]:-limit,max:p.onDropStar?[3.9,2.6,2][i]:limit,step:.1,value:xy[i],onChange:e=>move(xy.map((z,j)=>i===j?+e.target.value:z))}))),
    h('button',{onClick:()=>cb(...xy.slice(0,n))},g('Nokta ekle|Add point')));
  let svgClick=null;
  if(p.kind==='gal'||p.kind==='nn'){
    const nn=p.kind==='nn';
    const trainList=nn?(p.showTrain!==false?(p.data||[]):[]):p.points;
    const testList=nn&&p.showTest&&p.testData?p.testData:[];
    const list=nn?[...trainList,...testList]:trainList;
    const points=list.map(v=>[+(v.x??v.x1??0),+(nn?(v.x2??0):(v.z??0))]);
    const maxAbs=p.onDropStar?2:Math.max(nn?1:.1,...points.flat().map(Math.abs));
    const scale=p.onDropStar?44:80/maxAbs;
    const coord=([vx,vy])=>[180+vx*scale,105-vy*scale];
    const nnSeg=netObj=>{
      if(!netObj||!netObj.sizes||netObj.sizes.length!==2||netObj.sizes[0]!==2||netObj.sizes[1]!==1)return null;
      const w1=netObj.layers[0].W[0][0],w2=netObj.layers[0].W[0][1],b=netObj.layers[0].b[0];
      if(Math.hypot(w1,w2)<1e-4)return null;
      const hits=[];
      const push=(x1,x2)=>{
        if(x1<-1.001||x1>1.001||x2<-1.001||x2>1.001)return;
        x1=Math.max(-1,Math.min(1,x1));x2=Math.max(-1,Math.min(1,x2));
        if(!hits.some(q=>Math.hypot(q[0]-x1,q[1]-x2)<0.01))hits.push([x1,x2]);
      };
      if(Math.abs(w2)>1e-6){push(-1,-(b-w1)/w2);push(1,-(b+w1)/w2)}
      if(Math.abs(w1)>1e-6){push(-(b-w2)/w1,-1);push(-(b+w2)/w1,1)}
      return hits.length>=2?[hits[0],hits[1]]:null;
    };
    // Soft decision-boundary heatmap grid for Neural Net 2D view
    if(nn&&p.net&&window.__KODERA_NN__?.forward){
      const cols=16,rows=10,cw=320/cols,ch=184/rows;
      for(let r=0;r<rows;r++)for(let c=0;c<cols;c++){
        const px=20+c*cw+cw/2,py=13+r*ch+ch/2;
        const x1=(px-180)/scale,x2=(105-py)/scale;
        const pr=window.__KODERA_NN__.forward(p.net,x1,x2).prob;
        const fill=pr>=.5?colors[0]:colors[1];
        const op=(0.06+Math.abs(pr-.5)*0.34).toFixed(2);
        els.push(h('rect',{x:20+c*cw,y:13+r*ch,width:cw+0.6,height:ch+0.6,fill,fillOpacity:op}));
      }
    }
    // Subtle coordinate grid + axes
    for(const gx of [100,260])line(gx,12,gx,198,'#e2ebf5',1,'3 3');
    for(const gy of [55,155])line(16,gy,344,gy,'#e2ebf5',1,'3 3');
    line(16,105,344,105,'#94aecd',1.6);line(180,10,180,200,'#94aecd',1.6);
    txt(348,101,nn?'x₁':'X','#64748b',10);txt(190,18,nn?'x₂':'Z','#64748b',10);
    // Dividing lines for linear neural nets (dashed previous line + solid current line)
    if(nn&&p.prevNet){
      const ps=nnSeg(p.prevNet);
      if(ps){const [a,b]=ps.map(coord);line(a[0],a[1],b[0],b[1],'#d97706',2.6,'6 4')}
    }
    if(nn&&p.net){
      const cs=nnSeg(p.net);
      if(cs){const [a,b]=cs.map(coord);line(a[0],a[1],b[0],b[1],'#ffffff',4.2);line(a[0],a[1],b[0],b[1],'#0f172a',2.2)}
    }
    // Galaxy anomaly radar ring around cluster centroids
    if(!nn&&p.anomalyRadius>0&&p.centroids?.length){
      p.centroids.forEach(c=>{
        const [cx,cy]=coord([c.x,c.z]);
        els.push(h('circle',{cx,cy,r:Math.min(95,p.anomalyRadius*scale),fill:'#0a7568',fillOpacity:.08,stroke:'#0a7568',strokeWidth:1.5,strokeDasharray:'4 3'}));
      });
    }
    const hlSet=p.highlightIndices?(p.highlightIndices instanceof Set?p.highlightIndices:new Set(p.highlightIndices)):null;
    const galPos=v=>coord([v.x,v.z]);
    const arrow=(from,to,color)=>{
      const [ax,ay]=galPos(from),[bx,by]=galPos(to);
      const len=Math.hypot(bx-ax,by-ay);
      if(len<1)return;
      const angle=Math.atan2(by-ay,bx-ax);
      const tip=Math.max(2,len-Math.min(len*.3,10));
      els.push(h('g',{transform:'translate('+ax+' '+ay+') rotate('+(angle*180/Math.PI)+')','data-gal-arrow':true},
        h('circle',{r:4,fill:'white',stroke:color,strokeWidth:1.6}),
        h('path',{d:'M0 0 H'+tip+' m-6 -4 l6 4 -6 4',fill:'none',stroke:color,strokeWidth:2.6})));
    };
    if(!nn&&p.mode==='embed'){
      const find=id=>list.find(v=>v.id===id),selected=find(p.selectedWordId);
      for(const id of p.nearestIds||[])if(selected&&find(id))line(...galPos(selected),...galPos(find(id)),'#0284c7',2);
    }
    const radarMarks=[];
    const trainCount=trainList.length;
    points.forEach((pt,i)=>{
      const isTest=nn&&i>=trainCount;
      let [cx,cy]=coord(pt),v=list[i],id=nn?v.y:(p.assignments[i]??v.group??p.anomalyFlags?.[i]?.nearest),chosen=nn?(!isTest&&i===p.sampleIdx):v.id===p.selectedWordId;
      if(!p.anomalyFlags&&p.centroids?.[id]){let c=p.centroids[id];line(cx,cy,...galPos(c),colors[id%5]||'#94aecd',1.2,'2 2')}
      shape(nn?(isTest?2:(id?0:1)):(id>=0&&!p.anomalyFlags?id%4:0),cx,cy,nn?(id?colors[0]:colors[1]):colors[id%5]||'#47638a',chosen?9:nn&&v.student?7.5:5.5);
      if(nn&&p.net&&(!isTest||p.showTestErrors)){
        const pred=window.__KODERA_NN__.forward(p.net,v.x1,v.x2).prob>=.5?1:0;
        if(pred!==Number(id))els.push(h('circle',{cx,cy,r:chosen?13:9,stroke:'#d97706',strokeWidth:2.2,fill:'none'}));
      }
      if(nn&&!isTest&&hlSet&&hlSet.has(i))els.push(h('circle',{cx,cy,r:11.5,stroke:'#7c3aed',strokeWidth:2.3,strokeDasharray:'3 2',fill:'none'}));
      if(!nn){
        const mark=galRadarMark(v,p.anomalyFlags?.[i]);
        if(mark){
          const color=mark==='false'?'#b45309':mark==='miss'?'#6d28d9':'#047857';
          const kind=mark==='false'?'polygon':mark==='miss'?'rect':'circle';
          const attrs=mark==='false'?{points:'0,-12 11,9 -11,9'}:mark==='miss'?{x:-9,y:-9,width:18,height:18}:{r:9};
          radarMarks.push(h(kind,{...attrs,'data-gal-mark':mark,transform:'translate('+cx+' '+cy+')',stroke:color,strokeWidth:2.3,fill:'none'}));
        }
        if(p.mode!=='embed'&&id>=0&&!p.anomalyFlags)txt(cx,cy-8,String(id+1),'#122e52',10);
      }
    });
    els.push(...radarMarks);
    p.previous?.forEach((v,i)=>arrow(v,p.centroids[i],colors[i]));
    if(p.analogy){
      const a=p.analogy,find=id=>list.find(v=>v.id===id);
      arrow(find(a.b),find(a.c),'#0369a1');
      if(a.reveal)arrow(find(a.a),find(a.answer),'#b45309');
    }
    if(!nn&&p.mode==='embed'){
      const selected=list.find(v=>v.id===p.selectedWordId);
      if(selected){const [cx,cy]=galPos(selected);txt(cx,cy-12,g(selected.label),'#122e52',12)}
    }
    const starts=p.compact&&p.assignments?.every(id=>id<0);
    p.centroids?.forEach((v,i)=>{
      const [cx,cy]=galPos(v);
      if(starts){
        // Closely spaced starts should remain individually visible.
        els.push(h('circle',{cx,cy,r:2.6,stroke:'#fff',strokeWidth:.8,fill:colors[i]}));
        const dx=(i-1)*18;
        line(cx,cy-3,cx+dx,cy-17,colors[i],1.3);
        txt(cx+dx,cy-18,'✚',colors[i],12);
        return;
      }
      els.push(h('circle',{cx,cy,r:11,fill:'#fff',fillOpacity:.85,stroke:colors[i%5]||'#122e52',strokeWidth:2}));
      txt(cx,cy+4,'✚',colors[i%5]||'#122e52',12);
    });
    label=(nn?(p.prevNet?g('Kesik çizgi: önceki · Düz çizgi: yeni|Dashed: previous · Solid: current'):g('Ayırma görünümü|Boundary view')):p.mode==='embed'?g('Kelime haritası|Word map'):g('Grup sayısı (K) |Group count (K) ')+ (p.groupCount??p.centroids.length))+' · '+list.length+g(' örnek| samples');
    if(nn&&p.onTerrainClick){
      svgClick=ev=>{
        const rect=ev.currentTarget.getBoundingClientRect();
        if(!rect.width||!rect.height)return;
        const vx=((ev.clientX-rect.left)/rect.width)*360;
        const vy=((ev.clientY-rect.top)/rect.height)*210;
        const x1=Math.max(-0.95,Math.min(0.95,+((vx-180)/scale).toFixed(2)));
        const x2=Math.max(-0.95,Math.min(0.95,+((105-vy)/scale).toFixed(2)));
        p.onTerrainClick(x1,x2);
      };
    }
    if(!nn&&p.onDropStar){
      svgClick=ev=>{
        const svg=ev.currentTarget, matrix=svg.getScreenCTM();
        if(!matrix)return;
        const pos=new DOMPoint(ev.clientX,ev.clientY).matrixTransform(matrix.inverse());
        const clamp=(v,max=2)=>Math.max(-max,Math.min(max,+v.toFixed(2)));
        p.onDropStar(clamp((pos.x-180)/scale,3.9),xy[1],clamp((105-pos.y)/scale));
      };
    }
    if(p.onDropStar||p.onTerrainClick)actions=add(p.onDropStar||p.onTerrainClick,nn?2:3,nn?1:2);
    if(p.onPointClick||p.onPickWord)actions=h('label',null,g('Örnek seç|Select sample'),h('select',{value:nn?p.sampleIdx:p.selectedWordId,onChange:e=>nn?p.onPointClick(+e.target.value):p.onPickWord(e.target.value)},...trainList.map((v,i)=>h('option',{value:nn?i:v.id},v.label?g(v.label):'#'+(i+1)))));
  }else if(p.kind==='diff'){
    label=p.conceptLabel+' · '+g('Gürültü adımı|Noise step')+' '+p.noiseStep+'/20 · CFG '+p.cfgVal;
    return h('figure',{className:'k6map'},
      h('figcaption',null,g('2B · |2D · ')+label),
      h(diffProjection,{label,orbs:p.orbs,wide:true,scale:14,
        clarity:p.showClarity===false?null:Math.round((1-(p.noiseStep||0)/20)*100)}),
      p.storyText&&h('small',null,k7MapStory(p)));
  }else if(p.kind==='snd'){
    const vals=p.spectrum.map(v=>Math.round(v*100)),w=320/Math.max(1,vals.length);
    // Frequency zone backdrops (Low / Mid / High)
    els.push(h('rect',{x:20,y:22,width:106,height:146,fill:'#dbeafe',fillOpacity:.45}));
    els.push(h('rect',{x:126,y:22,width:108,height:146,fill:'#dcfce7',fillOpacity:.45}));
    els.push(h('rect',{x:234,y:22,width:106,height:146,fill:'#fae8ff',fillOpacity:.45}));
    txt(73,16,g('Kalın (Pes)|Low (Bass)'),'#1d4ed8',9.5);txt(180,16,g('Orta|Mid'),'#047857',9.5);txt(287,16,g('İnce (Tiz)|High (Treble)'),'#a21caf',9.5);
    if(p.showFilter){
      const fx=20+p.lowCut*w,fw=Math.max(w,(p.highCut-p.lowCut+1)*w);
      els.push(h('rect',{x:fx,y:22,width:fw,height:146,fill:'none',stroke:'#059669',strokeWidth:2,strokeDasharray:'4 3'}));
    }
    vals.forEach((v,i)=>{
      const bx=20+i*w,cut=p.showFilter&&(i<p.lowCut||i>p.highCut);
      const fill=cut?'#94a3b8':i<4?colors[0]:i<8?colors[3]:colors[2];
      els.push(h('rect',{x:bx+3,y:168-v*1.32,width:w-6,height:Math.max(2,v*1.32),rx:3,fill,fillOpacity:cut?.45:.92}));
      if(!p.hideBands){
        txt(bx+w/2,162-v*1.32,v,'#122e52',9.5);txt(bx+w/2,186,i+1,'#475569',10);
      }
    });
    if(p.hideBands){
      txt(73,186,g('Kalın bölge|Low region'),'#1d4ed8',9.5);
      txt(180,186,g('Orta bölge|Mid region'),'#047857',9.5);
      txt(287,186,g('İnce bölge|High region'),'#a21caf',9.5);
      label=g('Frekans dağılımı|Frequency distribution')+(p.badgeText?' · '+p.badgeText:'');
    }else{
      const rangeTxt=p.showFilter?' · '+g('Bant|Band')+' '+(p.lowCut+1)+'–'+(p.highCut+1):'';
      label=g('Frekans dağılımı|Frequency distribution')+rangeTxt+' (%) · '+vals.join(', ');
    }
  }else if(p.kind==='fair'){
    const rA=Number(p.rateA)||0,rB=Number(p.rateB)||0,gap=Math.abs(rA-rB);
    const tilt=Math.max(-18,Math.min(18,(rB-rA)*0.45));
    // Live tilting Balance Scale Beam above the two towers
    els.push(h('polygon',{points:'180,34 170,50 190,50',fill:p.fair?'#059669':'#b45309'}));
    line(92,34-tilt*0.5,268,34+tilt*0.5,p.fair?'#059669':'#b45309',3.5);
    dot(92,34-tilt*0.5,colors[0],5);dot(268,34+tilt*0.5,colors[2],5);
    txt(180,20,(p.fair?g('Hedefe ulaşıldı|Goal met'):g('Hedefe ulaşılmadı|Goal not met'))+' · Δ'+gap+' '+g('yp|pp'),p.fair?'#047857':'#9a3412',11);
    for(const gy of [80,124,168])line(36,gy,324,gy,'#e2ebf5',1,'3 3');
    [[0,rA,p.labelA,colors[0]],[1,rB,p.labelB,colors[2]]].forEach(([i,v,lbl,col])=>{
      const bx=i?216:64,bh=Math.max(4,v*1.05);
      els.push(h('rect',{x:bx,y:172-bh,width:80,height:bh,rx:6,fill:col}));
      txt(bx+40,165-bh,'%'+v,'#122e52',12);
      txt(bx+40,192,g(lbl),'#1e293b',11);
    });
    label=g(p.measure||'Kabul oranı|Admission rate')+' (%) · '+rA+', '+rB;
  }else if(p.kind==='swarm'){
    // Eco-island silhouette
    els.push(h('rect',{x:8,y:8,width:344,height:194,rx:12,fill:'#e0f2fe'}));
    els.push(h('ellipse',{cx:180,cy:105,rx:132,ry:76,fill:'#bbf7d0',stroke:'#4ade80',strokeWidth:2}));
    for(const v of p.showStorms?window.__KODERA_SWARM__.STORMS:[]){
      const sx=180+v.x*33,sy=104+v.z*29;
      if(p.avoidStorms&&p.avoidRadius)els.push(h('circle',{cx:sx,cy:sy,r:Math.min(72,p.avoidRadius*28),fill:'#2563eb',fillOpacity:.09,stroke:'#2563eb',strokeWidth:1.5,strokeDasharray:'4 3'}));
      els.push(h('circle',{cx:sx,cy:sy,r:v.r*28,fill:'#fca5a5',fillOpacity:.65,stroke:'#dc2626',strokeWidth:1.8}));
    }
    window.__KODERA_SWARM__.BEACONS.forEach((v,i)=>{
      const a=180+v.x*33,b=104+v.z*29,ok=!!p.rescuedMask[i];
      line(180,104,a,b,ok?'#059669':'#94a3b8',1.4,'3 3');
      if(ok)els.push(h('circle',{cx:a,cy:b,r:13,fill:'#059669',fillOpacity:.18}));
      dot(a,b,ok?colors[3]:colors[1],8);txt(a,b-12,(i+1)+(ok?' ✓':''),'#0f172a',11);
    });
    for(let i=0;i<p.droneCount;i++){
      const ang=i*6.28/p.droneCount,rad=11+p.separation*.16;
      tri(180+Math.cos(ang)*rad,104+Math.sin(ang)*rad,colors[0],4.5);
    }
    label=p.droneCount+g(' araç · Teslimat | drones · Delivered ')+p.rescuedMask.filter(Boolean).length+'/4';
  }else{
    label=p.scannerOn?g('Tarayıcı açık|Scanner on'):g('Tarayıcı kapalı|Scanner off');
    const shadow=p.sceneKind.includes('shadow');
    if(shadow){
      els.push(h('rect',{x:10,y:10,width:340,height:170,rx:10,fill:p.sceneKind.includes('ambiguous')?'#e2e8f0':'#f0f9ff'}));
      dot(58,40,'#f59e0b',18);
      for(const sx of [115,245]){
        if(!p.sceneKind.includes('ambiguous'))line(58,40,sx,60,'#f59e0b',1.3,'4 3');
        line(sx,60,sx,135,'#334155',3);
        line(sx,135,sx+((sx===245&&p.sceneKind==='shadow_fake')?-65:65),163,sx===245&&p.sceneKind==='shadow_fake'?'#dc2626':'#475569',3.5);
        dot(sx,60,colors[0],14);
      }
      if(p.sceneKind.includes('ambiguous')){els.push(h('rect',{x:10,y:126,width:340,height:54,rx:6,fill:'#cbd5e1',fillOpacity:.9}));txt(180,156,g('Bulutlu — gölge yönü belirsiz|Overcast — shadow unclear'),'#334155',11)}
    }else if(p.sceneKind.startsWith('mirror')){
      els.push(h('rect',{x:10,y:10,width:340,height:170,rx:10,fill:'#f8fafc'}));
      line(180,14,180,174,'#0284c7',3,'6 3');
      txt(180,26,g('Ayna|Mirror'),'#0284c7',10);
      dot(94,84,'#176294',26);txt(113,144,'★','#d97706',14);
      if(p.sceneKind==='mirror_ambiguous'){
         els.push(h('rect',{x:186,y:26,width:148,height:142,rx:10,fill:'#cbd5e1'}));
         txt(260,102,'?','#334155',24);
      }else{
         dot(266,84,p.sceneKind==='mirror_fake'?'#dc2626':'#176294',26);
         if(p.sceneKind==='mirror_real')txt(247,144,'★','#d97706',14);
      }
      label+=' · '+g('Ayna ekseni ortada. Renkleri ve şekilleri karşılaştır.|Mirror axis in the middle. Compare shapes and colors.');
    }else if(p.sceneKind==='bot'){
      els.push(h('rect',{x:14,y:16,width:332,height:150,rx:8,fill:'#f8fafc'}));
      if(p.isBotAccount)els.push(h('rect',{x:14,y:52,width:332,height:24,fill:'#fee2e2',fillOpacity:.7}));
      for(let i=0;i<7;i++){
        const bx=38+i*47,v=p.isBotAccount?93:30+((67*i)%105);
        line(bx,158,bx,158-v,p.isBotAccount?'#dc2626':colors[0],4);dot(bx,158-v,p.isBotAccount?'#dc2626':colors[0],5);txt(bx,176,(i*3+2)+'h','#475569',9.5);
      }
      label+=' · '+g('Şematik etkinlik ritmi|Illustrative activity pattern');
    }else{txt(180,84,p.badgeText||g('İz incelemesi|Evidence review'));txt(180,124,p.scannerOn?p.watermarkPattern:'—')}
    txt(180,198,p.clueFound?g('✓ İpucu bulundu|✓ Clue found'):label,'#122e52',11);
  }
  return h('figure',{className:'k6map'},h('figcaption',null,(p.kind==='gal'?g('2B · |2D · '):'2D · ')+label),
   h('svg',{viewBox:'0 0 360 210',role:'img','aria-label':label,onClick:svgClick||void 0,style:svgClick?{cursor:'crosshair'}:void 0},...els),actions,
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
