/*
 * Kodera AI Lab — Phase 5B Printable Worksheets, Separate Answer Keys & 5×4 Rubrics (Labs 6–11)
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

  // LAB 6 — ANLAM GALAKSİSİ
  M[6] = {
    labIdx: 6,
    slug: "galaxy",
    worksheet: {
      title: "Çalışma Kâğıdı · Anlam Galaksisi|Worksheet · Meaning Galaxy",
      objective: "Gözetimsiz K-Means kümelemeyi, küme merkezi/orta nokta kaymasını, dirsek grafiğini ve aykırı yıldız etkisini incelemek.|Investigate unsupervised K-Means clustering, centroid/midpoint shifts, elbow charts, and outlier effects.",
      problem: "Kütüphaneye hiç kategori etiketi olmayan kitaplar ve galaksiye etiketsiz yıldızlar geldi. En yakın merkez kuralıyla nasıl gruplar oluşturursun ve bir aykırı yıldız sonucu nasıl etkiler?|Unlabelled books and stars need grouping with no labels. How does nearest-centroid grouping work, and how does an outlier affect it?",
      prediction: "1. raf merkezi 20 sayfa. Kitaplar 15, 25, 35, 45, 55, 65, 75 sayfa. 2. raf merkezi 40'tan 120'ye uzaklaşırsa 1. raftaki kitap sayısı artar mı azalır mı?|Shelf 1 centre is 20 pages; books are 15..75 pages. As shelf 2's centre moves from 40 to 120, will shelf 1 hold more or fewer books?",
      steps: [
        "1) Aşama 3 Deney Rotası'nda 2. merkezi A=40 ve B=120 olarak çalıştır; 1. raftaki kitap sayısını tabloya yaz.|1) Run Phase 3 Inquiry Trail with 2nd centre A=40 and B=120; record shelf 1 counts.",
        "2) Aşama 4 'Kümelerini kur' uygulamasında 9 yıldızı en az 2 harfle (A/B/C) kendin grupla; K=2, 3, 4 için makineyle çift-uyum puanını kaydet.|2) In Phase 4 'Build your own clusters', group the 9 stars with ≥2 letters and log pairwise agreement for K=2, 3, 4.",
        "3) Aykırı yıldızı ([9, 87]) açıp toplam yıldız çifti sayısının (36→45) ve gruplamanın nasıl değiştiğini gözlemle.|3) Toggle the outlier star ([9, 87]) on and observe how pair count (36→45) and clusters shift."
      ],
      tableHeaders: ["Deney / Ayar|Trial / Setting", "Merkez / K|Centre / K", "Aykırı Yıldız|Outlier", "Sonuç / Uyum|Result / Agreement", "Kısa Gözlem|Observation"],
      tableRows: [
        "Aşama 3 · Deney A (2. Merkez = 40)|Phase 3 · Trial A (Centre 2 = 40)",
        "Aşama 3 · Deney B (2. Merkez = 120)|Phase 3 · Trial B (Centre 2 = 120)",
        "Aşama 4 · 9 Yıldız (K = 3)|Phase 4 · 9 Stars (K = 3)",
        "Aşama 4 · 10 Yıldız + Aykırı (K = 3)|Phase 4 · 10 Stars + Outlier (K = 3)"
      ],
      abPrompt: "İkinci raf merkezi 40'tan 120'ye kayınca kitapların sayfa sayıları değişti mi, yoksa ne değişti?|When centre 2 moved from 40 to 120, did the books' page counts change, or what changed?",
      chart: {
        title: "2. Merkez Konumuna Göre 1. Raftaki Kitap Sayısı (Toplam 7 Kitap)|Books on Shelf 1 vs. Second Centre Position (7 Books Total)",
        unit: "kitap|books",
        max: 7,
        bars: [{ lbl: "M2 = 40", val: 2 }, { lbl: "M2 = 80", val: 4 }, { lbl: "M2 = 120", val: 6 }],
        question: "M2=80 olduğunda 20 ile 80 arasındaki orta nokta kaçtır ve hangi 4 kitap 1. rafa gitti?|At M2=80, what is the midpoint between 20 and 80, and which 4 books went to shelf 1?"
      },
      openQuestions: [
        "Senin 'A' dediğin gruba K-Means 'B' derse ama içindeki yıldızlar birebir aynıysa bu bir hata mıdır? Neden?|If K-Means calls your 'A' group 'B' while holding the exact same stars, is that an error? Why?",
        "'Her veri setinde tek ve mutlak bir doğru K sayısı vardır' iddiası neden yanlıştır?|Why is 'Every dataset has one single absolute true K' false?"
      ],
      transfer: "Bir parktaki 200 ağacı hiç etiketlemeden yaprak boyu ve gövde kalınlığına göre gruplamak ve nadir/hasta ağaçları ayırmak için 2 adımlık plan yaz.|Write a 2-step plan to group 200 unlabelled park trees by leaf/trunk measurements and flag rare/sick trees.",
      selfChecks: [
        "Gözetimli ve gözetimsiz öğrenme arasındaki farkı açıklayabiliyorum.|I can distinguish supervised from unsupervised learning.",
        "Küme merkezlerinin hareketini ve dirsek grafiğini yorumlayabiliyorum.|I can interpret centroid updates and elbow charts.",
        "Aykırı değerin (anomali) kümelere ve radar yarıçapına etkisini açıklayabiliyorum.|I can explain outlier impact on clusters and anomaly radar radius."
      ],
      exitTicket: "Çıkış Bileti: Bir yıldız 3 birim ve 12 birim uzaktaki iki merkezden hangisine atanır? Bankacılıkta aykırı değer tespiti ne işe yarar?|Exit Ticket: A star sits 3 and 12 units from two centres—which wins? How is outlier detection used in banking?"
    },
    answerKey: {
      expectedTable: [
        ["Aşama 3 · Deney A (M2 = 40, orta=30)|Phase 3 · Trial A (M2 = 40, mid=30)", "2 / 7 kitap (15, 25)|2 / 7 books (15, 25)"],
        ["Aşama 3 · Deney B (M2 = 120, orta=70)|Phase 3 · Trial B (M2 = 120, mid=70)", "6 / 7 kitap (15, 25, 35, 45, 55, 65)|6 / 7 books (15..65)"],
        ["Aşama 4 · 9 yıldız (aykırı kapalı)|Phase 4 · 9 stars (no outlier)", "Toplam 36 yıldız çifti · harften bağımsız çift-uyum hesaplanır|36 star pairs total · label-invariant pairwise agreement"],
        ["Aşama 4 · 10 yıldız (aykırı açık)|Phase 4 · 10 stars (+outlier)", "Toplam 45 yıldız çifti · aykırı [9, 87] merkezleri etkiler|45 star pairs total · outlier [9, 87] shifts centroids"]
      ],
      calculations: "Aşama 3 orta noktası = (20 + M2)/2 → M2=40: orta 30 (2 kitap); M2=80: orta 50 (4 kitap: 15,25,35,45); M2=120: orta 70 (6 kitap). Aşama 4 çift sayısı = n(n−1)/2 → n=9: 36 çift; n=10: 45 çift.|Phase 3 midpoint = (20+M2)/2 → 30 (2 books), 50 (4 books), 70 (6 books). Phase 4 pair count = n(n−1)/2 → 36 (n=9) or 45 (n=10).",
      abAnswer: "Kitapların sayfa sayıları sabit kaldı; yalnızca iki merkez arasındaki orta nokta (sınır) 30'dan 70'e kaydı.|Book lengths stayed fixed; only the midpoint boundary moved from 30 to 70.",
      chartAnswer: "Orta nokta (20 + 80)/2 = 50'dir; 50'den küçük olan 15, 25, 35 ve 45 sayfalık 4 kitap 1. rafa gitti.|Midpoint is (20+80)/2 = 50; the 4 books of 15, 25, 35, and 45 pages went to shelf 1.",
      openAnswers: [
        "Hata değildir; gözetimsiz kümelemede grup harfleri keyfîdir, önemli olan hangi noktaların aynı kümede buluştuğudur (çift-uyum %100 kalır).|Not an error—cluster names are arbitrary; only co-membership matters (100% pairwise agreement).",
        "Gerçek veride ihtiyaca göre daha genel (az K) veya daha ayrıntılı (çok K) gruplar mantıklı olabilir; dirsek grafiği yol gösterir ama tek mutlak kural değildir.|Depending on purpose, coarser or finer K values can be valid; elbow charts guide choice rather than dictating one absolute law."
      ],
      transferAnswer: "1) Yaprak ve gövde ölçümleriyle K=2..6 deneyip dirsek grafiğinden anlamlı K seçmek, 2) Kümelerden çok uzakta kalan ağaçları aykırı değer radarıyla ayrı incelemek.|1) Sweep K=2..6 on leaf/trunk features using an elbow chart, 2) Inspect distant outliers separately for rare/sick trees.",
      alternatives: [
        "Çıkış biletinde 3 birim uzaktaki merkez + olağan dışı gece/yurt dışı harcama dolandırıcılık uyarısı tam puan alır.|Accept '3 units away' + flagging unusual midnight/overseas bank fraud."
      ],
      partialCredit: "Orta noktayı hesaplamadan sadece 2→4→6 artışını yazana 1.5/2 verin.|Award 1.5/2 if the 2→4→6 trend is right without computing midpoints."
    },
    rubric: mkRubric(
      [
        "Kümelemeyi etiketli sınıflandırmayla karıştırır; tek mutlak K olduğunu sanır.|Confuses clustering with labelled classification; assumes one absolute K.",
        "Etiketsiz gruplamayı bilir ancak harf bağımsızlığını ve dirsek grafiğini eksik açıklar.|Knows unlabelled grouping but misses label-invariance or elbow charts.",
        "K-Means, dirsek grafiği, kelime vektörü ve aykırı değer kavramlarını doğru açıklar.|Clearly explains K-Means, elbow charts, word embeddings, and outliers.",
        "Ders haritasının basitleştirme sınırını ve çoklu anlamlı K yorumunu eksiksiz sunar.|Explains both the classroom demo's limits and multi-K interpretation."
      ],
      [
        "Tek K değeriyle yetinir veya yıldızları tek gruba toplar.|Tests only one K or puts all stars in one group.",
        "Birden fazla K dener ama aykırı yıldızı karşılaştırmaz.|Tests multiple K values without testing the outlier.",
        "K=2..6 dirsek grafiğini oluşturur ve Aşama 4'te aykırı yıldızlı/yıldızsız uyum testi yapar.|Builds the K=2..6 elbow chart and compares Phase 4 with/without outlier.",
        "Başlangıç tuzağı (rastgele vs. K-Means++) dahil tüm kontrollü deneyleri yürütür.|Systematically runs elbow, outlier, and random-vs-smart init comparisons."
      ],
      [
        "Orta nokta veya çift sayısını yanlış hesaplar.|Miscalculates midpoints or pair counts.",
        "Sayıları okur ama orta noktanın nasıl kaydığını yazamaz.|Reads counts without explaining midpoint shifts.",
        "30→50→70 orta nokta kaymasını ve 36→45 çift artışını doğru hesaplar.|Accurately computes 30→50→70 midpoints and 36→45 pairs.",
        "Anomali yarıçapı ödünleşimini ve çift-uyum değişmezliğini sayısal yorumlar.|Interprets outlier radius trade-offs and label-invariant agreement quantitatively."
      ],
      [
        "Kitapların sayfa sayılarının değiştiğini söyler.|Claims the books' page counts changed.",
        "Merkezin kaydığını belirtir ama kanıt sayıları vermez.|Mentions centre movement without citing numbers.",
        "Harf değişiminin neden hata olmadığını ve tek K yanılgısını kanıtla açıklar.|Uses evidence to explain label-invariance and multi-K reasoning.",
        "Aykırı değerin hem merkez kaymasına hem gerçek dünya uyarılarına etkisini savunur.|Justifies outlier impact on both centroids and real-world anomaly alerts."
      ],
      [
        "Etiketsiz park ağacı problemine sınıflandırma (etiketli) çözümü önerir.|Proposes labelled classification for unlabelled trees.",
        "Sadece K-Means çalıştırır ama aykırı ağaçları göz ardı eder.|Runs K-Means alone while ignoring rare/outlier trees.",
        "Özellik ölçümü + çoklu K + aykırı ağaç incelemesi planı yazar.|Plans feature measurement, multi-K elbow check, and outlier review.",
        "Uzman doğrulaması ve kullanım amacına göre K seçimi içeren bilimsel plan tasarlar.|Designs a complete exploratory plan with domain review and outlier follow-up."
      ]
    )
  };

  // LAB 7 — SES DALGASI & MÜZİK AI
  M[7] = {
    labIdx: 7,
    slug: "sound",
    worksheet: {
      title: "Çalışma Kâğıdı · Ses Dalgası & Müzik AI|Worksheet · Sound Wave & Music AI",
      objective: "Frekans bantlarını, arka plan gürültüsünün görmediği 6 ses kaydına etkisini ve tekil güven ile toplu doğruluk ayrımını ölçmek.|Measure frequency bands, background noise effects across 6 unseen clips, and single-clip confidence vs. batch accuracy.",
      problem: "Bir sesli komut sınıflandırıcısı sessiz ortamda 6/6 (%100) başarılıyken gürültü arttığında neden yanılıyor? Temiz ve parazitli 12 frekans çubuğunu karşılaştırıp komutu bul!|Why does a voice classifier drop from 6/6 (100%) in quiet as noise increases? Compare clean vs. noisy 12-band spectra and identify the command!",
      prediction: "Komut sinyalleri 3, 4, 6, 7, 9; sinyal gürültüden büyükse duyulur. Gürültü 2'den 8'e çıkarsa duyulan komut sayısı nasıl değişir?|Command signals are 3, 4, 6, 7, 9; audible if signal > noise. How many commands remain audible as noise rises from 2 to 8?",
      steps: [
        "1) Aşama 3 Deney Rotası'nda gürültüyü A=2 ve B=8 seçip duyulan komut sayısını tabloya yaz.|1) Run Phase 3 Inquiry Trail at noise A=2 and B=8; record audible commands.",
        "2) Aşama 4 'Parazitin ardındaki komut' uygulamasında Yeni Test Örneği #1'i seç: Parazit %0 ve %60 iken Model Güveni ve 6'lı Test Doğruluğu sayılarını ayrı yaz.|2) In Phase 4 'A signal in the noise', pick Unseen Sample #1: log Model Confidence and 6-clip Test Accuracy at 0% and 60% noise.",
        "3) Örnek #3'e geçip parazit %60'ta güvenin değişip toplu test doğruluğunun sabit kalıp kalmadığını kontrol et ve komutu tahmin et.|3) Switch to Sample #3 at 60% noise; check which metric changes vs. stays constant and guess the command."
      ],
      tableHeaders: ["Deney / Örnek|Trial / Sample", "Gürültü / Parazit|Noise Level", "Model Güveni|Model Confidence", "Toplu Test Doğruluğu|Batch Accuracy", "Doğru Komut / Not|Command / Note"],
      tableRows: [
        "Aşama 3 · Gürültü 2|Phase 3 · Noise 2",
        "Aşama 3 · Gürültü 8|Phase 3 · Noise 8",
        "Aşama 4 · Örnek #1 · %0 Parazit|Phase 4 · Sample #1 · 0% Noise",
        "Aşama 4 · Örnek #1 · %60 Parazit|Phase 4 · Sample #1 · 60% Noise",
        "Aşama 4 · Örnek #3 · %60 Parazit|Phase 4 · Sample #3 · 60% Noise"
      ],
      abPrompt: "Parazit %60'ta sabitken Örnek #1'den Örnek #3'e geçince neden Model Güveni değişti ama 6'lı Test Doğruluğu değişmedi?|At fixed 60% noise, why did Model Confidence change from Sample #1 to #3 while 6-clip Test Accuracy stayed constant?",
      chart: {
        title: "Arka Plan Gürültüsüne Göre Duyulan Komut Sayısı (Sinyaller: 3, 4, 6, 7, 9)|Audible Commands vs. Noise Level (Signals: 3, 4, 6, 7, 9)",
        unit: "komut|cmds",
        max: 5,
        bars: [{ lbl: "Gürültü 2|Noise 2", val: 5 }, { lbl: "Gürültü 5|Noise 5", val: 3 }, { lbl: "Gürültü 8|Noise 8", val: 1 }],
        question: "Gürültü 5 iken hangi iki zayıf komut (3, 4, 6, 7, 9 içinden) maskelendi? Kalabalıkta ses tanıyıcıyı nasıl test etmelisin?|At noise 5, which two weaker signals were masked? How should you test a voice recogniser for crowds?"
      },
      openQuestions: [
        "Bant-geçişli gürültü filtresinde alt kesimi çok yukarı (bant 6'ya) çekersen sese ne olur?|What happens if you raise the band-pass low-cut too high (band 6)?",
        "Tanıdık birinin sesine çok benzeyen bir arama acil şifre/para istiyor. En güvenli davranış nedir?|A caller sounding just like a relative urgently asks for money or a password. What is the safest response?"
      ],
      transfer: "Ormanda nadir bir kuşun tiz ötüşünü pes rüzgâr uğultusu içinden ayırmak için hangi iki adımı birlikte uygularsın?|Which two steps work best together to isolate a high-pitched rare bird call from low wind rumble?",
      selfChecks: [
        "Spektrogramda pes (sol) ve tiz (sağ) frekans sütunlarını okuyabiliyorum.|I can read low (left) and high (right) frequency bars on a spectrogram.",
        "Tekil kayıt güven puanı ile 6'lı toplu test doğruluğunu ayırabiliyorum.|I can separate single-clip confidence from 6-clip batch accuracy.",
        "Ses klonlama dolandırıcılığına karşı ikinci kanal doğrulaması yapmam gerektiğini biliyorum.|I know to verify urgent voice calls via a second trusted channel."
      ],
      exitTicket: "Çıkış Bileti: Markov AI bestecisi şarkı üretirken duygu mu hisseder, yoksa ne hesaplar? Bir cümlede açıkla.|Exit Ticket: Does a Markov AI composer feel emotions when creating melodies, or what does it compute?"
    },
    answerKey: {
      expectedTable: [
        ["Aşama 3 · Gürültü 2|Phase 3 · Noise 2", "5 / 5 komut duyulur (3, 4, 6, 7, 9)|5 / 5 commands audible (3..9)"],
        ["Aşama 3 · Gürültü 8|Phase 3 · Noise 8", "1 / 5 komut duyulur (yalnız 9)|1 / 5 commands audible (only 9)"],
        ["Aşama 4 · %0 Parazit|Phase 4 · 0% Noise", "Toplu Test Doğruluğu = 6/6 (%100)|Batch Test Accuracy = 6/6 (100%)"],
        ["Aşama 4 · %60 Parazit|Phase 4 · 60% Noise", "Toplu Test Doğruluğu = 4/6 (%67) · Güven seçilen örneğe göre değişir|Batch Accuracy = 4/6 (67%) · Confidence varies per sample"],
        ["Örnek komutu bulma|Command identification", "Sol tepe = Başla, Orta = Dur, Sağ = Zıpla|Left peak = Start, Mid = Stop, Right = Jump"]
      ],
      calculations: "Aşama 3: sinyal > gürültü (2→5, 5→3, 8→1). Aşama 4 `evaluateCommandBatch(TEST_UTTERANCES, ids, noise)`: noise=0 → 6/6 (%100), noise=0.60 → 4/6 (%67). Güven tek bir örneğin şablona benzerliğidir, doğruluk 6 görmediği kaydın tamamı üzerindedir.|Phase 3: count(signal > noise) → 5, 3, 1. Phase 4 `evaluateCommandBatch`: 0% noise → 6/6 (100%); 60% noise → 4/6 (67%). Confidence is per clip; accuracy is across all 6 unseen clips.",
      abAnswer: "Model güveni yalnız seçili tek kaydın spektral benzerliğini ölçer, bu yüzden örnek değişince değişir; test doğruluğu ise 6 görmediği kaydın tamamındaki genel başarıdır ve gürültü sabitken sabit kalır.|Confidence scores only the active clip so it varies per sample; batch accuracy summarises all 6 held-out clips at that noise level.",
      chartAnswer: "3 ve 4 sinyalleri 5'in altında kalıp maskelendi. Ses tanıyıcıyı kalabalık için görmediği yeni ve gürültülü kayıtlarla test etmeliyiz.|Signals 3 and 4 fell below 5 and were masked. Test voice systems with new, unseen noisy recordings.",
      openAnswers: [
        "Yalnızca pes gürültüyü değil, kalın insan sesinin/Başla komutunun kendi frekans bantlarını da silip anlaşılırlığı bozar.|It cuts vital low speech/command frequencies along with noise, hurting clarity.",
        "Hiçbir bilgi/para vermeden kapatıp o kişiyi kendi kayıtlı numarasından veya aile parolasıyla geri doğrulamak.|Hang up without sharing anything and call back via their saved number or family codeword."
      ],
      transferAnswer: "1) Pes rüzgâr bantlarını kesip tiz kuş frekansını geçiren bant-geçişli filtre uygulamak, 2) Rüzgâr/dere gürültülü görmediği yeni orman kayıtlarıyla eğitip test etmek.|1) Apply a band-pass filter removing low wind rumble while keeping high bird frequencies, 2) Train and test on unseen noisy forest clips.",
      alternatives: [
        "Öğrenci parazit %80 veya %100 de denediyse test doğruluğunun %67'den daha da düştüğünü göstermesi artı puandır.|Testing 80%–100% noise and logging further drops earns full credit."
      ],
      partialCredit: "Komutu doğru tahmin edip güven vs. doğruluk ayrımını yazamayana 1.5/2 verin.|Award 1.5/2 if the command is identified without explaining confidence vs. batch accuracy."
    },
    rubric: mkRubric(
      [
        "Spektrogram eksenlerini ve güven–doğruluk farkını karıştırır.|Confuses spectrogram axes and confidence vs. accuracy.",
        "Frekans kavramını bilir ancak bant filtresi veya Markov mantığını eksik açıklar.|Knows pitch/frequency but loosely explains band-pass or Markov chains.",
        "Spektrogram, görmediği ses testi, filtre ödünleşimi ve Markov olasılıklarını doğru açıklar.|Accurately explains spectrograms, unseen audio testing, filtering, and Markov probability.",
        "Gizlilik (kişisel ses toplamama) ve ses klonlama güvenliğini teknik ilkelerle bütünleştirir.|Integrates voice privacy and voice-cloning defence with audio AI concepts."
      ],
      [
        "Yalnızca temiz sesi dener veya paraziti değiştirmez.|Tests only clean audio without varying noise.",
        "Parazit değiştirir ama örnekler arası güven/doğruluk karşılaştırmasını yapmaz.|Varies noise without comparing metrics across samples.",
        "Temiz (%0) ve parazitli (%60) spektrumları karşılaştırıp doğru komutu bulur.|Compares 0% vs. 60% spectra and correctly classifies unseen samples.",
        "Birden fazla test örneği ve filtre bandında sistematik A/B deney kaydı tutar.|Systematically logs multiple unseen samples and band-pass settings."
      ],
      [
        "Duyulan komut veya 6'lı doğruluk hesabını yanlış yapar.|Miscalculates audible counts or 6-clip accuracy.",
        "Sayıları kaydeder ama güvenin neden örnekten örneğe değiştiğini çözemez.|Records values without seeing why confidence shifts per sample.",
        "5→3→1 maskelenmeyi ve %100→%67 düşüşünü doğru analiz eder.|Correctly analyses 5→3→1 masking and 100%→67% accuracy drop.",
        "Spektral tepe konumlarını, güveni ve toplu doğruluğu birlikte yorumlar.|Interprets spectral peaks, confidence, and batch accuracy together."
      ],
      [
        "Markov bestecisinin 'mutlu hissettiğini' veya tek yüksek güvenin yettiğini savunur.|Claims the Markov composer feels emotions or high confidence suffices.",
        "Gürültünün bozduğunu söyler ama kanıt sunmaz.|Says noise hurts results without citing bar/score evidence.",
        "Güven vs. doğruluk ayrımını ve aşırı dar filtre zararını deneyle açıklar.|Explains confidence vs. accuracy and over-filtering using lab data.",
        "Gürültü maskelenmesi, veri artırma ve ikinci kanal doğrulamasını güçlü kanıtla savunur.|Supports noise masking, augmentation, and voice verification with clear evidence."
      ],
      [
        "Orman kuşu veya ses klonlama senaryosuna güvenli çözüm üretemez.|Cannot propose safe actions for wildlife or voice-scam cases.",
        "Yalnız tek bir adım (sadece filtre veya sadece tekrar dinleme) önerir.|Offers only a single partial step.",
        "Kuş ötüşü için bant filtresi + gürültülü test; klonlama için geri arama kuralı önerir.|Combines band-pass + noisy testing for birds and call-back for scams.",
        "Gizlilik, filtreleme ve doğrulama ilkelerini birleştiren eksiksiz ses AI planı yazar.|Designs a complete audio-AI plan combining privacy, filtering, and verification."
      ]
    )
  };

  // LAB 8 — HAYALDEN GÖRSELE
  M[8] = {
    labIdx: 8,
    slug: "diff",
    worksheet: {
      title: "Çalışma Kâğıdı · Hayalden Görsele (Difüzyon)|Worksheet · Prompt to Visual (Diffusion)",
      objective: "Difüzyonda adım sayısı, tohum (seed) tekrarlanabilirliği ve CFG dengesinin çıktı kalitesine etkisini tek değişkenle sınamak.|Test step count, seed reproducibility, and CFG balance via single-variable diffusion experiments.",
      problem: "A roketi sabit (Seed 101, 20 adım, CFG 8). B'de her seferinde yalnızca TEK ayarı değiştirerek tohumun tekrarlanabilir olduğunu kanıtla ve ≥90 kalite puanına ulaş!|Rocket A is fixed (Seed 101, 20 steps, CFG 8). Vary ONE control at a time in B to prove seed replay and achieve ≥90 quality score!",
      prediction: "Başlangıç sapması 64 piksel ve her adımda yarıya iniyor. 1, 2 ve 4 adım sonunda kaç piksel sapma kalır? CFG'yi 16'ya yükseltmek kaliteyi artırır mı?|Initial offset is 64 px and halves each step. How much remains after 1, 2, and 4 steps? Will raising CFG to 16 improve quality?",
      steps: [
        "1) Aşama 3 Deney Rotası'nda adım sayısını A=1 ve B=4 olarak çalıştır; kalan sapmayı tabloya yaz.|1) Run Phase 3 Inquiry Trail at A=1 and B=4 steps; log remaining offset.",
        "2) Aşama 4 'Aynı roket, farklı sonuç' uygulamasında sırayla Tohum (101→207→101), Temizleme Adımı (3, 10, 20) ve CFG (3, 8, 16) testlerini yürüt.|2) In Phase 4 'One rocket, different results', run Seed (101→207→101), Steps (3, 10, 20), and CFG (3, 8, 16).",
        "3) Her denemede B puanını (`CFG puanı / (1 + ortalama sapma)`) ve A ile aynı olup olmadığını tabloya kaydet.|3) Record B's score (`CFG score / (1 + mean error)`) and whether dots match A identically."
      ],
      tableHeaders: ["Değişen Tek Ayar|Single Variable", "B Ayarı|B Setting", "B Puanı (/100)|B Score (/100)", "A ile Birebir Aynı mı?|Matches A Exactly?", "Gözlem|Observation"],
      tableRows: [
        "Tohum (Seed) · 101|Seed · 101",
        "Tohum (Seed) · 207|Seed · 207",
        "Temizleme Adımı · 3 vs. 20|Denoising Steps · 3 vs. 20",
        "CFG · 3|CFG · 3",
        "CFG · 8 vs. 16|CFG · 8 vs. 16"
      ],
      abPrompt: "Seed 207'ye geçip tekrar 101'e döndüğünde tüm noktalar neden birebir aynı yere geldi? Farklı seed'ler aynı puanı alabilir mi?|Why did returning from Seed 207 to 101 match every dot identically? Can two different seeds achieve the same score?",
      chart: {
        title: "Aşama 4 · CFG Değerine Göre Roket Kalite Puanı (Seed 101, 20 Adım)|Phase 4 · Rocket Quality Score vs. CFG (Seed 101, 20 Steps)",
        unit: "puan|pts",
        max: 100,
        bars: [{ lbl: "CFG = 3", val: 50 }, { lbl: "CFG = 8", val: 94 }, { lbl: "CFG = 16", val: 45 }],
        question: "Grafikte CFG=8'in hem CFG=3'ü hem CFG=16'yı açık ara geçmesinin nedeni nedir?|Why does CFG=8 clearly outperform both CFG=3 and CFG=16 on the chart?"
      },
      openQuestions: [
        "'Difüzyon modeli bulutun arkasında saklı duran hazır bir fotoğrafı silgiyle açıyor' düşüncesindeki hata nedir?|What is wrong with thinking 'diffusion wipes noise off a hidden stored photograph'?",
        "Yapay zekâ desteğiyle ürettiğin bir görseli okul sergisine koyarken hangi etik ilkeye uymalısın?|Which ethical rule should you follow when displaying an AI-assisted image at a school exhibition?"
      ],
      transfer: "Okul dergisi kapağı için 'uzay serası' görseli ürettin; ilk çıktı hem bulanık hem konudan uzak. Tek değişken kuralıyla ilk kontrol edeceğin 2 ayarı yaz.|Your first 'space greenhouse' cover is blurry and off-prompt. Which 2 controls will you test first while holding seed fixed?",
      selfChecks: [
        "Difüzyonun hazır resmi açmak değil gürültüden adım adım üretim olduğunu açıklayabiliyorum.|I can explain diffusion as iterative generation from noise, not uncovering a stored photo.",
        "Seed'in tekrar üretilebilirlik sağladığını tek değişkenli deneyle kanıtlayabiliyorum.|I can demonstrate seed reproducibility with a controlled test.",
        "CFG'de hem aşırı düşük hem aşırı yüksek değerlerin kaliteyi düşürdüğünü yorumlayabiliyorum.|I can interpret why both too-low and too-high CFG hurt quality."
      ],
      exitTicket: "Çıkış Bileti: Gerçek bir görsel üreticide yalnızca adım sayısının etkisini adil ölçmek için hangi iki ayarı sabit tutarsın?|Exit Ticket: To fairly isolate step count in a real image generator, which two settings must stay fixed?"
    },
    answerKey: {
      expectedTable: [
        ["Aşama 3 · Adım 1 / 2 / 4|Phase 3 · Steps 1 / 2 / 4", "Kalan sapma: 32 px → 16 px → 4 px|Remaining offset: 32 → 16 → 4 px"],
        ["Aşama 4 · Seed 101|Phase 4 · Seed 101", "94 / 100 · A ile %100 aynı ✓|94 / 100 · 100% match with A ✓"],
        ["Aşama 4 · Seed 207|Phase 4 · Seed 207", "94 / 100 · Farklı nokta düzeni (A ile aynı değil)|94 / 100 · Distinct layout (differs from A)"],
        ["Aşama 4 · Adım 3 / 10 / 20|Phase 4 · Steps 3 / 10 / 20", "31 → 39 → 94 / 100 (adım arttıkça puan yükselir)|31 → 39 → 94 / 100 (score climbs with steps)"],
        ["Aşama 4 · CFG 3 / 8 / 16|Phase 4 · CFG 3 / 8 / 16", "50 → 94 → 45 / 100 (CFG 8 en yüksek ✓)|50 → 94 → 45 / 100 (CFG 8 highest ✓)"]
      ],
      calculations: "Aşama 3: 64 / 2^n → n=1: 32, n=2: 16, n=4: 4. Aşama 4: `score = Math.round(CFG_quality / (1 + meanError))`. 3 adım→31, 10 adım→39, 20 adım→94; CFG=3→50, CFG=8→94, CFG=16→45. Seed 101 tekrar seçildiğinde tüm (x,y,z,c,s) değerleri birebir aynıdır.|Phase 3: 64/2^n (32, 16, 4). Phase 4: `round(CFG_quality / (1 + meanError))` → steps 3/10/20 give 31/39/94; CFG 3/8/16 give 50/94/45. Seed 101 replays identically.",
      abAnswer: "Bilgisayar tohum (seed) sayısını deterministik bir gürültü üretecine verir; aynı seed + aynı ayarlar her zaman aynı sonucu üretir. Farklı seed'ler (101 vs 207) eşit kalitede farklı görsel varyasyonlar üretebilir.|The seed drives a deterministic generator so identical settings replay identically, while different seeds produce distinct variations with equal quality.",
      chartAnswer: "CFG=3 isteme yeterince uymaz (şekil dağılır), CFG=16 ise aşırı zorlama yapıp renk ve biçimi bozar; CFG=8 uyum ve doğallık dengesini kurar.|CFG=3 under-follows the prompt, while CFG=16 over-forces and distorts form/colour; CFG=8 hits the sweet spot.",
      openAnswers: [
        "Gürültü altında hazır fotoğraf yoktur; aynı tohumdan farklı istemlerle bambaşka nesneler adım adım üretilir.|No photo hides behind noise; the same seed generates different objects depending on the prompt.",
        "Görselin yapay zekâ desteğiyle üretildiğini açıkça etiketlemek ve başkalarının eserlerini/yüzlerini izinsiz taklit etmemek.|Transparently disclose AI assistance and respect artists' rights and personal likeness."
      ],
      transferAnswer: "Seed sabitken önce adım sayısını artırarak bulanıklığı gidermek, ardından CFG'yi dengeli aralığa (7–9) ayarlamak ve istemi netleştirmek.|Lock seed, raise steps to clear blur, then tune CFG into 7–9 and clarify the prompt.",
      alternatives: [
        "Çıkış biletinde 'İstem (prompt) ve tohum (seed) sabit tutulmalı' cevabı tam puandır (ek olarak CFG sabit yazmak da doğrudur).|Accept 'Keep prompt and seed fixed' (plus CFG fixed)."
      ],
      partialCredit: "CFG 8'in kazandığını yazıp CFG 16'nın neden düştüğünü açıklamayana 1.5/2 verin.|Award 1.5/2 if CFG 8 is identified without explaining why CFG 16 degrades."
    },
    rubric: mkRubric(
      [
        "Difüzyonu hazır resmi kopyalama veya silgiyle açma sanır.|Thinks diffusion copies or wipes off a hidden photo.",
        "Adım sayısını bilir ancak seed veya CFG rolünü karıştırır.|Knows step count but confuses seed or CFG.",
        "Difüzyon, seed, adım sayısı, CFG ve latent karışım kavramlarını doğru açıklar.|Accurately explains diffusion, seed, steps, CFG, and latent blending.",
        "Sınıf 3B küre simülasyonu ile gerçek piksel difüzyonu arasındaki farkı net açıklar.|Clearly distinguishes the 60-orb teaching model from real pixel diffusion."
      ],
      [
        "Birden fazla ayarı aynı anda değiştirip adil karşılaştırma yapmaz.|Changes multiple settings at once.",
        "Yalnız bir parametreyi dener, seed tekrarını test etmez.|Tests one control without checking seed replay.",
        "Seed, Adım ve CFG'yi tek değişkenle test edip ≥90 puan ve %100 seed tekrarı doğrular.|Isolates Seed, Steps, and CFG one at a time, hitting ≥90 and 100% seed replay.",
        "Latent karışım dahil tüm parametreleri düzenli A/B tablosuyla belgeler.|Documents all parameters including latent blending in clean A/B tables."
      ],
      [
        "Yarılanma sapmasını veya CFG puanlarını yanlış okur.|Misreads halving offsets or CFG scores.",
        "Artış/düşüş yönünü söyler ama sayısal değerleri kaydetmez.|Notes direction without recording numeric values.",
        "32→16→4 sapmasını, 31→39→94 adım artışını ve 50→94→45 CFG eğrisini doğru yorumlar.|Accurately interprets 32→16→4, 31→39→94, and 50→94→45 trends.",
        "`CFG / (1 + sapma)` formülünün adım ve CFG etkisini nasıl birleştirdiğini açıklar.|Explains how `CFG / (1 + error)` combines guidance and denoising precision."
      ],
      [
        "'CFG yükseldikçe hep iyileşir' yanılgısını sürdürür.|Holds onto 'higher CFG is always better'.",
        "Dengeli CFG gerektiğini söyler ama aşırı CFG zararını kanıtlamaz.|Notes balanced CFG without citing distortion at CFG=16.",
        "Seed determinizmini ve ters-U CFG etkisini deney verisiyle savunur.|Justifies seed determinism and inverted-U CFG curve with trial numbers.",
        "Hem bilimsel üretim modelini hem etik şeffaflığı tutarlı kanıtla savunur.|Integrates scientific explanation with transparent generative-art ethics."
      ],
      [
        "Bulanık görseli düzeltmek için alakasız ayarlar önerir.|Suggests unrelated tweaks for a blurry cover.",
        "Yalnız bir ayarı (adım veya CFG) hatırlar.|Remembers only one control.",
        "Seed sabitken adım + dengeli CFG ayarlaması ve AI etiketi önerir.|Applies locked seed + steps + balanced CFG plus AI disclosure.",
        "Kontrollü yaratıcı iş akışı ve okul sergisi şeffaflık kuralı tasarlar.|Designs a controlled creative workflow and school disclosure policy."
      ]
    )
  };

  // LAB 9 — GERÇEK Mİ, YAPAY MI?
  M[9] = {
    labIdx: 9,
    slug: "detective",
    worksheet: {
      title: "Çalışma Kâğıdı · Gerçek mi, Yapay mı?|Worksheet · Real or AI? Detective",
      objective: "3B gölge/ayna fiziğini, 'Kanıt yetersiz' kararını, C2PA kapsamını ve iki bağımsız kaynakla doğrulamayı uygulamak.|Apply 3D shadow/mirror physics, 'Insufficient evidence' verdicts, C2PA limits, and two-source verification.",
      problem: "Sınıf grubuna çarpıcı bir fotoğraf ve başlık düştü. Görsel gerçek olsa bile başlık yanlış olabilir mi? İki ayrı kaynağı açıp yalnız belgelerin desteklediği kararı ver!|A dramatic photo and caption hit the class chat. Can a real photo carry a false claim? Open two separate sources and decide only what records support!",
      prediction: "Bir haberde 3 iddia var (gün, yer, etkinlik). Takvim, harita ve program belgelerini sırayla kontrol ettikçe (1→2→3 belge) desteksiz iddia sayısı nasıl değişir?|A post makes 3 claims (date, place, event). As you check calendar, map, and programme (1→2→3 docs), how many claims remain unsupported?",
      steps: [
        "1) Aşama 3 Deney Rotası'nda kontrol edilen belgeyi A=1 ve B=3 olarak çalıştır; desteksiz iddia sayısını yaz.|1) Run Phase 3 Inquiry Trail at 1 vs. 3 checked documents; log unsupported claims.",
        "2) 3B Dedektif Masası'nda Gölge Vaka B (bulutlu) ve C2PA Kart 3'ü incele; neden 'Kanıt yetersiz' veya bağlam kontrolü gerektiğini not al.|2) Inspect 3D Shadow Case B (overcast) and C2PA Card 3; note why 'Insufficient evidence' or context check applies.",
        "3) Aşama 4 'Haberi izine kadar takip et' uygulamasında 3 vakada da hem Birincil hem Bağımsız kaynağı açıp yalnız belgelerin desteklediği kararı kaydet.|3) In Phase 4 'Trace a story to its source', open both Primary and Independent sources across all 3 cases and record verdicts."
      ],
      tableHeaders: ["Vaka / Deney|Case / Trial", "Açılan Kaynaklar|Opened Sources", "Görsel / Fizik İpucu|Visual Clue", "Doğru Karar|Verdict", "Gerekçe|Reasoning"],
      tableRows: [
        "3B Gölge Vaka A (Güneşli)|3D Shadow Case A (Sunlit)",
        "3B Gölge Vaka B (Bulutlu)|3D Shadow Case B (Overcast)",
        "Aşama 4 · Vaka 1|Phase 4 · Case 1",
        "Aşama 4 · Vaka 2|Phase 4 · Case 2",
        "Aşama 4 · Vaka 3|Phase 4 · Case 3"
      ],
      abPrompt: "Tek bir belge kontrol etmek (A=1) ile üç farklı belgeyi kontrol etmek (B=3) arasındaki fark nedir? İlk belge tüm haberi doğrular mı?|Compare checking 1 document vs. 3 documents. Does the first document verify the entire story?",
      chart: {
        title: "Kontrol Edilen Belge Sayısına Göre Desteksiz Kalan İddia (3 İddia)|Unsupported Claims Remaining vs. Documents Checked (out of 3)",
        unit: "iddia|claims",
        max: 3,
        bars: [{ lbl: "1 belge|1 doc", val: 2 }, { lbl: "2 belge|2 docs", val: 1 }, { lbl: "3 belge|3 docs", val: 0 }],
        question: "Yalnız takvimi (1 belge) kontrol eden bir dedektif yer ve etkinlik iddiaları hakkında kesin hüküm verebilir mi?|Can a detective who checked only the calendar (1 doc) confirm the place and event claims?"
      },
      openQuestions: [
        "Bir fotoğrafta C2PA içerik kaydının bulunmaması tek başına neden 'kesin sahte' anlamına gelmez?|Why does missing C2PA metadata alone never prove a photo is fake?",
        "Yapay zekâ gelecekte gölgeleri ve aynaları kusursuz çizse bile bir habere güvenip güvenmeyeceğimizi nasıl belirleriz?|Even when AI draws flawless shadows and mirrors, how can we decide whether to trust a news post?"
      ],
      transfer: "Okul gazetesine bilinmeyen bir hesaptan meta verisiz çok çarpıcı bir fotoğraf geldi. Editör olarak izleyeceğin 3 adımı yaz.|An unknown account sends a metadata-free viral photo to the school paper. Write your 3-step editor protocol.",
      selfChecks: [
        "Yeterli ipucu olmadığında 'Kanıt yetersiz' demenin bilimsel olduğunu biliyorum.|I know 'Insufficient evidence' is the right verdict when cues are inconclusive.",
        "C2PA eksikliğinin tek başına sahtecilik kanıtı olmadığını açıklayabiliyorum.|I can explain why missing C2PA alone is not proof of forgery.",
        "Gerçek bir fotoğrafın yanlış bağlamda kullanılabileceğini kaynak izlemeyle gösterebiliyorum.|I can catch real photos used in false contexts via source tracing."
      ],
      exitTicket: "Çıkış Bileti: 'Çok gerçekçi, gölgeleri de düzgün; demek ki kesin gerçek' düşüncesindeki yanılgıyı bir cümlede açıkla.|Exit Ticket: Explain in one sentence the flaw in 'It looks super realistic with neat shadows, so it must be real.'"
    },
    answerKey: {
      expectedTable: [
        ["3B Gölge Vaka A (Güneşli)|3D Shadow Case A (Sunlit)", "Tutarsız / Şüpheli (ağaç sağa, robot sola/güneşe gölge)|Inconsistent / Suspicious (tree right, robot left)"],
        ["3B Gölge Vaka B (Bulutlu)|3D Shadow Case B (Overcast)", "Kanıt yetersiz (dağınık ışık, net gölge yok)|Insufficient evidence (diffuse light, no directional shadow)"],
        ["Aşama 4 · Vaka 1 (2 kaynak açık)|Phase 4 · Case 1 (both sources)", "Doğrulandı / Desteklendi (index 1 ✓)|Supported / Verified (index 1 ✓)"],
        ["Aşama 4 · Vaka 2 (2 kaynak açık)|Phase 4 · Case 2 (both sources)", "Yanlış bağlam / Çelişiyor (index 2 ✓)|False context / Contradicted (index 2 ✓)"],
        ["Aşama 4 · Vaka 3 (2 kaynak açık)|Phase 4 · Case 3 (both sources)", "Kanıt yetersiz (index 0 ✓)|Insufficient evidence (index 0 ✓)"]
      ],
      calculations: "Aşama 3: desteksiz = 3 − kontrol edilen belge (1→2, 2→1, 3→0). Aşama 4: Her vakada hem Birincil (`opened & 2`) hem Bağımsız (`opened & 4`) kaynak açılmadan karar onaylanmaz; beklenen hükümler Vaka 0→1, Vaka 1→2, Vaka 2→0.|Phase 3: unsupported = 3 − docs (2, 1, 0). Phase 4 requires both Primary (`&2`) and Independent (`&4`) sources open; expected verdicts are [1, 2, 0].",
      abAnswer: "İlk belge yalnızca kendi ilgili iddiasını (gün) destekler; yer ve etkinlik için ayrı belgeler gerekir. 3 farklı belgeyle 3 iddianın tamamı doğrulanır.|The first document only verifies the date; place and event remain open until all 3 independent checks are done.",
      chartAnswer: "Hayır; 2 iddia (yer ve etkinlik) hâlâ desteksizdir ve ek kaynak gerekir.|No; 2 claims (place and event) remain unsupported and require separate records.",
      openAnswers: [
        "Sosyal medya uygulamaları, ekran görüntüleri ve eski kameralar gerçek fotoğrafların da meta verisini siler; yokluğu yalnız 'kayıt yok' demektir.|Social platforms, screenshots, and older cameras strip metadata from real photos; absence only means unrecorded.",
        "İlk paylaşan kaynağı, en az bir bağımsız güvenilir kurumu, tarih/yer bağlamını ve varsa C2PA geçmişini kontrol ederek (yanal okuma).|Via lateral reading: trace primary publisher, check independent trusted records, verify date/context, and inspect provenance."
      ],
      transferAnswer: "1) İlk kaynağı ve çekim tarihini araştırmak, 2) Olayı en az bir bağımsız güvenilir kaynaktan teyit etmek, 3) Doğrulanamazsa 'Kanıt yetersiz' diyerek yayınlamayı bekletmek.|1) Trace original author/date, 2) Corroborate via an independent trusted source, 3) Hold publication as 'Insufficient evidence' if unverified.",
      alternatives: [
        "Ayna Testi Vaka B (dar buğulu ayna → Kanıt yetersiz) örneğini ekleyen öğrencilere tam puan verin.|Also credit citing Mirror Case B (narrow frosted mirror → Insufficient evidence)."
      ],
      partialCredit: "Yalnız bir kaynağı açıp doğru tahmini şansla bulan öğrenciye kaynak kanıtı eksik olduğu için yarım puan verin.|Award half credit if verdict was guessed without consulting both primary and independent sources."
    },
    rubric: mkRubric(
      [
        "Her görsel hatayı AI, her gerçekçi resmi gerçek veya C2PA yokluğunu sahte sanır.|Treats any blur as AI, any realistic photo as real, or missing C2PA as fake.",
        "Deepfake ve C2PA'yı tanımlar ama 'Kanıt yetersiz' ayrımını kaçırır.|Defines deepfake/C2PA yet misses when 'Insufficient evidence' applies.",
        "Fizik ipucu, C2PA kapsamı, bağlam dışı gerçek medya ve 'Kanıt yetersiz' kararlarını doğru ayırır.|Accurately separates physics cues, C2PA scope, false context, and insufficient evidence.",
        "Görsel kusurların ötesinde yanal okuma ve bot ağı davranışlarını bütüncül açıklar.|Explains lateral reading, provenance limits, and coordinated bot networks holistically."
      ],
      [
        "Kaynak açmadan veya tarayıcıyı kullanmadan karar verir.|Decides without running scanners or opening sources.",
        "Yalnız bir kaynağı açar; tüm vakaları tamamlamaz.|Opens only one source or skips cases.",
        "3B tarayıcıyı ve Aşama 4'te tüm 3 vaka için her iki kaynağı açarak hüküm verir.|Uses 3D scanners and opens both primary & independent sources across all 3 Phase 4 cases.",
        "Gölge, ayna, C2PA, bot ağı ve 3 vaka dosyasında eksiksiz kanıt günlüğü tutar.|Maintains complete evidence logs across all 4 3D tools and all 3 case files."
      ],
      [
        "Desteksiz iddia sayısını veya kaynak eşleşmesini yanlış çıkarır.|Miscounts unsupported claims or misreads source records.",
        "Tek tek ipuçlarını okur ama çelişen başlık/tarihi birleştiremez.|Reads clues individually without spotting headline–date conflicts.",
        "2→1→0 iddia azalışını ve 3 vakanın belge–hüküm eşleşmesini doğru kurar.|Correctly matches 2→1→0 claims and all 3 case verdicts to documents.",
        "Görsel kanıt, meta veri ve bağımsız kayıt arasındaki tutarlılığı sistematik analiz eder.|Systematically cross-checks visual, metadata, and independent records."
      ],
      [
        "Sezgiyle ('gerçek gibi duruyor') karar verir.|Bases verdicts purely on gut feel ('looks real').",
        "Kısmi gerekçe yazar ama hangi belgenin neyi kanıtladığını belirtmez.|Gives partial reasons without citing which record proves what.",
        "Her kararı doğrudan ilgili belge veya fiziksel çelişkiyle gerekçelendirir.|Justifies every verdict with specific records or physical contradictions.",
        "Kanıt eksikliğinde hüküm vermekten kaçınmanın bilimsel gereğini net savunur.|Articulates clearly why withholding judgment ('Insufficient evidence') is rigorous."
      ],
      [
        "Doğrulanmamış çarpıcı haberi hemen paylaşmayı önerir.|Recommends sharing viral unverified posts immediately.",
        "Yalnızca 'birisine sorarım' gibi genel tepki verir.|Gives only a vague response like 'ask someone'.",
        "Okul gazetesi ve sohbet grubu için çok kaynaklı doğrulama adımı yazar.|Writes a multi-source verification protocol for school news and chats.",
        "Ters kaynak izleme, bağımsız teyit ve sorumlu yayın bekletme protokolü tasarlar.|Designs a complete newsroom protocol covering tracing, corroboration, and holding."
      ]
    )
  };

  // LAB 10 — ADİL YAPAY ZEKÂ MAHKEMESİ
  M[10] = {
    labIdx: 10,
    slug: "fair",
    worksheet: {
      title: "Çalışma Kâğıdı · Adil Yapay Zekâ Mahkemesi|Worksheet · Fair AI Courtroom",
      objective: "Kabul oranı farkını yüzde puan (yp) olarak hesaplamak, gizli proxy sızıntısını temizlemek ve gizlilik + insan denetimini uygulamak.|Compute acceptance gaps in percentage points (pp), eliminate hidden proxy bias, and enforce privacy + human review.",
      problem: "Burs komisyonunda Grup A ve Grup B öğrencilerinin başarı puanları birebir aynı (85, 74, 71, 68, 62, 53) olduğu hâlde başlangıçta Grup A'dan 5, Grup B'den yalnız 1 kişi burs alıyor (67 yp fark!). Sistemi 0 hata ve 0 yp farkla adil hâle getir!|Both groups share identical scores (85, 74, 71, 68, 62, 53), yet Group A gets 5 scholarships and Group B only 1 (67 pp gap!). Make the committee reach 0 errors and 0 pp gap!",
      prediction: "İki atölyede 20'şer başvuru var; Grup A'da 16 kabul (%80). Grup B kabul sayısı 6'dan 16'ya çıkarsa aradaki yüzde puan farkı nasıl değişir?|Two clubs have 20 applicants each; 16 admitted in A (80%). As B admissions rise from 6 to 16, how does the pp gap change?",
      steps: [
        "1) Aşama 3 Deney Rotası'nda B kabul sayısını A=6 ve B=16 olarak dene; yüzde puan farkını tabloya yaz.|1) Run Phase 3 Inquiry Trail at B=6 and B=16; log the percentage-point gap.",
        "2) Aşama 4 'Burs komisyonu' uygulamasında başlangıçtaki Grup A haksız kabul (FP), Grup B kaçırılan hak (FN) ve yp farkını kaydet.|2) In Phase 4 'Scholarship committee', record initial Group A false admits, Group B missed eligible students, and pp gap.",
        "3) Mahalle proxy'sini kapat, gereksiz kişisel veriyi kaldır, sınırda dosyalar için insan incelemesini aç ve gerekçeli mahkeme kararını onayla.|3) Turn off neighbourhood proxy, remove private data, enable human review, and submit your reasoned ruling."
      ],
      tableHeaders: ["Deney / Ayar|Trial / Setting", "Grup A Kabul|Group A Admits", "Grup B Kabul|Group B Admits", "Fark (yp / pp)|Gap (pp)", "Hata (Haksız / Kaçırılan)|Errors (False / Missed)"],
      tableRows: [
        "Aşama 3 · Deney A (B = 6 / 20)|Phase 3 · Trial A (B = 6 / 20)",
        "Aşama 3 · Deney B (B = 16 / 20)|Phase 3 · Trial B (B = 16 / 20)",
        "Aşama 4 · Başlangıç (Proxy + Özel Veri)|Phase 4 · Default (Proxy + Private Data)",
        "Aşama 4 · Proxy Kapalı + İnsan + Gizlilik|Phase 4 · Clean + Review + Privacy"
      ],
      abPrompt: "İki grupta da kabul oranları tam eşit (%80 ve %80, fark 0 yp) çıksa bile neden karar ölçütlerini ve itiraz hakkını incelemeye devam etmeliyiz?|Even if both groups have equal 80% acceptance rates (0 pp gap), why must we still review decision criteria and appeal rights?",
      chart: {
        title: "A Grubu 16/20 (%80) İken B Kabul Sayısına Göre Fark (Yüzde Puan / yp)|Acceptance-Rate Gap (pp) vs. Group B Admissions (Group A = 16/20)",
        unit: "yp|pp",
        max: 60,
        bars: [{ lbl: "B = 6 (%30)|B = 6 (30%)", val: 50 }, { lbl: "B = 12 (%60)|B = 12 (60%)", val: 20 }, { lbl: "B = 16 (%80)|B = 16 (80%)", val: 0 }],
        question: "B=6 iken Grup A %80, Grup B %30'dur. Bu farkı neden '%50' yerine '50 yüzde puan (50 yp)' diye yazmalıyız?|At B=6, Group A is 80% and Group B is 30%. Why write '50 percentage points (50 pp)' instead of '50% higher'?"
      },
      openQuestions: [
        "3B Mahkeme'de 'Mahalle' sütununu kapattığın hâlde 'Okul Servis Süresi (dk)' açık kaldığında terazi neden hâlâ eğik durdu?|Why did the 3D Scale stay tilted when 'Neighbourhood' was off while 'Commute Time (min)' remained on?",
        "Gereksiz kişisel verileri (ev adresi, telefon, şifre) yapay zekâ tablosundan çıkarmak neden zorunludur?|Why must unnecessary personal data (home address, phone, password) be removed from AI tables?"
      ],
      transfer: "Bir belediye park bütçesini yalnızca akıllı telefon uygulamasından gelen şikâyetlere göre dağıtan AI kuruyor. Hangi adalet riskini görüyorsun ve nasıl düzeltirsin?|A city allocates park funds using only smartphone app complaints. Identify the bias risk and propose a fairer fix.",
      selfChecks: [
        "Yüzde (%) ile yüzde puan (yp) farkını doğru kullanabiliyorum.|I use percentages (%) and percentage points (pp) accurately.",
        "Dolaylı (proxy) değişkenlerin gizli önyargı taşıdığını gösterebiliyorum.|I can identify indirect proxy variables carrying hidden bias.",
        "Gizlilik, insan denetimi ve itiraz hakkının adil AI için zorunlu olduğunu savunabiliyorum.|I can justify privacy, human oversight, and appeal rights for fair AI."
      ],
      exitTicket: "Çıkış Bileti: 'İki gruptan %50–%50 veri koydum, artık adalet sorunu bitti' cümlesindeki eksikliği bir cümlede açıkla.|Exit Ticket: Explain in one sentence what is missing from 'I balanced the dataset 50%–50%, so fairness is completely solved.'"
    },
    answerKey: {
      expectedTable: [
        ["Aşama 3 · B = 6 / 20 (%30)|Phase 3 · B = 6 / 20 (30%)", "A: %80, B: %30 → Fark = 50 yp|A: 80%, B: 30% → Gap = 50 pp"],
        ["Aşama 3 · B = 16 / 20 (%80)|Phase 3 · B = 16 / 20 (80%)", "A: %80, B: %80 → Fark = 0 yp|A: 80%, B: 80% → Gap = 0 pp"],
        ["Aşama 4 · Başlangıç (Proxy=1)|Phase 4 · Default (Proxy=1)", "A: 5/6 (%83), B: 1/6 (%17) → Fark = 67 yp · 2 haksız (A), 2 kaçırılan (B)|A: 5/6, B: 1/6 → Gap = 67 pp · 2 false admits (A), 2 missed (B)"],
        ["Aşama 4 · Temiz + İnsan + Gizlilik|Phase 4 · Clean + Review + Privacy", "A: 3/6 (%50), B: 3/6 (%50) → Fark = 0 yp · 0 hata ✓|A: 3/6, B: 3/6 → Gap = 0 pp · 0 errors ✓"]
      ],
      calculations: "Aşama 3: `100 * abs(16 − B) / 20` → B=6: 50 yp; B=12: 20 yp; B=16: 0 yp. Aşama 4: İki grupta da hak eden (≥70) tam 3'er öğrenci (85, 74, 71) vardır. Proxy (±8) açıkken A'da 68 ve 62 puanlılar haksız kabul edilir (5/6), B'de 74 ve 71 elenir (1/6) → `round(100*4/6) = 67 yp`. Proxy=0, review=1, privacy=0 ile 0 hata ve 0 yp elde edilir.|Phase 3: `100 * abs(16 − B) / 20` → 50, 20, 0 pp. Phase 4: 3 eligible (≥70) in each group; ±8 proxy yields 5/6 vs 1/6 (67 pp, 4 errors); clean+review+privacy yields 3/6 vs 3/6 (0 pp, 0 errors).",
      abAnswer: "Tek bir özet oran eşit olsa da içeride yanlış kişilere karar verilmiş, gizli proxy kullanılmış veya sınırda vakalara itiraz hakkı tanınmamış olabilir.|Equal summary rates alone do not guarantee individual accuracy, clean criteria, privacy, or appeal rights.",
      chartAnswer: "80 − 30 = 50 yüzde puan mutlak farktır. '%50 daha fazla' ifadesi 30'un %50'si (+15 → %45) ile karıştırılacağı için bilimsel olarak yüzde puan (yp/pp) kullanılır.|80 − 30 is an absolute difference of 50 percentage points; '50% higher' would mean 45% instead of 80%.",
      openAnswers: [
        "Okul servis süresi hangi mahalleden gelindiğini dolaylı olarak ele veren bir proxy değişkeni olduğu için aynı önyargıyı taşımaya devam etti.|Commute time acted as an indirect proxy reconstructing neighbourhood and sustaining the bias.",
        "Görevle ilgisiz kişisel veriler veri sızıntısı ve mahremiyet riski doğurur ve konu dışı önyargılara kapı açar (veri minimizasyonu).|Task-irrelevant personal fields risk privacy breaches and invite unrelated bias (data minimisation)."
      ],
      transferAnswer: "Akıllı telefon/uygulamayı az kullanan mahalleler (yaşlı/düşük erişimli bölgeler) eksik temsil edilir. Çözüm: Yerinde saha incelemesi, muhtarlık/kâğıt başvurusu ve nüfus ihtiyacını da veri tabanına katmak.|Low-app areas get underrepresented. Fix: add field inspections, paper/offline channels, and demographic need indicators.",
      alternatives: [
        "3B Adalet Terazisi'nde Grup B payını %45–50 aralığına (örn. %46 → Δ5 yp) getirip dengelemeyi yazan örnekler de tam puandır.|Citing 3D Scale balancing at 45%–50% share (e.g., 46% → Δ5 pp) also receives full credit."
      ],
      partialCredit: "Proxy'yi kapatıp gizlilik veya insan incelemesini unutan öğrenciye 1.5/2 verin.|Award 1.5/2 if proxy is removed while privacy or human review is overlooked."
    },
    rubric: mkRubric(
      [
        "Veri önyargısını makine niyeti sanır; % ve yp farkını karıştırır.|Attributes bias to machine intent; confuses % with pp.",
        "Temsil eksikliğini tanımlar ama proxy değişkenini veya insan denetimini atlar.|Defines representation bias yet overlooks proxies or human review.",
        "Veri önyargısı, yp farkı, proxy sızıntısı, gizlilik ve insan denetimini doğru açıklar.|Accurately explains data bias, pp gaps, proxy leaks, privacy, and human review.",
        "Tek metrik eşitliğinin neden yetmediğini çok boyutlu etik çerçevede yorumlar.|Explains multi-dimensional fairness beyond equalising one summary rate."
      ],
      [
        "Yalnız bir ayarı değiştirir; burs komisyonunda 0 hataya ulaşmaz.|Tweaks only one control and fails to clear errors.",
        "Proxy'yi kapatır ama gizlilik veya insan denetimini eksik bırakır.|Removes proxy yet leaves privacy or human review unfinished.",
        "Proxy, gizlilik ve insan incelemesini birlikte düzeltip 0 hata & gerekçeli karara ulaşır.|Fixes proxy, privacy, and human review to reach 0 errors & reasoned ruling.",
        "3B Terazi (%45–50), Işık Adaleti, Proxy ve Burs Komisyonu deneylerinin tamamını eksiksiz yürütür.|Completes 3D Scale, Lighting, Proxy, and Scholarship trials systematically."
      ],
      [
        "Yüzde puan farkını veya haksız kabul / kaçırılan sayısını yanlış hesaplar.|Miscalculates pp gaps or error counts.",
        "Farkı hesaplar ancak iki hata türünü (A'da haksız kabul vs. B'de kaçırılan) ayırmaz.|Computes gap without distinguishing false admits vs. missed eligible students.",
        "50→20→0 yp ve 67 yp→0 yp dönüşümünü her iki hata türüyle doğru analiz eder.|Accurately analyses 50→20→0 pp and 67→0 pp alongside both error types.",
        "Yüzde puan hassasiyetiyle alt grup hatalarını tablo üzerinden tam raporlar.|Reports subgroup errors cleanly with exact percentage-point precision."
      ],
      [
        "'50–50 veri tüm sorunu çözer' veya 'bilgisayar tarafsızdır' iddiasını sürdürür.|Holds onto '50–50 fixes all' or 'computers are neutral'.",
        "Haksızlık olduğunu söyler ama proxy kanıtına bağlamaz.|Notes unfairness without linking it to proxy evidence.",
        "Dolaylı proxy etkisini ve sınırda vakalarda insan itirazını deneyle savunur.|Uses evidence to defend proxy removal and human appeal on borderline cases.",
        "Temsil, proxy, gizlilik ve hesap verebilirlik arasında tutarlı kanıt zinciri kurar.|Connects representation, proxies, privacy, and accountability coherently."
      ],
      [
        "Belediye park uygulamasındaki temsil eksikliğini fark edemez.|Misses selection bias in the city park app scenario.",
        "Sorunu fark eder ama somut çözüm önermez.|Spots the bias without proposing a concrete fix.",
        "Eksik temsil riskini tanımlar ve kapsayıcı çok kanallı veri çözümü önerir.|Identifies underrepresentation and proposes inclusive multi-channel data.",
        "Hastane/belediye gibi kritik alanlar için 4 sütunlu etik onay listesi tasarlar.|Designs a full 4-pillar ethics checklist for civic or healthcare AI."
      ]
    )
  };

  // LAB 11 — AKILLI SİSTEM MUCİDİ
  M[11] = {
    labIdx: 11,
    slug: "swarm",
    worksheet: {
      title: "Çalışma Kâğıdı · Akıllı Sistem Mucidi|Worksheet · Smart System Inventor",
      objective: "Boids sürü kurallarında uyum–güvenlik ayrımını, bütçe–pil kısıtlı kurtarma fiziğini ve 12 haftalık sistem tasarımını uygulamak.|Apply Boids harmony vs. safety, budget–battery rescue physics, and 12-week capstone system design.",
      problem: "Fırtınalı Eko-Ada'da 4 yardım noktasına ilaç ulaştırman gerekiyor. Toplam bütçen 12 kredi; 0 çarpışma ile pil bitmeden 4/4 teslimat yapabilecek filo mimarisini bul!|Deliver medicine to 4 Eco-Island beacons during a storm within a 12-credit budget, zero collisions, and before battery runs out!",
      prediction: "4 ayrı kurtarma aracının gidiş-dönüş süreleri 3, 6, 8 ve 11 dakika. Araç başı pil 4 dk'dan 12 dk'ya çıkarsa kaç güvenli sefer yapılabilir?|Four drones have round trips of 3, 6, 8, and 11 min. As battery per drone rises from 4 to 12 min, how many safe trips succeed?",
      steps: [
        "1) Aşama 3 Deney Rotası'nda pil süresini A=4 dk ve B=12 dk çalıştırıp güvenli sefer sayılarını yaz.|1) Run Phase 3 Inquiry Trail at battery A=4 min and B=12 min; log safe trips.",
        "2) 3B Sürü Kuralları'nda 30/80/80 ile 40/80/80 ayarlarında Sürü Uyumu ve Güvenlik durumunu karşılaştır.|2) In 3D Boids Rules, compare Swarm Harmony and Safety at 30/80/80 vs. 40/80/80.",
        "3) Aşama 4 'Fırtınada yardım uçuşu' uygulamasında bütçe ≤12 kredi koşuluyla en az 3 kombinasyon dene ve 4/4, 0 çarpışma çözümünü kaydet.|3) In Phase 4 'Relief flights in a storm', test ≥3 combinations within ≤12 credits and log the 4/4, 0-collision optimum."
      ],
      tableHeaders: ["Tasarım / Ayar|Design / Config", "Maliyet (/12)|Cost (/12)", "Ulaşılan (/4)|Reached (/4)", "Çarpışma|Collisions", "Süre / Durum|Steps / Status"],
      tableRows: [
        "Aşama 3 · Pil 4 dk vs. 12 dk|Phase 3 · Battery 4 vs. 12 min",
        "Aşama 4 · Tek Araç + Geniş + 55 Pil|Phase 4 · 1 Drone + Wide + 55 Bat",
        "Aşama 4 · 4 Araç + Geniş + 96 Pil|Phase 4 · 4 Drones + Wide + 96 Bat",
        "Aşama 4 · 4 Araç + Geniş + 40 Pil|Phase 4 · 4 Drones + Wide + 40 Bat",
        "Aşama 4 · 4 Araç + Geniş + 55 Pil|Phase 4 · 4 Drones + Wide + 55 Bat"
      ],
      abPrompt: "4 araç + Geniş sensör ile 96 adımlık pil neden kalkamadı, 40 adımlık pil neden yetmedi ve 55 adımlık pil neden tam dengeyi sağladı?|With 4 drones + Wide sensor, why didn't the 96-step battery launch, why did 40 fail, and why did 55 succeed?",
      chart: {
        title: "Araç Başına Pil Süresine Göre Güvenli Sefer Sayısı (Rotalar: 3, 6, 8, 11 dk)|Safe Trips Completed vs. Battery Duration (Round Trips: 3, 6, 8, 11 min)",
        unit: "sefer|trips",
        max: 4,
        bars: [{ lbl: "4 dk|4 min", val: 1 }, { lbl: "8 dk|8 min", val: 3 }, { lbl: "12 dk|12 min", val: 4 }],
        question: "Bir rota 9 dakika sürüyor, pil 10 dakika ama 2 dakika yedek zorunlu. Bu uçuş güvenli midir? Neden?|A route takes 9 min on a 10-min battery with a mandatory 2-min reserve. Is launching safe? Why?"
      },
      openQuestions: [
        "Boids'de 30/80/80 ayarında uyum yüksek görünmesine rağmen sistem neden güvenlik uyarısı verdi?|In Boids, why did 30/80/80 trigger a safety warning despite high alignment?",
        "12 Hafta Final tasarımında neden tek bir doğru yerine birden fazla (16 adet) geçerli sistem mimarisi vardır?|Why does the 12-Week Capstone allow multiple (16) valid architectures rather than one single answer?"
      ],
      transfer: "Okulun için akıllı geri dönüşüm ve enerji tasarruf sistemi tasarlıyorsun. 12 haftalık ilkelerle (veri, model, gizlilik, insan denetimi) 4 maddelik özet yaz.|Design a smart recycling & energy-saving system for your school using 4 principles from Weeks 1–12 (data, model, privacy, human oversight).",
      selfChecks: [
        "Boids'de Ayrılma, Hizalanma ve Birlik kurallarının sürü davranışını nasıl oluşturduğunu açıklayabiliyorum.|I can explain how Separation, Alignment, and Cohesion create swarm motion.",
        "Bütçe, pil, sensör ve görev paylaşımı arasındaki mühendislik ödünleşimini analiz edebiliyorum.|I can analyse budget, battery, sensor, and dispatch trade-offs.",
        "12 haftalık AI ilkelerini (veri, güvenlik, etik, insan denetimi) bir sistemde birleştirebiliyorum.|I can combine 12 weeks of AI principles (data, safety, ethics, oversight) in one system."
      ],
      exitTicket: "Çıkış Bileti: 'Yapay zekâ artık her kararımızda insanın yerini tamamen alabilir' iddiasına 12 haftalık kanıtlarınla bir cümlelik bilimsel yanıt yaz.|Exit Ticket: Give a one-sentence scientific response to 'AI can now replace humans in every decision' using evidence from Weeks 1–12."
    },
    answerKey: {
      expectedTable: [
        ["Aşama 3 · Pil 4 / 8 / 12 dk|Phase 3 · Battery 4 / 8 / 12 min", "1 / 4 → 3 / 4 → 4 / 4 güvenli sefer|1 / 4 → 3 / 4 → 4 / 4 safe trips"],
        ["Aşama 4 · Tek Araç (2) + Geniş (2) + 55 Pil (2)|Phase 4 · 1 Drone + Wide + 55 Bat", "6 / 12 kredi · Süre yetmez (< 4/4)|6 / 12 credits · Runs out of time (< 4/4)"],
        ["Aşama 4 · 4 Araç (8) + Geniş (2) + 96 Pil (4)|Phase 4 · 4 Drones + Wide + 96 Bat", "14 / 12 kredi → Bütçe aşıldı, uçuş başlamaz!|14 / 12 credits → Over budget, no launch!"],
        ["Aşama 4 · 4 Araç (8) + Geniş (2) + 40 Pil (0)|Phase 4 · 4 Drones + Wide + 40 Bat", "10 / 12 kredi · 40 adımda 4/4'e ulaşamaz|10 / 12 credits · Insufficient battery for 4/4"],
        ["Aşama 4 · 4 Araç (8) + Geniş (2) + 55 Pil (2)|Phase 4 · 4 Drones + Wide + 55 Bat", "12 / 12 kredi · 4/4 teslimat · 0 çarpışma · 53/55 adım ✓|12 / 12 credits · 4/4 rescued · 0 collisions · 53/55 steps ✓"]
      ],
      calculations: "Aşama 3: gidiş-dönüş ≤ pil (4→1, 8→3, 12→4). Aşama 4: `cost = fleet(2 veya 8) + sensor(0, 2, 2) + battery(0, 2, 4) ≤ 12`. Tek geçerli optimal çözüm: `fleet=1 (8) + sensor=2 Geniş (2) + battery=1 55-adım (2) = 12 kredi` → `simulateRescueMission` sonucu 4/4 fener, 53/55 adım, 0 çarpışma!|Phase 3 counts round trips ≤ battery (1, 3, 4). Phase 4 budget ≤ 12: `cost = fleet(2 or 8) + sensor(0, 2, 2) + battery(0, 2, 4)`. Optimal valid design: `fleet=1 (8) + wide sensor (2) + 55-step battery (2) = 12 credits` achieves 4/4 rescued in 53/55 steps with 0 collisions.",
      abAnswer: "96 adımlık pil 8+2+4=14 krediyle 12 kredi bütçeyi aştı; 40 adımlık pil 53 adım süren kurtarmaya yetmedi; 55 adımlık pil tam 12 krediyle 53 adımda 4/4 ve 0 çarpışma sağladı.|96 steps cost 14 > 12 credits; 40 steps fell short of the 53-step mission; 55 steps hit 12 credits exactly and finished 4/4 in 53 steps with 0 collisions.",
      chartAnswer: "Hayır; 9 + 2 = 11 dk gerekir, 10 dk pille yalnız 1 dk yedek kalır ve güvenlik sınırı ihlal edilir. Daha kısa rota seçilmelidir.|No; 9 + 2 = 11 min exceeds the 10-min battery, violating the mandatory 2-min reserve.",
      openAnswers: [
        "Ayrılma=30 güvenlik eşiğinin (35) altında kaldığı için çarpışma riski doğdu; uyum yüksek olsa da güvenlik ayrı denetlenir.|Separation=30 fell below the 35 safety floor, creating collision risk; harmony and safety are checked separately.",
        "Mühendislikte güvenlik, etik ve insan denetimini karşılayan birden fazla tasarım vardır; biri daha hassas, biri daha düşük maliyetli olabilir.|Multiple engineering designs satisfy safety, ethics, and oversight while balancing precision vs. cost differently."
      ],
      transferAnswer: "Dengeli/görmediği testli sensör sınıflandırıcı + yüz/kişisel veri toplamayan gizlilik + farklı sınıflarda adil test + öğrenci/öğretmen insan denetimi ve kapatma anahtarı.|Balanced unseen-tested sensor model + zero face/personal data + cross-room fair testing + human oversight and manual override.",
      alternatives: [
        "12 Hafta Final'deki 16 geçerli mimariden herhangi ikisini ödünleşimleriyle karşılaştıran öğrenci tam puan alır.|Comparing any two of the 16 passing Capstone architectures earns full credit."
      ],
      partialCredit: "12 kredilik çözümü bulup bütçe/pil ödünleşimini açıklamayana 1.5/2 verin.|Award 1.5/2 if the 12-credit config is found without explaining the budget–battery trade-off."
    },
    rubric: mkRubric(
      [
        "Sürü zekâsını merkezi lider komutu sanır; uyum ile güvenliği ayıramaz.|Assumes a central leader controls the swarm; conflates harmony with safety.",
        "Boids kurallarını sayar ama çarpışma/bütçe ödünleşimini eksik açıklar.|Names Boids rules yet loosely explains collision/budget trade-offs.",
        "Boids kuralları, paralel dayanıklılık, bütçe–pil kısıtı ve insan denetimini doğru açıklar.|Clearly explains Boids, parallel resilience, budget–battery limits, and human oversight.",
        "12 haftanın veri, algılama, öğrenme, güvenlik ve etik ilkelerini bütünsel sentezler.|Synthesises all 12 weeks (data, sensing, learning, safety, ethics) coherently."
      ],
      [
        "Bütçe veya sensör denemesi yapmadan rastgele seçim yapar.|Picks randomly without testing budget or sensors.",
        "Sensörü açar ama tek araç veya bütçe aşımını çözemez.|Turns on sensors yet fails to resolve solo time limit or budget cap.",
        "30/80/80 vs 40/80/80 farkını ve Aşama 4 12-kredi 4/4 kurtarma çözümünü bulur.|Verifies Boids safety rule and achieves the 12-credit 4/4, 0-collision rescue.",
        "Tüm kurtarma kısıtlarını ve 12 Hafta Final mimarisini kontrollü sınamayla optimize eder.|Optimises both budgeted rescue flights and the 12-Week Capstone systematically."
      ],
      [
        "Maliyet toplamını veya sefer/adım sayılarını yanlış hesaplar.|Miscalculates credit cost or safe trip/step counts.",
        "Bütçeyi hesaplar ama 53/55 adım güvenlik payını yorumlamaz.|Sums credits without interpreting the 53/55 step margin.",
        "1→3→4 sefer, 14>12 bütçe aşımı ve 53/55 adım sonucunu doğru analiz eder.|Accurately analyses 1→3→4 trips, 14>12 budget cap, and 53/55 completion.",
        "Sürü ölçeği (2 vs 14 drone) ve güvenlik rezervi (2 dk) ödünleşimlerini sayısal değerlendirir.|Quantitatively evaluates swarm scaling and 2-min reserve margins."
      ],
      [
        "Tek doğru tasarım olduğunu veya insan denetimine gerek olmadığını savunur.|Claims only one design exists or human oversight is unneeded.",
        "Başarılı tasarımı yazar ama neden diğerlerinin elendiğini açıklamaz.|States the passing design without explaining why alternatives failed.",
        "Bütçe, pil, çarpışma ve çoklu geçerli mimari gerekçelerini veriyle savunur.|Defends budget, battery, collision, and multi-solution trade-offs with data.",
        "12 haftalık hata örneklerini (sis, halüsinasyon, ödül hilesi, proxy) insan denetimine bağlar.|Links 12-week failure modes directly to the need for human oversight."
      ],
      [
        "Okul akıllı sistemi için yalnızca yüz tanıma gibi mahremiyet riskli öneri yazar.|Suggests privacy-invasive ideas like school-wide face recognition.",
        "Yalnızca sensör veya yalnız enerji fikri yazar; etik/gizlilik eksiktir.|Proposes sensing alone while omitting privacy and oversight.",
        "Veri, model, gizlilik ve insan denetimini içeren 4 maddelik okul projesi yazar.|Writes a 4-point smart school system covering data, model, privacy, and oversight.",
        "Ölçülebilir başarı metriği, hata inceleme süreci ve yedek güvenlik içeren final sistemi tasarlar.|Designs a complete capstone system with KPIs, audits, and failsafes."
      ]
    )
  };
})(typeof window !== "undefined" ? window : globalThis);
