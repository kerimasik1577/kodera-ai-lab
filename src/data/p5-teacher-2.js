/*
 * Kodera AI Lab — Phase 5A Teacher Curriculum Pack 2 (Labs 3, 4, 5)
 *   [3] Sosyal Medya Algoritması (Social Media Algorithm) — Week 9
 *   [4] Oyun Zekâsı Arenası (Game AI Arena / RL) — Week 6
 *   [5] Yapay Beyin Stüdyosu (Neural Brain Studio) — Week 3
 */
(function (root) {
  const T = (root.__KODERA_P5_TEACHER__ = root.__KODERA_P5_TEACHER__ || {});

  // ---------------------------------------------------------------------------
  // LAB 3 — SOSYAL MEDYA ALGORİTMASI (Social Media Algorithm · Week 9)
  // ---------------------------------------------------------------------------
  T[3] = {
    labIdx: 3,
    slug: "social",
    week: 9,
    lesson: {
      title: "Sosyal Medya Algoritması: Sinyaller, Sıralama ve Filtre Balonu|Social Media Algorithm: Signals, Ranking & Filter Bubbles",
      grade: "5–8",
      totalMin: 80,
      objectives: [
        "Öneri sistemlerinin izleme süresi, beğeni ve geçme gibi etkileşim sinyallerini puanlayarak akışı nasıl sıraladığını açıklamak.|Explain how recommender systems score signals like watch time, likes, and skips to rank a feed.",
        "Filtre balonunun nasıl oluştuğunu ve çeşitlilik (keşif) kuralıyla nasıl kırılabileceğini deneyle göstermek.|Demonstrate how filter bubbles form and how diversity/exploration rules break them.",
        "Aynı kullanıcı davranışının farklı niyetleri temsil edebileceğini eleştirel biçimde değerlendirmek.|Critically evaluate why identical user signals can reflect different real intentions."
      ],
      outcomes: [
        { id: "L3-O1", text: "Etkileşim sinyallerinin (izleme süresi, beğeni, geçme) öneri puanlarını ve sıralamayı nasıl değiştirdiğini açıklar.|Explains how signals (watch time, likes, skips) shift ranking scores and feed order." },
        { id: "L3-O2", text: "Tek yönlü etkileşimlerin filtre balonu oluşturduğunu iki profil karşılaştırmasıyla kanıtlar.|Demonstrates via two-profile comparison how one-sided interactions create filter bubbles." },
        { id: "L3-O3", text: "Uzun izleme veya tekrar izleme gibi davranışların tek bir kesin kullanıcı niyetini göstermediğini yorumlar.|Interprets why long watch time or replays do not prove a single viewer motive." },
        { id: "L3-O4", text: "Çeşitlilik kuralı ekleyerek daha sağlıklı ve dengeli bir öneri akışı tasarlar.|Designs a healthier, balanced recommendation feed by introducing a diversity rule." }
      ],
      prerequisites: [
        "Temel toplama/çıkarma ve sıralama.|Basic addition/subtraction and ordering.",
        "Video akışı ve beğeni/geçme deneyimi.|Everyday familiarity with video feeds."
      ],
      materials: [
        "Kodera AI Lab açık öğrenci cihazları (Reels simülasyonu).|Student devices running Kodera AI Lab (Reels simulation).",
        "A4 Sosyal Medya Algoritması çalışma kâğıdı.|Printed A4 Social Media Algorithm worksheet."
      ],
      concepts: [
        "Öneri sistemi|Recommender system",
        "Etkileşim sinyali|Engagement signal",
        "Sıralama puanı|Ranking score",
        "Filtre balonu|Filter bubble",
        "Çeşitlilik / Keşif oranı|Diversity / Exploration rate",
        "Davranış vs. Niyet|Behaviour vs. Intent"
      ],
      methods: [
        "Etkileşimli akış simülasyonu|Interactive feed simulation",
        "İki profil A/B karşılaştırması|Two-profile A/B comparison",
        "Dijital vatandaşlık tartışması|Digital citizenship discussion"
      ],
      session1: [
        {
          min: 5,
          phase: "Dikkat Çekme & Günlük Hayat Problemi|Hook & Daily-Life Problem",
          teacher: "İki arkadaşın aynı uygulamayı açtığında neden tamamen farklı videolar gördüğünü sorar.|Asks why two friends opening the exact same app see completely different videos.",
          student: "Kendi deneyimlerinden örnek verir; akışın kişiye göre nasıl şekillendiğini tahmin eder.|Shares personal observations and hypothesises how feeds adapt to each viewer."
        },
        {
          min: 5,
          phase: "Ön Bilgileri Etkinleştirme|Activating Prior Knowledge",
          teacher: "3 ön bilgi sorusunu açar; 'Hiç beğenmediğin hâlde neden benzer videolar gelmeye devam eder?' sorusunu vurgular.|Poses 3 prior-knowledge prompts, highlighting why similar clips appear even without hitting Like.",
          student: "İzleme süresi, duraklatma ve tekrar izleme gibi gizli sinyalleri listeler.|Lists implicit signals such as watch time, pausing, and replaying."
        },
        {
          min: 10,
          phase: "Kavram Öğretimi|Concept Instruction",
          teacher: "Sosyal Medya Algoritması laboratuvarını gösterir; bunun gerçek platformların gizli algoritması değil öğretici bir sıralama simülasyonu olduğunu açıklar.|Walks through the Social Media Algorithm lab, noting it is an educational ranking model rather than a platform's secret code.",
          student: "Puan formülündeki ağırlıkları (izleme, beğeni, kaydetme, keşif) inceleyip not alır.|Inspects and notes the ranking weights (watch time, likes, saves, exploration)."
        },
        {
          min: 15,
          phase: "Rehberli Simülasyon (Akış & Filtre Balonu)|Guided Simulation (Feed & Filter Bubble)",
          teacher: "Öğrencilerin önce tek bir konuyu beğenip diğerlerini geçerek filtre balonu oluşturmasını, sonra kural tasarlayıcıda keşif oranını artırmasını yönlendirir.|Guides students to trigger a filter bubble by liking one topic and skipping others, then increase exploration in the rule builder.",
          student: "Akış dağılımını kaydeder, filtre balonunun kaç adımda oluştuğunu ve çeşitlilik kuralının etkisini gözlemler.|Logs topic distribution, sees how fast a bubble forms, and tests diversity rules."
        },
        {
          min: 5,
          phase: "Ara Değerlendirme|Mid-Lesson Check",
          teacher: "'Bir videoyu tarihi okumak için 3 kez izleyen öğrenci o konuyu seviyor mudur?' sorusunu tartışır.|Checks: 'Does replaying a clip 3 times to read a date mean the viewer loves that topic?'",
          student: "Aynı davranışın merak, şaşkınlık, kafa karışıklığı veya bilgi okuma amaçlı olabileceğini belirtir.|Explains that one behaviour can stem from confusion, reading details, or curiosity."
        }
      ],
      session2: [
        {
          min: 5,
          phase: "Tekrar & Bağlantı Kurma|Review & Reconnect",
          teacher: "Öneri puanı, filtre balonu ve davranış-niyet farkını kısaca özetler.|Briefly reviews ranking scores, filter bubbles, and behaviour vs. intent.",
          student: "Filtre balonunun günlük hayattaki bir riskini (tek bakış açısı, zaman kaybı vb.) paylaşır.|Shares one real-world risk of a filter bubble (narrow view, echo chamber, time sink)."
        },
        {
          min: 10,
          phase: "Aşama 3 · Deney Rotası|Phase 3 · Inquiry Trail",
          teacher: "Sosyal Medya Deney Rotası'nı (izlenen saniye 5, 15, 25; puan = saniye + 5; rakipler 8, 14, 18, 24, 28) açtırır.|Opens the Social Media Inquiry Trail (watch time 5, 15, 25 s; score = seconds + 5 vs. 8, 14, 18, 24, 28).",
          student: "5 sn → 1 klip, 15 sn → 3 klip, 25 sn → 5 klip geçtiğini hesaplayıp transfer sorusunu tamamlar.|Computes outranked clips (1 → 3 → 5) and answers the replay-intent transfer prompt."
        },
        {
          min: 15,
          phase: "Aşama 4 · Uygulama (İki Profil, İki Akış)|Phase 4 · Hands-on (Two Profiles, Two Feeds)",
          teacher: "Aşama 4 'İki profil, iki akış' uygulamasında iki ayrı izleyici profilinin nasıl ayrıştığını ve çeşitlilik cezasıyla 4 konunun ikisinde de nasıl görünür kılındığını yönetir.|Runs Phase 4 'Two profiles, two feeds' so students see feeds diverge and then use diversity balancing to surface all 4 topics in both.",
          student: "Sol ve sağ profillerde izleme olayları ekler, çeşitlilik kaydırıcısını dener ve en baskın konu payının düşüşünü kaydeder.|Adds watch events to both profiles, tunes diversity, and records the drop in dominant-topic share."
        },
        {
          min: 5,
          phase: "Sonuçları Tartışma|Results Debrief",
          teacher: "'Sağlıklı bir gençlik eğitim platformu kursan puan kuralına ne eklersin?' sorusunu tartışır.|Leads debrief: 'If you built a youth learning video app, what rule would you add?'",
          student: "Zorunlu konu çeşitliliği, mola hatırlatıcı ve şeffaf 'neden önerildi?' etiketi önerir.|Suggests topic diversity caps, break nudges, and transparent 'why recommended' tags."
        },
        {
          min: 5,
          phase: "Çıkış Bileti & Kısa Test|Exit Ticket & Quick Check",
          teacher: "Çıkış bileti ve Kısa Test'i uygular.|Administers exit ticket and Quick Check.",
          student: "Kendi akışını çeşitlendirmek için uygulayacağı 2 somut adımı yazar ve Kısa Test'i çözer.|Writes 2 concrete steps to diversify their own feed and completes the Quick Check."
        }
      ],
      assessment: "Biçimlendirici: Aşama 3 sıralama hesabı + Aşama 4 iki profilde 4/4 konu görünürlüğü. Özetleyici: Kısa Test (12 soru) ve Sosyal Medya rubriği.|Formative: Phase 3 ranking calculation + Phase 4 4/4 topics in both feeds. Summative: 12-question Quick Check and rubric.",
      differentiation: {
        support: "Puan formülünü (puan = saniye + 5) tablo üzerinde adım adım yazdırın.|Step through the score formula (score = seconds + 5) in a worked table.",
        core: "İki farklı profili önce çeşitlilik=0 ile ayrıştırıp sonra çeşitlilik artırarak karşılaştırttırın.|Diverge two profiles at diversity=0, then compare after increasing diversity.",
        extension: "Öğrencilere kendi 3 ağırlıklı 'Sağlıklı Akış Kuralı' formüllerini oluşturup sınıf arkadaşlarıyla tartışttırın.|Have students draft their own 3-weight 'Healthy Feed Formula' and peer-review it."
      },
      closure: "Ana fikir: Akışımız tarafsız bir dünya aynası değil, tıklama ve izleme sinyallerimize göre hesaplanan kişisel bir sıralamadır; bilinçli kullanım ve çeşitlilik bizim elimizdedir.|Key takeaway: A feed is not a neutral window on the world—it is a personalised ranking driven by signals, and diversity keeps it healthy."
    },
    prep: {
      tech: [
        "Reels simülasyonu video akışı için internet varsa gerçek kısa klipler oynar; çevrimdışı ortamda da yerel kartlar, Aşama 3 ve Aşama 4 tam çalışır.|Reels videos stream if online; offline fallback cards plus Phase 3 & Phase 4 run 100% locally."
      ],
      tools: [
        "Öğrenci cihazları (tercihen kulaklık veya sessiz mod), projektör, A4 çalışma kâğıdı.|Student devices (muted or headphones), projector, printed A4 worksheet."
      ],
      checklist: [
        "Sosyal Medya Algoritması akışı ve kural tasarlayıcı kontrol edildi.|Checked Social Media Algorithm feed and rule designer.",
        "Aşama 4 'İki profil, iki akış' uygulamasında 4 konuyu görünür kılma senaryosu denendi.|Tested Phase 4 'Two profiles, two feeds' 4-topic goal.",
        "A4 çalışma kâğıdı ve ayrı cevap anahtarı hazırlandı.|Prepared A4 worksheet and separate answer key."
      ],
      simulations: [
        "Sosyal Medya Algoritması (Reels Akışı + Kural Tasarlayıcı)|Social Media Algorithm (Reels Feed + Rule Designer)",
        "Aşama 3 Deney Rotası (İzleme süresi ve geçilen klip sayısı)|Phase 3 Inquiry Trail (Watch time & outranked clips)",
        "Aşama 4 Uygulaması: İki Profil, İki Akış|Phase 4 Practice: Two Profiles, Two Feeds"
      ],
      seating: "Eşli masa düzeni; iki farklı profili yan yana karşılaştırmaya uygun.|Paired desks ideal for side-by-side profile comparison.",
      grouping: {
        individual: "Her öğrenci kendi etkileşim profiliyle filtre balonunu test eder.|Each student tests filter bubbles with their own interaction pattern.",
        group: "İki öğrenci farklı ilgi alanları seçerek (ör. Spor vs. Bilim) 10 adım sonra akışlarını karşılaştırır.|Pairs pick contrasting interests (e.g., Sports vs. Science) and compare feeds after 10 steps."
      },
      troubleshooting: [
        { issue: "Okul ağı harici video URL'lerini engelliyor.|School firewall blocks external video streams.", fix: "Yerel kart görünümü, Aşama 3 ve Aşama 4 simülasyonu internet olmadan tüm puan ve çeşitlilik hesaplarını eksiksiz çalıştırır.|Local cards plus Phase 3 & Phase 4 run all scoring and diversity logic offline." },
        { issue: "Öğrenci 'Gerçek TikTok/Instagram da tam bu formülü mü kullanıyor?' diye soruyor.|Student asks if real platforms use this exact formula.", fix: "Bunun temel ilkeyi gösteren öğretici bir model olduğunu; gerçek sistemlerin yüzlerce sinyalle çalışan çok daha karmaşık modeller olduğunu belirtin.|Clarify this is a transparent teaching model; real platforms combine hundreds of signals at huge scale." }
      ],
      offline: "Bilgisayarsız 'Sınıf Akış Masası': 4 farklı konudan (Bilim, Spor, Müzik, Doğa) 3'er video kartı hazırlayın (12 kart). İki gönüllü izleyiciye kartları gösterin: uzun izleme +4, kısa +1, geçme −1 puan. Tahtada her tur en yüksek puanlı konunun yeni kartını öne koyun ve 5 turda iki izleyicinin tamamen farklı 'balonlara' nasıl girdiğini görün.|Unplugged 'Classroom Feed Table': Prepare 12 video cards across 4 topics (Science, Sports, Music, Nature). Score long watch +4, short +1, skip −1 for two volunteers; deal highest-scoring topics next and watch two distinct bubbles emerge in 5 rounds."
    },
    questions: [
      {
        id: "L3-Q1", cat: "prior", bloom: "Hatırlama|Remember",
        step: "1. Ders · 5 dk Ön Bilgi|Session 1 · 5 min Prior Knowledge",
        q: "Bir video platformunda beğeni tuşuna hiç basmasan bile algoritma senin hakkında hangi davranış sinyallerini toplayabilir?|Even if you never press Like on a video app, what behavioural signals can the algorithm still collect?",
        expected: "Videoyu kaç saniye izlediğin, hızla geçmen, tekrar oynatman, duraklatman, yorumları açman veya kaydetmen gibi sinyalleri toplar.|Watch duration, fast skips, replays, pauses, opening comments, or saving the video.",
        alternatives: ["İzleme süresi, geçme hızı ve tekrar izleme.|Watch time, skip speed, and replays.", "Ne kadar süre ekranda kaldığı ve kaydetme/paylaşma.|Dwell time plus saves and shares."],
        incomplete: "Beğenmediğim için hiçbir bilgi toplayamaz.|If I don't like it, it collects nothing.",
        prompt: "Bir videoyu 2 saniyede geçmek ile sonuna kadar iki kez izlemek arasında sistem sence fark görür mü?|Does the system see a difference between skipping at 2 seconds vs. watching twice to the end?",
        pedagogy: "Örtük etkileşim sinyallerini (implicit feedback) fark ettirir.|Highlights implicit feedback signals."
      },
      {
        id: "L3-Q2", cat: "prior", bloom: "Anlama|Understand",
        step: "1. Ders · 5 dk Dikkat Çekme|Session 1 · 5 min Hook",
        q: "İki arkadaş aynı gün aynı video uygulamasını açtığında neden neredeyse hiç ortak video görmeyebilir?|Why might two friends opening the exact same video app on the same day see almost no overlapping videos?",
        expected: "Her kullanıcının geçmiş izleme, beğeni ve geçme sinyalleri farklı olduğu için algoritma ikisine farklı puanlarla kişiselleştirilmiş sıralama sunar.|Each user's past watches, likes, and skips differ, so the algorithm ranks clips differently for each profile.",
        alternatives: ["Algoritma herkesin ilgi puanını ayrı hesapladığı için.|Because the algorithm computes separate interest scores per user.", "İlk seçtikleri videolar akışı farklı konulara yönlendirmiştir.|Their early choices steered their feeds toward different topics."],
        incomplete: "Telefonlarının markası farklı olduğu için.|Because their phone brands differ.",
        prompt: "Aşama 4'te Sol profil 0. konuyu, Sağ profil 1. konuyu izlediğinde iki akış birbirine benzedi mi?|In Phase 4, when Left watched topic 0 and Right watched topic 1, did the two feeds look alike?",
        pedagogy: "Kişiselleştirmenin 'herkesin aynı şeyi görmediği' gerçeğini ortaya koyar.|Reveals that personalisation means everyone sees a different slice."
      },
      {
        id: "L3-Q3", cat: "prior", bloom: "Anlama|Understand",
        step: "1. Ders · 10 dk Kavram Öğretimi|Session 1 · 10 min Concept Instruction",
        q: "'Filtre balonu' benzetmesi sence neden 'balon' kelimesiyle anlatılır?|Why do you think the 'filter bubble' metaphor uses the word 'bubble'?",
        expected: "Kişiyi yalnız kendi beğendiği veya sık izlediği dar bir içerik dünyasının içine kapatıp diğer konulardan uzaklaştırdığı için.|Because it encloses a person in a narrow bubble of familiar topics while filtering out other perspectives.",
        alternatives: ["Hep benzer videoların içinde kalıp dışarıdaki yeni konuları göremediğimiz için.|Because we stay inside similar clips and stop seeing new topics.", "Dış dünyadaki çeşitliliği daralttığı için.|Because it narrows outside variety."],
        incomplete: "Videolar baloncuk şeklinde göründüğü için.|Because videos look like bubbles.",
        prompt: "Sadece tek bir haber veya tek bir hobi türünü görüyorsan başka nelerin var olduğunu fark edebilir misin?|If you only ever see one hobby or viewpoint, can you notice what else exists?",
        pedagogy: "Soyut terimi akılda kalıcı bir metaforla bağlar.|Connects the term to an intuitive metaphor."
      },
      {
        id: "L3-Q4", cat: "explore", bloom: "Uygulama|Apply",
        step: "1. Ders · 15 dk Rehberli Simülasyon|Session 1 · 15 min Guided Simulation",
        q: "Simülasyonda 5 spor videosunu izleyip 3 bilim videosunu hemen geçtiğinde sonraki önerilerde ne oldu?|In the simulation, when you watched 5 sports clips and quickly skipped 3 science clips, what happened to the next recommendations?",
        expected: "Spor konusunun puanı yükseldi, bilim düştü; sonraki akış ağırlıklı olarak spor videolarıyla doldu.|Sports gained high score while science dropped, filling subsequent recommendations with sports.",
        alternatives: ["Neredeyse hep spor videoları gelmeye başladı.|Almost all upcoming clips became sports.", "Bilim videoları akıştan kayboldu.|Science clips faded out of the feed."],
        incomplete: "Rastgele videolar geldi.|Random videos appeared.",
        prompt: "Kural panelindeki konu puanlarına bak: hangi konu öne geçti?|Check topic scores in the rule panel: which topic surged ahead?",
        pedagogy: "Geri besleme döngüsünü (feedback loop) doğrudan deneyimletir.|Lets learners experience the feedback loop firsthand."
      },
      {
        id: "L3-Q5", cat: "explore", bloom: "Uygulama|Apply",
        step: "1. Ders · 15 dk Rehberli Simülasyon|Session 1 · 15 min Guided Simulation",
        q: "Kural tasarlayıcıda keşif (çeşitlilik) oranını %0'a çektiğinde akış nasıl değişti?|How did the feed change when you set the exploration (diversity) rate to 0% in the rule designer?",
        expected: "Sistem yeni veya az izlenen konuları hiç denemeyi bıraktı ve akış hızla tek konulu filtre balonuna kilitlendi.|The system stopped testing unfamiliar topics and locked quickly into a single-topic bubble.",
        alternatives: ["Sadece en yüksek puanlı tek konu tekrarlandı.|Only the top-scoring topic repeated.", "Yeni ilgi alanları keşfetme şansı sıfırlandı.|Chance to discover new topics dropped to zero."],
        incomplete: "Akış daha renkli oldu.|The feed became more diverse.",
        prompt: "Çeşitlilik sıfırken 12 öneri içinde kaç farklı konu göründü?|With diversity at zero, how many distinct topics appeared across 12 slots?",
        pedagogy: "Keşif–sömürü (exploration vs. exploitation) dengesini somutlaştırır.|Illustrates exploration vs. exploitation."
      },
      {
        id: "L3-Q6", cat: "explore", bloom: "Uygulama|Apply",
        step: "2. Ders · 15 dk Aşama 4 Uygulama|Session 2 · 15 min Phase 4 Practice",
        q: "Aşama 4 'İki profil, iki akış' uygulamasında çeşitlilik ayarını artırdığında her iki profilde de en baskın konunun payı nasıl değişti?|In Phase 4 'Two profiles, two feeds', how did increasing diversity change the dominant topic share in both feeds?",
        expected: "Aynı konunun art arda seçilmesine ceza uygulandığı için baskın konunun yüzdesi düştü ve dört konunun tamamı akışta yer aldı.|Penalising repeated picks lowered the top topic's share and allowed all four topics to appear.",
        alternatives: ["Tek konunun payı azaldı, 4/4 konu görünür oldu.|Dominant share fell and 4/4 topics became visible.", "İki akış da daha dengeli dağıldı.|Both feeds became more balanced."],
        incomplete: "Hiçbir şey değişmedi.|Nothing changed.",
        prompt: "Çeşitlilik 0 iken ve çeşitlilik 3 iken 'Farklı konu' ve 'Baskın pay' rakamlarını karşılaştır.|Compare 'Unique topics' and 'Top share' at diversity 0 vs. diversity 3.",
        pedagogy: "Sıralama cezasının (diversity penalty) matematiksel etkisini gösterir.|Demonstrates the mathematical effect of a diversity penalty."
      },
      {
        id: "L3-Q7", cat: "analyze", bloom: "Analiz|Analyze",
        step: "2. Ders · 10 dk Deney Rotası|Session 2 · 10 min Inquiry Trail",
        q: "Deney Rotası'nda izleme süresi 5 sn'den 25 sn'ye çıkınca geçilen klip sayısı 1'den 5'e çıktı. Bu bize izleyicinin videoyu kesinlikle sevdiğini kanıtlar mı?|In the Inquiry Trail, raising watch time from 5 s to 25 s increased outranked clips from 1 to 5. Does that prove the viewer loved the clip?",
        expected: "Hayır; yalnızca sıralama puanının arttığını gösterir. İzleyici videoyu beğenmiş de olabilir, sinirlenmiş, şaşırmış veya ekrandaki bir yazıyı okumaya çalışmış da olabilir.|No; it only shows the ranking score rose. The viewer could have liked it, felt annoyed, paused to read text, or left the screen open.",
        alternatives: ["Kanıtlamaz; uzun izleme farklı amaçlarla gerçekleşebilir.|It does not prove liking; long watch time has multiple motives.", "Algoritma sadece süreyi görür, duyguyu bilmez.|The algorithm only sees seconds, not feelings."],
        incomplete: "Evet, 25 saniye izlediyse kesin sevmiştir.|Yes, watching 25 seconds proves they loved it.",
        prompt: "Hiç beğenmediğin ama şaşkınlıktan sonuna kadar izlediğin bir video oldu mu?|Have you ever watched a clip to the end out of disbelief even though you disliked it?",
        pedagogy: "Ölçülen vekil sinyal (proxy) ile gerçek insan niyeti arasındaki uçurumu netleştirir.|Clarifies the gap between proxy metrics and true human intent."
      },
      {
        id: "L3-Q8", cat: "analyze", bloom: "Analiz|Analyze",
        step: "1. Ders · 5 dk Ara Değerlendirme|Session 1 · 5 min Mid-Check",
        q: "Bir klibin yüksek kaydetme puanı nedeniyle 1. sıraya çıktığını düşünelim. Kullanıcılar o konuyu artık kaydetmez ve geçerse ne olur?|Suppose a clip ranked #1 due to high saves. What should happen if viewers stop saving and start skipping that topic?",
        expected: "Zamanla o konunun puanı düşer ve kullanıcıların yeni etkileşim verdiği başka konular üst sıralara çıkar.|Over time its score drops and topics receiving fresh engagement climb to the top.",
        alternatives: ["Sıralama dinamiktir; davranış değişince öneriler de değişir.|Ranking is dynamic; changing behaviour shifts recommendations.", "Başka konular daha yüksek puan alıp öne geçer.|Other topics outscore it and take over."],
        incomplete: "1. sıraya bir kez çıktıysa hep orada kalır.|Once it hits #1 it stays there forever.",
        prompt: "Simülasyonda farklı bir konuyu art arda beğenince önceki konu ne oldu?|In the simulation, when you started liking a new topic, what happened to the old one?",
        pedagogy: "Öneri sistemlerinin statik değil dinamik geri besleme modelleri olduğunu gösterir.|Shows recommenders are dynamic feedback loops."
      },
      {
        id: "L3-Q9", cat: "analyze", bloom: "Değerlendirme|Evaluate",
        step: "2. Ders · 5 dk Tartışma|Session 2 · 5 min Debrief",
        q: "Bir arkadaşın 'Benim akışımda hep aynı tartışma çıkıyor, demek ki dünyadaki herkes bunu konuşuyor' diyor. Bu düşüncedeki yanılgı nedir?|A friend says, 'My feed always shows this topic, so everyone in the world must be talking about it.' What is the misconception?",
        expected: "Kişiselleştirilmiş kendi filtre balonunu tüm dünyanın ortak gündemi sanıyor; başka kullanıcılar bambaşka akışlar görüyor olabilir.|They mistake their personalised filter bubble for everyone's reality; other users see completely different feeds.",
        alternatives: ["Kendi akışının herkese aynı gösterildiğini varsayıyor.|They assume everyone gets the same feed.", "Filtre balonu yüzünden yalnızca kendi etkileşim verdiği konuyu görüyor.|The filter bubble amplifies only what they interacted with."],
        incomplete: "Gerçekten herkes onu konuşuyordur.|Everyone probably is talking about it.",
        prompt: "İki farklı profil deneyi bu iddiayı nasıl çürütür?|How does our two-profile experiment disprove that claim?",
        pedagogy: "Sosyal medyada algı yanılmasına karşı eleştirel medya okuryazarlığı sağlar.|Builds critical media literacy against personalisation bias."
      },
      {
        id: "L3-Q10", cat: "transfer", bloom: "Uygulama|Apply",
        step: "2. Ders · 5 dk Tartışma|Session 2 · 5 min Debrief",
        q: "Akışı sadece oyun videolarıyla dolan bir öğrenci, bilim ve müzik içerikleri de görmek istiyor. En etkili iki adım nedir?|A learner whose feed is filled with gaming clips wants to see science and music too. What are the two most effective actions?",
        expected: "Bilim ve müzik içeriklerini arayıp bilinçli izleyerek pozitif sinyal vermek ve ilgilenmediği tekrar eden oyun videolarını geçmek / 'ilgilenmiyorum' işaretlemek.|Actively search and watch science/music clips to send positive signals, and skip or mark 'Not interested' on repetitive game clips.",
        alternatives: ["Farklı konularda arama yapıp kaydetmek ve tek konuyu uzun izlememek.|Search/save diverse topics and stop dwelling on one topic.", "Beğeni ve izleme alışkanlığını bilinçli değiştirerek yeni sinyaller üretmek.|Intentionally reshape watch and like signals."],
        incomplete: "Uygulamayı silip aynı hesapla tekrar açmak.|Reinstall the app with the same account.",
        prompt: "Hesabın geçmişi sunucuda duruyorsa uygulamayı silip açmak sinyalleri değiştirir mi?|If account history stays on the account, does reinstalling change the signals?",
        pedagogy: "Öğrencilere kendi dijital akışlarını yönetme öz-yeterliliği kazandırır.|Empowers students to steer their own feeds."
      },
      {
        id: "L3-Q11", cat: "transfer", bloom: "Değerlendirme|Evaluate",
        step: "2. Ders · 5 dk Çıkış Bileti|Session 2 · 5 min Exit Ticket",
        q: "Bir platform yalnızca 'ekranda kalma süresini en çok artıran' videoları öne çıkarırsa kullanıcılar için hangi risk doğabilir?|What risk arises if a platform optimises purely for maximum screen time?",
        expected: "Öfke, korku, abartılı iddia veya bağımlılık yapan tek tip içerikler öne çıkabilir; güvenilir bilgi ve sağlıklı zaman kullanımı zarar görebilir.|Sensational, clickbait, or narrow repetitive clips may dominate, harming well-being and balanced information.",
        alternatives: ["Filtre balonu derinleşir ve kullanıcı zamanını fark etmeden tüketir.|Filter bubbles deepen and users lose track of time.", "Doğru bilgi yerine dikkat çekici/abartılı videolar ödüllendirilir.|Attention-grabbing clips get rewarded over accurate ones."],
        incomplete: "Hiçbir risk doğmaz, kullanıcı ne istiyorsa onu izler.|No risk at all; users just watch what they want.",
        prompt: "Dikkat çekici bir başlık her zaman faydalı ve doğru bir video mudur?|Is a catchy clickbait title always helpful and true?",
        pedagogy: "Optimizasyon hedefinin (ekran süresi) toplumsal yan etkilerini sorgulatır.|Encourages critical reflection on optimisation goals."
      },
      {
        id: "L3-Q12", cat: "transfer", bloom: "Yaratma|Create",
        step: "2. Ders · 5 dk Çıkış Bileti|Session 2 · 5 min Exit Ticket",
        q: "Ortaokul öğrencileri için sağlıklı bir eğitim video uygulaması tasarlıyorsun. Öneri algoritmana hangi 3 kuralı yazarsın?|You are designing a healthy educational video platform for middle schoolers. Write 3 rules for its recommender.",
        expected: "1) Her 5 videoda en az 2 farklı konuya yer veren çeşitlilik kuralı, 2) Öğrenme hedefine uygun içeriklere öncelik, 3) 'Neden önerildi?' açıklaması ve mola uyarısı.|1) Diversity rule ensuring ≥2 topics per 5 clips, 2) Priority for learning goals, 3) Transparent 'Why recommended?' labels and break reminders.",
        alternatives: ["Konu çeşitliliği sınırı, şeffaf ayarlar ve ekran süresi hatırlatıcısı.|Topic caps, user controls, and screen-time reminders.", "Çeşitlilik puanı + kullanıcı tarafından ayarlanabilen konu ağırlıkları.|Diversity bonus + user-editable topic weights."],
        incomplete: "Sadece en çok izlenen videoları gösteririm.|Only show the most-watched videos.",
        prompt: "Kullanıcıya kendi akışındaki keşif oranını ayarlama düğmesi versen nasıl bir fayda sağlar?|How would giving users their own exploration slider help?",
        pedagogy: "İnsan odaklı ve şeffaf algoritma tasarımı becerisini geliştirir.|Fosters human-centred, transparent algorithm design."
      }
    ],
    misconceptions: [
      {
        id: "L3-M1",
        belief: "Öneri algoritması kullanıcının gerçek niyetini ve duygusunu bilir.|The recommender algorithm knows the user's real intent and feelings.",
        cause: "Akışın bazen çok isabetli tahminler yapması.|Occasional eerily accurate suggestions.",
        truth: "Algoritma duyguları okuyamaz; yalnızca izleme süresi, tıklama ve geçme gibi sayısal davranış sinyallerinden tahmin yürütür.|It cannot read minds; it only infers from numeric behavioural proxies like watch time, clicks, and skips.",
        probe: "Bir videoyu üzerindeki yazıyı okumak için tekrar izleyen öğrenciyi algoritma 'hayran' sanabilir mi?|Could the algorithm mistake someone replaying a clip to read text for a big fan?",
        fix: "Aşama 3 Deney Rotası transfer sorusunu ve sinyal tablosunu sınıfta tartışın.|Discuss the Phase 3 replay transfer prompt and signal table."
      },
      {
        id: "L3-M2",
        belief: "Beğeni tuşuna basmazsam akışım değişmez.|If I never hit Like, my feed won't change.",
        cause: "Sadece açık butonların (Beğen/Abone ol) veri ürettiğini sanma.|Thinking only explicit buttons send signals.",
        truth: "İzleme süresi, duraklatma, tekrar oynatma ve hemen geçme gibi örtük sinyaller çoğu öneri sisteminde beğeniden bile güçlüdür.|Implicit signals like watch time, replays, and quick skips often weigh even more than likes.",
        probe: "Hiç beğenmeden 5 kedi videosunu sonuna kadar izlersen akışın nasıl değişir?|If you watch 5 cat videos fully without liking, what happens to your feed?",
        fix: "Aşama 4 'İki profil, iki akış' uygulamasında beğeni olmadan yalnızca izleme süresiyle akışın nasıl değiştiğini deneyin.|Test feed shifts using only watch time (no likes) in Phase 4."
      },
      {
        id: "L3-M3",
        belief: "Akışımda sürekli çıkan haber veya konu herkesin akışında da aynı şekilde çıkar.|What dominates my feed must be what everyone else sees too.",
        cause: "Kişiselleştirme etkisinin görünmez olması.|Invisibility of personalisation.",
        truth: "Her hesap kendi etkileşim geçmişine göre farklı bir sıralama görür; aynı uygulamada iki kişi bambaşka gündemler yaşayabilir.|Each account receives its own ranking; two people on the same app can see entirely different worlds.",
        probe: "Yanındaki arkadaşınla aynı uygulamayı açsan aynı 10 videoyu mu görürsün?|Would you and a classmate see the exact same top 10 clips?",
        fix: "Aşama 4'te Sol ve Sağ profillere farklı ilk 2 izleme verip oluşan 12'lik sıralamaları kıyaslayın.|Give Left and Right profiles different initial watches in Phase 4 and compare their 12-slot feeds."
      },
      {
        id: "L3-M4",
        belief: "Filtre balonu sonsuza dek kalıcıdır, kullanıcı değiştiremez.|A filter bubble is permanent and users cannot change it.",
        cause: "Tek tip akışa alıştıktan sonra çaresizlik hissi.|Feeling passive inside a repetitive feed.",
        truth: "Kullanıcı yeni konuları arayıp izleyerek ve ilgilenmediği içerikleri geçerek sinyalleri değiştirebilir; platformlar da çeşitlilik kurallarıyla balonu kırabilir.|Users can shift signals by seeking new topics and skipping repetitive ones, and platforms can add diversity rules.",
        probe: "Çeşitlilik ayarını artırdığımızda veya farklı konular izlediğimizde akış açıldı mı?|Did raising diversity or watching new topics open up the feed?",
        fix: "Sosyal Medya Algoritması'nda önce balon oluşturup sonra çeşitlilik ve yeni beğenilerle balonu kırın.|Build a bubble then deliberately break it using diversity and new topics."
      },
      {
        id: "L3-M5",
        belief: "Bu laboratuvardaki simülasyon gerçek sosyal medya şirketlerinin gizli kodudur.|This lab runs real social media companies' secret algorithm.",
        cause: "Benzer arayüz tasarımı (Reels görünümü).|Familiar Reels-style UI.",
        truth: "Bu, öneri mantığını şeffaf biçimde öğretmek için hazırlanmış basitleştirilmiş bir sınıf simülasyonudur; gerçek platformlar çok daha fazla sinyal ve derin ağ kullanır.|This is a transparent classroom model teaching core mechanics; real platforms use far larger multi-signal models.",
        probe: "Gerçek bir platformun algoritması bu 4 ağırlıkla sınırlı olabilir mi?|Could a real global platform rely on only 4 simple weights?",
        fix: "Simülasyon altındaki şeffaf puanlama kartını ve pedagojik uyarıyı birlikte inceleyin.|Review the transparent scoring explainer and educational disclaimer under the simulator."
      }
    ]
  };

  // ---------------------------------------------------------------------------
  // LAB 4 — OYUN ZEKÂSI ARENASI (Game AI Arena · Week 6)
  // ---------------------------------------------------------------------------
  T[4] = {
    labIdx: 4,
    slug: "rl",
    week: 6,
    lesson: {
      title: "Oyun Zekâsı Arenası: Ödül, Keşif ve Pekiştirmeli Öğrenme|Game AI Arena: Rewards, Exploration & Reinforcement Learning",
      grade: "5–8",
      totalMin: 80,
      objectives: [
        "Pekiştirmeli öğrenmede ajanın etiketli örnek yerine deneme-yanılma ve ödül/ceza sinyalleriyle nasıl öğrendiğini açıklamak.|Explain how an RL agent learns through trial, error, and reward/penalty signals rather than labelled examples.",
        "Keşif oranı (ε) ve indirim faktörünün (γ) öğrenilen politikaya etkisini deneyle göstermek.|Demonstrate how exploration rate (ε) and discount factor (γ) shape the learned policy.",
        "Ödül hilesi (reward hacking) durumunda yüksek toplam puan ile gerçek görev başarısını ayırt etmek.|Distinguish high total reward from true mission success when reward hacking occurs."
      ],
      outcomes: [
        { id: "L4-O1", text: "Pekiştirmeli öğrenmenin temel döngüsünü (durum → eylem → ödül → Q güncellemesi) açıklar.|Explains the RL loop (state → action → reward → Q-value update)." },
        { id: "L4-O2", text: "Keşif oranı (ε) ile sömürü arasındaki dengeyi deney sonuçlarıyla yorumlar.|Interprets the exploration (ε) vs. exploitation trade-off from trial results." },
        { id: "L4-O3", text: "Ödül hilesini (tekrarlı yıldız tuzağı) tanır ve toplam puan ile gerçek hedef başarısını ayırır.|Identifies reward hacking (repeatable star loop) and separates total score from goal success." },
        { id: "L4-O4", text: "Ajanın güvenli ve hedefe odaklı davranması için dengeli ödül-ceza kuralı tasarlar.|Designs balanced reward-penalty rules so an agent reaches the goal safely." }
      ],
      prerequisites: [
        "Pozitif ve negatif tam sayılarla toplama (+50, −30, −1).|Adding positive and negative integers (+50, −30, −1).",
        "Izgara (koordinat) üzerinde yön takibi (↑ → ↓ ←).|Navigating directions on a grid."
      ],
      materials: [
        "Kodera AI Lab açık öğrenci cihazları (3B WebGL Oyun Zekâsı Arenası).|Student devices running Kodera AI Lab (3D WebGL Game AI Arena).",
        "A4 Oyun Zekâsı Arenası çalışma kâğıdı.|Printed A4 Game AI Arena worksheet."
      ],
      concepts: [
        "Pekiştirmeli öğrenme (RL)|Reinforcement learning (RL)",
        "Ajan ve çevre|Agent & environment",
        "Ödül ve ceza|Reward & penalty",
        "Keşif oranı (ε / Epsilon)|Exploration rate (ε)",
        "Gelecek önemi (γ / Gamma)|Discount factor (γ)",
        "Ödül hilesi (Reward hacking)|Reward hacking"
      ],
      methods: [
        "3B Q-Learning simülasyonu ve canlı ok haritası inceleme|3D Q-Learning simulation & live policy-arrow inspection",
        "Ödül tasarımı deneyi (Ajan A vs. Ajan B)|Reward-design experiment (Agent A vs. Agent B)",
        "Tartışma ve transfer senaryoları|Debrief and transfer scenarios"
      ],
      session1: [
        {
          min: 5,
          phase: "Dikkat Çekme & Günlük Hayat Problemi|Hook & Daily-Life Problem",
          teacher: "Bir ev temizlik robotuna 'her toz parçası için +10 puan' verilirse robotun toz döküp tekrar süpürerek sonsuz puan toplayabileceğini anlatır.|Presents a cleaning robot given '+10 per dust speck' that dumps dust just to vacuum it again for endless points.",
          student: "Robotun neden böyle davrandığını ve kuralların nasıl düzeltilebileceğini tartışır.|Debates why the robot behaved that way and how to fix its reward rule."
        },
        {
          min: 5,
          phase: "Ön Bilgileri Etkinleştirme|Activating Prior Knowledge",
          teacher: "Gözetimli öğrenme (etiketli veri) ile deneme-yanılma (ödül/ceza) farkını 3 ön bilgi sorusuyla açar.|Uses 3 prior-knowledge prompts to contrast labelled supervised learning with trial-and-error rewards.",
          student: "Yeni bir video oyununu kurallarını okumadan nasıl öğrendiğini örnek vererek açıklar.|Shares how they learn a new video game by trying moves and watching scores."
        },
        {
          min: 10,
          phase: "Kavram Öğretimi|Concept Instruction",
          teacher: "3B Oyun Zekâsı Arenası'nda Q-tablosu oklarını, eğitim turlarını, öğrenme eğrisini ve keşif (ε) / gelecek önemi (γ) kaydırıcılarını tanıtır.|Introduces 3D Game AI Arena policy arrows, training episodes, learning curve, and ε / γ sliders.",
          student: "Eğitim öncesi rastgele hareket ile 40 tur sonrası oluşan yeşil ok yolunu karşılaştırır.|Compares random initial wandering with the learned green arrow path after 40 episodes."
        },
        {
          min: 15,
          phase: "Rehberli Simülasyon (Eğitim & Keşif)|Guided Simulation (Training & Exploration)",
          teacher: "Öğrencilerin Başlangıç Labirenti'nde ajanı eğitmesini, ardından Keşif Oranı sekmesinde çok düşük (%5) vs. dengeli (%25) keşfi karşılaştırmasını yönlendirir.|Guides learners to train in the Starter Maze, then compare low (5%) vs. balanced (25%) exploration in the Exploration tab.",
          student: "Eğitim turlarını çalıştırır, öğrenme eğrisini okur ve keşif düşükken duvar arkasındaki büyük hedefin nasıl kaçırıldığını gözlemler.|Runs training episodes, reads the learning curve, and observes how low exploration misses the hidden high reward."
        },
        {
          min: 5,
          phase: "Ara Değerlendirme|Mid-Lesson Check",
          teacher: "Öğrencilere 'Öğrenilen yol hazır bir animasyon mu, yoksa her karede güncellenen Q değerlerinden mi çıktı?' sorusunu yöneltir.|Checks: 'Is the agent's path a pre-recorded animation or computed from updated Q-values per tile?'",
          student: "Ödül veya harita değiştiğinde okların ve rotanın da değiştiğini kanıt göstererek yanıtlar.|Answers using evidence that changing rewards or walls changes the arrows and route."
        }
      ],
      session2: [
        {
          min: 5,
          phase: "Tekrar & Bağlantı Kurma|Review & Reconnect",
          teacher: "Keşif (ε), gelecek önemi (γ) ve ödül tasarımının ajanın kararlarını nasıl şekillendirdiğini özetler.|Recaps how ε, γ, and rewards shape agent behaviour.",
          student: "Yüksek puan ile hedefe ulaşma arasındaki farkı bir örnekle hatırlatır.|Recalls an example where high points do not equal reaching the goal."
        },
        {
          min: 10,
          phase: "Aşama 3 · Deney Rotası|Phase 3 · Inquiry Trail",
          teacher: "Oyun Zekâsı Deney Rotası'nı (yıldız puanı 1, 3, 5; 4 toplama vs. 10 puanlık bayrak) açtırır.|Opens the RL Inquiry Trail (star points 1, 3, 5 × 4 pickups vs. 10-point flag).",
          student: "Yıldız rotası puanının 4 → 12 → 20 olduğunu hesaplar; puan 3'ü geçtiğinde yıldızın bayrağı nasıl bastırdığını kanıtlar.|Calculates star route totals (4 → 12 → 20) and proves how repeatable stars overpower the 10-point flag."
        },
        {
          min: 15,
          phase: "Aşama 4 · Uygulama (Puan Tuzağından Kaç)|Phase 4 · Hands-on (Escape the Reward Trap)",
          teacher: "Aşama 4 'Puan tuzağından kaç' uygulamasında Ajan A (tekrarlı yıldız +8, döngüde sıkışır) ile Ajan B'yi karşılaştırır.|Runs Phase 4 'Escape the reward trap', comparing looping Agent A (repeatable +8 stars) against learner-designed Agent B.",
          student: "Ajan B için tekrarlanabilir yıldızı kapatır (veya yıldız puanını dengeler), keşif oranını ayarlar ve Ajan B'nin tehlikeye basmadan bayrağa ulaşmasını sağlar.|Disables repeatable stars (or rebalances star points) and tunes exploration so Agent B reaches the flag without hazards."
        },
        {
          min: 5,
          phase: "Sonuçları Tartışma|Results Debrief",
          teacher: "'Ajan A daha yüksek puan topladığı hâlde neden başarısız sayıldı?' sorusunu tartışır.|Debates: 'Why did Agent A fail despite collecting a higher total reward?'",
          student: "Toplam ödülün tasarımcının yazdığı puana bağlı olduğunu, gerçek başarının görevi tamamlamak olduğunu savunur.|Argues that total reward reflects whatever points were coded, whereas true success means completing the task."
        },
        {
          min: 5,
          phase: "Çıkış Bileti & Kısa Test|Exit Ticket & Quick Check",
          teacher: "Çalışma kâğıdı çıkış bileti ve Kısa Test'i başlatır.|Administers exit ticket and Quick Check.",
          student: "Depo robotu için dengeli ödül-ceza tablosu önerir ve Kısa Test'i tamamlar.|Proposes a balanced warehouse robot reward table and completes the Quick Check."
        }
      ],
      assessment: "Biçimlendirici: Aşama 3 ödül eşiği hesabı + Aşama 4 Ajan B güvenli bayrak başarısı. Özetleyici: Kısa Test (12 soru) ve Oyun Zekâsı rubriği.|Formative: Phase 3 reward calculation + Phase 4 safe Agent B goal success. Summative: 12-question Quick Check and RL rubric.",
      differentiation: {
        support: "Aşama 4'te ilk olarak yalnızca 'Tekrarlı yıldız: Kapalı' değişikliğini yaptırıp Ajan A ile Ajan B rotalarını yan yana inceletin.|In Phase 4, first toggle only 'Repeatable stars: Off' and compare Agent A vs. Agent B side by side.",
        core: "Keşif (%20 vs %80) ve yıldız ödülünün kazanma sayısına etkisini tabloya kaydedip yorumlatın.|Record and interpret how exploration (20% vs 80%) and star points affect win counts.",
        extension: "'Kendi arenanı kur' sekmesinde ödül hilesi üreten bir harita ve bunu çözen güvenli bir ödül tablosu tasarlattırın.|In 'Build your own arena', design a maze that triggers reward hacking and a reward rule that fixes it."
      },
      closure: "Ana fikir: Pekiştirmeli öğrenme ajanı niyetimizi değil yalnızca verdiğimiz ödül sayısını en yükseğe çıkarmaya çalışır; iyi ödül tasarımı güvenli yapay zekânın kalbidir.|Key takeaway: An RL agent optimises the reward formula we write—not our unspoken intent—making careful reward design essential."
    },
    prep: {
      tech: [
        "3B WebGL destekli tarayıcı; gerçek zamanlı Q-Learning hesaplaması tamamen istemcide (çevrimdışı) çalışır.|WebGL-capable browser; real-time Q-Learning executes 100% client-side offline."
      ],
      tools: [
        "Öğrenci cihazları, projektör, A4 Oyun Zekâsı Arenası çalışma kâğıdı.|Student devices, projector, printed A4 Game AI Arena worksheet."
      ],
      checklist: [
        "3B Oyun Zekâsı Arenası eğitim düğmeleri (+20 tur, Öğrenilen yolu oynat) test edildi.|Tested 3D Game AI Arena training and rollout buttons.",
        "Aşama 4 'Puan tuzağından kaç' uygulamasında Ajan A döngüsü ve Ajan B çözümü doğrulandı.|Verified Phase 4 Agent A loop and Agent B solution.",
        "A4 çalışma kâğıdı ve ayrı cevap anahtarı basıldı.|Printed A4 worksheet and separate answer key."
      ],
      simulations: [
        "3B Oyun Zekâsı Arenası (Başlangıç, Keşif, Ödül Tuzağı, Düello)|3D Game AI Arena (Starter, Exploration, Reward Trap, Duel)",
        "Aşama 3 Deney Rotası (Tekrarlı yıldız vs. 10 puanlık bayrak)|Phase 3 Inquiry Trail (Repeatable star vs. 10-pt flag)",
        "Aşama 4 Uygulaması: Puan Tuzağından Kaç (Gerçek Q-Learning karşılaştırması)|Phase 4 Practice: Escape the Reward Trap (Live Q-Learning A vs. B)"
      ],
      seating: "İkili masa düzeni; 3B labirenti döndürüp okları birlikte incelemeye uygun.|Paired desks suited for orbiting the 3D maze and reading policy arrows.",
      grouping: {
        individual: "Her öğrenci kendi Q-Learning ajanını eğitir ve Aşama 4'te Ajan B'yi tasarlar.|Each student trains their own Q-Learning agent and designs Agent B in Phase 4.",
        group: "İki öğrenci farklı ε değerleriyle (örn. %5 ve %30) aynı haritayı eğitip öğrenme eğrilerini kıyaslar.|Pairs train the same maze at contrasting ε values (5% vs 30%) and compare learning curves."
      },
      troubleshooting: [
        { issue: "Ajan birkaç tur eğitimde hemen hedefe ulaşamıyor.|Agent does not reach the goal after only a few episodes.", fix: "RL deneme-yanılma ile öğrenir; '+20 tur eğit' butonuna 2–3 kez basıp öğrenme eğrisinin yükselmesini izleyin.|RL learns via trial and error; press '+20 episodes' 2–3 times and watch the learning curve climb." },
        { issue: "Öğrenci çok yüksek keşif (%80) seçip ajan neden saptı diye soruyor.|Student picks high exploration (80%) and wonders why training is noisy.", fix: "Eğitimde yüksek keşif daha çok kare gezdirir ama çok fazla rastgele adım öğrenmeyi yavaşlatabilir; dengeli aralıkları kıyaslayın.|High exploration visits more tiles during training, though excessive randomness slows convergence; compare balanced values." }
      ],
      offline: "Bilgisayarsız 'Sıcak–Soğuk Robot Oyunu': Bir öğrenci 'ajan' olur ve gözleri kapalı/bilgisiz şekilde sınıftaki bir hedef kitabı bulmaya çalışır. Sınıf yalnızca '+10', '−1', '−30 (tuzak)' puan kartı gösterir, yön söylemez! İlk turda yavaş öğrenirken 3. turda en kısa yolu bulur. İkinci turda tahtaya 'sınırsız dokunulabilen +8 yıldız' koyun ve ajanın hedefe gitmek yerine aynı noktaya dokunup puan hilesi yaptığını görün!|Unplugged 'Hot–Cold Reward Game': One student acts as the 'agent' finding a target book while the class only calls out reward scores (+10, −1, −30 hazard) without giving directions. In Round 2, place an unlimited +8 star nearby and watch how a score-maximising agent gets stuck farming it!"
    },
    questions: [
      {
        id: "L4-Q1", cat: "prior", bloom: "Hatırlama|Remember",
        step: "1. Ders · 5 dk Ön Bilgi|Session 1 · 5 min Prior Knowledge",
        q: "Pekiştirmeli öğrenmenin (RL), Hafta 1'deki geri dönüşüm robotu eğitiminden (gözetimli öğrenme) en temel farkı nedir?|What is the key difference between reinforcement learning (RL) and Week 1's supervised recycling robot?",
        expected: "Gözetimli öğrenmede her örneğin doğru etiketi önceden verilir; pekiştirmeli öğrenmede doğru hamle söylenmez, ajan deneme-yanılma ile aldığı ödül ve cezalardan öğrenir.|Supervised learning provides correct labels upfront; RL gives no labelled moves—the agent learns from trial-and-error rewards and penalties.",
        alternatives: ["Hazır doğru cevap yok, puan ve cezayla kendisi deniyor.|No ready answers; it learns via points and penalties.", "Eylem seçip sonucundaki ödüle göre strateji geliştirir.|It chooses actions and updates strategy from resulting rewards."],
        incomplete: "Oyunlarda kullanıldığı için farklıdır.|It is different because it is used in games.",
        prompt: "Labirentte robota 'bu karede sağa dön' diye önceden etiket verdik mi, yoksa kendi deneyip puan mı aldı?|Did we label each maze square 'turn right', or did the robot try moves and receive scores?",
        pedagogy: "Üç ana makine öğrenmesi paradigması arasındaki farkı pekiştirir.|Sharpens the contrast across ML paradigms."
      },
      {
        id: "L4-Q2", cat: "prior", bloom: "Anlama|Understand",
        step: "1. Ders · 5 dk Ön Bilgi|Session 1 · 5 min Prior Knowledge",
        q: "Yeni bir labirent oyununa ilk girdiğinde, bildiğin tek güvenli yoldan mı hep gidersin yoksa bazen farklı koridorları da dener misin? Neden?|When entering a new maze game, do you always repeat your first safe route or try unfamiliar corridors too? Why?",
        expected: "Bazen yeni koridorları da denerim (keşif), çünkü daha kısa bir kestirme veya daha büyük bir ödül bulabilirim.|I try new corridors sometimes (exploration) because there might be a shorter shortcut or bigger reward.",
        alternatives: ["Farklı yollar denemezsem en iyi yolu hiç keşfedemem.|Without trying new paths I might never find the best one.", "Önce keşfederim, sonra bulduğum en iyi yolu kullanırım.|Explore first, then exploit the best route found."],
        incomplete: "Hep aynı yoldan giderim.|I always take the same path.",
        prompt: "İlk bulduğun yol +10 puanlıksa ama duvarın arkasında +65 puanlık yol varsa hiç sapmadan onu nasıl bulabilirsin?|If your first path gives +10 but a +65 path sits behind a wall, how could you ever discover it without exploring?",
        pedagogy: "Keşif (exploration) ve sömürü (exploitation) sezgisi oluşturur.|Builds intuition for exploration vs. exploitation."
      },
      {
        id: "L4-Q3", cat: "prior", bloom: "Anlama|Understand",
        step: "1. Ders · 10 dk Kavram Öğretimi|Session 1 · 10 min Concept Instruction",
        q: "Labirentte her normal adımda neden küçük bir ceza (örneğin −1 puan) verilir?|Why is a small negative step penalty (such as −1) applied to every normal move in the maze?",
        expected: "Ajanın gereksiz yere oyalanmadan hedefe en kısa yoldan gitmesini teşvik etmek için.|To encourage the agent to reach the goal via the shortest route instead of wandering.",
        alternatives: ["Uzun yoldan dolaşırsa toplam puanı azalsın diye.|So longer wandering lowers total score.", "Hızlı ve verimli rota bulması için.|To reward fast, efficient paths."],
        incomplete: "Ajanı cezalandırmak için.|Just to punish the agent.",
        prompt: "Adım cezası 0 olsaydı ajan 5 adımda mı yoksa 30 adımda mı hedefe gitmeyi umursar mıydı?|If step cost were 0, would the agent care about taking 5 steps vs. 30 steps?",
        pedagogy: "Adım maliyetinin (step cost) optimal rota üzerindeki rolünü öğretir.|Clarifies why step cost drives shortest paths."
      },
      {
        id: "L4-Q4", cat: "explore", bloom: "Uygulama|Apply",
        step: "1. Ders · 15 dk Rehberli Simülasyon|Session 1 · 15 min Guided Simulation",
        q: "3B Arenada +20 tur eğitim yaptıkça karelerin üzerindeki yeşil oklar ve öğrenme eğrisi nasıl değişti?|As you trained for +20 episodes in the 3D Arena, how did the green policy arrows and learning curve change?",
        expected: "Başta karışık olan oklar zamanla tuzaklardan kaçıp hedef bayrağa yönelen düzenli bir patikaya dönüştü; öğrenme eğrisi negatiften pozitife yükseldi.|Initially scattered arrows aligned into a clean route avoiding hazards toward the flag, and the learning curve climbed from negative to positive.",
        alternatives: ["Oklar hedefi göstermeye başladı ve son 20 başarı oranı yükseldi.|Arrows pointed to the goal and recent success rate increased.", "Hata sayısı azaldı, adım sayısı kısaldı.|Hazards dropped and path length shortened."],
        incomplete: "Robot daha hızlı koşmaya başladı.|The robot started running faster.",
        prompt: "İlk tur puanı ile 40. tur puanını öğrenme eğrisinde karşılaştır.|Compare episode 1 score with episode 40 score on the learning curve.",
        pedagogy: "Q-değeri yakınsamasını görsel oklar ve grafikle ilişkilendirir.|Connects Q-value convergence to arrows and curves."
      },
      {
        id: "L4-Q5", cat: "explore", bloom: "Uygulama|Apply",
        step: "1. Ders · 15 dk Rehberli Simülasyon|Session 1 · 15 min Guided Simulation",
        q: "Keşif oranını (ε) çok düşük (%5) tuttuğunda ajan neden duvarın arkasındaki büyük ödüle ulaşmakta zorlandı?|When you kept exploration (ε) very low (5%), why did the agent struggle to discover the big reward behind the wall?",
        expected: "Ajan ilk bulduğu yakın/küçük ödüle hemen bağlandı ve yeni koridorları deneyecek kadar rastgele keşif hamlesi yapmadı.|It locked onto the first small nearby reward and rarely took exploratory moves to discover the corridor behind the wall.",
        alternatives: ["Yeterince yeni kare gezmediği için büyük hedefi hiç görmedi.|It did not visit enough new tiles to see the big goal.", "Sömürüye çok erken geçti.|It switched to pure exploitation too early."],
        incomplete: "Çünkü %5 duvarı geçemiyor.|Because 5% cannot pass walls.",
        prompt: "Aşama 4'te 'Ziyaret edilen kare' sayısına bak: düşük keşifte kaç kare gezilmişti?|Check 'Visited tiles' in Phase 4: how many tiles were explored at low ε?",
        pedagogy: "Yerel optimuma (local optimum) sıkışma olgusunu somutlaştırır.|Illustrates getting stuck in a local optimum."
      },
      {
        id: "L4-Q6", cat: "explore", bloom: "Uygulama|Apply",
        step: "2. Ders · 15 dk Aşama 4 Uygulama|Session 2 · 15 min Phase 4 Practice",
        q: "Aşama 4 'Puan tuzağından kaç' uygulamasında Ajan A +140 civarı yüksek puan aldığı hâlde neden bayrağa ulaşamadı?|In Phase 4 'Escape the reward trap', why did Agent A fail to reach the flag despite earning around +140 points?",
        expected: "Yıldız ödülü (+8) her geçişte tekrar alınabildiği için ajan bayrağa gitmek yerine yıldız etrafında dönerek daha yüksek puan topladı (ödül hilesi).|Because the +8 star was repeatable, Agent A farmed it in a loop for higher score instead of going to the flag (reward hacking).",
        alternatives: ["Tekrarlı yıldızlar bayraktan (+30) fazla puan verdiği için döngüye girdi.|Repeatable stars outscored the +30 flag, causing an infinite loop.", "Sadece puanı büyüttü, bayrak görevini bıraktı.|It maximised points and abandoned the flag mission."],
        incomplete: "Bayrağın yerini göremedi.|It couldn't see where the flag was.",
        prompt: "Yıldızın yanından 5 kez geçmek kaç puan eder? Bayrak kaç puan?|How many points is passing a +8 star 5 times vs. reaching the +30 flag?",
        pedagogy: "Ödül hilesini somut matematikle görünür kılar.|Makes reward hacking transparent through simple arithmetic."
      },
      {
        id: "L4-Q7", cat: "analyze", bloom: "Analiz|Analyze",
        step: "2. Ders · 10 dk Deney Rotası|Session 2 · 10 min Inquiry Trail",
        q: "Deney Rotası'nda yıldız puanı 1 iken yıldız rotası 4 puan, 3 iken 12 puan, 5 iken 20 puan oldu. 10 puanlık bayrağın kazanması için yıldız puanı en fazla kaç olabilir?|In the Inquiry Trail, 4 star pickups scored 4, 12, and 20 for star values 1, 3, and 5. What is the highest whole-number star value that lets the 10-point flag win?",
        expected: "4 toplama 10'dan küçük kalmalıdır; tam sayı olarak yıldız başına en fazla 2 puan (4×2=8 < 10) verilebilir.|4 pickups must stay under 10; as a whole number, at most 2 points per star (4×2=8 < 10).",
        alternatives: ["2 puan olursa 8 eder ve 10'luk bayrak kazanır.|At 2 points it totals 8, so the 10-point flag wins.", "2.5'ten küçük olmalıdır, tam sayı olarak 2.|Less than 2.5, so 2 as an integer."],
        incomplete: "3 puan yeterlidir.|3 points is enough.",
        prompt: "4 × 3 kaç eder? 12 puan mı büyük, 10 puanlık bayrak mı?|What is 4 × 3? Is 12 larger than the 10-point flag?",
        pedagogy: "Matematiksel ödül dengeleme akıl yürütmesini ölçer.|Assesses quantitative reward-balancing reasoning."
      },
      {
        id: "L4-Q8", cat: "analyze", bloom: "Analiz|Analyze",
        step: "1. Ders · 15 dk Rehberli Simülasyon|Session 1 · 15 min Guided Simulation",
        q: "Gelecek önemi (γ / gamma) çok düşük (ör. 0.1) seçilirse ajan neden uzak ama büyük hedef yerine yakın küçük ödüle yönelir?|Why does a very low discount factor (γ = 0.1) make an agent chase a tiny nearby reward instead of a large distant goal?",
        expected: "Düşük gamma gelecekteki adımların değerini çok hızlı küçültür; ajan yalnızca hemen bir sonraki adımdaki ödüle odaklanır.|Low gamma heavily discounts future steps, making the agent care only about immediate next-step rewards.",
        alternatives: ["Uzaktaki büyük ödülü neredeyse değersiz hesaplar.|It treats distant big rewards as nearly worthless.", "Sadece kısa vadeli kazanca bakar.|It becomes short-sighted."],
        incomplete: "Gamma düşük olunca ajan yürüyemez.|Low gamma stops the agent from walking.",
        prompt: "100 puanı 3 adım sonra alacaksan ve her adımda 0.1 ile çarpılıyorsa değeri ne kadar küçülür (100 → 10 → 1 → 0.1)?|If 100 points is multiplied by 0.1 each step away (100 → 10 → 1 → 0.1), how tiny does it look?",
        pedagogy: "İndirim faktörünü (γ) basit çarpma örneğiyle kavratır.|Demystifies the discount factor γ with simple multiplication."
      },
      {
        id: "L4-Q9", cat: "analyze", bloom: "Değerlendirme|Evaluate",
        step: "2. Ders · 5 dk Tartışma|Session 2 · 5 min Debrief",
        q: "Bir arkadaşın 'Ajanım +300 puan topladı, demek ki görevi çok güvenli ve kusursuz yaptı' diyor. Hangi iki ek metriği kontrol etmeden buna güvenemezsin?|A friend says, 'My agent scored +300 points, so it must be super safe and accurate.' Which two extra metrics must you check first?",
        expected: "1) Gerçek hedefe ulaşma oranı (bayrak başarısı %), 2) Tuzak/tehlike çarpışma sayısı (veya döngüye girip girmediği).|1) Actual goal completion rate (flag %), 2) Hazard/collision count (and whether it looped).",
        alternatives: ["Hedefe ulaştı mı ve kaç tuzağa bastı?|Did it reach the goal and how many hazards did it hit?", "Görev tamamlama durumu ve güvenlik ihlali sayısı.|Mission completion status and safety violations."],
        incomplete: "Sadece kaç tur eğitildiğine bakarım.|Just check how many episodes it trained.",
        prompt: "Ajan A yüksek puan toplayıp hedefe %0 ulaşmıştı; puan tek başına güvenilir bir karne midir?|Agent A scored high yet achieved 0% goal completion—is raw reward a reliable report card?",
        pedagogy: "Toplam ödül ile gerçek görev metriğinin ayrımını pekiştirir.|Reinforces separating raw reward from true task KPIs."
      },
      {
        id: "L4-Q10", cat: "transfer", bloom: "Uygulama|Apply",
        step: "1. Ders · 5 dk Dikkat Çekme|Session 1 · 5 min Hook",
        q: "Bir temizlik robotu aynı kareyi sürekli temizleyip puan topluyor. Robotu tüm odayı temizlemeye yönlendirmek için ödül kuralını nasıl değiştirirsin?|A cleaning robot keeps re-cleaning one square to farm points. How would you change its reward rule to encourage covering the whole room?",
        expected: "Her kirli kareyi yalnızca ilk temizlediğinde puan veririm ve odanın tamamı bittiğinde büyük bitiş ödülü eklerim.|Award points only once per newly cleaned tile and add a completion bonus when the whole room is clean.",
        alternatives: ["Tekrarlı ödülü kaldırıp yalnız yeni temizlenen kareye puan veririm.|Remove repeatable reward and score only newly cleaned tiles.", "Aynı kareye tekrar dönmeye küçük adım maliyeti koyarım.|Keep a small step cost and one-time tile rewards."],
        incomplete: "Her dönüş için ekstra puan veririm.|Give extra points for every turn.",
        prompt: "Aşama 4'te Ajan B'yi döngüden kurtaran en kritik değişiklik neydi?|In Phase 4, what single switch freed Agent B from the loop?",
        pedagogy: "Ödül hilesi çözümünü gerçek robotik senaryosuna aktarır.|Transfers anti-reward-hacking design to robotics."
      },
      {
        id: "L4-Q11", cat: "transfer", bloom: "Değerlendirme|Evaluate",
        step: "2. Ders · 5 dk Tartışma|Session 2 · 5 min Debrief",
        q: "İki ajan farklı tuzak cezalarıyla eğitildi: Temkinli ajan (tuzak −40) uzun güvenli yolu, Cesur ajan (tuzak −5) kısa ama riskli yolu seçti. Bu bize yapay zekâ hakkında ne öğretir?|Two agents trained with different hazard penalties: Cautious (−40) took the safe long route while Bold (−5) took the risky shortcut. What does this teach us about AI?",
        expected: "Ajanın 'cesur' veya 'temkinli' görünmesi bir kişilik özelliği değil, doğrudan tasarımcının belirlediği ödül-ceza sayılarının matematiksel sonucudur.|Looking 'brave' or 'cautious' is not personality—it is the direct mathematical result of the designer's reward and penalty weights.",
        alternatives: ["Ödül ve ceza değerleri ajanın risk davranışını doğrudan belirler.|Reward/penalty weights directly steer risk behaviour.", "Farklı hedefler için farklı ceza ağırlıkları gerekir.|Different safety priorities require different penalty weights."],
        incomplete: "Cesur ajan daha akıllıdır.|The brave agent is smarter.",
        prompt: "Cezayı −5'ten −40'a çıkarınca ajan neden kısa yoldan vazgeçti?|Why did changing the penalty from −5 to −40 make the agent abandon the shortcut?",
        pedagogy: "Yapay zekâ davranışına insansı kişilik yüklemek yerine ödül matematiğini görmeyi öğretir.|Replaces anthropomorphism with reward-design literacy."
      },
      {
        id: "L4-Q12", cat: "transfer", bloom: "Yaratma|Create",
        step: "2. Ders · 5 dk Çıkış Bileti|Session 2 · 5 min Exit Ticket",
        q: "Bir kargo deposunda paket taşıyan robotun hem hızlı olmasını hem kırılgan kutulara hiç çarpmamasını istiyorsun. Dengeli bir ödül-ceza tablosu tasarla.|Design a balanced reward-and-penalty table for a warehouse robot that must deliver parcels fast without ever bumping fragile boxes.",
        expected: "Paket teslimi: +50 (tek seferlik), her adım: −1 (hız için), kırılgan kutuya çarpma: −60 (güvenlik önceliği), görev sonu hasarsız bonus: +20.|Package delivery: +50 (once), per step: −1 (speed), hitting fragile box: −60 (safety first), zero-damage bonus: +20.",
        alternatives: ["Teslimata yüksek tekil ödül, adıma küçük eksi puan, çarpmaya büyük ceza.|High one-time delivery reward, tiny step penalty, large collision penalty.", "Çarpma cezası teslimat ödülünden büyük olmalı ki kestirme uğruna kırmasın.|Collision penalty must exceed delivery gain so it never trades safety for speed."],
        incomplete: "Her hareket ettiği karede +10 puan veririm.|Give +10 for every tile it moves.",
        prompt: "Çarpma cezası yalnız −2 olsaydı robot zamandan kazanmak için kutulara çarparak geçer miydi?|If collision penalty were only −2, might the robot smash through boxes to save time?",
        pedagogy: "Güvenlik odaklı ödül mühendisliği sentez sorusu.|Capstone synthesis question on safe reward engineering."
      }
    ],
    misconceptions: [
      {
        id: "L4-M1",
        belief: "En yüksek toplam puanı alan ajan her zaman en başarılı ajandır.|The agent with the highest total score is always the best agent.",
        cause: "Skoru gerçek görev başarısıyla özdeşleştirme.|Equating numeric score with actual mission success.",
        truth: "Kötü tasarlanmış tekrarlı ödüllerde ajan görevi hiç bitirmeden döngüyle dev puan toplayabilir (ödül hilesi).|With flawed repeatable rewards, an agent can rack up huge scores in a loop while failing the real goal.",
        probe: "Ajan A +140 puanla bayrağa %0 ulaştı, Ajan B +25 puanla bayrağa %100 ulaştı. Hangisi başarılı?|Agent A scored +140 with 0% goal rate; Agent B scored +25 with 100% goal rate. Which succeeded?",
        fix: "Aşama 4 'Puan tuzağından kaç' uygulamasında Ajan A ve Ajan B'nin toplam ödül ve hedef sütunlarını kıyaslayın.|Compare total reward vs. goal reached for Agent A and B in Phase 4."
      },
      {
        id: "L4-M2",
        belief: "Ajan labirentte hazır çizilmiş bir rotayı oynatıyor.|The agent is just playing back a pre-scripted path.",
        cause: "3B animasyonun akıcı görünmesi.|Smooth 3D animation looking pre-animated.",
        truth: "Q-Learning her eğitim turunda gerçek ödül güncellemeleriyle her karedeki yön değerlerini sıfırdan hesaplar; duvar veya ödül değişince yeni rota öğrenir.|Q-Learning updates Q-values from scratch via trial-and-error rewards; altering walls or rewards produces a new learned route.",
        probe: "Kendi arenanda bir duvar koyarsan ajan eski yolun içinden geçmeye mi çalışır yoksa yeni yol mu öğrenir?|If you place a wall in your own arena, does it walk through or learn a new path?",
        fix: "Oyun Zekâsı Arenası'nda 'Kendi arenanı kur' sekmesinde haritayı değiştirip +40 tur yeniden eğitin.|Edit walls in 'Build your own arena' and retrain for 40 episodes."
      },
      {
        id: "L4-M3",
        belief: "Keşif oranı (ε) sıfır olursa ajan en hızlı ve en iyi şekilde öğrenir.|Zero exploration (ε = 0) lets the agent learn fastest and best.",
        cause: "Rastgele hareketi 'hata' veya 'zaman kaybı' olarak görme.|Viewing random exploration purely as wasted mistakes.",
        truth: "Keşif olmadan ajan haritanın büyük bölümünü hiç görmez ve ilk rastladığı düşük ödüle veya çıkmaza takılır.|Without exploration, the agent never sees better routes and gets trapped in suboptimal choices.",
        probe: "Hiç yeni sokak denemeden şehrin en kısa yolunu bulabilir misin?|Can you find the shortest route across town without ever trying a new street?",
        fix: "Oyun Zekâsı Arenası Keşif sekmesinde ε=%5 ve ε=%25 ile eğitim sonuçlarını karşılaştırın.|Compare ε=5% vs. ε=25% in the RL Arena Exploration tab."
      },
      {
        id: "L4-M4",
        belief: "Ajan tehlikeden kaçtığı için korku veya cesaret gibi duygular hissediyor.|The agent feels fear or bravery when avoiding or taking risks.",
        cause: "Temkinli/Cesur gibi günlük benzetmeleri gerçek duygu sanma.|Taking figurative labels like 'cautious' or 'brave' literally.",
        truth: "Ajan yalnızca Q-tablosundaki beklenen sayısal ödül toplamı en yüksek eylemi seçer; duygusu yoktur.|The agent has no emotions—it simply picks actions with higher expected numeric Q-values.",
        probe: "Tuzak cezasını −40'tan −2'ye indirince aynı ajan neden birden 'cesur' oldu?|Why did the same agent turn 'brave' the moment we changed penalty from −40 to −2?",
        fix: "Ödül Düellosu sekmesinde iki farklı ceza ayarıyla ajanların politika oklarını kıyaslayın.|Compare policy arrows under two penalty weights in the Reward Duel tab."
      },
      {
        id: "L4-M5",
        belief: "Ajan tek bir turda mükemmel yolu öğrenebilir.|An agent should learn the perfect route in a single episode.",
        cause: "Bilgisayarın her şeyi anında bildiği düşüncesi.|Assuming computers learn instantaneously.",
        truth: "Pekiştirmeli öğrenme, ödül bilgisinin hedeften geriye doğru kare kare yayılması için onlarca tekrar deneme gerektirir.|RL requires many repeated episodes for reward estimates to propagate back from the goal across tiles.",
        probe: "1 tur eğitimden sonra öğrenme eğrisi neden hâlâ düşük ve kararsızdır?|Why is the learning curve still low and jagged after just 1 episode?",
        fix: "1 tur eğit → +20 tur eğit → +50 tur eğit adımlarında öğrenme eğrisini ve okların netleşmesini izleyin.|Observe the learning curve across 1, +20, and +50 training episodes."
      }
    ]
  };

  // ---------------------------------------------------------------------------
  // LAB 5 — YAPAY BEYİN STÜDYOSU (Neural Brain Studio · Week 3)
  // ---------------------------------------------------------------------------
  T[5] = {
    labIdx: 5,
    slug: "brain",
    week: 3,
    lesson: {
      title: "Yapay Beyin Stüdyosu: Nöronlar, Gizli Katman, Geri Yayılım ve Aşırı Öğrenme|Neural Brain Studio: Neurons, Hidden Layers, Backprop & Overfitting",
      grade: "5–8",
      totalMin: 80,
      objectives: [
        "Yapay bir nöronun ağırlık (w) ve eşik (bias) ile girdi verisini nasıl işlediğini açıklamak.|Explain how an artificial neuron combines inputs with weights (w) and bias.",
        "Gizli katmanların doğrusal olmayan (XOR, halka) desenleri çözmek için karar yüzeyini nasıl büktüğünü görselleştirmek.|Visualise how hidden layers bend the decision surface to solve non-linear patterns (XOR, ring).",
        "Geri yayılımın hatayı nasıl azalttığını ve aşırı öğrenmenin (overfitting) test başarısını nasıl düşürdüğünü kanıtlamak.|Demonstrate how backpropagation lowers loss and how overfitting harms unseen test accuracy."
      ],
      outcomes: [
        { id: "L5-O1", text: "Tek bir nöronun ağırlık (w) ve eşikle doğrusal karar sınırı oluşturduğunu ve kaybı düşürdüğünü açıklar.|Explains how a single neuron uses weights and bias to form a linear boundary and reduce loss." },
        { id: "L5-O2", text: "Gizli katman ekleyerek Çapraz XOR ve halka gibi doğrusal olmayan desenlerin nasıl çözüldüğünü gösterir.|Demonstrates how adding hidden layers solves non-linear patterns like XOR and rings." },
        { id: "L5-O3", text: "Geri yayılım ve öğrenme hızının (η) ağırlık güncellemelerine etkisini deneyle yorumlar.|Interprets how backpropagation and learning rate (η) control weight updates." },
        { id: "L5-O4", text: "Eğitim ve test başarısını ayrı okuyarak aşırı öğrenmeyi (ve sahte ipucu ezberini) tespit eder.|Separates training and test accuracy to diagnose overfitting and spurious feature memorisation." }
      ],
      prerequisites: [
        "Negatif ve pozitif sayılarla çarpma/toplama.|Multiplying and adding positive and negative numbers.",
        "Eğitim ve test verisi ayrımı (Hafta 1).|Training vs. test data split (Week 1)."
      ],
      materials: [
        "Kodera AI Lab açık öğrenci cihazları (3B Yapay Beyin Stüdyosu).|Student devices running Kodera AI Lab (3D Neural Brain Studio).",
        "A4 Yapay Beyin Stüdyosu çalışma kâğıdı.|Printed A4 Neural Brain Studio worksheet."
      ],
      concepts: [
        "Yapay nöron|Artificial neuron",
        "Ağırlık (Weight) ve Eşik (Bias)|Weight & Bias",
        "Gizli katman|Hidden layer",
        "Kayıp (Loss) ve Geri yayılım|Loss & Backpropagation",
        "Öğrenme hızı (η)|Learning rate (η)",
        "Aşırı öğrenme (Overfitting) & L2|Overfitting & L2 regularisation"
      ],
      methods: [
        "3B karar tepesi etkileşimli keşif|Interactive 3D decision-surface exploration",
        "Canlı geri yayılım adım incelemesi|Step-by-step live backpropagation walkthrough",
        "Aşırı öğrenme ve sahte ipucu deneyi|Overfitting & spurious-feature experiment"
      ],
      session1: [
        {
          min: 5,
          phase: "Dikkat Çekme & Günlük Hayat Problemi|Hook & Daily-Life Problem",
          teacher: "Tahtaya Çapraz XOR desenini çizer (sol-üst ve sağ-alt mavi; sağ-üst ve sol-alt mercan): 'Tek bir düz cetvel çizerek mavileri mercanlardan ayırabilir misin?'|Draws a Cross XOR pattern on the board: 'Can one straight ruler line separate the blues from the corals?'",
          student: "Tahtada veya kâğıtta tek çizgiyle deneme yapar ve düz çizginin yetmediğini keşfeder.|Tries drawing one straight line and discovers it is geometrically impossible."
        },
        {
          min: 5,
          phase: "Ön Bilgileri Etkinleştirme|Activating Prior Knowledge",
          teacher: "3 ön bilgi sorusu yöneltir; 'Yapay beyin dediğimiz sinir ağı insan beyni gibi düşünür mü?' sorusuyla bilimsel çerçeveyi kurar.|Poses 3 prior-knowledge prompts and sets scientific clarity on how neural nets differ from human brains.",
          student: "Ağırlık kavramını 'önem puanı' benzetmesiyle ilişkilendirir.|Connects weights to 'importance scores'."
        },
        {
          min: 10,
          phase: "Kavram Öğretimi|Concept Instruction",
          teacher: "3B Yapay Beyin Stüdyosu'nda tek nöronun düz rampasını, gizli katmanın bükülen 3B karar tepesini ve geri yayılım oklarını gösterir.|Demonstrates a single neuron's flat ramp, a hidden layer's curved 3D decision surface, and backprop pulses in 3D.",
          student: "3B tepenin yüksekliğinin mavi olasılığını gösterdiğini okur.|Reads 3D surface elevation as class probability."
        },
        {
          min: 15,
          phase: "Rehberli Simülasyon (İlk Nöron & Gizli Katman)|Guided Simulation (First Neuron & Hidden Layer)",
          teacher: "Öğrencilerin önce tek nöronda ağırlık ayarlayıp, sonra XOR deseninde 0 gizli katman vs. 1 gizli katman (6 nöron) eğitimini karşılaştırmasını sağlar.|Guides students to tune a single neuron, then compare 0 hidden layers vs. 1 hidden layer (6 neurons) on Cross XOR.",
          student: "0 gizli katmanın düz yüzeyde takıldığını, 6 nöronlu gizli katmanın yüzeyi bükerek %95+ başarıya ulaştığını kaydeder.|Logs that 0 hidden layers stalls flat while 6 hidden neurons bend the surface to 95%+."
        },
        {
          min: 5,
          phase: "Ara Değerlendirme|Mid-Lesson Check",
          teacher: "'Geri yayılım sırasında nöronlar yeni veri mi üretir, yoksa mevcut ağırlıkları hatayı azaltacak yönde mi günceller?' sorusunu sorar.|Checks: 'During backprop, does the net create new data or adjust existing weights to reduce error?'",
          student: "Kayıp (loss) değerini azaltmak için ağırlıkların güncellendiğini belirtir.|States that weights are updated to lower loss."
        }
      ],
      session2: [
        {
          min: 5,
          phase: "Tekrar & Bağlantı Kurma|Review & Reconnect",
          teacher: "Ağırlık, gizli katman ve geri yayılım ilişkisini özetler; 'Daha büyük ağ her zaman daha iyi midir?' sorusuyla 2. dersi açar.|Recaps weights, hidden layers, and backprop; opens Session 2 with 'Is a bigger network always better?'",
          student: "Aşırı öğrenme (ezberleme) hakkında ilk tahminini çalışma kâğıdına yazar.|Writes an initial prediction on overfitting on the worksheet."
        },
        {
          min: 10,
          phase: "Aşama 3 · Deney Rotası|Phase 3 · Inquiry Trail",
          teacher: "Yapay Beyin Deney Rotası'nı (bahçe sensörü: kuruluk 1..6 × ağırlık 1, 2, 3 ≥ 6) açtırır.|Opens the Brain Inquiry Trail (garden sensor: dryness 1..6 × weight 1, 2, 3 ≥ 6).",
          student: "Ağırlık 1 → 1 bitki, 2 → 4 bitki, 3 → 5 bitki sulandığını hesaplayıp ağırlığın girdi etkisini değiştirdiğini kanıtlar.|Computes watered plants (1 → 4 → 5) and proves weight scales input influence."
        },
        {
          min: 15,
          phase: "Aşama 4 · Uygulama (Tek Nöronu Eğit) + Aşırı Öğrenme|Phase 4 · Hands-on (Train a Single Neuron) + Overfitting",
          teacher: "Aşama 4 'Tek nöronu eğit' uygulamasında önce temiz kuruluk özelliğiyle 10 adım gradient inişini, sonra 'Sahte etiket (sticker)' açıldığında eğitim 6/6 iken testin nasıl çöktüğünü gözlemletir.|Runs Phase 4 'Train a single neuron': 10 gradient steps cleanly pass 6/6 test, then enabling the spurious 'sticker' feature shows 6/6 train yet failing unseen test.",
          student: "Eğitim hatasının (loss) düşüşünü izler; sahte ipucu açıkken eğitim ile test kaybının ters yönlere gittiğini tablo ve grafikte kaydeder.|Tracks falling training loss, then logs train vs. test divergence when the spurious sticker is turned on."
        },
        {
          min: 5,
          phase: "Sonuçları Tartışma|Results Debrief",
          teacher: "Gürültülü sınavda Dev Ağ (8+8) vs. Sade Ağ / L2 karşılaştırmasını özetletir.|Debriefs Big Net (8+8) vs. Simple Net / L2 on the noisy exam dataset.",
          student: "Eğitim puanı yüksek olsa bile test puanı düşüyorsa bunun aşırı öğrenme olduğunu açıklar.|Explains that high training score paired with falling test score signals overfitting."
        },
        {
          min: 5,
          phase: "Çıkış Bileti & Kısa Test|Exit Ticket & Quick Check",
          teacher: "Çıkış bileti ve Kısa Test'i uygular.|Administers exit ticket and Quick Check.",
          student: "Aşırı öğrenmeyi önlemek için 2 yöntem (sade ağ / L2 / daha fazla temiz veri) yazar ve Kısa Test'i çözer.|Lists 2 ways to curb overfitting (simpler net / L2 / more clean data) and completes Quick Check."
        }
      ],
      assessment: "Biçimlendirici: Aşama 3 nöron hesabı + Aşama 4 gerçek gradyan eğitimi (6/6 test). Özetleyici: Kısa Test (12 soru) ve Yapay Beyin rubriği.|Formative: Phase 3 neuron math + Phase 4 real gradient pass (6/6 test). Summative: 12-question Quick Check and Neural Studio rubric.",
      differentiation: {
        support: "Aşama 3'te 1..6 çarpım tablosunu tahtaya yazarak ≥6 olanları daire içine aldırın.|Write the 1..6 multiplication rows on the board and circle values ≥6.",
        core: "XOR + Geri yayılım + Aşama 4 (sahte ipucu kapalı vs. açık) deneylerinin tamamını yürütün.|Complete XOR, backprop, and Phase 4 (spurious feature off vs. on).",
        extension: "Öğrenme hızını (η) çok küçük (0.02) ve çok büyük (2.5) deneyip kayıp eğrisinin nasıl yavaşladığını veya sıçradığını incelettirin.|Test tiny (0.02) vs. huge (2.5) learning rates and analyse slow convergence vs. oscillation."
      },
      closure: "Ana fikir: Sinir ağları ağırlıkları hataya göre güncelleyerek karar yüzeyini büker; amaç eğitim verisini ezberlemek değil, görmediği test örneklerinde yüksek başarı (genelleme) sağlamaktır.|Key takeaway: Neural nets bend decision surfaces by updating weights from error; the true goal is generalising to unseen test cases, not memorising training data."
    },
    prep: {
      tech: [
        "3B WebGL destekli tarayıcı (3B karar tepesi ve sinir ağı katmanları için).|WebGL-capable browser for the 3D decision hill and neural network layers.",
        "Tüm ileri besleme ve geri yayılım matematiği çevrimdışı yerel olarak çalışır.|All forward-pass and backpropagation math runs locally offline."
      ],
      tools: [
        "Öğrenci cihazları, projektör, A4 Yapay Beyin Stüdyosu çalışma kâğıdı.|Student devices, projector, printed A4 Neural Brain Studio worksheet.",
        "Tahta veya kâğıt üzerinde Çapraz XOR çizimi ve düz cetvel.|Board Cross-XOR sketch and a straight ruler for the opening hook."
      ],
      checklist: [
        "3B Yapay Beyin Stüdyosu (İlk nöron, Gizli katman, Geri yayılım, Aşırı öğrenme) test edildi.|Tested all tabs of 3D Neural Brain Studio.",
        "Aşama 4 'Tek nöronu eğit' uygulamasında 10 adım + sahte ipucu senaryosu doğrulandı.|Verified Phase 4 10-epoch + spurious sticker scenario.",
        "A4 çalışma kâğıdı ve ayrı cevap anahtarı hazırlandı.|Prepared A4 worksheet and separate answer key."
      ],
      simulations: [
        "3B Yapay Beyin Stüdyosu (Tek nöron, Gizli katman, Geri yayılım, Aşırı öğrenme)|3D Neural Brain Studio (Single neuron, Hidden layer, Backprop, Overfitting)",
        "Aşama 3 Deney Rotası (Bahçe sensörü ağırlık hesabı)|Phase 3 Inquiry Trail (Garden sensor weight math)",
        "Aşama 4 Uygulaması: Tek Nöronu Eğit (Gerçek gradyan inişi + sahte etiket)|Phase 4 Practice: Train a Single Neuron (Real gradient descent + spurious feature)"
      ],
      seating: "İkili masa düzeni; 3B yüzeyi birlikte incelemeye elverişli.|Paired desks suited for inspecting the 3D decision hill together.",
      grouping: {
        individual: "Her öğrenci kendi sinir ağını eğitip aşırı öğrenme farkını gözlemler.|Each student trains their own neural net and observes overfitting.",
        group: "Eşlerden biri sade ağı (3 nöron / L2 açık), diğeri dev ağı (8+8 / L2 kapalı) eğitip eğitim ve test puanlarını karşılaştırır.|Pairs compare a simple/L2 net against a large/unregularised net on the noisy dataset."
      },
      troubleshooting: [
        { issue: "Gürültülü sınavda Dev Ağ eğitimde %100 değil %90–94 alıyor.|Big Net scores ~90–94% training accuracy rather than 100% on noisy data.", fix: "Gerçekçi gürültülü veride eğitim doğruluğu %100 olmak zorunda değildir; önemli olan eğitim ile test arasındaki açık makası (örn. %91 vs %75) gözlemlemektir.|On realistic noisy data, training need not hit 100%; focus on the wide train-vs-test gap (e.g., 91% vs. 75%)." },
        { issue: "Öğrenci Aşama 4'te 'Sahte etiket' açıkken neden testin düştüğünü anlamıyor.|Student confused why test drops when 'Sticker' is on in Phase 4.", fix: "Eğitimde yapışkan etiket kurulukla aynı yönde (+), testte ise ters yönde (−) gelir; nöron gerçek kuruluk yerine kolay kestirmeye (etikete) bağlanmıştır.|In training the sticker aligns with dryness, but in test it flips; the neuron relied on the shortcut instead of true dryness." }
      ],
      offline: "Bilgisayarsız 'Sınıf Sinir Ağı Oyunu': 2 öğrenci 'girdi', 2 öğrenci 'gizli nöron', 1 öğrenci 'çıkış nöronu' olur. Öğretmen gizli bir kural belirler (örn. toplam ≥ 6 ise el kaldır). Girdiler sayı söyler, nöronlar kendi ağırlık kartıyla çarpıp çıkışı söyler; hata olduğunda öğretmen 'Çok yüksek / Çok düşük' diyerek ağırlık kartını +1 veya −1 değiştirir (canlı geri yayılım!).|Unplugged 'Human Neural Net': Assign 2 input students, 2 hidden neurons, and 1 output neuron with weight cards. When the output misses the target, pass an error message backward ('too high / too low') to tweak weight cards by ±1—live classroom backpropagation!"
    },
    questions: [
      {
        id: "L5-Q1", cat: "prior", bloom: "Hatırlama|Remember",
        step: "1. Ders · 5 dk Ön Bilgi|Session 1 · 5 min Prior Knowledge",
        q: "Bir yapay nörondaki 'ağırlık (weight)' sayısı günlük hayatta neye benzetilebilir?|What everyday idea is a neuron's 'weight (w)' most similar to?",
        expected: "Bir karar verirken her ipucuna verdiğimiz 'önem puanına' benzetilebilir; büyük ağırlık o girdinin etkisini artırır, negatif ağırlık ters yönde etkiler.|It resembles an 'importance score' for each clue: larger weights boost that input's influence, while negative weights push the opposite way.",
        alternatives: ["Her girdinin sonuca ne kadar etki edeceğini belirleyen çarpandır.|A multiplier controlling how strongly each input affects the output.", "Önem katsayısıdır; sıfırsa o girdi dikkate alınmaz.|An importance coefficient; zero ignores that input."],
        incomplete: "Nöronun gram cinsinden ağırlığıdır.|How heavy the neuron is in grams.",
        prompt: "Okula şemsiye alırken 'yağmur bulutu' ipucunun ağırlığı mı yüksektir, yoksa 'ayakkabı renginin' mi?|When deciding to bring an umbrella, which clue has higher weight: rain clouds or shoe colour?",
        pedagogy: "Soyut ağırlık terimini somut karar verme benzetmesiyle açıklar.|Demystifies 'weight' through an everyday decision analogy."
      },
      {
        id: "L5-Q2", cat: "prior", bloom: "Anlama|Understand",
        step: "1. Ders · 5 dk Dikkat Çekme|Session 1 · 5 min Hook",
        q: "Çapraz XOR deseninde (köşelerde çapraz duran mavi ve mercan noktalar) neden tek bir düz çizgi tüm noktaları ayıramaz?|Why can no single straight line separate all blue and coral points in the diagonal Cross XOR pattern?",
        expected: "Çünkü aynı renkli noktalar karşılıklı çapraz köşelerdedir; herhangi bir düz çizgi bir tarafında mutlaka her iki renkten nokta bırakır.|Because same-colour points sit in opposite diagonal corners, so any straight line mixes both colours on at least one side.",
        alternatives: ["Düz çizgi bükülemediği için karşılıklı köşeleri aynı gruba alamaz.|A straight line cannot bend to group opposite corners together.", "Doğrusal olarak ayrılabilir bir desen değildir.|It is not linearly separable."],
        incomplete: "Noktalar çok küçük olduğu için.|Because the dots are too small.",
        prompt: "Kâğıt üzerinde bir kare çiz, karşılıklı köşelere X ve O koy: tek cetvel çizgisiyle X'leri O'lardan ayırmayı dene.|Draw a square with opposite corners X and O: try separating them with one straight ruler line.",
        pedagogy: "Gizli katman ihtiyacını geometrik olarak keşfettirir.|Motivates hidden layers geometrically."
      },
      {
        id: "L5-Q3", cat: "prior", bloom: "Anlama|Understand",
        step: "1. Ders · 5 dk Ön Bilgi|Session 1 · 5 min Prior Knowledge",
        q: "'Yapay Sinir Ağı' teriminde 'beyin' benzetmesi kullanılsa da insan beyninden en önemli farkları nelerdir?|Even though we call it an 'Artificial Neural Network', how does it fundamentally differ from a human brain?",
        expected: "Yapay sinir ağı sadece sayıları çarparak ve hataya göre ağırlık güncelleyerek çalışır; bilinci, duygusu, gerçek yaşam deneyimi veya biyolojik yapısı yoktur.|It only multiplies numbers and updates weights from error; it has no consciousness, feelings, lived experience, or biological cells.",
        alternatives: ["Matematiksel fonksiyonlardan oluşur, insan gibi düşünmez veya hissetmez.|It is a mathematical function—it does not think or feel like a human.", "İnsan beyninden ilham alan ama çok basitleştirilmiş bir sayısal modeldir.|A simplified numeric model inspired by, not equal to, a human brain."],
        incomplete: "Hiçbir farkı yoktur, küçük bir insan beynidir.|There is no difference; it is a mini human brain.",
        prompt: "3B ekrandaki nöron küreleri aslında arka planda hangi işlemi yapıyor: duygu mu, çarpma-toplama mı?|What do those 3D spheres actually compute underneath: feelings or multiplication and addition?",
        pedagogy: "'Yapay zekâ insan gibi düşünür' yanılgısını baştan engeller.|Prevents the 'AI thinks like humans' misconception upfront."
      },
      {
        id: "L5-Q4", cat: "explore", bloom: "Uygulama|Apply",
        step: "1. Ders · 15 dk Rehberli Simülasyon|Session 1 · 15 min Guided Simulation",
        q: "Çapraz XOR deseninde 0 gizli katmandan 1 gizli katmana (6 nöron) geçtiğinde 3B karar yüzeyinde ne değişti?|What changed on the 3D decision surface in Cross XOR when you went from 0 hidden layers to 1 hidden layer (6 neurons)?",
        expected: "Düz bir levha gibi kalan yüzey, gizli katman eklenince esnek bir tepe/vadi gibi büküldü ve iki mavi köşeyi yükseltip iki mercan köşeyi alçaltarak %95+ başarıya ulaştı.|The flat plane bent into hills and valleys, lifting both blue corners and lowering both coral corners to exceed 95% accuracy.",
        alternatives: ["Düz çizgi yerine kıvrımlı 3B yüzey oluştu ve çapraz köşeler ayrıldı.|A curved 3D surface replaced the flat ramp and separated opposite corners.", "Gizli nöronların birleşimi karmaşık desenleri ayırmayı sağladı.|Combining hidden neurons separated the complex pattern."],
        incomplete: "Sadece renkler parlaklaştı.|Only the colours got brighter.",
        prompt: "'3B Yüzey' görünümünde 0 katman ile 6 nöronlu katmanı yan yana incele: yüzey düz mü, bükülü mü?|Inspect '3D Surface' for 0 layers vs. 6 hidden neurons: flat or curved?",
        pedagogy: "Gizli katmanın doğrusal olmayan (non-linear) temsil gücünü görselleştirir.|Visualises non-linear representation power."
      },
      {
        id: "L5-Q5", cat: "explore", bloom: "Uygulama|Apply",
        step: "1. Ders · 15 dk Rehberli Simülasyon|Session 1 · 15 min Guided Simulation",
        q: "Geri yayılım (backpropagation) sekmesinde eğitim adımları ilerlerken 'kayıp (loss)' değeri ile bağlantı çizgileri nasıl değişti?|As training steps progressed in Backpropagation, how did the loss value and connection weights change?",
        expected: "Kayıp değeri aşağı doğru düşerken hatayı azaltmak için nöronlar arası ağırlık çizgilerinin kalınlığı ve rengi (işareti) adım adım güncellendi.|As loss dropped downward, connection thicknesses and signs (colours) updated step-by-step to reduce error.",
        alternatives: ["Hata azaldıkça ağırlıklar kararlı bir düzene oturdu.|As error fell, weights settled into effective values.", "Çıkıştaki hata geriye taşınarak her bağlantının ağırlığı düzeltildi.|Output error flowed backward to adjust each weight."],
        incomplete: "Kayıp değeri arttıkça ağ daha iyi oldu.|Higher loss meant a better network.",
        prompt: "Kayıp değeri 0.69'dan 0.08'e düştüğünde ağın tahminleri gerçeklere yaklaştı mı, uzaklaştı mı?|When loss drops from 0.69 to 0.08, are predictions closer to or farther from targets?",
        pedagogy: "Kayıp (loss) ve ağırlık güncellemesi arasındaki nedenselliği netleştirir.|Clarifies the causal link between loss and weight updates."
      },
      {
        id: "L5-Q6", cat: "explore", bloom: "Uygulama|Apply",
        step: "2. Ders · 15 dk Aşama 4 Uygulama|Session 2 · 15 min Phase 4 Practice",
        q: "Aşama 4 'Tek nöronu eğit' uygulamasında başlangıç ağırlığı −1 iken 10 eğitim adımı çalıştırdığında ağırlık (w) ve kayıp nasıl değişti?|In Phase 4 'Train a single neuron', starting at weight −1, how did weight (w) and loss change over 10 epochs?",
        expected: "Her adımda gradyan güncellemesiyle ağırlık negatiften pozitife doğru arttı, eğitim kaybı düştü ve görmediği 6 saksının tamamı (6/6) doğru sınıflandırıldı.|Gradient updates moved weight from negative to positive, training loss dropped, and all 6 unseen pots were classified correctly (6/6).",
        alternatives: ["w ters işaretten doğru işarete döndü ve test 6/6 oldu.|w flipped from wrong sign to positive and test reached 6/6.", "Eğitim hatası her turda küçüldü.|Training loss decreased each epoch."],
        incomplete: "Ağırlık aynı kaldı.|Weight stayed unchanged.",
        prompt: "Uygulamadaki 0. adım ve 10. adım satırlarındaki w ve loss sayılarını karşılaştır.|Compare w and loss at epoch 0 vs. epoch 10 in the app.",
        pedagogy: "Gerçek gradyan inişi (gradient descent) matematiğini şeffaf olarak gösterir.|Makes real gradient descent transparent."
      },
      {
        id: "L5-Q7", cat: "analyze", bloom: "Analiz|Analyze",
        step: "2. Ders · 10 dk Deney Rotası|Session 2 · 10 min Inquiry Trail",
        q: "Deney Rotası'nda kuruluk değerleri 1, 2, 3, 4, 5, 6 iken 'kuruluk × ağırlık ≥ 6' kuralında ağırlık 1'den 3'e çıkınca sulanan bitki sayısı neden 1'den 5'e yükseldi?|In the Inquiry Trail (dryness 1..6; water if dryness × weight ≥ 6), why did watered plants rise from 1 to 5 as weight went from 1 to 3?",
        expected: "Ağırlık 3 ile çarpılınca 2, 3, 4, 5 ve 6 kuruluğundaki bitkilerin tümü 6 eşiğini aştı (6, 9, 12, 15, 18); bitkilerin kuruluğu değişmeden sadece ağırlığın büyütme etkisi değişti.|Multiplying by 3 pushed dryness 2..6 above threshold 6 (6..18); plant dryness never changed, only the weight's scaling effect.",
        alternatives: ["Aynı girdiler daha büyük bir katsayıyla çarpıldığı için eşiği aşan sayı arttı.|Multiplying the same inputs by a larger weight pushed more over threshold.", "Ağırlık girdinin etkisini 3 katına çıkardı.|Weight tripled each input's influence."],
        incomplete: "Bitkiler daha çok kurudu.|The plants became drier.",
        prompt: "İki denemede de 6 bitkinin kuruluk sayıları neydi? Değişen tek şey neydi?|What were the 6 dryness numbers in both trials? What single control changed?",
        pedagogy: "Parametre değişimi ile veri değişimini ayırır.|Separates parameter change from input data change."
      },
      {
        id: "L5-Q8", cat: "analyze", bloom: "Analiz|Analyze",
        step: "2. Ders · 15 dk Aşama 4 Uygulama|Session 2 · 15 min Phase 4 Practice",
        q: "Aşama 4'te 'Sahte etiket (sticker)' açıldığında eğitim doğruluğu 6/6 olmasına rağmen test doğruluğu neden düştü?|In Phase 4, why did unseen test accuracy drop when 'Spurious sticker' was turned on even though training accuracy stayed 6/6?",
        expected: "Nöron gerçek kuruluk yerine eğitimde tesadüfen uyuşan sahte etikete yüksek ağırlık verdi; test saksılarında etiket işareti değişince yanlış kararlar üretti.|The neuron relied on the spurious sticker that happened to correlate in training; when the sticker flipped at test time, predictions failed.",
        alternatives: ["Gerçek kural yerine kolay kısayolu (etiketi) ezberledi.|It memorised an easy shortcut (the sticker) instead of the true signal.", "Eğitim kaybı düşerken test kaybı yükseldi (aşırı öğrenme).|Training loss fell while test loss rose (overfitting)."],
        incomplete: "Nöron yeterince adım eğitilmedi.|The neuron did not train enough epochs.",
        prompt: "Eğitim kaybı ile test kaybı sütunlarına bak: sahte etiket açıkken ikisi aynı yönde mi hareket ediyor?|Watch train loss vs. test loss with the sticker on: do they move in the same direction?",
        pedagogy: "Sahte korelasyon (spurious correlation) ve aşırı öğrenmeyi tek nöronda berraklaştırır.|Clarifies spurious correlation and overfitting in a single neuron."
      },
      {
        id: "L5-Q9", cat: "analyze", bloom: "Değerlendirme|Evaluate",
        step: "2. Ders · 5 dk Tartışma|Session 2 · 5 min Debrief",
        q: "Gürültülü sınav veri setinde Dev Ağ (8+8) eğitimde %91 ama testte %75 alırken, Sade Ağ veya L2 açık ağ testte %88–90+ aldı. Neden daha küçük/düzenli ağ kazandı?|On the noisy exam dataset, Big Net (8+8) got 91% train / 75% test while Simple Net or L2 scored 88–90%+ on test. Why did the simpler/regularised net win?",
        expected: "Dev ağ gürültülü tekil noktaları bile kıvrımlarla ezberlediği için yeni noktalarda yanıldı; sade ağ veya L2 düzenlileştirme daha pürüzsüz bir sınır çizip genel kuralı yakaladı.|The huge net twisted around noisy points and failed on new data; the simpler/L2 net kept a smoother boundary capturing the true pattern.",
        alternatives: ["Büyük ağ gürültüyü ezberledi (aşırı öğrenme), küçük ağ genel deseni öğrendi.|Big net memorised noise (overfit); simpler net learned the general trend.", "L2 ağırlıkları dizginleyerek aşırı kıvrımları engelledi.|L2 constrained weights to stop jagged overfitting."],
        incomplete: "Küçük ağ daha hızlı olduğu için daha doğrudur.|Smaller nets are more accurate simply because they are faster.",
        prompt: "3B karar yüzeyinde Dev Ağın tepesi pürüzsüz müydü, yoksa sivri girintili çıkıntılı mıydı?|Was the Big Net's 3D hill smooth, or full of jagged spikes around individual dots?",
        pedagogy: "Model kapasitesi ile genelleme dengesini (bias-variance sezgisi) öğretir.|Builds intuitive bias-variance / regularisation understanding."
      },
      {
        id: "L5-Q10", cat: "transfer", bloom: "Uygulama|Apply",
        step: "2. Ders · 5 dk Tartışma|Session 2 · 5 min Debrief",
        q: "Matematik sınavına hazırlanırken çözüm mantığını öğrenmek yerine yalnızca çalışma kâğıdındaki 10 sorunun şıklarını (A, C, B...) ezberleyen bir öğrenci hangi AI kavramına benzer bir hata yapıyor?|A student memorises the answer letters (A, C, B...) of 10 practice questions instead of learning the method and struggles on the real exam. Which AI concept does this match?",
        expected: "Aşırı öğrenme (overfitting): Çalışma kâğıdında %100 yapsa da gerçek sınavda yeni sorular gelince başarısı hızla düşer.|Overfitting: they score 100% on the practice sheet but drop sharply on unseen exam questions.",
        alternatives: ["Eğitim verisini ezberleyip genelleme yapamama.|Memorising training data without generalising.", "Aşırı öğrenme — yüksek eğitim puanı, düşük test puanı.|Overfitting — high train score, low test score."],
        incomplete: "Geri yayılım yapıyor.|They are doing backpropagation.",
        prompt: "Çalışma kâğıdı 'eğitim verisi', gerçek sınav 'test verisi' ise bu öğrencinin puanları nasıl olur?|If the worksheet is training data and the real exam is test data, how will their two scores compare?",
        pedagogy: "Aşırı öğrenmeyi öğrencinin kendi çalışma deneyimiyle kalıcılaştırır.|Anchors overfitting to students' own study habits."
      },
      {
        id: "L5-Q11", cat: "transfer", bloom: "Değerlendirme|Evaluate",
        step: "2. Ders · 5 dk Çıkış Bileti|Session 2 · 5 min Exit Ticket",
        q: "Bir öğrenci 'Daha fazla katman ve nöron eklersem modelim her zaman daha iyi olur' diyor. Bu genellemeyi hangi kanıtla düzeltirsin?|A classmate claims, 'Adding more layers and neurons always makes a model better.' What evidence corrects this claim?",
        expected: "Veri az veya gürültülüyse aşırı büyük ağlar gürültüyü ezberleyip test başarısını düşürür; ağ boyutu problemin karmaşıklığına ve veri miktarına uygun seçilmelidir.|When data is small or noisy, overly large networks memorise noise and hurt test accuracy; network size must match task complexity and data size.",
        alternatives: ["Aşırı öğrenme deneyinde 8+8 ağ, sade ağdan daha düşük test puanı aldı.|In the overfitting lab, the 8+8 net scored lower on test than the simpler net.", "Eğitim başarısı artsa da test başarısı düşebilir.|Training accuracy may rise while unseen test accuracy falls."],
        incomplete: "Evet, ne kadar büyükse o kadar zekidir.|Yes, bigger is always smarter.",
        prompt: "Çok basit iki küme verisi için 10 katmanlı dev bir ağ kurmak gerekli midir, hangi riski doğurur?|For two simple clusters, is a 10-layer giant net needed—what risk does it bring?",
        pedagogy: "'Daha büyük sinir ağı her zaman iyidir' yanılgısını kanıtla çürütür.|Refutes 'bigger neural net is always better' with lab evidence."
      },
      {
        id: "L5-Q12", cat: "transfer", bloom: "Yaratma|Create",
        step: "2. Ders · 5 dk Çıkış Bileti|Session 2 · 5 min Exit Ticket",
        q: "Küçük ve biraz gürültülü bir öğrenci el yazısı veri setiyle sinir ağı kuruyorsun. Yeni yazılarda en iyi genelleme için hangi 3 önlemi alırsın?|You are building a neural network on a small, slightly noisy handwriting dataset. Name 3 steps for strong generalisation on new writing.",
        expected: "1) Aşırı büyük olmayan dengeli bir ağ mimarisi seçmek, 2) L2 düzenlileştirme kullanmak ve eğitim-test ayrımını sürekli izlemek, 3) Mümkünse daha fazla ve çeşitli temiz örnek toplamak.|1) Choose a right-sized architecture, 2) Use L2 regularisation and monitor train vs. test separately, 3) Gather more diverse, cleanly labelled examples.",
        alternatives: ["L2 açmak, sade ağ seçmek, test kaybı artmaya başlayınca eğitimi durdurmak.|Enable L2, keep the net modest, stop training if test loss starts climbing.", "Sahte ipuçlarını (kağıt çizgisi/renk) temizleyip L2 ile dengeli ağ eğitmek.|Remove spurious cues (paper colour) and train a regularised net."],
        incomplete: "Ağı 100 katmanlı yapıp 10.000 adım eğitirim.|Make it 100 layers and train 10,000 steps.",
        prompt: "Eğitim puanı artarken test puanı düşmeye başlarsa eğitime devam etmek doğru mu?|If test accuracy starts falling while training rises, should you keep training longer?",
        pedagogy: "Uygulamalı model tasarımı ve erken durdurma/düzenlileştirme bilinci kazandırır.|Builds practical regularisation and evaluation judgment."
      }
    ],
    misconceptions: [
      {
        id: "L5-M1",
        belief: "Daha büyük ve daha çok nöronlu sinir ağı her zaman daha doğru sonuç verir.|A larger neural network with more neurons always gives better results.",
        cause: "'Daha büyük makine = daha güçlü' varsayımı.|Assuming bigger always equals stronger.",
        truth: "Küçük veya gürültülü verilerde aşırı büyük ağlar gürültüyü ezberleyip (overfitting) test başarısını düşürür.|On small or noisy datasets, oversized networks memorise noise (overfit) and worsen unseen test performance.",
        probe: "Gürültülü sınavda 8+8 Dev Ağ neden 3 nöronlu Sade Ağdan daha düşük test puanı alabildi?|Why did the 8+8 Big Net score lower on test than the 3-neuron Simple Net on noisy data?",
        fix: "Yapay Beyin Stüdyosu 'Aşırı öğrenme' sekmesinde Dev Ağ vs. Sade Ağ / L2 test puanlarını kıyaslayın.|Compare Big Net vs. Simple Net / L2 test scores in the Overfitting tab."
      },
      {
        id: "L5-M2",
        belief: "Eğitim başarısı yüksekse model kesinlikle başarılıdır.|High training accuracy guarantees a successful model.",
        cause: "Sadece tek başarı yüzdesine bakıp test setini unutma.|Looking at only one score and ignoring the unseen test split.",
        truth: "Eğitim başarısı ezberleme nedeniyle yüksek olabilir; gerçek başarı yalnızca ayrılmış test verisinde ölçülür.|High training accuracy can come from memorisation; real success is judged on unseen test data.",
        probe: "Aşama 4'te sahte etiket açıkken eğitim 6/6 ama test neden düşük çıktı?|In Phase 4 with the spurious sticker on, why was train 6/6 while test failed?",
        fix: "Aşama 4 'Tek nöronu eğit' uygulamasında 'Sahte etiket' seçeneğini açıp eğitim ve test kayıplarını yan yana izleyin.|Toggle the spurious sticker in Phase 4 and watch train vs. test loss diverge."
      },
      {
        id: "L5-M3",
        belief: "Tek bir nöron yeterince uzun eğitilirse her deseni çözebilir.|One single neuron can solve any pattern if trained long enough.",
        cause: "Eğitim adım sayısının mimari sınırını aşabileceğini sanma.|Thinking more epochs can overcome architectural limits.",
        truth: "Tek nöron yalnızca düz (doğrusal) bir karar sınırı çizebilir; XOR veya iç içe halka için mutlaka gizli katman gerekir.|A single neuron can only draw a flat linear boundary; XOR and concentric rings require hidden layers.",
        probe: "0 gizli katmanla Çapraz XOR'da 500 adım eğitsek yüzey bükülür mü?|If we train 0 hidden layers for 500 epochs on XOR, does the plane bend?",
        fix: "Yapay Beyin Stüdyosu 'Gizli katman' sekmesinde 0 katman ile 1 gizli katmanı (6 nöron) XOR üzerinde deneyin.|Test 0 hidden layers vs. 1 hidden layer (6 neurons) on XOR."
      },
      {
        id: "L5-M4",
        belief: "Öğrenme hızını (η) en yükseğe almak ağı en iyi hâle getirir.|Maximising learning rate (η) trains the best model.",
        cause: "'Daha hızlı öğrenmek daha iyidir' düşüncesi.|Assuming faster steps always learn better.",
        truth: "Çok yüksek öğrenme hızı ağırlıkları en iyi noktanın ötesine zıplatır; kayıp kararsızlaşıp sıçrar.|Too high a learning rate overshoots the minimum, causing loss to bounce or diverge.",
        probe: "Karanlıkta vadi dibini ararken dev adımlar atarsan çukurun dibine mi inersin yoksa karşı yamaca mı atlarsın?|Taking giant leaps in the dark to find a valley floor—do you land at the bottom or overshoot?",
        fix: "Geri yayılım sekmesinde düşük, orta ve çok yüksek öğrenme hızıyla kayıp grafiğini kıyaslayın.|Compare loss curves at low, medium, and very high learning rates."
      },
      {
        id: "L5-M5",
        belief: "Yapay sinir ağları insan beyniyle aynı şekilde bilinçli olarak düşünür.|Artificial neural networks think consciously just like a human brain.",
        cause: "'Yapay Beyin' ve 'Nöron' terimlerinin birebir alınması.|Taking 'Artificial Brain' and 'Neuron' literally.",
        truth: "Yapay nöron yalnızca çarpma, toplama ve aktivasyon fonksiyonu uygulayan matematiksel bir birimdir; bilinci yoktur.|An artificial neuron is purely a mathematical unit (multiply, sum, activate) with no consciousness.",
        probe: "Aşama 3'teki bahçe nöronu bitkilerin susadığını 'hissediyor' mu, yoksa kuruluk × ağırlık ≥ 6 mı hesaplıyor?|Does the garden neuron feel thirsty plants, or compute dryness × weight ≥ 6?",
        fix: "Aşama 3 ve Aşama 4'te ağırlık güncellemesinin (w + dw) açık formülünü tahtada gösterin.|Show the transparent update math (w + dw) in Phase 3 and Phase 4."
      }
    ]
  };
})(typeof window !== "undefined" ? window : globalThis);
