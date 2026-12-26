// Phase 3. Small controlled experiments inside each lab. All data are classroom examples.
// Each row defines a problem, one control, fixed observations, metric, model,
// interpretation, misconception, transfer problem and two possible actions.
function koderaInvestigations(){
  const count=(xs,f)=>xs.filter(f).length;
  return {
    training:[
      "Geri dönüşüm robotu her kutuya plastik diyor. Metal oranı değişirse kaç doğru alır?|The recycling robot always predicts plastic. What if the metal count changes?",
      "Metal kutu|Metal cans",[1,4,8],"10 kutu · Kalanlar plastik · Aynı robot|10 cans · Others plastic · Same robot",
      "Doğru tahmin|Correct predictions",10,n=>10-n,
      "Robot yalnız plastikleri doğru bildi.|Only plastic cans were classified correctly.",
      "Robot metal tanımayı öğrendi.|The robot learned to detect metal.",
      "Hep güneş diyen bir uygulama 9 güneşli günde başarılı. Yağmur performansı nasıl sınanır?|An app always predicts sun. How can you test its rain forecasts?",
      "Yağmurlu günleri ayrı test et.|Test rainy days separately.","Daha çok güneşli gün ekle.|Add more sunny days."],
    galaxy:[
      "Kitapları uzunluklarına göre iki rafa ayır. İkinci rafın merkezi kayarsa kaç kitap ilk rafa gider?|Sort books by length. How many go to shelf one as the second centre moves?",
      "İkinci merkez (sayfa)|Second centre (pages)",[40,80,120],"İlk merkez 20 · Kitaplar 15, 25, 35, 45, 55, 65, 75 sayfa · En yakın merkezi seç|First centre 20 · Books of 15, 25, 35, 45, 55, 65, 75 pages · Use nearest centre",
      "İlk raftaki kitap|Books on shelf one",7,n=>count([15,25,35,45,55,65,75],v=>Math.abs(v-20)<Math.abs(v-n)),
      "Merkezler arasındaki orta nokta değişti.|The midpoint between centres moved.",
      "Kitapların sayfa sayıları değişti.|The book lengths changed.",
      "Bir yıldız 3 ve 12 birim uzaktaki iki merkezden hangisine atanır?|A star is 3 and 12 units from two centres. Which wins?",
      "3 birim uzaktaki|The one 3 units away","12 birim uzaktaki|The one 12 units away"],
    rl:[
      "Robot aynı yıldızı 4 kez toplamakla 10 puanlık bayrağa gitmek arasında seçim yapıyor.|A robot can collect a star four times or take a 10-point flag.",
      "Yıldız başına puan|Points per star",[1,3,5],"4 toplama · Bayrak 10 puan|4 pickups · Flag worth 10",
      "Yıldız rotası puanı|Star route score",20,n=>4*n,
      "Tekrarlanan ödül bayraktan daha cazip olabilir.|Repeated rewards can beat the flag.",
      "Bayrağın puanı her turda değişti.|The flag reward changed every round.",
      "Bir temizlik robotu aynı kareyi sürekli temizliyor. Hangi ödül yeni alanları teşvik eder?|A cleaner repeats one tile. Which reward encourages coverage?",
      "Her yeni kare için puan|Reward each new tile","Her dönüş için puan|Reward each turn"],
    city:[
      "Servis aracı, puan eşiğe ulaşınca fren yapar. Kaç dur levhasında duracak?|A bus brakes at or above a threshold. How many stop signs trigger braking?",
      "Fren eşiği|Brake threshold",[40,65,85],"5 dur levhası · Puanlar 42, 58, 70, 81, 92|5 stop signs · Scores 42, 58, 70, 81, 92",
      "Fren sayısı|Stops",5,n=>count([42,58,70,81,92],v=>v>=n),
      "Aynı puanlara farklı karar kuralları uygulandı.|The same scores faced different decision rules.",
      "Kamera yeniden eğitildi.|The camera was retrained.",
      "Duman algılama puanı 72. Alarmın çalması için hangi eşik uygun?|Smoke score is 72. Which threshold triggers an alarm?",
      "70 puan|70 points","80 puan|80 points"],
    sound:[
      "Anons sisteminde gürültü artarsa kaç komut ayırt edilebilir?|How many commands can be heard as background noise changes?",
      "Gürültü düzeyi|Noise level",[2,5,8],"Sinyaller 3, 4, 6, 7, 9 · Sinyal gürültüden büyükse duyulur|Signals 3, 4, 6, 7, 9 · Audible above noise",
      "Duyulan komut|Audible commands",5,n=>count([3,4,6,7,9],v=>v>n),
      "Daha zayıf sesler gürültünün altında kalabilir.|Noise can mask weaker sounds.",
      "Kayıt sayısı değişti.|The number of recordings changed.",
      "Bir ses tanıyıcının kalabalıkta başarısını nasıl ölçersin?|How would you test a recogniser in a crowd?",
      "Yeni, gürültülü kayıtlarla|Use new noisy recordings","Aynı temiz kayıtla|Repeat one clean recording"],
    brain:[
      "Bahçe sensöründeki nöron kaç bitkiye sulama sinyali verecek?|How many plants get a watering signal from a neuron?",
      "Bağlantı ağırlığı|Connection weight",[1,2,3],"Kuruluk 1, 2, 3, 4, 5, 6 · Kuruluk × ağırlık ≥ 6 ise sula|Dryness 1, 2, 3, 4, 5, 6 · Water if dryness × weight ≥ 6",
      "Sulanan bitki|Plants watered",6,n=>count([1,2,3,4,5,6],v=>v*n>=6),
      "Ağırlık girdinin etkisini değiştirdi.|The weight changed the input’s influence.",
      "Bitkilerin kuruluk değerleri değişti.|The dryness readings changed.",
      "Girdi 2, eşik 8. Hangi ağırlık çıkışı etkinleştirir?|Input 2, threshold 8. Which weight activates the output?",
      "4","3"],
    llm:[
      "Şenlik duyurusu için örneklerden sonraki sözcüğü sayarak tahmin et.|Predict the next word in a fair announcement by counting examples.",
      "Cuma örnekleri|Friday examples",[1,3,9],"3 cumartesi örneği · Sadece iki olası gün|3 Saturday examples · Only two possible days",
      "Cuma olasılığı (%)|Friday probability (%)",100,n=>100*n/(n+3),
      "Örneklerdeki oran değişti.|The fraction of examples changed.",
      "Şenliğin gerçek tarihi değişti.|The actual fair date changed.",
      "Model pazartesi diyor. Gezi tarihini nasıl doğrularsın?|The model predicts Monday. How do you verify the trip date?",
      "Okul duyurusunu oku.|Read the school notice.","En sık tahmini seç.|Pick the most frequent prediction."],
    diff:[
      "Afişteki noktalar her adımda hedeflerine kalan mesafenin yarısını gidiyor.|Poster dots move halfway to their targets each step.",
      "Adım sayısı|Steps",[1,2,4],"Başlangıç sapması 64 piksel · Yarıya indirme benzetimi|Initial offset 64 pixels · Halving analogy",
      "Kalan sapma (px)|Remaining offset (px)",64,n=>64/2**n,
      "Her adım kalan sapmayı yarıya indirdi.|Each step halved the remaining offset.",
      "Hedef şekil değişti.|The target shape changed.",
      "Gerçek bir üreticide sadece adım sayısını sınamak için ne yaparsın?|How do you isolate step count in a generator?",
      "İstemi ve başlangıç sayısını koru.|Keep prompt and seed fixed.","İstemi ve başlangıç sayısını değiştir.|Change prompt and seed."],
    social:[
      "Şenlik videosu öneri listesinde kaç klibi geçer?|How many clips does the fair video outrank?",
      "İzlenen saniye|Seconds watched",[5,15,25],"Puan = saniye + 5 · Rakip puanları 8, 14, 18, 24, 28|Score = seconds + 5 · Other scores 8, 14, 18, 24, 28",
      "Geçilen klip|Clips outranked",5,n=>count([8,14,18,24,28],v=>n+5>v),
      "İzleme süresi bu sıralama kuralını etkiledi.|Watch time affected this ranking rule.",
      "İzleyicinin niyetini kesin öğrendik.|We learned the viewer’s exact intent.",
      "Bir öğrenci videoyu tarihi okumak için tekrar izledi. Bundan ne çıkar?|A learner replayed a clip to read the date. What follows?",
      "Tekrar izleme farklı amaçlar taşıyabilir.|Replays can have different motives.","Tekrar izleyen her öğrenci videoyu sever.|Every returning viewer likes the clip."],
    detective:[
      "Bir haberin gün, yer ve etkinlik iddialarını kontrol et. Kaçı hâlâ açıkta?|Check a report’s date, location and event. How many claims remain open?",
      "Kontrol edilen belge|Documents checked",[1,2,3],"Sırayla takvim günü, harita yeri, program etkinliği destekler.|In order, a calendar supports the date, a map the place and a programme the event.",
      "Desteksiz iddia|Unsupported claims",3,n=>3-n,
      "Her yeni belge başka bir iddiayı destekledi.|Each document supported a different claim.",
      "İlk belge tüm haberi doğruladı.|The first document confirmed every claim.",
      "Geçen yılın fotoğrafı bugünkü yarışmayı kanıtlar mı?|Does last year’s photo prove today’s race?",
      "Bugüne ait kanıt gerekir.|Evidence from today is needed.","Fotoğraf gerçekse yeterli.|An authentic photo is enough."],
    fair:[
      "İki atölyede 20’şer başvuru var. Kabul oranları ne kadar farklı?|Two clubs each have 20 applicants. How far apart are their acceptance rates?",
      "B kabul sayısı|B admissions",[6,12,16],"A grubunda 16 kabul · Grup başına 20 başvuru|16 admitted in A · 20 applicants per group",
      "Fark (yüzde puan)|Gap (percentage points)",100,n=>100*Math.abs(16-n)/20,
      "Kabul oranları arasındaki fark değişti.|The gap between acceptance rates changed.",
      "Başvuru sayıları değişti.|The numbers of applicants changed.",
      "İki okulda kabul oranları eşit. Şimdi neyi incelersin?|Two schools have equal admission rates. What next?",
      "Karar ölçütlerini ve itirazları|Review criteria and appeals","Eşit oranı yeterli sayarım|Treat equal rates as sufficient"],
    swarm:[
      "Yardım araçları aynı anda kalkıyor. En kısa sürede kaç noktaya ulaşabilirler?|Rescue drones launch together. How many sites can they reach in one sortie?",
      "Araç başına pil (dk)|Battery per drone (min)",[4,8,12],"4 ayrı araç · Gidiş dönüş süreleri 3, 6, 8, 11 dk · Dönüş zorunlu|4 separate drones · Round trips 3, 6, 8, 11 min · Return required",
      "Güvenli sefer|Safe trips",4,n=>count([3,6,8,11],v=>v<=n),
      "Pil süresi hangi rotaların tamamlanabildiğini belirledi.|Battery life limited feasible routes.",
      "Yardım noktaları yer değiştirdi.|The sites moved.",
      "Bir rota 9 dakika, pil 10 dakika. 2 dakika yedek zorunlu. Ne yaparsın?|A route takes 9 minutes on a 10-minute battery. You need a 2-minute reserve. What now?",
      "Daha kısa bir rota seç.|Choose a shorter route.","Kalan 1 dakika yeterli.|The last minute is enough."]
  };
}

