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
  var SHADOW_CASES = [
    {
      id: "sh1",
      title: "Vaka A · Güneşli Park|Case A · Sunlit Park",
      sceneKind: "shadow_fake",
      answer: "contradiction",
      prompt: "Tek güneş sol üstteyken gölgeler hakkında hangi kanıt yargısı doğrudur?|With one sun at top-left, which evidence judgment is sound?",
      clue: "Ağacın gölgesi sağa düşerken robotun gölgesi güneşe doğru (sola) uzanıyor. Bu fiziksel bir çelişki gösterir; ancak tek başına AI mı yoksa fotoğraf montajı mı olduğunu ayırt etmek için kaynak kontrolü de gerekir.|The tree shadow goes right while the robot shadow points toward the sun. This shows a physical inconsistency, though source checks are still needed to distinguish AI from manual editing."
    },
    {
      id: "sh2",
      title: "Vaka B · Bulutlu Kapalı Hava|Case B · Overcast Diffuse Sky",
      sceneKind: "shadow_ambiguous",
      answer: "insufficient",
      prompt: "Bulutlu gökyüzü altında gölgeler çok yumuşak ve belirsiz. Ne karar vermelisin?|Under overcast clouds, shadows are soft and faint. What verdict fits?",
      clue: "Doğru! Kapalı havada dağınık ışık yönlü gölge oluşturmaz; yalnızca gölgelere bakarak görselin gerçek ya da yapay olduğuna karar verilemez — Kanıt yetersizdir, kaynak ve bağlam araştırılmalıdır.|Correct! Overcast diffuse light casts no sharp directional shadow; shadows alone cannot prove real or AI — Evidence is insufficient, so verify the source and context."
    }
  ];

  var MIRROR_CASES = [
    {
      id: "mr1",
      title: "Vaka A · Tam Boy Ayna Odası|Case A · Full Mirror Room",
      sceneKind: "mirror_fake",
      answer: "contradiction",
      prompt: "Ön sahne ile tam boy aynadaki yansımayı karşılaştırdığında ne görüyorsun?|Comparing the front scene with the full mirror reflection, what do you observe?",
      clue: "Öndeki mavi küre aynada mercan kırmızı görünüyor! Bu güçlü bir yansıma tutarsızlığıdır; sentetik üretim veya dijital düzenleme ihtimalini artırır.|The front cyan sphere reflects as coral red! This clear reflection contradiction raises suspicion of AI generation or digital editing."
    },
    {
      id: "mr2",
      title: "Vaka B · Dar & Buğulu Ayna|Case B · Narrow Frosted Mirror",
      sceneKind: "mirror_ambiguous",
      answer: "insufficient",
      prompt: "Mavi top dar buğulu aynada görünmüyor. Sadece bu görüntüye bakıp kesin AI diyebilir misin?|The cyan sphere does not appear in the narrow frosted mirror. Can you declare AI from this alone?",
      clue: "Doğru! Dar ayna açısı ve buğu nedeniyle top görüş açısının dışında kalmış olabilir. Bir nesnenin aynada görünmemesi her zaman AI kanıtı değildir — Kanıt yetersizdir!|Correct! Viewing angle and frosted glass can naturally keep an object out of the reflection. A missing reflection alone does not prove AI — Evidence is insufficient!"
    }
  ];

  var WATERMARK_CARDS = [
    {
      id: "cam",
      title: "Kart 1 · Okul Bahçesi Fotoğrafı|Card 1 · Schoolyard Photo",
      status: "verified_cam",
      signature: "C2PA Kamera Kaydı Doğrulandı (Cihaz + Tarih) — Not: Bağlam yine de kontrol edilir|C2PA Camera Credential Verified — Note: Still check context",
      pattern: "clean",
      explain: "Doğru! Uyumlu kameranın kriptografik C2PA kaydı dosyanın üretim geçmişini doğrular; yine de fotoğrafın doğru olayla paylaşıldığını kontrol etmek iyi alışkanlıktır.|Correct! A valid C2PA camera signature confirms provenance, though checking that the caption matches the real event is still wise."
    },
    {
      id: "ai_honest",
      title: "Kart 2 · Bilim Kurgu Afişi|Card 2 · Sci-Fi Poster",
      status: "declared_ai",
      signature: "C2PA & Görünmez Filigran (SynthID): Yapay Zekâ Üretimi Bildirimi|C2PA & Invisible Watermark: Declared AI Generation",
      pattern: "grid",
      explain: "Doğru! Görünmez filigran ve C2PA kaydı görselin üretken yapay zekâ aracıyla oluşturulduğunu şeffaf biçimde bildiriyor.|Correct! The invisible watermark and C2PA record transparently disclose AI generation."
    },
    {
      id: "no_c2pa_context",
      title: "Kart 3 · 'Dünkü Fırtına' Sosyal Paylaşımı|Card 3 · 'Yesterday’s Storm' Post",
      status: "insufficient",
      signature: "C2PA / EXIF Kaydı Yok — Eski bir gerçek fotoğraf başka bir olay başlığıyla paylaşılıyor olabilir!|No C2PA / EXIF Found — A real older photo may be recycled out of context!",
      pattern: "missing",
      explain: "Doğru! C2PA veya meta verinin olmaması tek başına yapay zekâ ya da sahtecilik kanıtı DEĞİLDİR (pek çok kamera ve sosyal medya uygulaması kaydı siler). Ayrıca gerçek bir eski fotoğraf yanlış başlıkla (bağlam dışı) paylaşılabilir — tersine görsel arama ve güvenilir kaynak kontrolü gerekir!|Correct! Missing C2PA/metadata NEVER proves AI or fakeness alone (many cameras and platforms strip it). Real old photos can also be shared out of context — reverse image search and source verification are required!"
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
      clue: "Günde birkaç paylaşım, gece dinlenme aralığı ve özgün yorumlar insan davranışıyla uyumlu görünüyor.|A few daily posts, night rest gaps and original comments align with human activity."
    },
    {
      id: "bot1",
      name: "@bedava_hediye_9941",
      isBot: true,
      postsPerHour: 84,
      nightActivity: 98,
      copyPasteRate: 96,
      clue: "7/24 kesintisiz biçimde saatte 84 kez aynı kopyala-yapıştır linki paylaşması otomatik bot ağına güçlü işaret eder.|Posting the same link 84 times/hour 24/7 strongly indicates an automated bot network."
    },
    {
      id: "bot2",
      name: "@hizli_haber_botx",
      isBot: true,
      postsPerHour: 62,
      nightActivity: 94,
      copyPasteRate: 91,
      clue: "Çok sayıda hesapla aynı saniyede birebir aynı metni yayması koordineli bot kampanyası belirtisidir.|Broadcasting identical text simultaneously across many accounts signals a coordinated bot campaign."
    }
  ];

  var EXAM_CASES = [
    {
      id: "c1",
      title: "Vaka 1 · Güneşli Park|Case 1 · Sunlit Park",
      sceneKind: "shadow_fake",
      expected: "suspect",
      contextNote: "Başlık: 'Okul bahçesindeki yeni robot'|Caption: 'New robot in the schoolyard'",
      clue: "Güneş soldayken robotun gölgesi güneşe doğru (sola) düşüyor — fiziksel çelişki var! Bu, AI üretimi veya montaj ihtimalini gösterir; kaynak doğrulanmalıdır.|With the sun left, the robot shadow points toward the sun — a physical contradiction indicating possible AI or editing; verify the source."
    },
    {
      id: "c2",
      title: "Vaka 2 · Tutarlı Park|Case 2 · Consistent Park",
      sceneKind: "shadow_real",
      expected: "consistent",
      contextNote: "Başlık: 'Güvenilir okul bülteni fotoğrafı (C2PA doğrulandı)'|Caption: 'Trusted school newsletter photo (C2PA verified)'",
      clue: "Hem gölgeler güneşin tersine tutarlı uzanıyor hem de güvenilir kaynak + C2PA kaydı var — görsel ve kaynak kanıtları uyumlu!|Shadows point consistently away from the sun and the trusted source + C2PA match — visual and source evidence align!"
    },
    {
      id: "c3",
      title: "Vaka 3 · Bulutlu Park (Eski Başlık)|Case 3 · Overcast Park (Recycled Caption)",
      sceneKind: "shadow_ambiguous",
      expected: "insufficient",
      contextNote: "Başlık: 'Bugün şehrimizde çekildi!' — C2PA kaydı yok, hava kapalı.|Caption: 'Taken in our city today!' — No C2PA record, overcast sky.",
      clue: "Doğru! Kapalı havada gölge ipucu yoktur ve C2PA eksikliği tek başına sahtelik kanıtı değildir; üstelik gerçek bir eski fotoğraf yanlış bağlamda paylaşılmış olabilir. Karar: Kanıt yetersiz — tersine arama ve kaynak kontrolü yap!|Correct! Overcast lighting gives no shadow cue, missing C2PA does not prove AI, and a real photo could be used out of context. Verdict: Insufficient evidence — verify via reverse search and trusted sources!"
    },
    {
      id: "c4",
      title: "Vaka 4 · Ayna Odası|Case 4 · Mirror Room",
      sceneKind: "mirror_fake",
      expected: "suspect",
      contextNote: "Başlık: 'Filtresiz gerçek ayna fotoğrafı'|Caption: 'Unedited real mirror photo'",
      clue: "Öndeki küre Mavi iken aynadaki yansıması Mercan Kırmızı — açık yansıma tutarsızlığı! Görsel şüpheli (AI veya düzenleme olabilir).|The cyan sphere reflects as coral red — a clear reflection inconsistency flagging possible AI generation or editing."
    }
  ];

  var DET_COVER_SVG = "__KODERA_DET_COVER_WEBP__";
  var DET_BADGE_SVG = "__KODERA_DET_BADGE_WEBP__";

  var DET_MISSIONS = [
    [
      "Işık ve gölge|Light & shadow",
      "2 farklı 3B park vakasını incele: fiziksel gölge çelişkisini yakala ve bulutlu havada neden 'Kanıt yetersiz' dememiz gerektiğini keşfet!|Inspect 2 3D park cases: spot a clear shadow contradiction and recognise when overcast light means 'Insufficient evidence'!",
      "Bir görüntüde görsel tuhaflık görmemek veya gölge bulamamak o görüntünün kesin gerçek ya da yapay olduğunu kanıtlar mı?|Does missing directional shadows or seeing an odd visual detail alone prove an image is real or AI?",
      "Vaka A (Güneşli) ve Vaka B (Bulutlu) vakalarının ikisini de kanıta göre doğru değerlendir (2/2).|Evaluate both Case A (Sunlit) and Case B (Overcast) based on the evidence (2/2)."
    ],
    [
      "Yansıma dedektifi|Mirror detective",
      "2 farklı 3B Ayna Odası vakasını döndürüp karşılaştır: gerçek yansıma tutarsızlığı ile açı/buğu nedeniyle 'Kanıt yetersiz' durumunu ayır!|Orbit 2 3D Mirror Room cases to separate a clear reflection mismatch from an angled frosted view with 'Insufficient evidence'!",
      "Aynada bir nesnenin görünmemesi neden tek başına yapay zekâ kanıtı sayılmaz?|Why is a missing object in a mirror not automatic proof of AI generation?",
      "Vaka A ve Vaka B'yi inceleyip her ikisinde doğru kanıt kararını ver (2/2).|Inspect both Case A and Case B and pick the evidence-backed verdict (2/2)."
    ],
    [
      "Dijital filigran & C2PA|Digital watermark & C2PA",
      "3 kartı tara: doğrulanmış C2PA kamera kaydını, AI filigranını ve kaydı olmayan / bağlam dışı olabilecek fotoğrafı ('Kanıt yetersiz') doğru ayır!|Scan 3 cards: distinguish verified C2PA camera provenance, declared AI watermark, and missing metadata ('Insufficient evidence')!",
      "Bir fotoğrafta C2PA kaydının bulunmaması o fotoğrafın sahte veya yapay zekâ olduğunu tek başına kanıtlar mı?|Does the absence of a C2PA record alone prove that a photo is fake or AI-generated?",
      "Her 3 kartı tarayıp doğru kanıt kategorisini seç (3/3).|Scan all 3 cards and pick the right evidence category (3/3)."
    ],
    [
      "Bot avı|Bot hunter",
      "3 sosyal medya hesabının 3B aktivite ağını incele: saatlik paylaşım, gece uykusu ve kopyala-yapıştır oranından 3/3 doğru karar ver!|Inspect the 3D activity network of 3 accounts (posts/hour, rest gaps, copy-paste) and score 3/3!",
      "Koordineli bot hesaplarını gerçek insanlardan ayıran en belirgin davranış izi nedir?|What behavioural clues separate coordinated bot accounts from real humans?",
      "3 hesabın tamamını inceleyip davranış kanıtına göre sınıflandır (3/3).|Review all 3 accounts and classify each from behavioural evidence (3/3)."
    ],
    [
      "Dedektif sınavı|Detective exam",
      "4 3B adli bilişim vakasında 'Tutarlı', 'Şüpheli (Tutarsız)' ve 'Kanıt Yetersiz' kararlarını kanıta göre doğru ver (4/4)!|Evaluate 4 3D forensic cases choosing 'Consistent', 'Suspicious' or 'Insufficient Evidence' based on actual proof (4/4)!",
      "Gerçek bir fotoğraf bile yanlış bir haber başlığıyla paylaşıldığında neden insanları yanıltabilir?|Why can even a real photograph mislead people when shared with a false headline?",
      "Her vakada 3B sahneyi ve bağlam notunu inceleyip kanıt kararını ver (4/4).|Inspect each 3D scene and context note and submit your evidence verdict (4/4)."
    ],
    [
      "Işık düellosu|Physics duel",
      "Yan yana 3B sahnede Tutarlı Fizik ile Gölge Çelişkisi parklarını karşılaştır ve doğrulama sorusunu yanıtla.|Compare Consistent Physics vs Shadow Contradiction side-by-side in 3D and answer the verification question.",
      "Görsel hatalar azaldığında ve eski gerçek fotoğraflar yanlış bağlamda kullanıldığında en güvenilir doğrulama yöntemi nedir?|When visual clues shrink or real photos are used out of context, what verification methods matter most?",
      "'İki sahneyi 3B tara'ya bas ve alttaki soruyu yanıtla.|Click 'Scan both in 3D' and answer the question below."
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
      "Görsel hata tek başına kesin yapay zekâ kanıtı değildir; C2PA kaydının olmaması da sahtecilik kanıtı değildir. Üstelik gerçek bir fotoğraf bile yanlış bağlamda paylaşılabilir — her zaman kaynak ve bağlam doğrulaması şarttır.|A visual flaw alone never proves AI, and missing C2PA never proves fakeness. Even real photos can be shared out of context — always verify source and context.",
    lower: "Güneşin olduğu taraftan ok çizip gölgenin her zaman güneşin ARKASINA düşmesi gerektiğini, bulutlu havada ise yönlü gölge oluşmadığını somutlaştırın.|Trace a line from the 3D Sun to show directional shadows, and contrast with overcast diffuse light.",
    upper: "C2PA dijital imza zincirinin sınırlarını (platformların meta veriyi silebilmesi) ve tersine görsel aramayla bağlam doğrulamayı tartışın.|Discuss C2PA limits (platforms stripping metadata) and reverse image search for out-of-context real photos."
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
    SHADOW_CASES: SHADOW_CASES,
    MIRROR_CASES: MIRROR_CASES,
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
