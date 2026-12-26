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
      predictQ: "Tarayıcıyı açmadan önce tahmin et: Işık çizgileri açıldığında ağacın ve robotun gölgeleri güneşle uyumlu olacak mı?|Predict before scanning: When light lines appear, will the tree and robot shadows align with the sun?",
      predictOpts: [
        ["same", "İki gölge de güneşin tersi yöne bakar|Both shadows point away from the sun"],
        ["clash", "Gölgelerden biri ışık yönüyle uyuşmaz|One shadow clashes with the light direction"],
        ["unsure", "Emin değilim, tarayıp görmek istiyorum|Not sure, I want to scan and see"]
      ],
      prompt: "Işık yönü (sarı) ve gölge (mavi) çizgilerini incele. Bu vaka için hangi kanıt yargısı doğrudur?|Inspect the light-direction (amber) and shadow (blue) lines. Which evidence judgment fits?",
      observed: "Güneş sol üstte. Ağaç gölgesi sağa uzanırken robotun gölgesi sola (güneşe doğru) uzanıyor.|The sun is at top-left. The tree shadow extends right while the robot shadow points left (toward the sun).",
      possible: "Bu uyuşmazlık yapay zekâ üretimi olabileceği gibi fotoğraf montajı veya sonradan nesne ekleme sonucu da olabilir.|This mismatch could come from AI generation, photo editing/montage, or an added object.",
      proof: "Gölge çelişkisi güçlü bir şüphedir ama tek başına “kesin yapay” kanıtı değildir — kaynak ve bağlam da kontrol edilmelidir.|A shadow clash is strong suspicion, not standalone proof of AI — check the source and context too.",
      wrongNotes: {
        consistent: "Işık çizgileri (sarı) sol üstten sağa iniyor; oysa robotun gölge çizgisi (mavi) sola, güneşe doğru uzanıyor. İki gölge birbiriyle uyuşmuyor.|The amber light lines run from top-left toward the right, whereas the robot’s blue shadow line points left toward the sun. The two shadows do not agree.",
        insufficient: "Bu sahnede tek güneş ve iki net yönlü gölge açıkça görülüyor; gölge yönleri karşılaştırılabilir durumda.|In this scene, one clear sun and two sharp directional shadows are visible, so their directions can be compared."
      },
      clue: "Ağacın gölgesi sağa düşerken robotun gölgesi güneşe doğru (sola) uzanıyor. Bu fiziksel bir çelişki gösterir; ancak tek başına AI mı yoksa fotoğraf montajı mı olduğunu ayırt etmek için kaynak kontrolü de gerekir.|The tree shadow goes right while the robot shadow points toward the sun. This shows a physical inconsistency, though source checks are still needed to distinguish AI from manual editing."
    },
    {
      id: "sh2",
      title: "Vaka B · Bulutlu Kapalı Hava|Case B · Overcast Sky",
      sceneKind: "shadow_ambiguous",
      answer: "insufficient",
      predictQ: "Tarayıcıyı açmadan önce tahmin et: Bulutlu havada belirgin gölge görünmemesi görüntünün sahte olduğunu kanıtlar mı?|Predict before scanning: Does seeing no sharp shadow on an overcast day prove the image is fake?",
      predictOpts: [
        ["fake", "Evet, gölge yoksa sahtedir|Yes, no shadow means it is fake"],
        ["diffuse", "Hayır, kapalı havada gölge doğal olarak belirsiz olabilir|No, shadows can naturally be faint under clouds"],
        ["unsure", "Emin değilim, tarayıp görmek istiyorum|Not sure, I want to scan and see"]
      ],
      prompt: "Bulutlu gökyüzü altında keskin ve yönlü bir gölge görünmüyor. Hangi kanıt yargısı doğrudur?|Under overcast clouds, no sharp directional shadow appears. Which evidence judgment fits?",
      observed: "Gökyüzü bulutlarla kaplı, tek bir güneş yok. Ağacın ve robotun altında yalnızca yumuşak, yönsüz gölge var.|The sky is covered in clouds with no single sun. Only soft, directionless shading appears under the tree and robot.",
      possible: "Kapalı havada ışık bulutlardan her yöne dağılır; bu nedenle keskin yönlü gölge oluşmaması tamamen doğaldır.|Under clouds, light scatters from every direction, so sharp directional shadows naturally do not form.",
      proof: "Gölge yokluğu sahtecilik kanıtı değildir! Yalnızca gölgelere bakarak gerçek ya da yapay denemez — kanıt yetersizdir, kaynak ve bağlam araştırılmalıdır.|Missing shadows are NOT proof of fakery! Shadows alone cannot prove real or AI — evidence is insufficient, so verify the source and context.",
      wrongNotes: {
        contradiction: "Gölge yokluğu sahtecilik kanıtı değildir! Bulutlu havada dağınık ışık keskin yönlü gölge oluşturmaz. Burada fiziksel çelişki değil, yetersiz kanıt var.|Missing shadows are NOT proof of fakery! Diffuse overcast light casts no directional shadow. There is insufficient evidence here, not a contradiction.",
        consistent: "Tek bir ışık yönü ve belirgin gölgeler olmadığı için gölgelerin tutarlı olduğunu da kanıtlayamayız — en doğru yargı “Kanıt yetersiz”dir.|Without a single light direction or clear shadows, we cannot confirm consistency either — “Insufficient evidence” is the sound verdict."
      },
      clue: "Doğru! Kapalı havada dağınık ışık yönlü gölge oluşturmaz; gölge yokluğu sahtecilik kanıtı değildir. Yalnızca gölgelere bakarak karar verilemez — Kanıt yetersizdir, kaynak ve bağlam araştırılmalıdır.|Correct! Overcast diffuse light casts no sharp directional shadow; missing shadows are NOT proof of fakery. Shadows alone cannot prove real or AI — Evidence is insufficient, so verify the source and context."
    }
  ];

  var MIRROR_CASES = [
    {
      id: "mr1",
      title: "Vaka A · Tam Boy Ayna Odası|Case A · Full Mirror Room",
      sceneKind: "mirror_fake",
      answer: "contradiction",
      prompt: "Eşleştirme kılavuzunu kullanarak ön sahne ile tam boy aynadaki yansımayı karşılaştır. Hangi karar doğrudur?|Use the matching guide line to compare the front scene with the full mirror reflection. Which verdict fits?",
      detailTitle: "İşaretlenen ayrıntı: Mavi küre ↔ Mercan yansıma|Highlighted detail: Cyan sphere ↔ Coral reflection",
      observed: "Aynanın önünde mavi küre ve altın yıldız var. Aynada altın yıldız aynı görünürken mavi kürenin yansıması mercan kırmızı.|In front are a cyan sphere and a gold star. In the mirror, the star matches while the cyan sphere reflects as coral red.",
      possible: "Yapay zekâ üretimi olabileceği gibi fotoğraf düzenleme veya renk montajı sonucu da olabilir.|This could result from AI generation or manual photo editing/recolouring.",
      proof: "Görünen ayna alanında açık bir yansıma uyuşmazlığı var; kesin köken için dosya geçmişi ve kaynak da kontrol edilir.|There is a clear mismatch in the visible mirror area; still verify file history and source to confirm origin.",
      wrongNotes: {
        consistent: "Eşleştirme kılavuzunu takip et: altın yıldız uyumlu ama öndeki mavi kürenin aynadaki yansıması mercan kırmızı.|Follow the matching guide line: the gold star matches, yet the front cyan sphere reflects as coral red.",
        insufficient: "Bu vakada ayna tam boy ve net; hem küre hem yıldız aynada açıkça görüldüğü için karşılaştırma yapılabiliyor.|In this case the mirror is full-sized and clear; both the sphere and star are visible, so a direct comparison is possible."
      },
      clue: "Öndeki mavi küre aynada mercan kırmızı görünüyor! Bu güçlü bir yansıma tutarsızlığıdır; sentetik üretim veya dijital düzenleme ihtimalini artırır.|The front cyan sphere reflects as coral red! This clear reflection contradiction raises suspicion of AI generation or digital editing."
    },
    {
      id: "mr2",
      title: "Vaka B · Dar & Buğulu Ayna|Case B · Narrow Frosted Mirror",
      sceneKind: "mirror_ambiguous",
      answer: "insufficient",
      prompt: "Mavi küre dar ve buğulu aynada görünmüyor. Sadece bu görüntüye bakıp nasıl bir karar verebilirsin?|The cyan sphere does not appear in the narrow frosted mirror. What verdict can you draw from this alone?",
      detailTitle: "İşaretlenen ayrıntı: Dar ayna sınırı ve buğulu cam|Highlighted detail: Narrow mirror edge & frosted glass",
      observed: "Sağdaki altın yıldızın soluk yansıması seçiliyor; soldaki mavi küre ise dar ayna çerçevesinin hizası dışında kalıyor ve cam buğulu.|A faint reflection of the gold star appears on the right, while the cyan sphere sits outside the narrow mirror frame and the glass is frosted.",
      possible: "Bakış açısı, dar ayna genişliği ve buğu nedeniyle küre doğal olarak görüş alanı dışında kalmış olabilir.|Viewing angle, narrow mirror width, and frost can naturally keep the sphere out of view.",
      proof: "Görünmeyen ayrıntı hakkında sonuç üretilemez! Bir nesnenin aynada görünmemesi tek başına sahtecilik veya AI kanıtı değildir — Kanıt yetersizdir.|Do not draw conclusions about unseen details! A missing reflection alone does not prove fakery or AI — Evidence is insufficient.",
      wrongNotes: {
        contradiction: "Görünmeyen ayrıntı hakkında çelişki sonucu üretilemez! Kılavuz çizgisine bak: mavi küre dar ayna çerçevesinin dışında kalıyor.|You cannot claim a contradiction about an unseen detail! Look at the guide: the cyan sphere sits outside the narrow mirror frame.",
        consistent: "Mavi kürenin yansımasını göremediğimiz için yansımanın tamamen eksiksiz ve tutarlı olduğunu da söyleyemeyiz — Kanıt yetersizdir.|Because the cyan sphere is out of frame and frosted, we cannot confirm a complete match either — Evidence is insufficient."
      },
      clue: "Doğru! Dar ayna açısı ve buğu nedeniyle top görüş açısının dışında kalmış olabilir. Görünmeyen ayrıntı hakkında sonuç üretilemez — Kanıt yetersizdir!|Correct! Viewing angle and frosted glass can naturally keep an object out of the reflection. Never judge unseen details — Evidence is insufficient!"
    }
  ];

  var WATERMARK_CARDS = [
    {
      id: "cam",
      title: "Kart 1 · Okul Bahçesi Fotoğrafı|Card 1 · Schoolyard Photo",
      status: "verified_cam",
      postContext: "Paylaşım notu: “Okul bahçesinden fotoğraf”|Post caption: “Photo from the schoolyard”",
      c2paRecord: "Var · Cihaz: Okul Kamerası M4 · Tarih: 14.05.2026 · İmza geçerli (düzenleme kaydı yok)|Present · Device: School Camera M4 · Date: 14 May 2026 · Signature valid (no edits logged)",
      watermarkRecord: "Yapay üretim filigranı saptanmadı|No AI generation watermark detected",
      signature: "C2PA Kamera Kaydı Doğrulandı (Cihaz + Tarih) — Not: Kayıt varlığı olayın doğruluğunu tek başına kanıtlamaz|C2PA Camera Record Verified (Device + Date) — Note: A record alone does not prove the claimed event",
      pattern: "clean",
      wrongNotes: {
        declared_ai: "Örnek kayda tekrar bak: dosyada yapay üretim bildirimi veya AI filigranı yok; uyumlu kamera C2PA kaydı bulunuyor.|Check the sample record again: there is no AI disclosure or watermark, only a verified camera C2PA record.",
        insufficient: "Bu dosyada geçerli bir C2PA kamera geçmiş kaydı okundu. Yine de kayıt varlığının olayın doğruluğunu tek başına kanıtlamadığını aklında tut.|This file contains a valid C2PA camera provenance record. Still remember that having a record does not by itself prove the claimed event."
      },
      explain: "Doğru! C2PA kamera kaydı dosyanın uyumlu bir kamerayla üretildiğini gösterir. Ancak kayıt varlığı, fotoğrafın anlatılan olayda çekildiğini veya başlığın doğru olduğunu tek başına kanıtlamaz — tarih ve bağlam yine de kontrol edilir.|Correct! A valid C2PA camera record confirms capture on a compatible camera. Yet a record alone never proves the claimed event or caption is true — still verify date and context."
    },
    {
      id: "ai_honest",
      title: "Kart 2 · Bilim Kurgu Afişi|Card 2 · Sci-Fi Poster",
      status: "declared_ai",
      postContext: "Paylaşım notu: “Bilim şenliği afiş tasarımı”|Post caption: “Science fair poster design”",
      c2paRecord: "Var · Araç: Üretken Görsel Aracı v3 · Beyan: Yapay zekâ üretimi|Present · Tool: Visual AI Tool v3 · Claim: AI-generated",
      watermarkRecord: "Görünmez AI filigranı saptandı (piksellere işlenmiş üretim izi)|Invisible AI watermark detected (embedded pixel mark)",
      signature: "C2PA Geçmiş Kaydı + Görünmez Filigran: Yapay Zekâ Üretimi Bildirimi|C2PA Record + Invisible Watermark: Declared AI Generation",
      pattern: "grid",
      wrongNotes: {
        verified_cam: "Örnek kayda tekrar bak: C2PA geçmiş kaydı bir kamera değil üretken yapay zekâ aracı bildiriyor ve görünmez AI filigranı var.|Check the sample record again: C2PA declares a generative AI tool rather than a camera, and an invisible AI watermark is present.",
        insufficient: "Bu kartta kayıt eksik değil: hem C2PA geçmiş kaydı hem de görünmez filigran açıkça yapay üretim bildiriyor.|Records are not missing here: both the C2PA provenance log and the invisible watermark explicitly declare AI generation."
      },
      explain: "Doğru! Hem C2PA geçmiş kaydı hem de piksellere gömülü görünmez filigran bu görselin üretken yapay zekâ aracıyla oluşturulduğunu şeffaf biçimde bildiriyor.|Correct! Both the C2PA provenance record and the invisible pixel watermark transparently disclose AI generation."
    },
    {
      id: "no_c2pa_context",
      title: "Kart 3 · “Dünkü Fırtına” Paylaşımı|Card 3 · “Yesterday’s Storm” Post",
      status: "insufficient",
      postContext: "Paylaşım notu: “Dünkü fırtınadan!” · Hesap doğrulanmamış|Post caption: “From yesterday’s storm!” · Unverified account",
      c2paRecord: "Bulunamadı (dosyada C2PA / EXIF geçmiş kaydı yok)|Not found (no C2PA / EXIF provenance record in file)",
      watermarkRecord: "Görünmez filigran saptanmadı|No invisible watermark detected",
      signature: "C2PA Geçmiş Kaydı Yok · Görünmez Filigran Saptanmadı — Yalnızca dosya kaydından kesin sonuç çıkmaz|No C2PA Record · No Watermark Detected — File records alone cannot settle origin",
      pattern: "missing",
      wrongNotes: {
        verified_cam: "Dosyada doğrulanmış kamera kaydı bulunmadı; bu yüzden kamera kaydı seçeneği kanıtla desteklenmiyor.|No verified camera record was found in the file, so the camera-record option is not supported.",
        declared_ai: "Kayıt yokluğu sahtecilik veya yapay üretim kanıtı değildir! Birçok kamera ve sosyal medya uygulaması C2PA/EXIF kaydını siler. Doğru karar: Kanıt yetersiz.|Missing records are NOT proof of forgery or AI! Many cameras and platforms strip C2PA/EXIF data. Verdict: Insufficient evidence."
      },
      explain: "Doğru! Kayıt yokluğu tek başına sahtecilik veya yapay zekâ kanıtı DEĞİLDİR — pek çok kamera ve sosyal medya uygulaması kaydı siler. Ayrıca gerçek bir eski fotoğraf yanlış başlıkla (bağlam dışı) paylaşılabilir; karar “Kanıt yetersiz”dir, tersine görsel arama ve güvenilir kaynak gerekir!|Correct! Missing records NEVER prove forgery or AI alone — many cameras and platforms strip metadata. A real older photo could also be shared out of context; verdict is “Insufficient evidence”, requiring reverse image search and source verification!"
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
      hourly: [0, 0, 0, 1, 2, 2, 3, 1],
      expectedTiming: "varied",
      expectedRepeat: "original",
      samplePosts: [
        "14:10 · Fen deneyinde ışığın kırılmasını ölçtük.|14:10 · Measured light refraction in science class.",
        "17:45 · Kütüphaneden yeni uzay kitabı aldım.|17:45 · Borrowed a new space book from the library.",
        "20:20 · Yarınki sunum slaytlarını tamamladım.|20:20 · Finished slides for tomorrow’s talk."
      ],
      observed: "Paylaşımlar gündüz ve akşam yoğunlaşıyor, gece uzun dinlenme boşluğu var (%8) ve mesajlar özgün (%12 tekrar).|Posts cluster in daytime/evening with a long night rest gap (8%) and original text (12% repeat).",
      clue: "Doğru! Dinlenme boşluklu saatlik örüntü ve düşük mesaj tekrarı birlikte insan davranışıyla uyumlu görünüyor.|Correct! An hourly pattern with rest gaps plus low message repetition align with human behaviour."
    },
    {
      id: "human_night",
      name: "@gece_gozlem_tr",
      isBot: false,
      postsPerHour: 1.6,
      nightActivity: 74,
      copyPasteRate: 14,
      hourly: [3, 2, 1, 0, 0, 0, 1, 2],
      expectedTiming: "varied",
      expectedRepeat: "original",
      samplePosts: [
        "01:15 · Teleskopla Jüpiter’in dört uydusunu net seçtik.|01:15 · Spotted Jupiter’s four moons clearly through the telescope.",
        "02:40 · Bulutlar açıldı, Ay kraterlerini deftere çizdim.|02:40 · Clouds cleared, sketched lunar craters in my notebook.",
        "23:20 · Başka saat dilimindeki kulüple gözlem notu paylaştık.|23:20 · Shared sky notes with a club in another time zone."
      ],
      observed: "Gece saatlerinde paylaşım yoğun (%74), ancak gündüz (09–15) uzun dinlenme boşluğu var ve mesajlar özgün (%14 tekrar).|Posts peak at night (74%), yet there is a long daytime rest gap (09–15) and messages are original (14% repeat).",
      clue: "Doğru! Gece paylaşımı tek başına bot kanıtı değildir — farklı saat dilimi, gece vardiyası veya gece gökyüzü gözlemi yapan insanlar da gece paylaşabilir. Gündüz dinlenme boşluğu ve özgün mesajlar insan davranışıyla uyumludur.|Correct! Night posting alone is NOT proof of a bot — people in other time zones, on night shifts, or stargazing post at night too. Daytime rest gaps and original posts match human behaviour."
    },
    {
      id: "bot1",
      name: "@hediye_firsat_9941",
      isBot: true,
      postsPerHour: 78,
      nightActivity: 96,
      copyPasteRate: 95,
      hourly: [78, 76, 79, 77, 78, 79, 77, 78],
      expectedTiming: "nonstop",
      expectedRepeat: "repeated",
      samplePosts: [
        "00:05 · Ücretsiz ödül için hemen tıkla! ornek.link/99|00:05 · Click now for a free prize! example.link/99",
        "03:05 · Ücretsiz ödül için hemen tıkla! ornek.link/99|03:05 · Click now for a free prize! example.link/99",
        "14:05 · Ücretsiz ödül için hemen tıkla! ornek.link/99|14:05 · Click now for a free prize! example.link/99"
      ],
      observed: "24 saat boyunca hiç durmadan saatte ~78 paylaşım yapılıyor ve mesajların %95’i birebir kopyala-yapıştır.|Around 78 posts/hour nonstop for 24 hours with zero rest gaps and 95% identical copy-paste text.",
      clue: "Doğru! Tek başına gece paylaşımı değil, 7/24 kesintisiz hız ile %95 kopyala-yapıştır tekrarının birleşimi otomatik bot ağına güçlü işaret eder.|Correct! Not night posting alone, but the combination of nonstop 24/7 speed and 95% identical repetition strongly indicates an automated bot."
    }
  ];

  var EXAM_CASES = [
    {
      id: "c1",
      title: "Vaka 1 · Güneşli Park|Case 1 · Sunlit Park",
      sceneKind: "shadow_fake",
      expected: "suspect",
      contextNote: "Paylaşım notu: “Okul bahçesindeki yeni robot” · Dosya kaydı: Yok|Post note: “New robot in the schoolyard” · File record: None",
      observed: "Güneş sol üstte. Ağacın gölgesi sağa düşerken robotun gölgesi sola (güneşe doğru) uzanıyor.|The sun is at top-left. The tree shadow falls right while the robot shadow extends left (toward the sun).",
      conclusion: "Açık bir ışık-gölge uyuşmazlığı var. Bu görüntü yapay zekâ üretimi olabileceği gibi fotoğraf montajı da olabilir; kesin karar için kaynak doğrulanmalıdır.|There is a clear light-shadow contradiction. It could be AI-generated or a photo montage; verify the source before concluding.",
      retryHint: "İlgili ipucu: Güneşin sol üstteki konumunu ve iki gölgenin yönünü karşılaştır. Ağaç ile robot aynı yöne mi gölge veriyor?|Relevant clue: Compare the top-left sun position with both shadow directions. Do the tree and robot cast shadows the same way?",
      clue: "Güneş soldayken robotun gölgesi güneşe doğru (sola) düşüyor — fiziksel çelişki var! Bu, AI üretimi veya montaj ihtimalini gösterir; kaynak doğrulanmalıdır.|With the sun left, the robot shadow points toward the sun — a physical contradiction indicating possible AI or editing; verify the source."
    },
    {
      id: "c2",
      title: "Vaka 2 · Okul Bahçesi|Case 2 · Schoolyard",
      sceneKind: "shadow_real",
      expected: "consistent",
      contextNote: "Paylaşım notu: “Okul bülteni fotoğrafı · C2PA kamera kaydı doğrulandı · Tarih bugünkü etkinlikle uyumlu”|Post note: “School newsletter photo · C2PA camera record verified · Date matches today’s event”",
      observed: "Güneş sol üstte; hem ağacın hem robotun gölgesi sağa doğru uzanıyor. Ayrıca doğrulanmış C2PA kamera kaydı ve bugünkü etkinlikle uyumlu güvenilir kaynak notu var.|The sun is at top-left and both the tree and robot shadows point right. There is also a verified C2PA camera record and a trusted source matching today’s event.",
      conclusion: "Görsel fizik, dosya geçmişi ve bağlam birbirini destekliyor — eldeki kanıtlar tutarlı.|Visual physics, file provenance, and context all align — the available evidence is consistent.",
      retryHint: "İlgili ipucu: İki gölgenin de güneşin tersine uzandığını ve paylaşım notundaki C2PA kamera kaydı + tarih uyumunu birlikte kontrol et.|Relevant clue: Check that both shadows point away from the sun AND that the C2PA camera record and date match the event.",
      clue: "Hem gölgeler güneşin tersine tutarlı uzanıyor hem de güvenilir kaynak + C2PA kaydı tarihle uyumlu — görsel ve kaynak kanıtları uyumlu!|Shadows point consistently away from the sun and the trusted source + C2PA match the date — visual and source evidence align!"
    },
    {
      id: "c3",
      title: "Vaka 3 · Bulutlu Park|Case 3 · Overcast Park",
      sceneKind: "shadow_ambiguous",
      expected: "insufficient",
      contextNote: "Paylaşım notu: “Bugün şehrimizde çekildi!” · Dosya kaydı (C2PA / EXIF): Yok|Post note: “Taken in our city today!” · File record (C2PA / EXIF): None",
      observed: "Gökyüzü bulutlu, tek güneş ve yönlü gölge yok; dosyada C2PA/EXIF kaydı da bulunmuyor.|The sky is overcast with no single sun or directional shadow, and the file has no C2PA/EXIF record.",
      conclusion: "Ne gölge yokluğu ne de kayıt yokluğu tek başına sahtecilik kanıtıdır. Fotoğraf eski bir gerçek kare de olabilir, yapay da olabilir — Karar: Kanıt yetersiz; tersine arama ve güvenilir kaynak gerekir.|Neither missing shadows nor missing metadata proves fakery alone. It could be a real older photo out of context or synthetic — Verdict: Insufficient evidence; use reverse search and trusted sources.",
      retryHint: "İlgili ipucu: Bulutlu havada gölge olmaması ve C2PA kaydının bulunmaması tek başına sahtecilik ya da doğruluk kanıtı sayılmaz.|Relevant clue: Overcast lighting without directional shadows and missing C2PA prove neither fakery nor truth on their own.",
      clue: "Doğru! Kapalı havada gölge ipucu yoktur ve C2PA eksikliği tek başına sahtelik kanıtı değildir; üstelik gerçek bir eski fotoğraf yanlış bağlamda paylaşılmış olabilir. Karar: Kanıt yetersiz — tersine arama ve kaynak kontrolü yap!|Correct! Overcast lighting gives no shadow cue, missing C2PA does not prove AI, and a real photo could be used out of context. Verdict: Insufficient evidence — verify via reverse search and trusted sources!"
    },
    {
      id: "c4",
      title: "Vaka 4 · Ayna Odası|Case 4 · Mirror Room",
      sceneKind: "mirror_fake",
      expected: "suspect",
      contextNote: "Paylaşım notu: “Filtresiz gerçek ayna fotoğrafı”|Post note: “Unedited real mirror photo”",
      observed: "Ön sahnede mavi küre ve altın yıldız var. Aynada yıldız altın görünürken kürenin yansıması mercan kırmızı.|In front are a cyan sphere and a gold star. In the mirror, the star appears gold while the sphere reflects as coral red.",
      conclusion: "Görünen ayna alanında açık bir yansıma uyuşmazlığı var. Bu durum yapay üretim veya dijital düzenleme şüphesi doğurur; “filtresiz gerçek” iddiası doğrulanmalıdır.|There is a clear reflection mismatch in the visible mirror area, indicating possible AI generation or digital editing; verify the “unedited” claim.",
      retryHint: "İlgili ipucu: Aynanın önündeki mavi küre ile aynanın içindeki yansımasının rengini yan yana karşılaştır.|Relevant clue: Compare the front cyan sphere side by side with the colour of its reflection inside the mirror.",
      clue: "Öndeki küre Mavi iken aynadaki yansıması Mercan Kırmızı — açık yansıma tutarsızlığı! Görsel şüpheli (AI veya düzenleme olabilir).|The cyan sphere reflects as coral red — a clear reflection inconsistency flagging possible AI generation or editing."
    }
  ];

  var DET_COVER_SVG = "__KODERA_DET_COVER_WEBP__";
  var DET_BADGE_SVG = "__KODERA_DET_BADGE_WEBP__";

  var DET_MISSIONS = [
    [
      "Işık ve gölge|Light & shadow",
      "Güneşli Park ve Bulutlu Kapalı Hava vakalarında önce tahmin et, ışık tarayıcısıyla ışık yönü ve gölge çizgilerini ayırıp kanıta göre karar ver!|Predict first, open the light scanner to separate light-direction and shadow lines, and judge both Sunlit Park and Overcast Sky cases from evidence!",
      "Gölge yokluğu veya tek bir görsel uyuşmazlık bir görüntünün kesin gerçek ya da kesin yapay olduğunu kanıtlar mı?|Does missing shadows or a single visual mismatch prove an image is definitely real or definitely AI?",
      "Güneşli Park ve Bulutlu Kapalı Hava vakalarının ikisini de kanıta göre doğru değerlendir (2/2).|Evaluate both Sunlit Park and Overcast Sky cases from the evidence (2/2)."
    ],
    [
      "Yansıma dedektifi|Mirror detective",
      "Eşleştirme kılavuz çizgisini açıp kapatarak iki ayna vakasını karşılaştır; görünmeyen ayrıntı hakkında sonuç üretmeden kanıta göre karar ver!|Toggle the matching guide line across two mirror cases and decide from visible evidence without guessing unseen details!",
      "Aynada görünmeyen bir nesne hakkında neden kesin bir sonuç üretmemeliyiz?|Why should we avoid drawing conclusions about an object not visible in a mirror?",
      "Vaka A ve Vaka B'yi inceleyip her ikisinde kanıt kararını ver (2/2).|Inspect both Case A and Case B and pick the evidence-backed verdict (2/2)."
    ],
    [
      "Fotoğrafın geçmişini araştır|Investigate photo history",
      "3 kartta “Kaydı incele” ile C2PA geçmiş kaydı ve dijital filigranı ayrı incele; kamera kaydı, yapay üretim bildirimi ve kanıt yetersiz durumlarını ayır!|Press “Inspect record” on 3 cards to separate C2PA provenance from watermarks and distinguish camera records, AI disclosures, and insufficient evidence!",
      "Kayıt yokluğu sahtecilik, kayıt varlığı ise olayın doğruluğu anlamına gelir mi?|Does missing provenance prove fakery, or does having a record prove the claimed event happened?",
      "Her 3 kartta kaydı inceleyip doğru kanıt kategorisini seç (3/3).|Inspect the record on all 3 cards and pick the right evidence category (3/3)."
    ],
    [
      "Bot avı|Bot hunter",
      "3 hesapta saatlik örüntü ve mesaj tekrarını karşılaştır; gece paylaşımını tek başına bot kanıtı saymadan iki gözlemi ayırt edip karar ver!|Compare hourly patterns and message repetition across 3 accounts, distinguish both observations, and avoid treating night posting alone as bot proof!",
      "Gece saatlerinde paylaşım yapan bir hesap neden tek başına bot sayılamaz?|Why can an account that posts at night not be declared a bot from that alone?",
      "3 hesabın tamamında iki gözlemi ayırt edip davranış kanıtına göre sınıflandır (3/3).|Distinguish both observations and classify all 3 accounts from behavioural evidence (3/3)."
    ],
    [
      "Dedektif sınavı|Detective exam",
      "4 vakada önce cevabını ver, sonra “Ne gördün? Bundan ne çıkarabilirsin?” açıklamasını incele ve kanıt değerlendirmesinde 4/4’e ulaş!|Answer first in 4 cases, review “What did you observe? What can you conclude?”, and score 4/4!",
      "Bir görüntüde gördüğümüz somut gözlem ile bundan çıkarabileceğimiz kesin sonuç arasındaki fark nedir?|What is the difference between a direct observation in an image and what you can conclusively prove from it?",
      "Her vakada sahneyi ve bağlam notunu inceleyip kanıt kararını ver (4/4).|Inspect each scene and context note and submit your evidence verdict (4/4)."
    ],
    [
      "Işık düellosu|Physics duel",
      "İki parkı eş ölçekte tara; gölge uyuşmazlığının montaj gibi başka açıklamaları olabileceğini görerek doğrulama sorusunu yanıtla.|Scan both parks at equal scale, consider alternative explanations like photo montage, and answer the verification question.",
      "Gölge uyuşmazlığı gördüğümüzde neden “kesin yapay” demek yerine başka açıklamaları ve kaynağı da araştırmalıyız?|Why should a shadow mismatch lead us to check alternative explanations and sources instead of declaring “definitely AI”?",
      "“İki sahneyi eş ölçekte tara”ya bas ve alttaki soruyu yanıtla.|Click “Scan both at equal scale” and answer the question below."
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
