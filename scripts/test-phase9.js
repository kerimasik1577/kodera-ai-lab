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
        assert.ok(plain(draw()).includes(G(args.steps[0])));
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
console.log('OK · Phase 9 idle time, 72 bilingual guides, checked answers, three hint levels, manual help, summaries and isolation');
