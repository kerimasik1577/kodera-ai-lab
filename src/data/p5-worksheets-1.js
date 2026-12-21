/*
 * Kodera AI Lab — Phase 5B Printable Worksheets, Separate Answer Keys & 5×4 Rubrics (Labs 0–5)
 * All numbers match real Phase 3 (`koderaInvestigations`) & Phase 4 (`koderaPracticeModels`) outputs.
 */
(function (root) {
  const M = (root.__KODERA_P5_MATERIALS__ = root.__KODERA_P5_MATERIALS__ || {});

  function mkRubric(c1, c2, c3, c4, c5) {
    return [
      { id: "concept", name: "1. Kavramsal Bilgi|1. Conceptual Understanding", levels: c1 },
      { id: "design", name: "2. Deney Tasarlama ve Uygulama|2. Experiment Design & Execution", levels: c2 },
      { id: "analysis", name: "3. Veri Analizi|3. Data Analysis", levels: c3 },
      { id: "evidence", name: "4. Kanıta Dayalı Açıklama|4. Evidence-Based Explanation", levels: c4 },
      { id: "transfer", name: "5. Problem Çözme ve Transfer|5. Problem Solving & Transfer", levels: c5 }
    ];
  }

  // LAB 0 — MODEL ATÖLYESİ
  M[0] = {
    labIdx: 0,
    slug: "training",
    worksheet: {
      title: "Çalışma Kâğıdı · Model Atölyesi|Worksheet · Model Studio",
      objective: "Eğitim–test ayrımını, yanlış etiket ve veri dengesizliği etkisini ve tekil güven ile test doğruluğu farkını kontrollü deneyle incelemek.|Investigate train–test separation, wrong-label and imbalance effects, and confidence vs. accuracy via controlled trials.",
      problem: "Okul geri dönüşüm robotu test bandında neredeyse her nesneye 'plastik' diyor ve metal kutuları kaçırıyor. Hatayı bulup görmediği 6 test nesnesinde 6/6 başarıya ulaşabilir misin?|The school recycling robot calls almost every item 'plastic' and misses metal cans. Can you diagnose the flaw and reach 6/6 on unseen test items?",
      prediction: "Hep 'plastik' diyen aynı robot 10 kutuluk testte 1 metal kutu varken mi, yoksa 8 metal kutu varken mi daha fazla doğru tahmin yapar? Nedenini yaz.|Will an always-plastic robot score higher with 1 metal can or 8 metal cans out of 10? Explain why.",
      steps: [
        "1) Aşama 3 Deney Rotası'nı aç: Metal kutu sayısını A=1 ve B=8 olarak seç, tahminini kaydet ve iki deneyi çalıştır.|1) Open Phase 3 Inquiry Trail: set Metal cans A=1 and B=8, log prediction, and run both trials.",
        "2) Aşama 4 'Robotun hatasını bul' uygulamasını aç: Önce başlangıç ayarında (1 metal, yanlış etiket açık) görmediği 6 test nesnesinden kaçının doğru çıktığını yaz.|2) Open Phase 4 'Debug the sorter': record how many of 6 unseen items pass at defaults (1 metal, wrong label on).",
        "3) Yalnızca metal sayısını 4 yap, sonucu kaydet; sonra yanlış etiketi düzelt (Kapalı) ve 6/6 sonucunu kontrol et.|3) Raise metals to 4 and log the score; then fix the wrong label (Off) and verify 6/6."
      ],
      tableHeaders: ["Deney / Ayar|Trial / Setting", "Metal Sayısı|Metal Count", "Yanlış Etiket|Wrong Label", "Doğru Tahmin|Correct Score", "Kısa Gözlem|Observation"],
      tableRows: [
        "Aşama 3 · Deney A (10 kutu)|Phase 3 · Trial A (10 cans)",
        "Aşama 3 · Deney B (10 kutu)|Phase 3 · Trial B (10 cans)",
        "Aşama 4 · Başlangıç|Phase 4 · Default",
        "Aşama 4 · Yalnız 4 Metal|Phase 4 · Only 4 Metals",
        "Aşama 4 · 4 Metal + Temiz Etiket|Phase 4 · 4 Metals + Clean Label"
      ],
      abPrompt: "A (1 metal) ve B (8 metal) deneylerini karşılaştır: Robotun modeli değişti mi, yoksa test seti mi değişti?|Compare Trial A (1 metal) and B (8 metals): did the robot change, or did the test distribution?",
      chart: {
        title: "Hep 'Plastik' Diyen Robotun 10 Kutuda Doğru Tahmin Sayısı|Correct Predictions (out of 10) for Always-Plastic Robot",
        unit: "doğru|correct",
        max: 10,
        bars: [{ lbl: "1 metal|1 metal", val: 9 }, { lbl: "4 metal|4 metals", val: 6 }, { lbl: "8 metal|8 metals", val: 2 }],
        question: "Grafiğe göre metal kutu sayısı 1'den 8'e çıktığında doğru tahmin kaç azaldı? Bu grafik genel doğruluk hakkında ne uyarır?|From the chart, by how much did correct predictions drop from 1 to 8 metals? What warning does this give about overall accuracy?"
      },
      openQuestions: [
        "Bir cam şişeye model '%94 plastik' tahmini yaptı. Yüksek güven puanı neden doğru cevap garantisi değildir?|The model predicted '94% plastic' on a glass bottle. Why does high confidence not guarantee truth?",
        "Siluet (sadece dış şekil) yerine renk/doku sensörüne geçmek hangi karışıklığı azalttı?|Which confusion decreased when switching from silhouettes to colour/texture sensors?"
      ],
      transfer: "Okul kantininde meyve tanıyan kamera yalnızca kırmızı elmalarla eğitildi. Yeşil elma geldiğinde yaşanacak sorunu ve veri toplama çözümünü yaz.|A cafeteria fruit camera was trained only on red apples. Describe what happens with green apples and how to fix the dataset.",
      selfChecks: [
        "Eğitim verisi ile görmediği test verisinin farkını açıklayabiliyorum.|I can explain the split between training data and unseen test data.",
        "Yanlış etiketin ve sınıf dengesizliğinin sonuçlara etkisini deneyle gösterebiliyorum.|I can show experimentally how wrong labels and imbalance cause errors.",
        "Tek nesne güven puanı ile genel doğruluğu birbirinden ayırabiliyorum.|I can separate single-item confidence from overall test accuracy."
      ],
      exitTicket: "Çıkış Bileti: 'Daha çok veri her zaman daha iyi model yapar' iddiası neden eksiktir? Bir cümleyle kanıt ver.|Exit Ticket: Why is 'More data always makes a better model' incomplete? Give one sentence of evidence."
    },
    answerKey: {
      expectedTable: [
        ["Aşama 3 · Deney A (1 metal)|Phase 3 · Trial A (1 metal)", "9 / 10 doğru (10 − 1 = 9)|9 / 10 correct (10 − 1 = 9)"],
        ["Aşama 3 · Deney B (8 metal)|Phase 3 · Trial B (8 metals)", "2 / 10 doğru (10 − 8 = 2)|2 / 10 correct (10 − 8 = 2)"],
        ["Aşama 4 · Başlangıç (1 metal, yanlış etiket)|Phase 4 · Default (1 metal, wrong label)", "3 / 6 doğru (tüm metaller yanlış)|3 / 6 correct (all metals missed)"],
        ["Aşama 4 · 4 metal, yanlış etiket açık|Phase 4 · 4 metals, wrong label on", "< 6 / 6 (yanlış etiket komşu oylamasını bozar)|< 6 / 6 (mislabelled point corrupts neighbour vote)"],
        ["Aşama 4 · 4 metal + yanlış etiket kapalı|Phase 4 · 4 metals + clean labels", "6 / 6 doğru (100% görmediği test)|6 / 6 correct (100% unseen test)"]
      ],
      calculations: "Aşama 3 formülü: Doğru tahmin = 10 − metal sayısı (1→9, 4→6, 8→2). Aşama 4'te 3-en yakın komşu oylaması görmediği 6 test nesnesi [13, 32, 41, 57, 70, 89] üzerinde çalışır; hem 4 metal hem temiz etiketle 6/6 sağlanır.|Phase 3 formula: correct = 10 − metals (1→9, 4→6, 8→2). Phase 4 runs 3-NN voting over 6 unseen objects [13, 32, 41, 57, 70, 89]; both 4 metals and clean labels are needed for 6/6.",
      abAnswer: "Robotun modeli hiç değişmedi (her zaman plastik diyor); yalnızca testteki metal oranı arttığı için robotun metali tanımadığı ortaya çıktı.|The robot stayed identical (always predicting plastic); increasing the test metal share exposed its blind spot.",
      chartAnswer: "Doğru tahmin 9'dan 2'ye (7 adet) düştü. Dengesiz test setlerinde yüksek genel doğruluk bir sınıfın tamamen kaçırıldığını gizleyebilir.|Correct predictions fell from 9 to 2 (a drop of 7). High overall accuracy on skewed tests hides missing an entire class.",
      openAnswers: [
        "Güven puanı yalnızca o nesnenin eğitimdeki örüntülere benzerliğidir; eğitim eksik veya yanlış etiketliyse model yüksek güvenle yanılabilir.|Confidence reflects similarity to training patterns; flawed or biased training creates confident mistakes.",
        "Benzer dış şekle (siluete) sahip plastik ve cam şişeler, renk/parlaklık ve doku bilgisi eklenince daha iyi ayrıldı.|Similarly shaped plastic and glass bottles separated better once colour/shine and texture were added."
      ],
      transferAnswer: "Kamera yeşil elmayı tanımayabilir veya armut/kivi ile karıştırabilir. Çözüm: Farklı renk, çeşit ve ışıkta dengeli elma örnekleri toplayıp görmediği test setinde doğrulamak.|It may miss green apples or confuse them with pears. Fix: collect balanced colours/lighting and verify on an unseen test split.",
      alternatives: [
        "A/B sorusunda 'Metal oranı artınca robotun hep plastik tahmini daha çok yanıldı' ifadesi tam puan alır.|Accept 'As metal share grew, always guessing plastic failed more often.'",
        "Çıkış biletinde 'Yanlış etiketli veya dengesiz 500 örnek, temiz 80 örnekten kötü olabilir' ifadesi tam puan alır.|Accept '500 mislabelled or imbalanced samples can perform worse than 80 clean balanced ones.'"
      ],
      partialCredit: "Sayısal sonuç doğru ama neden-sonuç açıklaması eksikse yarım puan (1/2); yalnızca bir değişkenin (örn. yalnız metal sayısı) etkisini yazıp yanlış etiketi unuttuysa kısmi puan verin.|Award half credit (1/2) for correct numbers without causal reasoning, or when noting only class balance while omitting label accuracy."
    },
    rubric: mkRubric(
      [
        "Eğitim ve test verisini karıştırır; güven puanını kesin doğruluk sanır.|Confuses training with test data; treats confidence as guaranteed truth.",
        "Eğitim/test ayrımını kısmen tanımlar ancak veri dengesizliği etkisini tam bağlayamaz.|Partially defines train/test split but loosely connects imbalance effects.",
        "Eğitim–test ayrımını, etiket etkisini ve güven–doğruluk farkını doğru açıklar.|Accurately explains train/test split, label impact, and confidence vs. accuracy.",
        "Tüm kavramları sınıf bazlı yakalama ve görmediği genelleme ilişkisiyle örnekleyerek açıklar.|Explains all concepts deeply with per-class recall and unseen generalisation."
      ],
      [
        "Ayarları rastgele değiştirir; A/B tablosunu doldurmadan geçer.|Changes controls randomly without logging A/B trials.",
        "Deneyleri yürütür ancak birden fazla ayarı aynı anda değiştirir.|Runs trials but changes multiple controls simultaneously.",
        "Tek değişken kuralıyla A/B deneyini ve Aşama 4 hata ayıklamasını (6/6) tamamlar.|Follows single-variable control and completes Phase 4 debugging (6/6).",
        "Sistematik A/B planı kurar; her adımın görmediği test etkisini eksiksiz kaydeder.|Designs systematic A/B tests and documents unseen-test impact at every step."
      ],
      [
        "Grafikteki sayıları yanlış okur veya tek sayıya bakarak geneller.|Misreads chart values or overgeneralises from one aggregate score.",
        "Grafikteki düşüşü (9→2) okur ama dağılım etkisini yorumlamakta zorlanır.|Reads the 9→2 drop but struggles to interpret class distribution effects.",
        "Grafik düşüşünü doğru hesaplar ve sınıf bazlı hatayı sayısal kanıtla raporlar.|Accurately computes chart change and reports per-class errors.",
        "Grafik ve 3-NN komşu oylarını birleştirerek doğruluk paradoksunu matematiksel yorumlar.|Combines chart trends and 3-NN votes to explain the accuracy paradox."
      ],
      [
        "Açıklama kanıta dayanmaz ('robot bozuldu' gibi yüzeysel yargı).|Explanations lack evidence ('the robot broke').",
        "Kısmi gözlem sunar ama sayısal deney verisine referans vermez.|Provides partial observations without citing trial numbers.",
        "Modelin neden yanıldığını ve nasıl düzeldiğini kendi deney sayılarıyla savunur.|Justifies failure and fix using own logged trial numbers.",
        "Hem veri kalitesi hem özellik seçimi hem güven puanı için çok yönlü kanıt zinciri kurar.|Builds a multi-evidence argument spanning data quality, features, and confidence."
      ],
      [
        "Bilgiyi yeni bir günlük probleme (meyve/bitki) aktaramaz.|Cannot transfer concepts to a new problem.",
        "Yeni problemde yalnızca 'daha çok fotoğraf ekle' gibi genel öneri verir.|Offers only generic advice ('add more photos') on new cases.",
        "Yeni problem için dengeli sınıf, doğru etiket ve ayrı test seti önerir.|Proposes balanced classes, clean labels, and a held-out test split.",
        "Farklı ışık/koşullar ve adil karşılaştırma protokolü içeren eksiksiz veri planı tasarlar.|Designs a complete data protocol covering lighting variety and fair benchmarks."
      ]
    )
  };

  // LAB 1 — OTONOM ŞEHİR
  M[1] = {
    labIdx: 1,
    slug: "city",
    worksheet: {
      title: "Çalışma Kâğıdı · Otonom Şehir|Worksheet · Autonomous City",
      objective: "Model tahmini ile fren karar eşiği ayrımını, hava koşullarının algılamaya etkisini ve yanlış pozitif/negatif ödünleşimini sınamak.|Test model prediction vs. braking threshold, weather effects on vision, and false-positive vs. false-negative trade-offs.",
      problem: "Otonom bir okul servisi 8 yaya geçidinde hiçbir engeli kaçırmadan (0 FN) ve en fazla 1 gereksiz frenle (≤1 FP) ilerlemek istiyor. Bu hedef hangi hava koşulunda mümkün, yoğun siste neden imkânsız?|An autonomous bus aims for 0 missed obstacles and ≤1 false brake across 8 crossings. In which weather is this possible, and why does heavy fog fail?",
      prediction: "5 dur levhasının puanları 42, 58, 70, 81, 92. Fren eşiğini 40'tan 85'e çıkarırsan araç daha fazla mı yoksa daha az mı durur? Tahminini yaz.|Five stop signs score 42, 58, 70, 81, 92. If threshold rises from 40 to 85, will the bus stop more or fewer times? Explain.",
      steps: [
        "1) Aşama 3 Deney Rotası'nda fren eşiğini A=40 ve B=85 seçip durma sayılarını kaydet.|1) In Phase 3 Inquiry Trail, test braking thresholds A=40 and B=85 and log stops.",
        "2) Aşama 4 'Sisli yolda fren kararı' uygulamasında önce Yoğun Sis seçip eşiği 40, 60 ve 75'te dene; FP (gereksiz fren) ve FN (kaçırılan engel) sayılarını yaz.|2) In Phase 4 'Braking in fog', keep Heavy Fog on and test thresholds 40, 60, and 75; record FP and FN.",
        "3) Hava durumunu Açık Hava yapıp 0 FN ve ≤1 FP sağlayan eşiği (ör. 54) bul.|3) Switch weather to Clear and find a threshold (e.g., 54) reaching 0 FN and ≤1 FP."
      ],
      tableHeaders: ["Deney / Hava|Trial / Weather", "Fren Eşiği|Threshold", "Gereksiz Fren (FP)|False Brakes (FP)", "Kaçırılan Engel (FN)|Missed Obstacles (FN)", "Hedef Geçti mi?|Goal Passed?"],
      tableRows: [
        "Aşama 3 · Eşik 40 (5 dur levhası)|Phase 3 · Threshold 40 (5 signs)",
        "Aşama 3 · Eşik 85 (5 dur levhası)|Phase 3 · Threshold 85 (5 signs)",
        "Aşama 4 · Yoğun Sis · Eşik 60|Phase 4 · Heavy Fog · Threshold 60",
        "Aşama 4 · Yoğun Sis · Eşik 38|Phase 4 · Heavy Fog · Threshold 38",
        "Aşama 4 · Açık Hava · Eşik 54|Phase 4 · Clear Weather · Threshold 54"
      ],
      abPrompt: "Eşik 40 ve 85 denemelerinde kamera yeniden eğitildi mi, yoksa aynı puanlara farklı karar kuralı mı uygulandı?|Between thresholds 40 and 85, was the camera retrained, or did a different decision rule act on the same scores?",
      chart: {
        title: "5 Dur Levhasında (42, 58, 70, 81, 92) Fren Eşiği vs. Durma Sayısı|Braking Threshold vs. Stops Across 5 Stop Signs (42..92)",
        unit: "durma|stops",
        max: 5,
        bars: [{ lbl: "Eşik 40|Thr 40", val: 5 }, { lbl: "Eşik 65|Thr 65", val: 3 }, { lbl: "Eşik 85|Thr 85", val: 1 }],
        question: "Eşik 85'e çıkarıldığında kaç dur levhası kaçırıldı? Bu güvenlik açısından hangi hata türüdür (FP mi, FN mi)?|At threshold 85, how many stop signs were missed? Is this error FP or FN?"
      },
      openQuestions: [
        "Model 'Dur' tahminini %62 güvenle verdi, fren eşiği %70'te. Araç neden durmaz?|The model predicted 'Stop' at 62% confidence while threshold is 70%. Why does the bus keep going?",
        "Yoğun siste neden hiçbir tek eşik 0 FN ve ≤1 FP koşulunu sağlayamıyor? Araç böyle havada ne yapmalıdır?|Why can no single threshold achieve 0 FN and ≤1 FP in heavy fog? What should the vehicle do instead?"
      ],
      transfer: "Hastane koridorunda ilaç taşıyan otonom robot loş ışık ve kalabalıkla karşılaşıyor. Sensör, eşik ve hız için 2 güvenlik kuralı yaz.|An autonomous hospital robot faces dim, crowded halls. Write 2 safety rules covering sensors, threshold, and speed.",
      selfChecks: [
        "Model tahmini ile fren karar eşiği arasındaki farkı gösterebiliyorum.|I can separate model prediction from the braking threshold.",
        "Yanlış pozitif (FP) ve yanlış negatif (FN) sayılarını tablodan hesaplayabiliyorum.|I can count false positives (FP) and false negatives (FN) from data.",
        "Kötü hava koşullarında yalnızca eşik ayarlamanın sınırlarını açıklayabiliyorum.|I can explain why threshold tuning alone cannot solve heavy fog."
      ],
      exitTicket: "Çıkış Bileti: Trafikte 1 gereksiz fren (FP) ile 1 kaçırılan yaya (FN) arasındaki güvenlik farkını bir cümlede özetle.|Exit Ticket: Summarise in one sentence the safety difference between 1 false brake (FP) and 1 missed pedestrian (FN)."
    },
    answerKey: {
      expectedTable: [
        ["Aşama 3 · Eşik 40|Phase 3 · Threshold 40", "5 / 5 durma (0 FN)|5 / 5 stops (0 FN)"],
        ["Aşama 3 · Eşik 85|Phase 3 · Threshold 85", "1 / 5 durma (4 dur levhası kaçırıldı!)|1 / 5 stops (4 stop signs missed!)"],
        ["Aşama 4 · Yoğun Sis · Eşik 60|Phase 4 · Heavy Fog · Threshold 60", "FP = 1, FN = 2 (Başarısız)|FP = 1, FN = 2 (Fail)"],
        ["Aşama 4 · Yoğun Sis · Eşik 38|Phase 4 · Heavy Fog · Threshold 38", "FP = 3, FN = 0 (Başarısız — FP > 1)|FP = 3, FN = 0 (Fail — FP > 1)"],
        ["Aşama 4 · Açık Hava · Eşik 54|Phase 4 · Clear Weather · Threshold 54", "FP = 0, FN = 0 (Başarılı ✓)|FP = 0, FN = 0 (Pass ✓)"]
      ],
      calculations: "Aşama 3: [42,58,70,81,92] için ≥40 → 5, ≥65 → 3, ≥85 → 1. Aşama 4 açık havada engeller [93,79,67,54], boş yollar [45,34,22,12] olduğundan 46–54 arası tüm eşikler 0 FP & 0 FN verir. Yoğun siste (±16) engeller [77,63,51,38], boş yollar [61,50,38,28] olur ve 38..61 aralığı çakışır.|Phase 3 counts ≥40 (5), ≥65 (3), ≥85 (1). In Phase 4 clear weather obstacles [93,79,67,54] separate cleanly from empty road [45,34,22,12] at threshold 46–54. In heavy fog (±16) obstacles [77,63,51,38] overlap empty road [61,50,38,28].",
      abAnswer: "Kamera hiç değişmedi; aynı 5 puana farklı karar eşikleri uygulandı.|The camera did not change; different decision thresholds were applied to identical scores.",
      chartAnswer: "4 dur levhası (42, 58, 70, 81) kaçırıldı. Gerçek bir engeli kaçırmak yanlış negatiftir (FN).|4 stop signs were missed—this is a false negative (FN).",
      openAnswers: [
        "Tahmin doğru olsa bile %62 < %70 olduğu için karar kuralı freni tetiklemez.|Even with a right prediction, 62% < 70% fails to trigger the brake rule.",
        "Siste en düşük engel (38) en yüksek boş yoldan (61) küçüktür; iki grup çakıştığından tek eşik yetmez. Araç hız düşürmeli, radar/LiDAR kullanmalı veya kontrolü insana devretmelidir.|In fog the lowest obstacle (38) falls below the highest clear crossing (61); overlapping ranges demand slower speed, radar/LiDAR, or human takeover."
      ],
      transferAnswer: "Kamera + yakınlık sensörü birlikte kullanmak, loş koridorda hızı düşürmek ve belirsiz engelde güvenli duruş yapmak.|Pair camera with proximity sensors, reduce speed in dim areas, and stop safely when uncertain.",
      alternatives: [
        "Açık havada 46 ile 54 arasındaki herhangi bir tam sayı eşiği (örn. 50) de 0 FP & 0 FN ile tam puan alır.|Any clear-weather threshold from 46 to 54 also yields 0 FP & 0 FN."
      ],
      partialCredit: "Siste imkânsızlığı deneyle gösterip sayısal çakışmayı yazamayan öğrenciye 1.5/2; FP ve FN terimlerini ters çevirene yarım puan verin.|Give 1.5/2 if impossibility is shown without stating numeric overlap; half credit if FP/FN labels are swapped."
    },
    rubric: mkRubric(
      [
        "Tahmin ile fren kararını tek işlem sanır; FP/FN farkını ayırt edemez.|Treats prediction and braking as one step; confuses FP and FN.",
        "Eşik fikrini bilir ancak FP/FN güvenlik farkını eksik açıklar.|Understands thresholds but loosely explains FP vs. FN safety impact.",
        "Algılama tahmini, fren eşiği ve FP/FN ayrımını doğru tanımlar.|Clearly separates perception, threshold action, and FP vs. FN.",
        "Hava kaynaklı sinyal çakışmasını ve operasyonel sınır kavramını net açıklar.|Explains weather-induced signal overlap and operational safety bounds."
      ],
      [
        "Hava ve eşiği sistematik kaydetmez.|Does not log weather and threshold combinations systematically.",
        "Yalnız bir hava koşulunda eşik dener.|Tests thresholds in only one weather condition.",
        "Siste ve açık havada farklı eşikleri deneyip 0 FN & ≤1 FP çözümünü bulur.|Tests fog and clear weather systematically and finds the clear-weather pass.",
        "Drift ve hava koşullarını kontrollü kıyaslayıp güvenli eşik penceresini belirler.|Tests weather and drift systematically to map the safe threshold window."
      ],
      [
        "FP ve FN sayılarını tablodan yanlış sayar.|Miscounts FP and FN from the 8-crossing table.",
        "Sayıları doğru sayar ama iki grubun çakıştığını fark etmez.|Counts correctly yet misses why distributions overlap.",
        "Açık havada 46–54 ayrımını ve siste 38..61 çakışmasını veriden çıkarır.|Identifies the 46–54 clear margin and 38..61 fog overlap from data.",
        "Farklı hava/eşik senaryolarında hata ödünleşimini sayısal karşılaştırmayla sunar.|Compares FP/FN trade-offs quantitatively across weather conditions."
      ],
      [
        "Siste başarısızlığı uygulama hatasına bağlar.|Blames the app instead of signal overlap in fog.",
        "'Sis zorlaştırıyor' der ama veri kanıtı göstermez.|Says 'fog makes it harder' without citing signal values.",
        "Eşik değişiminin FP ve FN'yi ters yönde nasıl etkilediğini kanıtla açıklar.|Explains with data why threshold shifts trade FP against FN.",
        "Tek sensör sınırını veri çakışmasıyla kanıtlayıp çoklu sensör gereğini savunur.|Uses overlap evidence to justify multi-sensor or human fallback."
      ],
      [
        "Yeni güvenlik senaryosuna çözüm üretemez.|Cannot propose rules for a new safety scenario.",
        "Yalnızca eşiği değiştirmekle yetinen tek yönlü öneri sunar.|Suggests only tweaking the threshold.",
        "Yeni senaryoda sensör, hız ve güvenli duruş ilkelerini birleştirir.|Combines sensors, speed limits, and safe stopping in a new setting.",
        "Veri çeşitliliği, yedek sensör ve insan denetimi içeren kapsamlı güvenlik planı kurar.|Designs a layered safety plan with diverse data, backup sensors, and human oversight."
      ]
    )
  };

  // LAB 2 — DİL MODELİNİN İÇİNDE
  M[2] = {
    labIdx: 2,
    slug: "llm",
    worksheet: {
      title: "Çalışma Kâğıdı · Dil Modelinin İçinde|Worksheet · Inside an LLM",
      objective: "Sonraki sözcük olasılığı, bağlam etkisi, halüsinasyon ve güncel kaynakla doğrulama (RAG) adımlarını deneyle incelemek.|Investigate next-word probability, context effects, hallucinations, and RAG verification with current sources.",
      problem: "Bir okul sohbet botu şenlik tarihini tahmin ederken örnek sayısına bakıp 'Cumartesi' diyor, oysa güncel okul takviminde başka bir gün yazıyor. Tahmin ile kanıt arasındaki farkı nasıl ayırırsın?|A school chatbot predicts 'Saturday' by counting old examples while the current calendar says another day. How do you separate prediction from evidence?",
      prediction: "3 Cumartesi örneğine karşı Cuma örnekleri 1'den 9'a çıkarsa Cuma olasılığı nasıl değişir? Bu değişim şenliğin gerçek tarihini değiştirir mi?|With 3 Saturday examples, how does Friday probability change as Friday examples rise from 1 to 9? Does that change the real fair date?",
      steps: [
        "1) Aşama 3 Deney Rotası'nda Cuma örneklerini A=1 ve B=9 olarak çalıştırıp olasılık yüzdelerini tabloya yaz.|1) Run Phase 3 Inquiry Trail with Friday examples A=1 and B=9; log both percentages.",
        "2) Aşama 4 'Tahminden kanıta' uygulamasında Robotik Kulübü'nü seç: Önce bağlam kapalı, sonra bağlam açık oy sayılarını kaydet.|2) In Phase 4 'From prediction to evidence', select Robotics Club and record votes without context vs. with context.",
        "3) Kaynak seçimi adımında eski duyuruyu değil güncel takvimi açarak gerçek etkinlik gününü doğrula.|3) In the retrieval step, select the current calendar (not the outdated notice) to verify the real event day."
      ],
      tableHeaders: ["Deney / Aşama|Trial / Step", "Bağlam / Örnekler|Context / Samples", "Cuma Oyu / %|Friday Votes / %", "Cumartesi Oyu / %|Saturday Votes / %", "Gerçek Kanıt Günü|Verified Calendar Day"],
      tableRows: [
        "Aşama 3 · Deney A (1 Cuma, 3 Cmt)|Phase 3 · Trial A (1 Fri, 3 Sat)",
        "Aşama 3 · Deney B (9 Cuma, 3 Cmt)|Phase 3 · Trial B (9 Fri, 3 Sat)",
        "Aşama 4 · Robotik (Bağlam Kapalı)|Phase 4 · Robotics (No Context)",
        "Aşama 4 · Robotik (Bağlam Açık)|Phase 4 · Robotics (With Context)",
        "Aşama 4 · Güncel Takvim Kanıtı|Phase 4 · Current Calendar Source"
      ],
      abPrompt: "Cuma olasılığı %25'ten %75'e çıktığında gerçek şenlik günü değişti mi? Neden?|When Friday probability rose from 25% to 75%, did the real fair date change? Why?",
      chart: {
        title: "3 Cumartesi Örneğine Karşı Cuma Örnek Sayısı ve Olasılık (%)|Friday Probability (%) vs. Friday Example Count (with 3 Saturday Examples)",
        unit: "%",
        max: 100,
        bars: [{ lbl: "1 Cuma|1 Fri", val: 25 }, { lbl: "3 Cuma|3 Fri", val: 50 }, { lbl: "9 Cuma|9 Fri", val: 75 }],
        question: "Grafikte Cuma örnekleri 3'ten 9'a (3 katına) çıktığında olasılık neden %100 olmadı?|Why didn't Friday probability reach 100% when Friday examples tripled from 3 to 9?"
      },
      openQuestions: [
        "Okul arşivinde 'Kütüphane hafta içi 16:00'da kapanır' yazıyor ama hafta sonu geçmiyor. 'Pazar açıktır' iddiasını nasıl etiketlersin? Neden?|The archive says 'Closes at 16:00 weekdays' and omits weekends. How should 'Open Sunday' be labelled, and why?",
        "RAG (kaynak getirme) kullanan bir bot eski tarihli bir duyuruyu getirirse ne olur?|What happens if a RAG bot retrieves an outdated announcement?"
      ],
      transfer: "Tarih ödevi için sohbet botundan aldığın bir yıl ve antlaşma bilgisini teslim etmeden önce nasıl doğrularsın?|How should you verify a historical year and treaty summary given by a chatbot before turning in homework?",
      selfChecks: [
        "Dil modelinin sonraki sözcüğü olasılıkla seçtiğini açıklayabiliyorum.|I can explain that language models choose next tokens by probability.",
        "Yüksek olasılığın doğruluk garantisi olmadığını (halüsinasyon) örnekleyebiliyorum.|I can give an example showing high probability does not guarantee truth.",
        "Desteklenen, çelişen ve kanıtı yetersiz iddiaları ayırabiliyorum.|I can separate supported, contradicted, and insufficient-evidence claims."
      ],
      exitTicket: "Çıkış Bileti: 'RAG kullanılırsa dil modeli asla hata yapmaz' sözündeki eksikliği bir cümleyle açıkla.|Exit Ticket: Explain in one sentence what is flawed in 'With RAG, a language model can never make mistakes.'"
    },
    answerKey: {
      expectedTable: [
        ["Aşama 3 · Deney A (1 Cuma, 3 Cmt)|Phase 3 · Trial A (1 Fri, 3 Sat)", "1/4 = %25 Cuma · %75 Cumartesi|1/4 = 25% Fri · 75% Sat"],
        ["Aşama 3 · Deney B (9 Cuma, 3 Cmt)|Phase 3 · Trial B (9 Fri, 3 Sat)", "9/12 = %75 Cuma · %25 Cumartesi|9/12 = 75% Fri · 25% Sat"],
        ["Aşama 4 · Robotik (Bağlam Kapalı)|Phase 4 · Robotics (No Context)", "3 Cuma vs. 4 Cumartesi (Cumartesi önde)|3 Fri vs. 4 Sat (Saturday leads)"],
        ["Aşama 4 · Robotik (Bağlam Açık)|Phase 4 · Robotics (With Context)", "2 Cuma vs. 1 Cumartesi (Cuma önde)|2 Fri vs. 1 Sat (Friday leads)"],
        ["Aşama 4 · Güncel Takvim (Robotik)|Phase 4 · Current Calendar (Robotics)", "Güncel belge: Salı (gün indeksi 2) ✓|Current doc: Tuesday (day index 2) ✓"]
      ],
      calculations: "Aşama 3 formülü: %Cuma = 100 × n / (n + 3) → n=1: %25, n=3: %50, n=9: %75. Aşama 4 korpusunda 7 örnek vardır (3 Robotik: 2 Cuma, 1 Cmt; 4 Tiyatro: 1 Cuma, 3 Cmt). Bağlamsız toplam [3, 4], Robotik bağlamıyla [2, 1]; ancak güncel takvimde Robotik Salı günündedir (tahminden farklı!).|Phase 3: 100·n/(n+3) → 25%, 50%, 75%. Phase 4 corpus has 7 rows; unconditioned votes [3,4], Robotics context [2,1], yet the current calendar shows Tuesday (different from both!).",
      abAnswer: "Hayır; şenliğin gerçek tarihi değişmedi, yalnızca modelin saydığı metin örneklerindeki oran değişti.|No; the real fair date did not change—only the frequency ratio in training examples changed.",
      chartAnswer: "Çünkü havuzda hâlâ 3 Cumartesi örneği vardır (9 / 12 = %75; %25 Cumartesi kalır).|Because 3 Saturday examples still remain in the pool (9 / 12 = 75%, leaving 25% Saturday).",
      openAnswers: [
        "'Kanıt yetersiz' — çünkü belge Pazar gününden hiç söz etmiyor; ne destekliyor ne çelişiyor.|'Insufficient evidence'—the document is silent on Sunday, neither supporting nor contradicting it.",
        "RAG getirilen belgeye dayanarak cevapladığı için eski duyurudan yanlış/güncelliğini yitirmiş bir tarih üretebilir.|Because RAG relies on the retrieved file, an outdated flyer still causes an inaccurate answer."
      ],
      transferAnswer: "Tarihi ve maddeleri ders kitabı, ansiklopedi veya güvenilir birincil tarih arşivinden karşılaştırıp teyit ederim.|Verify dates and facts in a textbook, encyclopedia, or trusted primary history source.",
      alternatives: [
        "Tiyatro Kulübü (topic=1) için de güncel takvimde gün Cuma (index 0) çıkar — öğrenci Tiyatro örneğini doldurduysa [1, 3] → Cuma (0) olarak tam puan verin.|For Drama Club (topic=1), context votes are [1, 3] and current calendar is Friday (0); award full credit if completed for Drama."
      ],
      partialCredit: "Olasılık oranlarını doğru hesaplayıp güncel kaynakla tahmin ayrımını yazamayan öğrenciye 1.5/2 verin.|Award 1.5/2 if ratios are correct but the distinction between statistical prediction and verified calendar evidence is missing."
    },
    rubric: mkRubric(
      [
        "Dil modelinin doğruları ansiklopedi gibi bildiğini sanır.|Assumes the language model knows facts like an encyclopedia.",
        "Olasılıkla kelime seçildiğini bilir ama bağlam/sıcaklık etkisini karıştırır.|Knows next-word probability yet confuses context or temperature.",
        "Token, olasılık, bağlam, halüsinasyon ve RAG kavramlarını doğru ayırt eder.|Accurately distinguishes tokens, probability, context, hallucination, and RAG.",
        "Yerel n-gram benzetimi ile büyük LLM farkını ve RAG sınırlarını net yorumlar.|Articulates local n-gram vs. large LLMs and exact limits of RAG."
      ],
      [
        "Aşama 3/4 adımlarını tamamlamaz veya kaynak seçmeden tahmin yürütür.|Skips Phase 3/4 steps or guesses without checking documents.",
        "Deneyi yapar ama eski duyuru ile güncel belge farkını kaçırır.|Runs trials yet overlooks outdated vs. current documents.",
        "Bağlam kapalı/açık karşılaştırmasını yapar ve güncel belgeyle doğru güne ulaşır.|Compares context on/off and verifies the true day from the current calendar.",
        "Her iki kulüp ve sıcaklık ayarıyla sistematik deney kaydı oluşturur.|Systematically logs both clubs, temperature shifts, and archive verifications."
      ],
      [
        "Kesir/yüzde olasılıklarını yanlış hesaplar.|Miscalculates probability ratios and percentages.",
        "Olasılıkları hesaplar ancak %100 olmama nedenini açıklayamaz.|Calculates percentages yet cannot explain why it stays below 100%.",
        "Örnek sayımlarını (3/4, 2/1, %25→%75) doğru okur ve kıyaslar.|Accurately reads and compares frequency counts and percentages.",
        "Koşullu bağlam sayımları ile birincil kaynak çelişkisini eksiksiz analiz eder.|Fully contrasts conditional frequency counts against primary calendar evidence."
      ],
      [
        "'Yüksek olasılık = doğru bilgi' yanılgısını sürdürür.|Holds onto 'high probability = true fact'.",
        "Hata olabileceğini söyler ama kanıt kategorilerini (kanıt yetersiz) ayırmaz.|Notes errors can occur without separating 'insufficient evidence'.",
        "Desteklenen, çelişen ve kanıtı yetersiz durumlarını belgeye dayanarak açıklar.|Justifies supported, contradicted, and insufficient verdicts from sources.",
        "Halüsinasyon ve RAG hata kaynaklarını kendi deney verileriyle tutarlı savunur.|Defends nuanced explanations of hallucinations and RAG limits with trial data."
      ],
      [
        "Sohbet botu çıktısını kontrolsüz kopyalamayı önerir.|Recommends copying chatbot output unchecked.",
        "Genel olarak 'internette ararım' der ama kaynak kalitesini belirtmez.|Says 'search online' without specifying trustworthy sources.",
        "Ödev ve okul duyuruları için birincil kaynakla doğrulama adımı tasarlar.|Designs a primary-source fact-checking routine for homework.",
        "Kaynak gösterme, güncellik ve 'bilgi yok' kuralı içeren sorumlu RAG botu planlar.|Designs a responsible school RAG bot with citations, freshness, and abstention."
      ]
    )
  };

  // LAB 3 — SOSYAL MEDYA ALGORİTMASI
  M[3] = {
    labIdx: 3,
    slug: "social",
    worksheet: {
      title: "Çalışma Kâğıdı · Sosyal Medya Algoritması|Worksheet · Social Media Algorithm",
      objective: "İzleme süresi ve etkileşim sinyallerinin sıralamayı nasıl belirlediğini, filtre balonunu ve çeşitlilik kuralını test etmek.|Test how watch time and signals rank feeds, form filter bubbles, and respond to diversity rules.",
      problem: "İki arkadaş aynı uygulamayı açtığında tamamen farklı tek tip videolar görüyor (filtre balonu). İki profilin akışında da 4 konunun tamamını nasıl görünür kılarsın?|Two friends open the same app and get trapped in completely different single-topic bubbles. How can you make all 4 topics visible in both feeds?",
      prediction: "Şenlik videosunun puanı `izlenen saniye + 5`. İzleme süresi 5 sn'den 25 sn'ye çıkarsa rakip kliplerden (8, 14, 18, 24, 28) kaçını geçer?|The fair video scores `seconds + 5`. As watch time rises from 5 s to 25 s, how many rival clips (8, 14, 18, 24, 28) will it outrank?",
      steps: [
        "1) Aşama 3 Deney Rotası'nda izlenen saniyeyi A=5 ve B=25 seçip geçilen klip sayısını yaz.|1) Run Phase 3 Inquiry Trail at A=5 s and B=25 s and log outranked clips.",
        "2) Aşama 4 'İki profil, iki akış' uygulamasında Çeşitlilik=0 iken Sol ve Sağ akışlarda kaç farklı konu göründüğünü ve en baskın konunun yüzdesini kaydet.|2) In Phase 4 'Two profiles, two feeds' at Diversity=0, record unique topics and top-topic share for Left & Right.",
        "3) Çeşitlilik ayarını artırıp (ör. 3) her iki profilde 4/4 konu görünür olana kadar izleme olaylarını dene.|3) Raise Diversity (e.g., 3) and vary watches until both profiles display 4/4 topics."
      ],
      tableHeaders: ["Deney / Profil|Trial / Profile", "Ayar (Süre / Çeşitlilik)|Setting (Time / Diversity)", "Geçilen Klip / Konu|Outranked / Unique Topics", "Baskın Konu Payı|Top Topic Share", "Gözlem|Observation"],
      tableRows: [
        "Aşama 3 · Deney A (5 sn)|Phase 3 · Trial A (5 s)",
        "Aşama 3 · Deney B (25 sn)|Phase 3 · Trial B (25 s)",
        "Aşama 4 · Sol & Sağ (Çeşitlilik 0)|Phase 4 · Left & Right (Diversity 0)",
        "Aşama 4 · Sol & Sağ (Çeşitlilik 3)|Phase 4 · Left & Right (Diversity 3)"
      ],
      abPrompt: "Çeşitlilik 0 iken iki profil neden neredeyse tek bir konuya kilitlendi, çeşitlilik artınca ne değişti?|Why did both feeds lock onto 1 topic at Diversity 0, and what changed when Diversity increased?",
      chart: {
        title: "İzleme Süresine Göre Geçilen Rakip Klip Sayısı (Puan = sn + 5)|Clips Outranked vs. Watch Time (Score = seconds + 5)",
        unit: "klip|clips",
        max: 5,
        bars: [{ lbl: "5 sn (10p)|5 s (10p)", val: 1 }, { lbl: "15 sn (20p)|15 s (20p)", val: 3 }, { lbl: "25 sn (30p)|25 s (30p)", val: 5 }],
        question: "25 saniye izlenen videoyu izleyicinin kesinlikle çok sevdiğini grafikten söyleyebilir miyiz? Neden?|Can this chart prove that a viewer who watched 25 seconds truly loved the clip? Why?"
      },
      openQuestions: [
        "Bir öğrenci tarihi okumak için videoyu 3 kez tekrar izledi. Algoritma bu sinyali nasıl yanlış yorumlayabilir?|A learner replayed a clip 3 times to read a date. How might the algorithm misread that signal?",
        "Bu laboratuvardaki simülasyon ile gerçek sosyal medya platformları arasındaki temel fark nedir?|What is the key difference between this classroom simulator and real social media platforms?"
      ],
      transfer: "Akışında yalnızca oyun videoları gören bir arkadaşın bilim ve müzik videoları da görmek istiyor. Ona vereceğin 2 pratik öneriyi yaz.|A friend sees only gaming clips and wants science and music too. Write 2 practical steps for them.",
      selfChecks: [
        "İzleme süresi, beğeni ve geçme sinyallerinin sıralamayı nasıl değiştirdiğini açıklayabiliyorum.|I can explain how watch time, likes, and skips shift feed ranking.",
        "Filtre balonunun nasıl oluştuğunu ve çeşitlilik kuralıyla nasıl kırıldığını gösterebiliyorum.|I can show how filter bubbles form and how diversity rules break them.",
        "Aynı davranış sinyalinin farklı insan niyetlerini taşıyabileceğini biliyorum.|I recognise one behavioural signal can reflect different human motives."
      ],
      exitTicket: "Çıkış Bileti: Sağlıklı bir gençlik eğitim video platformu için öneri algoritmasına ekleyeceğin 1 kural yaz.|Exit Ticket: Write 1 ranking rule you would add to a healthy youth learning video platform."
    },
    answerKey: {
      expectedTable: [
        ["Aşama 3 · Deney A (5 sn → puan 10)|Phase 3 · Trial A (5 s → score 10)", "1 / 5 klip geçti (yalnız 8)|1 / 5 clips outranked (only 8)"],
        ["Aşama 3 · Deney B (25 sn → puan 30)|Phase 3 · Trial B (25 s → score 30)", "5 / 5 klip geçti (8, 14, 18, 24, 28)|5 / 5 clips outranked (all 5)"],
        ["Aşama 4 · Çeşitlilik 0 (başlangıç)|Phase 4 · Diversity 0 (initial)", "1 / 4 konu · %100 baskın konu payı (balon!)|1 / 4 topics · 100% dominant share (bubble!)"],
        ["Aşama 4 · Çeşitlilik 3|Phase 4 · Diversity 3", "4 / 4 konu · ~%33 baskın konu payı (dengeli ✓)|4 / 4 topics · ~33% dominant share (balanced ✓)"]
      ],
      calculations: "Aşama 3: puan = saniye + 5 (5→10: 1 klip; 15→20: 3 klip; 25→30: 5 klip). Aşama 4'te tekrar cezası `counts[i] * (0.25 + diversity * 1.5)` ile uygulanır: diversity=0'da her iki profil yalnız 1 konuyu %100 tekrarlar; diversity≥2 ile 4/4 konu açılır (diversity=3'te baskın pay %33).|Phase 3: score = s+5 (1, 3, 5 clips). Phase 4 applies repeat penalty `counts[i]*(0.25 + diversity*1.5)`: at diversity=0 each profile repeats 1 topic 100%; at diversity=3 all 4 topics appear with ~33% top share.",
      abAnswer: "Çeşitlilik 0'da en yüksek puanlı konu hiçbir ceza almadan 12 sıranın tamamını doldurdu; çeşitlilik artınca tekrar eden konu puan kaybedip diğer 3 konuya yer açtı.|At diversity 0 the top topic filled all 12 slots unpenalised; raising diversity penalised repeats so all 3 other topics entered.",
      chartAnswer: "Hayır; grafik yalnızca puan ve sıralamayı gösterir. İzleyici videoyu şaşkınlık, kafa karışıklığı veya yazı okumak için de uzun izlemiş olabilir.|No; the chart only shows ranking score. The viewer might have lingered out of confusion, disbelief, or reading text.",
      openAnswers: [
        "Tekrar izlemeyi 'çok beğendi' diye yorumlayıp aynı konudan çok daha fazla video önerebilir.|It may read replays as strong liking and flood the feed with that topic.",
        "Buradaki araç kavramları şeffafça öğretmek için kurgulanmış küçük bir sınıf modelidir; gerçek platformlar yüzlerce sinyal ve gizli derin ağlar kullanır.|This is a small transparent educational simulator; real platforms combine hundreds of signals and proprietary models."
      ],
      transferAnswer: "1) Bilim/müzik videolarını arayıp sonuna kadar izleyerek/kaydederek yeni pozitif sinyaller vermek, 2) İstemeden gelen oyun videolarını hızla geçmek veya 'ilgilenmiyorum' seçmek.|1) Search, watch, and save science/music clips for fresh positive signals, 2) Quickly skip or mark 'Not interested' on extra gaming clips.",
      alternatives: [
        "Çeşitlilik=2 veya 4 ile de 4/4 konu görünür olur (baskın pay %25–%42); her ikisi de tam puan alır.|Diversity 2–6 also surface 4/4 topics (25%–42% top share); accept all valid passing values."
      ],
      partialCredit: "Sayısal sonuç doğru ama davranış–niyet ayrımına değinmeyen öğrenciye 1.5/2 verin.|Award 1.5/2 if numbers are right but the behaviour-vs-intent distinction is missing."
    },
    rubric: mkRubric(
      [
        "Akışın herkese aynı gösterildiğini veya algoritmanın niyet okuduğunu sanır.|Thinks everyone gets the same feed or the algorithm reads minds.",
        "Beğeninin etkisini bilir ama örtük sinyalleri (izleme süresi) atlar.|Notes likes but overlooks implicit signals like watch time.",
        "Etkileşim sinyallerini, filtre balonunu ve davranış–niyet farkını doğru açıklar.|Clearly explains signals, filter bubbles, and behaviour vs. intent.",
        "Geri besleme döngüsünü ve sınıf simülasyonu–gerçek platform farkını derinlemesine yorumlar.|Explains feedback loops and classroom-vs-real-platform distinctions thoroughly."
      ],
      [
        "İki profili karşılaştırmadan rastgele tıklar.|Clicks randomly without comparing the two profiles.",
        "Tek profilde balon gözlemler ama çeşitlilik kuralını test etmez.|Observes a bubble on one profile without testing diversity.",
        "İki profili çeşitlilik=0 ve çeşitlilik>0 altında test edip 4/4 konuya ulaşır.|Tests both profiles at diversity=0 vs. >0 and achieves 4/4 topics.",
        "Farklı izleme ağırlıkları ve çeşitlilik ayarlarıyla kontrollü A/B tablosu kurar.|Runs systematic watch-weight and diversity A/B comparisons."
      ],
      [
        "Sıralama puanını veya baskın konu payını yanlış hesaplar.|Miscalculates ranking scores or dominant topic shares.",
        "Geçilen klip sayısını hesaplar ancak baskın pay düşüşünü ilişkilendirmez.|Computes outranked clips but misses the top-share drop.",
        "1→3→5 klip artışını ve %100→%33 baskın pay düşüşünü doğru analiz eder.|Accurately analyses 1→3→5 clip gains and 100%→33% share reduction.",
        "İki profil ayrışmasını hem konu sayısı hem yüzde dağılımıyla kanıtlar.|Quantifies profile divergence via both topic counts and share distributions."
      ],
      [
        "Uzun izlemeyi kesin 'beğeni' olarak yorumlar.|Treats long watch time as guaranteed liking.",
        "Balonun oluştuğunu söyler ama nedenini sinyallere bağlamaz.|Notes a bubble formed without linking it to signals.",
        "Filtre balonu ve tekrar izleme belirsizliğini deney kanıtıyla açıklar.|Explains filter bubbles and replay ambiguity using trial evidence.",
        "Kişiselleştirme algı yanılmasına karşı güçlü kanıta dayalı argüman kurar.|Builds a strong evidence-based critique of personalisation bias."
      ],
      [
        "Akışı değiştirmenin mümkün olmadığını düşünür.|Assumes users cannot influence their feed.",
        "Tek ve yüzeysel bir öneri verir.|Gives only one vague suggestion.",
        "Kendi akışını çeşitlendirmek için somut sinyal stratejisi üretir.|Proposes concrete signal strategies to diversify a personal feed.",
        "Çeşitlilik, şeffaflık ve kullanıcı kontrolü içeren sağlıklı algoritma kuralı tasarlar.|Designs a healthy ranking rule with diversity caps, transparency, and user controls."
      ]
    )
  };

  // LAB 4 — OYUN ZEKÂSI ARENASI (RL)
  M[4] = {
    labIdx: 4,
    slug: "rl",
    worksheet: {
      title: "Çalışma Kâğıdı · Oyun Zekâsı Arenası (RL)|Worksheet · Game AI Arena (RL)",
      objective: "Pekiştirmeli öğrenmede keşif (ε), ödül tasarımı ve ödül hilesi (toplam puan vs. gerçek görev başarısı) ayrımını deneyle keşfetmek.|Explore exploration (ε), reward design, and reward hacking (total score vs. true goal completion) experimentally.",
      problem: "Ajan A tekrar alınabilen yıldızları (+8) toplayarak +43 gibi yüksek puan alıyor ama bayrağa hiç gitmeden döngüde sıkışıyor! Ajan B'nin ödül kuralını değiştirip tehlikeye basmadan bayrağa ulaşmasını sağla.|Agent A scores +43 looping on repeatable +8 stars without ever reaching the flag! Redesign Agent B's rewards so it reaches the flag hazard-free.",
      prediction: "Bir robot 10 puanlık bayrağa gitmek yerine 4 kez yıldız toplayabiliyor. Yıldız puanı 1, 3 ve 5 olduğunda yıldız rotası toplam kaç puan eder? Hangi puanda bayrağı geçer?|A robot can pick a star 4 times instead of taking a 10-pt flag. What does the star route score at 1, 3, and 5 pts per star, and when does it beat the flag?",
      steps: [
        "1) Aşama 3 Deney Rotası'nda yıldız puanını A=1 ve B=5 olarak dene; toplam yıldız puanlarını tabloya yaz.|1) Run Phase 3 Inquiry Trail with star reward A=1 and B=5; log totals.",
        "2) Aşama 4 'Puan tuzağından kaç' uygulamasında Ajan A (tekrarlı yıldız=+8) puanını, döngü durumunu ve bayrak sonucunu kaydet.|2) In Phase 4 'Escape the reward trap', record Agent A's reward, loop status, and flag outcome.",
        "3) Ajan B için tekrarlı yıldızı kapatıp keşif oranını (%20 ve %80) karşılaştır; tehlikesiz bayrak çözümünü yaz.|3) Turn off repeatable stars for Agent B, compare exploration (20% vs. 80%), and record the hazard-free flag solution."
      ],
      tableHeaders: ["Ajan / Deney|Agent / Trial", "Yıldız Kuralı|Star Rule", "Keşif (ε)|Explore (ε)", "Toplam Puan|Total Reward", "Bayrağa Ulaştı mı?|Reached Flag?"],
      tableRows: [
        "Aşama 3 · Deney A (4 × 1)|Phase 3 · Trial A (4 × 1)",
        "Aşama 3 · Deney B (4 × 5)|Phase 3 · Trial B (4 × 5)",
        "Aşama 4 · Ajan A (Varsayılan)|Phase 4 · Agent A (Default)",
        "Aşama 4 · Ajan B (Tek Seferlik · %20)|Phase 4 · Agent B (One-Time · 20%)",
        "Aşama 4 · Ajan B (Tek Seferlik · %80)|Phase 4 · Agent B (One-Time · 80%)"
      ],
      abPrompt: "Ajan A daha yüksek puan topladığı hâlde neden başarısız, Ajan B daha az puanla neden başarılı sayıldı?|Why did higher-scoring Agent A fail while lower-scoring Agent B succeeded?",
      chart: {
        title: "4 Tekrarlı Yıldız Rotası Puanı vs. 10 Puanlık Bayrak|4-Pickup Star Route Score vs. 10-Point Flag",
        unit: "puan|pts",
        max: 20,
        bars: [{ lbl: "Yıldız=1|Star=1", val: 4 }, { lbl: "Bayrak|Flag", val: 10 }, { lbl: "Yıldız=3|Star=3", val: 12 }, { lbl: "Yıldız=5|Star=5", val: 20 }],
        question: "Grafikte yıldız puanı kaç olunca yıldız rotası 10 puanlık bayrağı geçti? Bu olguya yapay zekâda ne ad verilir?|At what star value did the star route surpass the 10-pt flag? What is this phenomenon called in AI?"
      },
      openQuestions: [
        "Keşif oranı (ε) çok düşük (%5) tutulursa ajan neden duvar arkasındaki büyük ödülü kaçırabilir?|Why can very low exploration (ε = 5%) cause an agent to miss a large reward behind a wall?",
        "Temkinli ajan (tuzak −40) ile Cesur ajan (tuzak −5) farklı yollar seçti. Ajanlar duygu mu hissetti, yoksa ne değişti?|Cautious (−40) and Bold (−5) agents chose different routes. Did they feel emotions, or what changed?"
      ],
      transfer: "Depoda paket taşıyan robotun hızlı gitmesini ama kırılgan kutulara hiç çarpmamasını istiyorsun. 3 satırlık dengeli ödül-ceza kuralı yaz.|Design a 3-line balanced reward-and-penalty rule for a fast warehouse robot that must never hit fragile boxes.",
      selfChecks: [
        "Pekiştirmeli öğrenmenin deneme-yanılma ve ödülle çalıştığını açıklayabiliyorum.|I can explain RL as learning from trial, error, and rewards.",
        "Keşif oranı (ε) ve indirim faktörünün (γ) etkisini yorumlayabiliyorum.|I can interpret how exploration (ε) and discount (γ) affect learning.",
        "Toplam ödül ile gerçek görev başarısını birbirinden ayırabiliyorum.|I can separate total reward from actual mission success."
      ],
      exitTicket: "Çıkış Bileti: Bir temizlik robotunun aynı kareyi sürekli temizleyip puan hilesi yapmasını önleyecek ödül kuralını yaz.|Exit Ticket: Write a reward rule that stops a cleaning robot from repeatedly farming one tile."
    },
    answerKey: {
      expectedTable: [
        ["Aşama 3 · Deney A (yıldız=1)|Phase 3 · Trial A (star=1)", "4 × 1 = 4 puan (Bayrak 10 kazanır)|4 × 1 = 4 pts (10-pt Flag wins)"],
        ["Aşama 3 · Deney B (yıldız=5)|Phase 3 · Trial B (star=5)", "4 × 5 = 20 puan (Yıldız tuzağı kazanır!)|4 × 5 = 20 pts (Star trap wins!)"],
        ["Aşama 4 · Ajan A (tekrarlı +8)|Phase 4 · Agent A (repeatable +8)", "+43 puan · Döngüde sıkıştı · Bayrak: Hayır (×)|+43 pts · Looped · Flag: No (×)"],
        ["Aşama 4 · Ajan B (tek seferlik, ε=%20)|Phase 4 · Agent B (one-time, ε=20%)", "+30 puan · 0 tehlike · Bayrak: Evet (✓)|+30 pts · 0 hazards · Flag: Yes (✓)"],
        ["Aşama 4 · Ajan B (tek seferlik, ε=%80)|Phase 4 · Agent B (one-time, ε=80%)", "Farklı eğitim kazanım sayısı (yüksek ε daha çok kare gezer, eğitim gürültüsü artar)|Different training wins (higher ε explores more tiles with noisier training)"]
      ],
      calculations: "Aşama 3: 4 × yıldız puanı (1→4, 3→12, 5→20). Bayrak 10 puan olduğundan yıldız ≥3 iken ödül hilesi oluşur. Aşama 4 Q-Learning (90 tur, seed 123): Ajan A tekrarlı +8 yıldızda döngüye girip +43 toplar ama bayrağa ulaşamaz; Ajan B tekrarlı yıldızı kapatınca +30 ile tehlikesiz bayrağa ulaşır.|Phase 3: 4 × star (4, 12, 20 vs. 10-pt flag). Phase 4 live Q-Learning (90 episodes, seed 123): Agent A loops for +43 without reaching the flag; disabling repeatable stars lets Agent B reach the flag safely for +30.",
      abAnswer: "Ajan A ödül hilesi yapıp yalnızca puanı büyüttü, asıl hedef olan bayrağa hiç gitmedi. Ajan B daha az puanla ama 0 tehlikeyle gerçek görevi başardı.|Agent A hacked the reward loop without finishing the mission, whereas Agent B completed the true goal safely.",
      chartAnswer: "Yıldız puanı 3 olunca (12 > 10) bayrağı geçti. Bu duruma 'ödül hilesi (reward hacking)' denir.|At star=3 (12 > 10) it beat the flag. This is called 'reward hacking'.",
      openAnswers: [
        "Düşük keşifte ajan ilk bulduğu küçük ödüle takılıp yeni koridorları denemez.|Low exploration locks onto early small rewards without trying new corridors.",
        "Ajanlar duygu hissetmez; yalnızca tasarımcının yazdığı tuzak cezası (−40 vs −5) beklenen sayısal puanı değiştirdi.|Agents feel no emotions; the coded penalty weights (−40 vs −5) changed expected Q-values."
      ],
      transferAnswer: "Paket teslimi +50 (tek seferlik), her adım −1, kırılgan kutuya çarpma −60 (veya > teslimat ödülü).|Delivery +50 (one-time), step −1, fragile collision −60 (exceeding delivery reward).",
      alternatives: [
        "Aşama 4'te yıldız puanını 0–2'ye indirip tekrarlı bırakan çözümler de bayrağa güvenli ulaşıyorsa kabul edilir.|Lower star points that safely reach the flag without looping are also valid."
      ],
      partialCredit: "Ajan B'yi doğru çözüp 'neden Ajan A kaybetti?' açıklamasını boş bırakan öğrenciye 1.5/2 verin.|Award 1.5/2 if Agent B passes but the reward-vs-goal explanation is omitted."
    },
    rubric: mkRubric(
      [
        "RL'yi etiketli öğrenmeyle karıştırır; yüksek puanı kesin başarı sanır.|Confuses RL with labelled learning; equates highest score with success.",
        "Ödül/ceza döngüsünü tanımlar ancak ε ve γ rollerini karıştırır.|Describes rewards/penalties but confuses ε and γ roles.",
        "Keşif, sömürü, ödül hilesi ve puan–başarı ayrımını doğru açıklar.|Clearly explains exploration, exploitation, reward hacking, and score vs. success.",
        "Ödül tasarımının ajan davranışını (duygusuz matematikle) nasıl belirlediğini eksiksiz yorumlar.|Explains cleanly how numeric reward design shapes behaviour without anthropomorphism."
      ],
      [
        "Ajanı eğitmeden veya rastgele ayarlarla sonucu incelemeden geçer.|Skips training or changes settings randomly.",
        "Eğitim yapar ama Ajan A ile Ajan B'yi kontrollü karşılaştırmaz.|Trains an agent without controlled A vs. B comparison.",
        "Tekrarlı yıldız ve keşif oranını sistemli test edip Ajan B'yi bayrağa ulaştırır.|Tests repeatable stars and ε systematically and gets Agent B to the flag.",
        "Farklı ε ve ödül kombinasyonlarının öğrenme eğrisine etkisini eksiksiz kaydeder.|Logs how multiple ε and reward pairs affect win rates and visited tiles."
      ],
      [
        "4×yıldız hesabını veya A/B tablosunu yanlış doldurur.|Miscalculates 4×star or mislogs A/B table.",
        "Puanları okur ancak bayrak eşiği (10 puan) ile karşılaştırmaz.|Reads scores without comparing to the 10-pt flag threshold.",
        "10 puanlık eşiği ve Ajan A (+43, %0) vs. Ajan B (+30, %100) farkını doğru analiz eder.|Accurately analyses the 10-pt threshold and Agent A vs. B outcomes.",
        "Ödül, adım, tehlike ve keşif karelerini çok boyutlu değerlendirir.|Evaluates reward, steps, hazards, and explored tiles jointly."
      ],
      [
        "Ajan A'nın daha çok puan aldığı için kazandığını iddia eder.|Claims Agent A won due to higher score.",
        "Ajan B'nin kazandığını söyler ama döngü nedenini açıklamaz.|Says Agent B won without explaining the reward loop.",
        "Ödül hilesini ve toplam puan–görev başarısı farkını deney verisiyle savunur.|Uses trial evidence to explain reward hacking and score vs. mission.",
        "Keşif eksikliği ve ödül dengesizliği için net neden-sonuç kanıtı kurar.|Builds clear causal arguments for both under-exploration and reward hacking."
      ],
      [
        "Depo veya temizlik robotu için döngü üreten kurallar yazar.|Writes rules that still allow reward loops.",
        "Sadece teslimat ödülü koyar, çarpma cezasını veya adım maliyetini unutur.|Sets delivery reward but forgets collision penalty or step cost.",
        "Tek seferlik ödül, adım maliyeti ve güçlü çarpma cezasıyla dengeli kural kurar.|Builds balanced one-time reward, step cost, and strong hazard penalty.",
        "Olası ödül hilelerini önceden öngörüp kapatan güvenli RL ödül sistemi tasarlar.|Anticipates and closes potential reward-hacking loopholes proactively."
      ]
    )
  };

  // LAB 5 — YAPAY BEYİN STÜDYOSU
  M[5] = {
    labIdx: 5,
    slug: "brain",
    worksheet: {
      title: "Çalışma Kâğıdı · Yapay Beyin Stüdyosu|Worksheet · Neural Brain Studio",
      objective: "Nöron ağırlıklarının etkisini, gerçek gradyan güncellemesini ve aşırı öğrenme (eğitim vs. test ayrımı) olgusunu deneyle kanıtlamak.|Demonstrate neuron weights, gradient updates, and overfitting (train vs. unseen test) experimentally.",
      problem: "Bir bitki sulama nöronu eğitim saksılarında 6/6 (%100) başarı alırken yeni test saksılarında neden 0/6'ya çökebilir? Sahte ipucu (sticker) etkisini bulup 6/6 temiz genelleme sağla!|Why can a plant-watering neuron score 6/6 (100%) on training pots yet drop to 0/6 on unseen test pots? Diagnose the spurious sticker and reach clean 6/6 generalisation!",
      prediction: "Kuruluk değerleri 1, 2, 3, 4, 5, 6. Kural: `kuruluk × ağırlık ≥ 6` ise sula. Ağırlık 1'den 3'e çıkarsa sulanan bitki sayısı nasıl değişir?|Dryness readings are 1..6; water if `dryness × weight ≥ 6`. How does the watered count change as weight rises from 1 to 3?",
      steps: [
        "1) Aşama 3 Deney Rotası'nda ağırlığı A=1 ve B=3 seçip sulanan bitki sayılarını kaydet.|1) Run Phase 3 Inquiry Trail with weights A=1 and B=3 and record watered plants.",
        "2) Aşama 4 'Tek nöronu eğit' uygulamasında Sahte Etiket KAPALI iken 10 adım eğit; eğitim ve test doğruluğunu (6 üzerinden) yaz.|2) In Phase 4 'Train a single neuron', train 10 epochs with Sticker OFF; log train and test scores (out of 6).",
        "3) Sahte Etiket AÇIK yapıp tekrar 10 adım eğit; eğitim vs. test doğruluğunu ve kayıp değişimini karşılaştır.|3) Turn Sticker ON and train 10 epochs; compare train vs. test accuracy and loss."
      ],
      tableHeaders: ["Deney / Ayar|Trial / Setting", "Ağırlık / Özellik|Weight / Feature", "Eğitim Başarısı|Train Score", "Test Başarısı|Test Score", "Kayıp Eğilimi|Loss Trend"],
      tableRows: [
        "Aşama 3 · Ağırlık 1|Phase 3 · Weight 1",
        "Aşama 3 · Ağırlık 3|Phase 3 · Weight 3",
        "Aşama 4 · 0 Adım (Başlangıç)|Phase 4 · 0 Epochs (Start)",
        "Aşama 4 · 10 Adım (Temiz)|Phase 4 · 10 Epochs (Clean)",
        "Aşama 4 · 10 Adım (Sahte Etiket)|Phase 4 · 10 Epochs (Spurious Sticker)"
      ],
      abPrompt: "Sahte etiket açıkken eğitim 6/6 olduğu hâlde test neden çöktü? Bu durum hangi yapay zekâ kavramını gösterir?|With the spurious sticker on, why did test collapse while training hit 6/6? Which AI concept does this illustrate?",
      chart: {
        title: "Bağlantı Ağırlığına Göre Sulanan Bitki Sayısı (kuruluk × w ≥ 6)|Plants Watered vs. Connection Weight (dryness × w ≥ 6)",
        unit: "bitki|plants",
        max: 6,
        bars: [{ lbl: "w = 1", val: 1 }, { lbl: "w = 2", val: 4 }, { lbl: "w = 3", val: 5 }],
        question: "Ağırlık w=2 iken hangi kuruluk değerlerindeki bitkiler (1..6) sulandı? Bitkilerin gerçek kuruluğu değişti mi?|At w=2, which dryness values (1..6) got watered? Did the plants' real dryness change?"
      },
      openQuestions: [
        "Çapraz XOR deseninde neden 0 gizli katmanlı tek nöron başarısız olurken 1 gizli katman (6 nöron) %95+ başarı aldı?|Why did 0 hidden layers fail on Cross XOR while 1 hidden layer (6 neurons) reached 95%+?",
        "Gürültülü sınav verisinde daha büyük ağ (8+8) yerine neden daha sade ağ veya L2 düzenlileştirme daha yüksek test puanı verebilir?|On noisy data, why can a simpler net or L2 regularisation beat a huge (8+8) network on unseen test accuracy?"
      ],
      transfer: "Sadece 10 çalışma sorusunun cevap harflerini ezberleyip gerçek sınavda yeni sorularda zorlanan bir öğrenci örneğini aşırı öğrenme ile açıkla.|Explain how a student memorising 10 practice answer letters mirrors overfitting.",
      selfChecks: [
        "Ağırlığın girdinin etkisini nasıl değiştirdiğini ve geri yayılımın hatayı nasıl azalttığını açıklayabiliyorum.|I can explain weights and how backpropagation lowers loss.",
        "Gizli katmanın 3B karar yüzeyini neden bükmesi gerektiğini gösterebiliyorum.|I can show why hidden layers bend the 3D decision surface.",
        "Eğitim ve test başarısını ayrı inceleyerek aşırı öğrenmeyi tespit edebiliyorum.|I can diagnose overfitting by comparing training vs. unseen test accuracy."
      ],
      exitTicket: "Çıkış Bileti: 'Daha büyük sinir ağı her zaman daha iyidir' ifadesini deney kanıtıyla çürüt.|Exit Ticket: Refute 'A bigger neural network is always better' using lab evidence."
    },
    answerKey: {
      expectedTable: [
        ["Aşama 3 · w = 1|Phase 3 · w = 1", "1 / 6 bitki (yalnız kuruluk 6)|1 / 6 plants (only dryness 6)"],
        ["Aşama 3 · w = 3|Phase 3 · w = 3", "5 / 6 bitki (kuruluk 2, 3, 4, 5, 6)|5 / 6 plants (dryness 2..6)"],
        ["Aşama 4 · 0 Adım (w = −1)|Phase 4 · 0 Epochs (w = −1)", "Eğitim 0/6 · Test 0/6 (ters ağırlık)|Train 0/6 · Test 0/6 (inverted weight)"],
        ["Aşama 4 · 10 Adım Temiz|Phase 4 · 10 Epochs Clean", "Eğitim 6/6 · Test 6/6 · Kayıp düştü ✓|Train 6/6 · Test 6/6 · Loss dropped ✓"],
        ["Aşama 4 · 10 Adım Sahte Etiket|Phase 4 · 10 Epochs Spurious Sticker", "Eğitim 6/6 · Test 0/6 · Eğitim kaybı düştü, test kaybı yükseldi!|Train 6/6 · Test 0/6 · Train loss fell while test loss rose!"]
      ],
      calculations: "Aşama 3: w=1 → {6} (1); w=2 → {3,4,5,6} (4); w=3 → {2,3,4,5,6} (5). Aşama 4: Gerçek gradyan inişi (η=0.8) 10 adımda w'yi −1'den pozitife taşır; temiz özellikte test 6/6 olur. Sahte etiket eğitimde +işaretli, testte −işaretli olduğundan nöron kısayolu ezberler (train 6/6, test 0/6).|Phase 3 counts: 1, 4, 5. Phase 4 runs real gradient descent (η=0.8): clean feature reaches 6/6 unseen test; spurious sticker flips sign at test time yielding 6/6 train vs. 0/6 test.",
      abAnswer: "Nöron gerçek kuruluk yerine eğitimde tesadüfen uyuşan sahte etikete bağlandı; yeni test saksılarında etiket ters çıkınca tamamen yanıldı. Bu aşırı öğrenme / sahte korelasyon ezberidir.|The neuron relied on the spurious sticker shortcut; when it flipped in test pots, accuracy collapsed—classic overfitting / spurious correlation.",
      chartAnswer: "w=2 iken kuruluk 3, 4, 5 ve 6 (4 bitki: 6, 8, 10, 12 ≥ 6) sulandı. Bitkilerin gerçek kuruluğu değişmedi, yalnızca ağırlık değişti.|At w=2 dryness 3, 4, 5, 6 (4 plants) were watered. Plant dryness stayed fixed; only the weight changed.",
      openAnswers: [
        "Tek nöron yalnız düz çizgi çizer; çapraz köşeleri ayırmak için gizli katmanın karar yüzeyini bükmesi gerekir.|A single neuron only draws a straight line; hidden layers bend the surface to separate diagonal corners.",
        "Dev ağ gürültülü tekil noktaları ezberleyip aşırı öğrenir; sade ağ veya L2 ağırlıkları sınırlayarak pürüzsüz, genellenebilir sınır kurar.|Oversized nets memorise noisy dots; simpler nets or L2 keep smooth generalisable boundaries."
      ],
      transferAnswer: "Çalışma kâğıdındaki harfleri ezberlemek yüksek 'eğitim puanı' verir ama yeni sorularda (test verisi) başarısız olur — bu aşırı öğrenmedir.|Memorising answer letters yields high 'training' scores yet fails unseen exam questions—just like overfitting.",
      alternatives: [
        "Gürültülü sınavda 8+8 yerine 3 nöronlu sade ağ veya L2 açık ağın daha iyi test skoru vermesi de tam kanıt kabul edilir.|Citing Big Net (8+8) vs. Simple Net / L2 on the noisy exam dataset also earns full credit."
      ],
      partialCredit: "Tablo doğru ama 'neden test kaybı yükseldi?' açıklaması eksikse 1.5/2 verin.|Award 1.5/2 for correct table values without explaining why test loss rose."
    },
    rubric: mkRubric(
      [
        "Nöron ağırlığı, kayıp ve aşırı öğrenme kavramlarını karıştırır.|Confuses weights, loss, and overfitting.",
        "Ağırlık ve gizli katmanı kısmen tanımlar; aşırı öğrenmeyi eksik açıklar.|Partially defines weights/hidden layers; incomplete overfitting view.",
        "Ağırlık, gizli katman, geri yayılım ve aşırı öğrenmeyi doğru tanımlar.|Accurately defines weights, hidden layers, backprop, and overfitting.",
        "Sinir ağının insan beyninden farkını ve genelleme–kapasite dengesini derinlemesine açıklar.|Clearly contrasts artificial vs. human brains and capacity vs. generalisation."
      ],
      [
        "Aşama 4 eğitimini çalıştırmadan veya sahte etiketi denemeden geçer.|Skips Phase 4 training or never tests the spurious sticker.",
        "Tek ayarı çalıştırır ama temiz vs. sahte etiket karşılaştırması yapmaz.|Runs one mode without comparing clean vs. spurious feature.",
        "Temiz 10 adım (6/6) ile sahte etiketli eğitimi karşılaştırıp sonuçları kaydeder.|Compares clean 10-epoch pass (6/6) vs. spurious sticker and logs both.",
        "XOR, geri yayılım, L2 ve sahte etiket deneylerini kontrollü biçimde bütünleştirir.|Integrates XOR, backprop, L2, and spurious-feature trials systematically."
      ],
      [
        "Kuruluk × ağırlık veya eğitim/test skorlarını yanlış okur.|Misreads dryness × weight or train/test scores.",
        "Eğitim 6/6 skorunu görür ama test kaybının yükseldiğini gözden kaçırır.|Sees 6/6 training yet overlooks rising test loss.",
        "Eğitim–test makasını ve kayıp yönlerini (düşen eğitim vs. artan test) doğru analiz eder.|Correctly analyses the train–test gap and opposing loss curves.",
        "Gradyan güncellemesini (w + dw) ve ağ boyutu–L2 etkisini sayısal olarak yorumlar.|Interprets gradient updates (w + dw) and capacity/L2 effects quantitatively."
      ],
      [
        "'Daha büyük ağ her zaman iyidir' veya 'eğitim %100 ise iyidir' der.|Claims bigger nets or 100% training always win.",
        "Ezberleme olduğunu söyler ama deney verisiyle desteklemez.|Mentions memorisation without citing experiment values.",
        "Aşırı öğrenmeyi ve XOR gerekliliğini kendi deney sayılarıyla savunur.|Justifies overfitting and XOR hidden-layer need using logged numbers.",
        "Sahte ipucu kısayolu ile gerçek özellik öğrenimini bilimsel açıklıkla kanıtlar.|Clearly contrasts spurious-shortcut memorisation against true feature learning."
      ],
      [
        "Aşırı öğrenmeyi günlük hayat örneğine aktaramaz.|Cannot link overfitting to an everyday analogy.",
        "Genel bir çalışma önerisi verir ama eğitim/test bağı kurmaz.|Gives vague study advice without linking train/test.",
        "Sınav ezberi benzetmesini ve küçük gürültülü veri için L2/sade ağ seçimini doğru uygular.|Applies exam-memorisation analogy and L2/simple-net strategy correctly.",
        "Yeni bir el yazısı/sensör projesinde sahte ipucu temizliği ve erken durdurma planlar.|Plans spurious-feature removal, L2, and validation monitoring for a new ML task."
      ]
    )
  };
})(typeof window !== "undefined" ? window : globalThis);
