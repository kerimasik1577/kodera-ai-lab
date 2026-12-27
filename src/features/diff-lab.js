// Week 8 · Hayalden Görsele. Mission routes, marks and event IDs stay stable.
function diffCloud(shape, noise = 0, cfg = 8, seed = 101, palette = "original") {
  return window.__KODERA_DIFF__.computeDiffusedCloud(shape, shape, 0, noise, cfg, seed, palette);
}

// All comparison images share a fixed camera, scale and depth order. A change
// of camera angle or a moving turntable must never look like a seed change.
function diffProjection({ orbs, label, scale = 18, wide = false, clarity = null }) {
  const h = x.createElement;
  const dots = orbs.map(({x,y,z=0,c,s}) => ({
    cx: 60 + (x * .97 - z * .24) * scale,
    cy: 50 - ((y - 1.65) * .98 - (z * .97 + x * .24) * .18) * scale,
    depth: z * .97 + x * .24 + y * .18,
    r: s * .24 * scale, fill: "#" + c.toString(16).padStart(6,"0")
  })).sort((a,b) => a.depth - b.depth);
  return h("svg", {className:"diffProjection", viewBox:wide?"0 0 360 210":"0 0 120 100", role:"img", "aria-label":label},
    clarity!==null && h("g",null,
      h("rect",{x:12,y:13,width:110,height:5,rx:2.5,fill:"#455c83"}),
      h("rect",{x:12,y:13,width:1.1*clarity,height:5,rx:2.5,fill:"#68e3e3"}),
      h("text",{x:133,y:19,fontSize:11,fill:"white"},G("Netlik|Clarity")+" %"+clarity)),
    h("g",{transform:wide?"translate(60 9) scale(2)":undefined},
    h("ellipse",{cx:60,cy:91,rx:35,ry:4,fill:"#0d142e",opacity:.32}),
    ...dots.map(({depth,...dot}) => h("g",null,
      h("circle",{...dot,stroke:"#111d40",strokeWidth:.42,strokeOpacity:.45}),
      h("circle",{cx:dot.cx-dot.r*.25,cy:dot.cy-dot.r*.32,r:dot.r*.31,fill:"white",opacity:.48})))));
}

function diffCard(label, orbs, caption, active = false, scale = 18) {
  const h = x.createElement;
  return h("figure", {className:"diffCard"+(active?" selected":""),key:label},
    h(diffProjection,{label,orbs,scale}),
    h("figcaption",null,h("strong",null,label),caption));
}

function diffButton(text, click, options = {}) {
  return x.createElement("button",{type:"button",onClick:click,...options},text);
}

function diffChecks(items) {
  const h = x.createElement;
  return h("div",{className:"diffChecks",role:"list","aria-live":"polite"},
    ...items.map(([label,ok]) => h("span",{role:"listitem",className:ok?"met":""},
      h("b",{"aria-label":G(ok?"Tamam|Done":"Bekliyor|Pending")},ok?"✓":"○"),label)));
}

// A synchronous lock also covers two clicks before React commits the next frame.
function useDiffRun(reset) {
  const timer = x.useRef(null);
  const [busy, setBusy] = x.useState(false);
  const restart = x.useRef(k6Time.restart);
  x.useEffect(() => {
    if (restart.current !== k6Time.restart) {
      restart.current = k6Time.restart;
      clearTimeout(timer.current);
      timer.current = null;
      setBusy(false);
      reset();
    }
  }, [k6Time.restart]);
  x.useEffect(() => () => clearTimeout(timer.current), []);
  function start(step, update, finish) {
    if (timer.current !== null) return;
    setBusy(true);
    update(step);
    let previous = k6Time.step;
    function tick() {
      if (k6Time.paused && previous === k6Time.step) {
        timer.current = setTimeout(tick, 80);
        return;
      }
      previous = k6Time.step;
      step = Math.max(0, step - 1);
      update(step);
      if (step > 0) timer.current = setTimeout(tick,(step === 10 ? 1050 : 115) / k6Time.rate);
      else {
        timer.current = null;
        setBusy(false);
        finish();
      }
    }
    timer.current = setTimeout(tick,115);
  }
  return [busy,start];
}

