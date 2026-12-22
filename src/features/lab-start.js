// The first three home cards open a discovery workspace, not mission one.
const koderaStartGuides = {
  photo: [
    'Modele plastikle metali ayırt etmeyi öğret.|Teach the model to tell plastic from metal.',
    '“Örnek seti yükle”ye bas, sonra “Modeli eğit”i seç.|Choose “Load demo set”, then “Train model”.',
    '“Banttan sına” ile yeni bir nesne dene. Modelin tahminini göreceksin.|Use “Test factory item” to see a prediction for a new object.'
  ],
  town: [
    'Aracın kavşaklarda nasıl karar verdiğini izle.|Watch how the car makes decisions at junctions.',
    '“Sürüşe başla”ya bas. Yaklaşan kavşakta bir yön seç.|Press “Start driving”. Choose a direction at the next junction.',
    '“Kavşak geçildi” sayacı 2’ye ulaşsın.|Reach 2 on the “Junctions passed” counter.'
  ],
  mini: [
    'Modelin cümleyi kelime kelime nasıl kurduğunu gör.|See how the model builds a sentence one word at a time.',
    '“Robot” örneğini seç. “Mini modeli eğit”e bas.|Select “Robot”, then press “Train mini model”.',
    'Eğitim bitince “Üret”e bas. Çıktıya en az 3 yeni parça eklensin.|After training, press “Generate”. Watch at least 3 new tokens appear.'
  ],
  training: [
    'Robota atıkları ayırmayı öğret.|Teach the robot to sort waste.',
    '“Dengeli” veri paketini seç ve “Modeli eğit”e bas.|Choose the “Balanced” data pack and press “Train model”.',
    'Test bandında 3 farklı nesnenin sonucunu gör.|See results for 3 different items on the test belt.'
  ],
  city: [
    'Aracın tabelaları tanımasını sağla.|Help the car recognise signs.',
    '“Eğit ve araca yükle”ye bas. Ardından sürüşü başlat.|Press “Train and deploy”, then start the drive.',
    'Araç ilk kontrol noktasına ulaşsın.|Reach the first checkpoint.'
  ],
  llm: [
    'Rakam ve işaretlerin nasıl parçalandığını keşfet.|Explore how numbers and symbols split into tokens.',
    '“2026!” örneğini seçip “Metni incele”ye bas.|Choose “2026!” and press “Inspect text”.',
    'Farklı bir metni de incele. Sayaç 2/2 olsun.|Inspect another text to reach 2/2.'
  ],
  social: [
    'Seçimlerinin önerilen klipleri nasıl değiştirdiğini izle.|Watch how your choices change recommendations.',
    'İlk klipte “Beğen”e, ardından “Sonraki klip”e bas.|Press “Like” on the first clip, then “Next clip”.',
    'İkinci klibi kaydedip “Sonraki klip”e bas. Üçüncüde “Geç”i seç.|Save the second clip and press “Next clip”. Skip the third.'
  ],
  rl: [
    'Robota labirentte bayrağı bulmayı öğret.|Teach the robot to find the flag in the maze.',
    '“+20 tur eğit”e iki kez bas.|Press “+20 episodes” twice.',
    'En az 40 turdan sonra “Öğrenilen yolu oynat”ı seç. Robot bayrağa ulaşsın.|After at least 40 episodes, choose “Play learned path”. Reach the flag.'
  ],
  brain: [
    'Nörona iki renk grubunu ayırmayı öğret.|Teach the neuron to separate two colour groups.',
    '“+30 adım eğit”e bas. Sınırın nasıl değiştiğini izle.|Press “Train +30 steps”. Watch the boundary move.',
    'Doğruluk en az %90 olsun. Gerekirse “+10 adım”ı dene.|Reach at least 90% accuracy. Try “+10 steps” if needed.'
  ],
  galaxy: [
    'Yakın yıldızları 3 gruba ayır.|Sort nearby stars into 3 groups.',
    '“Yıldızları bağla”ya, sonra “Mıknatısları ortaya kaydır”a bas.|Press “Assign stars”, then “Move magnets”.',
    '“3 aileyi bul” işaretlenene kadar bu iki adımı tekrarla.|Repeat both steps until “Find 3 families” is checked.'
  ],
  sound: [
    'Kalın ve ince seslerin grafikteki yerini karşılaştır.|Compare low and high sounds on the graph.',
    '“Bas Davul”u çal. Grafiğin hangi tarafı yükseldi?|Play “Bass Drum”. Which side rises?',
    'Piyano ve flütü de çal. En az 3 farklı ses denemiş ol.|Play the piano and flute too. Try at least 3 different sounds.'
  ],
  diff: [
    'Gürültü azalırken şeklin oluşumunu izle.|Watch the shape emerge as noise decreases.',
    '“Gürültüye dağıt” ile 20. adıma git.|Press “Scatter noise” to reach step 20.',
    '“Gürültüyü temizle”ye bas. Adım 0’a inince şekli yeniden göreceksin.|Press “Denoise”. The shape reappears at step 0.'
  ],
  detective: [
    'Gölgelerin ışık yönüyle uyumlu olup olmadığını araştır.|Check whether shadows match the light direction.',
    '“Işık Tarayıcısını Aç”a bas. Parktaki gölgeleri karşılaştır.|Press “Enable Light Scanner”. Compare the shadows in the park.',
    'İki vakada da kanıta uygun kararı ver. Sayaç 2/2 olsun.|Choose a verdict supported by the evidence in both cases to reach 2/2.'
  ],
  fair: [
    'İki grubun kulübe kabul oranları arasındaki farkı azalt.|Reduce the gap between the two groups’ acceptance rates.',
    '“Eğitimdeki Grup B Oranı”nı artır. Farkı izle.|Increase “Group B Share in Data”. Watch the gap.',
    'B grubunun payı %45–50, kabul oranları arasındaki fark en fazla 6 yüzde puan olsun.|Reach a 45–50% share for group B and a gap of at most 6 percentage points.'
  ],
  swarm: [
    'Dronların çarpışmadan birlikte uçmasını sağla.|Help the drones fly together without colliding.',
    '“Ayrılma”yı %40–90 arasına getir. Çarpışma uyarısını izle.|Set “Separation” to 40–90%. Watch the collision warning.',
    'Hizalanma en az %50, Birlik %40–92 olsun. Üç kuralı da sağlayıp en az %85 uyuma ulaş.|Set alignment to at least 50% and cohesion to 40–92%. Meet all 3 rules and reach 85% harmony.'
  ]
};

function KoderaStart({guide, completed, title}) {
  const h = x.createElement;
  const [open, setOpen] = x.useState(!completed);
  const labels = ['Amaç|Goal', 'İlk adım|First step', 'Hedef|Target'];
  return h('section', {className:'labStart', 'aria-label':G('Başlangıç rehberi|Quick start')},
    open ? h('dl', null, koderaStartGuides[guide].map((item, i) =>
      h('div', {key:i}, h('dt', null, G(labels[i])), h('dd', null, G(item)))
    )) : h('strong', null, G(title)),
    h('button', {type:'button', 'aria-expanded':open, onClick:()=>setOpen(!open)},
      G(open ? 'Rehberi gizle|Hide guide' : 'Rehberi aç|Show guide'))
  );
}
