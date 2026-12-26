// Bilingual, optional practicals. The project supplies React (x) and the locale function G.
function koderaPracticeSpecs(){
  return {
    swarm:['Fırtınada yardım uçuşu|Relief flights in a storm',
      'Dört bölgeye ilaç götür. 12 krediyle, çarpışmadan ve pil bitmeden hepsine ulaş.|Deliver medicine to four sites. Reach all four within 12 credits, with no crashes or flat batteries.',
      {fleet:0,sensor:0,battery:1}],
    sound:['Parazitin ardındaki komut|A signal in the noise',
      'Bir test sesini seç. Temiz ve parazitli hâlini karşılaştır, sonra komutu tahmin et.|Pick a test sound. Compare the clean and noisy versions, then guess the command.',
      {noise:60,sample:0,guess:-1}],
    diff:['Aynı roket, farklı sonuç|One rocket, different results',
      'A sabit kalsın. B’de tek ayarı değiştirerek en az 90 puana ulaş. Aynı tohumu tekrar dene.|Keep A fixed. Change one control in B to score at least 90. Repeat the same seed.',
      {mode:1,value:0}],
    galaxy:['Kümelerini kur|Build your own clusters',
      'Yakın yıldızları aynı harfle işaretle. En az iki grup oluştur, sonra modelle karşılaştır.|Mark nearby stars with the same letter. Make at least two groups, then compare with the model.',
      {groups:Array(10).fill(-1),brush:0,outlier:0,k:1,reveal:0}],
    fair:['Burs komisyonu|Scholarship committee',
      'Başarı puanı 70 ve üstü olan herkese burs ver. Mahalle etkisini ve gereksiz verileri kaldır, itirazları bir insan incelesin.|Fund everyone scoring at least 70. Remove neighbourhood bias and unnecessary data, and provide human review.',
      {proxy:1,review:0,privacy:1,ruling:-1,reason:-1}],
    detective:['Haberi izine kadar takip et|Trace a story to its source',
      'İlk paylaşıma geri dön. İki farklı kaynağı aç ve yalnızca belgelerin desteklediği sonuca ulaş.|Trace the original post. Open two different sources and decide only what the records support.',
      {caseId:0,opened:0,verdict:-1}],
    brain:['Tek nöronu eğit|Train a single neuron',
      'Toprak kuruyken su ver. Eğitim hatasını azalt ve altı yeni saksıyı doğru sınıflandır.|Water dry soil. Reduce training loss and classify six new pots correctly.',
      {weight:-1,sticker:0,epochs:0}],
    training:['Robotun hatasını bul|Debug the sorter',
      'Geri dönüşüm robotunu eğit. Yeni altı nesneyi doğru ayır ve yanlış etiketi düzelt.|Train the recycling robot. Sort six unseen objects correctly and fix any label error.',
      {metals:1,wrong:1,object:4}],
    rl:['Puan tuzağından kaç|Escape the reward trap',
      'Ajan B için ödül tasarla. Tehlikeye basmadan bayrağa ulaşmasını sağla.|Design rewards for agent B. Get it to the flag without touching a hazard.',
      {reward:8,repeat:1,explore:20}],
    city:['Sisli yolda fren kararı|Braking in fog',
      'Sekiz geçişte hiçbir engeli kaçırma. En fazla bir gereksiz fren yap. Hangi havada bu mümkün?|Miss no obstacles in eight crossings. Brake unnecessarily at most once. When is this possible?',
      {weather:2,drift:0,threshold:60}],
    llm:['Tahminden kanıta|From prediction to evidence',
      'Bir sonraki kelimeyi tahmin et. Ardından etkinlik gününü güncel takvimle doğrula.|Predict the next word. Then verify the event date against the current calendar.',
      {topic:0,context:0,stage:0,prediction:-1,source:-1,answer:-1}],
    social:['İki profil, iki akış|Two profiles, two feeds',
      'İki profilde izleme süresini değiştir. Her iki akışta da dört konuyu görünür kıl.|Vary the simulated watch time. Bring all four topics into both feeds.',
      {left:[[0,2],[0,2]],right:[[1,2],[1,2]],diversity:0,profile:0,topic:0}]
  };
}

function k7ValidPractice(d,initial){
  try{
    if(!d || Object.keys(d).length!==Object.keys(initial).length)return false;
    const valid=Object.keys(initial).every(k=>{
      const v=d[k];
      if(k==='groups')return Array.isArray(v)&&v.length===10&&v.every(n=>Number.isInteger(n)&&n>=-1&&n<4);
      if(k==='left'||k==='right')return Array.isArray(v)&&v.length<=12&&v.every(e=>Array.isArray(e)&&e.length===2&&
        e.every((n,i)=>Number.isInteger(n)&&n>=0&&n<4-i));
      const bounds={weight:[-2,2],epochs:[0,30],noise:[0,100],sample:[0,5],metals:[1,4],
        object:[0,5],reward:[0,20],explore:[0,80],drift:[-20,20],threshold:[0,100],opened:[0,7],
        stage:[0,3],brush:[0,3],topic:[0,'context' in initial?1:3],diversity:[0,6]};
      const [min,max]=bounds[k]||[initial[k]===-1?-1:0,
        ['fleet','outlier','reveal','proxy','review','privacy','sticker','wrong','repeat','context','profile'].includes(k)?1:2];
      return Number.isInteger(v)&&v>=min&&v<=max;
    });
    return valid && !(d.stage===3 && (d.source<0 || d.source!==d.topic));
  }catch{return false}
}
function koderaPracticeRead(key,initial){
  try{
    const d=k7PracticeData(JSON.parse(localStorage.getItem(key)));
    if(k7ValidPractice(d,initial))return d;
  }catch{}
  return initial;
}