function diffDenoiseTab({ s, u }) {
  const h = x.createElement, DF = window.__KODERA_DIFF__;
  const [shape, setShape] = x.useState("rocket");
  const [step, setStep] = x.useState(20);
  const [answer, setAnswer] = x.useState(null);
  const [expanded,setExpanded] = x.useState(false);
  const [busy,start] = useDiffRun(()=>{setStep(20);setAnswer(null)});
  const reduced = k9Reduced();
  const clean = step === 0 && !busy;
  const name = G(DF.SHAPES[shape].name);
  k9UseLive("diff",0,{noiseStep:step,animating:busy,reachedClean:clean,sawNoisy:true,
    shapeName:DF.SHAPES[shape].name,reduced,answered:answer === 0});

  function finish() {
    u({denoised:true},"diffDenoise",null,shape);
  }
  function scrub(value) {
    if (busy || step === value) return;
    setAnswer(null);
    setStep(value);
    if (value === 0) finish();
  }
  function run(event) {
    if (busy || clean || event?.detail > 1) return;
    if (reduced) scrub(step > 10 ? 10 : 0);
    else start(step,setStep,finish);
  }
  function observe(index) {
    if (!clean || answer === 0) return;
    setAnswer(index);
    k9Check(s,0,index === 0,index === 0 ? "" :
      "20, 10 ve 0 görüntülerinde noktaların arasındaki boşlukları karşılaştır.|Compare the gaps between dots at 20, 10 and 0.");
    if (index === 0) u({denoised:true,denoiseChecked:true},"diffDenoiseCheck",0,shape);
  }
  const story = busy
    ? k6Time.paused ? "Duraklatıldı. Devam veya Tek adım ile ilerle.|Paused. Choose Resume or Single step." : "Temizleniyor… Noktaların nasıl toplandığını izle.|Denoising… Watch the dots come together."
    : clean
    ? answer === 0 ? "Şekil ortaya çıktı. Yeniden dağıtıp deneyebilirsin.|The shape emerged. Scatter the dots to try again."
                   : "Üç görüntüyü karşılaştır ve gözlem sorusunu yanıtla.|Compare the three views and answer the observation question."
    : step === 20 ? "Gürültüyü temizle.|Denoise."
    : "Dağınık kalan noktalara bak. Temizlemeye buradan devam edebilirsin.|Look for scattered dots. You can continue from this step.";
  return W.jsxs("div", {
    className: "nnMainGrid" + (expanded ? " expanded" : ""),
    children: [
      h("section",{className:"panel socFlow"},
        h(diff3DStage,{showClarity:true,orbs:diffCloud(shape,step),noiseStep:step,conceptLabel:name,cfgVal:8,expanded,
          onToggleExpand:()=>setExpanded(v=>!v),badgeText:G("Adım |Step ")+step+"/20",storyText:story}),
        (clean || step === 10 || (busy && step < 10)) && h("div",{className:"diffStrip","data-diff":"noise",style:clean?{order:-1}:undefined},
          ...[20,10,0].map((n,i)=>diffCard(G("Adım |Step ")+n,diffCloud(shape,n),
            G(["Dağınık|Scattered","Toplanıyor|Forming","Belirgin|Clear"][i]),step===n,13)))),
      h("aside",{className:"panel socFlow"},
        !clean && diffButton(G(busy?"Temizleniyor…|Denoising…":step===20?"Gürültüyü temizle|Denoise":
          reduced && step<=10?"0’a geç|Go to 0":"Temizlemeye devam et|Continue denoising"),run,
          {className:"accent wide",disabled:busy,"data-diff":"clean"}),
        h(bd,{label:"Gürültü adımı|Noise step",min:0,max:20,value:step,disabled:busy,set:scrub,format:v=>v+"/20"}),
        clean && h("div",{className:"socFlow","data-k9-group":"diff-denoise-obs"},
          h("b",null,G("Gözlem kontrolü · Şekil nasıl ortaya çıktı?|Observation check · How did the shape emerge?")),
          ...["Gürültü adım adım azaltılarak şekil belirginleşti.|Noise decreased step by step and the shape became clearer.",
              "Hazır bir fotoğraf arşivden tek tıkla açıldı.|A saved photo opened in one click.",
              "Noktaların yeri hiç değişmedi.|The dots stayed in place."].map((label,i)=>
            diffButton(G(label),()=>observe(i),{disabled:answer===0,className:answer===i?"activeTab":""})),
          answer !== null && h(q,{type:answer===0?"good":"warn"},
            G(answer===0?"Doğru! 10’da hâlâ dağınık olan noktalar 0’da şekli oluşturdu.|Correct! Dots still scattered at 10 formed the shape at 0.":
              "10. adıma bak. Noktalar 20’deki konumlarında mı?|Look at step 10. Are the dots still where they were at 20?")),
          answer !== null && diffButton(G("Gürültüye dağıt|Scatter noise"),()=>scrub(20),{"data-diff":"scatter"})),
        h("div",{className:"galChipList"},...Object.keys(DF.SHAPES).map(k=>
          diffButton(G(DF.SHAPES[k].name),()=>{if(k!==shape){setShape(k);scrub(20)}},
            {disabled:busy,"aria-pressed":shape===k,className:shape===k?"activeTab":""}))),
        h("small",null,G("Bu, 60 parçacıkla yapılan öğretici bir benzetme. Burada noktalar önceden çizilmiş bir şekle yaklaşır. Gerçek modeller öğrendikleri örüntülerden yararlanır.|This teaching analogy moves 60 particles toward a preset shape. Real models use learned patterns.")))
    ]
  });
}

