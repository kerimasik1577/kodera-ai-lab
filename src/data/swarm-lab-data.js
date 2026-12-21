/*
 * Kodera AI Lab — Lab 12: Akıllı Sistem Mucidi (3D Swarm Intelligence / Boids & 12-Week Capstone)
 *
 * 100% offline multi-agent simulation + 12-week semester synthesis:
 *   - Real 3D Boids rules evaluator (Separation, Alignment, Cohesion -> live Harmony Score)
 *   - Storm obstacle avoidance evaluator
 *   - 4-Beacon Eco-Island cooperative rescue mission
 *   - 4-Pillar AI System Architect Capstone (Sensors + Brain + Swarm/Reward + Ethics/Safety)
 *   - 6 missions, 12 bilingual quizzes, and Teacher Lesson Guide
 */
(function initKoderaSwarm() {
  var BEACONS = [
    { id: 0, name: "Kuzey Koyu|North Bay", x: -1.85, y: 0.95, z: -1.35 },
    { id: 1, name: "Doğu Tepesi|East Hill", x: 1.9, y: 1.15, z: -1.1 },
    { id: 2, name: "Güney Feneri|South Beacon", x: 1.55, y: 0.95, z: 1.65 },
    { id: 3, name: "Batı Ormanı|West Woods", x: -1.65, y: 1.05, z: 1.45 }
  ];

  var STORMS = [
    { x: 0.0, y: 1.35, z: -0.95, r: 0.72 },
    { x: 0.65, y: 1.35, z: 0.95, r: 0.68 }
  ];

  function evalBoidsHarmony(sep, ali, coh) {
    // Sweet spot: Separation >= 40, Alignment >= 50, Cohesion >= 45
    var sepScore = sep < 30 ? sep * 2 : sep > 90 ? 100 - (sep - 90) * 1.5 : 96;
    var aliScore = Math.min(100, ali * 1.25);
    var cohScore = coh < 30 ? coh * 2 : coh > 92 ? 95 - (coh - 92) * 1.5 : 96;
    var harmony = Math.round((sepScore + aliScore + cohScore) / 3);
    return { harmony: Math.min(99, harmony), solved: harmony >= 85 && sep >= 40 && ali >= 50 && coh >= 40 };
  }

  function evalStormSafety(avoidRadius, sensorOn) {
    if (!sensorOn) return { collisions: 7, safetyPct: 38, solved: false };
    var collisions = avoidRadius >= 1.25 ? 0 : avoidRadius >= 0.9 ? 2 : 5;
    var safetyPct = collisions === 0 ? 98 : collisions === 2 ? 78 : 52;
    return { collisions: collisions, safetyPct: safetyPct, solved: collisions === 0 };
  }

  var CAPSTONE_PILLARS = {
    sensor: [
      { id: "blind", label: "Sensör yok (Kör uçuş)|No sensor (Blind)", score: 8, note: "Fırtınaları göremez!|Cannot see storms!" },
      { id: "cam", label: "3B Görü + Sis Radar Sensörü (Lab 2)|3D Vision + Fog Radar (Lab 2)", score: 25, note: "Engelleri ve fırtınaları net görür!|Spots obstacles and storms clearly!" }
    ],
    brain: [
      { id: "flat", label: "Tek sabit kural (Esnek değil)|Single rigid rule", score: 10, note: "Yeni ada düzenine uyum sağlayamaz.|Cannot adapt to new layouts." },
      { id: "deep", label: "3B Sinir Ağı + Kümeleme (Lab 6–7)|3D Neural Net + Clustering (Lab 6–7)", score: 25, note: "Sinyalleri gruplar ve hızlı karar verir!|Clusters beacons and adapts quickly!" }
    ],
    reward: [
      { id: "hack", label: "Sadece hız puanı (Ödül tuzağı!)|Speed points only (Trap!)", score: 9, note: "Güvenliği boşverip fırtınaya dalar!|Ignores safety for speed!" },
      { id: "balanced", label: "Kurtarma + Güvenli Uçuş Ödülü (Lab 5)|Rescue + Safe Flight Reward (Lab 5)", score: 25, note: "Hem hızlı hem güvenli kurtarma!|Fast and safe cooperative rescue!" }
    ],
    ethics: [
      { id: "none", label: "İnsan denetimi ve gizlilik filtresi yok|No human review or privacy shield", score: 8, note: "Kişisel veriler ve acil durumlar korumasız!|Privacy & emergencies unprotected!" },
      { id: "guard", label: "Gizlilik Kalkanı + İnsan Onayı (Lab 10–11)|Privacy Shield + Human Oversight (Lab 10–11)", score: 25, note: "Adil, şeffaf ve insan denetimli!|Fair, transparent and human-supervised!" }
    ]
  };

  function evalCapstone(picks) {
    var s = (CAPSTONE_PILLARS.sensor.find(function (x) { return x.id === picks.sensor; }) || CAPSTONE_PILLARS.sensor[0]).score;
    var b = (CAPSTONE_PILLARS.brain.find(function (x) { return x.id === picks.brain; }) || CAPSTONE_PILLARS.brain[0]).score;
    var r = (CAPSTONE_PILLARS.reward.find(function (x) { return x.id === picks.reward; }) || CAPSTONE_PILLARS.reward[0]).score;
    var e = (CAPSTONE_PILLARS.ethics.find(function (x) { return x.id === picks.ethics; }) || CAPSTONE_PILLARS.ethics[0]).score;
    var total = s + b + r + e;
    return { total: total, ready: total >= 90 };
  }

  var SWARM_COVER_SVG = "__KODERA_SWARM_COVER_WEBP__";
  var SWARM_BADGE_SVG = "__KODERA_SWARM_BADGE_WEBP__";

  var SWARM_MISSIONS = [
    [
      "Sürü kuralları|Swarm rules",
      "Ayrılma, Hizalanma ve Birlik kaydırıcılarını ayarlayarak 10 adet 3B Koda kurtarma drone'unu uyumlu bir sürüye (%85+) dönüştür!|Tune Separation, Alignment and Cohesion sliders to turn 10 chaotic 3D Koda drones into a harmonious flock (85%+)!",
      "Hiç merkezi lider olmadan 10 drone sadece 3 basit kuralla nasıl birlikte uçabildi?|How did 10 drones fly together smoothly using only 3 simple local rules and no central boss?",
      "Ayrılma, Hizalanma ve Birlik kaydırıcılarını 55–75 aralığına getir ve 3B sürünün hizalanmasını izle!|Set all three Boids sliders around 55–75 and watch the 3D flock synchronize!"
    ],
    [
      "Fırtınadan kaç|Dodge storms",
      "Fırtına Sensörünü aç ve 3B Kaçınma Yarıçapını ayarlayarak tüm drone filosunun kırmızı fırtına kürelerinden 0 çarpışmayla geçmesini sağla!|Turn on the Storm Sensor and tune the 3D Avoidance Radius so the fleet flies with 0 collisions!",
      "Sensör kapalıyken veya kaçınma yarıçapı çok küçükken sürüye ne oldu?|What happened to the swarm when the sensor was off or avoidance radius was too small?",
      "'Fırtına Sensörünü Aç' kutusunu işaretle ve yarıçapı 1.30+ yap.|Enable 'Storm Sensor' and slide avoidance radius to 1.30+."
    ],
    [
      "Kurtarma görevi|Rescue mission",
      "3B Eko-Ada üzerindeki 4 acil kurtarma işaretçisine (beacon) drone filosunu yönlendir ve tüm 4 bölgeyi güvenle tamamla!|Deploy the 3D rescue fleet to reach all 4 glowing distress beacons on the Eco-Island!",
      "Birden fazla drone aynı anda farklı bölgelere gidince kurtarma süresi nasıl değişti?|How did splitting multiple drones across different beacons affect rescue time?",
      "'Kurtarma Filosunu Gönder!' düğmesine bas ve 4 işaretçinin yeşile dönmesini izle!|Press 'Launch Rescue Fleet!' and watch all 4 beacons turn green!"
    ],
    [
      "Kendi AI sistemim|My AI system",
      "12 Haftalık Büyük Final! Sensör, Yapay Beyin, Ödül Kuralı ve Etik Kalkanı parçalarını seçerek %90+ puanlı kendi Akıllı Sistemini kur!|12-Week Capstone! Combine Sensor, AI Brain, Reward Rule and Ethics Shield to build a 90%+ Smart System!",
      "Güçlü bir yapay zekâ sisteminde sadece 'akıllı model' değil neden 'etik ve güvenlik kalkanı' da gerekir?|Why does a great AI system need both a strong model AND an ethics/safety shield?",
      "4 bileşenin her birinde akıllı ve güvenli seçeneği belirleyip 'Sistemi 3B Sına!'ya bas.|Select the smart, safe option in all 4 pillars and press 'Test System in 3D!'."
    ],
    [
      "Sürü boyutu|Swarm size",
      "Aynı adada 2, 8 ve 14 drone boyutlarını deneyerek iş birliği ölçeğinin tarama hızına etkisini keşfet.|Test 2, 8 and 14 drones on the same island to explore how swarm size accelerates area coverage.",
      "Drone sayısını 2'den 12'ye çıkarmak adayı tarama süresini neden çok kısalttı?|Why did growing the fleet from 2 to 12 drones slash island coverage time?",
      "3 farklı sürü boyutu düğmesinin hepsini dene (2, 8, 14).|Try all three swarm sizes (2, 8 and 14 drones)."
    ],
    [
      "Tek vs Sürü|Solo vs Swarm",
      "Yan yana 3B Eko-Ada sahnesinde 'Tek Robot' ile '10'lu İş Birlikçi Sürü'yü yarıştır ve mezuniyet sorusunu çöz!|Race 'Solo Drone' vs '10-Drone Cooperative Swarm' side-by-side in 3D and answer the finale question!",
      "Bir drone arızalandığında tek robotlu sistem mi yoksa sürü zekâsı mı göreve devam edebilir?|If one drone fails, can a solo system or a swarm keep completing the rescue?",
      "'Final Yarışını Başlat'a bas ve mezuniyet sorusunu yanıtla.|Press 'Start Finale Race' and answer the graduation reflection."
    ]
  ];

  var SWARM_QUIZZES = [
    [
      "Sürü zekâsında (Boids) kuşların veya drone'ların çarpışmadan birlikte uçmasını sağlayan 3 temel kural nedir?|What are the 3 core Boids rules that let birds or drones flock without colliding?",
      "Ayrılma (çarpışma önleme), Hizalanma (aynı yön) ve Birlik (gruba yakın kalma)|Separation (avoid collisions), Alignment (match direction) and Cohesion (stay together)",
      "Sadece rastgele dönmek|Only spinning randomly",
      "Tek bir çizgide durmak|Standing still in one spot",
      "Bu 3 basit yerel kural merkezi bir lider olmadan büyüleyici kolektif davranış (emergence) doğurur.|Those 3 simple local rules produce emergent coordinated flocking with no central boss."
    ],
    [
      "Sürü zekâsında 'belirme / kendiliğinden düzen' (emergence) ne demektir?|What does 'emergence' mean in swarm intelligence?",
      "Basit kuralları izleyen çok sayıda ajanın birlikte karmaşık ve akıllı bir düzen oluşturması|Complex, smart collective behaviour arising from many simple agents following local rules",
      "Sadece tek bir dev bilgisayarın her şeyi yönetmesi|One giant boss computer micromanaging every step",
      "Tüm drone'ların kapanması|Turning all drones off",
      "Karınca kolonileri ve kuş sürüleri doğadaki en güzel emergence örnekleridir.|Ant colonies and bird flocks are nature’s classic examples of emergence."
    ],
    [
      "Bir kurtarma görevinde 10'lu drone sürüsünün tek bir robota göre en büyük dayanıklılık avantajı nedir?|What is a 10-drone swarm’s biggest resilience advantage over a single robot in rescue missions?",
      "Bir drone arızalansa bile diğer 9 drone görevi paylaşarak tamamlayabilir.|Even if one drone fails, the remaining 9 continue and complete the mission.",
      "Tek robot her zaman 10 kat daha hızlıdır.|A single robot is always 10x faster.",
      "Sürünün hiç pile ihtiyacı yoktur.|Swarms never need batteries.",
      "Dağıtık (merkeziyetsiz) sürü sistemleri tek nokta arızasına karşı çok dayanıklıdır.|Decentralised swarms avoid single points of failure."
    ],
    [
      "Boids kurallarında 'Ayrılma' (Separation) kuralını 0 yaparsak 3B sürüye ne olur?|What happens if we set the 'Separation' rule to 0 in a 3D swarm?",
      "Drone'lar birbirine çok yaklaşıp üst üste biner ve çarpışır.|Drones crowd together and collide with one another.",
      "Drone'lar mükemmel aralıkla uçar.|Drones maintain perfect spacing.",
      "Fırtınalar kaybolur.|Storms disappear.",
      "Ayrılma kuralı her ajanın kişisel güvenlik mesafesini korur.|Separation maintains safe personal distance between neighbouring agents."
    ],
    [
      "12 haftalık yapay zekâ eğitiminde gördüğümüz 'Gözetimli Öğrenme' (Lab 1) ile 'Gözetimsiz Öğrenme' (Lab 7) arasındaki fark nedir?|What is the difference between Supervised (Lab 1) and Unsupervised Learning (Lab 7)?",
      "Gözetimli öğrenmede etiketli örnekler vardır; gözetimsiz öğrenme etiketsiz veriden gruplar keşfeder.|Supervised uses labeled examples; unsupervised discovers clusters from unlabeled data.",
      "İkisi tamamen aynı şeydir.|They are completely identical.",
      "Gözetimsiz öğrenme yalnızca metin yazar.|Unsupervised learning only writes text.",
      "Etiketlerin varlığı bu iki temel makine öğrenmesi dalını birbirinden ayırır.|The presence or absence of labels defines these two core ML paradigms."
    ],
    [
      "12 haftalık kursta öğrendiğimiz 'Pekiştirmeli Öğrenme' (Lab 5) neyle öğrenir?|How does Reinforcement Learning (Lab 5) learn?",
      "Deneme-yanılma yaparak aldığı ödül ve ceza sinyalleriyle|Through trial-and-error feedback from rewards and penalties",
      "Yalnızca önceden çizilmiş haritaları ezberleyerek|Only by memorising static drawings",
      "Ses frekanslarıyla|Only through audio pitch",
      "RL ajanları doğru ödül tasarımıyla karmaşık hedeflere kendi kendine strateji geliştirir.|RL agents discover strategies through well-aligned reward signals."
    ],
    [
      "Gerçek dünyada akıllı bir kurtarma drone sistemi tasarlarken hangi 4 bileşen birlikte çalışmalıdır?|Which 4 pillars should work together in a real-world smart rescue drone system?",
      "Güvenilir sensörler, iyi eğitilmiş model/beyin, doğru ödül/iş birliği kuralı ve etik/güvenlik denetimi|Reliable sensors, well-trained model, aligned reward/coordination and ethics/safety oversight",
      "Yalnızca parlak LED ışıklar|Only bright LED lights",
      "Sadece rastgele tahminler|Only random guessing",
      "Gerçek yapay zekâ ürünleri veri, model, etkileşim ve güvenlik/etik sütunlarının bütünüdür.|Real AI systems unite data/sensors, models, action policies and safety/ethics."
    ],
    [
      "Bir yapay zekâ sistemi %98 doğru çalışıyor olsa bile neden mutlaka 'insan güvenlik freni' bulunmalıdır?|Even if an AI system is 98% accurate, why must it include a human safety override?",
      "Kalan %2'lik beklenmedik uç durumlarda (fırtına, yanlış algılama) can/mal güvenliğini korumak için|To protect safety during the remaining 2% unexpected edge cases or misreadings",
      "İnsanların canı sıkılmasın diye|Just to keep people busy",
      "Çünkü %98 çok kötü bir puandır|Because 98% is useless",
      "Özellikle gerçek dünya robotik ve sağlık sistemlerinde uç durum güvenliği hayati önem taşır.|In real-world robotics and safety-critical domains, edge-case overrides save lives."
    ],
    [
      "Doğada hangi canlılar sürü zekâsına (swarm intelligence) ilham verir?|Which creatures in nature inspire swarm intelligence algorithms?",
      "Karınca kolonileri, bal arıları ve göç eden kuş sürüleri|Ant colonies, honeybees and flocking birds",
      "Yalnızca kayalar|Only rocks",
      "Tek başına duran ağaçlar|Single stationary trees",
      "Karınca kolonisi optimizasyonu ve kuş sürüsü (Boids) algoritmaları doğadan esinlenmiştir.|Ant Colony Optimization and Boids flocking are directly bio-inspired."
    ],
    [
      "Aşağıdakilerden hangisi 12 haftalık Yapay Zekâ Akademisi'nin en önemli altın ilkesidir?|Which of the following is the golden takeaway of the 12-week AI Academy?",
      "Yapay zekâ sihir değildir; veri, matematik ve insan sorumluluğuyla çalışan güçlü bir araçtır!|AI is not magic — it is a powerful tool built on data, math and human responsibility!",
      "Yapay zekâ her zaman %100 hatasız ve kusursuzdur.|AI is always 100% flawless and infallible.",
      "Yapay zekâyı sadece yetişkin bilim insanları anlayabilir.|Only adult scientists can understand AI.",
      "Veriyi, modeli, sınırları ve etiği anlayan her genç sorumlu bir yapay zekâ mucidi olabilir!|Every learner who understands data, models, limits and ethics can be a responsible AI creator!"
    ],
    [
      "Sürüde 'Birlik' (Cohesion) kuralını aşırı küçük (0) yaparsak ne olur?|What happens if we set 'Cohesion' to 0 in a flock?",
      "Drone'lar bir arada kalamayıp adanın dört bir yanına dağılır.|Drones fail to stay grouped and drift apart across the sky.",
      "Drone'lar tek bir noktaya yapışır.|Drones glue into one single spot.",
      "Hiçbir drone hareket etmez.|No drone moves.",
      "Birlik kuralı komşu ajanları nazikçe sürü merkezine doğru çeker.|Cohesion gently steers neighbours toward their local group center."
    ],
    [
      "Kendi yapay zekâ projeni tasarlarken ilk atman gereken en doğru adım nedir?|What is the smartest first step when designing your own AI project?",
      "Çözmek istediğin gerçek problemi, ihtiyacın olan adil veriyi ve güvenlik sınırlarını netleştirmek|Clearly define the real problem, the fair data needed and the safety boundaries",
      "Veriye hiç bakmadan rastgele kod yazmak|Write random code without checking any data",
      "İnsanların kişisel şifrelerini toplamak|Collect people’s private passwords",
      "İyi problem tanımı, temiz/adil veri ve etik tasarım başarılı her AI projesinin temelidir.|Clear problem framing, clean/fair data and ethical guardrails start every great AI project."
    ]
  ];

  var SWARM_TEACHER_GUIDE = {
    target:
      "Öğrenci, sürü zekâsı (Boids) kurallarını 3B kurtarma drone filosu üzerinde deneyimler ve 12 haftalık tüm AI kavramlarını kendi akıllı sistem tasarımında birleştirir.|Experience 3D Boids swarm rules on a rescue drone fleet and synthesize all 12 weeks of AI concepts in a capstone system.",
    prep:
      "İlk sekmede 3B Eko-Ada üzerindeki 10 drone'un 3 basit kuralla nasıl uyumlu uçtuğunu gösterin; ardından 4. sekmede dönem sonu projesini sınıfla kutlayın!|Showcase the 10-drone 3D Eco-Island flock in Tab 1, then celebrate the 12-week Capstone Builder in Tab 4!",
    hook:
      "Binlerce kuş gökyüzünde bir lider olmadan çarpışmadan nasıl dans eder — ve biz 12 haftada öğrendiklerimizle kendi akıllı kurtarma sistemimizi nasıl kurarız?|How do thousands of birds dance without a leader — and how can we combine all 12 weeks into our own rescue AI?",
    plan: [
      "Sürü kurallarında Ayrılma, Hizalanma ve Birlik kaydırıcılarıyla 3B drone filosunu %85+ uyuma getirin.|Tune Separation, Alignment and Cohesion to hit 85%+ flock harmony.",
      "Fırtınadan kaçta 3B fırtına sensörünü açıp 0 çarpışmayla güvenli uçuşu sağlayın.|Enable the 3D storm sensor for 0-collision flight.",
      "Kurtarma görevinde 4 acil işaretçiyi sürüyle eşzamanlı kurtartın.|Deploy the fleet across all 4 Eco-Island beacons.",
      "Kendi AI sistemim (12. Hafta Finali) sekmesinde 4 sütunu seçip sistemlerini sınıfa sunmalarını sağlayın.|Have teams design and present their 4-pillar Smart System Capstone.",
      "Tek vs Sürü düellosu ve 12 soruluk final testiyle 12 haftalık Kodera AI Lab mezuniyet sertifikasını verin!|Celebrate graduation with Solo vs Swarm duel, the final quiz and certificates!"
    ],
    variable: "Boids kuralları, fırtına sensörü yarıçapı ve sürü boyutu|Boids weights, storm sensor radius and swarm size",
    control: "Aynı 3B Eko-Ada ve aynı 4 acil kurtarma noktası|Same 3D Eco-Island and same 4 rescue beacons",
    rows: ["A · Tek Robot|A · Solo Drone", "B · 10'lu İş Birlikçi Sürü|B · 10-Drone Swarm"],
    cols: ["Kurtarma süresi|Rescue time", "Arıza dayanıklılığı|Resilience", "Ada taraması|Coverage"],
    why: "12 haftalık yolculukta teknik becerilerin (veri, sinir ağı, görü, RL) yanına neden güvenlik ve etik de ekledik?|Why did our 12-week journey pair technical skills with safety and ethics?",
    challenge: "Kendi AI sistemim finalinde %100 tam puan al ve 12 haftalık Kodera AI Lab Mezuniyet Kupasına ulaş!|Score 100% on the My AI System Capstone and celebrate your 12-Week AI Academy graduation!",
    exit: "12 haftada öğrendiğin tüm yapay zekâ dallarından seni en çok heyecanlandıran hangisi oldu ve onunla dünyadaki hangi sorunu çözmek isterdin?|Which AI field from our 12 weeks excited you most, and what real-world problem would you solve with it?",
    answer:
      "Açık uçlu değerlendirme: Öğrencinin seçtiği AI yöntemini (görü, ses, sinir ağı, RL, kümeleme, sürü) somut bir problem ve etik/güvenlik önlemiyle eşleştirmesi beklenir.|Open-ended reflection connecting a learned AI method to a real problem plus a safety/ethics safeguard.",
    pitfall:
      "Sürü zekâsında her ajan diğer bütün ajanları değil, yalnızca yakın komşularını görür; düzen yerel etkileşimlerden kendiliğinden doğar.|Swarm agents only observe nearby neighbours; global order emerges automatically from local rules.",
    lower: "3B adadaki 10 beyaz-altın drone'un fırtına kırmızı kürelerinden nasıl kavis çizerek kaçtığını izletin.|Watch the 10 white-and-gold drones curve gracefully around the red 3D storm domes.",
    upper: "Merkezi kontrol vs dağıtık sürü mimarisinin ölçeklenebilirlik ve hata toleransı farklarını tartıştırın.|Compare centralised control vs decentralised swarm scalability and fault tolerance."
  };

  function swarmInitState() {
    return {
      harmony: 0,
      stormSafe: false,
      rescued: false,
      capstoneScore: 0,
      sizesTried: 0,
      duelDone: false
    };
  }

  window.__KODERA_SWARM__ = {
    BEACONS: BEACONS,
    STORMS: STORMS,
    CAPSTONE_PILLARS: CAPSTONE_PILLARS,
    evalBoidsHarmony: evalBoidsHarmony,
    evalStormSafety: evalStormSafety,
    evalCapstone: evalCapstone,
    SWARM_COVER_SVG: SWARM_COVER_SVG,
    SWARM_BADGE_SVG: SWARM_BADGE_SVG,
    SWARM_MISSIONS: SWARM_MISSIONS,
    SWARM_QUIZZES: SWARM_QUIZZES,
    SWARM_TEACHER_GUIDE: SWARM_TEACHER_GUIDE,
    swarmInitState: swarmInitState
  };
})();
