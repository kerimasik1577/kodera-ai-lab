/*
 * Kodera AI Lab — Phase 5A Teacher Curriculum Pack 4 (Labs 9, 10, 11)
 *   [9]  Gerçek mi, Yapay mı? (Real or AI? Detective) — Week 10
 *   [10] Adil Yapay Zekâ Mahkemesi (Fair AI Courtroom) — Week 11
 *   [11] Akıllı Sistem Mucidi (Smart System Inventor / Swarm & Capstone) — Week 12
 */
(function (root) {
  const T = (root.__KODERA_P5_TEACHER__ = root.__KODERA_P5_TEACHER__ || {});

  // ---------------------------------------------------------------------------
  // LAB 9 — GERÇEK Mİ, YAPAY MI? (Real or AI? Detective · Week 10)
  // ---------------------------------------------------------------------------
  T[9] = {
    labIdx: 9,
    slug: "detective",
    week: 10,
    lesson: {
      title: "Gerçek mi, Yapay mı?: Deepfake, Fizik Kanıtı, C2PA ve Kaynak İzleme|Real or AI?: Deepfakes, Physical Evidence, C2PA & Source Tracing",
      grade: "5–8",
      totalMin: 80,
      objectives: [
        "3B gölge ve ayna fiziği tutarsızlıklarını incelerken 'Kanıt yetersiz' kararının ne zaman bilimsel olarak doğru olduğunu kavramak.|Inspect 3D shadow/mirror physics while recognising when 'Insufficient evidence' is the right verdict.",
        "C2PA içerik kayıtlarının kapsamını ve eksik meta verinin tek başına sahtecilik kanıtı olmadığını açıklamak.|Explain C2PA Content Credentials and why missing metadata alone does not prove forgery.",
        "Gerçek bir fotoğrafın yanlış bağlamda (eski tarih/yanlış başlık) dezenformasyon oluşturabileceğini kaynak izlemeyle kanıtlamak.|Prove via source tracing how an authentic photo in a false context still spreads misinformation."
      ],
      outcomes: [
        { id: "L9-O1", text: "Gölge ve ayna incelemelerinde çelişki, tutarlılık ve 'kanıt yetersiz' durumlarını kanıta dayalı ayırır.|Distinguishes inconsistency, consistency, and 'insufficient evidence' in shadow and mirror cases." },
        { id: "L9-O2", text: "C2PA dijital imzasının neyi doğruladığını ve kaydın yokluğunun neden tek başına 'sahte' demek olmadığını açıklar.|Explains what C2PA verifies and why absent metadata alone never proves a fake." },
        { id: "L9-O3", text: "Senkronize bot ağı davranışları ile doğal insan hesap akışını veriye bakarak ayırt eder.|Distinguishes coordinated bot-network activity from natural human posting patterns." },
        { id: "L9-O4", text: "Gerçek görsel + yanlış başlık tuzaklarını birincil ve bağımsız kaynakları kontrol ederek çözer.|Resolves authentic-photo + false-caption traps by checking primary and independent sources." }
      ],
      prerequisites: [
        "Işık kaynağına göre gölge yönü (fen bilgisi).|Basic shadow direction relative to a light source.",
        "Üretken görsel kavramı (Hafta 8) ve kaynak doğrulama (Hafta 7).|Generative visuals (Week 8) and source checking (Week 7)."
      ],
      materials: [
        "Kodera AI Lab açık cihazlar (3B Dedektif İnceleme Masası).|Student devices running Kodera AI Lab (3D Forensic Inspection Table).",
        "A4 Gerçek mi, Yapay mı? çalışma kâğıdı.|Printed A4 Real or AI? worksheet."
      ],
      concepts: [
        "Deepfake / Sentetik medya|Deepfake / Synthetic media",
        "Fiziksel tutarlılık (Gölge & Ayna)|Physical consistency (Shadow & Mirror)",
        "Kanıt yetersiz|Insufficient evidence",
        "C2PA İçerik Kaydı|C2PA Content Credentials",
        "Bağlam dışı gerçek görsel|Out-of-context real image",
        "Bot ağı (Koordineli paylaşım)|Bot network (Coordinated sharing)"
      ],
      methods: [
        "3B adli inceleme vakaları|3D forensic case investigations",
        "Yanal okuma ve kaynak izleme atölyesi|Lateral reading & source-tracing workshop",
        "Kanıta dayalı karar tartışması|Evidence-based verdict debate"
      ],
      session1: [
        {
          min: 5,
          phase: "Dikkat Çekme & Günlük Hayat Problemi|Hook & Daily-Life Problem",
          teacher: "Sınıf sohbet grubunda 'Yarın kar tatili!' yazılı çok gerçekçi bir ekran görüntüsü veya 'Dünkü fırtına' başlıklı çarpıcı bir fotoğraf paylaşıldığını anlatır: 'Hemen paylaşır mısın, önce ne kontrol edersin?'|Presents a viral 'School closed tomorrow!' screenshot or 'Yesterday's storm' photo in a class chat: 'Share immediately, or check first—and how?'",
          student: "İlk tepkisini ve hangi kanıtları arayacağını sınıfla paylaşır.|Shares initial reaction and lists clues they would check first."
        },
        {
          min: 5,
          phase: "Ön Bilgileri Etkinleştirme|Activating Prior Knowledge",
          teacher: "3 ön bilgi sorusu yöneltir; 'Görsel çok gerçekçiyse kesin gerçek midir?' ve 'Hafif bulanıksa kesin AI mıdır?' ikilemini açar.|Poses 3 prior-knowledge questions, challenging both 'realistic = real' and 'blurry = AI'.",
          student: "Eski kamera bulanıklığı, lens yansıması ve yapay üretim farkı üzerine fikir yürütür.|Considers camera blur/glare vs. AI generation."
        },
        {
          min: 10,
          phase: "Kavram Öğretimi|Concept Instruction",
          teacher: "3B Dedektif Masası'ndaki 4 aracı tanıtır: Gölge Avı (altın büyüteç tarayıcı), Ayna Testi, C2PA/Filigran Tarayıcı ve Bot Ağı Radarı; 'Kanıt yetersiz' seçeneğinin bilimsel dürüstlük olduğunu vurgular.|Introduces the 4 forensic tools on the 3D Table and stresses that 'Insufficient evidence' is a scientifically strong verdict when cues are missing.",
          student: "Güneş soldayken tutarlı gölgenin sağa düşmesi gerektiğini 3B sahneyi döndürerek doğrular.|Orbits the 3D park scene to confirm shadows fall opposite the top-left sun."
        },
        {
          min: 15,
          phase: "Rehberli Simülasyon (Gölge, Ayna, C2PA, Bot)|Guided Simulation (Shadow, Mirror, C2PA, Bot)",
          teacher: "Öğrencilerin Gölge Avı'nda Vaka A (çelişkili gölge) ve Vaka B (bulutlu hava → Kanıt yetersiz), Ayna Testi'nde Vaka A/B ve Filigran sekmesinde 3 kartı (özellikle C2PA eksik ama gerçek fotoğraf + eski tarihli başlık) incelemesini yönetir.|Guides inspection of Shadow Cases A & B (overcast → Insufficient), Mirror Cases A & B, and C2PA Cards 1–3 (including missing metadata + recycled caption).",
          student: "3B büyüteç tarayıcısını açar, her vakada gerekçeli karar verir ve C2PA yokluğunun tek başına sahtecilik olmadığını not eder.|Activates the 3D scanner, enters reasoned verdicts, and logs why missing C2PA does not equal fake."
        },
        {
          min: 5,
          phase: "Ara Değerlendirme|Mid-Lesson Check",
          teacher: "'Bulutlu havada net gölge görünmüyorsa neden kesin gerçek ya da kesin AI dememeliyiz?' sorusunu yoklar.|Checks: 'On an overcast day without sharp shadows, why must we avoid guessing either real or AI?'",
          student: "Işık dağınık olduğu için gölge testinin bilgi vermediğini, başka kanıt (kaynak/C2PA) gerektiğini söyler.|Explains diffuse light renders shadow tests inconclusive, requiring other evidence."
        }
      ],
      session2: [
        {
          min: 5,
          phase: "Tekrar & Bağlantı Kurma|Review & Reconnect",
          teacher: "Görsel ipuçlarının sınırını özetler: yapay zekâ yarın gölgeleri kusursuz çizse bile kaynak doğrulama her zaman geçerlidir.|Recaps limits of visual cues: even when AI renders flawless shadows, source verification remains essential.",
          student: "Görsel ipucu + C2PA + kaynak/bağlam üçlüsünü tekrarlar.|Recalls the triad: visual cues + C2PA + source/context."
        },
        {
          min: 10,
          phase: "Aşama 3 · Deney Rotası|Phase 3 · Inquiry Trail",
          teacher: "Dedektif Deney Rotası'nı (haberde gün, yer, etkinlik iddiaları; kontrol edilen 1, 2, 3 belge) açtırır.|Opens the Detective Inquiry Trail (date, place, event claims vs. 1, 2, 3 checked documents).",
          student: "Kontrol edilen belge 1 → 2 → 3 oldukça desteksiz iddia sayısının 2 → 1 → 0'a düştüğünü hesaplar ve geçen yılın fotoğrafının bugünü kanıtlamadığını savunur.|Computes unsupported claims dropping 2 → 1 → 0 and argues last year's photo cannot prove today's race."
        },
        {
          min: 15,
          phase: "Aşama 4 · Uygulama (Haberi İzine Kadar Takip Et)|Phase 4 · Hands-on (Trace a Story to Its Source)",
          teacher: "Aşama 4 'Haberi izine kadar takip et' uygulamasında öğrencilerin 3 vaka dosyasında hem birincil hem bağımsız kaynağı açmadan hüküm vermemesini ve belgelerin desteklediği sonuca ulaşmasını yönetir.|Runs Phase 4 'Trace a story to its source': opening both primary and independent sources across all 3 cases before deciding.",
          student: "3 vaka dosyasını tek tek açıp (doğrulanan, yanlış bağlam, kanıt yetersiz) yalnızca belgelerin desteklediği kararı verir.|Traces all 3 case files (verified, misattributed context, insufficient evidence) strictly from opened records."
        },
        {
          min: 5,
          phase: "Sonuçları Tartışma|Results Debrief",
          teacher: "'Gerçek bir kamera fotoğrafı nasıl yalan haberin parçası olabilir?' ve 'Bot ağı ile insan hesabı nasıl ayrılır?' sorularını tartışır.|Debriefs how authentic photos fuel false claims and how bot swarms differ from human accounts.",
          student: "Eski tarih/yanlış başlık tuzağını ve 7/24 saniyelik senkronize paylaşım izlerini örnek verir.|Cites recycled-date captions and 24/7 synchronised posting spikes."
        },
        {
          min: 5,
          phase: "Çıkış Bileti & Kısa Test|Exit Ticket & Quick Check",
          teacher: "Çıkış bileti ve Kısa Test'i uygular.|Administers exit ticket and Quick Check.",
          student: "Okul gazetesine gelen meta verisiz fotoğraf için 3 adımlık editör kontrol listesi yazar ve Kısa Test'i çözer.|Writes a 3-step editor checklist for a metadata-free submission and completes Quick Check."
        }
      ],
      assessment: "Biçimlendirici: Aşama 3 iddia–belge eşleşmesi + Aşama 4 3 vaka kaynak izleme. Özetleyici: Kısa Test (12 soru) ve Dedektif rubriği.|Formative: Phase 3 claim–source matching + Phase 4 3-case source tracing. Summative: 12-question Quick Check and Detective rubric.",
      differentiation: {
        support: "Aşama 4'te 'Kaynak 1 (Birincil) + Kaynak 2 (Bağımsız)' iki kutucuğu açılmadan karar tuşuna basılmaması kuralını görsel kontrol listesiyle verin.|Use a 2-checkbox checklist ensuring both Primary and Independent sources are opened before choosing a verdict.",
        core: "Gölge, Ayna, C2PA, Bot ve Aşama 4'ün 3 vakasının tamamını gerekçesiyle kaydettirin.|Log reasoned verdicts across Shadow, Mirror, C2PA, Bot, and all 3 Phase 4 cases.",
        extension: "Öğrencilere kendi uydurma ama gerçekçi bir 'eski fotoğraf + yeni başlık' vaka kartı ve 2 doğrulama kaynağı yazdırın.|Have students author a classroom 'recycled real photo + new caption' case card with 2 verification records."
      },
      closure: "Ana fikir: Gerçeklik dedektifliği yalnızca göze güvenmek değildir; fizik ipuçlarını, C2PA kayıtlarını, kaynak geçmişini ve bağlamı birlikte tartmak ve kanıt eksikse 'Kanıt yetersiz' diyebilmektir.|Key takeaway: Truth detection goes beyond eyeballing—weigh physics, C2PA, source history, and context, and say 'Insufficient evidence' when records fall short."
    },
    prep: {
      tech: [
        "3B WebGL destekli tarayıcı (3B Park, Ayna Odası, C2PA Kemeri ve Bot Ağı sahneleri için); tamamen çevrimdışı çalışır.|WebGL-capable browser for all 4 3D forensic stages; runs 100% offline."
      ],
      tools: [
        "Öğrenci cihazları, projektör, A4 Gerçek mi, Yapay mı? çalışma kâğıdı.|Student devices, projector, printed A4 Real or AI? worksheet."
      ],
      checklist: [
        "3B Dedektif Masası'nda 4 sahne türü (Gölge, Ayna, C2PA, Bot) ve Vaka B 'Kanıt yetersiz' test edildi.|Tested all 4 3D stages and Case B 'Insufficient evidence'.",
        "Aşama 4 'Haberi izine kadar takip et' 3 vaka dosyası doğrulandı.|Verified all 3 Phase 4 source-tracing cases.",
        "A4 çalışma kâğıdı ve ayrı cevap anahtarı hazırlandı.|Prepared A4 worksheet and separate answer key."
      ],
      simulations: [
        "3B Dedektif İnceleme Masası (Gölge, Ayna, C2PA Filigran, Bot Radarı, Büyük Sınav)|3D Forensic Table (Shadow, Mirror, C2PA, Bot Radar, Case Exam)",
        "Aşama 3 Deney Rotası (Gün, yer, etkinlik iddia doğrulaması)|Phase 3 Inquiry Trail (Date, place, event claim check)",
        "Aşama 4 Uygulaması: Haberi İzine Kadar Takip Et (3 vaka × 2 kaynak)|Phase 4 Practice: Trace a Story to Its Source (3 cases × 2 sources)"
      ],
      seating: "Eşli dedektif masaları; kanıtları tartışıp ortak hüküm vermeye uygun.|Paired detective desks ideal for debating evidence.",
      grouping: {
        individual: "Her öğrenci Büyük Sınav vakalarını ve Aşama 4 kaynak izlemeyi bağımsız tamamlar.|Each student completes Case Exam and Phase 4 independently.",
        group: "İki öğrenci 'Görsel Adli Uzman' ve 'Kaynak Muhabiri' rolünü üstlenerek her vaka için ortak rapor yazar.|Pairs split 'Visual Forensics' and 'Source Reporter' roles to write a joint case note."
      },
      troubleshooting: [
        { issue: "Öğrenci C2PA kaydı olmayan kartı otomatik 'Kesin AI' işaretliyor.|Student automatically marks a photo without C2PA as 'Definitely AI'.", fix: "Sosyal medya sitelerinin ve ekran görüntülerinin gerçek fotoğrafların meta verisini sıkça sildiğini hatırlatın; Kart 3'teki bağlam kontrolüne yönlendirin.|Remind them social platforms routinely strip metadata from real photos; direct them to check Card 3's context." }
      ],
      offline: "Bilgisayarsız 'Editör Masası 3 Zarf Oyunu': Öğretmen tahtaya çarpıcı bir okul haberi yazar ('Okul bahçesinde dün dev kar fırtınası!'). 3 kapalı zarf vardır: Zarf 1 (Fotoğraf gerçek ama 2022 tarihli), Zarf 2 (Dünkü meteoroloji: 18°C güneşli), Zarf 3 (Gönderen hesap dün açılmış ve saatte 90 paylaşım yapıyor). Öğrenciler zarf açmadan karar vermemeyi ve her zarfın hangi iddiayı çürüttüğünü deneyimler.|Unplugged 'Newsroom 3-Envelope Game': Post a dramatic school headline, then reveal 3 sealed evidence envelopes (authentic 2022 photo, yesterday's sunny weather log, newly made high-speed account) to practice source-based verdicts."
    },
    questions: [
      {
        id: "L9-Q1", cat: "prior", bloom: "Hatırlama|Remember",
        step: "1. Ders · 10 dk Kavram Öğretimi|Session 1 · 10 min Concept Instruction",
        q: "Yapay zekâ ile bir kişinin yüzünü, sesini veya hareketini gerçeğe çok benzer taklit eden sentetik medyaya ne ad verilir?|What do we call synthetic media that uses AI to closely imitate a person's face, voice, or movements?",
        expected: "Deepfake (derin sahte / sentetik medya).|Deepfake (synthetic media).",
        alternatives: ["Deepfake veya yapay sentetik içerik.|Deepfake or AI-generated synthetic media.", "Sentetik yüz/ses taklidi.|Synthetic face/voice imitation."],
        incomplete: "Filtre balonu.|Filter bubble.",
        prompt: "İngilizcedeki 'deep learning (derin öğrenme)' ve 'fake (sahte)' sözcüklerinin birleşiminden hangi terim doğmuştur?|Which term blends 'deep learning' and 'fake'?",
        pedagogy: "Temel kavramı doğru telaffuz ve kapsamıyla yerleştirir.|Establishes core vocabulary accurately."
      },
      {
        id: "L9-Q2", cat: "prior", bloom: "Anlama|Understand",
        step: "1. Ders · 5 dk Ön Bilgi|Session 1 · 5 min Prior Knowledge",
        q: "Bir fotoğrafın kenarında hafif bir bulanıklık veya odak kaybı varsa 'Bu kesin yapay zekâdır' diyebilir miyiz? Neden?|If a photo has slight edge blur or soft focus, can we say 'This is definitely AI'? Why?",
        expected: "Hayır; hareket eden kamera, düşük ışık, kirli lens veya dosya sıkıştırması gerçek fotoğraflarda da bulanıklık oluşturur. Görsel kusur tek başına AI kanıtı değildir.|No; camera motion, dim light, smudged lenses, or compression also blur real photos. Visual flaws alone never prove AI.",
        alternatives: ["Diyemeyiz, gerçek kameralar da bulanık çekebilir.|No, real cameras blur too.", "Tek bir küçük kusurla karar verilmez, kaynak ve ışık birlikte incelenmelidir.|One flaw isn't proof; check lighting and sources together."],
        incomplete: "Evet, gerçek fotoğraflar hep net olur.|Yes, real photos are always sharp.",
        prompt: "Koşarken telefonla çektiğin bir arkadaş fotoğrafında eller bulanık çıkabilir mi?|Can a photo you snap while running show blurry hands?",
        pedagogy: "'Hata varsa kesin AI' yanılgısını baştan kırar.|Dismantles the 'any visual flaw = AI' myth."
      },
      {
        id: "L9-Q3", cat: "prior", bloom: "Anlama|Understand",
        step: "1. Ders · 10 dk Kavram Öğretimi|Session 1 · 10 min Concept Instruction",
        q: "C2PA içerik kaydı (Content Credentials) bir görsel hakkında neyi görmemize yardımcı olur?|What does a C2PA Content Credential record help us verify about an image?",
        expected: "Görselin hangi kamera veya araçla oluşturulduğunu ve sonrasında hangi düzenlemelerden geçtiğini kriptografik imza zinciriyle doğrular (kaydı mevcut ve bozulmamışsa).|It shows a cryptographic provenance chain of which camera or tool created the image and what edits were applied—when present and intact.",
        alternatives: ["İçeriğin kökenini ve düzenleme geçmişini kaydeden dijital künyedir.|A digital provenance badge logging origin and edit history.", "Görselin kameradan mı yoksa AI aracından mı çıktığına dair imzalı kayıt sunar.|Signed metadata indicating camera capture vs. AI generation."],
        incomplete: "Fotoğrafın kaç kez beğenildiğini gösterir.|How many likes the photo got.",
        prompt: "Bir eserin müze sertifikası gibi, fotoğrafın 'nerede çekildi ve neyle düzenlendi' kaydı ne işe yarar?|Like a museum provenance certificate, what does a photo's creation/edit log help verify?",
        pedagogy: "C2PA'nın gerçek teknik kapsamını yaşa uygun biçimde tanıtır.|Introduces C2PA provenance accurately for ages 10–14."
      },
      {
        id: "L9-Q4", cat: "explore", bloom: "Uygulama|Apply",
        step: "1. Ders · 15 dk Rehberli Simülasyon|Session 1 · 15 min Guided Simulation",
        q: "Gölge Avı Vaka A'da güneş sol üstte, ağacın gölgesi sağa uzanırken Koda robotunun gölgesi sola (güneşe doğru) uzandı. 3B büyüteç tarayıcısı neyi ortaya çıkardı?|In Shadow Hunt Case A, the sun is top-left and the tree shadow falls right while Koda's shadow falls left toward the sun. What did the 3D scanner reveal?",
        expected: "Aynı tek ışık kaynağı altında iki nesnenin gölgesi zıt yönlere düşemez; bu fiziksel tutarsızlık görselin düzenlenmiş veya sentetik olabileceğine dair güçlü bir ipucu verdi.|Under one sun, two objects cannot cast shadows in opposite directions—a strong physical inconsistency suggesting synthesis or editing.",
        alternatives: ["Robotun gölgesi fizik kurallarıyla çelişti.|The robot's shadow violated shadow physics.", "Güneş ışınları ağacın gölgesiyle uyumlu ama robotun gölgesiyle çelişkili çıktı.|Sun rays matched the tree shadow but contradicted the robot's."],
        incomplete: "Robotun rengi yanlıştı.|The robot was the wrong colour.",
        prompt: "3B sahneyi üstten görünümle incele: ağaç gölgesi hangi yöne, robot gölgesi hangi yöne bakıyor?|Switch to Top view: which direction do the tree shadow and robot shadow point?",
        pedagogy: "Fiziksel tutarsızlık kanıtını 3B uzayda gözlemletir.|Grounds physical-consistency forensics in 3D space."
      },
      {
        id: "L9-Q5", cat: "explore", bloom: "Uygulama|Apply",
        step: "1. Ders · 15 dk Rehberli Simülasyon|Session 1 · 15 min Guided Simulation",
        q: "Gölge Avı Vaka B'de (bulutlu kapalı hava) ve Ayna Testi Vaka B'de (dar buğulu ayna) doğru karar neden 'Kanıt yetersiz' çıktı?|Why was 'Insufficient evidence' the right verdict in Shadow Case B (overcast) and Mirror Case B (narrow frosted mirror)?",
        expected: "Bulutlu havada net yönlü gölge oluşmaz, dar buğulu aynada ise mavi küre aynanın görüş alanı dışındadır; fizik testi iki tarafı da kanıtlamaya yetmez.|Overcast diffuse light casts no directional shadow, and the narrow frosted mirror crops out the cyan sphere—so visual tests cannot prove either verdict.",
        alternatives: ["Görüntü koşulları karar vermeye yetecek açık ipucu sunmuyor.|Scene conditions do not offer conclusive clues.", "Yetersiz kanıtla tahmin yürütmek yerine ek kaynak aranmalıdır.|Instead of guessing without evidence, seek additional records."],
        incomplete: "Çünkü ikisi de kesin yapay zekâdır.|Because both are definitely AI.",
        prompt: "Elinde kanıt yokken yazı-tura atar gibi 'Kesin gerçek' veya 'Kesin AI' demek bilimsel midir?|Is guessing 'Real' or 'AI' like a coin flip scientific when evidence is missing?",
        pedagogy: "Bilimsel ihtiyat ve 'kanıt yetersiz' okuryazarlığını ölçer.|Assesses scientific caution and recognising insufficient evidence."
      },
      {
        id: "L9-Q6", cat: "explore", bloom: "Uygulama|Apply",
        step: "1. Ders · 15 dk Rehberli Simülasyon|Session 1 · 15 min Guided Simulation",
        q: "Bot Dedektifi sekmesinde şüpheli bot ağı ile normal insan hesabının 3B radar görüntüsünde hangi iki farkı gözlemledin?|In Bot Detective, what two differences stood out on the 3D radar between the suspected bot swarm and the human account?",
        expected: "Bot hesabı onlarca uydu düğüme aynı saniyede senkronize yüksek hızlı kırmızı dalgalar fırlattı (7/24 uyku boşluğu yok); insan hesabı ise daha az bağlantıya aralıklı, düzensiz zamanlarda paylaşım yaptı.|The bot hub fired synchronised high-speed red pulses to many nodes 24/7 with zero rest; the human hub sent irregular, spaced-out posts.",
        alternatives: ["Senkronize hız + uyku molası olmaması vs. doğal aralıklı paylaşım.|Synchronised rapid bursts + 24/7 activity vs. spaced natural posting.", "Bot ağı aynı linki aynı saniyede onlarca hesaptan yaydı.|The bot swarm broadcast the same link simultaneously across accounts."],
        incomplete: "Bot hesabı daha az paylaşım yaptı.|The bot posted less often.",
        prompt: "3B ağdaki sarı/mavi veri toplarının çıkış zamanlamasına bak: birlikte mi patlıyorlar, tek tek mi gidiyorlar?|Watch the pulse orbs in 3D: do they fire in locked sync or individually?",
        pedagogy: "Koordineli yapay yayılım (inauthentic coordinated behaviour) işaretlerini öğretir.|Teaches signals of coordinated bot behaviour."
      },
      {
        id: "L9-Q7", cat: "analyze", bloom: "Analiz|Analyze",
        step: "1. Ders · 15 dk Rehberli Simülasyon|Session 1 · 15 min Guided Simulation",
        q: "C2PA taramasında Kart 3'te hiçbir dijital imza/meta veri bulunamadı. Buna bakarak 'Bu fotoğraf kesinlikle yapay zekâ üretimidir' diyebilir miyiz?|C2PA scanning found no digital signature or metadata on Card 3. Can we conclude 'This photo is definitely AI'?",
        expected: "Hayır; ekran görüntüsü almak, mesajlaşma uygulamasında paylaşmak veya eski kamera kullanmak gerçek fotoğrafların da meta verisini siler. Kaydın yokluğu tek başına sahtecilik kanıtı değildir; bağlam ve kaynak kontrol edilmelidir.|No; screenshots, social platforms, or older cameras strip metadata from real photos too. Missing C2PA alone never proves forgery—check source and context.",
        alternatives: ["C2PA olmaması yalnızca 'kayıt yok' demektir, sahte olduğunu kanıtlamaz.|Missing C2PA only means 'unrecorded', not 'fake'.", "Gerçek bir fotoğrafın meta verisi paylaşımda silinmiş olabilir.|A real photo's metadata may simply have been stripped on upload."],
        incomplete: "Evet, C2PA yoksa kesin sahtedir.|Yes, no C2PA means definitely fake.",
        prompt: "Telefonunla gerçek bir fotoğraf çekip WhatsApp'tan atsan C2PA veya kamera meta verisi silinebilir mi?|If you snap a real photo and forward it over chat, can metadata be stripped?",
        pedagogy: "C2PA eksikliğinin yanlış yorumlanmasını önler.|Prevents misinterpreting missing C2PA as proof of AI."
      },
      {
        id: "L9-Q8", cat: "analyze", bloom: "Analiz|Analyze",
        step: "2. Ders · 10 dk Deney Rotası|Session 2 · 10 min Inquiry Trail",
        q: "Tamamen gerçek bir kamera fotoğrafı nasıl olur da yine de yanlış bilgi (dezenformasyon) yayabilir?|How can a completely authentic camera photograph still spread misinformation?",
        expected: "Başka bir yılda, başka bir şehirde veya farklı bir olayda çekilmiş gerçek fotoğraf yeni ve yanlış bir başlıkla paylaşıldığında insanları yanıltır.|When an authentic photo from a different year, city, or event is shared under a false new caption, it misleads people.",
        alternatives: ["Eski tarihli gerçek fotoğraf 'dün oldu' diye paylaşılabilir.|An old real photo can be framed as 'happened yesterday'.", "Bağlamı (yer/tarih/olay) değiştirilerek sunulabilir.|Its context (time/place/event) can be falsified."],
        incomplete: "Gerçek fotoğraf hiçbir zaman yanlış bilgi vermez.|A real photo can never mislead.",
        prompt: "Aşama 4'te veya Kart 3'te fotoğrafın kendisi gerçek olduğu hâlde başlık neden yanlıştı?|In Phase 4 or Card 3, why was the claim false even though the photo itself was real?",
        pedagogy: "Dezenformasyonun çoğunun 'bağlam dışı gerçek medya' olduğunu kavratır.|Highlights out-of-context authentic media as a top misinformation vector."
      },
      {
        id: "L9-Q9", cat: "analyze", bloom: "Değerlendirme|Evaluate",
        step: "2. Ders · 15 dk Aşama 4 Uygulama|Session 2 · 15 min Phase 4 Practice",
        q: "Yapay zekâ modelleri yakında gölgeleri, elleri ve aynaları kusursuz çizmeye başlarsa bir görsele güvenip güvenmeyeceğimize nasıl karar veririz?|If AI soon renders flawless shadows, hands, and mirrors, how will we decide whether to trust a visual claim?",
        expected: "Yalnızca görsel hatalara bakmak yerine yanal okuma yaparız: ilk paylaşan kaynağı, bağımsız güvenilir haber/kurum kayıtlarını, tarih-yer tutarlılığını ve varsa C2PA geçmişini kontrol ederiz.|Instead of relying on visual glitches, we use lateral reading: trace the original publisher, check independent trusted records, verify date/location, and inspect provenance.",
        alternatives: ["Kaynak izleme, bağımsız doğrulama ve bağlam kontrolüyle karar veririz.|Source tracing, independent corroboration, and context checks.", "Görsel kusur aramaktan çok 'Kim, ne zaman, nereden paylaştı?' sorularını sorarız.|Focus on 'Who posted it, when, and what independent records agree?'"],
        incomplete: "Artık hiçbir şeyi kontrol edemeyiz.|We won't be able to verify anything anymore.",
        prompt: "Aşama 4 'Haberi izine kadar takip et' uygulamasında seni doğru karara götüren şey görsel miydi, iki farklı belge miydi?|In Phase 4, what led you to the right verdict—eyeballing or checking two independent records?",
        pedagogy: "Geleceğe dayanıklı (future-proof) dijital doğrulama alışkanlığı kazandırır.|Builds future-proof lateral reading habits."
      },
      {
        id: "L9-Q10", cat: "transfer", bloom: "Uygulama|Apply",
        step: "1. Ders · 5 dk Dikkat Çekme|Session 1 · 5 min Hook",
        q: "Sınıf sohbet grubunda 'Yarın okullar tatil!' yazan bir ekran görüntüsü paylaşıldı. Paylaşmadan önce yapacağın en doğru ilk adım nedir?|Someone shares a 'School closed tomorrow!' screenshot in the class group. What is the smartest first step before forwarding it?",
        expected: "Ekran görüntüsünü başkalarına iletmeden önce okulun veya valiliğin/MEB'in resmî web sitesini veya doğrulanmış duyuru kanalını kontrol ederim.|Before forwarding it, check the school's or Ministry/governor's official website or verified announcement channel.",
        alternatives: ["Resmî kurum duyurusundan teyit ederim.|Verify against the official institutional announcement.", "Tek bir ekran görüntüsüne güvenmem, öğretmen/okul kanalına bakarım.|Don't trust one screenshot; check official school channels."],
        incomplete: "Hemen bütün arkadaşlarıma iletirim ki haberleri olsun.|Forward it to everyone immediately.",
        prompt: "Bir ekran görüntüsünün metnini tarayıcıda 5 saniyede değiştirmek mümkün müdür?|Can someone edit text in a screenshot in 5 seconds?",
        pedagogy: "Dürtüsel paylaşım yerine 'dur–doğrula' refleksi oluşturur.|Builds the 'pause and verify' reflex."
      },
      {
        id: "L9-Q11", cat: "transfer", bloom: "Değerlendirme|Evaluate",
        step: "2. Ders · 5 dk Tartışma|Session 2 · 5 min Debrief",
        q: "Bir arkadaşın 'Fotoğraf çok gerçekçi, gölgeleri de düzgün; demek ki kesin gerçek' diyor. Bu mantıktaki boşluk nedir?|A friend says, 'It looks super realistic and the shadows match, so it must be real.' What is the flaw in that logic?",
        expected: "Modern üretken modeller gölgeleri ve ayrıntıları gerçekçi çizebilir; ayrıca fotoğraf gerçek bile olsa eski veya başka bir olaya ait olabilir. Görünüş tek başına doğruluk kanıtı değildir.|Modern generators can render realistic shadows, and even a real photo can be recycled from another event. Realism alone never proves a claim.",
        alternatives: ["Gerçekçi görünmek doğruluk garantisi değildir; kaynak ve tarih gerekir.|Realism is not truth; source and date checks are still required.", "Kusursuz çizilmiş bir AI görseli de olabilir, yanlış bağlamlı gerçek foto da.|It could be high-end AI or an out-of-context real photo."],
        incomplete: "Gölgeleri düzgünse kesinlikle gerçektir.|If shadows match, it is definitely real.",
        prompt: "İki farklı ihtimali düşün: (1) Çok iyi bir AI görseli, (2) 3 yıl öncesinin gerçek fotoğrafı. Gölgelere bakmak bu ikisini ayırır mı?|Could shadow physics distinguish a great AI image OR a 3-year-old real photo?",
        pedagogy: "'Gerçekçi = gerçek' yanılgısını eleştirel biçimde çözer.|Dismantles the 'realistic = real' fallacy."
      },
      {
        id: "L9-Q12", cat: "transfer", bloom: "Yaratma|Create",
        step: "2. Ders · 5 dk Çıkış Bileti|Session 2 · 5 min Exit Ticket",
        q: "Okul gazetesinin editörüsün. Sana bilinmeyen tek bir hesaptan meta verisiz ve çok çarpıcı bir fotoğraf geldi. Yayınlamadan önce uygulayacağın 3 adımlık doğrulama protokolü yaz.|As school newspaper editor, you receive a dramatic, metadata-free photo from one unknown account. Write a 3-step verification protocol.",
        expected: "1) Fotoğrafın ilk sahibini ve tarihini bulmak (ters görsel arama / birincil kaynak), 2) Olayı en az bir bağımsız güvenilir kaynaktan teyit etmek, 3) Yeterli kanıt yoksa 'Kanıt yetersiz' notuyla yayınlamayı bekletmek.|1) Trace original author and date (primary source), 2) Corroborate the event via at least one independent reliable record, 3) Hold publication as 'Insufficient evidence' if unverified.",
        alternatives: ["İlk kaynağı bul, bağımsız tanık/kurumla doğrula, doğrulanmazsa yayınlama.|Find primary source, cross-check independently, hold if unverified.", "Bağlamı kontrol et + görsel ipuçlarına bak + ikinci kaynak yoksa reddet.|Check context + inspect cues + require independent confirmation."],
        incomplete: "Çok dikkat çekici olduğu için hemen ilk sayfaya koyarım.|Put it on page 1 right away because it is eye-catching.",
        prompt: "Meta verisi yok diye fotoğrafı hemen 'sahte' ilan etmek mi doğru, yoksa kaynağı araştırıp kanıt aramak mı?|Should you immediately call it 'fake' for lacking metadata, or investigate primary sources?",
        pedagogy: "Sorumlu gazetecilik ve dijital doğrulama protokolünü sentezler.|Synthesises newsroom verification standards."
      }
    ],
    misconceptions: [
      {
        id: "L9-M1",
        belief: "Gerçekçi görünen ve gölgesi düzgün her görsel kesinlikle gerçektir.|Any realistic image with consistent shadows is definitely real.",
        cause: "Eski AI görsellerindeki bariz hatalara alışık olma.|Relying on outdated AI glitches.",
        truth: "Gelişmiş AI modelleri tutarlı ışık ve gölge üretebilir; ayrıca gerçek bir fotoğraf bile yanlış tarih/başlıkla sunulabilir.|Modern AI can produce coherent lighting, and real photos can still be misattributed.",
        probe: "Gölgeleri kusursuz ama kaynağı belirsiz bir habere hemen güvenebilir miyiz?|Can we trust an unsourced viral post just because its shadows look neat?",
        fix: "Aşama 4 'Haberi izine kadar takip et' uygulamasında gerçek fotoğraf + yanlış başlık vakasını çözün.|Solve the real-photo + wrong-context case in Phase 4."
      },
      {
        id: "L9-M2",
        belief: "Fotoğrafta bulanıklık, bozuk kenar veya garip bir detay varsa kesinlikle yapay zekâdır.|Any blur, artefact, or odd detail proves an image is AI-generated.",
        cause: "Her görsel kusuru yapay zekâya bağlama.|Attributing every photographic flaw to AI.",
        truth: "Kamera hareketi, düşük ışık, lens parlaması ve sıkıştırma gerçek fotoğraflarda da kusur yaratır.|Motion blur, low light, lens flare, and compression create flaws in real photos too.",
        probe: "Hareket hâlindeki bir bisikletlinin fotoğrafı bulanıksa bu AI kanıtı mıdır?|Is motion blur on a cyclist proof of AI?",
        fix: "Büyük Sınav vakalarında tek kusur yerine ışık + kaynak + bağlam bütününü değerlendirin.|Weigh full evidence (light + source + context) across Case Exam items."
      },
      {
        id: "L9-M3",
        belief: "C2PA kaydının veya meta verinin bulunmaması fotoğrafın sahte olduğunu kanıtlar.|Missing C2PA or metadata proves a photo is fake.",
        cause: "Kayıt yokluğunu 'kayıt bozulmuş/sahte' ile eş tutma.|Equating absence of metadata with forgery.",
        truth: "Sosyal medya platformları, ekran görüntüleri ve birçok kamera meta veriyi otomatik siler; yokluğu yalnız 'kayıt yok' demektir.|Social platforms, screenshots, and many cameras strip metadata; its absence only means 'no record'.",
        probe: "C2PA olmayan gerçek bir fotoğraf mümkün müdür?|Can a genuine camera photo lack C2PA metadata?",
        fix: "Filigran & C2PA sekmesinde Kart 3 (kayıt yok) incelemesini sınıfta yapın.|Inspect Card 3 (missing C2PA) in the Watermark & C2PA tab."
      },
      {
        id: "L9-M4",
        belief: "Dedektif her vakada mutlaka 'Gerçek' ya da 'Yapay' demek zorundadır.|A detective must always choose either 'Real' or 'AI'.",
        cause: "İkili cevap alışkanlığı ve belirsizlikten kaçınma.|Binary test mindset.",
        truth: "Bulutlu ışık, kısmi yansıma veya eksik kaynak durumunda en bilimsel ve doğru karar 'Kanıt yetersiz' demektir.|When lighting, framing, or sources are inconclusive, 'Insufficient evidence' is the right verdict.",
        probe: "Bulutlu havada gölge görünmüyorsa hangi karar bilimseldir?|When overcast skies erase shadows, which verdict is scientifically sound?",
        fix: "Gölge Vaka B ve Ayna Vaka B'de 'Kanıt yetersiz' kararını ve gerekçesini inceleyin.|Test Shadow Case B and Mirror Case B for 'Insufficient evidence'."
      },
      {
        id: "L9-M5",
        belief: "Bir görselin kendisi gerçekse üstündeki haber başlığı da doğrudur.|If the photo itself is authentic, the headline attached to it must be true.",
        cause: "Görsel doğrulama ile iddia doğrulamayı aynı sanma.|Conflating image authenticity with claim accuracy.",
        truth: "Yıllar öncesine veya başka bir şehre ait gerçek fotoğraflar yeni olaylara yapıştırılarak sıkça yanlış bilgi üretilir.|Authentic photos from past years or other places are frequently recycled with false captions.",
        probe: "2021'deki gerçek bir fırtına fotoğrafı 'Dün okulumuzda çekildi' diye paylaşılırsa haber doğru mudur?|If a real 2021 storm photo is posted as 'Taken yesterday at our school', is the post true?",
        fix: "Aşama 3 Deney Rotası ve Aşama 4 kaynak izleme vakalarını birlikte tamamlayın.|Complete Phase 3 Inquiry Trail and Phase 4 source tracing."
      }
    ]
  };

  // ---------------------------------------------------------------------------
  // LAB 10 — ADİL YAPAY ZEKÂ MAHKEMESİ (Fair AI Courtroom · Week 11)
  // ---------------------------------------------------------------------------
  T[10] = {
    labIdx: 10,
    slug: "fair",
    week: 11,
    lesson: {
      title: "Adil Yapay Zekâ Mahkemesi: Veri Önyargısı, Gizli Proxy, Gizlilik ve İnsan Denetimi|Fair AI Courtroom: Data Bias, Proxy Leaks, Privacy & Human Oversight",
      grade: "5–8",
      totalMin: 80,
      objectives: [
        "Eğitim verisindeki temsil dengesizliğinin gruplar arası kabul oranı farkını (yüzde puan / yp) nasıl doğurduğunu hesaplamak.|Calculate how representation imbalance creates acceptance-rate gaps in percentage points (pp).",
        "Hassas sütun silinse bile 'mahalle' veya 'servis süresi' gibi dolaylı (proxy) değişkenlerin önyargıyı nasıl taşıdığını göstermek.|Demonstrate how indirect proxy features (neighbourhood, commute time) carry bias even after sensitive columns are removed.",
        "Kişisel veri gizliliği, sınırda kararlarda insan denetimi ve itiraz hakkının neden vazgeçilmez olduğunu savunmak.|Justify data minimisation/privacy, human review on borderline cases, and right to appeal."
      ],
      outcomes: [
        { id: "L10-O1", text: "Veri önyargısının temsil eksikliğinden kaynaklandığını ve grup farkının yüzde puan (yp) olarak ölçüldüğünü açıklar.|Explains representation bias and expresses group disparities accurately in percentage points (pp)." },
        { id: "L10-O2", text: "Dolaylı (proxy) değişkenlerin gizli önyargı taşıdığını deneyle tespit edip giderir.|Detects and removes hidden proxy variables carrying indirect bias." },
        { id: "L10-O3", text: "Gereksiz kişisel verileri (TC no, ev adresi, şifre vb.) yapay zekâ tablolarından koruma ilkesini uygular.|Applies data minimisation to shield private personal attributes from AI tables." },
        { id: "L10-O4", text: "Tek bir sayısal metriği eşitlemenin yetmediğini; insan denetimi ve itiraz hakkının zorunlu olduğunu savunur.|Argues that equalising one metric is not enough—human oversight and appeal processes remain essential." }
      ],
      prerequisites: [
        "Yüzde (%) ile yüzde puan (yp) farkı.|Percentages (%) vs. percentage-point (pp) differences.",
        "Özellik (sütun) ve veri dengesizliği (Hafta 1).|Features and class imbalance (Week 1)."
      ],
      materials: [
        "Kodera AI Lab açık cihazlar (3B Adalet Terazisi sahnesi).|Student devices running Kodera AI Lab (3D Scale of Justice).",
        "A4 Adil Yapay Zekâ Mahkemesi çalışma kâğıdı.|Printed A4 Fair AI Courtroom worksheet."
      ],
      concepts: [
        "Veri önyargısı (Data bias)|Data bias",
        "Yüzde puan farkı (yp / pp)|Percentage-point gap (pp)",
        "Gizli proxy değişkeni|Hidden proxy variable",
        "Veri minimizasyonu & Gizlilik|Data minimisation & Privacy",
        "İnsan denetimi (Human-in-the-loop)|Human-in-the-loop oversight",
        "İtiraz hakkı|Right of appeal"
      ],
      methods: [
        "3B Adalet Terazisi simülasyonu|3D Balance Scale of Justice simulation",
        "Burs komisyonu etik vaka mahkemesi|Scholarship committee mock courtroom",
        "Hata türleri (kaçırılan vs. haksız kabul) analizi|Error breakdown (missed vs. false admit) analysis"
      ],
      session1: [
        {
          min: 5,
          phase: "Dikkat Çekme & Günlük Hayat Problemi|Hook & Daily-Life Problem",
          teacher: "Okul robotik kulübüne başvuruları değerlendiren bir yapay zekânın Grup A'dan %92, aynı yetenekteki Grup B'den %46 öğrenci seçtiğini anlatır: 'Bu neden olmuş olabilir?'|Presents a school club AI admitting 92% of Group A but only 46% of equally qualified Group B: 'How could this happen?'",
          student: "Geçmiş verilerdeki dengesizlik, kamera ışığı veya gizli ipuçları hakkında hipotezler üretir.|Hypothesises past data skew, lighting differences, or hidden cues."
        },
        {
          min: 5,
          phase: "Ön Bilgileri Etkinleştirme|Activating Prior Knowledge",
          teacher: "3 ön bilgi sorusu yöneltir; '%90 ile %60 arasındaki fark %30 değil, 30 yüzde puandır (30 yp)' kavramını netleştirir.|Poses 3 prior-knowledge prompts and clarifies percentage points (90% − 60% = 30 pp).",
          student: "İki farklı oran çifti için yüzde puan farkını hızlıca hesaplar.|Quickly computes percentage-point gaps for two example pairs."
        },
        {
          min: 10,
          phase: "Kavram Öğretimi|Concept Instruction",
          teacher: "3B Adalet Terazisi'ni tanıtır: sol kefede Grup A kristalleri, sağ kefede Grup B kristalleri, üstte Δ yp etiketi ve Koda Hâkimi + Gizlilik Kalkanı.|Introduces the 3D Scale of Justice: cyan Group A crystals, coral Group B crystals, Δ pp indicator, Judge Koda, and Privacy Shield.",
          student: "Terazinin eğilme açısıyla kabul oranı farkı arasındaki ilişkiyi gözlemler.|Links scale tilt directly to the acceptance-rate gap."
        },
        {
          min: 15,
          phase: "Rehberli Simülasyon (Geçmiş Önyargı, Proxy, Gizlilik)|Guided Simulation (Historical Bias, Proxy, Privacy)",
          teacher: "Öğrencilerin Grup B payını %45–50 aralığına getirip teraziyi dengelemesini (Δ ≤ 6 yp), ardından Gizli İpucu sekmesinde 'Mahalle' kapalıyken bile 'Okul Servis Süresi'nin neden hâlâ önyargı taşıdığını keşfetmesini sağlar.|Guides balancing Group B share to 45–50% (Δ ≤ 6 pp), then discovering in Proxy Leak why 'Commute Time' still tilts the scale even after 'Neighbourhood' is dropped.",
          student: "Temsil oranını ayarlar, proxy değişkenini kapatır ve Gizlilik Kalkanı'nda gereksiz kişisel verileri temizler.|Tunes representation share, drops the proxy leak, and removes private data in Privacy Shield."
        },
        {
          min: 5,
          phase: "Ara Değerlendirme|Mid-Lesson Check",
          teacher: "'İki gruptan %50–%50 örnek koyduk; artık tüm adalet sorunları bitti mi?' sorusunu tartışmaya açar.|Asks: 'We balanced the dataset 50%–50%; are all fairness problems solved forever?'",
          student: "Proxy değişkenleri, ışık/ölçüm farkları ve sınırda vakalardaki insan itirazı gerekliliğini sıralar.|Lists remaining issues: proxy features, measurement bias, and human appeal."
        }
      ],
      session2: [
        {
          min: 5,
          phase: "Tekrar & Bağlantı Kurma|Review & Reconnect",
          teacher: "Dört adalet sütununu özetler: dengeli veri, proxy temizliği, veri gizliliği ve insan denetimi.|Recaps four fairness pillars: balanced data, proxy audit, privacy, and human oversight.",
          student: "Dolaylı (proxy) değişkene kendi günlük yaşamından bir örnek verir.|Gives an everyday example of an indirect proxy variable."
        },
        {
          min: 10,
          phase: "Aşama 3 · Deney Rotası|Phase 3 · Inquiry Trail",
          teacher: "Adil YZ Deney Rotası'nı (grup başına 20 başvuru; A'da 16 kabul; B'de 6, 12, 16 kabul) açtırır.|Opens the Fair AI Inquiry Trail (20 applicants each; 16 admitted in A; 6, 12, 16 in B).",
          student: "Farkın 50 yp → 20 yp → 0 yp'ye indiğini hesaplar ve kabul oranları eşit olsa bile karar ölçütlerinin ve itirazların incelenmesi gerektiğini savunur.|Computes gap falling 50 → 20 → 0 pp and argues criteria and appeals still require review."
        },
        {
          min: 15,
          phase: "Aşama 4 · Uygulama (Burs Komisyonu)|Phase 4 · Hands-on (Scholarship Committee)",
          teacher: "Aşama 4 'Burs komisyonu' uygulamasında 12 öğrencinin burs dosyasını yönetir: başlangıçta mahalle proxy'si yüzünden Grup A'da 2 haksız kabul, Grup B'de 2 kaçırılan hak sahibi ve 67 yp fark vardır.|Runs Phase 4 'Scholarship committee' (12 applicants): initially neighbourhood proxy causes 2 false admits in A, 2 missed eligible learners in B, and a 67 pp gap.",
          student: "Mahalle proxy'sini ve gereksiz özel veriyi kapatır, sınırda dosyalar için insan incelemesini açar, 0 hata & 0 yp farka ulaşıp gerekçeli mahkeme kararını verir.|Removes proxy and private data, turns on human review, achieves 0 errors & 0 pp gap, and submits a reasoned ruling."
        },
        {
          min: 5,
          phase: "Sonuçları Tartışma|Results Debrief",
          teacher: "İnsan Onayı sekmesini hatırlatır: AI bir başvuruyu %52 gibi sınırda reddederse ne yapılmalıdır?|Debriefs Human-in-the-Loop: what should happen when an AI rejects an applicant at borderline 52%?",
          student: "Otomatik ret yerine şeffaf gerekçe, insan komisyonu incelemesi ve itiraz hakkını savunur.|Advocates human committee review, transparent reasons, and right of appeal."
        },
        {
          min: 5,
          phase: "Çıkış Bileti & Kısa Test|Exit Ticket & Quick Check",
          teacher: "Çıkış bileti ve Kısa Test'i uygular.|Administers exit ticket and Quick Check.",
          student: "Hastane randevu AI'sı için 4 maddelik adalet & gizlilik kontrol listesi yazar ve Kısa Test'i çözer.|Writes a 4-point fairness & privacy checklist for a hospital booking AI and completes Quick Check."
        }
      ],
      assessment: "Biçimlendirici: Aşama 3 yp hesabı + Aşama 4 0-hata burs komisyonu kararı. Özetleyici: Kısa Test (12 soru) ve Adil YZ rubriği.|Formative: Phase 3 pp math + Phase 4 zero-error ruling. Summative: 12-question Quick Check and Fair AI rubric.",
      differentiation: {
        support: "Aşama 4'te 12 başvuru satırında puanı ≥70 olanları işaretletip mahalle etkisinin kimleri haksız değiştirdiğini tek tek gösterin.|Highlight the ≥70 rows in Phase 4 so students directly spot the 4 students misclassified by the proxy.",
        core: "Dört ana sekmeyi (Geçmiş önyargı, Işık adaleti, Proxy, Gizlilik) ve Aşama 4 Burs Komisyonu kararını tamamlatın.|Complete all core tabs plus the Phase 4 Scholarship Committee ruling.",
        extension: "Belediye park bütçesini yalnız mobil uygulama şikâyetlerine göre dağıtan AI vakası için temsil eksikliği ve alternatif veri planı tasarlattırın.|Draft a bias audit and inclusive data plan for a city park budget AI fed only by smartphone complaints."
      },
      closure: "Ana fikir: Yapay zekâdaki adalet yalnızca sayıları eşitlemek değildir; temsil dengesi, dolaylı proxy temizliği, veri gizliliği ve insan itiraz mekanizmasının birlikte işlemesidir.|Key takeaway: AI fairness goes beyond balancing counts—it combines representative data, proxy audits, data privacy, and human appeal."
    },
    prep: {
      tech: [
        "3B WebGL destekli tarayıcı (3B Adalet Terazisi, Koda Hâkimi ve Gizlilik Kalkanı için); tamamen çevrimdışı çalışır.|WebGL-capable browser for the 3D Scale of Justice; runs 100% offline."
      ],
      tools: [
        "Öğrenci cihazları, projektör, A4 Adil Yapay Zekâ Mahkemesi çalışma kâğıdı.|Student devices, projector, printed A4 Fair AI Courtroom worksheet."
      ],
      checklist: [
        "3B Adalet Terazisi'nde Grup B=%46 ayarında terazinin dengelendiği (Δ ≤ 6 yp) doğrulandı.|Verified 3D Scale balances at Group B=46% (Δ ≤ 6 pp).",
        "Gizli İpucu (Okul Servis Süresi proxy) ve Aşama 4 Burs Komisyonu 0-hata çözümü test edildi.|Tested Proxy Leak (commute time) and Phase 4 zero-error ruling.",
        "A4 çalışma kâğıdı ve ayrı cevap anahtarı hazırlandı.|Prepared A4 worksheet and separate answer key."
      ],
      simulations: [
        "3B Adil Yapay Zekâ Mahkemesi (Geçmiş Önyargı, Işık Adaleti, Proxy, Gizlilik, İnsan Onayı)|3D Fair AI Courtroom (Historical Bias, Lighting, Proxy, Privacy, Human Loop)",
        "Aşama 3 Deney Rotası (20 başvuru kabul oranı yüzde puan farkı)|Phase 3 Inquiry Trail (20-applicant acceptance-rate pp gap)",
        "Aşama 4 Uygulaması: Burs Komisyonu (Proxy + Gizlilik + İnsan İncelemesi + Gerekçeli Karar)|Phase 4 Practice: Scholarship Committee (Proxy + Privacy + Human Review + Ruling)"
      ],
      seating: "Mahkeme/komisyon tartışmasına uygun 2'li veya 4'lü gruplar.|Pairs or 4-student committee tables suited for fairness deliberation.",
      grouping: {
        individual: "Her öğrenci 3B Teraziyi dengeleyip Aşama 4 Burs Komisyonu kararını bağımsız verir.|Each learner balances the 3D Scale and submits their Phase 4 ruling independently.",
        group: "4 kişilik komisyonda roller: Veri Denetçisi, Proxy Dedektifi, Gizlilik Koruyucusu ve İnsan Hâkimi.|In groups of 4: Data Auditor, Proxy Detective, Privacy Officer, and Human Reviewer."
      },
      troubleshooting: [
        { issue: "Öğrenci 'yüzde' ile 'yüzde puan (yp)' farkını karıştırıyor.|Student confuses percent (%) with percentage points (pp).", fix: "Somut örnek verin: %90 − %60 = 30 yp farktır; '%30 daha fazla' ifadesi 60'ın %30'u (+18 → %78) anlamına geldiği için yanıltıcı olur.|Use a concrete example: 90% − 60% = 30 pp, whereas '30% higher than 60%' would mean 78%." }
      ],
      offline: "Bilgisayarsız 'Burs Komisyonu Kart Mahkemesi': Aşama 4'teki 12 öğrenci kartını (6 Yakın Mahalle, 6 Uzak Mahalle; her iki grupta aynı başarı puanları 85, 74, 71, 68, 62, 53) dağıtın. 1. turda kural 'puan +8 (yakın) / −8 (uzak) ≥ 70' olsun: Grup A'dan 5, Grup B'den 1 öğrenci kazanır (67 yp fark!). 2. turda mahalle bonusunu kaldırıp yalnızca başarı ≥70 ve sınırda insan incelemesi uygulayın: iki gruptan da hak eden 3'er öğrenci (0 hata, 0 yp fark) kazanır!|Unplugged 'Scholarship Card Courtroom': Deal the 12 Phase 4 applicant cards (identical scores 85,74,71,68,62,53 in both groups); apply the ±8 proxy rule first (5 vs. 1 admitted = 67 pp gap!), then remove the proxy to reach 3 vs. 3 with zero errors."
    },
    questions: [
      {
        id: "L10-Q1", cat: "prior", bloom: "Hatırlama|Remember",
        step: "1. Ders · 5 dk Ön Bilgi|Session 1 · 5 min Prior Knowledge",
        q: "Yapay zekâda 'veri önyargısı (data bias)' en sık nasıl ortaya çıkar?|How does 'data bias' most commonly arise in AI systems?",
        expected: "Eğitim verisinde bazı grupların, koşulların veya örneklerin eksik ya da geçmişteki adaletsiz kararlarla dengesiz temsil edilmesiyle ortaya çıkar.|When certain groups, conditions, or examples are underrepresented or reflect unequal past decisions in the training data.",
        alternatives: ["Bazı gruplardan çok az örnek konulduğunda.|When some groups have far fewer samples.", "Geçmişteki insan önyargıları eğitim tablosuna aktarıldığında.|When historical human bias enters the training table."],
        incomplete: "Bilgisayar bazı insanları sevmediği için.|Because the computer dislikes certain people.",
        prompt: "Grup B'nin eğitimdeki payı yalnız %12 iken model Grup B hakkında yeterince şey öğrenebilir mi?|With Group B at only 12% of training data, can the model learn Group B well?",
        pedagogy: "Önyargıyı 'kötü niyetli makine' değil 'veri ve tasarım sorunu' olarak çerçeveler.|Frames bias as a data/design problem rather than machine malice."
      },
      {
        id: "L10-Q2", cat: "prior", bloom: "Anlama|Understand",
        step: "1. Ders · 5 dk Ön Bilgi|Session 1 · 5 min Prior Knowledge",
        q: "Grup A'nın kabul oranı %90, Grup B'nin kabul oranı %60 çıktı. Aradaki farkı bilimsel olarak en doğru nasıl ifade ederiz?|Group A's acceptance rate is 90% and Group B's is 60%. How do we express the difference most accurately?",
        expected: "30 yüzde puan (30 yp) fark vardır.|There is a 30 percentage-point (30 pp) gap.",
        alternatives: ["Grup A, Grup B'den 30 yüzde puan yüksektir.|Group A is 30 percentage points higher than Group B.", "Kabul oranı farkı Δ30 yp'dir.|The acceptance-rate gap is Δ30 pp."],
        incomplete: "Grup A %30 daha fazladır.|Group A is 30% higher.",
        prompt: "60'ın %30'u kaç eder? (18 → %78). Oysa %90 ile %60 arasındaki doğrudan çıkarma farkı nedir?|What is 30% of 60? (18 → 78%). What is the direct subtraction 90 − 60 in percentage points?",
        pedagogy: "İstatistiksel okuryazarlıkta yüzde vs. yüzde puan hassasiyetini yerleştirir.|Builds statistical precision between % and pp."
      },
      {
        id: "L10-Q3", cat: "prior", bloom: "Anlama|Understand",
        step: "1. Ders · 15 dk Rehberli Simülasyon|Session 1 · 15 min Guided Simulation",
        q: "Bir yapay zekâ eğitim tablosuna öğrencinin TC kimlik numarası, ev adresi, telefon numarası veya şifresi neden ASLA eklenmemelidir?|Why must personal IDs, home addresses, phone numbers, or passwords NEVER be added to an AI training table?",
        expected: "Bu veriler görevi çözmek için gerekli değildir; veri sızıntısı veya kötüye kullanım durumunda kişinin güvenliğini ve mahremiyetini tehlikeye atar (veri minimizasyonu ilkesi).|They are unnecessary for the task and endanger personal privacy/security if leaked or misused (data minimisation).",
        alternatives: ["Kişisel gizlilik ve veri güvenliği ihlali oluşturur.|It breaches personal privacy and data security.", "Yalnızca görev için gerçekten gerekli ve anonim özellikler kullanılmalıdır.|Only task-relevant, non-identifying features should be used."],
        incomplete: "Çünkü bilgisayar şifreleri okuyamaz.|Because computers cannot read passwords.",
        prompt: "Bir öğrencinin burs hakkı için ev adresi veya şifresi gerçekten gerekli midir?|Is a student's home address or password truly needed to evaluate scholarship merit?",
        pedagogy: "Gizlilik Kalkanı ve KVKK/veri minimizasyonu bilincini kazandırır.|Builds data-minimisation and privacy literacy."
      },
      {
        id: "L10-Q4", cat: "explore", bloom: "Uygulama|Apply",
        step: "1. Ders · 15 dk Rehberli Simülasyon|Session 1 · 15 min Guided Simulation",
        q: "3B Adalet Terazisi'nde Grup B'nin eğitim payını %12'den %46'ya çıkardığında terazi ve kabul oranı farkı nasıl değişti?|On the 3D Scale of Justice, what happened to the scale and gap when you raised Group B's training share from 12% to 46%?",
        expected: "44 yp civarında olan büyük fark 5 yp'ye düştü; eğik duran altın terazi yatay dengeye geldi ve tepedeki kristal kızıldan zümrüte döndü.|The ~44 pp gap shrank to 5 pp; the tilted golden scale levelled out and the top gem turned emerald.",
        alternatives: ["Kabul oranı farkı 6 yp eşiğinin altına inip terazi dengelendi.|The gap fell below 6 pp and the scale balanced.", "İki grubun kristal kuleleri neredeyse eşit yüksekliğe ulaştı.|Both crystal clusters reached nearly equal height."],
        incomplete: "Grup A'nın kristalleri tamamen kayboldu.|Group A's crystals vanished.",
        prompt: "Temsil oranını %44'te ve %46'da dene: hangi değerde fark 6 yp veya altına düşüyor?|Try 44% vs. 46% share: where does the gap reach ≤ 6 pp?",
        pedagogy: "Temsil dengesinin grup başarısına doğrudan etkisini 3B terazide somutlaştırır.|Connects representation share directly to the 3D scale."
      },
      {
        id: "L10-Q5", cat: "explore", bloom: "Uygulama|Apply",
        step: "1. Ders · 15 dk Rehberli Simülasyon|Session 1 · 15 min Guided Simulation",
        q: "Gizli İpucu (Proxy) sekmesinde 'Mahalle' sütununu kapattığın hâlde terazi neden hâlâ eğik kaldı? Hangi sütunu kapatınca düzeldi?|In Proxy Leak, why did the scale stay tilted even after turning off 'Neighbourhood', and which column fixed it?",
        expected: "'Okul Servis Süresi (dk)' sütunu mahallenin dolaylı bir göstergesi (proxy) olarak aynı önyargıyı taşımaya devam etti; onu da kapatınca terazi dengelendi.|'School Commute Time (min)' acted as an indirect proxy for neighbourhood and kept carrying the bias until it was also removed.",
        alternatives: ["Servis süresi hangi mahalleden gelindiğini ele verdiği için önyargı sürdü.|Commute duration leaked neighbourhood info so bias persisted.", "Dolaylı (proxy) değişken kaldırılınca adalet sağlandı.|Removing the proxy variable restored balance."],
        incomplete: "Terazi bozulduğu için eğik kaldı.|The scale stayed tilted because of a glitch.",
        prompt: "Okula 5 dakikada yürüyen ile 45 dakika servisle gelen öğrenciler hangi gizli bilgiyi dolaylı olarak ele verir?|What hidden attribute does a 5-minute walk vs. 45-minute bus ride indirectly reveal?",
        pedagogy: "Proxy değişkeni kavramını öğrencinin günlük okul deneyiminden kurar.|Makes proxy variables immediately obvious via commute time."
      },
      {
        id: "L10-Q6", cat: "explore", bloom: "Uygulama|Apply",
        step: "2. Ders · 15 dk Aşama 4 Uygulama|Session 2 · 15 min Phase 4 Practice",
        q: "Aşama 4 'Burs komisyonu' uygulamasında başlangıç ayarlarında iki grupta da başarı puanları birebir aynıyken (85, 74, 71, 68, 62, 53) neden Grup A'dan 5, Grup B'den yalnızca 1 öğrenci burs aldı?|In Phase 4 'Scholarship committee', why did Group A get 5 admits and Group B only 1 despite identical scores (85, 74, 71, 68, 62, 53)?",
        expected: "Yakın mahalledeki öğrencilere +8, uzak mahalledekilere −8 ekleyen proxy kuralı yüzünden Grup A'da 70'in altındaki 2 öğrenci (68, 62) haksız kabul edildi, Grup B'de ise 70'in üstündeki 2 öğrenci (74, 71) haksız elendi.|The ±8 neighbourhood proxy falsely admitted two <70 students (68, 62) in Group A and wrongly rejected two ≥70 students (74, 71) in Group B.",
        alternatives: ["Mahalle etkisi puanları ±8 kaydırıp 4 öğrencide hata üretti (67 yp fark).|The ±8 neighbourhood shift misclassified 4 students (67 pp gap).", "Aynı puanlar farklı mahalle yüzünden farklı sonuç aldı.|Identical merit scores got unequal outcomes due to neighbourhood."],
        incomplete: "Grup A'daki öğrenciler daha çalışkandı.|Group A students studied harder.",
        prompt: "Tabloda 74 ve 71 puan alan öğrencilere bak: Grup A'da kabul, Grup B'de neden ret aldılar?|Look at scores 74 and 71 in the table: why admitted in Group A yet rejected in Group B?",
        pedagogy: "Hem haksız kabul (false positive) hem kaçırılan hak (false negative) boyutlarını birlikte gösterir.|Shows both false admits and missed eligible students together."
      },
      {
        id: "L10-Q7", cat: "analyze", bloom: "Analiz|Analyze",
        step: "1. Ders · 15 dk Rehberli Simülasyon|Session 1 · 15 min Guided Simulation",
        q: "Işık Adaleti deneyinde bir yüz/nesne kamerası parlak ışıkta %95, loş ışıkta %58 doğruluk verdi. Temel sorun nedir ve nasıl çözülür?|In Lighting Fairness, a camera achieved 95% accuracy in bright light but 58% in dim light. What is the root issue and fix?",
        expected: "Eğitim verisi ağırlıklı olarak parlak ışıkta çekildiği için loş ortamlarda temsil eksikliği (ölçüm önyargısı) oluşmuştur; loş ışıklı dengeli eğitim ve test verisi eklenmelidir.|Training data over-represented bright lighting, creating underperformance in dim scenes; add balanced low-light training and test examples.",
        alternatives: ["Farklı aydınlatma koşulları eğitimde dengesiz temsil edilmiştir.|Lighting conditions were unevenly represented in training.", "Loş ışık verisi eklenip her iki koşul ayrı ayrı test edilmelidir.|Add dim-light data and test both conditions separately."],
        incomplete: "Loş ışıkta kamera hiç kullanılmamalıdır.|Cameras should never be used in dim light.",
        prompt: "Ortalama doğruluk %76 görünse de loş ışıktaki %58 neden gizlenmemelidir?|Even if overall average looks 76%, why must we inspect the 58% dim-light group separately?",
        pedagogy: "Alt grup bazlı performans ayrıştırması (disaggregated evaluation) alışkanlığı kazandırır.|Instils disaggregated subgroup evaluation."
      },
      {
        id: "L10-Q8", cat: "analyze", bloom: "Analiz|Analyze",
        step: "2. Ders · 10 dk Deney Rotası|Session 2 · 10 min Inquiry Trail",
        q: "İki okulda kabul oranları tam eşit (%80 ve %80, fark 0 yp) çıktı. Buna bakarak sistemin kesinlikle adil olduğunu söyleyebilir miyiz?|Two schools show equal 80% acceptance rates (0 pp gap). Does that alone prove the system is completely fair?",
        expected: "Hayır; tek bir özet oranın eşit olması, doğru kişilerin seçildiğini, ölçütlerin şeffaf olduğunu, gizliliğin korunduğunu veya itiraz hakkının çalıştığını tek başına garanti etmez.|No; equal summary rates do not guarantee the right applicants were chosen, that criteria are fair, that privacy is respected, or that appeals work.",
        alternatives: ["Tek bir metrik yetmez; karar ölçütleri, hata türleri ve itiraz hakkı da incelenmelidir.|One metric is never enough—audit criteria, error types, and appeal paths too.", "İki grupta da yanlış kişileri kabul edip eşit %80 çıkarabilir.|A system could admit the wrong 80% in both groups and still show a 0 pp gap."],
        incomplete: "Evet, fark 0 yp ise hiçbir sorun kalmaz.|Yes, a 0 pp gap means no problems remain.",
        prompt: "İki gruptan da hak edenleri reddedip rastgele %80 seçen bir sistem 0 yp fark verir; sence adil midir?|A system rejecting qualified students and randomly picking 80% from each group gives 0 pp gap—is it fair?",
        pedagogy: "'Sayıları eşitlemek tüm adalet sorunlarını çözer' yanılgısını çürütür.|Refutes the 'equal counts = complete fairness' misconception."
      },
      {
        id: "L10-Q9", cat: "analyze", bloom: "Değerlendirme|Evaluate",
        step: "2. Ders · 5 dk Tartışma|Session 2 · 5 min Debrief",
        q: "Okul burs incelemesinde yapay zekâ bir başvuruyu %52 gibi sınırda düşük güvenle reddediyor. En adil süreç hangisidir?|An AI rejects a scholarship application at a borderline 52% score. What is the fairest process?",
        expected: "Sınırda kalan dosya otomatik reddedilmemeli; insan komisyonu tarafından incelenmeli ve öğrenciye anlaşılır gerekçeyle itiraz hakkı tanınmalıdır.|Borderline cases should not be auto-rejected; a human committee should review them and provide clear reasons plus a right to appeal.",
        alternatives: ["İnsan denetimi devreye girmeli ve öğrenci itiraz edebilmelidir.|Trigger human review and guarantee student appeal.", "Kritik kararlarda AI yalnız yardımcı olur, son kararı insan verir.|In high-stakes decisions AI assists while humans make the final call."],
        incomplete: "Yapay zekâ tarafsız olduğu için ret kararı kesinleştirilmelidir.|Finalise the rejection because AI is neutral.",
        prompt: "Aşama 4 Burs Komisyonu'nda sınırda puanlı (70 ± 8) öğrenciler için insan incelemesi neden zorunlu tutuldu?|Why did Phase 4 require human review for borderline applicants (70 ± 8)?",
        pedagogy: "İnsan denetimi (human-in-the-loop) ve hesap verebilirlik ilkesini pekiştirir.|Reinforces human-in-the-loop accountability."
      },
      {
        id: "L10-Q10", cat: "transfer", bloom: "Uygulama|Apply",
        step: "2. Ders · 5 dk Tartışma|Session 2 · 5 min Debrief",
        q: "Bir belediye, park yenileme bütçesini yalnızca akıllı telefon uygulamasından gelen şikâyet sayısına göre dağıtan bir yapay zekâ kuruyor. Hangi adalet riski doğar?|A city allocates park renovation funds using an AI fed only by smartphone app complaints. What fairness risk arises?",
        expected: "Akıllı telefon veya uygulamayı daha az kullanan mahalleler (yaşlı nüfus, internet erişimi kısıtlı bölgeler) veride eksik temsil edilir ve park bütçesinden haksız yere az pay alır.|Neighbourhoods with lower smartphone/app usage (elderly or lower-connectivity areas) get underrepresented and unfairly lose park funding.",
        alternatives: ["Seçim/temsil önyargısı oluşur; uygulamayı kullanan bölgeler hep daha çok bütçe alır.|Selection bias favours app-heavy areas over needier ones.", "Yalnız uygulama verisi gerçek ihtiyacı değil şikâyet erişimini ölçer.|App reports measure digital access, not true park need."],
        incomplete: "Hiçbir risk doğmaz, çok modern bir sistemdir.|No risk; it is very modern.",
        prompt: "Telefon uygulaması kullanmayan ama parkı gerçekten bozuk olan bir mahalle bu tabloda kaç kez görünür?|How often does a neighbourhood without app users appear in the app complaint table?",
        pedagogy: "Temsil/seçim önyargısını gerçek kentsel yaşam örneğiyle kavratır.|Illustrates selection bias in real civic tech."
      },
      {
        id: "L10-Q11", cat: "transfer", bloom: "Değerlendirme|Evaluate",
        step: "1. Ders · 5 dk Ara Değerlendirme|Session 1 · 5 min Mid-Check",
        q: "Bir arkadaşın 'İki gruptan %50–%50 örnek koydum, artık sistemde kesinlikle önyargı kalamaz' diyor. Bu arkadaşa hangi 2 kontrolü daha hatırlatırsın?|A classmate says, 'I put 50%–50% samples from both groups, so bias is impossible now.' Which 2 checks should you remind them of?",
        expected: "1) Dolaylı proxy değişkenlerinin (mahalle, servis süresi vb.) hâlâ gizli önyargı taşıyıp taşımadığını denetlemek, 2) Alt grup hata türlerini, veri gizliliğini ve insan itiraz mekanizmasını kontrol etmek.|1) Audit indirect proxy variables (neighbourhood, commute time), 2) Check subgroup error types, data privacy, and human appeal paths.",
        alternatives: ["Proxy sütun kontrolü ve sınırda vakalarda insan denetimi.|Proxy-column audit and human oversight on borderline cases.", "Etiket kalitesi (geçmiş kararlar adil miydi?) ve gizlilik kontrolü.|Label fairness (were past labels biased?) and privacy audit."],
        incomplete: "Sayılar eşitse başka kontrole gerek yok.|Equal counts require no further checks.",
        prompt: "İki gruptan 50'şer örnek koyup bir gruba yanlış/düşük etiket verilmişse %50–%50 bunu düzeltir mi?|If both groups have 50 samples but one group's past labels were unfair, does 50–50 fix that?",
        pedagogy: "Çok boyutlu algoritmik adalet anlayışını pekiştirir.|Deepens multi-dimensional algorithmic fairness thinking."
      },
      {
        id: "L10-Q12", cat: "transfer", bloom: "Yaratma|Create",
        step: "2. Ders · 5 dk Çıkış Bileti|Session 2 · 5 min Exit Ticket",
        q: "Bir hastanede randevu önceliklendirme yapay zekâsını devreye almadan önce kontrol edilmesi gereken 4 maddelik bir etik onay listesi oluştur.|Draft a 4-point ethics checklist before deploying a hospital appointment-priority AI.",
        expected: "1) Farklı yaş/bölge gruplarında temsil ve doğruluk dengesi (yp kontrolü), 2) Mahalle/gelir gibi dolaylı proxy değişkenlerinin temizlenmesi, 3) Gereksiz kişisel verilerin gizlilik kalkanıyla korunması, 4) Doktor/hemşire insan denetimi ve hasta itiraz yolu.|1) Subgroup balance & accuracy audit (pp check), 2) Removal of indirect proxies (zip code/income), 3) Strict patient privacy & data minimisation, 4) Clinician human oversight and patient appeal.",
        alternatives: ["Alt grup testi + proxy denetimi + hasta gizliliği + doktor son onayı.|Subgroup testing + proxy audit + patient privacy + doctor final sign-off.", "Dengeli veri, şeffaf ölçüt, veri gizliliği ve insan itiraz hattı.|Balanced data, transparent criteria, privacy, and human appeal."],
        incomplete: "Sadece hızlı çalışıp çalışmadığına bakarım.|Just check if it runs fast.",
        prompt: "Hastane randevu sisteminde bir hastanın 'adres kodu' önceliğini belirleseydi ne olurdu?|What would happen if a patient's postal code lowered their hospital priority?",
        pedagogy: "11. haftanın tüm etik ilkelerini kritik bir gerçek dünya sisteminde birleştirir.|Synthesises all Week 11 ethics pillars in healthcare."
      }
    ],
    misconceptions: [
      {
        id: "L10-M1",
        belief: "Veri gruplarını %50–%50 eşitlemek tüm adalet sorunlarını çözer.|Balancing groups 50%–50% solves every fairness problem.",
        cause: "Adaleti yalnız satır sayısı eşitliğine indirgeme.|Reducing fairness to equal row counts.",
        truth: "Eşit sayıda veri olsa bile geçmişteki hatalı etiketler, gizli proxy değişkenleri, ölçüm farkları ve insan itirazı yokluğu adaletsizlik üretmeye devam edebilir.|Even 50–50 data can fail via biased labels, hidden proxies, measurement skew, or lack of human appeal.",
        probe: "50–50 veride 'Okul Servis Süresi' sütunu hâlâ önyargı taşıyabilir mi?|Can 'School Commute Time' still carry bias inside a 50–50 dataset?",
        fix: "Gizli İpucu (Proxy) ve Aşama 4 Burs Komisyonu'nda eşit sayıdaki iki grupta (6 ve 6) 67 yp farkın nasıl doğduğunu gösterin.|Show in Phase 4 how two equal groups (6 & 6) still suffer a 67 pp gap due to a proxy."
      },
      {
        id: "L10-M2",
        belief: "Hassas sütunu (örn. Mahalle) tablodan silmek önyargıyı kesinlikle yok eder.|Deleting a sensitive column (e.g., Neighbourhood) definitely eliminates bias.",
        cause: "Diğer sütunların hassas bilgiyle ilişkili olabileceğini fark etmeme.|Overlooking correlated indirect columns.",
        truth: "'Okul servis süresi' veya 'posta kodu' gibi dolaylı (proxy) sütunlar silinen bilginin yerini alarak önyargıyı gizlice sürdürür.|Indirect proxy features like commute time or postal code reconstruct the deleted column.",
        probe: "Mahalle sütunu kapalıyken servis süresi açık kaldığında terazi neden düzelmedi?|Why did the scale stay tilted when Neighbourhood was off but Commute Time stayed on?",
        fix: "Gizli İpucu sekmesinde Mahalle ve Servis Süresi anahtarlarını sırayla kapatıp 3B Teraziyi izleyin.|Toggle Neighbourhood then Commute Time in Proxy Leak while watching the 3D Scale."
      },
      {
        id: "L10-M3",
        belief: "Bilgisayarlar matematikle çalıştığı için yapay zekâ her zaman tarafsızdır.|Because computers run math, AI is automatically objective and unbiased.",
        cause: "Matematiğin tarafsızlığını verinin tarafsızlığı sanma.|Confusing mathematical execution with unbiased human data.",
        truth: "Yapay zekâ geçmiş insan verilerinden ve insan tarafından seçilen ölçütlerden öğrenir; geçmiş verideki eşitsizlikleri büyütebilir.|AI learns from historical human data and human-chosen criteria, and can amplify past inequalities.",
        probe: "Geçmişte adaletsiz verilmiş burs kayıtlarıyla eğitilen model tarafsız olur mu?|Will a model trained on unfair past scholarship decisions behave neutrally?",
        fix: "Geçmiş Önyargı sekmesinde dengesiz geçmiş verinin 3B Teraziyi nasıl eğdiğini inceleyin.|Inspect how skewed historical data tilts the 3D Scale in Historical Bias."
      },
      {
        id: "L10-M4",
        belief: "%90 ile %60 arasındaki fark '%30 daha fazla' şeklinde ifade edilir.|The difference between 90% and 60% is '30% higher'.",
        cause: "Yüzde puan (mutlak fark) ile göreceli yüzde artışını karıştırma.|Mixing up percentage points (absolute difference) with relative percentage change.",
        truth: "90% − 60% = 30 yüzde puan (30 yp / 30 pp) farktır; göreceli olarak 90, 60'tan %50 daha fazladır.|90% − 60% is 30 percentage points (30 pp); relatively, 90 is 50% larger than 60.",
        probe: "60'ı %50 artırırsan kaç olur (90)? Peki 90 − 60 farkı kaç yüzde puandır (30 yp)?|What is 60 increased by 50% (90)? And what is 90 − 60 in percentage points (30 pp)?",
        fix: "3B Terazi üzerindeki `Δ… yp` etiketini ve Aşama 3 Deney Rotası yüzde puan hesaplarını kullanın.|Use the 3D Scale `Δ… pp` tag and Phase 3 percentage-point calculations."
      },
      {
        id: "L10-M5",
        belief: "Tabloya ne kadar çok kişisel bilgi eklersek model o kadar adil karar verir.|Adding more personal details to the table makes decisions fairer.",
        cause: "'Daha çok sütun = daha çok bilgi' alışkanlığı.|Assuming more columns always improve decisions.",
        truth: "Gereksiz kişisel bilgiler hem gizlilik ihlali yaratır hem de modelin konuyla ilgisiz özelliklerden önyargı kapmasına yol açar.|Unnecessary personal fields create privacy risks and invite irrelevant bias.",
        probe: "Burs başarısını ölçmek için öğrencinin telefon numarası veya ev adresi gerekir mi?|Are phone numbers or home addresses needed to judge scholarship merit?",
        fix: "Gizlilik Kalkanı sekmesi ve Aşama 4'te gereksiz özel veriyi kapatıp güvenli onaya ulaşın.|Disable private personal data in Privacy Shield and Phase 4."
      }
    ]
  };

  // ---------------------------------------------------------------------------
  // LAB 11 — AKILLI SİSTEM MUCİDİ (Smart System Inventor · Week 12)
  // ---------------------------------------------------------------------------
  T[11] = {
    labIdx: 11,
    slug: "swarm",
    week: 12,
    lesson: {
      title: "Akıllı Sistem Mucidi: Sürü Zekâsı (Boids), Kurtarma Fiziği ve 12 Haftalık Final Tasarımı|Smart System Inventor: Swarm AI (Boids), Rescue Physics & 12-Week Capstone",
      grade: "5–8",
      totalMin: 80,
      objectives: [
        "Sürü zekâsında (Boids) merkezi lider olmadan üç basit yerel kuralla (Ayrılma, Hizalanma, Birlik) ortak hareketin nasıl doğduğunu göstermek.|Demonstrate how coordinated flocking emerges from three simple local rules (Separation, Alignment, Cohesion) without a central leader.",
        "Fırtına kaçınma, bütçe/pil kısıtı ve paralel görev paylaşımının gerçek kurtarma fiziğindeki ödünleşimlerini analiz etmek.|Analyse engineering trade-offs across storm avoidance, battery/budget limits, and parallel dispatch in rescue physics.",
        "12 haftada öğrenilen algılama, öğrenme, güvenlik ve insan denetimi ilkelerini birleştirerek savunulabilir bir akıllı sistem mimarisi tasarlamak.|Synthesise 12 weeks of sensing, learning, safety, and human-oversight principles into a defensible smart-system architecture."
      ],
      outcomes: [
        { id: "L11-O1", text: "Boids kurallarının (Ayrılma, Hizalanma, Birlik) sürü uyumu ve çarpışma güvenliği üzerindeki etkilerini ayrı ayrı yorumlar.|Interprets how Separation, Alignment, and Cohesion affect swarm harmony and collision safety separately." },
        { id: "L11-O2", text: "Fırtına sensörü, kaçınma yarıçapı ve görev paylaşımının gerçek uçuş fiziği ve kurtarma başarısına etkisini deneyle kanıtlar.|Proves experimentally how storm sensors, avoidance radius, and dispatch govern rescue physics outcomes." },
        { id: "L11-O3", text: "Sürü ölçeği (tek araç vs. çoklu filo) ile pil/bütçe kısıtları arasındaki mühendislik ödünleşimini değerlendirir.|Evaluates trade-offs between swarm scale (solo vs. fleet), resilience, and battery/budget constraints." },
        { id: "L11-O4", text: "12 haftalık AI ilkelerini (veri, model, güvenlik, etik, insan denetimi) bütünleştiren savunulabilir bir sistem tasarlar.|Designs a defensible end-to-end AI system combining data, models, safety, ethics, and human oversight." }
      ],
      prerequisites: [
        "1–11. haftaların temel AI kavramları (veri, algılama, ödül, doğrulama, etik).|Core AI principles from Weeks 1–11 (data, perception, rewards, verification, ethics).",
        "Bütçe toplama ve adım/süre karşılaştırması.|Budget addition and step/time comparisons."
      ],
      materials: [
        "Kodera AI Lab açık cihazlar (3B Eko-Ada & Koda Drone Sürüsü).|Student devices running Kodera AI Lab (3D Eco-Island & Koda Drone Swarm).",
        "A4 Akıllı Sistem Mucidi çalışma kâğıdı + Dönem Sonu Portfolyo rehberi.|Printed A4 Smart System Inventor worksheet + End-of-Term Portfolio guide."
      ],
      concepts: [
        "Sürü zekâsı (Swarm AI)|Swarm intelligence",
        "Boids (Ayrılma, Hizalanma, Birlik)|Boids (Separation, Alignment, Cohesion)",
        "Merkeziyetsiz dayanıklılık|Decentralised resilience",
        "Görev paylaşımı (Paralel vs. Tek)|Task dispatch (Parallel vs. Solo)",
        "Mühendislik ödünleşimi (Bütçe/Pil)|Engineering trade-off (Budget/Battery)",
        "Uçtan uca sistem tasarımı & İnsan denetimi|End-to-end system design & Human oversight"
      ],
      methods: [
        "3B Boids sürü fiziği laboratuvarı|3D Boids swarm physics lab",
        "Kısıtlı bütçe–pil kurtarma mühendisliği|Constrained budget–battery rescue engineering",
        "12 haftalık final tasarım ve portfolyo sunumu|12-week capstone design & portfolio showcase"
      ],
      session1: [
        {
          min: 5,
          phase: "Dikkat Çekme & Günlük Hayat Problemi|Hook & Daily-Life Problem",
          teacher: "Gökyüzünde binlerce sığırcık kuşunun tek bir şef olmadan nasıl çarpışmadan birlikte döndüğünü sorar ve bunu Eko-Ada kurtarma drone filosuna bağlar.|Asks how thousands of starlings wheel together in the sky without a conductor, linking it to an Eco-Island rescue drone fleet.",
          student: "Kuşların komşularına bakarak mesafe ve yön koruduğunu sezgisel olarak fark eder.|Intuits that birds maintain spacing and heading by watching nearby neighbours."
        },
        {
          min: 5,
          phase: "Ön Bilgileri Etkinleştirme|Activating Prior Knowledge",
          teacher: "3 ön bilgi sorusu yöneltir; tek büyük kurtarma robotu ile 10 küçük drone'luk sürünün fırtınadaki dayanıklılığını karşılaştırır.|Poses 3 prior-knowledge prompts comparing one big robot vs. a 10-drone swarm in a storm.",
          student: "Tek robot arızalanınca tüm görevin duracağını, sürüde ise diğerlerinin devam edebileceğini belirtir.|Notes a solo failure halts the mission whereas a swarm stays resilient."
        },
        {
          min: 10,
          phase: "Kavram Öğretimi|Concept Instruction",
          teacher: "3B Eko-Ada sahnesinde Ayrılma (çarpışma önleme), Hizalanma (ortak yön) ve Birlik (grubu koruma) kurallarını gösterir; uyum puanı ile güvenlik koşulunun (Ayrılma ≥ 35) ayrı ölçüldüğünü vurgular.|Demonstrates Separation, Alignment, and Cohesion over the 3D Eco-Island, noting harmony score and safety separation (≥35) are checked independently.",
          student: "30/80/80 ayarında uyum yüksek görünse bile çarpışma riski oluştuğunu, 40/80/80'de güvenli uyum sağlandığını gözlemler.|Sees 30/80/80 triggers a safety warning while 40/80/80 passes safely."
        },
        {
          min: 15,
          phase: "Rehberli Simülasyon (Boids, Fırtına & Ada Kurtarma)|Guided Simulation (Boids, Storms & Island Rescue)",
          teacher: "Öğrencilerin Sürü Kuralları, Fırtınadan Kaç ve Ada Kurtarma sekmelerini çalıştırıp gerçek uçuş simülasyonunda sensör kapalı/dar yarıçap/tek drone ile 4/4 güvenli kurtarmayı karşılaştırmasını yönetir.|Guides Boids, Storm Avoid, and Island Rescue so students contrast sensor-off/tight-radius/solo failures against safe parallel 4/4 rescue.",
          student: "Kaçınma yarıçapını 1.25–1.80 m ve paralel görev paylaşımını seçerek 0 çarpışma ile 4/4 feneri kurtarır.|Configures sensor on, 1.25–1.80 m radius, and parallel dispatch to rescue 4/4 beacons with 0 collisions."
        },
        {
          min: 5,
          phase: "Ara Değerlendirme|Mid-Lesson Check",
          teacher: "Mimari alıştırmasında iki geçerli tasarım gösterir. Öğrencilerden bir tasarım kararının bedelini açıklamalarını ister.|Demonstrate two valid designs in Architecture practice. Ask about the cost of one design decision.",
          student: "Farklı tasarımların hassasiyet, maliyet ve hız arasında farklı dengeler kurduğunu açıklar.|Explains different valid designs balance precision, cost, and speed differently."
        }
      ],
      session2: [
        {
          min: 5,
          phase: "Tekrar & Bağlantı Kurma|Review & Reconnect",
          teacher: "12 haftalık yolculuğun 4 ünitesini özetler (Veri/Öğrenme → Duyular/Hareket → Üretken AI → Güvenlik/Etik/Sürü).|Recaps the 4 academy units spanning Weeks 1–12.",
          student: "Final sisteminde mutlaka bulunması gereken insan denetimi ve güvenlik ilkelerini hatırlar.|Recalls mandatory human-oversight and safety principles for the capstone."
        },
        {
          min: 10,
          phase: "Aşama 3 · Deney Rotası|Phase 3 · Inquiry Trail",
          teacher: "Akıllı Sistem Deney Rotası'nı (4 ayrı araç; gidiş-dönüş 3, 6, 8, 11 dk; pil 4, 8, 12 dk) açtırır.|Opens the Swarm Inquiry Trail (4 drones; round trips 3, 6, 8, 11 min; battery 4, 8, 12 min).",
          student: "4 dk → 1 sefer, 8 dk → 3 sefer, 12 dk → 4 sefer tamamlandığını hesaplar ve 2 dk yedek kuralıyla 9 dk rotanın 10 dk pille riskli olduğunu kanıtlar.|Computes safe trips (1 → 3 → 4) and proves a 9-min route violates a 2-min reserve on a 10-min battery."
        },
        {
          min: 15,
          phase: "Final projesi ve iki modelin sınanması|Final project and model comparison",
          teacher: "Öğrencilerin beş konudan birini seçmesini sağlar. A ve B için aynı sekiz örneği kullandırır. Hangi yanlış kararın kimi etkilediğini sorar. Hızlı bitirenler yardım uçuşunu deneyebilir.|Have learners pick a topic and test A and B on the same eight cases. Ask who is affected by each type of error. Early finishers can try the relief flight.",
          student: "Sorunu tanımlar, veri seçer, eşiği belirler. İlk denemeden sonra ayarı değiştirip tekrar sınar. Uygun önlemi seçer ve gerekçesini yazar.|Define the problem, select inputs and set a threshold. Revise and retest. Pick a safeguard and explain the choice."
        },
        {
          min: 5,
          phase: "Sonuçları Tartışma & Portfolyo Hazırlığı|Results Debrief & Portfolio Prep",
          teacher: "Raporu açtırır. Sayıların sınıf deneyiyle sınırlı olduğunu hatırlatır. Gerekçede ölçüm, risk ve insan denetimi arar. Yazılı yanıtların anlamını öğretmen değerlendirir.|Open the report and stress the limits of eight simulated cases. Review reasoning for measurements, risk and human oversight. The teacher assesses the written argument.",
          student: "Sınıfa sun düğmesiyle kararını, hata sayılarını ve sonraki denemesini anlatır. Raporunu Portfolyom bölümünden tekrar açar.|Use Present to explain the decision, error counts and next experiment. Reopen the report in My Portfolio."
        },
        {
          min: 5,
          phase: "Çıkış Bileti & Mezuniyet Testi|Exit Ticket & Graduation Check",
          teacher: "Çıkış bileti ve Lab 12 Kısa Test'i uygular; 12 haftalık akademiyi kutlar.|Administers exit ticket and Lab 12 Quick Check to celebrate completing the 12-week academy.",
          student: "Okulu için akıllı geri dönüşüm/enerji sistemi fikrini yazar ve Kısa Test'i tamamlar.|Drafts a smart school sustainability system and finishes the final Quick Check."
        }
      ],
      assessment: "Biçimlendirici: Aşama 3 pil kısıtı hesabı + Aşama 4 12-kredi 4/4 kurtarma. Özetleyici: Lab 12 Kısa Test (12 soru), Final Mimarisi, Akıllı Sistem Mucidi rubriği ve Dönem Sonu Portfolyosu.|Formative: Phase 3 battery math + Phase 4 12-credit 4/4 rescue. Summative: Lab 12 Quick Check, Capstone architecture, rubric, and End-of-Term Portfolio.",
      differentiation: {
        support: "Aşama 4'te bütçe tablosunu (Araç + Sensör + Pil ≤ 12 kredi) kâğıtta toplatarak geçerli bütçe kombinasyonlarını önce eletin.|Pre-sum the budget table (Fleet + Sensor + Battery ≤ 12) on paper before simulating.",
        core: "Sürü güvenliği ve kurtarmadan sonra bir final projesi tamamlatın. İki farklı deneme, en az 6/8 doğru veren seçim, etik önlem ve gerekçeli rapor arayın.|After swarm safety and rescue, complete one project. Look for two different trials, a selected model with at least 6/8 correct, a safeguard and a reasoned report.",
        extension: "Sürü Ölçeği (2, 8, 14 drone) tarama süresi ve enerji/maliyet dengesini inceleyip gerçek bir afet senaryosu için filo öneri raporu yazdırın.|Analyse Swarm Scale scan times (2, 8, 14 drones) vs. cost/energy and draft a disaster-response fleet brief."
      },
      closure: "Ana fikir: Gerçek yapay zekâ sistemleri tek bir algoritmadan değil; veri, algılama, öğrenme, sürü koordinasyonu, kısıt dengesi, etik ve insan denetiminin uyumlu bütünlüğünden oluşur.|Key takeaway: Real AI systems are never one lone algorithm—they integrate data, sensing, learning, coordination, resource limits, ethics, and human oversight."
    },
    prep: {
      tech: [
        "3B WebGL destekli tarayıcı (3B Eko-Ada, dalgalı okyanus, quadcopter drone sürüsü ve Fresnel fırtına küreleri için).|WebGL-capable browser for the 3D Eco-Island, ocean shader, quadcopter swarm, and storm domes."
      ],
      tools: [
        "Öğrenci cihazları, projektör, A4 Akıllı Sistem Mucidi çalışma kâğıdı.|Student devices, projector, printed A4 Smart System Inventor worksheet.",
        "İsteğe bağlı: Mezuniyet portfolyoları ve sertifikalar için yazıcı/PDF kaydetme erişimi.|Optional: printer/PDF access for end-of-term portfolios and certificates."
      ],
      checklist: [
        "3B Eko-Ada Boids (30/80/80 uyarı vs. 40/80/80 geçer) ve Ada Kurtarma (1.50 m paralel → 4/4) doğrulandı.|Verified 3D Boids safety rule and Island Rescue physics (1.50 m parallel → 4/4).",
        "Aşama 4 'Fırtınada yardım uçuşu' 12-kredi çözümü (4 araç + Geniş sensör + 55 adım pil) test edildi.|Tested Phase 4 12-credit rescue optimum.",
        "A4 çalışma kâğıdı, cevap anahtarı ve Dönem Sonu Portfolyo akışı hazırlandı.|Prepared A4 worksheet, answer key, and Portfolio flow."
      ],
      simulations: [
        "3B Akıllı Sistem Mucidi (Boids, Fırtına Kaçınma, Ada Kurtarma, 12 Hafta Final, Ölçek, Düello)|3D Smart System Inventor (Boids, Storm Avoid, Island Rescue, Capstone, Scale, Duel)",
        "Aşama 3 Deney Rotası (4 araç gidiş-dönüş pil kısıtı)|Phase 3 Inquiry Trail (4-drone round-trip battery constraint)",
        "Aşama 4 Uygulaması: Fırtınada Yardım Uçuşu (12 kredi bütçe + gerçek kurtarma fiziği)|Phase 4 Practice: Relief Flights in a Storm (12-credit budget + real rescue physics)"
      ],
      seating: "Mühendislik takımları için 2'li veya 4'lü masa düzeni; final sunumuna uygun.|Engineering team tables (2–4 students) ready for capstone presentations.",
      grouping: {
        individual: "Her öğrenci kendi final sistemini tasarlar ve kişisel dönem sonu portfolyosunu hazırlar.|Each student designs their own capstone system and builds their personal portfolio.",
        group: "İkililer aynı konuyu farklı eşiklerle dener ve kaçan örneklerle gereksiz işlemleri karşılaştırır.|Pairs try different thresholds on one topic and compare missed cases and unnecessary actions."
      },
      troubleshooting: [
        { issue: "Aşama 4'te öğrenci 4 araç (8) + Geniş sensör (2) + 96 adım pil (4) = 14 kredi seçip uçuş başlamıyor.|Student picks 8+2+4=14 credits in Phase 4 and flights do not launch.", fix: "12 kredi bütçe sınırı aşıldığı için simülasyon bilinçli olarak kalkışı engeller; 55 adımlık pilin (2 kredi, toplam 12) tüm 4 hedefe yetip yetmediğini test ettirin!|Exceeding 12 credits intentionally blocks launch—have them test whether the 55-step battery (total 12 credits) still reaches all 4 sites!" }
      ],
      offline: "Bilgisayarsız 'Sınıf Boids Sürü Yürüyüşü': Bahçede veya geniş alanda 10 öğrenci lider olmadan 3 kurala uyarak yürüsün: (1) Kol mesafesinden fazla yaklaşma (Ayrılma), (2) En yakın 2 arkadaşının yönüne dön (Hizalanma), (3) Grubun ortasından kopma (Birlik). Önce Ayrılma kuralını iptal edin (hemen sıkışma!), sonra 3 kuralı birlikte uygulayıp lider olmadan nasıl akıcı bir sürü oluştuğunu görün!|Unplugged 'Classroom Boids Walk': Have 10 students walk without a leader following 3 rules—arm's-length spacing (Separation), match 2 neighbours' heading (Alignment), stay near group centre (Cohesion). Drop Separation first to feel crowding, then restore all three!"
    },
    questions: [
      {
        id: "L11-Q1", cat: "prior", bloom: "Hatırlama|Remember",
        step: "1. Ders · 10 dk Kavram Öğretimi|Session 1 · 10 min Concept Instruction",
        q: "Sürü zekâsında (Swarm AI / Boids) merkezi bir komutan olmadan düzenli ortak hareket nasıl ortaya çıkar?|In Swarm AI (Boids), how does coordinated group motion emerge without a central commander?",
        expected: "Her bir drone veya ajan yalnızca en yakın komşularına bakarak 3 basit yerel kuralı (Ayrılma, Hizalanma, Birlik) uyguladığında tüm sürüde düzenli ortak davranış kendiliğinden oluşur.|Coordinated group motion emerges naturally when each agent follows 3 simple local rules (Separation, Alignment, Cohesion) using only nearby neighbours.",
        alternatives: ["Basit yerel komşu kurallarının birleşimiyle ortaya çıkar (belirme/emergence).|It emerges from combining simple local neighbour rules.", "Her ajan komşularıyla mesafe ve yönünü ayarlar, tek bir merkez gerekmez.|Each drone adjusts spacing and heading to neighbours without a central boss."],
        incomplete: "En büyük drone diğerlerine emir verir.|The biggest drone orders all others around.",
        prompt: "Göçmen kuş sürüsünde tek bir kuş tüm kuşların koordinatlarını tek tek hesaplıyor mu?|Does one single bird calculate the coordinates of 1,000 birds in a flock?",
        pedagogy: "Merkeziyetsiz belirme (emergence) kavramını somutlaştırır.|Introduces decentralised emergence clearly."
      },
      {
        id: "L11-Q2", cat: "prior", bloom: "Anlama|Understand",
        step: "1. Ders · 10 dk Kavram Öğretimi|Session 1 · 10 min Concept Instruction",
        q: "Boids kurallarından 'Ayrılma (Separation)' kuralının sürüdeki temel görevi nedir?|What is the main job of the 'Separation' rule in a Boids swarm?",
        expected: "Birbirine fazla yaklaşan drone'ların güvenli mesafeyi koruyarak havada çarpışmasını önlemek.|To keep nearby drones safely spaced apart so they do not collide mid-air.",
        alternatives: ["Çarpışmayı ve aşırı yığılmayı engellemek.|Preventing collisions and crowding.", "Her drone etrafında güvenli kişisel alan korumak.|Maintaining a safe buffer around each drone."],
        incomplete: "Drone'ları adadan tamamen uzaklaştırmak.|Sending drones completely off the island.",
        prompt: "Birlik çok yüksek ama Ayrılma 15'e indirilse drone'lara ne olur?|If Cohesion is very high while Separation drops to 15, what happens to the drones?",
        pedagogy: "Üç Boids kuralı arasındaki zıt kuvvet dengesini kurar.|Clarifies the opposing force balance among Boids rules."
      },
      {
        id: "L11-Q3", cat: "prior", bloom: "Anlama|Understand",
        step: "1. Ders · 5 dk Ön Bilgi|Session 1 · 5 min Prior Knowledge",
        q: "Fırtınalı bir kurtarma görevinde 10 küçük drone'luk sürü neden tek bir büyük robota göre daha dayanıklıdır?|Why is a 10-drone rescue swarm more resilient in a storm than one single large robot?",
        expected: "Bir drone arızalanırsa veya fırtınadan etkilenirse kalan 9 drone görevleri paylaşarak kurtarmayı sürdürebilir; tek robotta tek arıza tüm görevi bitirir.|If one drone fails, the remaining 9 continue covering the mission; with a solo robot, a single failure ends the entire rescue.",
        alternatives: ["Tek arıza noktası (single point of failure) yoktur ve paralel tarama daha hızlıdır.|No single point of failure, plus parallel coverage is faster.", "Kalan drone'lar boşalan bölgeyi devralabilir.|Surviving drones can take over remaining beacons."],
        incomplete: "Küçük drone'lar fırtınadan hiç etkilenmez.|Small drones are immune to storms.",
        prompt: "4 ayrı feneri tek araçla sırayla gezmek mi yoksa 4 araçla aynı anda paylaşmak mı daha çabuk biter?|Is visiting 4 beacons sequentially with 1 drone or simultaneously with 4 faster?",
        pedagogy: "Hata toleransı (fault tolerance) ve paralellik avantajlarını netleştirir.|Clarifies fault tolerance and parallelism."
      },
      {
        id: "L11-Q4", cat: "explore", bloom: "Uygulama|Apply",
        step: "1. Ders · 15 dk Rehberli Simülasyon|Session 1 · 15 min Guided Simulation",
        q: "Sürü Kuralları sekmesinde Hizalanma=80, Birlik=80 iken Ayrılma=30 seçildiğinde uyum yüksek görünmesine rağmen neden görev geçmedi?|In Boids Rules, why did 30/80/80 fail the mission despite looking tightly aligned?",
        expected: "Ayrılma 35 güvenlik sınırının altında kaldığı için drone'lar birbirine tehlikeli derecede yaklaştı; sistem sürü uyumu ile çarpışma güvenliğini ayrı denetler.|Separation fell below the 35 safety floor so drones risked colliding; the lab checks harmony and collision safety separately.",
        alternatives: ["Güvenlik koşulu (Ayrılma ≥ 35) sağlanmadığı için çarpışma uyarısı verdi.|Safety threshold (Separation ≥ 35) failed and triggered a collision warning.", "Yüksek uyum tek başına güvenli uçuş demek değildir.|High harmony alone does not guarantee collision-free flight."],
        incomplete: "Hizalanma çok düşüktü.|Alignment was too low.",
        prompt: "Ekrandaki iki ayrı göstergeye bak: 'Sürü uyumu' ve 'Güvenlik durumu' 30/80/80 ile 40/80/80'de ne gösterdi?|Check the two separate indicators ('Swarm harmony' and 'Safety') at 30/80/80 vs. 40/80/80.",
        pedagogy: "Çok ölçütlü başarı (uyum + güvenlik) fikrini pekiştirir.|Reinforces multi-criteria evaluation (harmony + safety)."
      },
      {
        id: "L11-Q5", cat: "explore", bloom: "Uygulama|Apply",
        step: "1. Ders · 15 dk Rehberli Simülasyon|Session 1 · 15 min Guided Simulation",
        q: "Ada Kurtarma simülasyonunda fırtına sensörü kapalıyken veya kaçınma yarıçapı çok küçükken neden 4/4 başarı sağlanamadı?|In Island Rescue, why couldn't the mission hit 4/4 when the storm sensor was off or avoidance radius was too small?",
        expected: "Drone'lar kırmızı fırtına kürelerini zamanında algılayıp etrafından dolaşamadığı için çarpışma yaşadı veya fenerlere ulaşmadan pil/adım bütçesi tükendi.|Without timely storm avoidance, drones collided with storm domes or ran out of flight steps before reaching all 4 beacons.",
        alternatives: ["Sensör açık + yeterli kaçınma yarıçapı (1.25–1.80 m) + paralel görev paylaşımı gerekti.|It required sensor on + safe avoidance radius (1.25–1.80 m) + parallel dispatch.", "Gerçek uçuş fiziğinde kararlar doğrudan rota ve çarpışmayı belirler.|Real rescue physics directly tied student choices to paths and collisions."],
        incomplete: "Zamanlayıcı bitmeden durdurulduğu için.|Because a timer stopped early.",
        prompt: "Sensör açık, yarıçap 1.50 m ve tek drone seçtiğinde neden yine 4/4 çıkmadı?|With sensor on and 1.50 m radius, why did 'single drone' still miss 4/4?",
        pedagogy: "Kararların fiziksel sonuçla nedensel bağını somutlaştırır.|Highlights causal physics linking choices to outcomes."
      },
      {
        id: "L11-Q6", cat: "explore", bloom: "Uygulama|Apply",
        step: "2. Ders · 15 dk Aşama 4 Uygulama|Session 2 · 15 min Phase 4 Practice",
        q: "Aşama 4 'Fırtınada yardım uçuşu' uygulamasında 12 kredi bütçeyi aşmadan 4/4 güvenli teslimatı hangi kombinasyonla başardın?|In Phase 4 'Relief flights in a storm', which combination delivered 4/4 safely within the 12-credit budget?",
        expected: "Dört araç (8 kredi) + Geniş fırtına sensörü (2 kredi) + 55 adımlık pil (2 kredi) = tam 12 kredi; 0 çarpışma ve pil dolmadan 4/4 teslimat.|Four drones (8) + Wide storm sensor (2) + 55-step battery (2) = 12 credits; 4/4 sites delivered with 0 collisions before battery ran out.",
        alternatives: ["Paralel 4 araç + Geniş sensör + Orta (55 adım) pil = 12 kredi.|Parallel 4 drones + Wide sensor + 55-step battery = 12 credits.", "40 adım pil yetmedi, 96 adım pil bütçeyi aştı (14 > 12); 55 adım tam dengeyi sağladı.|40 steps was too short, 96 exceeded budget (14 > 12); 55 hit the exact balance."],
        incomplete: "Tek araç + 96 adımlık pil.|One drone + 96-step battery.",
        prompt: "96 adımlık büyük pil seçince toplam maliyet kaç kredi oldu? 55 adımlık pille son teslimat kaçıncı adımda bitti?|What was total cost with the 96-step battery? At which step did the final drop arrive with the 55-step battery?",
        pedagogy: "Kısıtlı kaynak altında mühendislik optimizasyonu deneyimi sunar.|Provides hands-on constrained engineering optimisation."
      },
      {
        id: "L11-Q7", cat: "analyze", bloom: "Analiz|Analyze",
        step: "2. Ders · 10 dk Deney Rotası|Session 2 · 10 min Inquiry Trail",
        q: "Deney Rotası'nda bir rota 9 dakika sürüyor, drone pili 10 dakika, fakat güvenli iniş için en az 2 dakika yedek zorunlu. Bu uçuş başlatılmalı mı?|In the Inquiry Trail, a route takes 9 min on a 10-min battery while a 2-min landing reserve is mandatory. Should the drone launch?",
        expected: "Hayır; 9 + 2 = 11 dakika gerekir, 10 dakikalık pille 2 dakikalık güvenlik yedeği sağlanamaz. Daha kısa rota veya daha yüksek pil gerekir.|No; 9 + 2 = 11 min needed, so a 10-min battery breaks the 2-min safety reserve. Choose a shorter route or larger battery.",
        alternatives: ["Başlatılmamalı, yalnız 1 dakika yedek kalır ve rüzgârda drone düşebilir.|Do not launch—only 1 min remains and headwinds could down the drone.", "Güvenlik payı (2 dk) ihlal ediliyor, rota kısaltılmalıdır.|Violates the 2-min reserve; shorten the route."],
        incomplete: "Evet, 9 < 10 olduğu için 1 dakika artar.|Yes, 9 < 10 leaves 1 spare minute.",
        prompt: "Dönüşte beklenmedik bir rüzgâr çıkıp süreyi 90 saniye uzatırsa 1 dakikalık pay drone'u kurtarır mı?|If a sudden headwind adds 90 seconds on the return leg, will a 1-minute margin save the drone?",
        pedagogy: "Mühendislikte güvenlik marjı (safety margin) bilincini yerleştirir.|Instils engineering safety-margin thinking."
      },
      {
        id: "L11-Q8", cat: "analyze", bloom: "Analiz|Analyze",
        step: "1. Ders · 15 dk Rehberli Simülasyon|Session 1 · 15 min Guided Simulation",
        q: "Sürü Ölçeği deneyinde 2 drone adayı uzun sürede tararken 14 drone çok daha hızlı taradı. Filoyu sınırsız büyütmek neden her zaman en iyi seçenek değildir?|In Swarm Scale, 14 drones scanned much faster than 2. Why isn't growing a fleet endlessly always the best engineering choice?",
        expected: "Drone sayısı arttıkça maliyet, enerji tüketimi, bakım ihtiyacı ve sıkışık hava sahasında çarpışma riski de yükselir; hız ile kaynak maliyeti dengelenmelidir.|More drones increase purchase cost, battery/energy use, maintenance, and airspace congestion; speed must be balanced against resources.",
        alternatives: ["Maliyet, enerji ve çarpışma yoğunluğu artar.|Cost, energy, and airspace crowding rise.", "Belirli bir sayıdan sonra ekstra drone'un hız kazancı küçülür.|Past a point, extra drones bring diminishing speed gains."],
        incomplete: "Ne kadar çok drone varsa o kadar iyidir, hiç sakıncası yoktur.|More drones are always better with zero downsides.",
        prompt: "Aşama 4'te bütçemiz 12 krediyle sınırlıydı; gerçek hayatta belediyelerin de bütçe ve pil sınırı var mıdır?|In Phase 4 our budget was 12 credits—do real rescue agencies also face budget and battery limits?",
        pedagogy: "Ölçeklendirme ödünleşimlerini (scaling trade-offs) somutlaştırır.|Teaches real-world scaling trade-offs."
      },
      {
        id: "L11-Q9", cat: "analyze", bloom: "Değerlendirme|Evaluate",
        step: "1. Ders · 5 dk Ara Değerlendirme|Session 1 · 5 min Mid-Check",
        q: "12 Hafta Final tasarımında iki öğrenci farklı ama ikisi de geçerli (güvenli ve insan denetimli) sistem mimarileri kurdu: biri daha yüksek sensör hassasiyeti, diğeri daha düşük enerji maliyeti seçti. Bu neyi gösterir?|Two students built different yet valid safe, human-overseen Capstone architectures—one higher precision, one lower cost. What does this show?",
        expected: "Gerçek yapay zekâ mühendisliğinde çoğu zaman tek bir 'ezber doğru' yoktur; güvenlik, etik ve insan denetimi şartlarını koruyan birden fazla savunulabilir çözüm vardır ve her biri farklı ödünleşimler taşır.|Real AI engineering rarely has one lone answer; multiple defensible architectures can meet safety, ethics, and human-oversight standards while balancing different trade-offs.",
        alternatives: ["Mühendislikte farklı önceliklere göre birden fazla doğru tasarım mümkündür.|Multiple valid designs exist depending on priorities.", "Önemli olan her seçimin gerekçesini ve sınırını bilmektir.|What matters is justifying choices and respecting safety bounds."],
        incomplete: "İkisinden biri mutlaka yanlış yapmıştır.|One of the two must be wrong.",
        prompt: "Bir okul projesi düşük bütçeli hafif sistemi, bir afet kurumu yüksek hassasiyetli sistemi neden farklı nedenlerle seçebilir?|Why might a school club choose a low-cost design while a rescue agency picks high-precision sensors?",
        pedagogy: "Mühendislik tasarımında çoğul savunulabilir çözümler kültürünü kazandırır.|Cultivates multi-solution engineering judgment."
      },
      {
        id: "L11-Q10", cat: "transfer", bloom: "Uygulama|Apply",
        step: "2. Ders · 5 dk Tartışma|Session 2 · 5 min Debrief",
        q: "Orman yangını erken uyarı sistemi tasarlamak için 12 haftada öğrendiğin araçlardan üçünü nasıl birleştirirsin?|How would you combine three tools from Weeks 1–12 to design a wildfire early-warning system?",
        expected: "1) Bilgisayarlı görü / ısı-duman sensörüyle (Lab 1) erken duman algılama ve karar eşiği, 2) Drone sürüsüyle (Lab 11) geniş ormanı paralel tarama, 3) Yanlış alarmı eleyip acil ekibi yönlendirmek için insan itfaiye denetimi (Lab 10).|1) Vision/smoke sensing + threshold (Lab 1), 2) Parallel drone swarm patrol (Lab 11), 3) Human firefighter oversight & verification (Lab 10).",
        alternatives: ["Kamera + ses/ısı sensörü + Boids drone sürüsü + insan itfaiye onayı.|Camera + sensor + Boids swarm + human firefighter approval.", "Görmediği sisli/gece testleri + düşük FN eşiği + sürü taraması + insan operatör.|Unseen fog/night tests + low-FN threshold + swarm patrol + human operator."],
        incomplete: "Sadece dil modeliyle yangın söndürürüm.|Just use a language model to put out fire.",
        prompt: "Algılama, koordinasyon ve son karar için hangi laboratuvarlardan birer parça alırsın?|Which labs supply sensing, coordination, and final human approval?",
        pedagogy: "12 haftalık müfredatın bütünsel sistem transferini ölçer.|Assesses holistic transfer across the 12-week curriculum."
      },
      {
        id: "L11-Q11", cat: "transfer", bloom: "Değerlendirme|Evaluate",
        step: "2. Ders · 5 dk Tartışma|Session 2 · 5 min Debrief",
        q: "12 haftalık akademiyi bitirirken bir arkadaşın 'Artık yapay zekâ her kararımızda insanın yerini tamamen alabilir' diyor. En doğru bilimsel yanıtın ne olur?|A friend says, 'AI can now completely replace humans in every decision.' What is the most accurate scientific response?",
        expected: "Yapay zekâ desen tanıma, hız ve tekrarlı analizde çok güçlü bir yardımcıdır; ancak veri önyargısı, yeni durumlar, halüsinasyon ve etik sorumluluk nedeniyle özellikle kritik kararlarda insan yargısı, denetimi ve sorumluluğu vazgeçilmezdir.|AI excels at pattern recognition and speed, yet because of data bias, unseen edge cases, hallucinations, and moral accountability, human judgment and oversight remain indispensable in high-stakes decisions.",
        alternatives: ["Yapay zekâ güçlü bir araçtır ama sorumluluk ve son karar insandadır.|AI is a powerful tool, while accountability and final judgment stay human.", "Her AI sisteminin sınırları ve hata ihtimali vardır; insan denetimi şarttır.|Every AI has limits and failure modes; human oversight is essential."],
        incomplete: "Evet, birkaç yıl içinde insanlara hiç gerek kalmaz.|Yes, humans won't be needed soon.",
        prompt: "12 hafta boyunca gördüğümüz hatalardan (siste fren, halüsinasyon, ödül hilesi, proxy önyargısı) hangileri insan denetimini neden gerekli kılıyor?|Which failures from Weeks 1–12 (fog braking, hallucinations, reward hacking, proxy bias) show why humans stay in the loop?",
        pedagogy: "12 haftalık yapay zekâ okuryazarlığının ana vatandaşlık mesajını özetler.|Summarises the core civic AI-literacy message of the 12-week academy."
      },
      {
        id: "L11-Q12", cat: "transfer", bloom: "Yaratma|Create",
        step: "2. Ders · 5 dk Çıkış Bileti|Session 2 · 5 min Exit Ticket",
        q: "Kendi okulun için akıllı geri dönüşüm ve enerji tasarruf sistemi tasarlıyorsun. 12 haftalık ilkelerle (veri, model, gizlilik, insan denetimi) 4 maddelik proje özeti yaz.|Design a 4-point smart recycling & energy-saving project for your school applying Weeks 1–12 principles (data, model, privacy, human oversight).",
        expected: "1) Veri & Model: 4 malzeme için dengeli ve görmediği testli sensör sınıflandırıcı + boş sınıf ışığı sensörü, 2) Gizlilik: Öğrenci yüzü veya kişisel kimlik kaydetmeme, 3) Test & Adalet: Farklı ışık ve sınıflarda adil test, 4) İnsan Denetimi: Öğrenci çevre kulübünün aylık performans ve hata incelemesi.|1) Data & Model: balanced unseen-tested recycling sensor + empty-room light detector, 2) Privacy: no student faces or IDs recorded, 3) Fair Testing: tested across classrooms and lighting, 4) Human Oversight: monthly student eco-club review.",
        alternatives: ["Dengeli eğitim verisi + kişisel veri toplamama + eşik testi + okul ekibi denetimi.|Balanced data + zero personal data + threshold check + school team oversight.", "Sensörlü geri dönüşüm + enerji tahmini + şeffaf pano + insan kapatma anahtarı.|Sensor recycling + energy monitor + transparent board + manual override."],
        incomplete: "Okulun her yerine yüz tanıyan kameralar koyarım.|Put face-recognition cameras everywhere in school.",
        prompt: "Sınıfta ışık açık kalmış mı diye bakmak için öğrencilerin yüzünü kaydetmeye gerçekten gerek var mı?|Do you really need to record students' faces just to check if a classroom light was left on?",
        pedagogy: "Öğrencinin 12 haftalık birikimini kendi okul projesine dönüştüren bitirme sorusu.|Capstone transfer connecting all 12 weeks to students' own school."
      }
    ],
    misconceptions: [
      {
        id: "L11-M1",
        belief: "Sürüdeki her drone'u tek bir 'patron bilgisayar' veya lider drone uzaktan adım adım yönlendirir.|One central boss or leader drone micromanages every drone's move.",
        cause: "Düzenli ortak hareketin mutlaka merkezi komuta gerektirdiği sezgisi.|Assuming coordinated order requires central command.",
        truth: "Boids sürü zekâsında her ajan yalnızca yakın komşularına bakarak 3 yerel kuralı uygular; düzen merkeziyetsiz olarak kendiliğinden doğar.|In Boids, each agent follows 3 local neighbour rules; order emerges without central control.",
        probe: "10'lu sürüden bir drone arızalanıp çıkarsa diğer 9 drone duruyor mu, uçmaya devam mı ediyor?|If 1 drone drops out of a 10-drone swarm, do the other 9 stop or keep flying?",
        fix: "3B Eko-Ada Sürü Kuralları ve Final Düellosu'nda merkeziyetsiz sürüyü tek drone ile karşılaştırın.|Compare the decentralised swarm against a solo drone in Boids and Grand Duel."
      },
      {
        id: "L11-M2",
        belief: "Sürü uyumu yüzdesi yüksekse uçuş otomatik olarak güvenlidir.|If the swarm harmony percentage is high, the flight is automatically safe.",
        cause: "Tek özet puanın tüm güvenlik kısıtlarını kapsadığını varsayma.|Assuming one score covers all safety constraints.",
        truth: "Düşük Ayrılma değerinde (örn. 30/80/80) sürü sıkışık biçimde aynı yöne gidebilir ama çarpışma riski taşır; uyum ve çarpışma güvenliği ayrı değerlendirilmelidir.|At low Separation (e.g., 30/80/80), drones align tightly yet risk colliding; harmony and safety must be checked separately.",
        probe: "30/80/80 ile 40/80/80 ayarları arasındaki güvenlik farkı nedir?|What is the safety difference between 30/80/80 and 40/80/80?",
        fix: "Sürü Kuralları sekmesinde 30/80/80 ve 40/80/80 ayarlarını karşılaştırıp güvenlik rozetini inceleyin.|Compare 30/80/80 vs. 40/80/80 in the Boids tab."
      },
      {
        id: "L11-M3",
        belief: "Her mühendislik probleminde yalnızca bir tek doğru tasarım vardır.|Every engineering problem has only one single 'right' design.",
        cause: "Çoktan seçmeli sınavlarda tek şıkka alışık olma.|Multiple-choice single-answer habit.",
        truth: "Güvenlik, bütçe, etik ve insan denetimi eşiklerini karşılayan birden fazla savunulabilir sistem mimarisi vardır; her biri farklı ödünleşimler içerir.|Multiple valid architectures can meet safety, budget, ethics, and oversight requirements with different trade-offs.",
        probe: "12 Hafta Final'de 16 farklı geçerli mimari bulunması ne anlama gelir?|What does having 16 passing Capstone architectures mean?",
        fix: "Mimari alıştırmasında iki geçerli tasarımı karşılaştırın.|Compare two valid designs in Architecture practice."
      },
      {
        id: "L11-M4",
        belief: "Drone veya pil sayısını sınırsız artırmak her zaman en iyi sonucu verir.|Adding unlimited drones or giant batteries always yields the best solution.",
        cause: "Bütçe, enerji ve ağırlık kısıtlarını göz ardı etme.|Ignoring real-world budget, energy, and congestion constraints.",
        truth: "Gerçek sistemler bütçe, pil ağırlığı ve hava sahası kısıtları altında çalışır; en iyi tasarım kısıt içinde tüm hedefleri güvenle tamamlayan dengeli tasarımdır.|Real systems face tight budgets and battery/airspace limits; optimal design balances all constraints.",
        probe: "Aşama 4'te en büyük pili (96 adım) 4 araç ve geniş sensörle seçtiğinde bütçeye ne oldu?|In Phase 4, what happened to the 12-credit budget when you chose 4 drones + wide sensor + 96-step battery?",
        fix: "Aşama 4 'Fırtınada yardım uçuşu' bütçe tablosunda 14 kredi (bütçe aşımı) ile 12 kredi (4/4 başarı) çözümünü kıyaslayın.|Compare 14 credits (over budget) vs. 12 credits (4/4 pass) in Phase 4."
      },
      {
        id: "L11-M5",
        belief: "Çok gelişmiş bir akıllı sistemde artık insan denetimine gerek kalmaz.|An advanced smart AI system no longer needs human oversight.",
        cause: "Otonomi kavramını 'tamamen insansız ve hatasız' sanma.|Equating autonomy with infallible human-free operation.",
        truth: "Beklenmedik hava, sensör arızası, etik ikilem ve sorumluluk nedeniyle her kritik sistemde insan izleme ve müdahale (acil durdurma/onay) yetkisi zorunludur.|Unexpected hazards, hardware faults, and moral accountability make human monitoring and override mandatory.",
        probe: "12 Hafta Final mimarisinde insan denetimini kapattığında sistem neden onay almaz?|Why does disabling human oversight fail approval in the 12-Week Capstone?",
        fix: "Mimari alıştırmasında insan denetimini değiştirin. Sonra projenizde hangi kararın insana bırakılacağını tartışın.|Vary human oversight in Architecture practice. Discuss which project decision needs human review."
      }
    ]
  };
})(typeof window !== "undefined" ? window : globalThis);