function diffLatentTab({ s, u }) {
  const h=x.createElement, DF=window.__KODERA_DIFF__;
  const pairs=[["cat","robot"],["rocket","planet"],["heart","cat"]];
  const [pair,setPair]=x.useState(0), [alpha,setAlpha]=x.useState(0);
  const [zones,setZones]=x.useState(()=>new Set(["left"]));
  const [expanded,setExpanded]=x.useState(false);
  const [a,b]=pairs[pair], pct=Math.round(alpha*100);
  const name=k=>G(DF.SHAPES[k].name);
  const mix=v=>DF.computeDiffusedCloud(a,b,v,0,8,101,"original");
  const label=name(a)+" → "+name(b)+" · "+G("%"+pct+"|"+pct+"%");
  k9UseLive("diff",1,{hasLeft:zones.has("left"),hasMid:zones.has("mid"),hasRight:zones.has("right"),pctB:pct,pair});
  function change(v) {
    const next=new Set(zones);
    if (v===0) next.add("left");
    if (v>=.3 && v<=.7) next.add("mid");
    if (v===1) next.add("right");
    setZones(next);
    setAlpha(v);
    if(next.size===3 && zones.size!==3) u({morphed:true},"diffLatent",1,a+"-"+b);
  }
  return W.jsxs("div", {
    className: "nnMainGrid" + (expanded ? " expanded" : ""),
    children: [
      h("section",{className:"panel socFlow"},
        h("div",{className:"diffStrip","data-diff":"blend"},
          diffCard("%0 · "+name(a),mix(0),null,pct===0),
          diffCard(G("Karışım|Blend")+" · %"+pct,mix(alpha),null,pct>0&&pct<100),
          diffCard("%100 · "+name(b),mix(1),null,pct===100)),
        h(diff3DStage,{orbs:mix(alpha),conceptLabel:label,cfgVal:8,expanded,onToggleExpand:()=>setExpanded(v=>!v),
          badgeText:label,storyText:"Hangi özellik ilk şekilden kaldı?|Which feature of the first shape remains?"})),
      h("aside",{className:"panel socFlow"},
        h("div",{className:"galChipList"},...pairs.map(([left,right],i)=>diffButton(name(left)+" ↔ "+name(right),()=>{
          if(pair===i)return;
          setPair(i); setAlpha(0); setZones(new Set(["left"]));
        },{"aria-pressed":pair===i,className:pair===i?"activeTab":""}))),
        h(bd,{label:"İkinci şeklin payı|Share of the second shape",value:alpha,min:0,max:1,step:.05,set:change,format:v=>"%"+Math.round(v*100)}),
        h("div",{className:"diffChoices"},...[0,.5,1].map(v=>diffButton("%"+(100*v),()=>change(v),
          {"data-blend":v,"aria-pressed":v===alpha,className:v===alpha?"activeTab":""}))),
        diffChecks([["%0 · "+name(a),zones.has("left")],["%30–70 · "+G("Karışım|Blend"),zones.has("mid")],["%100 · "+name(b),zones.has("right")]]),
        h("b",null,G("Hangi özellik ilk şekilden kaldı?|Which feature of the first shape remains?")),
        h("small",null,G("Ortadaki görüntüyü iki uçla karşılaştır. Renkleri ve dış çizgiyi incele.|Compare the middle image with both ends. Look at the colors and the outline.")))
    ]
  });
}