function KoderaPractice({lab,onClose}){
  const h=x.createElement,t=G;
  const [title,goal,initial]=koderaPracticeSpecs()[lab];
  const key='kodera.practice.v1:'+JSON.stringify([xu?'school':'device',U.who,lab]);
  const [open,toggle]=x.useState(k7UseActivity('practice')||!!onClose);
  const [d,set]=x.useState(()=>koderaPracticeRead(key,initial));
  const [warning,warn]=x.useState(false);
  const [muted,mute]=x.useState(false);
  const audio=x.useRef(null);
  function stop(){
    if(audio.current){audio.current.close().catch(()=>{});audio.current=null}
  }
  x.useEffect(()=>stop,[]);
  function edit(patch){
    stop();
    const next={...d,...patch};
    set(next);
    try{localStorage.setItem(key,JSON.stringify({...next,_savedAt:Date.now()}));warn(false)}catch{warn(true)}
  }
  const section=(...children)=>h('section',{className:'kp','data-lab':lab,'aria-label':t(title)},...children);
  const head=h('button',{className:'kp-header',type:'button','aria-expanded':open,onClick:()=>{stop();onClose?onClose():toggle(!open)}},
    h('svg',{width:23,height:23,viewBox:'0 0 24 24',fill:'none',stroke:'currentColor',strokeWidth:1.9,strokeLinecap:'round','aria-hidden':true},
      h('path',{d:'M8 3h8M10 3v6l-6 10q-1 2 2 2h12q3 0 2-2L14 9V3M8 14h8'})),
    h('span',null,t('Uygulama|Hands-on')),h('b',null,t(title)),h('strong',null,open?'−':'+'));
  if(!open)return section(head);
  const m=koderaPracticeModels(window)[lab](d);
  const div=(c,...a)=>h('div',{className:'kp-'+c},...a);
  const p=s=>h('p',null,t(s));
  const row=(...a)=>div('row',...a);
  const btn=(label,onclick,active,disabled=false)=>h('button',{type:'button',onClick:onclick,
    'aria-pressed':active,disabled},t(String(label)));
  const pick=(label,k,options,reset={})=>h('fieldset',null,h('legend',null,t(label)),
    row(...options.map((s,i)=>btn(s,()=>edit({[k]:i,...reset}),d[k]===i))));
  const range=(label,k,min,max,step=1,suffix='',reset={})=>h('label',{className:'kp-range'},
    h('span',null,t(label),h('b',null,d[k]+suffix)),h('input',{type:'range',min,max,step,value:d[k],
      style:{'--slider':(100*(d[k]-min)/(max-min))+'%'},
      'aria-label':t(label),onChange:e=>edit({[k]:Number(e.target.value),...reset})}));
  const stats=(...items)=>div('stats',...items.map(([label,value])=>div('stat',h('small',null,t(label)),h('b',null,value))));
  const pair=(...items)=>div('pair',...items);
  const metric=(label,value,max,unit='')=>div('metric',h('span',null,t(label)),h('progress',{value,max,'aria-label':t(label)}),h('b',null,value+unit));
  const table=(labels,rows)=>div('scroll',h('table',null,
    h('thead',null,h('tr',null,...labels.map(s=>h('th',{scope:'col'},t(s))))),
    h('tbody',null,...rows.map(r=>h('tr',null,...r.map(s=>h('td',null,s)))))));
  const svg=(box,label,...kids)=>h('svg',{viewBox:box,role:'img','aria-label':t(label),className:'kp-fig'},...kids);
  const colors=['#235bce','#067665','#aa4d14','#8044b6'];
  const tick=ok=>ok?'✓':'×';
  const fmt=num=>Number(num).toFixed(2);
  let controls,view,tip,solved=m.pass;

  if(lab==='swarm'){
    const f=m.flight;
    controls=div('stack',
      pick('Görev paylaşımı|Dispatch','fleet',['Tek araç · 2|One drone · 2','Dört araç · 8|Four drones · 8']),
      pick('Fırtına sensörü|Storm sensor','sensor',['Kapalı · 0|Off · 0','Dar · 2|Short · 2','Geniş · 2|Wide · 2']),
      pick('Pil kapasitesi (adım) · Maliyet|Battery (steps) · Cost','battery',['40 · 0','55 · 2','96 · 4']),
      p('Tek araç sırayla gider. Dört araç aynı anda farklı hedeflere uçar.|One drone visits sites in sequence. Four drones fly to different sites at once.'));
    view=div('stack',stats(['Maliyet|Cost',m.cost+'/12'],['Ulaşılan|Reached',f?f.rescuedCount+'/4':'—'],['Çarpışma|Collisions',f?f.collisions:'—']),
      f?table(['Yardım noktası|Drop site','Varış adımı|Arrival step'],window.__KODERA_SWARM__.BEACONS.map((b,i)=>{
        const hit=f.timeline.find(e=>e.beaconIdx===i);
        return [t(b.name),hit?'✓ '+hit.step+' / '+m.plan.maxSteps:t('Ulaşılmadı|Not reached')];
      })):p('Bütçe aşıldı. Uçuş başlatılamadı.|Over budget. No flights launched.'),
      f&&metric('Uçuş süresi|Flight time',f.stepsUsed,m.plan.maxSteps,' / '+m.plan.maxSteps));
    tip=!f?'Pil kapasitesini düşürüp tekrar dene.|Try a smaller battery.':f.collisions?
      'Fırtınayı daha erken algılamak için sensör menzilini değiştir.|Adjust the sensor range to detect storms earlier.':
      m.pass?'Son teslimatın kaçıncı adımda yapıldığına bak. Daha küçük bir pil yeter miydi?|Check the final arrival time. Would a smaller battery work?':
      'Süre doldu. Aynı anda kaç bölgeye gidebilirsin?|Time ran out. How many sites can you reach at once?';
  }
  if(lab==='sound'){
    const snd=window.__KODERA_SND__, name=id=>t(snd.COMMANDS.find(c=>c.id===id).label);
    const play=spec=>{
      stop();
      try{
        const ac=new (window.AudioContext||window.webkitAudioContext)();
        audio.current=ac;
        const gain=ac.createGain(),now=ac.currentTime;
        gain.gain.setValueAtTime(0,now);
        gain.gain.linearRampToValueAtTime(.035,now+.04);
        gain.gain.linearRampToValueAtTime(0,now+.92);
        gain.connect(ac.destination);
        spec.forEach((amp,i)=>{
          const wave=ac.createOscillator(),vol=ac.createGain();
          wave.frequency.value=180+95*i;
          vol.gain.value=amp;wave.connect(vol);vol.connect(gain);
          wave.start(now);wave.stop(now+.94);
          if(i===0)wave.onended=()=>{if(audio.current===ac)stop()};
        });
        ac.resume().catch(()=>mute(true));mute(false);
      }catch{mute(true)}
    };
    const item=m.item, reveal=d.guess>=0;
    controls=div('stack',
      h('b',null,t('Eğitim örneklerini dinle|Listen to training examples')),
      row(...snd.COMMANDS.map(c=>btn('▷ '+t(c.label),()=>play(c.pattern)))),
      p('Başla için soldaki, Dur için ortadaki, Zıpla için sağdaki çubuklar yükselir.|Start peaks on the left, Stop in the middle and Jump on the right.'),
      pick('Yeni test örneği|Unseen test sample','sample',[1,2,3,4,5,6],{guess:-1}),
      range('Parazit|Noise','noise',0,100,5,'%',{guess:-1}),
      row(btn('▷ Temiz|▷ Clean',()=>play(m.clean.items[d.sample].spec)),btn('▷ Parazitli|▷ Noisy',()=>play(item.spec))),
      muted&&p('Ses açılamadı. Frekans çubuklarını karşılaştır.|Sound unavailable. Compare the frequency bars.'),
      pick('Hangi komut olabilir?|Which command?','guess',snd.COMMANDS.map(c=>c.label)),
      p('Sentetik tonlar, 12 frekans bandını seslendirir. Konuşma kaydı kullanılmaz.|Synthetic tones play the 12 frequency bands. No recorded speech is used.'));
    const spectrum=(spec,color)=>div('bands',...spec.map(a=>h('i',{style:{height:100*a+'%',backgroundColor:color}})));
    view=div('stack',pair(div('card',t('Temiz|Clean'),spectrum(m.clean.items[d.sample].spec,colors[0])),
      div('card',t('Parazitli|Noisy'),spectrum(item.spec,colors[1]))),
      stats(['Model güveni|Model confidence',item.conf+'%'],['Test doğruluğu|Test accuracy',m.test.correct+'/6 · '+m.test.testAcc+'%']),
      reveal?stats(['Gerçek komut|True command',name(item.expected)],['Model tahmini|Model prediction',tick(item.ok)+' '+name(item.predicted)]):
        p('Komut etiketlerini görmek için tahminini seç.|Pick your guess to reveal the labels.'),
      p('Güven, tek bir örneğin modele benzerliğidir. Doğruluk, altı testten kaçının doğru çıktığını gösterir.|Confidence scores similarity on one sample. Accuracy counts correct predictions across all six.'));
    tip=reveal?(m.pass?'Doğru etiket! Paraziti artır. Modelin güveni ile test doğruluğu birlikte mi değişti?|Right label! Increase noise. Did confidence and test accuracy change together?':
      'Gerçek etiketi kontrol et. Daha az parazitle yeniden dinle.|Check the true label. Listen again with less noise.'):
      'Temiz ve parazitli seslerde en yüksek çubukları bul.|Find the tallest bars in each sound.';
  }
  if(lab==='diff'){
    const render=(letter,r)=>div('card',h('b',null,letter+' · '+r.score+'/100'),
      svg('-3.6 -2 7.2 7.2','Roket nokta modeli|Rocket point model',
        ...[...r.dots].sort((a,b)=>a.z-b.z).map(q=>h('circle',{cx:q.x,cy:3.3-q.y,
          r:Math.max(.059,Math.min(.18,q.s)),fill:'#'+q.c.toString(16).padStart(6,'0')}))),
      h('small',null,'Seed '+r.seed+' · '+r.steps+t(' adım| steps')+' · CFG '+r.cfg),
      h('small',null,t('CFG puanı|CFG score')+' '+r.quality.score+' · '+t('Sapma|Error')+' '+fmt(r.error)));
    controls=div('stack',pick('Değişen tek ayar|Only variable','mode',['Tohum|Seed','Temizleme adımı|Denoising steps','CFG'],{value:0}),
      pick('B ayarı|B setting','value',m.options),
      p('Tohum başlangıç düzenini belirler. Adımlar gürültüyü azaltır. CFG, şeklin komuta ne kadar bağlı kalacağını ayarlar.|The seed sets the starting pattern. Steps reduce noise. CFG controls how closely the shape follows the prompt.'),
      p('Basitleştirilmiş 3B model. Puan, CFG puanının (1 + ortalama nokta sapması) değerine bölünüp yuvarlanmasıyla bulunur.|Simplified 3D model. Score is CFG quality divided by (1 + mean point error), then rounded.'));
    view=div('stack',pair(render('A',m.a),render('B',m.b)),
      p(m.same?'Tüm noktalar aynı yerde ve aynı renkte.|All point positions and colours match.':
        'İki çıktı farklı. Her şeklin sapması kendi tohumundaki temiz rokete göre ölçülür.|Different outputs. Each error is measured against the clean rocket for its own seed.'));
    tip=d.mode===0?'Farklı tohumlar aynı puanla farklı roketler üretebilir. 101’e dön ve kontrol et.|Different seeds can score equally. Go back to 101 to check.':
      d.mode===1?'Başlangıç gürültüsü sabit. Adım sayısı arttıkça kalan sapmayı izle.|Starting noise is fixed. Watch the error as steps increase.':
      'Çok düşük CFG şekli dağıtır. Aşırı CFG renk ve biçimi bozabilir.|Low CFG scatters the shape. Excessive CFG can distort colours and form.';
  }
  if(lab==='galaxy'){
    const letters=['A','B','C','D'];
    const show=m.pass;
    const map=machine=>div('sky',...m.points.map(([px,py],i)=>{
      const g=machine?m.r.assignments[i]:d.groups[i];
      const props={style:{left:px+'%',top:py+'%',backgroundColor:colors[g]||'#435574'},
        'aria-label':t('Yıldız|Star')+' '+(i+1)+' · '+(letters[g]||t('Boş|Blank'))};
      if(machine)return h('span',props,letters[g]);
      return h('button',{...props,type:'button',onClick:()=>{
        const groups=d.groups.slice();groups[i]=groups[i]===d.brush?-1:d.brush;edit({groups,reveal:0});
      }},letters[g]||'·');
    }));
    controls=div('stack',pick('Bir harf seç ve yıldızlara dokun|Select a letter and tap stars','brush',letters),
      pick('Uzak yıldız|Outlier','outlier',['Çıkar|Remove','Ekle|Add'],{reveal:0}),
      p('Silmek için aynı harfle tekrar dokun. Modelin grupları ilk denemene kadar gizli.|Tap again with the same letter to erase. The model stays hidden until your first grouping.'),
      row(btn('Grupları karşılaştır|Compare groups',()=>edit({reveal:1}),undefined,!m.canCompare)),
      show&&pick('K · Modelin grup sayısı|K · Model groups','k',[2,3,4]));
    view=div('stack',pair(div('card',t('Senin haritan|Your map'),map(false)),show&&div('card',t('Model|Model'),map(true))),
      show?stats(['Aynı karar verilen çiftler|Pairs in agreement',m.agree+'/'+m.total],['Küme içi hata|Within-group error',Math.round(m.r.inertia)]):
        metric('İşaretlenen|Marked',d.groups.slice(0,m.points.length).filter(g=>g>=0).length,m.points.length,' / '+m.points.length),
      show&&div('stack',...m.runs.map((r,i)=>metric('K = '+(i+2),Math.round(r.inertia),
        Math.max(...m.runs.map(x=>Math.round(x.inertia)))))));
    tip=show?'Hata, merkeze uzaklıkların kareleri toplamıdır. Daha çok grup hatayı azaltabilir. Uzak yıldız tek başına grup olmalı mı?|Error sums squared distances to centres. More groups can lower it. Should the outlier form a group of its own?':
      'Yan yana duran yıldızlarla başla. Harflerin sırası önemli değil.|Start with nearby stars. The order of letters does not matter.';
  }
  if(lab==='fair'){
    const reset={ruling:-1,reason:-1};
    controls=div('stack',pick('Mahalleye göre puan|Neighbourhood adjustment','proxy',['Yok|None','Yakın +8, uzak −8|Near +8, far −8'],reset),
      pick('62–78 puan aralığı|Scores from 62 to 78','review',['Otomatik|Automatic','İnsan incelesin|Human review'],reset),
      pick('Saklanan bilgiler|Retained data','privacy',['Yalnız puan|Score only','Puan ve adres|Score and address'],reset),
      p('İki grupta da puanlar 85, 74, 71, 68, 62, 53. A’da beş, B’de bir öğrenci yakında oturuyor. İnceleyen kişi yalnızca başarı puanını kullanır.|Both groups score 85, 74, 71, 68, 62, 53. Five in A and one in B live nearby. Reviewers use only the original score.'));
    view=div('stack',table(['Grup|Group','Kabul|Admit','Kaçan hak|Missed','Haksız kabul|False admit','İnceleme|Review'],
      m.stats.map((s,i)=>['AB'[i],s.admitted+'/6',s.missed,s.falseYes,s.reviewed])),
      stats(['Kabul oranı farkı|Admission gap','≈ '+m.gap+t(' yüzde puan| pp')],['Adres kaydı|Stored addresses',d.privacy?12:0]),
      pick('Kararın|Ruling','ruling',['Yeniden düzenle|Revise','Uygulamayı onayla|Approve']),
      pick('Gerekçen|Why?','reason',['Hız yeterli|Speed is enough','Oranlar eşit olmalı|Equal rates suffice','Hak, gizlilik ve denetim|Eligibility, privacy and review']));
    tip=!m.safe?(d.proxy?'Adres, mahalle üzerinden dolaylı ayrımcılığa yol açabilir. Ham puanla karşılaştır.|Location can indirectly discriminate. Compare with the original scores.':
      'Adresleri saklamadan sınırdaki kararları bir insana incelet.|Have a person review borderline cases without retaining addresses.'):
      m.pass?'Kararın üç koşulu da sağlıyor. Eşit oranlar tek başına her öğrencinin hakkını korumaz.|All three conditions hold. Equal rates alone do not protect every applicant.':
      'Tablodaki hak kayıplarını, saklanan veriyi ve incelemeyi birlikte değerlendir. Kararını gerekçelendir.|Weigh missed awards, retained data and human review. Give a reason for your ruling.';
  }
  if(lab==='detective'){
    const cases=[
      ['“Buz pistinin açılış fotoğrafını yapay zekâ üretti.”|“AI made the opening photo of the ice rink.”',
       'Buzdaki yansıma eğri görünüyor.|The reflection on the ice looks bent.',
       'Paylaşan kişi, görsele ait üretim kaydını ve ilk dosyayı yayımladı.|The uploader released the generation record and original file.',
       'Okul gazetesi üretim kaydındaki dosya kimliğini fotoğrafla eşleştirdi.|The school paper matched the file ID to the generation record.'],
      ['“Bu fotoğraf dün okul bahçesinde çekildi.”|“This photo was taken in the schoolyard yesterday.”',
       'Ağaçlar ve bina tanıdık görünüyor.|The trees and building look familiar.',
       'Fotoğrafçı aynı kareyi geçen yıl okul albümünde yayımladı.|The photographer published the same frame in last year’s school album.',
       'Kütüphane arşivindeki tarihli basılı albümde aynı kare var.|A dated print album in the library contains the identical image.'],
      ['“Bu anons müdürün gerçek sesi.”|“The principal really made this announcement.”',
       'Seste kısa duraklamalar var.|There are short pauses in the voice.',
       'Hesap ses kaydını başka bir gruptan iletmiş. İlk kayıt bulunamıyor.|The account forwarded a clip from another group. The original is missing.',
       'Okul, duyurunun metnini doğruladı. Seslendiren kişi hakkında bilgi vermedi.|The school confirmed the wording but did not identify the speaker.']
    ];
    const file=cases[d.caseId];
    controls=div('stack',pick('Kurgu dosyası|Fictional case','caseId',['Pist|Rink','Bahçe|Yard','Anons|Voice'],{opened:0,verdict:-1}),
      h('b',null,t(file[0])),...['İlk izlenim|First impression','İlk kaynak|Original source','Bağımsız kontrol|Independent check'].map((s,i)=>{
        const seen=d.opened&(1<<i);
        return div('clue',btn(s,()=>edit({opened:d.opened|(1<<i),verdict:-1}),!!seen),seen&&p(file[i+1]));
      }));
    view=div('stack',pick('İddiayı değerlendir|Evaluate the claim','verdict',['Kanıt yetersiz|Inconclusive','Destekleniyor|Supported','Çürütüldü|Refuted']),
      p('Görüntüdeki sıra dışı bir ayrıntı veya sesteki bir duraklama tek başına kaynağı açıklamaz.|A strange detail or pause alone cannot establish where a file came from.'),
      d.verdict>=0 && p(m.pass?[
        'İki kayıt aynı dosyayı gösteriyor.|Both records identify the same file.',
        'Eski bir fotoğraf güncel diye paylaşılmış. Bu, nasıl üretildiğini göstermez.|An old picture was reposted as new. Its creation method remains open.',
        'Metnin onaylanması sesin sahibini kanıtlamaz.|Confirming the wording cannot identify a voice.'
      ][d.caseId]:(d.opened&6)!==6?'İlk kaynak ile bağımsız kontrolü birlikte incele.|Open the original source and independent check.':
        'İddiayı tekrar oku. Belgeler tam olarak hangi kısmı doğruluyor?|Read the claim again. What exactly do the records prove?'));
    tip=m.pass?'Diğer dosyada aynı kanıt türü yeterli olacak mı?|Will the same type of evidence be enough for another case?':
      'İddianın tarih, kişi veya üretim yöntemi hakkında olup olmadığını belirle.|Identify whether the claim concerns the date, person or creation method.';
  }
  if(lab==='brain'){
    const l=m.last;
    controls=div('stack',
      p('Renk kararında noktaların konumu nasıl Mavi veya Mercan tahminini belirliyorsa, sulama kararında da toprağın kuruluğu ve etiket bilgisi aynı mantıkla sula/sulama olasılığını belirler.|Just as point positions drive the Cyan or Coral colour decision in the lab, soil dryness and sticker signals drive the water/skip probability here using the same rule.'),
      range('Başlangıç ağırlığı|Initial weight','weight',-2,2,1,'',{epochs:0}),
      pick('Nöronun girdileri|Neuron inputs','sticker',['Kuruluk|Dryness','Kuruluk + etiket|Dryness + sticker'],{epochs:0}),
      row(btn('1 adım eğit|Train 1 step',()=>edit({epochs:d.epochs+1}),undefined,d.epochs>=30),
        btn('5 adım eğit|Train 5 steps',()=>edit({epochs:Math.min(30,d.epochs+5)}),undefined,d.epochs>=30)),
      p('Eğitimde kuru saksılar mavi etiketli. Testte etiket renkleri ters. Etiketi ekleyerek eğitimi tekrarla.|Dry training pots have blue stickers. The test colours are reversed. Repeat training with stickers.'),
      h('details',null,h('summary',null,t('İleri · Geri yayılım|Advanced · Backpropagation')),
        p('Sigmoid nöronda her giriş için (tahmin − hedef) × giriş değerlerinin ortalamasını al. Bu eğimi −0,8 ile çarpıp ağırlığa ekle.|For each input, average (prediction − target) × input for this sigmoid neuron. Add −0.8 times that gradient to its weight.'),
        h('p',null,'Δw = '+fmt(l.dw)+' · Δv = '+fmt(l.dv))));
    const weight=(y,val,label)=>h('g',null,
      h('line',{x1:80,x2:216,y1:y,y2:54,stroke:val<0?'#b44221':colors[0],strokeWidth:1+Math.abs(val)*2}),
      h('text',{x:4,y:y+4,fontSize:12,fill:'#183968'},t(label)),
      h('text',{x:118,y:y<54?y-2:y+10,fontSize:13,fill:'#183968'},fmt(val)));
    view=div('stack',svg('0 0 335 106','Ağırlıklar ve sulama olasılığı|Weights and watering probability',
      weight(23,l.w,'Kuruluk|Dryness'),d.sticker?weight(80,l.v,'Etiket|Sticker'):null,
      h('circle',{cx:216,cy:54,r:20,fill:colors[0]}),h('text',{x:210,y:59,fill:'white'},'σ'),
      h('text',{x:248,y:59,fontSize:16,fill:colors[1]},Math.round(m.p*100)+'%')),
      p('Çıktı, kuru test saksısını sulama olasılığıdır. Kalın çizgi daha güçlü ağırlık, turuncu çizgi negatif ağırlık demektir.|Output is the watering probability for a dry test pot. Thicker lines mean stronger weights. Orange means negative.'),
      stats(['Adım|Steps',d.epochs],['Eğitim|Training',m.train+'/6'],['Test|Test',m.test+'/6']),
      table(['Hata|Loss','Başlangıç|Initial','Şimdi|Now'],[t('Eğitim|Train'),t('Test|Test')].map((s,i)=>{
        const key=i?'testLoss':'loss';return [s,fmt(m.history[0][key]),fmt(l[key])];
      })));
    tip=l.testLoss>m.history[0].testLoss&&l.loss<m.history[0].loss?
      'Aşırı öğrenme işareti! Eğitim hatası azalırken test hatası arttı. Nöron etiket rengine güvenmiş olabilir.|Overfitting signal! Training loss fell while test loss rose. The neuron may rely on sticker colour.':
      'İki hata değerini birlikte izle. Yeni saksılarda da işe yarıyor mu?|Watch both losses. Does the rule work on new pots too?';
  }
  if(lab==='training'){
    const material=i=>t(i?'Metal|Metal':'Plastik|Plastic');
    const tile=r=>h('span',{style:{color:colors[r.y]}},r.x+' '+material(r.y));
    const s=m.selected;
    controls=div('stack',range('Metal örnek sayısı|Metal samples','metals',1,4),
      pick('72 puanlı metal kutunun etiketi|Label on the metal can scoring 72','wrong',['Metal','Plastik|Plastic']),
      p('Eğitim seti · Örnek puanlar manyetik tepkiyi temsil eder.|Training set · Example scores represent magnetic response.'),
      div('chips',...m.set.map(tile)),
      pick('Yeni nesne · Test puanı|Unseen object · Test score','object',m.test.map(r=>r.x)));
    view=div('stack',metric('Doğru testler|Correct tests',m.correct,6,'/6'),
      stats(['Gerçek|Actual',material(s.actual)],['Tahmin|Predicted',tick(s.ok)+' '+material(s.pred)]),
      p('En yakın üç eğitim örneği oy verir. Çoğunluk hangi etiketi taşıyor?|The three closest training examples vote. Which label wins?'),
      div('chips',...s.near.map(tile)),
      h('p',null,t('Hatalı test puanları|Misclassified scores')+' · '+(m.test.filter(r=>!r.ok).map(r=>r.x).join(', ')||'—')));
    tip=d.wrong?'Kutunun gerçek malzemesini ve etiketini karşılaştır. Yanlış etiket hangi komşuları etkiledi?|Compare the can and its label. Which neighbours does the wrong label affect?':
      m.pass?'Test nesneleri eğitime katılmadı. Metal sayısını bire indirirsen hangi nesneler karışır?|Test objects were held out. Which objects get confused with just one metal example?':
      'Bir metal örnek tek başına üç oy içinde çoğunluk sağlayabilir mi?|Can one metal example win a three-way vote?';
  }
  if(lab==='rl'){
    controls=div('stack',range('B · Yıldız ödülü|B · Star reward','reward',0,20,2),
      pick('B · Aynı yıldız|B · Same star','repeat',['Bir kez|Once','Her geçişte|Every visit']),
      range('B · Keşif oranı|B · Exploration','explore',0,80,5,'%'),
      p('A her geçişte 8 puan alır ve %20 keşif yapar. İki ajan aynı haritada 90 tur öğrenir. Bayrak 30 puan, normal adım −1 puan.|A earns 8 each visit and explores 20%. Both agents train for 90 rounds on the same map. Flag 30, ordinary step −1.'));
    const route=(letter,r)=>div('card',h('b',null,letter+' · '+r.reward+t(' puan| pts')),
      svg('0 0 120 120','Ajanın test rotası|Agent test path',
        ...m.grid.map((cell,i)=>h('rect',{x:i%6*20+1,y:Math.floor(i/6)*20+1,width:18,height:18,rx:3,fill:['#e8f0ff','#62738d','#f6b9a4','#ffda64','#95efcd','#c3dafa'][cell]})),
        h('polyline',{points:r.path.map(i=>10+i%6*20+','+(10+Math.floor(i/6)*20)).join(' '),stroke:colors[0],fill:'none',strokeWidth:3}),
        ...[3,4].map((v,i)=>h('text',{x:m.grid.indexOf(v)%6*20+3,y:Math.floor(m.grid.indexOf(v)/6)*20+15,fontSize:15,fill:'#193650'},i?'⚑':'★'))),
      h('b',null,t(r.goal?'Bayrağa ulaştı|Reached flag':'Bayrağı kaçırdı|Missed flag')),h('small',null,'★ × '+r.stars+' · '+r.steps+t(' adım| steps')));
    view=div('stack',pair(route('A',m.a),route('B',m.b)),
      table(['Eğitim|Training','A','B'],[[t('Bayrak / 90|Flag / 90'),m.a.wins,m.b.wins],[t('Gezilen kare|Cells visited'),m.a.visited,m.b.visited]]));
    tip=m.pass?'A ve B’nin puanına ve ulaştığı hedefe bak. Hangisi verilen işi başardı?|Compare points and destination. Which agent achieved the real goal?':
      'Puan artarken ajan aynı yerde mi dönüyor? Yıldızın tekrar ödül verip vermeyeceğini değiştir.|Is the agent looping for points? Change whether the star pays again.';
  }
  if(lab==='city'){
    controls=div('stack',pick('Hava|Weather','weather',['Açık|Clear','Yağmur|Rain','Sis|Fog']),
      range('Sensör sapması|Sensor drift','drift',-20,20,5),range('Fren eşiği|Brake threshold','threshold',0,100),
      p('Okuma eşiğe eşit veya yüksekse araç fren yapar. Bu örnekte yağmur 7, sis 16 puanla engel ve boş yol sinyallerini birbirine yaklaştırır.|Brake when the reading meets or exceeds the threshold. Here rain shifts scores by 7 and fog by 16, bringing obstacle and clear road readings closer.'));
    view=div('stack',stats(['Yanlış pozitif|False positives',m.fp],['Yanlış negatif|False negatives',m.fn]),
      table(['Yol|Road','Okuma|Reading','Karar|Decision'],m.rows.map(r=>[t(r.obstacle?'Engel|Obstacle':'Boş|Clear'),r.signal,
        t(r.fp?'× Gereksiz fren|× False alarm':r.fn?'× Kaçırdı|× Missed':r.brake?'✓ Fren|✓ Brake':'✓ Geç|✓ Pass')])));
    tip=d.weather===2?'Siste bazı boş yollar engellerden yüksek puan alıyor. Tek eşik yeterli mi? Başka havayla karşılaştır.|Some clear roads score above obstacles in fog. Can one threshold work? Compare with another weather condition.':
      m.fn?'En düşük engel okumasını bul. Eşiği onunla karşılaştır.|Compare the lowest obstacle reading with your threshold.':
      'Boş yolda fren yanlış pozitif, engeli kaçırmak yanlış negatiftir.|Braking on a clear road is a false positive. Missing an obstacle is a false negative.';
  }
  if(lab==='llm'){
    const clubs=['Robotik|Robotics','Müzik|Music'],days=['Cuma|Friday','Cumartesi|Saturday','Pazar|Sunday'];
    const fresh={stage:0,context:0,prediction:-1,source:-1,answer:-1};
    const prompt=t(clubs[d.topic])+t(' buluşması …| club meets on …');
    const doc=i=>{
      const v=m.docs[i];return t(clubs[v.club])+' · '+t(v.old?'Eski|Old':'Güncel|Current')+' · '+t(days[v.day]);
    };
    controls=div('stack',pick('Kulüp|Club','topic',clubs,fresh),h('b',null,prompt),
      d.stage===0&&pick('En sık gelen kelimeyi seç|Pick the most frequent word','prediction',days.slice(0,2)),
      d.stage===0&&row(btn('Bağlam ekle|Add context',()=>edit({stage:1,context:1}),undefined,d.prediction!==m.next)),
      d.stage===1&&pick('Örnek cümleler|Example sentences','context',['Tüm kulüpler|All clubs','Seçili kulüp|Selected club']),
      d.stage===1&&row(btn('Kaynakları kontrol et|Check sources',()=>edit({stage:2}),undefined,!d.context)),
      d.stage===2&&pick('Doğru belgeyi getir|Retrieve the relevant record','source',m.docs.map((_,i)=>doc(i))),
      d.stage===2&&row(btn('Belgeyle yanıtla · RAG|Answer with a source · RAG',()=>edit({stage:3}),undefined,!m.match)),
      d.stage===3&&pick('Takvime göre hangi gün?|Which day does the calendar show?','answer',days));
    view=div('stack',metric('Adım|Stage',d.stage+1,4,'/4'),
      ...m.votes.map((n,i)=>metric(days[i],n,m.votes[0]+m.votes[1],' / '+(m.votes[0]+m.votes[1]))),
      d.stage<2&&table(['Örnekler|Examples',...days.slice(0,2)],m.breakdown.map(({club,counts})=>[t(clubs[club]),...counts])),
      d.stage>0&&h('b',null,t('Sayım modelinin tahmini|Count model prediction')+' · '+t(days[m.next])),
      d.stage===0&&d.prediction>=0&&p(d.prediction===m.next?'Doğru. Şimdi kulübü belirt.|Correct. Now specify a club.':'Uzun çubuktaki kelime daha sık geçmiş.|The longer bar represents the more frequent word.'),
      d.stage>=2&&p('Model eski örneklerden gün uydurabilir. Buna halüsinasyon denir. Takvimin tarihini ve kulübü kontrol et.|A model can invent a date from old examples. This is a hallucination. Check the calendar date and club.'),
      d.stage===2&&d.source>=0&&p(m.match?'Belge eşleşti.|Source matched.':'Belge eski veya farklı bir kulübe ait.|The record is outdated or belongs to another club.'),
      d.stage===3&&div('card',t('Getirilen belge|Retrieved record'),h('b',null,doc(d.source))));
    tip=['Bu küçük model örneklerdeki günleri sayar.|This tiny model counts days in examples.',
      'Bağlam, sayılan örnekleri değiştirir. İki grubu karşılaştır.|Context changes which examples count. Compare both groups.',
      'En sık gün ile gerçek buluşma günü aynı olmak zorunda mı?|Must the most common day be the actual date?',
      m.pass?'Güncel belgeyle tahmini düzelttin. RAG, yanıt için ilgili kaynağı modele sunar.|You corrected the prediction. RAG supplies a relevant document to ground the answer.':
        'Cevabını getirilen belgedeki güne dayandır.|Use the day in the retrieved record.'][d.stage];
  }
  if(lab==='social'){
    const topics=['Bilim|Science','Spor|Sport','Sanat|Art','Doğa|Nature'];
    const side=d.profile?'right':'left';
    const record=i=>edit({[side]:[...d[side],[d.topic,i]].slice(-12)});
    controls=div('stack',pick('Etkin profil|Active profile','profile',['A','B']),
      pick('İzlenecek konu|Topic to watch','topic',topics),
      row(...['Geç −1|Skip −1','5 sn +1|5 s +1','30 sn +4|30 s +4'].map((s,i)=>btn(s,()=>record(i)))),
      range('Çeşitlilik|Diversity','diversity',0,6),
      row(btn('Etkin profili sıfırla|Clear active profile',()=>edit({[side]:[]}))),
      p('Örnek akış son 12 davranışı sayar. Her öneriden sonra aynı konunun sıralama puanı düşer. Çeşitlilik bu düşüşü artırır.|This example uses the last 12 actions. Each recommendation lowers the topic’s rank for the next slot. Diversity increases the drop.'));
    const render=(s,v,list)=>div('card',h('b',null,s+' · '+v.unique+'/4 '+t('konu|topics')),
      div('tiles',...v.order.map(i=>h('span',{style:{backgroundColor:colors[i]},title:t(topics[i]),'aria-label':t(topics[i])},t(topics[i]).slice(0,2)))),
      h('small',null,t('En sık konu|Top share')+' · '+v.share+'%'),
      h('small',null,t('Etkileşim|Actions')+' · '+list.length));
    view=div('stack',pair(render('A',m.a,d.left),render('B',m.b,d.right)),
      table(['Konu|Topic','A · '+t('puan|score'),'B · '+t('puan|score')],topics.map((s,i)=>[t(s),m.a.scores[i],m.b.scores[i]])));
    tip=!d.left.length||!d.right.length?'Sıfırlanan profilin puanları silindi. Farklı bir konu izleyip akışı kontrol et.|The cleared profile has no scores. Watch a new topic to inspect its feed.':
      m.pass?'Dört konu da var. Çeşitliliği azalt ve filtre balonunun geri dönüp dönmediğini izle.|All four topics appear. Lower diversity and see if the filter bubble returns.':
        'Bir konu akışı kapladığında diğerleri görünmez olabilir. İzleme süresini veya çeşitliliği değiştir.|One topic can crowd out others. Change watch time or diversity.';
  }

  return section(head,div('content',
    div('goal',h('b',null,t('Hedef|Goal')),h('span',null,t(goal))),
    div('columns',controls,div('results',view)),
    div('footer',h('div',{role:'status'},h('b',{className:solved?'kp-done':''},t(solved?'✓ Hedefe ulaştın|✓ Goal reached':'İpucu|Hint')),' · ',t(tip)),
      row(btn('Baştan dene|Start over',()=>edit(initial)),onClose&&btn('Görevime dön|Return to my mission',()=>{stop();onClose()}))),
    warning&&p('Tarayıcı kayıt yapamadı. Bu deneme yalnız bu ekranda kalır.|Browser storage is unavailable. This trial will only last on this screen.')));
}
