// Parallel classroom probes. These are practice instruments, not a validated scale.
const k6Forms=['Ön test|Pretest','Son test|Posttest','Kalıcılık|Retention'];
const k6Feel=[
 'Ne yapacağımı anladım.|I knew what to do.',
 'Kontrolleri kullanabildim.|I could use the controls.',
 'Değişikliğin sonucunu takip edebildim.|I could follow the result of my change.',
 'Farklı bir çözüm denemek istedim.|I wanted to try another solution.',
 'Bu konuyu merak ettim.|I was curious about the topic.',
 'Zorlandığımda devam etmek istedim.|I wanted to keep going when it was hard.',
 'Bu deneyi tekrar yapmak isterim.|I would like to repeat this experiment.',
 'Öğrendiğimi günlük hayatta kullanabilirim.|I can apply this in everyday life.',
 'Aynı anda çok fazla şeyi aklımda tutmam gerekti.|I had to remember too many things at once.'
];
const k6Comments=['Ne keşfettin?|What did you discover?','En zor kısım neydi?|What was hardest?','Neyi değiştirirdin?|What would you change?'];
const k6Observe=['Yönergede zorlanma|Instruction difficulty','Kontrollerde zorlanma|Control difficulty','Tekrar gereksinimi|Need for repetition','Kavram karışıklığı|Concept confusion','Bilişsel yük belirtisi|Signs of cognitive load','Dikkat kaybı|Loss of attention','Öğretmen yardımı|Teacher help','Bağımsız çalışma|Independent work','Teknik sorun|Technical issue','Aktif katılım|Active engagement'];
const k6Ratings=['Gözlenmedi|Never observed','Nadiren|Rarely','Bazen|Sometimes','Sıklıkla|Often','Gözlem yapılamadı|Unable to observe'];
const k6Rubric=['0 · Yok veya ilgisiz|0 · Missing or irrelevant','1 · Belirgin yanılgı|1 · Clear misconception','2 · Kısmen doğru|2 · Partly correct','3 · Doğru|3 · Correct','4 · Doğru ve kanıtlı|4 · Correct with evidence'];
const k6Goals=['Değişken|Variable','Sonuç|Outcome','Fark|Difference','Gerekçe|Reasoning','Sınama|Testing'];
function k6Questions(lab,stage,lang=0){
 const [contexts,change,metric,why,mis]=k6Cases[lab],t=v=>v.split('|')[lang];
 const a=4+(lab+stage)%3,b=a+2+(lab+stage*2)%3;
 const intro=t(contexts[stage])+' · '+t('Tek değişiklik|One change')+' — '+t(change)+'. '+t(metric)+t(' (10 deneme) · A (önce) | (10 trials) · A (before) ')+a+t(' · B (sonra) | · B (after) ')+b;
 const form=[
 [t('Bu denemede hangisi değiştirildi?|What was changed in this trial?'),t(change),t('Deneme sayısı|Trial count'),t('Başarı ölçütü|Success criterion')],
 [t(['B’de kaç deneme ölçütü karşıladı?|How many B trials met the criterion?','B’de kaç deneme ölçütü karşılamadı?|How many B trials missed the criterion?','A’da kaç deneme ölçütü karşıladı?|How many A trials met the criterion?'][stage]),...[ [b,a,10-b],[10-b,10-a,b],[a,b,10-b] ][stage].map(String)],
 [t(['Başarı sayısı ne kadar arttı?|How much did the success count rise?','B’deki başarı sayısından A’yı çıkar. Fark kaç?|Subtract A successes from B. What is the gap?','A kaç başarı daha elde etse B’ye yetişir?|How many more successes would A need to match B?'][stage]),String(b-a),String(b-a+1),String(b-a-1)],
 [t('Bu gözleme hangi açıklama uygun olabilir?|Which explanation could fit the observation?'),t(why),t(mis),t('Sonuç başka koşullarda değişemez.|The result cannot change in other settings.')],
 [t(['B yöntemini yeni durumda nasıl sınarsın?|How would you check B in a new setting?','B’nin etkisini ayırmak için neyi korursun?|What would you keep to isolate the effect of B?','Sonucun tekrarlanabilirliğini nasıl sınarsın?|How would you check repeatability?'][stage]),
 t(['A ve B’yi aynı yeni örneklerde karşılaştır.|Compare A and B on identical fresh samples.','A ve B için aynı ölçüt ve koşulları.|The same criterion and conditions for A and B.','İki yöntemi yeni eşlenmiş gruplarda tekrarla.|Repeat both methods in new matched groups.'][stage]),
 t('Yalnız başarılı B örneklerini al.|Select only successful B trials.'),t('A için daha zor örnekleri seç.|Pick harder examples for A.')]];
 return form.map(([prompt,correct,x,y],i)=>{
   const options=[...new Set([x,y,"1","2","3"])].filter(v=>v!==correct).slice(0,2),key=(lab*2+stage+[1,0,2,2,1][i])%3;
   options.splice(key,0,correct);
   return {id:[lab,stage,i].join('-'),intro,prompt,options,key};
 });
}
function k6Score(lab,stage,a){
 const bank=k6Questions(lab,stage);
 if(!Array.isArray(a)||a.length!==5||!bank.every((q,i)=>[0,1,2].includes(a[i])))return null;
 return bank.reduce((s,q,i)=>s+20*(q.key===a[i]),0)
}
function k6Mean(v){
 const n=v.filter(Number.isFinite);return n.length?Math.round(n.reduce((a,b)=>a+b,0)/n.length*10)/10:null;
}
function k6Day(d=new Date()){
 const z=new Date(d);return new Date(z-z.getTimezoneOffset()*60000).toISOString().slice(0,10)
}
function k6Due(post){
 if(!post)return null;
 const d=new Date(post.at);d.setDate(d.getDate()+7);return k6Day(d)
}
function k6Calc(lab,r){
 const scores=[0,1,2].map(i=>k6Score(lab,i,r.tests[i]?.answers));
 const diff=i=>scores[i]!=null&&scores[i-1]!=null?scores[i]-scores[i-1]:null;
 return {scores,gain:diff(1),retention:diff(2),due:k6Due(r.tests[1]),motivation:k6Mean([3,4,5,6].map(i=>r.feel[i])),ease:k6Mean([0,1,2].map(i=>r.feel[i]))}
}
function k6Blank(code){
 return {code,tests:{},draft:{},obs:{},feel:{},comments:{},open:{},ratings:{},note:'',source:'',work:null,stats:{ms:0,attempts:0,hints:0,retries:0,errors:0,started:null,finished:null}}
}
function k6Csv(rows){
 return '\ufeff'+rows.map(r=>r.map(v=>{
   const a=String(v??'');return '"'+(typeof v==='string'&&/^\s*[=+@-]/.test(a)?"'":'')+a.replaceAll('"','""')+'"'
 }).join(',')).join('\r\n')
}
function k6Rows(p){
 const a=[['pilot','lab','grade','code','pre','post','retention','gain_pp','retention_pp','start','finish','active_s','attempts','errors','hints','restarts','stage','due','fps','motivation','ease','load','help','pre_at','post_at','retention_at']],
 q=[['pilot','code','form','item','answer','correct','response','rubric']],
 o=[['pilot','code',...k6Observe.map((_,i)=>'o'+i),'source','note']],
 f=[['pilot','code',...k6Feel.map((_,i)=>'m'+i),'comment1','comment2','comment3']];
 for(const r of p.people){
  const {scores,gain,retention,due,motivation,ease}=k6Calc(p.lab,r),d=r.stats;
  a.push([p.id,p.lab,p.grade,r.code,...scores,gain,retention,d.started,d.finished,d.started?Math.round(d.ms/1000):null,...['attempts','errors','hints','retries'].map(k=>d.started?d[k]:null),r.work?.d.stage,due,d.fps,motivation,ease,r.feel[8],r.obs[6],...[0,1,2].map(i=>r.tests[i]?.at)]);
  for(const [j,v] of Object.entries(r.tests))k6Questions(p.lab,+j).forEach((b,i)=>q.push([p.id,r.code,j,b.id,v.answers[i],+(v.answers[i]===b.key),'','']));
  for(let i=0;i<4;i++)if(r.open[i]!=null||r.ratings[i]!=null)q.push([p.id,r.code,'open',i,'','',r.open[i],r.ratings[i]]);
  o.push([p.id,r.code,...k6Observe.map((_,i)=>r.obs[i]),r.source,r.note]);
  f.push([p.id,r.code,...k6Feel.map((_,i)=>r.feel[i]),...k6Comments.map((_,i)=>r.comments[i])]);
 }
 return [a,q,o,f]
}
function k6PilotImport(raw,demo){
 if(raw.length>8000000)throw Error('size');
 const p=k6ReadPilots({getItem:()=>'['+raw+']'},'')[0];
 if(p.demo!==demo||!/^P-[A-Z0-9]{7}$/.test(p.id)||![5,6,7,8].includes(p.grade)||!/^\d{4}-\d\d-\d\d$/.test(p.date)||!Number.isFinite(Date.parse(p.date)))throw Error('pilot');
 const ids=new Set();
 for(const r of p.people){
  if(!/^K-[A-Z0-9]{7}$/.test(r.code)||ids.has(r.code))throw Error('code');
  ids.add(r.code);
  for(const field of ['stats','tests','draft','obs','open','ratings','feel','comments'])if(!k6Object(r[field]))throw Error('object');
  if(typeof r.note!=='string'||typeof r.source!=='string')throw Error('note');
  for(const field of ['comments','open'])if(Object.values(r[field]).some(a=>typeof a!=='string'))throw Error('text');
  for(const field of ['attempts','errors','ms','hints','retries'])if(!Number.isFinite(r.stats[field])||r.stats[field]<0)throw Error('stats');
  for(const [k,v] of Object.entries(r.tests)){
    if(!['0','1','2'].includes(k)||k6Score(p.lab,+k,v.answers)==null||!Number.isFinite(Date.parse(v.at))||(+k&&!r.tests[k-1]))throw Error('test');
  }
  if(r.tests[2]&&k6Day(r.tests[2].at)<k6Due(r.tests[1]))throw Error('date');
  if(r.work&&(!Array.isArray(r.work.history)||!Number.isInteger(r.work.d?.stage)||r.work.d.stage<0||r.work.d.stage>5||typeof r.work.d.note!=='string'))throw Error('trail');
  for(const [k,values] of [['feel',[1,2,3,4,5]],['obs',[0,1,2,3,4]],['ratings',[0,1,2,3,4]]]){
   if(!Object.values(r[k]).every(v=>values.includes(v)))throw Error('scale');
  }
 }
 return p
}