function diffCfgTab({ s, u }) {
  const h=x.createElement, DF=window.__KODERA_DIFF__;
  const [cfg,setCfg]=x.useState(8), [bad,setBad]=x.useState(null);
  const [expanded,setExpanded]=x.useState(false);
  const ev=DF.evaluateCfgQuality(cfg);
  const robot=v=>diffCloud("robot",0,v,101);
  k9UseLive("diff",2,{testedBad:bad!==null,bad,solved:ev.solved,score:ev.score,cfg});
  function select(v) {
    const score=DF.evaluateCfgQuality(v);
    setCfg(v);
    if(!score.solved) setBad(v);
    else if(bad!==null && !gf(s,2)) u({cfgSolved:true},"diffCfg",2,bad+" → "+v+" ("+score.score+"%)");
  }
  const presets=[3,8,16];
  return W.jsxs("div", {
    className: "nnMainGrid" + (expanded ? " expanded" : ""),
    children: [
      h("section",{className:"panel socFlow"},
        h("b",null,G("Aynı tarif ve başlangıç numarası · Robot #101|Same prompt and starting number · Robot #101")),
        h("div",{className:"diffStrip","data-diff":"cfg"},...presets.map(v=>{
          const r=DF.evaluateCfgQuality(v);
          return diffCard("CFG "+v,robot(v),h("div",{className:"diffScores"},
            h("span",null,G("Uyum|Fit")+" %"+r.adherence),h("span",null,G("Doğallık|Naturalness")+" %"+r.naturalness)),cfg===v,17);
        })),
        h(diff3DStage,{orbs:robot(cfg),conceptLabel:"Robot #101",cfgVal:cfg,expanded,onToggleExpand:()=>setExpanded(v=>!v),
          badgeText:"CFG "+cfg,storyText:ev.text})),
      h("aside",{className:"panel socFlow"},
        h("h3",null,G("Tarife bağlılık (CFG)|Prompt guidance (CFG)")),
        h("div",{className:"diffChoices"},...presets.map((v,i)=>diffButton(
          G(["Zayıf|Weak","Dengeli|Balanced","Aşırı|Extreme"][i])+" ("+v+")",()=>select(v),
          {"data-cfg":v,"aria-pressed":v===cfg,className:v===cfg?"activeTab":""}))),
        h(bd,{label:"Tarife bağlılık|Prompt guidance",min:1,max:20,value:cfg,set:select}),
        h("div",{className:"diffMeters"},...[[G("Tarife uyum|Prompt fit"),ev.adherence],[G("Doğallık|Naturalness"),ev.naturalness]].map(([label,value])=>
          h("label",null,label,h("progress",{max:100,value,"aria-label":label}),h("b",null,"%"+value)))),
        h("b",null,G("Denge puanı|Balance score")+" %"+ev.score),
        h("small",null,G("Puanlar ve %90 hedefi yalnızca bu simülasyona ait.|These scores and the 90% target apply only to this simulation.")),
        diffChecks([[G("Dengesiz bir ayar dene (1–5 veya 11–20)|Try an unbalanced value (1–5 or 11–20)")+(bad!==null?" · "+bad:""),bad!==null],
          [G("Sonra en az %90 puana ulaş|Then reach a score of at least 90%"),bad!==null&&ev.solved]]))
    ]
  });
}

