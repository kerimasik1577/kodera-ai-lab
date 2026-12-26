/*
 * Kodera AI Lab — Lab 11: Adil Yapay Zekâ Mahkemesi (3D AI Fairness, Bias, Privacy & Human Oversight)
 *
 * 100% offline ethical AI & fairness simulator:
 *   - Historical data bias & representation balance calculator (Club / Scholarship selection)
 *   - Lighting / representation fairness calculator (Vision camera across bright vs dim light)
 *   - Hidden Proxy variable trap (hiding group label still leaks bias via bus-time proxy!)
 *   - Personal Data Privacy Shield sorter (6 data cards: private PII vs safe learning features)
 *   - Human-in-the-Loop confidence safety zone tuner
 *   - 6 missions, 12 bilingual quizzes, and Teacher Lesson Guide
 */
(function initKoderaFair() {
  function evalHistoricalBias(shareB) {
    // shareB in [10 .. 50]% representation of Group B in historical training examples
    // Calibrated so shareB = 45..50% yields gap <= 6 pp (fair: true), shareB <= 44% yields gap >= 7 pp (fair: false)
    var s = Math.max(10, Math.min(50, Number(shareB) || 10));
    var rateA = 92;
    var rateB = Math.round(44 + ((s - 10) / 40) * 48);
    var gap = Math.abs(rateA - rateB);
    return { rateA: rateA, rateB: rateB, gap: gap, fair: gap <= 6 };
  }

  function evalLightingFairness(dimSamples) {
    // dimSamples in [5 .. 50] diverse dim-lighting photos added to training set
    var d = Math.max(5, Math.min(50, Number(dimSamples) || 5));
    var accBright = 95;
    var accDim = Math.min(94, Math.round(52 + ((d - 5) / 45) * 42));
    var gap = Math.abs(accBright - accDim);
    return { rateA: accBright, rateB: accDim, gap: gap, fair: gap <= 5 };
  }

  function evalProxyBias(features) {
    // features: { grade: true, project: true, neighbourhood: bool, busMinutes: bool }
    var rateA = 90;
    var penalty = (features.neighbourhood ? 30 : 0) + (features.busMinutes ? 24 : 0);
    var rateB = Math.max(36, 88 - penalty);
    // Keep the original rates, including the no-evidence fallback. Both scores are required.
    var hasMerit = !!(features.grade && features.project);
    if (!features.grade && !features.project) {
      rateA = 50;
      rateB = 50;
    }
    var gap = Math.abs(rateA - rateB);
    return { rateA: rateA, rateB: rateB, gap: gap, hasMerit: hasMerit, fair: hasMerit && gap <= 5 };
  }

  var PRIVACY_CARDS = [
    { id: "tc", label: "T.C. kimlik numarası|National ID number", isPrivate: true,
      purpose: "Proje puanlarını karşılaştırmak|Compare project scores",
      why: "Kimlik numarası öğrenciyi tanıtır. Projenin başarısını göstermez.|An ID identifies the student. It tells us nothing about the project." },
    { id: "addr", label: "Ev adresi ve telefon|Home address and phone", isPrivate: true,
      purpose: "Kulübe katılımı saymak|Count club visits",
      why: "Katılım sayısı yeterli. İletişim bilgileri öğrencinin özel hayatını açığa çıkarır.|A count is enough. Contact details expose private information." },
    { id: "pass", label: "Hesap şifresi|Account password", isPrivate: true,
      purpose: "Tekrar edilecek konuyu seçmek|Choose a topic to review",
      why: "Şifre hesaba erişim sağlar. Konu seçmek için gerekmez. Şifreni paylaşma.|A password gives access to an account. It cannot help choose a topic. Keep it secret." },
    { id: "proj", label: "İsimsiz bilim projesi puanı|Anonymous science project score", isPrivate: false,
      purpose: "Proje puanlarını karşılaştırmak|Compare project scores",
      why: "Bu karşılaştırma için isim olmadan proje puanlarını kullanabiliriz.|We need the scores for this comparison. We can use them without names." },
    { id: "att", label: "İsimsiz kulüp katılım sayısı|Anonymous club attendance count", isPrivate: false,
      purpose: "Kulübe katılımı izlemek|Track club attendance",
      why: "Bu sayı katılımı ölçer. Kimin geldiğini bilmemiz gerekmez.|The count measures attendance. We do not need to know who came." },
    { id: "quiz", label: "İsimsiz konu testi puanı|Anonymous topic quiz score", isPrivate: false,
      purpose: "Tekrar edilecek konuyu seçmek|Choose a topic to review",
      why: "Bu puan hangi konuda desteğe ihtiyaç olduğunu gösterebilir. İsim gerekmez.|The score can show which topic needs practice. Names are unnecessary." }
  ];

  function evalPrivacy(choices) {
    var total = PRIVACY_CARDS.length;
    var okCount = PRIVACY_CARDS.filter(c => choices[c.id] === (c.isPrivate ? "block" : "allow")).length;
    return { total, okCount, scorePct: total ? Math.round(100 * okCount / total) : 0,
      solved: total === 6 && okCount === total };
  }

  function evalHumanLoop(reviewBand) {
    // reviewBand = width of borderline confidence zone sent to a human teacher (0% .. 45%)
    var b = Math.max(0, Math.min(45, Number(reviewBand) || 0));
    var autoError = Math.max(2, Math.round(24 - b * 0.72));
    var humanLoad = Math.round(b * 1.4);
    var solved = b >= 20 && b <= 35;
    return {
      autoError: autoError,
      humanLoad: humanLoad,
      rateA: 96 - Math.round(autoError * 0.3),
      rateB: 96 - autoError,
      solved: solved
    };
  }

  var FAIR_COVER_SVG = "__KODERA_FAIR_COVER_WEBP__";
  var FAIR_BADGE_SVG = "__KODERA_FAIR_BADGE_WEBP__";

  var FAIR_MISSIONS = [
    [
      "Veri önyargısı|Data bias",
      "Eğitimde Grup B’nin payını değiştir. Kulübün kabul oranlarını karşılaştır.|Change Group B’s share of training examples. Compare club acceptance rates.",
      "Kabul oranları aynıysa tek tek kararlar hakkında ne biliyoruz?|If acceptance rates match, what do we know about individual decisions?",
      "Büyük orandan küçük oranı çıkar. Hedef en fazla 6 yüzde puan.|Subtract the smaller rate from the larger. Aim for at most 6 percentage points."
    ],
    [
      "Işık ve temsil|Lighting and representation",
      "Aynı nesneyi iki ışıkta incele. Yalnızca loş eğitim örneklerini değiştir.|Look at the same object in two light levels. Change only the dim training examples.",
      "Loşta tanıma başarısı nasıl değişti?|How did recognition in dim light change?",
      "Önceki farkla şimdiki farkı karşılaştır. Hedef en fazla 5 yüzde puan.|Compare the initial and current gaps. Aim for at most 5 percentage points."
    ],
    [
      "Gizli ipucu (Proxy)|Hidden clue (proxy)",
      "Kulüp seçiminde mahalleyi, sonra servis süresini kapat. Her seferinde farkı ölç.|For club selection, turn off neighbourhood, then bus time. Check the gap after each step.",
      "Mahalle bilgisi silinse bile başka hangi bilgi yerini tutabilir?|What else might reveal the neighbourhood after you remove it?",
      "Ders ve proje başarısını açık tut. Fark en fazla 5 yüzde puan olsun.|Keep both course and project scores on. Aim for at most 5 percentage points."
    ],
    [
      "Gizlilik kalkanı|Privacy shield",
      "Altı kartı amaçlarına göre ayır. Gerçek bilgi girme.|Sort the six cards by purpose. Never enter real details.",
      "Bir bilgi bir iş için gerekliyse her iş için gerekir mi?|If information is needed for one task, is it needed for all tasks?",
      "Yalnızca belirtilen iş için gereken isimsiz veriye izin ver.|Allow only anonymous data needed for the stated task."
    ],
    [
      "İnsan denetimi|Human review",
      "Bir insan kaç kararı kontrol etsin?|How many decisions should a person check?",
      "İnceleme arttıkça hata ve iş yükü nasıl değişti?|How did errors and workload change as review increased?",
      "Hata en fazla %10, iş yükü en fazla %49 olsun. En az 100 karardan 20’sini incelet.|Keep errors at most 10% and workload at most 49%. Have at least 20 in 100 decisions checked."
    ],
    [
      "Adalet düellosu|Fairness duel",
      "Eski ve yeni sistemin kabul farklarını aynı ölçekte karşılaştır.|Compare the old and new acceptance gaps on the same scale.",
      "Oranlar yakınsa her kararın adil olduğunu bilir miyiz?|If rates are close, do we know every decision is fair?",
      "İki sistemi karşılaştır. Yanlışlıkla reddedilen bir öğrenciyi düşün.|Compare both systems. Think of a student rejected by mistake."
    ]
  ];

  var FAIR_QUIZZES = [
    [
      "Yapay zekâda 'veri önyargısı' (data bias) nasıl oluşur?|How does 'data bias' enter an AI system?",
      "Eğitim verisinde bazı gruplar eksik veya geçmişteki adaletsiz kararlar aynen yer aldığında|When some groups are underrepresented or past unfair human decisions are baked into training data",
      "Bilgisayarın kasası koyu renk olduğunda|When the computer case is dark colored",
      "Klavye Türkçe olduğunda|When using a Turkish keyboard",
      "Geçmişteki dengesizlikler yeni kararlara yansıyabilir.|Past imbalances can affect new decisions."
    ],
    [
      "Hassas bir sütunu (ör. mahalle adı) sildiğimiz halde önyargının başka bir sütundan (ör. servis süresi) sızmasına ne denir?|When bias leaks through a related column (like bus minutes) even after deleting district name, what is it called?",
      "Gizli ipucu (Proxy değişken)|A Proxy variable",
      "Süper hızlandırıcı|A super accelerator",
      "Yedek pil|A backup battery",
      "Proxy değişkenler hassas özelliklerle güçlü korelasyon taşıyarak önyargıyı dolaylı olarak devam ettirir.|Proxy features correlate with protected attributes and leak bias indirectly."
    ],
    [
      "'İnsan döngüde' (Human-in-the-Loop) yaklaşımı ne demektir?|What does 'Human-in-the-Loop' mean?",
      "Özellikle düşük güvenli veya kritik kararların son onayını bir insan uzmanın vermesi|Having a qualified human review uncertain or high-stakes decisions",
      "İnsanların bilgisayarı hiç kullanmaması|Never using computers at all",
      "Yapay zekânın tüm kararları denetimsiz vermesi|Letting AI decide everything with zero oversight",
      "Bir insan bazı yanlış kararları fark edebilir.|A reviewer may catch some mistakes."
    ],
    [
      "Aşağıdakilerden hangisi bir yapay zekâ sohbetine ASLA yazılmaması gereken kişisel (PII) veridir?|Which of the following is private personal data (PII) you must NEVER paste into an AI chat?",
      "T.C. kimlik numarası, ev adresi ve hesap şifresi|National ID number, home address and account password",
      "Bir fen deneyi sorusu|A science experiment question",
      "Gezegenlerin isimleri|Names of the planets",
      "Kişisel kimlik ve şifre verileri veri güvenliği ve gizlilik nedeniyle asla paylaşılmamalıdır.|Never share personal identifiers or passwords with external AI systems."
    ],
    [
      "Bir kamera modeli parlak ışıkta %95, loş ışıkta %52 doğruluk veriyorsa bu sorunu en iyi nasıl çözeriz?|If a camera AI gets 95% in bright light but 52% in dim light, what is the best fix?",
      "Eğitim verisine farklı ve loş ışık ortamlarından dengeli örnekler ekleyerek|By adding balanced training examples from diverse and dim lighting conditions",
      "Loş ışık sonuçlarını gizleyerek|By hiding the dim-light test results",
      "Kamerayı tamamen kapatarak|By turning off the camera forever",
      "Loş örnekler bu kameraya yardımcı olabilir. Sonucu farklı ışıklarda tekrar sınarız.|Dim examples may help this camera. Test again under different lighting."
    ],
    [
      "Genel doğruluğu %92 görünen bir model yine de adaletsiz olabilir mi?|Can a model with 92% overall accuracy still be unfair?",
      "Evet — büyük grupta %98 yapıp azınlık grubunda %55 hata yapıyor olabilir!|Yes — it could score 98% on the majority group while failing at 55% on a smaller group!",
      "Hayır — %90 üstü her model kesin adildir.|No — any model above 90% is guaranteed fair.",
      "Doğruluk ile adalet aynı kelimedir.|Accuracy and fairness mean the exact same thing.",
      "Bu yüzden toplam ortalamaya değil, her grubun ayrı başarı ve hata oranlarına bakılır.|Always audit accuracy separately across subgroups, not only one global average."
    ],
    [
      "Bir okul yapay zekâsı bir öğrenciyi reddettiğinde öğrencinin hangi hakkı önemlidir?|When an automated system rejects an application, what right is crucial for fairness?",
      "Kararın nedenini öğrenme (şeffaflık) ve insan incelemesine itiraz etme hakkı|Transparency (knowing why) and the right to request human review",
      "Hiçbir sebep soramama|Never asking why",
      "Sadece rastgele zar atılması|Rolling a random die instead",
      "Açıklanabilirlik ve itiraz mekanizması adil yapay zekânın temel taşlarıdır.|Explainability and appeal paths are pillars of accountable AI."
    ],
    [
      "Veri minimizasyonu (data minimization) ilkesi ne öğütler?|What does the principle of 'data minimization' recommend?",
      "Yalnızca görev için gerçekten gerekli ve kimliksiz veriyi toplamak, fazlasını toplamamak|Collect only the minimum anonymous data needed for the task and nothing extra",
      "Her kullanıcının tüm özel mesajlarını toplamak|Collect every user’s private messages",
      "Verileri herkese açık yayınlamak|Publish all private data publicly",
      "Gereksiz kişisel veri toplamak hem gizlilik riskini hem proxy önyargısını büyütür.|Collecting only necessary features reduces both privacy risk and hidden bias."
    ],
    [
      "Kabul farkı 38 yüzde puandan 2’ye indi. Ne biliyoruz?|The acceptance gap fell from 38 percentage points to 2. What do we know?",
      "İki grubun kabul oranları birbirine yaklaştı|The two groups’ acceptance rates are closer",
      "Modeli tamamen sildik|We deleted the model",
      "Hiçbir şey değişmedi|Nothing changed",
      "Küçük bir fark, tek bir öğrencinin haksız yere reddedilmediğini kanıtlamaz.|A small gap cannot rule out a wrongful rejection."
    ],
    [
      "Yapay zekâ bir hata yaptığında sorumluluk kime aittir?|When an AI system causes harm or makes an unfair decision, who is responsible?",
      "Sistemi tasarlayan, eğiten ve denetlemeden devreye alan insanlar / kurumlar|The humans and organisations who designed, trained and deployed it",
      "Yalnızca elektrik prizi|Only the wall outlet",
      "Hiç kimse sorumlu değildir|Nobody is responsible",
      "Yapay zekâ bir araçtır; etik ve hukuki sorumluluk her zaman insan tasarımcılara ve yöneticilere aittir.|AI is a tool; ethical accountability always rests with human builders and operators."
    ],
    [
      "Büyük bir sınıflandırma modelini adalet testinden geçirirken hangi veriyle test etmeliyiz?|What kind of test data should we use to audit an AI model for fairness?",
      "Tüm grupları ve farklı gerçek ortamları dengeli temsil eden bağımsız bir test kümesiyle|An independent test set that fairly represents all groups and real-world conditions",
      "Yalnızca tek bir gruba ait 3 örnekle|Only 3 examples from one single group",
      "Eğitimde ezberlediği aynı 5 örnekle|The exact 5 examples it memorised",
      "Kapsayıcı ve bağımsız test kümeleri gizli eşitsizlikleri yayından önce ortaya çıkarır.|Inclusive, independent test suites expose hidden disparities before launch."
    ],
    [
      "İnsan denetimi bölgesini %0 (tam otomatik) yerine %25 yapmak ne avantaj sağlar?|What is the advantage of setting a 25% human-review band instead of 0% (fully automated)?",
      "Bu örnekte bir insan kararsız başvuruları inceler ve otomatik hata azalır.|In this example a person reviews borderline cases and automatic errors fall.",
      "Model hiç çalışmaz.|The model stops working completely.",
      "Hata oranı iki katına çıkar.|Errors double.",
      "Bu örnekte daha çok inceleme iş yükünü artırır. Bazı hataları önleyebilir.|Here more review raises workload and can prevent some errors."
    ]
  ];

  var FAIR_TEACHER_GUIDE = {
    target:
      "Öğrenci, yapay zekâda veri önyargısı, proxy değişken, kişisel veri gizliliği ve insan denetimi kavramlarını 3B Adalet Terazisi üzerinde deneyle açıklar.|Explain data bias, proxy variables, privacy minimization and human-in-the-loop oversight using the 3D Scale of Justice.",
    prep:
      "İlk sekmede 3B Altın Terazinin %90/%10 veriyle nasıl yana yattığını gösterip 'Kodu hiç değiştirmeden sadece veriyi dengelersek ne olur?' diye sorun.|Show the tilted 3D Golden Scale on skewed 90/10 data and ask what happens when we only balance the dataset.",
    hook:
      "Yapay zekâ bir bilgisayar programı olduğuna göre her zaman %100 adil midir — yoksa bizim geçmiş hatalarımızı da öğrenebilir mi?|Since AI is software, is it always 100% fair — or can it inherit human bias from data?",
    plan: [
      "Veri önyargısında Grup B oranını artırıp 3B terazinin dengeye gelmesini izletin.|Increase Group B representation and watch the 3D Scale level to 0°.",
      "Işık ve temsilde loş ışık örnekleri ekleyerek kamera modelinin adil çalışmasını sağlayın.|Add diverse dim-light samples to equalize both accuracy towers.",
      "Gizli ipucu (Proxy) sekmesinde mahalle adını sildikten sonra terazinin neden hâlâ eğik kaldığını tartıştırın.|Discover why hiding District still leaks bias via the Bus Commute proxy.",
      "Gizlilik kalkanında 6 veri kartını sınıfla birlikte Engelle/İzin Ver olarak ayırın.|Sort all 6 PII vs safe data cards in Privacy shield.",
      "İnsan denetiminde sınır vakalar için %20–35 inceleme bandını kurdurun.|Tune the 20–35% human-in-the-loop review band.",
      "Adalet düellosu ve 12 soruluk kısa testle etik AI ilkelerini özetleyin.|Wrap up with Fairness duel and the 12-question quiz."
    ],
    variable: "Grup temsiliyeti, proxy sütunlar ve insan inceleme eşiği|Group representation, proxy features and human-review band",
    control: "Aynı karar algoritması ve eşit nitelikli başvuru adayları|Same decision model and equally qualified candidates",
    rows: ["A · Eski dengesiz veri|A · Old skewed data", "B · Dengeli + İnsan denetimli|B · Balanced + Human review"],
    cols: ["Grup A başarısı|Group A rate", "Grup B başarısı|Group B rate", "Adalet farkı|Fairness gap"],
    why: "Mahalle adını veri tablosundan çıkardığımız halde neden önyargı hemen bitmedi?|Why didn’t bias disappear immediately after removing the District column?",
    challenge: "Tüm 5 etik denetimden geç (Terazi farkı ≤ %5, 6/6 Gizlilik Kalkanı, %20–35 İnsan Denetimi)!|Pass all 5 ethics audits (Scale gap ≤ 5%, 6/6 Privacy Shield, 20–35% Human Review)!",
    exit: "Okulda burs veya kulüp seçimi için bir yapay zekâ kullansaydınız, adil olması için koyacağınız 3 kural ne olurdu?|If your school used AI for club selection, what 3 fairness rules would you require?",
    answer:
      "1) Tüm gruplardan dengeli veri kullanmak, 2) Gizli kişisel verileri ve proxy sütunları çıkarmak, 3) Sınırda kalan kararları mutlaka insan öğretmene inceletmek.|1) Balanced data across groups, 2) Remove PII & proxy variables, 3) Human teacher review for borderline cases.",
    pitfall:
      "Önyargı kasıtlı kötü niyetten değil, çoğu zaman eksik veya geçmişe dayalı dengesiz veri setlerinden doğar.|Bias rarely requires malicious intent; it most often arises from unbalanced historical data.",
    lower: "3B altın terazinin hangi tarafa eğildiğine ve iki renkli kristal kulenin boyuna bakarak adaleti somutlaştırın.|Use the tilt of the 3D golden scale and crystal tower heights to make fairness visible.",
    upper: "Yanlış pozitif (haksız ret) ile yanlış negatif arasındaki farkı ve proxy korelasyonunu tartıştırın.|Discuss false rejections vs proxy feature correlations in real-world AI audits."
  };

  function fairInitState() {
    return {
      biasFixed: false,
      lightFixed: false,
      proxyFixed: false,
      privacySolved: false,
      humanFixed: false,
      duelDone: false
    };
  }

  window.__KODERA_FAIR__ = {
    PRIVACY_CARDS: PRIVACY_CARDS,
    evalHistoricalBias: evalHistoricalBias,
    evalLightingFairness: evalLightingFairness,
    evalProxyBias: evalProxyBias,
    evalPrivacy: evalPrivacy,
    evalHumanLoop: evalHumanLoop,
    FAIR_COVER_SVG: FAIR_COVER_SVG,
    FAIR_BADGE_SVG: FAIR_BADGE_SVG,
    FAIR_MISSIONS: FAIR_MISSIONS,
    FAIR_QUIZZES: FAIR_QUIZZES,
    FAIR_TEACHER_GUIDE: FAIR_TEACHER_GUIDE,
    fairInitState: fairInitState
  };
})();
