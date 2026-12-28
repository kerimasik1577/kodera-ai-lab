// Loaded in the same isolated app scope and with the same React helpers as test-phase7.
{
  const events=new Map(),jobs=new Map();
  let time=0,seq=0,offers=0,modal=false;
  const clock={
    setTimeout(fn,delay){jobs.set(++seq,{fn,at:time+delay});return seq},
    clearTimeout(id){jobs.delete(id)}
  };
  const advance=ms=>{
    time+=ms;
    for(const [id,v] of jobs)if(v.at<=time){jobs.delete(id);v.fn()}
  };
  const doc={hidden:false,querySelector:()=>modal,
    addEventListener:(key,fn)=>events.set(key,fn),
    removeEventListener:(key,fn)=>{assert.equal(events.get(key),fn);events.delete(key)}};
  const cleanup=k9Watch(doc,()=>offers++,clock);
  advance(44999);assert.equal(offers,0);
  for(const key of ['pointerdown','input','keydown','wheel','pointermove']){
    events.get(key)();advance(44999);assert.equal(offers,0);
  }
  doc.hidden=true;events.get('visibilitychange')();advance(90000);assert.equal(offers,0);
  doc.hidden=false;events.get('visibilitychange')();modal=true;advance(45000);assert.equal(offers,0);
  modal=false;events.get('close')();advance(44999);assert.equal(offers,0);
  advance(1);assert.equal(offers,1);advance(45000);assert.equal(offers,1);
  events.get('input')();cleanup();advance(90000);assert.equal(offers,1);
  assert.equal(jobs.size+events.size,0);
}
{
  const lab={mission:3,marks:{}},copy=JSON.stringify(lab);
  let response={misses:0};
  const listener={n:3,receive:v=>{response=k9Transition(response,v)}};
  k9Listeners.set(lab,listener);
  k9Check({},3,false);k9Check(lab,2,false);
  for(const code of ['selectMission','rlTrain','galStep','diffSeed','nnBackprop','galDuel','sndCmd','roadSign','testItem','trained'])
    k9Observe(lab,code,null,{});
  k6Projection=U;k9Check(lab,3,false);k6Projection=null;
  assert.equal(response.misses,0);
  for(const n of [1,2,3,3]){
    k9Observe(lab,'feedBuild',null,{lastTest:2});assert.equal(response.level,n);
  }
  k9Observe(lab,'feedBuild',null,{lastTest:4});assert.equal(response.level,0);
  for(const [key,n] of Object.entries(k9Graded)){
    listener.n=n;
    k9Observe(lab,key,null,{});assert.equal(response.level,1);
    k9Observe(lab,key,n,{});assert.equal(response.level,0);
  }
  assert.equal(JSON.stringify(lab),copy);
  lab.marks[listener.n]=1;k9Check(lab,listener.n,false);assert.equal(response.level,0);
  k9Listeners.delete(lab);
}
{
  const before=x,original=context,person=vu('7A');
  const all=new Set();
  for(const lang of [0,1]){
    U.settings.lang=lang;
    for(const [i,slug] of ff.entries()){
      assert.equal(k9Cards[slug].length,6);
      for(const [n,card] of k9Cards[slug].entries()){
        const s=person.labs[i];
        s.marks={};
        context={s,idx:i,group:{level:1}};
        const snapshot=JSON.stringify(s);
        const args={n,steps:k7GuideSteps(slug,n),mission:k7Missions(i)[n],show:noop};
        for(const text of card.slice(1)){
          assert.equal(text.split('|').length,2,slug+n);
          assert.ok(G(text).trim().length>=20);
        }
        assert.ok(!all.has(G(card[1])));all.add(G(card[1]));
        let slot,layout,values=[];
        x={...before,useState:v=>{
          const k=slot++;
          if(!(k in values))values[k]=init(v);
          return [values[k],change=>{values[k]=typeof change==='function'?change(values[k]):change}];
        },useLayoutEffect:f=>{layout=f}};
        const draw=()=>{slot=0;return K9Coach(args)};
        const click=label=>{
          const button=parts(draw(),e=>e.type==='button'&&plain(e)===G(label))[0];
          assert.ok(button,slug+n+' '+label);button.props.onClick();
        };
        const initCur=k9ResolveGuide(slug,n,s,false).current;
        assert.ok(plain(draw()).includes(k7LabText(initCur.text)),slug+n+' initial current step');
        const unmount=layout();
        click('İpucu al|Get a hint');assert.equal(draw().props['data-level'],1);
        click('Vurgula|Highlight');assert.equal(draw().props['data-level'],2);
        click('Örnek gör|See example');assert.ok(plain(draw()).includes(G(card[1])));
        click('Adımlar|Steps');assert.equal(draw().props['data-level'],0);
        for(let j=1;j<=3;j++){
          k9Check(s,n,false);
          const node=draw();
          assert.equal(node.props['data-level'],j);
          assert.ok(plain(node).includes(G(j===3?card[1]:card[3]||args.mission[3])));
        }
        k9Check(s,n,true);assert.equal(draw().props['data-level'],0);
        assert.equal(JSON.stringify(s),snapshot);
        s.marks[n]=1;assert.ok(plain(draw()).includes(G(card[2])));
        unmount();assert.ok(!k9Listeners.has(s));
        x=before;
      }
    }
  }
  context=original;U.settings.lang=0;
  assert.equal(all.size,144);
}
{
  const state=vu('7A').labs[9],original=context;
  context={idx:9,s:state,group:{level:1}};
  const verdicts=[];
  k9Listeners.set(state,{n:0,receive:v=>verdicts.push(v.correct)});
  const choices=parts(detShadowTab({s:state,u:noop,go:noop}),v=>v.type==='button'&&String(v.props.onClick).includes('choose(val)'));
  assert.equal(choices.length,3);
  for(const el of choices)el.props.onClick();
  assert.equal(verdicts.filter(Boolean).length,1);
  assert.equal(verdicts.filter(v=>!v).length,2);
  k9Listeners.delete(state);context=original;
}
{
  // Task B + A/B corrective patch checks:
  // Word prediction: every sector must refer to its exact model row. Reuse
  // the actual random stream rather than testing hand-picked probabilities.
  {
    for (const lang of [0,1]) {
      const base=rN('',lang), prefix=yM[lang][0];
      const equalModel=rN('alpha beta.\nalpha gamma.',lang,true);
      const tie=llPrediction(equalModel,'alpha',1,.4);
      assert.equal(tie.rows.length,2);
      assert.equal(tie.rows[0].p,.5);
      assert.ok(!lN(tie,llPrediction(equalModel,'alpha',1,1.7)));
      const single=llPrediction(equalModel,'alpha beta',2,1.7);
      assert.equal(single.rows.length,1);
      assert.equal(single.rows[0].p,1);
      for (const text of ['','    ','xyzunseen']) assert.equal(llPrediction(base,text,4,1).rows.length,0);
      for (const pred of [single,tie,...[0,.4,1,1.7,2].map(t=>llPrediction(base,prefix,4,t))]){
        const slices=llSlices(pred);
        assert.ok(Math.abs(slices.at(-1).end-1)<1e-10);
        const tally=pred.rows.map(()=>0);
        for(let n=0;n<100;n++){
          const {row,u}=oN(pred,123,n);
          assert.equal(slices.find(s=>s.start<=u&&u<s.end).row,row);
          tally[pred.rows.indexOf(row)]++;
        }
        assert.deepEqual(tally,sN(pred,123,100));
      }
      assert.ok(llCustomWords(equalModel,'alpha',4).pass);
      assert.ok(!llCustomWords(equalModel,'beta',4).pass);
      assert.equal(TM('2026!').filter(t=>t.type===1).length,4);
      assert.equal(TM('2026!').at(-1).type,2);
      assert.equal(new Set(lM.slice(0,3).map(i=>cM[i][6])).size,3);
      assert.equal(TN({evidence:uM.slice(0,3)}),2);
      assert.equal(EN({evidence:uM.slice(0,3)}),1);
      for(const [i,card] of cM.entries()){
        const lines=G(card[1],lang).split(/(?<=[.!?])\s+/u);
        assert.ok(llPassages[i].every(n=>lines[n]));
        assert.ok(vM(G(card[3],lang),lang).some(hit=>hit.i===i));
      }
    }
    console.log('OK · Language desk: sector boundaries, seeded draws, ties, single/empty starts, shared prefixes and 20 bilingual sources');
  }
  // 1. Galaxy M0 second-step target, repeated cycle, and reset
  {
    const gs=vu('7A').labs[6];
    let r=k9ResolveGuide('galaxy',0,gs,false,{phase:'start',round:0,assignedCount:0});
    assert.equal(r.current.query,'Yıldızları bağla|Assign stars');
    r=k9ResolveGuide('galaxy',0,gs,false,{phase:'assigned',round:0,assignedCount:27});
    assert.equal(r.current.query,'Mıknatısları ortaya kaydır|Move magnets');
    assert.ok(r.steps[0].done&&!r.steps[1].done);
    r=k9ResolveGuide('galaxy',0,gs,false,{phase:'moved',round:1,assignedCount:27});
    assert.equal(r.current.query,'Otomatik grupla|Auto-cluster');
    assert.ok(G(r.current.text).includes('Otomatik grupla'));
    r=k9ResolveGuide('galaxy',0,gs,false,{phase:'start',round:0,assignedCount:0});
    assert.equal(r.current.query,'Yıldızları bağla|Assign stars');
  }
  // Equal scores must stay neutral in both the scene and the saved debrief.
  {
    const tie=galDuelOutcome(4.2,4.2);
    assert.match(tie,/eşit/);
    assert.doesNotMatch(tie,/daha düşük/);
    const summary=k9RenderSummary('galaxy',5,{duel:true,distA:4.2,distB:4.2},k9Cards.galaxy[5]);
    assert.ok(summary.changed.includes(tie));
    assert.match(galDuelOutcome(4.2,5),/^A /);
    assert.match(galDuelOutcome(5,4.2),/^B /);
    const g=window.__KODERA_GAL__;
    for(const radius of [0.75,1.3,1.8]){
      const radar=g.evaluateAnomalyRadar(g.ANOMALY_GALAXY,radius);
      const marks=g.ANOMALY_GALAXY.map((pt,i)=>galRadarMark(pt,radar.flags[i]));
      assert.equal(marks.filter(m=>m==='false').length,radar.fp);
      assert.equal(marks.filter(m=>m==='miss').length,radar.fn);
    }
  }
  // 2. RL M0 0/20/40/60+ and failed-route instruction transitions (TR & EN)
  {
    const rs=vu('7A').labs[4];
    let r=k9ResolveGuide('rl',0,rs,false,{episodes:0,playing:false,greedyStatus:''});
    assert.ok(G(r.current.text).includes('iki kez bas'));
    assert.equal(r.current.query,'+20');
    r=k9ResolveGuide('rl',0,rs,false,{episodes:20,playing:false,greedyStatus:''});
    assert.ok(G(r.current.text).includes('20 tur kaldı'));
    assert.equal(r.current.query,'+20');
    r=k9ResolveGuide('rl',0,rs,false,{episodes:40,playing:false,greedyStatus:''});
    assert.equal(r.activeIndex,1);
    assert.equal(r.steps[0].done,true);
    assert.equal(G(r.steps[0].text,0),'Robotu 40 tur eğittin.');
    assert.equal(G(r.steps[0].text,1),'You trained the robot for 40 episodes.');
    assert.ok(!G(r.steps[0].text,0).includes('0 tur kaldı')&&!G(r.steps[0].text,1).includes('0 episodes left'));
    assert.ok(G(r.current.text).includes('Öğrenilen yolu oynat'));
    assert.equal(r.current.query,'Öğrenilen yolu oynat|Play learned path');
    r=k9ResolveGuide('rl',0,rs,false,{episodes:40,playing:false,greedyStatus:'miss'});
    assert.equal(G(r.steps[0].text,0),'Robotu 40 tur eğittin.');
    assert.ok(G(r.current.text).includes('biraz daha eğit'));
    assert.equal(r.current.query,'+20');
    r=k9ResolveGuide('rl',0,rs,false,{episodes:60,playing:false,greedyStatus:''});
    assert.equal(r.activeIndex,1);
    assert.equal(G(r.steps[0].text,0),'Robotu 60 tur eğittin.');
    assert.equal(G(r.steps[0].text,1),'You trained the robot for 60 episodes.');
    assert.equal(r.current.query,'Öğrenilen yolu oynat|Play learned path');
  }
  // A previous answer is not a clock for the new scene, even before its first live publish.
  {
    const saved={bubbleData:{step:12,n:[8,3]}};
    const guide=live=>k9ResolveGuide('social',2,saved,false,live);
    assert.equal(guide(null).activeIndex,0);
    for(const step of [0,1,5,6,7,12]){
      const live={step,playing:step<6};
      const r=guide(live);
      const spec=k9StepSpec('social',2,r.activeIndex,'',saved,live);
      assert.equal(r.activeIndex,step<6?0:1);
      if(step<6){
        for(const lang of [0,1]){
          assert.ok(G(r.current.text,lang).includes(step+'/6'));
          assert.doesNotMatch(G(r.current.text,lang),/Turları oynat|Play rounds/);
          assert.match(G(guide({step,playing:false}).current.text,lang),/Turları oynat|Play rounds/);
        }
      }else{
        assert.equal(spec.query,'@[data-k9-group="social-bubble"]');
        assert.match(G(r.current.text,0),/Eşit/);
        assert.match(G(r.current.text,1),/Equal/);
      }
    }
  }
  // The standard feeds diverge by round 6. Use two identical real series to exercise the tie button.
  {
    const before=x, outcomes=[], series=au(0,12,0);
    try{
      const values=[];
      let slot;
      x={...before,useMemo:()=>[series,series],useState:initial=>{
        const key=slot++;
        if(!(key in values))values[key]=initial;
        return [values[key],v=>{values[key]=v}];
      }};
      const draw=()=>{slot=0;return em({s:{},u:(_,event,mark)=>outcomes.push([event,mark])})};
      const slider=draw().props.children.find(child=>child?.props?.className==='line bubbleControls').props.children.at(-1);
      slider.props.set(6);
      const group=draw().props.children.find(child=>child?.props?.['data-k9-group']==='social-bubble');
      const answers=parts(group,node=>node.type==='button');
      assert.equal(answers.length,3);
      for(const answer of answers){assert.ok(!answer.props.disabled);answer.props.onClick()}
      assert.deepEqual(outcomes,[['feedBubble',null],['feedBubble',null],['feedBubble',2]]);
    }finally{x=before}
  }
  // 2b. Equivalent completed steps across shared guide never display zero-remaining or imperative counts
  {
    const checks=[
      ['training',1,s=>{s.pack=1;s.runs=[{id:1,pack:1,source:0,data:wm(1,32),test:{acc:0.7}}];s.data=wm(0,32);s.audit=true;s.stage=0},null,2],
      ['training',3,s=>{s.data=[...wm(0,32),[400,0,1],[401,1,1],[402,2,1],[403,3,1]];s.stage=1},null,0],
      ['city',3,s=>{s.distance=198;s.panel=0},null,0],
      ['social',2,null,{step:6,playing:false},0],
      ['social',3,s=>{s.tests=2;s.lastTest=4},null,1],
      ['rl',1,null,{gap:35,guess:-1,ran:false},0],
      ['rl',3,null,{walls:4,hazards:2,brush:1,ran:false,goal:false},0],
      ['rl',3,null,{walls:4,hazards:2,brush:2,ran:false,goal:false},1],
      ['brain',2,null,{stage:'forward',bpCount:1},0],
      ['brain',4,null,{addedCount:5,hasCyan:true,hasCoral:true},0],
      ['galaxy',1,null,{triedCount:3,nextK:5},0],
      ['galaxy',4,null,{added:6},0],
      ['sound',0,null,{playedCount:3,nextInst:''},0],
      ['sound',1,null,{trainedCount:3,missingLabel:'',tested:false,testAcc:null},0],
      ['sound',3,null,{noteCount:6,distinctCount:3,canCompose:true},0],
      ['diff',3,null,{triedCount:3,reverified:false,nextLabel:'',revisitLabel:'Tohum #101|Seed #101'},0],
      ['swarm',4,null,{triedCount:3,nextLabel:''},0]
    ];
    for(const [slug,m,mut,lv,doneIdx] of checks){
      const st=vu('7A').labs[ff.indexOf(slug)];
      if(mut)mut(st);
      const r=k9ResolveGuide(slug,m,st,false,lv);
      assert.ok(r.steps[doneIdx].done,slug+':'+m+' step '+doneIdx+' should be done');
      const tr=G(r.steps[doneIdx].text,0), en=G(r.steps[doneIdx].text,1);
      assert.ok(!/0\s+\S+\s+kaldı|0 hatalı|daha\s+(ekle|dene|çal|yerleştir|etiketle)|daha kaldı/i.test(tr),slug+':'+m+' TR completed step leaked imperative: '+tr);
      assert.ok(!/0\s+\S+\s+left|Fix 0|more\s+(wall|sphere|point|K|star|instrument|note|seed|fleet|material)/i.test(en),slug+':'+m+' EN completed step leaked imperative: '+en);
    }
  }
  // Model Studio: repeated objects, immutable labels and controlled comparisons.
  {
    const desk=vu('7A').labs[0];
    const original=JSON.stringify(desk.data);
    const base=bh(yh(_h(desk),desk.epochs));
    base.id=1;
    const repeats=[Ch(0),Ch(0),Ch(0)].map(i=>({v:base.id,i}));
    const st={...desk,runs:[base],selected:base.id,tests:repeats,stage:2};
    assert.equal(trainingCount(repeats,base.id),1);
    assert.equal(k9ExtractSnapshot('training',0,st),null);
    assert.equal(k9ResolveGuide('training',0,st,false).progress.startsWith('1/3'),true);
    assert.equal(trainingCount([...repeats,{v:2,i:Ch(1)}],1),1);
    st.tests.push({v:1,i:Ch(1)},{v:1,i:Ch(2)});
    assert.equal(k9ExtractSnapshot('training',0,st).tested,3);
    assert.equal(JSON.stringify(desk.data),original);
    assert.ok(ym(1).every(i=>!desk.data.some(([id])=>id===i)));
    for(const size of [16,32,64]){
      const noisy={...desk,pack:1,packSize:size,data:wm(1,size)};
      const before=_h(noisy);
      before.id=2;
      const saved=JSON.stringify(before.data);
      const fixed=noisy.data.map(([i])=>[i,i%4]);
      assert.equal(fixed.filter(([i,y])=>trainingCorrected(before,i,y)).length,eh(noisy.data).length);
      noisy.data[0][1]=(noisy.data[0][1]+1)%4;
      assert.equal(JSON.stringify(before.data),saved);
      assert.equal(th(fixed),th(wm(0,size)));
      assert.equal(trainingBaseline({...noisy,data:fixed,runs:[before]}),before);
    }
    const sensor={...base,id:2,source:0};
    const outline={...sensor,id:3,source:1};
    assert.ok(sh(sensor,outline));
    assert.ok(!sh(sensor,{...outline,epochs:outline.epochs+5}));
    assert.ok(!sh(sensor,{...outline,data:wm(1,32)}));
    assert.equal(k9ResolveGuide('training',4,{...desk,runs:[outline],source:1},false).current.id,'sen');
    const pair={...desk,runs:[base,outline,sensor],pair:[2,3]};
    assert.equal(k9ExtractSnapshot('training',4,pair).acc1,sensor.test.acc);
    const uninterrupted=_h(desk), paused=_h(desk);
    yh(uninterrupted,desk.epochs);
    yh(paused,3);
    const atPause=JSON.stringify(paused);
    uh(paused,Cm(paused.data[0][0],paused.source));
    assert.equal(JSON.stringify(paused),atPause);
    yh(paused,desk.epochs-3);
    assert.deepEqual(paused.head,uninterrupted.head);
    assert.deepEqual(paused.hist,uninterrupted.hist);
  }
  // Social M0: truthful top-3 comparison across changed, unchanged (interest rule), non-interest rule, missing, and legacy snapshots
  {
    const tSame=[
      {id:0,watched:0,like:true,save:false,skip:false},
      {id:48,watched:0,like:false,save:true,skip:false},
      {id:4,watched:0,like:false,save:false,skip:true}
    ];
    const snapSame=k9ExtractSnapshot('social',0,{trail:tSame,total:3,policy:0,own:yl},null);
    assert.equal(snapSame.compared,true);
    assert.equal(snapSame.usesInterest,true);
    assert.equal(snapSame.orderChanged,false);
    const sumSame=k9RenderSummary('social',0,snapSame,k9Cards.social[0]);
    assert.ok(sumSame.changed.includes('İlk üç öneri aynı sırada kaldı')&&!sumSame.changed.includes('ilgi puanını kullanmadığı'));

    const snapPop=k9ExtractSnapshot('social',0,{trail:tSame,total:3,policy:1,own:yl},null);
    assert.equal(snapPop.usesInterest,false);
    const sumPop=k9RenderSummary('social',0,snapPop,k9Cards.social[0]);
    assert.ok(sumPop.changed.includes('ilgi puanını kullanmadığı'));

    const snapMiss=k9ExtractSnapshot('social',0,{trail:[],total:3,policy:0,own:yl},null);
    assert.equal(snapMiss.compared,false);
    const sumMiss=k9RenderSummary('social',0,snapMiss,k9Cards.social[0]);
    assert.ok(sumMiss.changed.includes('ölçülemedi'));

    const sumLegacy=k9RenderSummary('social',0,{total:3,orderChanged:false},k9Cards.social[0]);
    assert.ok(!sumLegacy.changed.includes('ilgi puanını kullanmadığı'));

    // Guide step 3 when skip exists but uniq < 3 must point to enabled Skip button
    const repState={...vu('7A').labs[ff.indexOf('social')],trail:[
      {id:0,watched:0,like:true,save:false,skip:false},
      {id:0,watched:0,like:false,save:true,skip:false},
      {id:0,watched:0,like:false,save:false,skip:true}
    ]};
    const gRep=k9ResolveGuide('social',0,repState,false,{likedNow:false,savedNow:false});
    assert.equal(gRep.current.query,'=Geç|=Skip');
  }
  // 3. Training M0 unscored intro + real-experiment transitions (intro loading/loaded/wrong/right -> skip/continue -> desk -> train -> belt -> unique objects)
  {
    const ts=vu('7A').labs[0];
    let r=k9ResolveGuide('training',0,ts,false,{ready:false,introOpen:true,introAnswer:null,introCorrect:false,introReplay:false});
    assert.equal(r.current.id,'intro');
    assert.equal(r.current.query,'','Loading cards must never target an invisible control');
    assert.equal(r.current.running,true);
    assert.ok(!r.progress.includes('2/5'));
    r=k9ResolveGuide('training',0,ts,false,{ready:true,introOpen:true,introAnswer:null,introCorrect:false,introReplay:false});
    assert.equal(r.current.id,'intro');
    assert.equal(r.current.query,'@[data-k9-group="tr-intro"]');
    assert.equal(G(r.current.text,0),'Plastik ve metal örneklerine bak. Yeni şişeyi hangi kutuya koyarsın?');
    r=k9ResolveGuide('training',0,ts,false,{ready:true,introOpen:true,introAnswer:1,introCorrect:false,introReplay:false});
    assert.equal(r.current.id,'intro');
    assert.equal(r.current.query,'@[data-k9-group="tr-intro"]');
    assert.ok(G(r.current.text,0).includes('Tekrar dene'));
    r=k9ResolveGuide('training',0,ts,false,{ready:true,introOpen:true,introAnswer:0,introCorrect:true,introReplay:false});
    assert.equal(r.current.id,'intro-next');
    assert.equal(r.current.query,'@[data-tr="desk"]');
    ts.introDone=true;
    r=k9ResolveGuide('training',0,ts,false);
    assert.equal(r.activeIndex,0,'Real experiment starts at step 1, not 2/5');
    assert.equal(r.current.query,'Modeli eğit|Train model');
    assert.equal(G(r.current.text,0),'Dört malzemenin örneklerine bak. Hazır olduğunda Modeli eğit’i aç.');
    ts.pack=1;
    r=k9ResolveGuide('training',0,ts,false);
    assert.equal(r.current.id,'pack');
    assert.equal(r.current.query,'Dengeli|Balanced');
    ts.pack=0;
    ts.stage=1;
    r=k9ResolveGuide('training',0,ts,false);
    assert.equal(r.current.query,'Eğitimi başlat|Start training');
    ts.runs=[{id:1,pack:0,source:0,data:ts.data,test:{acc:0.88}}];
    ts.selected=1;
    r=k9ResolveGuide('training',0,ts,false);
    assert.equal(r.current.query,'Test bandı|Test belt');
    ts.stage=2;
    ts.tests=[{v:1,i:0},{v:1,i:0},{v:1,i:0},{v:2,i:1},{v:2,i:2}];
    r=k9ResolveGuide('training',0,ts,false);
    assert.ok(G(r.current.text).includes('2 farklı nesne')&&G(r.current.text).includes('1/3'));
    assert.equal(r.current.query,'@.beltControls button.accent');
    assert.equal(k9ExtractSnapshot('training',0,ts),null);
    ts.tests=[{v:1,i:0},{v:1,i:1},{v:1,i:2}];
    const debrief=k9LiveDebrief('training',0,ts,k9Cards.training[0],0);
    assert.ok(debrief.changed.includes('%88'));
    U.settings.lang=1;
    assert.ok(k9LiveDebrief('training',0,ts,k9Cards.training[0],0).changed.includes('88%'));
    U.settings.lang=0;
  }
  // 4. Diffusion M0 initial 20/20, running, 0/20 obs, and redistribute only when needed
  {
    const ds=vu('7A').labs[8];
    let r=k9ResolveGuide('diff',0,ds,false,{noiseStep:20,animating:false,reachedClean:false,sawNoisy:true});
    assert.equal(r.current.query,'Gürültüyü temizle|Denoise');
    r=k9ResolveGuide('diff',0,ds,false,{noiseStep:10,animating:true,reachedClean:false,sawNoisy:true});
    assert.equal(r.current.running,true);
    assert.ok(G(r.current.text).includes('Adım 10/20'));
    r=k9ResolveGuide('diff',0,ds,false,{noiseStep:0,animating:false,reachedClean:true,sawNoisy:true});
    assert.equal(r.current.query,'@[data-k9-group="diff-denoise-obs"]');
    r=k9ResolveGuide('diff',0,ds,false,{noiseStep:4,animating:false,reachedClean:false,sawNoisy:false});
    assert.equal(r.current.query,'Gürültüye dağıt|Scatter noise');
  }
  // 5. LLM M0 preset sequence & hint consistency + 72-mission hint audit
  {
    const ls=vu('7A').labs[2];
    assert.ok(!G(koderaMissionCopy[2][0][3],0).includes('2026 ekle'),'LLM M0 hint must never ask to manually add 2026');
    assert.ok(G(koderaMissionCopy[2][0][3],0).includes('2026!')&&G(koderaMissionCopy[2][0][3],0).includes('Hava'));
    let r=k9ResolveGuide('llm',0,ls,false);
    assert.equal(r.current.query,'2026!');
    ls.drafts=['Ankara’da 2026!','Ankara in 2026!'];
    r=k9ResolveGuide('llm',0,ls,false);
    assert.equal(r.current.query,'Metni incele|Inspect text');
    ls.seen=[{lang:0,v:'ankara’da 2026!',complex:true,count:6}];
    r=k9ResolveGuide('llm',0,ls,false);
    assert.equal(r.current.query,'Hava|Weather');
    ls.drafts=['Bugün hava çok sıcak olduğu için','It is hot today so we'];
    r=k9ResolveGuide('llm',0,ls,false);
    assert.equal(r.current.query,'Metni incele|Inspect text');
    for(let i=0;i<12;i++)for(let m=0;m<6;m++){
      const hTr=G(koderaMissionCopy[i][m][3],0), hEn=G(koderaMissionCopy[i][m][3],1);
      assert.ok(hTr.length>=15&&hEn.length>=15,ff[i]+' M'+m+' bilingual hint');
      assert.ok(!/Kontrol laboratuvarı|K-Means çalıştır|2026 ekle/i.test(hTr),ff[i]+' M'+m+' stale hint text');
    }
  }
  // 6. Extra mission numbering consistency across all 6 slots
  {
    assert.deepEqual([0,1,2,3,4,5].map(m=>G(Academy.missionLabel(m),0)),
      ['Ana görev 1/4','Ana görev 2/4','Ana görev 3/4','Ana görev 4/4','Ek deney 1/2','Ek deney 2/2']);
    assert.deepEqual([0,1,2,3,4,5].map(m=>G(Academy.missionLabel(m),1)),
      ['Core 1/4','Core 2/4','Core 3/4','Core 4/4','Extra 1/2','Extra 2/2']);
    for(let m=4;m<6;m++){
      const lbl=k8MissionLabel(0,m);
      assert.ok(lbl.startsWith('Ek deney '+(m-3)+'/2')&&!/Ek deney [56]/.test(lbl),lbl);
    }
  }
  // 7. Student-friendly Brain debrief (dynamic values, zero jargon in primary summary)
  {
    const bs=vu('7A').labs[5];
    const bd=k9LiveDebrief('brain',0,bs,k9Cards.brain[0],5,{sessionSteps:30,total:32,correct:32,initCorrect:18,acc:100});
    assert.ok(bd.did.includes('30')&&bd.changed.includes('32')&&bd.changed.includes('18'));
    assert.ok(!/\bep\b|MLP|ağırlık güncellemeleri|karar sınırı/i.test(bd.did+' '+bd.changed+' '+bd.why));
    assert.ok(bd.tech.length>10);
    // Saved mark without live run data must not fabricate numbers
    const emptyTrain=vu('7A').labs[0];
    const honest=k9LiveDebrief('training',0,emptyTrain,k9Cards.training[0],0);
    assert.ok(!/%/.test(honest.changed));
  }
  // 7b. Completed mission summary persistence, reload/revisit, new experiment, profile isolation, legacy saves & XP invariance
  {
    // Profile Ada completes Brain M0 (30 steps, 12 -> 32, 100%)
    const ada=vu('7A'), mert=vu('7A');
    const adaBrain=ada.labs[5], mertBrain=mert.labs[5];
    const initLive={epochs:0,sessionSteps:0,acc:38,correct:12,total:32,initCorrect:12,touched:false};
    const winLive={epochs:30,sessionSteps:30,acc:100,correct:32,total:32,initCorrect:12,touched:true};
    k9PublishLive('brain',0,initLive);
    const earned1=Academy.applyUpdate(adaBrain,5,{epochs:30,bestAcc:100,firstDone:true},'nnTrain',0,false,1000);
    assert.deepEqual(Array.from(earned1),[0]);
    k9AfterUpdate(adaBrain,5,{epochs:30,bestAcc:100,firstDone:true},'nnTrain',0,earned1,false);
    // Before post-commit live arrives, initial 38% state must NOT be saved!
    assert.equal(adaBrain.missionResults?.[0],undefined,'Initial 38% state must never be saved');
    // Post-commit layoutEffect publishes winning 100% (32/32) live state
    k9PublishLive('brain',0,winLive);
    assert.ok(adaBrain.missionResults?.[0],'Snapshot persisted on completion');
    assert.equal(adaBrain.missionResults[0].acc,100);
    assert.equal(adaBrain.missionResults[0].correct,32);
    assert.equal(adaBrain.missionResults[0].initCorrect,12);
    assert.equal(adaBrain.missionResults[0].steps,30);
    assert.equal(Academy.xp(adaBrain),50);

    // Simulate reload/revisit: clone persisted JSON and mount fresh initial 38% (12/32) live state
    const reloaded=JSON.parse(JSON.stringify(adaBrain));
    k9PublishLive('brain',0,null);
    k9PublishLive('brain',0,initLive);
    assert.equal(reloaded.missionResults[0].acc,100,'Initial live mount never overwrites saved snapshot');
    const afterReload=k9LiveDebrief('brain',0,reloaded,k9Cards.brain[0],5,initLive);
    assert.equal(afterReload.source,'saved');
    assert.ok(afterReload.did.includes('30')&&afterReload.changed.includes('12 → 32')&&afterReload.changed.includes('%100'));
    assert.ok(!afterReload.changed.includes('%38'),'Must not show initial 38% after reload');
    assert.equal(afterReload.newTrial,'','Untouched initial mount must not show new-experiment box');
    // English translation uses saved numeric snapshot cleanly
    U.settings.lang=1;
    const afterReloadEn=k9LiveDebrief('brain',0,reloaded,k9Cards.brain[0],5,initLive);
    assert.ok(afterReloadEn.did.includes('30')&&afterReloadEn.changed.includes('12/32 to 32/32')&&afterReloadEn.changed.includes('100%'));
    U.settings.lang=0;

    // New exploratory experiment after completion (+10 steps -> 22/32, 69%)
    const partialLive={epochs:10,sessionSteps:10,acc:69,correct:22,total:32,initCorrect:12,touched:true};
    k9PublishLive('brain',0,partialLive);
    const duringNew=k9LiveDebrief('brain',0,reloaded,k9Cards.brain[0],5,partialLive);
    assert.equal(duringNew.source,'saved');
    assert.ok(duringNew.changed.includes('%100')&&duringNew.changed.includes('12 → 32'),'Saved result stays primary');
    assert.ok(duringNew.newTrial.includes('10 adım')&&duringNew.newTrial.includes('22/32')&&duringNew.newTrial.includes('%69'),'New experiment is clearly distinguished');
    assert.equal(reloaded.missionResults[0].acc,100,'Partial trial never overwrites saved result');

    // New passing experiment after completion: no duplicate XP and saved snapshot preserved
    const winLive2={epochs:40,sessionSteps:40,acc:100,correct:32,total:32,initCorrect:12,touched:true};
    const earned2=Academy.applyUpdate(reloaded,5,{epochs:70,bestAcc:100,firstDone:true},'nnTrain',0,false,2000);
    assert.equal(earned2.length,0,'No duplicate XP on repeat completion');
    k9AfterUpdate(reloaded,5,{epochs:70,bestAcc:100,firstDone:true},'nnTrain',0,earned2,false);
    k9PublishLive('brain',0,winLive2);
    assert.equal(Academy.xp(reloaded),50);
    assert.equal(reloaded.missionResults[0].steps,30,'Original saved snapshot remains preserved');

    // Profile isolation: Mert has no completion and can complete independently via manual sliders
    assert.equal(Academy.done(mertBrain,0),false);
    assert.equal(mertBrain.missionResults,undefined);
    const mertManual={epochs:0,sessionSteps:0,acc:94,correct:30,total:32,initCorrect:12,touched:true};
    const mertEarned=Academy.applyUpdate(mertBrain,5,{firstDone:true,bestAcc:94},'nnFirst',0,false,3000);
    k9AfterUpdate(mertBrain,5,{firstDone:true,bestAcc:94},'nnFirst',0,mertEarned,false);
    k9PublishLive('brain',0,mertManual);
    assert.equal(mertBrain.missionResults[0].acc,94);
    assert.equal(mertBrain.missionResults[0].steps,0);
    assert.equal(reloaded.missionResults[0].acc,100);
    assert.equal(reloaded.missionResults[0].steps,30);

    // Legacy completion without saved metrics: neutral message, zero fake/initial values
    const legacyBrain=vu('7A').labs[5];
    legacyBrain.marks[0]=1700000000000;
    legacyBrain.epochs=290;
    legacyBrain.bestAcc=100;
    k9PublishLive('brain',0,initLive);
    const legDebrief=k9LiveDebrief('brain',0,legacyBrain,k9Cards.brain[0],5,initLive);
    assert.equal(legDebrief.source,'legacy');
    assert.ok(!/%|38|12\/32|290/.test(legDebrief.did+' '+legDebrief.changed+' '+legDebrief.why),'Legacy completion must not show fake or initial values: '+legDebrief.did+' / '+legDebrief.changed);
    assert.equal(legDebrief.newTrial,'');
    // Partial experiment on legacy completion shows live newTrial without overwriting legacy completion
    const legNew=k9LiveDebrief('brain',0,legacyBrain,k9Cards.brain[0],5,partialLive);
    assert.equal(legNew.source,'legacy');
    assert.ok(legNew.newTrial.includes('22/32'));
    assert.equal(legacyBrain.missionResults,undefined);
    k9PublishLive('brain',0,null);
  }
  // 8. Parameterized automated intermediate guide-target checks across ALL 72 missions (TR & EN)
  {
    const midStates={
      'training:0':[
        s=>{s.pack=0;s.stage=1},
        s=>{s.runs=[{id:1,pack:0,source:0,data:s.data,test:{acc:0.9}}];s.selected=1;s.stage=2;s.tests=[{v:1,i:0}]}
      ],
      'training:1':[
        s=>{s.pack=1;s.stage=1},
        s=>{s.pack=1;s.runs=[{id:1,pack:1,source:0,data:wm(1,32),test:{acc:0.7}}];s.data=wm(1,32);s.stage=0;s.audit=false},
        s=>{s.pack=1;s.runs=[{id:1,pack:1,source:0,data:wm(1,32),test:{acc:0.7}}];s.data=wm(0,32);s.stage=1}
      ],
      'training:2':[
        s=>{s.pack=2;s.stage=1},
        s=>{s.runs=[{id:1,pack:2,source:0,data:s.data,test:{acc:0.7}}];s.pack=0;s.stage=1},
        s=>{s.runs=[{id:1,pack:2,source:0,data:s.data,test:{acc:0.7}},{id:2,pack:0,source:0,data:s.data,test:{acc:0.9}}];s.stage=4}
      ],
      'training:3':[
        s=>{s.data=[...wm(0,32),[400,0,1],[401,1,1],[402,2,1],[403,3,1]];s.stage=1},
        s=>{const d=[...wm(0,32),[400,0,1],[401,1,1],[402,2,1],[403,3,1]];s.runs=[{id:1,pack:0,source:0,data:d,test:{acc:0.9}}];s.stage=3}
      ],
      'training:4':[
        s=>{s.runs=[{id:1,pack:0,source:0,data:s.data,test:{acc:0.8}}];s.source=1;s.stage=1},
        s=>{s.runs=[{id:1,pack:0,source:0,data:s.data,test:{acc:0.8}},{id:2,pack:0,source:1,data:s.data,test:{acc:0.9}}];s.stage=4}
      ],
      'training:5':[
        s=>{s.training=true;s.paused=false;s.stage=1},
        s=>{s.training=true;s.paused=true;s.stage=1}
      ],
      'city:0':[s=>{s.mounted=1;s.fits=[{id:1,score:0.9}]}],
      'city:1':[s=>{s.weather=3},s=>{s.weather=3;s.proof={fogSample:1}},s=>{s.weather=3;s.proof={fogSample:1};s.pool=[0,3]},s=>{s.weather=3;s.proof={fogSample:1,fogDeployed:2};s.pool=[0,3]}],
      'city:2':[s=>{s.threshold=80;s.changed=true},s=>{s.threshold=80;s.changed=true;s.logs=[{y:2,changed:true}];s.panel=3}],
      'city:3':[s=>{s.distance=198;s.panel=4}],
      'city:4':[s=>{s.mounted=1;s.fits=[{id:1,score:0.9}];s.panel=2},s=>{s.mounted=1;s.fits=[{id:1,score:0.9}];s.panel=2;s.bench={id:1,scores:[0.9,0.8,0.6,0.85]}}],
      'city:5':[s=>{s.threshold=100},s=>{s.threshold=100;s.logs=[{unc:true,threshold:100}];s.panel=3}],
      'llm:0':[s=>{s.drafts=['Ankara’da 2026!','Ankara in 2026!']},s=>{s.seen=[{lang:0,v:'ankara’da 2026!',complex:true,count:6}]}],
      'llm:1':[s=>{s.draws=[{prefix:'a',n:4,t:1,lang:0,key:'k'}];s.turns=[[{auto:true}],[]]},s=>{s.draws=[{prefix:'a',n:4,t:1,lang:0,key:'k'},{prefix:'a',n:4,t:1.6,lang:0,key:'k'}]}],
      'llm:2':[s=>{s.verified=[lM[0]];s.case=0}],
      'llm:3':[s=>{s.evidence=[uM[0],uM[1]]}],
      'llm:4':[s=>{s.windowTest={a:1,b:4,from:'x',to:'x',changed:false}}],
      'llm:5':[s=>{s.examples=['a b\na c','a b\na c']},s=>{s.examples=['a b\na c','a b\na c'];s.events=[{code:'corpusUpdate'}]}],
      'social:0':[s=>{s.trail=[{id:1,like:true}]},s=>{s.trail=[{id:1,like:true},{id:2,save:true}]}],
      'social:1':[s=>{s.watchTrial={times:[20,80],results:[30,70]}}],
      'social:2':[s=>{s.bubbleData={step:6,n:[2,5]}}],
      'social:3':[s=>{s.tests=1;s.lastTest=2},s=>{s.tests=2;s.lastTest=4}],
      'social:4':[s=>{s.pairResult={shared:3}}],
      'social:5':[s=>{s.trail=[{id:1,like:true}]}]
    };
    const midLives={
      'rl:0':[{episodes:20,playing:false,greedyStatus:''},{episodes:40,playing:false,greedyStatus:''},{episodes:40,playing:false,greedyStatus:'miss'}],
      'rl:1':[{gap:5,guess:-1,ran:false},{gap:25,guess:-1,ran:false},{gap:25,guess:1,ran:false}],
      'rl:2':[{ran:true,hacked:true,fixed:false,starReward:18,repeatable:true},{ran:true,hacked:false,fixed:false,starReward:4,repeatable:false}],
      'rl:3':[{walls:1,hazards:0,brush:1,ran:false,goal:false},{walls:3,hazards:0,brush:1,ran:false,goal:false},{walls:3,hazards:1,brush:2,ran:false,goal:false}],
      'rl:4':[{ran:true}],
      'rl:5':[{tileTouched:true,gammaTouched:false},{tileTouched:true,gammaTouched:true}],
      'brain:0':[{touched:true,acc:65}],
      'brain:1':[{predicted:true,archIdx:0,flatBest:null},{predicted:true,archIdx:0,flatBest:50},{predicted:true,archIdx:1,flatBest:50}],
      'brain:2':[{stage:'forward',bpCount:0},{stage:'backprop',bpCount:1}],
      'brain:3':[{modelSize:'huge',l2On:false,seenCount:1,lastTestAcc:75},{modelSize:'simple',l2On:false,seenCount:1,lastTestAcc:75}],
      'brain:4':[{addedCount:2,hasCyan:true,hasCoral:true},{addedCount:4,hasCyan:true,hasCoral:true}],
      'brain:5':[{ran:true}],
      'galaxy:0':[{phase:'assigned',round:0},{phase:'moved',round:1}],
      'galaxy:1':[{triedCount:2,nextK:4},{triedCount:3,nextK:5}],
      'galaxy:2':[{matched:1},{mapReady:true},{mapReady:true,exploredWord:true,arrowStep:1},{mapReady:true,exploredWord:true,arrowStep:2}],
      'galaxy:3':[{tp:4,fp:3,fn:0},{tp:2,fp:0,fn:2}],
      'galaxy:4':[{added:3},{added:6}],
      'galaxy:5':[{ran:true}],
      'sound:0':[{playedCount:2,nextInst:'Flüt|Flute'},{playedCount:3,nextInst:''}],
      'sound:1':[{trainedCount:2,missingLabel:'Zıpla!|Jump!',tested:false,testAcc:null},{trainedCount:3,missingLabel:'',tested:false,testAcc:null},{trainedCount:3,missingLabel:'',tested:true,testAcc:50}],
      'sound:2':[{lowCut:3,highCut:11,clarity:70},{lowCut:7,highCut:11},{lowCut:0,highCut:4},{lowCut:5,highCut:6},{lowCut:0,highCut:8}],
      'sound:3':[{noteCount:6,distinctCount:3,canCompose:true}],
      'sound:4':[{solvedCount:1,curSolved:true,nextLabel:'Kayıt B|Clip B'},{solvedCount:1,curSolved:false,nextLabel:'Kayıt B|Clip B'}],
      'sound:5':[{ran:true}],
      'diff:0':[{noiseStep:10,animating:true,reachedClean:false,sawNoisy:true},{noiseStep:0,animating:false,reachedClean:true,sawNoisy:true}],
      'diff:1':[{hasLeft:true,hasMid:true,hasRight:false}],
      'diff:2':[{testedBad:true,solved:false,score:72}],
      'diff:3':[{triedCount:2,reverified:false,nextLabel:'Tohum #303|Seed #303',revisitLabel:'Tohum #101|Seed #101'},{triedCount:3,reverified:false,nextLabel:'',revisitLabel:'Tohum #101|Seed #101'}],
      'diff:4':[{animating:false,score:65,solved:false},{animating:false,score:96,solved:true},{shape:'rocket',palette:null,cfg:8,score:94,cfgSolved:true,solved:false,animating:false},{shape:'rocket',palette:'neon',cfg:8,score:94,cfgSolved:true,solved:true,animating:false},{shape:'rocket',palette:'neon',cfg:3,score:75,cfgSolved:false,solved:false,animating:false},{shape:'rocket',palette:'neon',cfg:16,score:55,cfgSolved:false,solved:false,animating:false,lastScore:55,lastCfg:16}],
      'diff:5':[{ran:true}],
      'detective:0':[{scan:true,curOk:false,okCount:0,nextLabel:'Vaka A|Case A'},{scan:true,curOk:true,okCount:1,nextLabel:'Vaka B|Case B'}],
      'detective:1':[{scan:true,curOk:false,okCount:0,nextLabel:'Vaka A|Case A'},{scan:true,curOk:true,okCount:1,nextLabel:'Vaka B|Case B'}],
      'detective:2':[{scanned:true,curOk:false,okCount:0,nextLabel:'Kart 1|Card 1'},{scanned:true,curOk:true,okCount:1,nextLabel:'Kart 2|Card 2'}],
      'detective:3':[{curOk:true,okCount:1,nextLabel:'haber_bot_99'}],
      'detective:4':[{curOk:true,okCount:2,nextLabel:'Vaka 3|Case 3'}],
      'detective:5':[{ran:true}],
      'fair:0':[{gap:14}],
      'fair:1':[{gap:10}],
      'fair:2':[{gap:12,hasMerit:false},{gap:12,hasMerit:true}],
      'fair:3':[{okCount:3}],
      'fair:4':[{autoError:18,humanLoad:10,band:10},{autoError:4,humanLoad:90,band:45}],
      'fair:5':[{ran:true}],
      'swarm:0':[{sepSafe:true,aliOk:false,cohOk:false,harmony:60},{sepSafe:true,aliOk:true,cohOk:false,harmony:78}],
      'swarm:1':[{sensorOn:true,collisions:2}],
      'swarm:2':[{sensorOn:true,ran:false,launching:false,collisions:0,rescuedCount:0},{sensorOn:true,ran:true,launching:false,collisions:2,rescuedCount:2},{sensorOn:true,ran:true,launching:false,collisions:0,rescuedCount:2}],
      'swarm:3':[],
      'swarm:4':[{triedCount:2,nextLabel:'14 Drone'},{triedCount:3,nextLabel:''}],
      'swarm:5':[{ran:true}]
    };
    let checkedTransitions=0;
    for(const lang of [0,1]){
      U.settings.lang=lang;
      for(let i=0;i<12;i++){
        const slug=ff[i];
        for(let m=0;m<6;m++){
          const base=vu('7A').labs[i];
          const initR=k9ResolveGuide(slug,m,base,false);
          assert.ok(initR.current&&G(initR.current.text).length>=8,slug+':'+m+' init text');
          assert.ok(initR.current.query||initR.current.running,slug+':'+m+' init query');
          checkedTransitions++;
          const key=slug+':'+m;
          for(const mutate of (midStates[key]||[])){
            const st=vu('7A').labs[i];
            mutate(st);
            const mr=k9ResolveGuide(slug,m,st,false);
            assert.ok(mr.current&&G(mr.current.text).length>=8,key+' mid state text');
            assert.ok(mr.current.query||mr.current.running,key+' mid state query');
            checkedTransitions++;
          }
          for(const lv of (midLives[key]||[])){
            const st=vu('7A').labs[i];
            const mr=k9ResolveGuide(slug,m,st,false,lv);
            assert.ok(mr.current&&G(mr.current.text).length>=8,key+' mid live text');
            assert.ok(mr.current.query||mr.current.running,key+' mid live query');
            checkedTransitions++;
          }
          if(key==='swarm:3'){
            const st=vu('7A').labs[11];
            st.final13={active:'recycle',drafts:{recycle:{step:0,problem:'Kantinde temiz ambalaj ayiriyorum'}}};
            const r0=k9ResolveGuide('swarm',3,st,false);
            assert.equal(r0.current.query,'@.k13next');
            st.final13.drafts.recycle={step:3,problem:'Kantinde temiz ambalaj ayiriyorum',mask:3,limit:1};
            const r3=k9ResolveGuide('swarm',3,st,false);
            assert.equal(r3.current.query,'@.k13test');
            checkedTransitions+=2;
          }
          // Completed state always clears active step cleanly
          const doneR=k9ResolveGuide(slug,m,base,true);
          assert.equal(doneR.current,null,key+' completed has no pending step');
        }
      }
    }
    U.settings.lang=0;
    assert.ok(checkedTransitions>=300,'Validated 300+ initial & intermediate guide target transitions across all 72 missions');
  }
  // 7c. Swarm M3 (Kendi AI sistemim / project13): verified A/B error snapshot, tie-neutral summary,
  // second-topic draft isolation, same-topic update, different-result report, legacy vs missing metrics & invalid drafts.
  {
    const mkValid=(topic,first,second,choice,updated)=>k13Draft({
      step:6,problem:'Okul kantininde temiz ambalaj ayiriyorum',
      mask:second.mask,limit:second.limit,first,second,choice,
      reason:'B modeli gereksiz kararlari sifirladi',
      guard:topic.safe,ethics:'Insan kontrolu belirsiz parcalari korur',
      pitch:'Sonraki denemede malzeme verisini sınayacağım',updated
    });
    const recycle=k13Topics.find(t=>t.id==='recycle');
    const forest=k13Topics.find(t=>t.id==='forest');
    const lab=vu('7A').labs[11];

    // Draft-only save must NOT mark completion, award XP, or save missionResults
    const draftOnly=mkValid(recycle,{mask:3,limit:1},{mask:3,limit:2},1,1001);
    const earnedDraft=Academy.applyUpdate(lab,11,{final13:{active:'recycle',drafts:{recycle:draftOnly}}},null,null,false);
    assert.deepEqual(earnedDraft,[]);
    assert.equal(Academy.done(lab,3),false);
    assert.equal(lab.missionResults,undefined);

    // Invalid draft passed to project13 must NOT save missionResults
    const invalidDraft=k13Draft({step:4,problem:'Kisa',mask:3,limit:1,first:{mask:3,limit:1},second:null,choice:-1,updated:1002});
    const badLab=vu('7A').labs[11];
    badLab.final13={active:'recycle',drafts:{recycle:invalidDraft},reports:{recycle:invalidDraft}};
    assert.equal(k9ExtractSnapshot('swarm',3,badLab,null,{final13:badLab.final13}),null);

    // First valid report: recycle, mask 3 (signals 0+1), A 1/2 (6/8, 2 extra, 0 miss), B 2/2 (6/8, 0 extra, 2 miss), B chosen
    const rep1=mkValid(recycle,{mask:3,limit:1},{mask:3,limit:2},1,2000);
    const patch1={final13:{active:'recycle',drafts:{recycle:rep1},reports:{recycle:rep1}}};
    const xpBefore=Academy.xp(lab);
    const earned1=Academy.applyUpdate(lab,11,patch1,'project13',3,false);
    assert.deepEqual(earned1,[3]);
    assert.equal(Academy.xp(lab),xpBefore+50);
    k9AfterUpdate(lab,11,patch1,'project13',3,earned1,false);
    const snap1=lab.missionResults?.[3];
    assert.ok(snap1,'Snapshot persisted on first project13 completion');
    assert.equal(snap1.topicId,'recycle');
    assert.equal(snap1.choice,1);
    assert.equal(snap1.rightA,6);assert.equal(snap1.extraA,2);assert.equal(snap1.missA,0);
    assert.equal(snap1.rightB,6);assert.equal(snap1.extraB,0);assert.equal(snap1.missB,2);
    assert.equal(snap1.problem,undefined,'Long student text is never duplicated in missionResults');
    assert.equal(snap1.reason,undefined);

    const d1=k9LiveDebrief('swarm',3,lab,k9Cards.swarm[3],11,null);
    assert.equal(d1.source,'completed');
    assert.ok(d1.sourceLabel.includes('Sürüm B'),'Version label shows chosen model B');
    assert.ok(d1.changed.includes('İkisi de 6/8 aldı'));
    assert.ok(d1.changed.includes('2 gereksiz, 0 kaçan'));
    assert.ok(d1.changed.includes('0 gereksiz, 2 kaçan'));
    assert.ok(d1.changed.includes('Hangi hata senin için daha önemli?'));
    assert.ok(d1.why.includes('eşik'));
    assert.ok(d1.selfCheck.includes('Sorunu, seçtiğin modeli ve göze aldığın hatayı kendi sözlerinle açıkla.'));

    // Reload preserves exact metrics
    const reloaded=JSON.parse(JSON.stringify(lab));
    const dReload=k9LiveDebrief('swarm',3,reloaded,k9Cards.swarm[3],11,null);
    assert.equal(dReload.source,'saved');
    assert.ok(dReload.sourceLabel.includes('Sürüm B'));
    assert.equal(dReload.changed,d1.changed);

    // Open draft on a second topic (forest) without completing it -> must NOT overwrite or mix into recycle summary
    const forestDraft=k13Draft({step:1,problem:'Orman yangini erken uyari taslagi',mask:3,limit:1,updated:2100});
    Academy.applyUpdate(reloaded,11,{final13:{...reloaded.final13,active:'forest',drafts:{...reloaded.final13.drafts,forest:forestDraft}}},null,null,false);
    const dWhileDraft=k9LiveDebrief('swarm',3,reloaded,k9Cards.swarm[3],11,null);
    assert.equal(dWhileDraft.source,'saved');
    assert.equal(dWhileDraft.changed,d1.changed);
    assert.ok(dWhileDraft.did.includes('Akıllı geri dönüşüm'));

    // Return to recycle -> identical verified metrics
    Academy.applyUpdate(reloaded,11,{final13:{...reloaded.final13,active:'recycle'}},null,null,false);
    const dBack=k9LiveDebrief('swarm',3,reloaded,k9Cards.swarm[3],11,null);
    assert.equal(dBack.changed,d1.changed);

    // Same topic updated (recycle with A 1/2 -> 6/8, B 2/3 -> 8/8, choosing A -> 6/8) without extra XP
    const rep1Upd=mkValid(recycle,{mask:3,limit:1},{mask:7,limit:2},0,3000);
    const patchUpd={final13:{...reloaded.final13,active:'recycle',drafts:{...reloaded.final13.drafts,recycle:rep1Upd},reports:{...reloaded.final13.reports,recycle:rep1Upd}}};
    const earnedUpd=Academy.applyUpdate(reloaded,11,patchUpd,'project13',3,false);
    assert.deepEqual(earnedUpd,[],'Updating report never awards duplicate XP');
    k9AfterUpdate(reloaded,11,patchUpd,'project13',3,earnedUpd,false);
    assert.equal(reloaded.missionResults[3].rightB,8);
    assert.equal(reloaded.missionResults[3].choice,0);
    const dUpd=k9LiveDebrief('swarm',3,reloaded,k9Cards.swarm[3],11,null);
    assert.ok(dUpd.sourceLabel.includes('Sürüm A'));
    assert.ok(dUpd.changed.includes('8/8'));

    // Different-result report on second topic (forest: A mask 3 limit 1 -> 4/8, B mask 5 limit 1 -> 4/8 or mask 3 limit 2 -> 6/8)
    const repForest=mkValid(forest,{mask:3,limit:1},{mask:3,limit:2},1,4000);
    const patchForest={final13:{...reloaded.final13,active:'forest',drafts:{...reloaded.final13.drafts,forest:repForest},reports:{...reloaded.final13.reports,forest:repForest}}};
    const earnedForest=Academy.applyUpdate(reloaded,11,patchForest,'project13',3,false);
    assert.deepEqual(earnedForest,[],'Second topic report never awards duplicate XP');
    k9AfterUpdate(reloaded,11,patchForest,'project13',3,earnedForest,false);
    assert.equal(reloaded.missionResults[3].topicId,'forest');
    const dForest=k9LiveDebrief('swarm',3,reloaded,k9Cards.swarm[3],11,null);
    assert.ok(dForest.did.includes('Orman yangını'));
    assert.ok(dForest.sourceLabel.includes('Sürüm B'));

    // Missing measurements on numeric mark -> neutral message (never "Kaydedildi", never "Eski kayıt")
    const missingLab=vu('7A').labs[11];
    missingLab.marks[3]=1700000000000;
    const dMissing=k9LiveDebrief('swarm',3,missingLab,k9Cards.swarm[3],11,null);
    assert.equal(dMissing.source,'missing');
    assert.equal(dMissing.sourceLabel,'Tamamlandı');
    assert.ok(dMissing.changed.includes('Görev tamamlandı. Ayrıntılı ölçüm bulunamadı.'));
    assert.ok(!dMissing.sourceLabel.includes('Eski kayıt'));

    // Genuinely old legacy boolean mark without measurements -> legacy message
    const legacySwarm=vu('7A').labs[11];
    legacySwarm.marks[3]=true;
    const dLegacy=k9LiveDebrief('swarm',3,legacySwarm,k9Cards.swarm[3],11,null);
    assert.equal(dLegacy.source,'legacy');
    assert.ok(dLegacy.sourceLabel.includes('Eski kayıt'));
  }

  // 7d. Detective M3 (Bot avı): observation-first step guidance & neutral group focus
  {
    const detLab=vu('7A').labs[9];
    const rNone=k9ResolveGuide('detective',3,detLab,false,{accountId:'human1',hasTiming:false,hasRepeat:false,curOk:false,okCount:0,nextLabel:'@deniz_bilim7a'});
    assert.equal(rNone.current.query,'@[data-k9-group="det-bot-timing"]');
    assert.ok(G(rNone.current.text).includes('Saatlere bak. Hesap hiç ara vermiş mi?'));

    const rOnlyTiming=k9ResolveGuide('detective',3,detLab,false,{accountId:'human1',hasTiming:true,hasRepeat:false,curOk:false,okCount:0,nextLabel:'@deniz_bilim7a'});
    assert.equal(rOnlyTiming.current.query,'@[data-k9-group="det-bot-repeat"]');
    assert.ok(G(rOnlyTiming.current.text).includes('Mesajlara bak. Aynı cümle sık sık yazılmış mı?'));

    // Second observation selected first -> returns only to missing timing observation
    const rOnlyRepeat=k9ResolveGuide('detective',3,detLab,false,{accountId:'human1',hasTiming:false,hasRepeat:true,curOk:false,okCount:0,nextLabel:'@deniz_bilim7a'});
    assert.equal(rOnlyRepeat.current.query,'@[data-k9-group="det-bot-timing"]');
    assert.ok(G(rOnlyRepeat.current.text).includes('Saatlere bak. Hesap hiç ara vermiş mi?'));

    const rBoth=k9ResolveGuide('detective',3,detLab,false,{accountId:'human1',hasTiming:true,hasRepeat:true,curOk:false,okCount:0,nextLabel:'@deniz_bilim7a'});
    assert.equal(rBoth.current.query,'@[data-k9-group="det-bot-opts"]');
    assert.ok(G(rBoth.current.text).includes('İki gözlemi birleştir. Hangi karar daha iyi destekleniyor?'));

    const rSolved=k9ResolveGuide('detective',3,detLab,false,{accountId:'human1',hasTiming:true,hasRepeat:true,curOk:true,okCount:1,nextLabel:'@gece_gozlem_tr'});
    assert.equal(rSolved.current.query,'gece_gozlem_tr');
  }

  // 7e. City M5 (Güvenlik freni): all drive states, finished route -> Tekrar sür, 65% non-qualifying log & distinct low-conf vs misclassification debrief
  {
    const mkCity=(patch={})=>({...vu('7A').labs[1],...patch});
    // 1) No model -> deploy
    const cNoModel=mkCity({mounted:0,fits:[],threshold:100,distance:0,logs:[]});
    assert.equal(k9ResolveGuide('city',5,cNoModel,false).current.query,'@.deployBtn');
    // 2) Model ready, threshold 65 -> set 100%
    const fit={id:1,score:0.9,pool:[0,1,2]};
    const cNeed100=mkCity({mounted:1,fits:[fit],threshold:65,distance:0,logs:[]});
    assert.ok(k9ResolveGuide('city',5,cNeed100,false).current.text.includes('%100'));
    // 3) Model ready, 100%, 0 m -> Sürüşü başlat
    const cStart=mkCity({mounted:1,fits:[fit],threshold:100,distance:0,running:false,hold:false,logs:[]});
    assert.equal(k9ResolveGuide('city',5,cStart,false).current.query,'Sürüşü başlat|Start drive');
    // 4) Paused mid-route -> Devam et
    const cPaused=mkCity({mounted:1,fits:[fit],threshold:100,distance:60,running:false,hold:false,logs:[]});
    assert.equal(k9ResolveGuide('city',5,cPaused,false).current.query,'Devam et|Resume');
    // 5) Red light / running -> waiting/moving with running:true and empty query
    const cRed=mkCity({mounted:1,fits:[fit],threshold:100,distance:60,running:true,waiting:true,logs:[]});
    const rRed=k9ResolveGuide('city',5,cRed,false);
    assert.equal(rRed.current.running,true);
    assert.equal(rRed.current.query,'');
    // 6) Finished route (198 m) with only 65% logs -> Tekrar sür (65% event must NOT count as qualifying!)
    const log65={runId:0,index:0,y:1,b:1,confidence:0.55,threshold:65,wrong:false,unc:true};
    const cFin=mkCity({mounted:1,fits:[fit],threshold:100,distance:198,running:false,hold:false,runId:0,logs:[log65]});
    const rFin=k9ResolveGuide('city',5,cFin,false);
    assert.equal(rFin.current.query,'Tekrar sür|Drive again');
    assert.ok(G(rFin.current.text).includes('Rota bitti. Yeni deneme için “Tekrar sür”e bas.'));
    // 7) Qualifying 100% event already present -> straight to Karar kaydı / .logSafety100
    const log100Low={runId:1,index:0,y:1,b:1,confidence:0.94,threshold:100,wrong:false,unc:true};
    const cReady=mkCity({mounted:1,fits:[fit],threshold:65,distance:20,runId:1,panel:0,logs:[log100Low]});
    assert.equal(k9ResolveGuide('city',5,cReady,false).current.query,'Karar kaydı|Decision log');
    const cLogPanel=mkCity({mounted:1,fits:[fit],threshold:65,distance:20,runId:1,panel:3,logs:[log100Low]});
    assert.equal(k9ResolveGuide('city',5,cLogPanel,false).current.query,'@.logList .logSafety100, .logList button');
    // 8) Distinct debrief explanations for correct-but-low-confidence vs misclassification
    const lowSnap=k9ExtractSnapshot('city',5,{...cLogPanel,replay:0},null);
    const lowSum=k9RenderSummary('city',5,lowSnap,k9Cards.city[5]);
    assert.ok(lowSum.changed.includes('doğru tahmin edildi')&&lowSum.changed.includes('düşük güven'));
    const wrongLog={runId:1,index:0,y:1,b:0,confidence:0.72,threshold:100,wrong:true,unc:true};
    const wrongSnap=k9ExtractSnapshot('city',5,{...cLogPanel,logs:[wrongLog],replay:0},null);
    const wrongSum=k9RenderSummary('city',5,wrongSnap,k9Cards.city[5]);
    assert.ok(wrongSum.changed.includes('yanlış sınıflandırma'));
  }

  // 7f. Sound M2 (Gürültü filtresi): melody-loss priority, both ends, single-sided noise, valid >=90% passes & TR/EN alignment
  {
    const SND=window.__KODERA_SND__;
    const ss=vu('7A').labs[7];
    const check=(lo,hi,done=false)=>{
      const st=SND.getDenoiseStatus(lo,hi);
      const r=k9ResolveGuide('sound',2,ss,done,{lowCut:st.lowCut,highCut:st.highCut,sigPct:st.sigPct,cleanPct:st.cleanPct,clarity:st.clarity,solved:st.solved});
      return {st,r};
    };
    // Initial 0..11 -> melody 100%, clarity 55%, asks to drag Reduce rumble right
    let {st,r}=check(0,11);
    assert.equal(st.sigPct,100);
    assert.equal(st.clarity,55);
    assert.equal(st.solved,false);
    assert.deepEqual(st.lostMelodyBands,[]);
    assert.equal(r.current.query,'Uğultuyu azalt|Reduce rumble');
    assert.ok(G(r.current.text,0).includes('sağa çek'));
    // Bug repro: lowCut=7 (max right) -> melody 33%, clarity 41%, lost 4–7, MUST NOT mark low done or jump to high
    ({st,r}=check(7,11));
    assert.equal(st.sigPct,33);
    assert.equal(st.clarity,41);
    assert.equal(st.solved,false);
    assert.deepEqual(st.lostMelodyBands,[4,5,6,7]);
    assert.equal(st.lostBandsTr,'4–7. bantlar');
    assert.equal(st.lostBandsEn,'bands 4–7');
    assert.equal(r.current.id,'cut-low');
    assert.equal(r.current.query,'Uğultuyu azalt|Reduce rumble');
    assert.equal(G(r.current.text,0),'Melodinin başlangıcı kesildi. Uğultuyu azalt ayarını 4. bant görünene kadar sola çek.');
    assert.ok(G(r.current.hint1,0).includes('4–7. bantlar')&&G(r.current.hint1,0).includes('Uğultuyu azalt'));
    assert.ok(G(r.current.text,1).includes('Reduce rumble')&&G(r.current.text,1).includes('left'));
    // High over-cut with rumble still open (0..5) -> melody loss takes priority over rumble!
    ({st,r}=check(0,5));
    assert.deepEqual(st.lostMelodyBands,[7,8,9]);
    assert.equal(r.current.id,'cut-high');
    assert.equal(r.current.query,'Cızırtıyı azalt|Reduce hiss');
    assert.equal(G(r.current.text,0),'Melodinin sonu kesildi. Cızırtıyı azalt ayarını 9. bant görünene kadar sağa çek.');
    assert.ok(G(r.current.hint1,0).includes('7–9. bantlar')&&G(r.current.hint1,0).includes('Cızırtıyı azalt'));
    // High over-cut with rumble already trimmed (3..6) -> low done, active is cut-high
    ({st,r}=check(3,6));
    assert.equal(r.steps[0].done,true);
    assert.equal(r.current.id,'cut-high');
    assert.equal(r.current.query,'Cızırtıyı azalt|Reduce hiss');
    // Both ends cut (5..6 -> lost 4-5 and 8-9) -> fix low first, then high once low returns to 3
    ({st,r}=check(5,6));
    assert.deepEqual(st.lostMelodyBands,[4,5,8,9]);
    assert.equal(st.lostBandsTr,'4–5 ve 8–9. bantlar');
    assert.equal(st.lostBandsEn,'bands 4–5 and 8–9');
    assert.equal(r.current.id,'cut-low');
    assert.equal(r.current.query,'Uğultuyu azalt|Reduce rumble');
    assert.equal(r.steps[1].id,'cut-high');
    // Single-sided noise: hiss clean (0..8) -> active is low right; rumble clean (3..11) -> active is high left
    ({st,r}=check(0,8));
    assert.equal(st.sigPct,100);
    assert.equal(r.current.id,'low');
    assert.equal(r.current.query,'Uğultuyu azalt|Reduce rumble');
    ({st,r}=check(3,11));
    assert.equal(st.sigPct,100);
    assert.equal(r.current.id,'high');
    assert.equal(r.current.query,'Cızırtıyı azalt|Reduce hiss');
    // Exact band 4–9 (3..8) -> 100% melody & 100% clarity, solved
    ({st,r}=check(3,8));
    assert.equal(st.sigPct,100);
    assert.equal(st.cleanPct,100);
    assert.equal(st.clarity,100);
    assert.equal(st.solved,true);
    assert.equal(r.current.id,'solved');
    // Other engine-valid >=90% settings must stay solved with no extra lock or adjustment prompt
    for(const [lo,hi] of [[2,8],[3,9],[4,8],[3,7]]){
      const alt=check(lo,hi);
      assert.equal(alt.st.solved,true,'valid >=90% setting '+lo+'..'+hi);
      assert.equal(alt.r.current.id,'solved','no new adjustment requested at '+lo+'..'+hi);
    }
    // Completed mission has no active step
    assert.equal(check(7,11,true).r.current,null);
  }

  // 7g. Diff M4 (Kendi görselimi oluşturuyorum): real default cfg=8, shape/palette gate, low-score guidance & summary parity
  {
    const DF=window.__KODERA_DIFF__;
    const ds=vu('7A').labs[8];
    const ev8=DF.evaluateCfgQuality(8), ev3=DF.evaluateCfgQuality(3), ev7=DF.evaluateCfgQuality(7), ev16=DF.evaluateCfgQuality(16);
    assert.equal(ev8.score,94);
    // 1) Initial (no shape) -> pick shape, upcoming gen step reflects cfg=8
    let r=k9ResolveGuide('diff',4,ds,false,{shape:null,palette:null,cfg:8,animating:false,score:ev8.score,cfgSolved:ev8.solved,solved:false,lastScore:null});
    assert.equal(r.current.id,'shape');
    assert.equal(r.current.query,'@[data-diff="shape"]');
    assert.equal(G(r.steps[2].text,0),'Bağlılık 8. İstersen değiştir veya Görselimi üret’e bas.');
    // 2) Only shape chosen -> palette missing
    r=k9ResolveGuide('diff',4,ds,false,{shape:'rocket',palette:null,cfg:8,animating:false,score:ev8.score,cfgSolved:ev8.solved,solved:false,lastScore:null});
    assert.equal(r.steps[0].done,true);
    assert.equal(r.current.id,'palette');
    assert.equal(r.current.query,'@[data-diff="palette"]');
    // 3) Shape + palette ready with default cfg=8 -> exact copy & Show me targets generate button
    r=k9ResolveGuide('diff',4,ds,false,{shape:'rocket',palette:'neon',cfg:8,animating:false,score:ev8.score,cfgSolved:ev8.solved,solved:true,lastScore:null});
    assert.equal(r.steps[0].done,true);
    assert.equal(r.steps[1].done,true);
    assert.equal(r.current.id,'gen');
    assert.equal(r.current.query,'@[data-diff="generate"]');
    assert.equal(G(r.current.text,0),'Bağlılık 8. İstersen değiştir veya Görselimi üret’e bas.');
    assert.equal(G(r.current.text,1),'Guidance is 8. Change it if you like, or press Generate my image.');
    // Preview alone never counts as passing k9LivePasses
    assert.equal(k9LivePasses('diff',4,{shape:'rocket',palette:'neon',cfg:8,animating:false,score:ev8.score,cfgSolved:true,solved:true,lastScore:null}),false);
    assert.equal(k9LivePasses('diff',4,{shape:'rocket',palette:'neon',cfg:8,animating:false,score:ev8.score,cfgSolved:true,solved:true,lastScore:ev8.score}),true);
    // 4) Intermediate balanced value (7) kept without forcing back to 8
    r=k9ResolveGuide('diff',4,ds,false,{shape:'rocket',palette:'neon',cfg:7,animating:false,score:ev7.score,cfgSolved:ev7.solved,solved:true,lastScore:null});
    assert.equal(G(r.current.text,0),'Bağlılık 7. İstersen değiştir veya Görselimi üret’e bas.');
    assert.equal(r.current.query,'@[data-diff="generate"]');
    // 5) Low-scoring value before generate (3) -> correction guidance pointing to slider
    r=k9ResolveGuide('diff',4,ds,false,{shape:'rocket',palette:'neon',cfg:3,animating:false,score:ev3.score,cfgSolved:false,solved:false,lastScore:null});
    assert.equal(r.current.id,'cfg-low');
    assert.equal(r.current.query,'@input[type=range]');
    assert.ok(G(r.current.text,0).includes('6–10')&&G(r.current.text,0).includes('%'+ev3.score));
    // 6) Low-scoring value after generate (16) -> correction prompt targeting slider
    r=k9ResolveGuide('diff',4,ds,false,{shape:'rocket',palette:'neon',cfg:16,animating:false,score:ev16.score,cfgSolved:false,solved:false,lastScore:ev16.score,lastCfg:16});
    assert.equal(r.current.id,'cfg-fix');
    assert.equal(r.current.query,'@input[type=range]');
    assert.ok(G(r.current.text,0).includes('6–10')&&G(r.current.text,0).includes('%'+ev16.score));
    // 7) Animating -> running state with empty query
    r=k9ResolveGuide('diff',4,ds,false,{shape:'rocket',palette:'neon',cfg:8,animating:true,score:ev8.score,cfgSolved:true,solved:true,lastScore:null});
    assert.equal(r.current.running,true);
    assert.equal(r.current.query,'');
    // 8) Snapshot & debrief reflect actual cfg and score (8 / 94%)
    const snap=k9ExtractSnapshot('diff',4,ds,{lastScore:ev8.score,lastCfg:8,cfg:8,score:ev8.score});
    assert.deepEqual(snap,{score:94,cfg:8});
    const sum=k9RenderSummary('diff',4,snap,k9Cards.diff[4]);
    assert.ok(sum.did.includes('bağlılık 8')&&sum.changed.includes('%94'));
  }

  // Explicit missing target returns null instead of falling back to an unrelated control
  const fakeStage={querySelectorAll:()=>[],contains:()=>false};
  assert.equal(k9Target(fakeStage,{query:'Dengeli|Balanced'},{control:'@nonexistent',misses:1},null),null);
  U.settings.reduce6=true;
  assert.equal(k9Reduced(),true);
  U.settings.reduce6=false;
}
console.log('OK · Phase 9 idle time, 72 bilingual guides, checked answers, three hint levels, manual help, live debrief, step tracking and isolation');