function diffSeedTab({ s, u }) {
  const h=x.createElement, DF=window.__KODERA_DIFF__;
  const ids=[101,202,303,404];
  const [expanded,setExpanded]=x.useState(false);
  // Store the first deliberate choice, in selection order, with its full recipe.
  // Regenerate its view from that recipe instead of persisting pixels or meshes.
  const stored=s.diffSeedTrial, recipe=stored?.first?.settings;
  const trial=recipe && Object.hasOwn(DF.SHAPES,recipe.shape) && Object.hasOwn(DF.PALETTES,recipe.palette)
    && Number.isInteger(recipe.cfg) && recipe.cfg>=1 && recipe.cfg<=20
    && Array.isArray(stored.tried) && stored.tried.every(id=>ids.includes(id))
    && new Set(stored.tried).size===stored.tried.length && stored.tried.includes(stored.current)
    && stored.tried[0]===stored.first.id ? stored : null;
  const first=trial?.first;
  const tried=trial?.tried||[];
  const defaults={shape:"planet",palette:"original",cfg:8};
  const [settings,setSettings]=x.useState(()=>first?.settings||defaults);
  const current=trial?.current||ids[0];
  const [pending,setPending]=x.useState(null);
  const {shape,palette,cfg}=settings;
  const changed=!!first && Object.keys(defaults).some(k=>first.settings[k]!==settings[k]);
  const seedLabel=id=>"Başlangıç numarası #"+id+"|Starting number #"+id;
  const next=ids.find(id=>!tried.includes(id));
  const render=(id,r)=>diffCloud(r.shape,0,r.cfg,id,r.palette);
  const original=first && render(first.id,first.settings);
  const orbs=render(current,settings);
  const match=!!first && !changed && first.id===current && JSON.stringify(original)===JSON.stringify(orbs);
  const verified=!!trial?.verified && match && tried.length>=3;
  k9UseLive("diff",3,{triedCount:tried.length,reverified:verified,restore:changed,
    firstId:first?.id||null,current,nextLabel:next?seedLabel(next):"",revisitLabel:first?seedLabel(first.id):""});

  function pick(id,restoring=false) {
    if(changed && !restoring){setPending(id);return}
    if(trial && id===trial.current && !restoring)return;
    const recipe=restoring?first.settings:settings;
    const initial=first||{id,settings:recipe};
    const seen=tried.includes(id)?tried:[...tried,id];
    const same=tried.length>=3 && id===initial.id &&
      JSON.stringify(render(id,recipe))===JSON.stringify(original);
    setPending(null);
    u({diffSeedTrial:{first:initial,tried:seen,current:id,verified:same},
      seedsTried:Math.max(s.seedsTried||0,seen.length)},"diffSeed",same&&!gf(s,3)?3:null,"#"+id);
  }
  function restore() {
    setSettings(first.settings);
    if(pending!==null)pick(pending,true);
    setPending(null);
  }
  function edit(patch) {
    setSettings({...settings,...patch});
    setPending(null);
  }
  const selector=(label,key,list)=>h("label",{className:"diffSetting"},G(label),
    h("select",{value:settings[key],onChange:e=>edit({[key]:e.target.value})},
      ...Object.keys(list).map(k=>h("option",{value:k},G(list[k].name)))));
  const describe=r=>G(DF.SHAPES[r.shape].name)+" · "+G(DF.PALETTES[r.palette].name)+" · CFG "+r.cfg;
  const story=changed?"Ayarlar değişti. Karşılaştırma için ilk ayarları geri yükle.|Settings changed. Restore the original settings to compare."
    :verified?"İki görüntü eşleşti. 60 parçacığın konumu, boyutu ve rengi aynı.|Both images match. All 60 particles have identical positions, sizes and colors."
    : "Başlangıç numarası ilk dağılımı belirler. Şeklin duruşuna ve noktaların yerlerine bak.|The starting number determines the initial arrangement. Look at the pose and the dots.";
  return W.jsxs("div", {
    className: "nnMainGrid" + (expanded ? " expanded" : ""),
    children: [
      h("section",{className:"panel socFlow"},
        first && h("div",{className:"diffStrip pair","data-diff":"seed"},
          diffCard(G("İlk|First")+" #"+first.id,original,describe(first.settings)),
          diffCard(G("Şimdi|Now")+" #"+current,orbs,describe(settings),verified)),
        h(diff3DStage,{orbs,conceptLabel:G(DF.SHAPES[shape].name)+" #"+current,cfgVal:cfg,expanded,
          onToggleExpand:()=>setExpanded(v=>!v),badgeText:"#"+current,storyText:story})),
      h("aside",{className:"panel socFlow"},
        h("h3",null,G("Başlangıç numarası|Starting number")),
        h("div",{className:"diffChoices seeds"},...ids.map(id=>diffButton("#"+id+(tried.includes(id)?" ✓":""),()=>pick(id),
          {"data-seed":id,"aria-label":G(seedLabel(id)),"aria-pressed":!!first&&current===id,
            className:first&&current===id?"activeTab":""}))),
        h("b",null,first?G("İlk numaran|Your first number")+" · #"+first.id:G("İlk numaranı sen seç.|Choose your first number.")),
        diffChecks([[G("Farklı numara|Distinct numbers")+" · "+Math.min(tried.length,3)+"/3",tried.length>=3],
          [first?G("İlk numaraya dön|Return to the first number")+" · #"+first.id:G("İlk numaraya dön|Return to the first number"),verified]]),
        changed && h("div",{className:"socFlow",role:"status"},
          h("p",null,G("Diğer ayarlar değişti. Bu deneme sayılmaz. İlk ayarların|Other settings changed. This trial does not count. Original settings")+" · "+describe(first.settings)),
          diffButton(G("İlk ayarları geri yükle|Restore first settings")+(pending!==null?" → #"+pending:""),restore,{className:"accent","data-diff":"restore"})),
        verified && h(q,{type:"good"},G("Görüntüler aynı. Bu simülasyonda aynı numara ve aynı ayarlar aynı sonucu verdi.|The images match. In this simulation, the same number and settings reproduced the result.")),
        h("details",{className:"diffOptions"},
          h("summary",null,G("Diğer ayarlar|Other settings")),
          selector("Şekil|Shape","shape",DF.SHAPES),selector("Palet|Palette","palette",DF.PALETTES),
          h(bd,{label:"Tarife bağlılık|Prompt guidance",min:1,max:20,value:cfg,set:v=>edit({cfg:v})})))
    ]
  });
}

