// Reports, portfolio attachments and the class presentation share one snapshot.
// Keep student prose as plain text, including apostrophes, markup and vertical bars.
function k13Sections(t,d){
  const a=k13Trial(t,d.first),b=k13Trial(t,d.second);
  const delta=b.right-a.right;
  return [
    ['Problem ve hedef|Problem and goal',d.problem,G(t.action)],
    ['İki model, aynı sekiz örnek|Two models, the same eight examples',
      'A · '+k13Rule(t,d.first),k13Score(t,d.first),
      'B · '+k13Rule(t,d.second),k13Score(t,d.second)],
    ['Kararım|My decision',G('B ile doğru sayısındaki değişim|Change in correct decisions with B')+' '+(delta>0?'+':'')+delta+
      ' · '+G('Seçtiğim model|My model')+' '+('AB'[d.choice]),d.reason],
    ['Risk ve önlem|Risk and safeguard',G(t.risk),G(t.choices[d.guard]),d.ethics],
    ['Sonraki denemem|My next test',d.pitch]
  ];
}
function K13Summary({t,d}){
  const h=x.createElement,items=k13Sections(t,d);
  const shown=d.pitch&&d.pitch.trim()?items:items.slice(0,4);
  return h('div',{className:'k13summary'},...shown.map(([title,...lines],i)=>
    h('section',{key:i},h('h3',null,G(title)),lines.map((line,k)=>h('p',{key:k},line)))));
}
function k13Page(t,d,num=1,total=1){
  const h=x.createElement;
  return h(P5PaperSheet,{key:'report-'+t.id,title:t.title,labIdx:11,pageNum:num,totalPages:total,
    sub:G('Final projesi · Sekiz kurgu örnek|Final project · Eight simulated examples')+' · '+
      new Date(d.updated).toLocaleDateString(U.settings.lang?'en-GB':'tr-TR')},
    h('div',{className:'k13paper'},...k13Sections(t,d).map(([title,...lines],i)=>
      h('section',{key:i},h('h2',null,(i+1)+'. ',G(title)),...lines.map((v,j)=>h('p',{key:j},v)))),
      h('p',null,G('Sınıf deneyi. Bu sonuçlar gerçek kullanım için yeterlilik göstermez.|Classroom experiment. These results do not establish readiness for real use.'))));
}
function k13Paper(t,d){
  return {title:'Final proje raporu|Final project report',docName:'Kodera-'+t.id,pages:[k13Page(t,d)]};
}
function k13Append(user,pages){
  const reports=k13Reports(user.labs[11]),total=pages.length+reports.length;
  if(!reports.length)return pages;
  return [...pages.map(page=>x.cloneElement(page,{totalPages:total})),
    ...reports.map(([t,d],i)=>k13Page(t,d,pages.length+i+1,total))];
}
function K13Slides({t,d,close}){
  const h=x.createElement,slides=k13Sections(t,d),[index,set]=x.useState(0);
  const [title,...lines]=slides[index];
  const nav=delta=>set(j=>Math.max(0,Math.min(slides.length-1,j+delta)));
  return h(Sd,{title:t.title,close,size:'k13slide'},
    h('div',{className:'k13deck',onKeyDown:e=>{
      if(['ArrowRight','ArrowLeft'].includes(e.key)){e.preventDefault();nav(e.key==='ArrowLeft'?-1:1)}
    }},
      h('section',{'aria-live':'polite'},h('small',null,(index+1)+' / '+slides.length),
        h('h2',null,h(K13Icon,{t}),G(title)),...lines.map((line,k)=>h('p',{key:k},line))),
      h('div',{className:'k13foot'},
        h('button',{type:'button',disabled:!index,onClick:()=>nav(-1)},G('← Geri|← Back')),
        h('button',{type:'button',className:'accent',onClick:()=>index===4?close():nav(1)},
          G(index===4?'Sunumu bitir|End presentation':'İleri →|Next →')))));
}
function K13Shelf({user,openP5Print}){
  const h=x.createElement,reports=k13Reports(user.labs[11]);
  return h('section',{className:'p5Card k13shelf'},
    h('h3',null,G('Final projelerim · Portfolyo özeti|My final projects · Portfolio summary')),
    reports.length?reports.map(([t,d])=>{
      const chosen=d.choice===1?d.second:d.first;
      const a=k13Trial(t,d.first),b=k13Trial(t,d.second);
      return h('div',{key:t.id,className:'k13shelfCard'},
        h('div',{className:'k13intro'},
          h('b',null,G(t.title)),
          h('button',{type:'button',onClick:()=>openP5Print(k13Paper(t,d))},G('Raporu aç|Open report'))),
        h('p',null,h('b',null,G('Problem|Problem'),': '),d.problem),
        h('p',null,h('b',null,G('Seçilen model|Chosen model'),': '),
          ('AB'[d.choice]),' · ',k13Rule(t,chosen),' (',k13Score(t,chosen),') · ',
          'A: ',a.right,'/8 · B: ',b.right,'/8'),
        h('p',null,h('b',null,G('İnsan kontrolü|Human oversight'),': '),G(t.choices[d.guard]),' — ',d.ethics),
        h('p',null,h('b',null,G('Sonraki deneme|Next test'),': '),d.pitch));
    }):h('p',{className:'smallTxt'},G('Henüz tamamlanmış final projesi yok. 12. haftadan projeni oluşturduğunda gerçek seçimlerin burada görünür.|No completed final project yet. Once you create your Week 12 report, your real choices appear here.')),
    h('a',{href:'#swarm/architect'},G('Final projesine git →|Go to final project →')));
}