function KoderaJourney({lab,pilot,onClose}){
  const h=x.createElement, tr=G;
  const [problem,variable,levels,fixed,metric,max,run,why,mis,challenge,yes,no]=koderaInvestigations()[lab];
  const key='kodera.inquiry.v1:'+JSON.stringify([xu?'school':'device',U.who,lab]);
  const fresh=()=>({a:levels[0],b:levels[1],stage:0,hints:0,flip:Math.random()<.5,note:''});
  const trailEntry=k7UseActivity('trail'); const [open,show]=x.useState(!!pilot||!!onClose||trailEntry),[warn,setWarn]=x.useState(false);
  const [data,set]=x.useState(()=>{
    try{
      const obj=pilot?pilot.data:JSON.parse(localStorage.getItem(key));
      if(obj && Array.isArray(obj.history)&&levels.includes(obj.d?.a)&&levels.includes(obj.d.b)&&obj.d.a!==obj.d.b&&Number.isInteger(obj.d.stage)&&obj.d.stage>=0&&obj.d.stage<=5)return obj;
    }catch{}
    return {d:fresh(),history:[]};
  });
  const {d,history}=data, {a,b,stage:s}=d;
  function save(next,log=history,action){
    const v={d:next,history:log.slice(0,20),_savedAt:Date.now()};
    set(v);
    if(pilot){pilot.save(v,d,action);return}
    try{localStorage.setItem(key,JSON.stringify(v));setWarn(false)}catch{setWarn(true)}
  }
  function edit(p){save({...d,...p},history,p.error?'error':p.hints>d.hints?'hint':'edit')}
  function next(p){edit({...p,stage:s+1,hints:0,error:false})}
  const button=(label,fn,primary=false,props={})=>h('button',{type:'button',className:primary?'primary':'',onClick:fn,...props},tr(label));
  const row=(...args)=>h('div',{className:'kj-row'},...args);
  const msg=t=>h('p',null,tr(t));
  const delta=(d.rb??0)-(d.ra??0);
  const directions=['Azalır|Decreases','Aynı kalır|Stays the same','Artar|Increases'];
  const dir=Math.sign(delta)+1;
  const step=['Tahmin et|Predict','A deneyini yap|Run A','B deneyini yap|Run B','Kanıtla açıkla|Explain with evidence','Yeni duruma uygula|Apply','Tamamlandı|Complete'];
  const bars=(letter,n,v)=>h('div',{className:'kj-bar'},h('strong',null,letter+' · '+n),h('div',null,h('div',{style:{width:(100*v/max)+'%',background:letter==='A'?'#2765c1':'#087d77'}})),h('strong',null,v));
  const menu=(letter,k,other)=>h('label',null,letter+'  ',h('select',{value:d[k],onChange:e=>edit({[k]:Number(e.target.value),pred:undefined})},levels.map(v=>h('option',{key:v,value:v,disabled:v===d[other]},v))));
  const compare=()=>h('div',{className:'kj-plot'},h('strong',null,tr(metric)),s>=2&&bars('A',a,d.ra),s>=3&&bars('B',b,d.rb),s>=3&&h('p',null,tr('Fark|Change')+' '+(delta>0?'+':'')+delta+'  ·  '+tr('Tahminin|Your prediction')+' → '+tr(directions[d.pred])+' · '+tr(dir===d.pred?'Tahmininle uyuştu.|As predicted.':'Farklı çıktı. Neyi gözden kaçırmış olabilirsin?|Unexpected. What might you have missed?')));
  function choose(correct,wrong,flip,pass){
    const options=[correct,wrong];if(flip)options.reverse();
    return row(...options.map(label=>button(label,()=>label===correct?pass():edit({error:true,hints:Math.min(3,d.hints+1)}))));
  }
  const hints=[
    'A ve B’de değişen tek ayarı bul.|Find the single control that changes.',
    'Sabit bilgileri kullanarak A ve B için ayrı ayrı hesap yap.|Calculate A and B separately using the fixed information.',
    fixed
  ];
  if(s===3)hints.splice(0,3,'İki çubuğun sağındaki sayılara bak.|Read the values beside both bars.', 'Sadece değiştirdiğin ayarın etkisini düşün.|Consider only the control you changed.',why);
  if(s===4)hints.splice(0,3,'Yeni olayda hangi kanıta ihtiyacın var?|What evidence matters in the new case?',why,yes);
  function finish(){
    const done={...d,stage:5,hints:0,error:false,at:Date.now()};
    save(done,[done,...history]);
  }
  const head=tr('Deney rotası|Experiment trail');
  return h('section',{className:'kj','aria-label':head},
    h('style',null,`
    .kj{border-radius:16px;margin:10px 0 14px;border:1px solid #c6d9ee;background:#fff;color:#193757;overflow:hidden;font-size:15px}
    .kj button{white-space:normal;height:auto;min-height:38px;line-height:1.32;padding:9px 14px;max-width:100%}
    .kj button.kj-head{background:linear-gradient(100deg,#e9f1ff,#e4faf4);border:0;box-shadow:none;border-radius:0;display:flex;gap:10px;flex-wrap:wrap;width:100%;justify-content:flex-start;align-items:center;color:#14427b;text-align:left;padding:11px 16px}
    .kj-head b{font-size:16px}.kj-head span{font-size:13px;font-weight:600}.kj-head strong{margin-left:auto}
    .kj-body{padding:16px 20px;display:grid;grid-template-columns:minmax(0,4fr) minmax(0,5fr);gap:22px}
    .kj h3{font-size:18px;color:#18385c;line-height:1.4;margin:8px 0}
    .kj p,.kj summary{font-size:15px;color:#334f69;line-height:1.55;margin:7px 0}
    .kj summary{cursor:pointer;font-weight:bold}.kj small{color:#155c70;font-weight:700}
    .kj-row{display:flex;gap:8px;flex-wrap:wrap;align-items:center;margin:10px 0}
    .kj select{min-width:75px;background:white;color:#17365a;border:1px solid #98b4d0;border-radius:10px;padding:8px}
    .kj button[aria-pressed=true],.kj button.primary{background:#174fa2;color:white;border-color:#174fa2}
    .kj textarea{display:block;width:100%;margin:8px 0;color:#122e50;background:#fff;border:1px solid #a5bfdc;border-radius:12px;padding:10px;font:inherit}
    .kj-plot{padding:12px;border-radius:12px;background:#f2f7fd}
    .kj-bar{display:grid;grid-template-columns:72px 1fr 42px;gap:8px;margin-top:7px;align-items:center}
    .kj-bar>div,.kj-bar>div>div{border-radius:10px;height:12px;background:#d8e5f3}
    .kj details{overflow-wrap:anywhere}.kj :focus-visible{outline:3px solid #ab5500;outline-offset:2px}
    .kj article{border-top:1px solid #cfdeef;padding:8px 0}
    @media(max-width:740px){.kj-body{grid-template-columns:minmax(0,1fr);gap:8px;padding:14px}.kj-head span{display:none}}
    `),
    h('button',{type:'button',onClick:()=>onClose?onClose():show(!open),className:'kj-head','aria-expanded':open},h('b',null,head),h('span',null,tr('Tahmin et · Dene · Karşılaştır · Açıkla · Uygula|Predict · Test · Compare · Explain · Apply')),h('strong',null,tr(step[s])+(open?'  −':'  +'))),
    open&&h('div',{className:'kj-body'},
      h('div',null,h('small',null,tr('Örnek verilerle kontrollü deney|Controlled trial with sample data')),h('h3',null,tr(problem)),
      msg(fixed),h('b',null,tr(variable)),s===0?row(menu('A','a','b'),menu('B','b','a')):msg('A = '+a+'   ·   B = '+b),
      s>=2&&compare(),
      !pilot&&h('details',null,h('summary',null,tr('Deney geçmişi|Experiment history')+' ('+history.length+')'),
        msg('Son 20 karşılaştırma bu tarayıcıda saklanır.|The last 20 comparisons are saved in this browser.'),
        history.map((v,i)=>h('article',{key:i},h('small',null,new Date(v.at).toLocaleString(U.settings.lang?'en':'tr')),
          msg(tr(variable)+' · '+v.a+' → '+v.b),msg(tr(metric)+' · '+v.ra+' → '+v.rb),msg(tr('Tahmin|Prediction')+' · '+tr(directions[v.pred])),v.note&&h('p',null,v.note),
          button('Tekrar dene|Repeat',()=>save({...fresh(),a:v.a,b:v.b}))))),
      warn&&msg('Kayıt yapılamadı. Bu çalışma geçici.|Storage unavailable. This session is temporary.')),
      h('div',null,h('small',{'aria-live':'polite'},Math.min(s+1,5)+'/5   ·   '+tr(step[s])),
      s===0&&h(x.Fragment,null,h('h3',null,tr(metric)+' · '+tr('A’dan B’ye ne olur?|What changes from A to B?')),
        row(...directions.map((label,i)=>button(label,()=>edit({pred:i}),false,{'aria-pressed':d.pred===i}))),
        button('Tahminimi kaydet|Save prediction',()=>next({}),true,{disabled:d.pred==null})),
      (s===1||s===2)&&h(x.Fragment,null,msg(tr(variable)+' = '+(s===1?a:b)),
        button(s===1?'A deneyini çalıştır|Run trial A':'B deneyini çalıştır|Run trial B',()=>next(s===1?{ra:run(a)}:{rb:run(b)}),true)),
      s===3&&h(x.Fragment,null,h('h3',null,tr('Farkı ne açıklıyor?|What explains the difference?')),
        h('label',null,tr('İki sonucu kendi sözlerinle karşılaştır.|Compare the two results in your own words.'),
        h('textarea',{rows:2,maxLength:260,value:d.note,placeholder:tr('A’da … B’de … Çünkü …|In A … In B … Because …'),onChange:e=>edit({note:e.target.value})})),
        d.note.trim().length<3?msg('Önce kısa bir gözlem yaz. Kişisel bilgi ekleme.|First write a short observation. Leave out personal details.'):choose(why,mis,d.flip,()=>next({}))),
      s===4&&h(x.Fragment,null,msg(why),h('h3',null,tr(challenge)),choose(yes,no,!d.flip,finish)),
      s===5&&h(x.Fragment,null,h('h3',null,tr('Deney rotasını tamamladın!|Trail completed!')),msg(why),msg(challenge),h('b',null,tr(yes)),h('p',null,d.note),!pilot&&row(button('Yeni deney|New experiment',()=>save(fresh()),true),button('Görevime dön|Return to my mission',()=>onClose?onClose():show(false)))),
      s<5&&h(x.Fragment,null,d.error&&h('p',{role:'alert'},tr('Bu seçim kanıtla uyuşmuyor. İpucuna bakıp tekrar dene.|That choice does not fit the evidence. Review the hint and retry.')),
        row(d.hints<3&&button('İpucu|Hint',()=>edit({hints:d.hints+1})),s>0&&button('Baştan başla|Start over',()=>save(fresh()))),
        d.hints>0&&h('div',{className:'kj-plot',role:'status'},tr(hints[d.hints-1]))))));
}