function diffStudioTab({ s, u }) {
  const h=x.createElement, DF=window.__KODERA_DIFF__;
  const [shape,setShape]=x.useState(null), [palette,setPalette]=x.useState(null);
  const [cfg,setCfg]=x.useState(8), [step,setStep]=x.useState(0);
  const [result,setResult]=x.useState(null), [expanded,setExpanded]=x.useState(false);
  const [busy,start]=useDiffRun(()=>{setStep(0);setResult(null)});
  const ev=DF.evaluateCfgQuality(cfg);
  const orbs=diffCloud(shape||"heart",step,cfg,707,palette||"original");
  const ready=!!shape && !!palette;
  const title=G(DF.SHAPES[shape||"heart"].name)+" · "+G(DF.PALETTES[palette||"original"].name);
  const presets=[[3,"Düşük · 3|Low · 3"],[8,"Dengeli · 8|Balanced · 8"],[16,"Yüksek · 16|High · 16"]];
  k9UseLive("diff",4,{shape,palette,cfg,animating:busy,score:ev.score,cfgSolved:ev.solved,solved:ready&&ev.solved,
    lastScore:result?.score??null,lastCfg:result?.cfg??null});
  function generate(event) {
    if(!ready||busy||event?.detail>1||result)return;
    const snap={...ev,shape,palette,cfg};
    function finish(){
      setResult(snap);
      k9Check(s,4,snap.solved,snap.solved?"":"Bu simülasyonda en az %90 için 6–10 aralığını dene.|Try 6–10 for at least 90% in this simulation.","@input[type=range]");
      u({artCreated:snap.solved||!!s.artCreated},"diffArt",snap.solved&&!gf(s,4)?4:null,snap.shape+"-"+snap.palette+"-CFG"+snap.cfg);
    }
    if(k9Reduced()) finish();
    else start(20,setStep,finish);
  }
  function choices(list,selected,choose,group) {
    return h("div",{className:"galChipList","data-diff":group},...Object.keys(list).map(k=>
      diffButton(G(list[k].name),()=>{if(!busy&&selected!==k){choose(k);setStep(0);setResult(null)}},
        {disabled:busy,"aria-pressed":k===selected,className:k===selected?"activeTab":""})));
  }
  function tune(v){
    if(busy||v===cfg)return;
    setCfg(v);
    setStep(0);
    setResult(null);
  }
  const story=busy?(k6Time.paused?"Duraklatıldı. Devam veya Tek adım ile ilerle.|Paused. Choose Resume or Single step.":"Görselin oluşuyor…|Creating your image…"):
    result?"Görselin hazır. Bir ayarı değiştirip yeniden üretebilirsin.|Your image is ready. Change a setting to try again.":
    "Bu bir önizleme. Şekil konuyu, palet renkleri, bağlılık ise tarife uyumu değiştirir.|Preview. Shape sets the subject, palette sets the colors and guidance affects prompt fit.";
  return W.jsxs("div", {
    className: "nnMainGrid" + (expanded ? " expanded" : ""),
    children: [
      h("section",{className:"panel socFlow"},
        result && h("figure",{className:"diffOutput","data-diff":"output"},
          h("figcaption",null,G("Görselim|My image")+" · "+title+" · "+G("Bağlılık |Guidance ")+result.cfg+" · %"+result.score),
          h(diffProjection,{orbs,label:title,wide:true,scale:21})),
        !(result && k6Flat()) && h(diff3DStage,{orbs,noiseStep:step,conceptLabel:title,cfgVal:cfg,expanded,onToggleExpand:()=>setExpanded(v=>!v),
          badgeText:busy?G("Adım |Step ")+step:G("Önizleme|Preview"),storyText:story})),
      h("aside",{className:"panel socFlow"},
        h("h3",null,G("1. Şekil seç|1. Choose a shape")),
        choices(DF.SHAPES,shape,setShape,"shape"),
        shape && h("h3",null,G("2. Palet seç|2. Choose a palette")),
        shape && choices(DF.PALETTES,palette,setPalette,"palette"),
        shape && !palette && h("small",null,G("Görsel üretmek için önce bir renk paleti seç.|Choose a color palette first to enable generation.")),
        ready && h("div",{className:"socFlow"},
          h("h3",null,G("3. Tarife bağlılık|3. Prompt guidance")),
          h("div",{className:"diffChoices"},...presets.map(([v,lbl])=>diffButton(G(lbl),()=>tune(v),
            {disabled:busy,"data-cfg":v,"aria-pressed":cfg===v,className:cfg===v?"activeTab":""}))),
          h(bd,{label:"Tarife bağlılık|Prompt guidance",value:cfg,min:3,max:16,set:tune,disabled:busy}),
          h("small",null,ev.solved
            ?G("Bağlılık "+cfg+". İstersen değiştir veya Görselimi üret’e bas.|Guidance is "+cfg+". Change it if you like, or press Generate my image.")
            :G("Bağlılık "+cfg+" (%"+ev.score+"). Bu ayarla sonucu görebilir ya da en az %90 için 6–10 arasını seçebilirsin.|Guidance is "+cfg+" ("+ev.score+"%). You can generate to preview it, or pick 6–10 for at least 90%.")),
          h("b",null,G("Denge puanı|Balance score")+" %"+ev.score),
          diffButton(G(busy?"Görselin oluşuyor…|Creating your image…":"Görselimi üret|Generate my image"),generate,
            {className:"accent wide",disabled:!ready||busy||!!result,"data-diff":"generate"}),
          result && h(q,{type:result.solved?"good":"warn"},G(result.solved?"Görselin hazır. Şekli koruyup başka bir palet deneyebilirsin.|Your image is ready. Keep the shape and try another palette.":
            "Denge puanın %"+result.score+" (%90’ın altında). Bağlılığı 6–10 arasına getirip tekrar üret.|Your balance score is "+result.score+"% (below 90%). Set guidance to 6–10 and try again.")),
          h("details",{className:"diffOptions"},
            h("summary",null,G("Ayrıntılar (CFG)|Details (CFG)")),
            h("small",null,G("Tarife bağlılık ayarı yapay zekâda CFG (Classifier-Free Guidance) olarak adlandırılır. Şu anki değer: CFG "+cfg+" · Uyum %"+ev.adherence+" · Doğallık %"+ev.naturalness+".|Prompt guidance is called CFG (Classifier-Free Guidance) in AI tools. Current value: CFG "+cfg+" · Fit "+ev.adherence+"% · Naturalness "+ev.naturalness+"%.")))))
    ]
  });
}

