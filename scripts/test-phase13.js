// Reuse the fully assembled app and component helpers in test-phase7.mjs.
{
  const prior=context;
  const example='Öğrenci için inceleme gerekli | <b>deney</b>';
  const first={mask:7,limit:1},second={mask:7,limit:2};
  const asText=(t,d)=>plain(k13Page(t,d));
  const allReports={};
  assert.equal(k13Topics.length,5);
  assert.equal(new Set(k13Topics.map(t=>t.id)).size,5);
  assert.ok(!k13Sentence('... 13 34 test test test'));
  assert.ok(!k13Sentence('iki sözcük'));
  for(const lang of [0,1]){
    U.settings.lang=lang;
    const person=vu('7A'),s=person.labs[11];
    let earned=0;
    const u=(patch,event,mark)=>{
      Object.assign(s,JSON.parse(JSON.stringify(patch)));
      if(mark!=null){
        assert.equal(mark,3);assert.equal(event,'project13');
        if(!gf(s,mark)){s.marks[mark]=Date.now();earned++}
      }
    };
    const draw=()=>K13Final({s,u,go:noop});
    const group=cls=>parts(draw(),byClass(cls))[0];
    const nodes=(node,type)=>parts(node,v=>v.type===type);
    const click=el=>{assert.ok(el);assert.ok(!el.props.disabled,plain(el));el.props.onClick()};
    const inside=(cls,i)=>click(nodes(group(cls),'button')[i]);
    const field=txt=>nodes(draw(),'textarea')[0].props.onChange({target:{value:txt}});
    const next=()=>click(group('k13next'));
    const display=()=>{const value=plain(draw());assert.ok(!/undefined|NaN|\|[A-Z]/.test(value));return value};
    assert.ok(group('k13next').props.disabled);
    for(const [index,t] of k13Topics.entries()){
      assert.equal(t.truth.length,8);
      assert.equal(t.signals.length,3);
      for(const v of [t.title,t.brief,t.risk,t.action,t.impact,t.cue,...t.signals,...t.choices]){
        assert.equal(v.split('|').length,2);assert.ok(G(v));
      }
      // Independently recount all 9 possible thresholds and signal sets.
      for(const mask of [3,5,6,7])for(const limit of [1,2,3]){
        const trial=k13Trial(t,{mask,limit});
        if(mask!==7&&limit===3){assert.equal(trial,null);continue}
        assert.equal(trial.extra+trial.miss+trial.right,8);
        for(const row of trial.rows){
          const count=[1,2,4].filter(bit=>(mask&bit)&&(row.id&bit)).length;
          assert.equal(row.yes,count>=limit);
          assert.equal(row.ok,row.yes===(t.truth[row.id]==='1'));
        }
      }
      inside('k13topics',index);
      assert.ok(display().includes(G(t.brief)));
      field('tek');assert.ok(group('k13next').props.disabled);
      field(example);next();
      for(const i of [0,1,2]){
        nodes(draw(),'input')[i].props.onChange();
        assert.equal(!!group('k13next').props.disabled,i===0);
      }
      next();assert.ok(group('k13next').props.disabled);
      inside('k13options',0);next();
      assert.ok(group('k13next').props.disabled);
      click(group('k13test'));assert.ok(display().includes(k13Score(t,first)));next();
      assert.ok(group('k13test').props.disabled);
      const limitBtn=i=>click(nodes(parts(draw(),byClass('k13options'))[1],'button')[i]);
      limitBtn(1);click(group('k13test'));assert.ok(display().includes(k13Score(t,second)));
      // Changing the proposed correction invalidates the previous result.
      limitBtn(2);assert.ok(group('k13next').props.disabled);
      limitBtn(1);click(group('k13test'));
      const decision=parts(draw(),byClass('k13options'))[2];
      click(nodes(decision,'button')[1]);
      field('I reduced unnecessary alerts.');next();
      inside('k13guards',(t.safe+1)%3);field('The teacher checks ambiguous examples.');
      assert.ok(group('k13next').props.disabled);assert.ok(display().includes(G(t.cue)));
      inside('k13guards',t.safe);next();assert.ok(group('k13create').props.disabled);
      field('I will test new examples.');click(group('k13create'));
      assert.ok(group('k13present'));assert.equal(earned,1);assert.equal(vf(s),50);
      const report=k13Report(t,s.final13.reports[t.id]);
      assert.ok(report);allReports[t.id]=report;
      assert.equal(report.choice,1);assert.ok(k13Same(report.first,first));assert.ok(k13Same(report.second,second));
      assert.ok(asText(t,report).includes(example));
      assert.ok(asText(t,report).includes(k13Score(t,second)));
      assert.equal(k13Sections(t,report).length,5);
      assert.ok(!k13Report(t,{...report,second:first}));
      assert.ok(!k13Report(t,{...report,guard:-1}));
      assert.ok(!k13Report(t,{...report,reason:'aa'}));
      assert.ok(!k13Report(t,{...report,choice:4}));
      assert.ok(!k13Report(t,{...report,first:null}));
      assert.ok(!k13Report(t,{...report,second:{mask:7,limit:3}}));
      const old=JSON.stringify(report);
      field('Revised presentation after review');
      assert.equal(JSON.stringify(s.final13.reports[t.id]),old);
      click(group('k13create'));
      for(let j=0;j<6;j++)click(group('k13prev'));
    }
    assert.equal(k13Reports(s).length,5);assert.equal(earned,1);assert.equal(vf(s),50);
    assert.equal(k13Reports(vu('7A').labs[11]).length,0);
    const teacher=p5BuildStudentReportPrintPages('Student',person,'7A','device');
    const portfolio=p5BuildPortfolioPrintPages(person,'Student','device',p5ReadStudentStore('Student','device'),
      p5ComputeStudentAnalytics(person,'Student','device'),[]);
    for(const [pages,n] of [[teacher,6],[portfolio,7]]){
      assert.equal(pages.length,n);assert.ok(pages.every((page,i)=>page.props.totalPages===n&&page.props.pageNum===i+1));
      assert.ok(plain(pages.at(-1)).includes(example));
    }
    const packet=p5ExportStudentPacket('Workshop',person),target={users:{},groups:{}};
    assert.equal(p5MergeStudentPacket(target,JSON.parse(JSON.stringify(packet))).status,'imported');
    assert.equal(k13Reports(target.users.Workshop.labs[11]).length,5);
    assert.equal(k13Reports({final13:k13Merge({reports:{news:allReports.news}},{reports:{bus:allReports.bus}})}).length,2);
    assert.equal(k13Reports({final13:{reports:{bus:[],news:{mask:999},rescue:false}}}).length,0);
  }
  U.settings.lang=0;context=prior;
  console.log('OK · Phase 13 · 5 projects × TR/EN, 45 decision rules, revisions, safeguards, XP, printable pages, portfolio and import');
}
