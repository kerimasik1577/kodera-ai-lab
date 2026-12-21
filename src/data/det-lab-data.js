/*
 * Kodera AI Lab — Lab 10: Gerçek mi, Yapay mı? (3D Deepfake, Forensic Light/Mirror & Safety Detective)
 *
 * 100% offline forensic media-literacy simulation:
 *   - 3D Light/Shadow contradiction case, 3D Mirror Reflection mismatch case
 *   - Digital Watermark / C2PA Content Credentials inspector (3 cards)
 *   - Bot Network vs Human Account behaviour analyser (3 accounts)
 *   - 4-Case Detective Exam mixing Real & AI scenes
 *   - 6 missions, 12 bilingual quizzes, and Teacher Lesson Guide
 */
(function initKoderaDet() {
  var WATERMARK_CARDS = [
    {
      id: "cam",
      title: "Kart 1 · Okul Bahçesi Fotoğrafı|Card 1 · Schoolyard Photo",
      status: "real",
      signature: "C2PA Kamera İmzası Doğrulandı (Lens + Tarih)|C2PA Camera Signature Verified",
      pattern: "clean",
      explain: "Kamera sensörünün şifreli dijital imzası eksiksiz ve bozulmamış — bu gerçek bir fotoğraf!|The camera’s cryptographic signature is intact — this is an authentic photo!"
    },
    {
      id: "ai_honest",
      title: "Kart 2 · Bilim Kurgu Afişi|Card 2 · Sci-Fi Poster",
      status: "ai",
      signature: "Görünmez AI Filigranı (SynthID / C2PA: AI Üretimi)|Invisible AI Watermark Detected",
      pattern: "grid",
      explain: "Tarayıcı piksel frekansında görünmez AI filigran ızgarasını yakaladı — dürüstçe etiketlenmiş yapay zekâ üretimi!|The scanner revealed an invisible AI watermark grid — transparently marked AI art!"
    },
    {
      id: "tampered",
      title: "Kart 3 · 'Şok Haber' Görseli|Card 3 · 'Breaking Viral' Post",
      status: "suspect",
      signature: "Uyarı: Meta veri silinmiş + Kenar doku kırılması!|Warning: Metadata stripped + Edge splice!",
      pattern: "broken",
      explain: "İmza bilerek silinmiş ve nesne kenarında yapay yapıştırma izi var — doğrulamadan ASLA paylaşma!|Signature was stripped and splice artifacts appear — NEVER share without verifying!"
    }
  ];

  var BOT_ACCOUNTS = [
    {
      id: "human1",
      name: "@deniz_bilim7a",
      isBot: false,
      postsPerHour: 1.2,
      nightActivity: 8,
      copyPasteRate: 12,
      clue: "Günde birkaç paylaşım, gece uyku aralığı ve özgün yorumlar — gerçek bir öğrenci hesabı!|A few posts per day, sleeps at night and writes original comments — real human!"
    },
    {
      id: "bot1",
      name: "@bedava_hediye_9941",
      isBot: true,
      postsPerHour: 84,
      nightActivity: 98,
      copyPasteRate: 96,
      clue: "7/24 hiç uyumadan saatte 84 kez aynı kopyala-yapıştır linki paylaşıyor — OTOMATİK BOT AĞI!|Posts the exact copy-paste link 84 times/hour 24/7 without sleeping — BOT NETWORK!"
    },
    {
      id: "bot2",
      name: "@hizli_haber_botx",
      isBot: true,
      postsPerHour: 62,
      nightActivity: 94,
      copyPasteRate: 91,
      clue: "Diğer 20 şüpheli hesapla aynı saniyede aynı sahte başlığı yayıyor — koordineli bot kampanyası!|Blasts the exact fake headline in sync with 20 accounts — coordinated bot swarm!"
    }
  ];

  var EXAM_CASES = [
    {
      id: "c1",
      title: "Vaka 1 · Güneşli Park|Case 1 · Sunlit Park",
      sceneKind: "shadow_fake",
      isFake: true,
      clue: "Güneş soldayken robotun gölgesi imkânsız biçimde güneşe doğru (sola) uzanıyor — Yapay Zekâ hatası!|Sun is on the left, yet the robot’s shadow points toward the sun — AI physics error!"
    },
    {
      id: "c2",
      title: "Vaka 2 · Doğru Park|Case 2 · Real Park",
      sceneKind: "shadow_real",
      isFake: false,
      clue: "Hem ağacın hem robotun gölgesi güneşin tersine (sağa) tutarlı uzanıyor — fizik kuralları doğru!|Both tree and robot cast consistent shadows away from the sun — physics checks out!"
    },
    {
      id: "c3",
      title: "Vaka 3 · Ayna Odası|Case 3 · Mirror Room",
      sceneKind: "mirror_fake",
      isFake: true,
      clue: "Öndeki top Mavi iken aynadaki yansıması Mercan Kırmızı — üretken AI yansıma tutarsızlığı!|The sphere is Cyan in front, yet Coral Red inside the mirror — AI reflection glitch!"
    },
    {
      id: "c4",
      title: "Vaka 4 · Temiz Ayna|Case 4 · True Mirror",
      sceneKind: "mirror_real",
      isFake: false,
      clue: "Nesnenin rengi, konumu ve altın yıldızın yansıması aynayla birebir uyumlu — gerçek sahne!|Color, position and golden star match cleanly inside the mirror — authentic scene!"
    }
  ];

  var DET_COVER_SVG = "__KODERA_DET_COVER_WEBP__";
  var DET_BADGE_SVG = "__KODERA_DET_BADGE_WEBP__";

  var DET_MISSIONS = [
    [
      "Işık ve gölge|Light & shadow",
      "3B Güneşli Parkta 'Işık Işını Tarayıcısı'nı aç, fizik kurallarına aykırı ters gölgeyi tespit et ve suçluyu işaretle!|Turn on the Light Ray Scanner in the 3D Sunlit Park, spot the impossible reverse shadow and flag it!",
      "Aynı güneş altındaki iki nesnenin gölgeleri neden zıt yönlere bakamaz?|Why can’t two objects under the same sun cast shadows in opposite directions?",
      "'Işık Tarayıcısını Aç'a bas, sonra gölgesi güneşe doğru bakan nesneyi seç.|Press 'Enable Light Scanner', then flag the object whose shadow points toward the sun."
    ],
    [
      "Yansıma dedektifi|Mirror detective",
      "3B Ayna Odasını döndürerek ön sahne ile aynadaki yansımayı karşılaştır ve yapay zekânın yaptığı renk hatasını yakala!|Orbit the 3D Mirror Room, compare the real scene to its reflection and catch the AI colour mismatch!",
      "Üretken yapay zekâ modelleri neden aynalarda, yazılarda ve ellerde sık hata yapar?|Why do generative AI models often make mistakes in mirrors, text and hands?",
      "'Yansıma Tarayıcısını Aç' ve aynada rengi tutmayan nesneyi işaretle.|Enable Mirror Scanner and flag the mismatched reflection."
    ],
    [
      "Dijital filigran|Digital watermark",
      "3 hologram fotoğraf kartını C2PA / Görünmez Filigran Tarayıcısı ile tara ve her birinin (Gerçek / AI / Şüpheli) durumunu doğru sınıflandır!|Scan all 3 holographic photo cards with the C2PA / Watermark Scanner and classify each correctly!",
      "Görünmez dijital filigranlar ve C2PA imzaları sahte medyaya karşı neden önemlidir?|Why are invisible watermarks and C2PA credentials helpful against fake media?",
      "Her 3 kartı seçip 'Filigran Tara'ya bas ve doğru etikete tıkla.|Select all 3 cards, scan each and pick the right classification."
    ],
    [
      "Bot avı|Bot hunter",
      "3 sosyal medya hesabının 3B aktivite ağını incele: saatlik paylaşım, gece uykusu ve kopyala-yapıştır oranından 3/3 doğru karar ver!|Inspect the 3D activity network of 3 accounts (posts/hour, sleep, copy-paste) and score 3/3!",
      "Koordineli bot hesaplarını gerçek insanlardan ayıran en belirgin davranış izi nedir?|What behavioural clues separate coordinated bot accounts from real humans?",
      "3 hesabın tamamını inceleyip 'Gerçek Hesap' veya 'Bot Ağı' seçimini yap.|Review all 3 accounts and classify each as Human or Bot Network."
    ],
    [
      "Dedektif sınavı|Detective exam",
      "4 hızlı 3B adli bilişim vakasını incele (gölge & ayna fiziği) ve en az 4/4 doğru karar vererek Dedektif unvanı kazan!|Inspect 4 rapid-fire 3D forensic cases and get 4/4 right to earn your Detective check!",
      "Şüpheli bir fotoğraf gördüğünde paylaşmadan önce kontrol edeceğin ilk 3 şey nedir?|What are the first 3 things you should check before sharing a suspicious photo?",
      "Her vakada 3B sahneyi döndür, ışığa/aynaya bak ve 'Gerçek' ya da 'Yapay Zekâ' kararını ver.|Orbit each 3D case, check light/mirror consistency and pick Real or AI Fake."
    ],
    [
      "Işık düellosu|Physics duel",
      "Yan yana 3B sahnede Gerçek Fizik ile Yapay Hata parklarını karşılaştır ve soruyu yanıtla.|Compare Real Physics vs AI Glitch parks side-by-side in 3D and answer the reflection question.",
      "Gelecekte AI gölgeleri de kusursuz çizdiğinde doğrulamak için başka hangi araçlara güvenmeliyiz?|When AI eventually draws perfect shadows too, what else should we rely on to verify media?",
      "'İki sahneyi 3B karşılaştır'a bas ve alttaki soruyu yanıtla.|Click 'Compare both in 3D' and answer the question below."
    ]
  ];

  var DET_QUIZZES = [
    [
      "Tek bir güneş ışığı altındaki bir fotoğrafta iki nesnenin gölgeleri zıt yönlere bakıyorsa bu neye işaret eder?|If two objects under one sun cast shadows in opposite directions, what does it suggest?",
      "Görüntünün yapay zekâ üretimi veya sonradan montaj (manipüle) edilmiş olabileceğine|That the image may be AI-generated or digitally manipulated",
      "Kameranın pilinin dolu olduğuna|That the camera battery is full",
      "Havanın çok soğuk olduğuna|That the weather is freezing",
      "Gerçek dünyada tek ışık kaynağı tüm nesnelerin gölgelerini aynı tutarlı yöne düşürür.|A single sun casts parallel, consistent shadows across the entire scene."
    ],
    [
      "Üretken görsel yapay zekâsı neden ayna yansımalarında veya ellerde bazen hata yapar?|Why does generative AI sometimes make mistakes in mirrors or hands?",
      "3B fizik kurallarını değil, 2B piksel istatistiklerini ve dokularını tahmin ettiği için|Because it predicts 2D pixel patterns rather than simulating true 3D physics",
      "Bilgisayarın aynaları sevmediği için|Because computers dislike mirrors",
      "Fotoğraf makinesi bozuk olduğu için|Because the camera was broken",
      "Piksel tabanlı modeller yüzey dokularını çok iyi çizer ama 3B geometrik tutarlılığı kaçırabilir.|Pixel-pattern models excel at textures yet can slip on 3D geometry and reflections."
    ],
    [
      "Dijital filigran (SynthID) ve C2PA İçerik Kimliği ne işe yarar?|What do invisible watermarks (SynthID) and C2PA Content Credentials do?",
      "Bir görselin gerçek kameradan mı yoksa yapay zekâdan mı çıktığını doğrulamaya yardımcı olur.|They help verify whether media came from a real camera or an AI generator.",
      "İnternet faturasını öder.|They pay the internet bill.",
      "Görseli siyah-beyaza çevirir.|They turn images black and white.",
      "Kriptografik imzalar ve görünmez filigranlar dijital içerikte şeffaflık sağlar.|Cryptographic credentials and watermarks provide provenance transparency."
    ],
    [
      "Sosyal medyada 7/24 hiç uyumadan saatte 80 kez aynı linki atan hesap büyük olasılıkla nedir?|What is an account posting the exact same link 80 times/hour 24/7 most likely to be?",
      "Otomatik bir bot hesabı|An automated bot account",
      "Çok hızlı yazan bir sınıf arkadaşı|A classmate who types very fast",
      "Bir hava durumu uygulaması|A weather app",
      "İnsan dışı hız, uyku boşluğu olmaması ve kopyala-yapıştır tekrarı bot ağının klasik işaretidir.|Superhuman frequency, zero sleep and identical copy-paste text indicate bots."
    ],
    [
      "Seni çok şaşırtan veya öfkelendiren 'Şok Haber!' başlıklı bir görsel gördüğünde ilk ne yapmalısın?|What should you do first when you see a shocking or outrageous viral image?",
      "Durup kaynağı kontrol et, güvenilir haber sitelerinden ve tersine görsel aramayla doğrula.|Pause, check the source, verify on trusted outlets and reverse-search before sharing.",
      "Hiç düşünmeden hemen bütün gruplara ilet.|Immediately forward it to every group chat.",
      "Yalnızca beğeni sayısına bakıp inan.|Trust it solely because it has many likes.",
      "Yüksek beğeni veya duygu sömürüsü doğruluğun kanıtı değildir; paylaşmadan önce durup doğrulamak gerekir.|High likes or emotional hooks never prove truth; always pause and verify."
    ],
    [
      "Deepfake (derin sahte) teknolojisi ne anlama gelir?|What does 'deepfake' mean?",
      "Derin öğrenmeyle bir kişinin yüzünü veya sesini gerçeğe çok yakın biçimde taklit eden sahte medya|Synthetic media using deep learning to realistically imitate someone’s face or voice",
      "Çok derin bir okyanus fotoğrafı|A photo of a deep ocean",
      "Şifreli bir okul karnesi|An encrypted report card",
      "Deepfake eğlence/film efektlerinde kullanılabildiği gibi yanlış bilgi ve dolandırıcılık riski de taşır.|Deepfakes can be used in film VFX but also pose misinformation and fraud risks."
    ],
    [
      "Gelecekte yapay zekâ gölgeleri ve yansımaları da kusursuz çizmeye başlarsa gerçeği nasıl ayırt edeceğiz?|When AI eventually renders flawless shadows and reflections, how will we verify media?",
      "Güvenilir kaynaklar, C2PA dijital imzaları ve çapraz doğrulama alışkanlığıyla|Through trusted sources, C2PA cryptographic signatures and cross-checking",
      "Sadece gözle bakmak sonsuza dek yeterli olur.|Eyeballing alone will always be enough.",
      "Hiçbir haberi okumayarak|By never reading any news",
      "Görsel ipuçları zamanla azalacağı için kaynak kontrolü ve dijital kimlik doğrulama en kalıcı savunmadır.|As visual flaws shrink, source provenance and cryptographic signatures become essential."
    ],
    [
      "Bir fotoğrafın meta verisinin (EXIF/C2PA) silinmiş olması ne anlama gelir?|What does stripped metadata on a viral image suggest?",
      "Tek başına kesin sahte demez ama ekstra dikkatle kaynağını doğrulamamız gerektiğini gösterir.|It doesn’t prove fakeness alone, but signals we must verify the source carefully.",
      "Fotoğrafın %100 kesinlikle gerçek olduğunu kanıtlar.|It proves the photo is 100% real.",
      "Fotoğrafın silindiğini gösterir.|It means the photo is deleted.",
      "Bazı sosyal medya siteleri meta veriyi siler; bu yüzden hem kaynak hem bağlam kontrol edilmelidir.|Some platforms strip metadata, so always check context and original reporting."
    ],
    [
      "Bir deepfake videoda yüzün kenarlarında bulanıklık, göz kırpmada tuhaflık veya dudak-ses kayması görmek neye işarettir?|What can edge blur around a face, odd blinking or lip-sync mismatch in a video indicate?",
      "Yüz değiştirme / sentetik video (deepfake) manipülasyonuna|Synthetic face-swap or deepfake manipulation",
      "Videonun çok kaliteli olduğuna|Ultra-high video quality",
      "İnternet kablosunun rengine|Internet cable color",
      "Yüz sınırları ve dudak-ses uyumu sentetik videolarda en sık iz bırakan bölgelerdir.|Face boundaries and lip-audio alignment often reveal synthetic video edits."
    ],
    [
      "Bir arkadaşının fotoğrafını izinsiz alıp komik de olsa AI ile sahte bir duruma yerleştirmek neden yanlıştır?|Why is it wrong to put a classmate’s photo into a fake AI scene without permission, even as a joke?",
      "Kişilik haklarını ve gizliliğini ihlal eder, siber zorbalığa ve yanlış anlaşılmaya yol açabilir.|It violates privacy and consent, and can cause cyberbullying or reputational harm.",
      "Hiçbir sakıncası yoktur.|There is nothing wrong with it.",
      "Sadece pil harcar.|It only uses battery.",
      "İzinsiz yüz/ses kullanımı etik dışıdır ve ciddi zarar verebilir.|Non-consensual synthetic likenesses are unethical and harmful."
    ],
    [
      "Sahte bir haber görselini kontrol ederken 'Tersine Görsel Arama' ne işe yarar?|What does Reverse Image Search help you check?",
      "Aynı fotoğrafın aslında yıllar önce başka bir olayda çekilip çekilmediğini bulmaya|Whether the photo actually came from an older, unrelated event",
      "Fotoğrafı baş aşağı çevirmeye|Flipping the photo upside down",
      "Fotoğrafın rengini tersine çevirmeye|Inverting the image colours",
      "Birçok sahte paylaşım eski gerçek fotoğrafları yanlış bir başlıkla yeniden dolaşıma sokar.|Many misleading posts recycle real old photos under false headlines."
    ],
    [
      "Dijital dedektifin altın kuralı hangisidir?|What is the golden rule of a digital detective?",
      "Dur → Kaynağa bak → Kanıt/fizik/imza kontrol et → Emin olmadan paylaşma!|Pause → Check source → Verify physics/credentials → Don’t share until verified!",
      "İlk gördüğün başlığa hemen inan ve paylaş.|Believe and share the very first headline immediately.",
      "Sadece en uzun yazıya güven.|Trust only the longest post.",
      "Eleştirel düşünme ve doğrulama alışkanlığı en güçlü dijital kalkandır.|Critical thinking and verification habits are the strongest digital shield."
    ]
  ];

  var DET_TEACHER_GUIDE = {
    target:
      "Öğrenci, yapay zekâ üretimi görsel/ses/bot içeriklerindeki fizik, yansıma, filigran ve davranış ipuçlarını 3B inceleme masasında tespit edip güvenli doğrulama adımlarını uygular.|Identify physics, reflection, watermark and bot clues in AI media using 3D forensic inspection and apply verification steps.",
    prep:
      "İlk sekmede 3B Güneşli Parkta ışık tarayıcısını açıp öğrencilere 'Bu parkta imkânsız olan şey ne?' diye sorun.|Open the 3D Sunlit Park and ask students: 'What is physically impossible in this scene?'",
    hook:
      "Sosyal medyada gördüğümüz her fotoğraf veya ses kaydı gerçekten yaşanmış mıdır? Bir dijital dedektif gibi sahteyi 10 saniyede nasıl yakalarız?|Did every photo or voice clip online really happen? How can we spot fakes like a digital detective?",
    plan: [
      "Işık ve gölgede 3B güneş ışınlarını açtırıp ters düşen robot gölgesini yakalatın.|Enable 3D sun rays in Light & shadow to catch the impossible reverse shadow.",
      "Yansıma dedektifinde 3B Ayna Odasını döndürüp renk çelişkisini buldurun.|Orbit the 3D Mirror Room to spot the cyan-vs-coral reflection error.",
      "Dijital filigranda C2PA kamera imzası, AI filigranı ve silinmiş meta veri farklarını inceletin.|Scan all 3 holographic cards to compare camera signatures, AI watermarks and stripped metadata.",
      "Bot avında saatlik paylaşım ve gece aktivitesi göstergelerinden bot ağını tespit ettirin.|Spot the coordinated 24/7 bot accounts in Bot hunter.",
      "Dedektif sınavında 4 hızlı 3B vakayı çözdürün.|Solve all 4 rapid-fire 3D forensic cases.",
      "Işık düellosu ve 'Paylaşmadan önce 3 soru' sınıf sözleşmesiyle dersi bitirin.|Finish with Physics duel and a classroom '3 checks before sharing' pledge."
    ],
    variable: "Işık/gölge tutarlılığı, ayna yansıması ve C2PA dijital imzası|Shadow consistency, mirror reflection and C2PA credentials",
    control: "Aynı 3B park ve aynı güneş konumu|Same 3D park and same sun position",
    rows: ["A · Gerçek fizik|A · Real physics", "B · Yapay zekâ hatası|B · AI glitch"],
    cols: ["Gölge yönü|Shadow direction", "Yansıma uyumu|Reflection match", "Güven kararı|Verdict"],
    why: "Görsel hatalar gelecekte azalacağından, yalnızca göze güvenmek neden yeterli değildir?|Why is relying only on your eyes not enough as AI visuals improve?",
    challenge: "Dedektif sınavında 4/4, Dijital filigranda 3/3 ve Bot avında 3/3 tam puan al!|Score 4/4 in Detective exam, 3/3 in Watermarks and 3/3 in Bot hunter!",
    exit: "Sınıf grubuna 'Yarın okullar tatil!' yazılı şaşırtıcı bir görsel atıldı. Paylaşmadan önce yapacağın 3 kontrolü yaz.|A surprising image claims 'No school tomorrow!' List 3 checks you will do before sharing it.",
    answer:
      "1) Resmi okul/MEB kaynağını kontrol ederim, 2) Görseldeki yazı/gölge/filigran ipuçlarına bakarım, 3) Doğrulanmadan asla iletmem.|1) Check official school/ministry channels, 2) Inspect visual/watermark clues, 3) Never forward unverified.",
    pitfall:
      "Her garip fotoğraf kesin deepfake değildir; ışık yansımaları veya kamera açısı da yanıltıcı olabilir — bu yüzden kaynak doğrulaması şarttır.|Not every odd photo is a deepfake; lighting or angles can fool us too — source verification is essential.",
    lower: "Güneşin olduğu taraftan ok çizip gölgenin her zaman güneşin ARKASINA düşmesi gerektiğini somutlaştırın.|Trace a line from the 3D Sun to show shadows always fall AWAY from the light.",
    upper: "C2PA dijital imza zinciri ile görünmez piksel filigranları (SynthID) arasındaki teknik farkı tartışın.|Compare cryptographic C2PA provenance metadata against pixel-level invisible watermarks."
  };

  function detInitState() {
    return {
      shadowFound: false,
      mirrorFound: false,
      watermarksSolved: false,
      botsSolved: false,
      examScore: 0,
      duelDone: false
    };
  }

  window.__KODERA_DET__ = {
    WATERMARK_CARDS: WATERMARK_CARDS,
    BOT_ACCOUNTS: BOT_ACCOUNTS,
    EXAM_CASES: EXAM_CASES,
    DET_COVER_SVG: DET_COVER_SVG,
    DET_BADGE_SVG: DET_BADGE_SVG,
    DET_MISSIONS: DET_MISSIONS,
    DET_QUIZZES: DET_QUIZZES,
    DET_TEACHER_GUIDE: DET_TEACHER_GUIDE,
    detInitState: detInitState
  };
})();