function diffDuelTab({ s, u }) {
  const h=x.createElement, DF=window.__KODERA_DIFF__;
  const [ran,setRan]=x.useState(false), [answer,setAnswer]=x.useState(null);
  const [a,b]=[4,20].map(DF.evaluateStepsQuality);
  k9UseLive("diff",5,{ran,fastClarity:a.clarity,detailClarity:b.clarity,answered:answer===0});
  function compare(){
    if(ran)return;
    setRan(true);
    u({duelDone:true},"diffDuel",null,"4 vs 20");
  }
  function check(i){
    if(answer===0)return;
    setAnswer(i);
    k9Check(s,5,i===0,i===0?"":"İki roketin burnuna ve kanatlarına bak. Hangi tarafta daha az dağınık nokta var?|Compare the noses and fins. Which has fewer scattered points?");
    if(i===0)u({duelDone:true},"diffDuel",5,"correct");
  }
  return W.jsxs("div", {
    className: "socFlow",
    children: [
      W.jsxs("div", {
        className: "panel line spread wrapLine",
        children: [
          h("b",null,G("Aynı başlangıç · Roket #101 · Bağlılık 8|Same start · Rocket #101 · Guidance 8")),
          diffButton(G("4 ve 20 adımı karşılaştır|Compare 4 and 20 steps"),compare,{className:"accent",disabled:ran,"data-diff":"duel"}),
          h("small",null,G("Bir adım, bu örnekte bir temizleme işlemini temsil eder. Süre ölçülmüyor.|Each step represents one cleaning operation in this example. No timing is measured.")),
          ran && h("p",null,G("20 adımda 16 ek işlem var. Daha fazla adım her modelde daha iyi sonuç vermeyebilir.|20 steps means 16 extra operations. More steps may not improve every model.")),
          ran && h("div",{className:"socFlow","data-k9-group":"diff-duel-quiz"},
            h("b",null,G("Bu iki görüntüden ne anladın?|What do these two images show?")),
            ...["20 adımda daha çok işlem yapıldı ve roketin hatları daha belirgin oldu.|20 steps used more operations and gave this rocket a clearer outline.",
                "İşlem sayısı aynı kaldı.|Both used the same number of operations.",
                "Roketler farklı başlangıç numaraları kullandı.|The rockets started with different numbers."].map((label,i)=>
              diffButton(G(label),()=>check(i),{disabled:answer===0,className:answer===i?"activeTab":""})),
            answer!==null && h(q,{type:answer===0?"good":"warn"},G(answer===0?
              "Doğru! Bu örnekte fazladan 16 işlem roketin ayrıntılarını belirginleştirdi.|Correct! In this example 16 extra operations brought out more detail.":
              "İkisi de #101 ile başladı. İşlem sayılarına ve roketin hatlarına tekrar bak.|Both started at #101. Check the counts and outlines again.")))
        ]
      }),
      h("div",{className:"two","data-diff":"duel-pair"},...[a,b].map(r=>{
        const noise=ran?r.residualNoiseStep:20;
        const label=r.steps+G(" adım| steps");
        const orbs=diffCloud("rocket",noise);
        return h("section",{className:"panel socFlow"},
          h("h3",null,label),
          h(diff3DStage,{orbs,noiseStep:noise,cfgVal:8,conceptLabel:G("Roket #101|Rocket #101"),compact:true,badgeText:label}),
          h("b",null,G("İşlem sayısı|Operation count")+" · "+(ran?r.steps:0)),
          h("span",null,G("Ayrıntı|Detail")+" · "+G(!ran?"Başlangıç gürültüsü|Initial noise":r.steps===4?
            "Roketin hatları dağınık|Scattered outline":"Burun ve kanatlar belirgin|Distinct nose and fins")));
      }))
    ]
  });
}

