function K6Report({p}){
 const h=x.createElement,t=G;
 const all=p.people,stats=all.map(r=>k6Calc(p.lab,r)),begun=all.filter(r=>r.stats.started);
 function stat(label,values,suffix=''){
   const a=values.filter(Number.isFinite);
   return h('div',null,h('small',null,t(label)),h('strong',null,a.length?k6Mean(a)+suffix:'—'),h('small',null,'n = '+a.length))
 }
 function exportFile(label,i){
   return h('button',{onClick:()=>sd(k6Csv(k6Rows(p)[i]),'text/csv;charset=utf-8',p.id+'-'+['performance','answers','observation','feedback'][i]+'.csv')},t(label)+' CSV')
 }
 function item(i,j,r){
   const a=r.tests[j]?.answers;
   return a?+(a[i]===k6Questions(p.lab,j)[i].key)*100:null
 }
 const fmt=s=>s??'—',closed=begun.filter(r=>r.stats.finished);
 return h('div',{className:'k6report'},
   h('h3',{tabIndex:-1},t(p.demo?'Deneme raporu · Gerçek veri içermez|Practice report · No live data':'Pilot raporu|Pilot report')),
   h('p',null,p.id+' · '+t(pf[p.lab][0])+' · '+t('Sınıf |Grade ')+p.grade+' · '+p.date+' · n = '+all.length),
   !all.length?h('p',null,t('Henüz katılımcı yok. Sonuçlar için gerçek kayıt gerekir.|No participants yet. Results require records.')):
   h(x.Fragment,null,h('p',null,t('Eksik değerler ortalamaya katılmaz. Farklar yalnız eşleşen öğrenciler içindir. Bu sonuçlar etkililiği kanıtlamaz.|Missing values are excluded. Changes use matched learners only. These results do not establish effectiveness.')),
    h('div',{className:'k6cards'},...k6Forms.map((s,i)=>stat(s,stats.map(a=>a.scores[i]),'%')),
     stat('Son − ön|Post − pre',stats.map(a=>a.gain),t(' puan| pp')),stat('Kalıcılık − son|Retention − post',stats.map(a=>a.retention),t(' puan| pp')),
     stat('Aktif süre (sn)|Active time (s)',begun.map(r=>r.stats.ms/1000)),
     ...[['attempts','Deneme|Attempts'],['hints','İpucu|Hints'],['retries','Yeniden başlatma|Restarts'],['errors','Hatalı deneme|Failed attempts'],['fps','Ekran FPS|Page FPS']].map(([k,s])=>stat(s,begun.map(r=>r.stats[k]))),
     stat('Öğretmen yardımı (0–3)|Teacher help (0–3)',all.map(r=>r.obs[6]<4?r.obs[6]:null)),
     stat('Motivasyon /5|Motivation /5',stats.map(a=>a.motivation)),stat('Kullanım kolaylığı /5|Ease of use /5',stats.map(a=>a.ease)),
     stat('Zihinsel yük /5|Mental effort /5',all.map(r=>r.feel[8])),
     stat('Teknik sorun (0–3)|Technical issue (0–3)',all.map(r=>r.obs[7]<4?r.obs[7]:null))),
    h('p',null,t('Deney tamamlandı / başladı |Completed / started ')+closed.length+' / '+begun.length+' · '+t('Yarım |Unfinished ')+(begun.length-closed.length)+' · '+t('Başlamadı |Not started ')+(all.length-begun.length)),
    h('h4',null,t('Kazanım başına doğru yüzdesi|Correct by objective (%)')),
    h('div',{className:'k6scroll',tabIndex:0},h('table',null,h('thead',null,h('tr',null,...['Kazanım|Objective',...k6Forms,'Son − ön|Post − pre'].map(s=>h('th',{scope:'col'},t(s))))),
     h('tbody',null,...k6Goals.map((s,i)=>h('tr',null,h('th',{scope:'row'},t(s)),...[0,1,2].map(j=>h('td',null,fmt(k6Mean(all.map(r=>item(i,j,r)))))),
        h('td',null,fmt(k6Mean(all.filter(r=>r.tests[0]&&r.tests[1]).map(r=>item(i,1,r)-item(i,0,r)))))))))),
    h('h4',null,t('Katılımcı · Ön / Son / Kalıcılık · Farklar|Code · Pre / Post / Retention · Changes')),
    ...all.map((r,i)=>h('p',{key:r.code},r.code+' · '+stats[i].scores.map(fmt).join(' / ')+' · '+fmt(stats[i].gain)+' / '+fmt(stats[i].retention)+' · '+(stats[i].due||'—')))),
   h('div',{className:'k6row'},exportFile('Performans|Performance',0),exportFile('Yanıtlar|Answers',1),exportFile('Gözlem|Observation',2),exportFile('Görüş|Feedback',3),
     h('button',{onClick:()=>sd(JSON.stringify(p),'application/json',p.id+'.json')},t('JSON yedeği|JSON backup')),
     h('button',{onClick:()=>window.print()},t('Yazdır / PDF|Print / PDF'))))
}