function diffScene({ s: e, u: t, k: n, go: r, openJournal: i }) {
  let Tab = [diffDenoiseTab, diffLatentTab, diffCfgTab, diffSeedTab, diffStudioTab, diffDuelTab][n] || diffDenoiseTab;
  let icons = [ys, ca, hs, dn, ua, vr];
  return W.jsxs("div", {
    className: "social socFlow rlLab nnLab diffLab",
    children: [
      W.jsx("div", {
        className: "modeNav socialModes",
        role: "group",
        "aria-label": G("Difüzyon ve üretken sanat deneyleri|Diffusion & generative art experiments"),
        children: af[8].map((lbl, idx) => {
          let Icon = icons[idx] || ys;
          return W.jsxs("button", { type: "button", "aria-pressed": idx === n, onClick: () => r(idx), children: [W.jsx(Icon, {}), G(lbl), gf(e, idx) && W.jsx(H, { className: "markOk" })] }, idx);
        })
      }),
      W.jsx(Tab, { s: e, u: t, go: r }, n),
      W.jsxs("div", {
        className: "line panel socialFooter",
        children: [
          W.jsx("span", { className: "socLogo", children: W.jsx(ys, {}) }),
          W.jsx("small", { className: "growFlex", children: G("Bu parçacık benzetmesi çevrim dışı çalışır.|This particle analogy runs offline.") }),
          W.jsxs("button", { type: "button", onClick: i, children: [W.jsx(z, {}), G("Gözlem yaz|Record an observation")] }),
          gf(e, n) && n < 5 && W.jsxs("button", { type: "button", className: "accent", onClick: () => r(n + 1), children: [G(af[8][n + 1]), W.jsx(F, {})] })
        ]
      })
    ]
  });
}
