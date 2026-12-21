/*
 * Kodera AI Lab — Phase 5A Teacher Curriculum Pack 3 (Labs 6, 7, 8)
 *   [6] Anlam Galaksisi (Meaning Galaxy / Unsupervised) — Week 2
 *   [7] Ses Dalgası & Müzik AI (Sound Wave & Music AI) — Week 5
 *   [8] Hayalden Görsele (Prompt to Visual 3D / Diffusion) — Week 8
 */
(function (root) {
  const T = (root.__KODERA_P5_TEACHER__ = root.__KODERA_P5_TEACHER__ || {});

  // ---------------------------------------------------------------------------
  // LAB 6 — ANLAM GALAKSİSİ (Meaning Galaxy · Week 2)
  // ---------------------------------------------------------------------------
  T[6] = {
    labIdx: 6,
    slug: "galaxy",
    week: 2,
    lesson: {
      title: "Anlam Galaksisi: Gözetimsiz Öğrenme, K-Means Kümeleme ve Aykırı Değerler|Meaning Galaxy: Unsupervised Learning, K-Means & Outliers",
      grade: "5–8",
      totalMin: 80,
      objectives: [
        "Gözetimsiz öğrenmede etiket olmadan benzerlik ve uzaklık temelli gruplama (K-Means) mantığını kavramak.|Understand unsupervised grouping (K-Means) using similarity and distance without labels.",
        "Farklı K değerlerini dirsek grafiği üzerinden karşılaştırıp küme sayısının tek mutlak cevap olmayabileceğini yorumlamak.|Compare different K values via an elbow chart and recognise there may not be one single 'true' K.",
        "Anlam vektörlerini (yakınlık/analoji) ve anomali radarıyla aykırı değer tespitini açıklamak.|Explain word-embedding proximity/analogies and anomaly/outlier detection."
      ],
      outcomes: [
        { id: "L6-O1", text: "Etiketli gözetimli öğrenme ile etiketsiz gözetimsiz kümeleme arasındaki farkı açıklar.|Distinguishes labelled supervised learning from unlabelled unsupervised clustering." },
        { id: "L6-O2", text: "K-Means küme merkezlerinin (mıknatısların) iterasyonlarla nasıl yerleştiğini ve K seçimini dirsek grafiğiyle yorumlar.|Explains K-Means centroid updates and evaluates K choices using an elbow chart." },
        { id: "L6-O3", text: "Anlam uzayında yakın konumların benzerliği temsil ettiğini ve bu ders haritasının öğretici bir gösterim olduğunu açıklar.|Explains spatial similarity in word space and notes the classroom map is a pre-built teaching demo." },
        { id: "L6-O4", text: "Aykırı değerleri (anomali) mesafe yarıçapıyla tespit eder ve yarıçap ödünleşimini değerlendirir.|Detects outliers via distance radius and evaluates false-alarm vs. missed-anomaly trade-offs." }
      ],
      prerequisites: [
        "İki nokta arasındaki uzaklığı karşılaştırma.|Comparing distances between two points.",
        "Gözetimli öğrenme (etiket) kavramı (Hafta 1).|Concept of labels in supervised learning (Week 1)."
      ],
      materials: [
        "Kodera AI Lab açık cihazlar (3B Anlam Galaksisi).|Student devices running Kodera AI Lab (3D Meaning Galaxy).",
        "A4 Anlam Galaksisi çalışma kâğıdı.|Printed A4 Meaning Galaxy worksheet."
      ],
      concepts: [
        "Gözetimsiz öğrenme|Unsupervised learning",
        "K-Means kümeleme|K-Means clustering",
        "Küme merkezi (Centroid)|Cluster centroid",
        "Dirsek grafiği (Elbow)|Elbow chart",
        "Kelime vektörü (Embedding)|Word embedding",
        "Aykırı değer (Anomali)|Outlier / Anomaly"
      ],
      methods: [
        "3B mıknatıs/kümeleme keşif laboratuvarı|3D centroid-magnet discovery lab",
        "İnsan vs. makine küme karşılaştırması|Human vs. machine cluster comparison",
        "Anomali yarıçap analizi ve tartışma|Outlier radius analysis & discussion"
      ],
      session1: [
        {
          min: 5,
          phase: "Dikkat Çekme & Günlük Hayat Problemi|Hook & Daily-Life Problem",
          teacher: "Kütüphaneye etiketsiz 200 kitap kolisi geldiğini anlatır: 'Hiç kategori etiketi yokken bu kitapları benzerliklerine göre raflara nasıl ayırırsın?'|Presents 200 unlabelled books arriving at a library: 'With zero labels, how would you group them onto shelves by similarity?'",
          student: "Sayfa sayısı, resim oranı, konu kelimeleri gibi özelliklerle kendiliğinden gruplama fikirleri önerir.|Suggests grouping naturally by page count, illustrations, or topic words."
        },
        {
          min: 5,
          phase: "Ön Bilgileri Etkinleştirme|Activating Prior Knowledge",
          teacher: "Hafta 1'deki etiketli robotla bu haftaki etiketsiz yıldız galaksisini karşılaştıran 3 ön bilgi sorusu yöneltir.|Uses 3 prior-knowledge prompts comparing Week 1's labelled robot with this week's unlabelled stars.",
          student: "Etiket olmadığında sistemin yalnızca uzaklığa (benzerliğe) bakabileceğini fark eder.|Realises that without labels the system relies on distance/similarity."
        },
        {
          min: 10,
          phase: "Kavram Öğretimi|Concept Instruction",
          teacher: "3B Anlam Galaksisi'nde K-Means'in iki tekrarlı adımını gösterir: (1) Her yıldız en yakın mıknatısa bağlanır, (2) Mıknatıs kendi yıldızlarının ortasına kayar.|Demonstrates K-Means's two repeating steps in 3D: (1) assign each star to nearest centroid, (2) move centroid to group mean.",
          student: "Adım adım küme merkezlerinin hareketini izleyip uzaklık kuralını açıklar.|Watches centroids shift step-by-step and explains the nearest-centroid rule."
        },
        {
          min: 15,
          phase: "Rehberli Simülasyon (Mıknatıs, K Avı, Anlam Uzayı)|Guided Simulation (Magnets, K-Hunt, Word Space)",
          teacher: "Öğrencilerin Doğru K Avı'nda K=2..6 değerlerini kendilerinin deneyip dirsek grafiğini oluşturmasını (doğru sayıyı önceden söylemeden!) ve Anlam Uzayı'nı keşfetmesini yönetir.|Guides students to test K=2..6 themselves to build the elbow chart (without spoiling K) and explore Word Space.",
          student: "Farklı K değerlerini çalıştırır, hatanın kırıldığı noktayı (dirseği) yorumlar ve 'Kral − Erkek + Kadın' vektör okunu inceler.|Runs multiple K values, interprets where error bends (elbow), and inspects the 'King − Man + Woman' arrow."
        },
        {
          min: 5,
          phase: "Ara Değerlendirme|Mid-Lesson Check",
          teacher: "'Her veri setinde tek ve kesin bir doğru K sayısı var mıdır?' ve 'Bu kelime konumları nasıl oluşturuldu?' sorularını yöneltir.|Checks: 'Does every dataset have one absolute true K?' and 'How were these classroom word positions created?'",
          student: "K seçiminin amaca bağlı olabileceğini ve ders haritasının öğretim amaçlı hazırlandığını belirtir.|Notes K depends on purpose and the classroom map is a pre-built educational demonstration."
        }
      ],
      session2: [
        {
          min: 5,
          phase: "Tekrar & Bağlantı Kurma|Review & Reconnect",
          teacher: "Kümeleme, dirsek grafiği ve anomali radarı (aykırı değer) arasındaki bağı özetler.|Recaps the link between clustering, elbow charts, and anomaly detection.",
          student: "Günlük hayattan bir anomali örneği verir (şüpheli banka harcaması, bozuk sensör).|Gives a real-world anomaly example (unusual bank charge, faulty sensor)."
        },
        {
          min: 10,
          phase: "Aşama 3 · Deney Rotası|Phase 3 · Inquiry Trail",
          teacher: "Anlam Galaksisi Deney Rotası'nı (1. raf merkezi 20; 2. merkez 40, 80, 120; kitaplar 15..75 sayfa) açtırır.|Opens the Galaxy Inquiry Trail (shelf 1 centre 20; shelf 2 centre 40, 80, 120; books 15..75 pages).",
          student: "İkinci merkez kaydıkça orta noktanın (30 → 50 → 70) kaydığını ve 1. raftaki kitap sayısının 2 → 4 → 6 olduğunu hesaplar.|Computes midpoint shifts (30 → 50 → 70) and shelf-1 counts (2 → 4 → 6)."
        },
        {
          min: 15,
          phase: "Aşama 4 · Uygulama (Kümelerini Kur)|Phase 4 · Hands-on (Build Your Own Clusters)",
          teacher: "Aşama 4 'Kümelerini kur' uygulamasında öğrencilerin yıldızları elle gruplamasını, aykırı yıldızı açıp kapatmasını ve K-Means sonucuyla çift-uyum oranını (etiket adından bağımsız!) karşılaştırmasını sağlar.|Runs Phase 4 'Build your own clusters': manual star grouping, toggling the outlier, and comparing pairwise agreement with K-Means.",
          student: "Yıldızları A/B/C/D harfleriyle gruplar, K=2, 3, 4 için K-Means ile uyum puanını karşılaştırır ve aykırı yıldızın etkisini inceler.|Groups stars with A/B/C/D, compares pairwise agreement for K=2, 3, 4, and inspects the outlier's effect."
        },
        {
          min: 5,
          phase: "Sonuçları Tartışma|Results Debrief",
          teacher: "Anomali radarında yarıçap çok geniş vs. çok dar seçildiğinde ne olduğunu tartışır.|Debriefs too-wide vs. too-narrow radius on the anomaly radar.",
          student: "Çok geniş yarıçapta gerçek anomalilerin kaçtığını, çok dar yarıçapta normal verilerin yanlış alarm verdiğini açıklar.|Explains wide radii miss true anomalies while tight radii trigger false alarms on normal points."
        },
        {
          min: 5,
          phase: "Çıkış Bileti & Kısa Test|Exit Ticket & Quick Check",
          teacher: "Çıkış bileti ve Kısa Test'i uygular.|Administers exit ticket and Quick Check.",
          student: "Etiketsiz 200 park ağacını gruplama planı yazar ve Kısa Test'i tamamlar.|Writes an unsupervised grouping plan for 200 park trees and completes Quick Check."
        }
      ],
      assessment: "Biçimlendirici: Aşama 3 orta nokta hesabı + Aşama 4 insan–makine küme karşılaştırması. Özetleyici: Kısa Test (12 soru) ve Anlam Galaksisi rubriği.|Formative: Phase 3 midpoint math + Phase 4 human-vs-KMeans clustering. Summative: 12-question Quick Check and Galaxy rubric.",
      differentiation: {
        support: "Aşama 3'te orta noktayı (20 + merkez2) / 2 formülüyle hesaplatıp 15..75 sayılarının hangilerinin bu sayıdan küçük olduğunu saydırın.|Have students compute midpoint = (20 + centre2)/2 and count book lengths below it.",
        core: "Dirsek grafiğinde K=2..6'nın tamamını deneyip Aşama 4'te aykırı yıldızı hem kapalı hem açık karşılaştırın.|Sweep K=2..6 for the elbow chart and compare Phase 4 with and without the outlier.",
        extension: "'Başlangıç tuzağı' sekmesinde rastgele başlangıç ile akıllı (K-Means++) başlangıcın aynı veride neden farklı sonuca ulaşabildiğini analiz ettirin.|Analyse in 'Start trap' why random init vs. K-Means++ yields different clusters on identical data."
      },
      closure: "Ana fikir: Gözetimsiz öğrenme etiketsiz veride gizli yapıları ve aykırı değerleri uzaklık üzerinden keşfeder; ancak 'en iyi K' her zaman verinin yapısına ve insanın amacına göre yorumlanır.|Key takeaway: Unsupervised learning discovers hidden structure and outliers via distance without labels, and choosing K always involves human purpose."
    },
    prep: {
      tech: [
        "3B WebGL destekli tarayıcı (3B yıldız galaksisi, vektör okları ve anomali radarı için).|WebGL-capable browser for the 3D star galaxy, vector arrows, and anomaly radar."
      ],
      tools: [
        "Öğrenci cihazları, projektör, A4 Anlam Galaksisi çalışma kâğıdı.|Student devices, projector, printed A4 Meaning Galaxy worksheet."
      ],
      checklist: [
        "Doğru K Avı'nda farklı K değerleriyle canlı dirsek grafiğinin oluştuğu doğrulandı.|Verified dynamic elbow plot generation across K values.",
        "Anlam Uzayı kelime okları ve Anomali Radarı test edildi.|Tested Word Space arrows and Anomaly Radar.",
        "Aşama 4 'Kümelerini kur' (aykırı değer açık/kapalı) kontrol edildi.|Verified Phase 4 'Build your own clusters' with outlier toggle."
      ],
      simulations: [
        "3B Anlam Galaksisi (Mıknatıs, K Avı, Anlam Uzayı, Anomali Radarı, Başlangıç Tuzağı)|3D Meaning Galaxy (Magnets, K Hunt, Word Space, Anomaly Radar, Start Trap)",
        "Aşama 3 Deney Rotası (Kitap rafları orta nokta hesabı)|Phase 3 Inquiry Trail (Book-shelf midpoint calculation)",
        "Aşama 4 Uygulaması: Kümelerini Kur (İnsan vs. K-Means çift-uyum)|Phase 4 Practice: Build Your Own Clusters (Human vs. K-Means pairwise agreement)"
      ],
      seating: "İkili masa düzeni; iki öğrencinin aynı yıldızları farklı K ile nasıl grupladığını karşılaştırmaya uygun.|Paired desks ideal for comparing how two people group the same stars.",
      grouping: {
        individual: "Her öğrenci Aşama 4'te yıldızları kendi sezgisince gruplar, sonra makineyle kıyaslar.|Each learner groups stars intuitively in Phase 4 before revealing K-Means.",
        group: "İki öğrenci farklı harf isimleri (A/B vs. C/D) kullandığında neden aynı kümeleme sayıldığını birlikte kontrol eder.|Pairs verify why renaming cluster letters (A/B vs C/D) still yields 100% agreement."
      },
      troubleshooting: [
        { issue: "Öğrenci 'A' ve 'B' harflerini K-Means'in tersiyle eşleştirdiği için hata yaptığını sanıyor.|Student thinks swapping A and B labels means disagreement.", fix: "Kümelemede harf isimleri keyfîdir; önemli olan hangi yıldızların aynı grupta buluştuğudur (Aşama 4 bunu çift-uyumla doğru ölçer).|In clustering, letter names are arbitrary; only co-membership matters (Phase 4 scores pairwise agreement cleanly)." }
      ],
      offline: "Bilgisayarsız 'Sınıf Yıldız Kümeleme': 10 öğrenciye birer sayı kartı verin (12, 15, 19, 48, 52, 55, 84, 88, 91 ve aykırı 140). 3 öğrenci 'mıknatıs' (merkez) olup rastgele birer sayı söylesin; her yıldız en yakın mıknatısın yanına geçsin, mıknatıslar gruplarının ortalamasını hesaplayıp güncellesin. 2 turda 3 kümenin nasıl kilitlendiğini ve 140'ın nasıl dışarıda kaldığını görün!|Unplugged 'Human K-Means': Give 10 students number cards (12,15,19, 48,52,55, 84,88,91, plus outlier 140) and have 3 'centroids' average their nearest members over 2 rounds."
    },
    questions: [
      {
        id: "L6-Q1", cat: "prior", bloom: "Hatırlama|Remember",
        step: "1. Ders · 5 dk Ön Bilgi|Session 1 · 5 min Prior Knowledge",
        q: "Gözetimsiz öğrenme ile gözetimli öğrenme arasındaki en belirgin fark nedir?|What is the clearest difference between unsupervised learning and supervised learning?",
        expected: "Gözetimli öğrenmede her verinin doğru sınıf etiketi önceden verilir; gözetimsiz öğrenmede hiç etiket yoktur, model benzerlik ve uzaklıklardan kendisi gruplar bulur.|Supervised learning uses pre-labelled examples; unsupervised learning has no labels and discovers groups from similarity/distance.",
        alternatives: ["Gözetimsiz öğrenmede önceden etiket bulunmaz.|Unsupervised learning starts without labels.", "Model kendi kendine yakın örnekleri kümeler.|The model clusters nearby points on its own."],
        incomplete: "Gözetimsiz öğrenmede bilgisayar tek başına çalışır.|The computer works alone.",
        prompt: "Hafta 1'de şişelere 'Plastik/Cam' yazdık; bu haftaki yıldızlarda öyle bir etiket var mı?|In Week 1 we typed 'Plastic/Glass'; do these stars come with labels?",
        pedagogy: "İki temel öğrenme türünü kesin olarak ayırır.|Cleanly separates supervised vs. unsupervised learning."
      },
      {
        id: "L6-Q2", cat: "prior", bloom: "Anlama|Understand",
        step: "1. Ders · 10 dk Kavram Öğretimi|Session 1 · 10 min Concept Instruction",
        q: "K-Means algoritmasındaki 'K' harfi neyi temsil eder?|What does the letter 'K' represent in the K-Means clustering algorithm?",
        expected: "Veriyi kaç adet kümeye (ve kaç adet küme merkezine / mıknatısa) ayırmak istediğimizi gösteren sayıdır.|The number of clusters (and centroids/magnets) we ask the algorithm to create.",
        alternatives: ["Oluşturulacak küme sayısıdır.|The chosen number of clusters.", "Kaç tane mıknatıs koyacağımızı belirler.|How many cluster centres we place."],
        incomplete: "Kelime sayısını gösterir.|It shows the word count.",
        prompt: "K=3 seçtiğinde 3B galakside kaç farklı renkli mıknatıs belirdi?|When you picked K=3, how many coloured magnets appeared in the 3D galaxy?",
        pedagogy: "Parametre K'nın anlamını görsel olarak sabitler.|Anchors the meaning of K visually."
      },
      {
        id: "L6-Q3", cat: "prior", bloom: "Anlama|Understand",
        step: "1. Ders · 5 dk Dikkat Çekme|Session 1 · 5 min Hook",
        q: "Bir müzik uygulaması, dinleyicileri yaş veya ülke etiketi olmadan yalnızca benzer şarkı zevklerine göre grupluyorsa bu hangi yöntemdir?|A music app groups listeners solely by similar listening habits with no age or country labels. Which learning method is this?",
        expected: "Gözetimsiz öğrenme / kümeleme; çünkü önceden tanımlı kategori etiketi olmadan dinleme benzerliğine göre gruplar oluşturuyor.|Unsupervised clustering—grouping listeners by listening similarity without pre-assigned category labels.",
        alternatives: ["Etiketsiz kümeleme (gözetimsiz öğrenme).|Unlabelled clustering (unsupervised learning).", "Benzerlik temelli gruplama.|Similarity-based grouping."],
        incomplete: "Pekiştirmeli öğrenmedir.|It is reinforcement learning.",
        prompt: "Uygulamaya önceden 'A grubu, B grubu' diye etiket verilmiş mi?|Were group labels provided in advance?",
        pedagogy: "Günlük dijital ürünlerde gözetimsiz öğrenmeyi tanımayı sağlar.|Connects unsupervised learning to everyday apps."
      },
      {
        id: "L6-Q4", cat: "explore", bloom: "Uygulama|Apply",
        step: "1. Ders · 15 dk Rehberli Simülasyon|Session 1 · 15 min Guided Simulation",
        q: "K-Means adımlarını çalıştırdığında bir küme merkezi (mıknatıs) her adımda nereye taşınır?|During K-Means iterations, where does each cluster centre (magnet) move on every update step?",
        expected: "Kendisine atanan yıldızların tam ağırlık merkezine (ortalama x, y, z koordinatına) kayar.|It moves to the exact mean position (average x, y, z coordinates) of the stars assigned to it.",
        alternatives: ["Grubundaki noktaların ortalamasına gider.|It moves to the average of its assigned points.", "Kümesinin tam ortasına yerleşir.|It shifts to the centre of its cluster."],
        incomplete: "Rastgele başka bir yere zıplar.|It jumps somewhere random.",
        prompt: "K-Means'teki 'Means' sözcüğü İngilizcede 'ortalamalar' demektir; mıknatıs neyin ortalamasına gidiyor?|'Means' stands for averages—what average does each magnet move to?",
        pedagogy: "K-Means adının etimolojisini algoritma adımıyla birleştirir.|Links the name 'K-Means' directly to the mean update step."
      },
      {
        id: "L6-Q5", cat: "explore", bloom: "Uygulama|Apply",
        step: "1. Ders · 15 dk Rehberli Simülasyon|Session 1 · 15 min Guided Simulation",
        q: "Doğru K Avı'nda K=2, 3, 4, 5, 6 değerlerini denediğinde hata (küme içi uzaklık) grafiğinde nasıl bir şekil gördün?|When you tested K = 2, 3, 4, 5, 6 in K Hunt, what shape appeared on the within-cluster error chart?",
        expected: "K büyüdükçe hata başta hızla düştü, belirli bir K'dan sonra düşüş çok yavaşlayıp yataylaştı (dirsek şekli oluştu).|As K grew, error dropped sharply at first, then flattened out after a bend (forming an elbow).",
        alternatives: ["Hata hep azaldı ama bir noktadan sonra çok az kazanç sağladı.|Error kept dropping, but gains became tiny past the bend.", "Koltuk/dirsek gibi kırılan bir eğri çıktı.|It formed a bent elbow curve."],
        incomplete: "K büyüdükçe hata sürekli arttı.|Error increased as K grew.",
        prompt: "K=6 olduğunda hata K=4'e göre ne kadar azaldı? Çok büyük bir fark mıydı?|How much did error drop from K=4 to K=6—a huge leap or tiny change?",
        pedagogy: "Dirsek (elbow) yönteminin 'azalan getiri' mantığını sezdirir.|Builds intuition for diminishing returns in the elbow method."
      },
      {
        id: "L6-Q6", cat: "explore", bloom: "Uygulama|Apply",
        step: "2. Ders · 15 dk Aşama 4 Uygulama|Session 2 · 15 min Phase 4 Practice",
        q: "Aşama 4 'Kümelerini kur' uygulamasında aykırı yıldızı ([9, 87]) açtığında küme merkezleri nasıl etkilendi?|In Phase 4 'Build your own clusters', how did enabling the distant outlier star ([9, 87]) affect clustering?",
        expected: "Uzak köşedeki aykırı yıldız en yakın küme merkezini kendine doğru çekti veya K artırıldığında tek başına ayrı bir küçük küme oluşturmaya çalıştı.|The distant outlier pulled the nearest centroid toward itself, or formed a tiny cluster when K increased.",
        alternatives: ["Mıknatıs normal yıldızlardan hafifçe uzaklaştı.|A centroid got dragged away from normal stars.", "Çift sayısı 36'dan 45'e çıktı ve gruplama zorlaştı.|Pair count grew from 36 to 45 and grouping shifted."],
        incomplete: "Aykırı yıldız hiçbir şeyi değiştirmedi.|The outlier changed nothing.",
        prompt: "Aykırı yıldız kapalıyken ve açıkken K=3 merkezlerinin yerini karşılaştır.|Compare K=3 clusters with the outlier off vs. on.",
        pedagogy: "K-Means'in aykırı değerlere (outliers) duyarlılığını deneyle öğretir.|Demonstrates K-Means sensitivity to outliers."
      },
      {
        id: "L6-Q7", cat: "analyze", bloom: "Analiz|Analyze",
        step: "2. Ders · 10 dk Deney Rotası|Session 2 · 10 min Inquiry Trail",
        q: "Deney Rotası'nda 1. raf merkezi 20 iken 2. raf merkezi 40'tan 120'ye çekilince 1. raftaki kitap sayısı 2'den 6'ya çıktı. Kitapların sayfa sayıları mı değişti?|In the Inquiry Trail, moving shelf 2's centre from 40 to 120 shifted shelf 1's book count from 2 to 6. Did the books' page counts change?",
        expected: "Hayır; kitaplar hep 15, 25, 35, 45, 55, 65, 75 sayfa kaldı. Yalnızca iki merkez arasındaki orta nokta (30'dan 70'e) kaydığı için daha çok kitap 1. rafa yakın düştü.|No; book lengths stayed 15..75. Moving centre 2 shifted the midpoint from 30 to 70, placing more books closer to shelf 1.",
        alternatives: ["Sadece orta sınır kaydı, veriler sabit kaldı.|Only the boundary moved; data stayed fixed.", "İkinci merkez uzaklaşınca 1. merkez daha geniş alanı kapsadı.|As centre 2 moved away, centre 1 captured a wider range."],
        incomplete: "Kitaplar kısaldı.|The books became shorter.",
        prompt: "20 ile 120'nin tam ortası kaçtır? 75 sayfalık kitap hariç hepsi 70'ten küçük mü?|What is halfway between 20 and 120? Are all books except 75 below 70?",
        pedagogy: "Voronoi sınırının (orta nokta) merkezlere göre nasıl kaydığını somutlaştırır.|Makes Voronoi decision boundaries intuitive."
      },
      {
        id: "L6-Q8", cat: "analyze", bloom: "Analiz|Analyze",
        step: "1. Ders · 15 dk Rehberli Simülasyon|Session 1 · 15 min Guided Simulation",
        q: "Aynı veri seti ve aynı K ile iki farklı K-Means denemesi neden bazen farklı kümeler üretebilir?|Why can two K-Means runs on the exact same dataset with the same K sometimes produce different clusters?",
        expected: "Mıknatısların ilk yerleştirildiği rastgele başlangıç konumları farklıysa algoritma farklı yerel çözümlere (başlangıç tuzağına) takılabilir.|Different random starting positions for centroids can lead K-Means into different local solutions (initialisation trap).",
        alternatives: ["Rastgele başlangıç noktaları sonucu etkileyebilir.|Random initial seeds can change the final grouping.", "K-Means++ gibi akıllı başlangıç bu riski azaltır.|Smart initialisation (K-Means++) reduces this risk."],
        incomplete: "Algoritma her seferinde veriyi değiştiriyor.|The algorithm alters the data each time.",
        prompt: "'Başlangıç tuzağı' sekmesinde Rastgele ve Akıllı başlangıcı karşılaştırdığında ne gördün?|What happened in 'Start trap' when comparing Random vs. Smart init?",
        pedagogy: "Başlangıç duyarlılığını (initialisation sensitivity) açıklar.|Explains initialisation sensitivity in K-Means."
      },
      {
        id: "L6-Q9", cat: "analyze", bloom: "Değerlendirme|Evaluate",
        step: "1. Ders · 5 dk Ara Değerlendirme|Session 1 · 5 min Mid-Check",
        q: "Bir arkadaşın 'Her veri setinde tek ve mutlak bir doğru K vardır' diyor. Bu düşüncedeki eksiklik nedir?|A friend says, 'Every dataset has one single absolute true K.' What is missing from that view?",
        expected: "Gerçek verilerde kümeler iç içe geçebilir veya ihtiyaca göre (ör. öğrencileri 2 geniş gruba ya da 5 alt gruba ayırmak) birden fazla anlamlı K değeri seçilebilir.|In real data clusters can overlap or nest, so different K values can be equally valid depending on the goal (coarse vs. fine groups).",
        alternatives: ["K seçimi verinin yapısına ve problemi nasıl kullanacağımıza bağlıdır.|Choosing K depends on both data structure and our purpose.", "Dirsek grafiği yol gösterir ama tek mutlak kural değildir.|An elbow chart guides us, not an absolute law."],
        incomplete: "Her zaman K=4 doğrudur.|K=4 is always the right answer.",
        prompt: "Kütüphanedeki kitapları 2 genel rafa (Roman / Bilim) ayırmak da, 6 alt rafa ayırmak da mantıklı olabilir mi?|Could grouping library books into 2 broad shelves OR 6 detailed shelves both make sense?",
        pedagogy: "Aşama 1'de özellikle vurgulanan 'tek mutlak K' yanılgısını giderir.|Addresses the 'one absolute K' misconception directly."
      },
      {
        id: "L6-Q10", cat: "transfer", bloom: "Uygulama|Apply",
        step: "2. Ders · 5 dk Tartışma|Session 2 · 5 min Debrief",
        q: "Bir banka, müşterinin alışılmış harcamalarından çok uzak gece yarısı yurt dışı işlemini şüpheli işaretliyor. Bu hangi AI yöntemidir ve koruma yarıçapı çok geniş seçilirse ne olur?|A bank flags a midnight overseas purchase far from a customer's usual spending. What method is this, and what fails if the normal radius is too wide?",
        expected: "Anomali (aykırı değer) tespitidir. Yarıçap çok geniş seçilirse gerçek dolandırıcılık işlemleri 'normal' alan içinde kalıp kaçırılır.|Anomaly/outlier detection. If the normal radius is too wide, fraudulent transactions fall inside it and get missed.",
        alternatives: ["Aykırı değer tespiti; geniş yarıçap gerçek sahteciliği kaçırır.|Outlier detection; wide radius misses real fraud.", "Anomali radarı mantığı; yarıçapı ne aşırı dar ne aşırı geniş seçmek gerekir.|Anomaly radar logic; radius must balance misses vs. false alarms."],
        incomplete: "Sınıflandırmadır; yarıçap büyüdükçe daha güvenli olur.|Classification; bigger radius is always safer.",
        prompt: "Anomali radarında küreyi dev gibi büyüttüğünde uzaktaki kırmızı yıldızlar hâlâ yakalandı mı?|When you enlarged the sphere on the Anomaly Radar, were the distant red stars still caught?",
        pedagogy: "Anomali radarı deneyini gerçek finans güvenliğine taşır.|Connects the Anomaly Radar directly to fraud detection."
      },
      {
        id: "L6-Q11", cat: "transfer", bloom: "Değerlendirme|Evaluate",
        step: "1. Ders · 15 dk Rehberli Simülasyon|Session 1 · 15 min Guided Simulation",
        q: "Anlam uzayında 'Kral − Erkek + Kadın ≈ Kraliçe' işlemini gördük. Gerçek yapay zekâ sistemleri bu kelime konumlarını nereden elde eder ve bu ders demosuyla farkı nedir?|We saw 'King − Man + Woman ≈ Queen' in Word Space. Where do real AI models learn these positions, and how does this classroom demo differ?",
        expected: "Gerçek sistemler milyarlarca metindeki kelime birlikteliklerinden yüzlerce boyutlu vektörler öğrenir; bu ders demosu kavramı 3B'de göstermek için önceden hazırlanmış basitleştirilmiş bir haritadır.|Real systems learn high-dimensional vectors from billions of texts; this classroom demo uses pre-built 3D positions to illustrate the geometry.",
        alternatives: ["Gerçek modeller büyük metinlerden öğrenir; buradaki 3B harita öğretici bir örnektir.|Real embeddings are learned from massive corpora; this 3D map is an educational demo.", "Boyut sayısı ve öğrenme süreci gerçeğinde çok daha büyüktür.|Real models have hundreds of dimensions trained on huge text."],
        incomplete: "Sözlükteki alfabetik sıraya göre diziliyor.|They are sorted alphabetically from a dictionary.",
        prompt: "Kedi ve Köpek alfabetik olarak yakın mı, yoksa anlam olarak mı yakın?|Are Cat and Dog close alphabetically, or close in meaning?",
        pedagogy: "Kelime vektörlerinin gerçek kökeni ile öğretici 3B demo arasındaki farkı netleştirir.|Clarifies real learned embeddings vs. the 3D classroom demo."
      },
      {
        id: "L6-Q12", cat: "transfer", bloom: "Yaratma|Create",
        step: "2. Ders · 5 dk Çıkış Bileti|Session 2 · 5 min Exit Ticket",
        q: "Bir doğa parkındaki 200 ağacı hiç tür etiketi olmadan yaprak boyu ve gövde kalınlığına göre gruplamak istiyorsun. Adım adım nasıl bir plan yaparsın?|You want to group 200 unlabelled park trees by leaf length and trunk width. Outline your step-by-step plan.",
        expected: "1) Her ağacın yaprak boyu ve gövde kalınlığını ölçüp sayısal tabloya yazarım, 2) K=2..6 deneyip dirsek grafiğini ve uzman yorumunu inceleyerek anlamlı K seçerim, 3) Tüm kümelerden çok uzakta kalan nadir/hasta ağaçları aykırı değer olarak ayrı incelerim.|1) Measure leaf length and trunk width numerically, 2) Sweep K=2..6 with an elbow chart and domain review, 3) Inspect distant outliers separately as rare or diseased trees.",
        alternatives: ["Ölçüm topla → K-Means ile farklı K'ları dene → dirseği ve aykırı ağaçları incele.|Measure features → test multiple K with K-Means → check elbow and outliers.", "Özellikleri sayısallaştırıp akıllı başlangıçla K-Means çalıştırır, sonuçları botanikçiyle doğrularım.|Digitise features, run K-Means++ across K values, and validate with a botanist."],
        incomplete: "Hepsine rastgele K=10 verip bitiririm.|Just pick K=10 randomly and finish.",
        prompt: "Ölçümlerde bir ağacın gövdesi diğerlerinin 5 katı çıkarsa onu normal kümenin içine mi sıkıştırırsın, ayrı mı incelersin?|If one tree is 5× thicker than all others, should you force it into a group or inspect it as an outlier?",
        pedagogy: "Gözetimsiz öğrenme + dirsek + anomali iş akışını gerçek bilim projesine aktarır.|Transfers full unsupervised workflow to a real science task."
      }
    ],
    misconceptions: [
      {
        id: "L6-M1",
        belief: "Her veri kümesinde tek ve mutlak bir doğru küme sayısı (K) vardır.|Every dataset has one single absolute 'correct' K.",
        cause: "Okul problemlerindeki tek doğru cevap alışkanlığı.|Habit of expecting one unique numerical answer.",
        truth: "Kümeleme keşif amaçlıdır; dirsek grafiği ve kullanım amacı doğrultusunda birden fazla K savunulabilir.|Clustering is exploratory; multiple K choices can be reasonable depending on elbow structure and goal.",
        probe: "200 şarkıyı 3 geniş türe ayırmak mı doğru, 8 alt türe ayırmak mı?|Is grouping 200 songs into 3 broad genres or 8 sub-genres 'more right'?",
        fix: "Doğru K Avı ve Aşama 4'te K=2, 3, 4 sonuçlarını yan yana inceleyip her birinin neyi özetlediğini tartışın.|Compare K=2, 3, 4 side-by-side in K Hunt and Phase 4."
      },
      {
        id: "L6-M2",
        belief: "Küme harfleri (A, B, C) sabit anlam taşır; harfler yer değiştirirse sonuç yanlıştır.|Cluster letters (A, B, C) have fixed meanings; swapping them means a wrong answer.",
        cause: "Kümelemeyi sabit sınıf etiketli gözetimli sınıflandırmayla karıştırma.|Confusing clustering with labelled classification.",
        truth: "Gözetimsiz kümelemede etiket isimleri keyfîdir; önemli olan aynı noktaların bir arada gruplanmasıdır.|Cluster labels are arbitrary; only which points belong together matters.",
        probe: "Senin 'A' dediğin gruba bilgisayar 'B' dediyse ama içindeki yıldızlar birebir aynıysa sonuç farklı mıdır?|If your 'A' holds the exact same stars as the computer's 'B', are the clusters different?",
        fix: "Aşama 4 'Kümelerini kur' uygulamasında harfleri kaydırarak çift-uyum oranının %100 kaldığını gözlemleyin.|Relabel clusters in Phase 4 and confirm pairwise agreement stays 100%."
      },
      {
        id: "L6-M3",
        belief: "K-Means her zaman tüm noktaları mükemmel gruplar, başlangıç noktası fark etmez.|K-Means always finds the optimal grouping regardless of starting positions.",
        cause: "Algoritmanın her çalıştırmada tek deterministik çözüm bulduğunu sanma.|Assuming one unique global convergence.",
        truth: "Kötü rastgele başlangıç konumları merkezleri yanlış bölgelere sıkıştırabilir; akıllı başlangıç (K-Means++) ve çoklu deneme gerekir.|Poor random seeds can trap centroids locally; smart init (K-Means++) and multiple runs help.",
        probe: "Başlangıç tuzağı deneyinde rastgele başlangıç neden iki kümeyi birleştirip bir kümeyi ikiye böldü?|Why did random init merge two clusters and split one in 'Start trap'?",
        fix: "Anlam Galaksisi 'Başlangıç tuzağı' sekmesinde Rastgele vs. Akıllı başlangıcı karşılaştırın.|Compare Random vs. Smart init in the 'Start trap' tab."
      },
      {
        id: "L6-M4",
        belief: "Aykırı değerler (anomaliler) her zaman silinmesi gereken önemsiz hatalardır.|Outliers are always meaningless mistakes to delete.",
        cause: "Gürültü ile önemli istisnayı karıştırma.|Conflating measurement noise with critical rare events.",
        truth: "Bazen aykırı değer bir ölçüm hatasıdır, bazen de dolandırıcılık, nadir hastalık veya bozuk sensör gibi en kritik bulgudur.|Sometimes an outlier is a typo, but often it is the most important signal—fraud, rare disease, or sensor failure.",
        probe: "Hastanede kalp ritmi verisindeki tek bir aykırı sıçrama silinmeli mi, yoksa hemen incelenmeli mi?|Should a single outlier spike in a heart-rate monitor be deleted or investigated immediately?",
        fix: "Anomali Radarı sekmesinde aykırı yıldızları yakalayıp hangi gerçek vakalara karşılık geldiğini konuşun.|Use the Anomaly Radar tab and link outliers to real monitoring cases."
      },
      {
        id: "L6-M5",
        belief: "Anlam uzayındaki 3B kelime konumları kelimenin sözlük tanımından otomatik kopyalanır.|3D word positions come directly from dictionary definitions.",
        cause: "Vektör uzayının bağlamsal istatistiklerden öğrenildiğini bilmeme.|Not knowing embeddings are learned from usage context.",
        truth: "Gerçek dil sistemlerinde vektörler kelimelerin metinlerde hangi komşularla sık geçtiğinden öğrenilir; bu dersteki 3B harita kavramı göstermek için önceden oluşturulmuş bir örnektir.|Real embeddings are learned from co-occurrence in huge text; this lab's 3D map is a pre-positioned educational model.",
        probe: "'Kral' ve 'Kraliçe' benzer cümlelerde benzer sözcüklerle geçtiği için mi yakın düşer?|Do 'King' and 'Queen' land nearby because they appear in similar sentence contexts?",
        fix: "Anlam Uzayı bilgi çubuğundaki ders demosu açıklamasını ve yakın komşu yüzdelerini inceleyin.|Inspect the nearest-neighbour list and teaching-model note in Word Space."
      }
    ]
  };

  // ---------------------------------------------------------------------------
  // LAB 7 — SES DALGASI & MÜZİK AI (Sound Wave & Music AI · Week 5)
  // ---------------------------------------------------------------------------
  T[7] = {
    labIdx: 7,
    slug: "sound",
    week: 5,
    lesson: {
      title: "Ses Dalgası & Müzik AI: Frekans, Gürültü, Görmediği Test Sesleri ve Markov Melodisi|Sound Wave & Music AI: Frequency, Noise, Held-Out Tests & Markov Music",
      grade: "5–8",
      totalMin: 80,
      objectives: [
        "Sesin 3B spektrogramda zaman, frekans (pes–tiz) ve genlik olarak nasıl temsil edildiğini açıklamak.|Explain how sound is represented as time, frequency (low–high pitch), and amplitude on a 3D spectrogram.",
        "Görmediği ses varyasyonlarında arka plan gürültüsünün komut sınıflandırma doğruluğunu ve güvenini nasıl etkilediğini ölçmek.|Measure how background noise affects accuracy and confidence on unseen voice-command clips.",
        "Bant-geçişli gürültü filtresinin sınırlarını, Markov bestecisinin olasılık mantığını ve ses klonlama güvenliğini değerlendirmek.|Evaluate band-pass filtering trade-offs, Markov probability music, and voice-cloning safety."
      ],
      outcomes: [
        { id: "L7-O1", text: "3B spektrogramda pes ve tiz seslerin frekans sütunlarını ve bant-geçişli filtrenin etkisini yorumlar.|Interprets low vs. high frequency bands on a 3D spectrogram and band-pass filter effects." },
        { id: "L7-O2", text: "Ses sınıflandırıcısında eğitim örüntüleri ile görmediği 6 test örneğini ayırarak gürültü etkisini ölçer.|Separates training patterns from 6 unseen test clips to measure noise impact." },
        { id: "L7-O3", text: "Tek bir test kaydındaki model güven puanı ile 6 örneklik toplu test doğruluğunu ayrı değerlendirir.|Separates single-clip model confidence from batch test accuracy across 6 unseen clips." },
        { id: "L7-O4", text: "Markov AI bestecisinin duygu yerine geçiş olasılığı kullandığını açıklar ve ses klonlama dolandırıcılığına karşı güvenli adım belirler.|Explains Markov transition probabilities (not emotion) and safe responses to voice-cloning scams." }
      ],
      prerequisites: [
        "Temel frekans/ton (kalın pes – ince tiz) algısı.|Basic pitch sense (low bass vs. high treble).",
        "Eğitim–test ayrımı ve güven vs. doğruluk farkı (Hafta 1).|Train/test split and confidence vs. accuracy (Week 1)."
      ],
      materials: [
        "Kodera AI Lab açık cihazlar (Web Audio sentetik tonlar; mikrofon veya kişisel ses kaydı gerekmez!).|Student devices running Kodera AI Lab (synthetic Web Audio tones—no microphone or personal voice recording needed!).",
        "Kulaklık (tercihen) veya kısık hoparlör + A4 Ses Dalgası çalışma kâğıdı.|Headphones (optional) or low speakers + printed A4 Sound Wave worksheet."
      ],
      concepts: [
        "Frekans (Pes–Tiz)|Frequency (Pitch)",
        "Spektrogram|Spectrogram",
        "Bant-geçişli filtre|Band-pass filter",
        "Görmediği test kaydı|Held-out test clip",
        "Markov Zinciri|Markov Chain",
        "Ses klonlama güvenliği|Voice-cloning safety"
      ],
      methods: [
        "3B spektrogram görsel–işitsel keşfi|3D audio-visual spectrogram discovery",
        "Temiz vs. parazitli A/B ses deneyi|Clean vs. noisy A/B audio experiment",
        "Güvenlik vaka tartışması|Voice-safety case discussion"
      ],
      session1: [
        {
          min: 5,
          phase: "Dikkat Çekme & Günlük Hayat Problemi|Hook & Daily-Life Problem",
          teacher: "'Sesli asistan sessiz odada seni hemen anlarken kalabalık okul koridorunda neden yanlış komut açar?' sorusuyla dersi başlatır.|Opens with: 'Why does a voice assistant understand you in a quiet room yet mishear commands in a noisy hallway?'",
          student: "Kalabalıkta komut sesinin başka seslerle (gürültüyle) karıştığını kendi deneyimlerinden örneklendirir.|Relates personal experiences of background noise masking speech."
        },
        {
          min: 5,
          phase: "Ön Bilgileri Etkinleştirme|Activating Prior Knowledge",
          teacher: "Bas davul ile kuş cıvıltısı farkını ve kişisel ses kaydı toplamadan sentetik tonlarla çalışmanın gizlilik önemini sorar.|Asks about bass drum vs. bird chirp and why practicing with synthetic tones protects student voice privacy.",
          student: "Kalın (pes) ve ince (tiz) ses örnekleri verir; sesin kişisel biyometrik veri olabileceğini fark eder.|Gives low/high pitch examples and recognises voice as personal biometric data."
        },
        {
          min: 10,
          phase: "Kavram Öğretimi|Concept Instruction",
          teacher: "3B Spektrogram Dağları'nda solun düşük frekans (pes), sağın yüksek frekans (tiz), yüksekliğin ise ses şiddeti olduğunu gösterir.|Demonstrates on the 3D Spectrogram that left = low pitch, right = high pitch, and height = amplitude.",
          student: "Bas davul, piyano, flüt ve kuş seslerinde 3B dağın hangi sütunlarının yükseldiğini eşleştirir.|Matches bass drum, piano, flute, and bird chirp to low/mid/high 3D columns."
        },
        {
          min: 15,
          phase: "Rehberli Simülasyon (Komut & Gürültü Filtresi)|Guided Simulation (Voice Cmd & Denoise)",
          teacher: "Öğrencilerin Komut Dinle sekmesinde 6 görmediği test kaydında gürültüyü 0.06'dan 0.58'e çıkararak doğruluğun ve güvenin değişimini ölçmesini ve Gürültü Sil sekmesinde bant-geçişli filtreyi ayarlamasını yönetir.|Guides students to raise noise from 0.06 to 0.58 across the 6 unseen clips and tune the band-pass filter in Denoise.",
          student: "Sessizde 6/6 (%100) olan doğruluğun yoğun gürültüde nasıl düştüğünü kaydeder; alt kesimi aşırı yükseltmenin asıl sesi de sildiğini gözlemler.|Logs accuracy dropping from 6/6 (100%) in quiet to lower scores in noise, and sees overly tight filtering erase real speech."
        },
        {
          min: 5,
          phase: "Ara Değerlendirme|Mid-Lesson Check",
          teacher: "AI Besteci sekmesinde Markov geçiş olasılıklarını gösterip 'Model mutlu hissettiği için mi neşeli melodi yazdı?' diye sorar.|Shows Markov note transitions in AI Composer and asks if the model feels happy when writing cheerful tunes.",
          student: "Modelin duygu değil, seçilen stildeki nota geçiş olasılıklarını kullandığını açıklar.|Explains the model uses note transition probabilities, not emotions."
        }
      ],
      session2: [
        {
          min: 5,
          phase: "Tekrar & Bağlantı Kurma|Review & Reconnect",
          teacher: "Frekans, görmediği test seti ve güven vs. doğruluk farkını kısaca özetler.|Reviews frequency, unseen test clips, and confidence vs. accuracy.",
          student: "Başla (sol), Dur (orta), Zıpla (sağ) bant örüntülerini hatırlar.|Recalls band peaks for Start (left), Stop (middle), and Jump (right)."
        },
        {
          min: 10,
          phase: "Aşama 3 · Deney Rotası|Phase 3 · Inquiry Trail",
          teacher: "Ses Dalgası Deney Rotası'nı (sinyaller 3, 4, 6, 7, 9; gürültü düzeyi 2, 5, 8) açtırır.|Opens the Sound Inquiry Trail (signals 3, 4, 6, 7, 9; noise levels 2, 5, 8).",
          student: "Gürültü 2 → 5 komut, 5 → 3 komut, 8 → 1 komut duyulduğunu hesaplar ve zayıf seslerin maskelendiğini kanıtlar.|Computes audible commands (5 → 3 → 1) and proves noise masks weaker signals."
        },
        {
          min: 15,
          phase: "Aşama 4 · Uygulama (Parazitin Ardındaki Komut)|Phase 4 · Hands-on (A Signal in the Noise)",
          teacher: "Aşama 4 'Parazitin ardındaki komut' uygulamasında öğrencilerin 6 yeni test örneğini temiz ve parazitli hâliyle dinleyip/inceleyip (sessiz modda çubuklarla!) komut tahmini yapmasını ve güven ile toplu doğruluğu kıyaslamasını yönetir.|Runs Phase 4 'A signal in the noise': comparing clean vs. noisy spectra across 6 unseen clips and tracking single-item confidence vs. batch accuracy.",
          student: "Frekans çubuklarını karşılaştırarak doğru komutu bulur; paraziti %0 → %60 → %100 değiştirerek güven ve 6'lı doğruluk arasındaki farkı tabloya yazar.|Identifies the command from spectrum bars and logs confidence vs. 6-clip accuracy at 0%, 60%, and 100% noise."
        },
        {
          min: 5,
          phase: "Sonuçları Tartışma (Ses Klonlama Güvenliği)|Results Debrief (Voice Clone Safety)",
          teacher: "Ses Klonu sekmesindeki 'Acil para gönder' vakasını tartışmaya açar: tanıdık ses tonu duymak güvenmek için yeterli mi?|Debriefs the 'Send money now' voice-clone case: is recognising a familiar voice enough to trust an urgent request?",
          student: "Telefonu kapatıp kişiyi kendi kayıtlı numarasından veya aile parolasıyla geri doğrulama kuralını belirler.|Formulates the call-back / family-codeword verification habit."
        },
        {
          min: 5,
          phase: "Çıkış Bileti & Kısa Test|Exit Ticket & Quick Check",
          teacher: "Çıkış bileti ve Kısa Test'i uygular.|Administers exit ticket and Quick Check.",
          student: "Ormanda kuş ötüşünü rüzgâr gürültüsünden ayırma stratejisini yazar ve Kısa Test'i çözer.|Writes a strategy to isolate bird calls from wind noise and completes Quick Check."
        }
      ],
      assessment: "Biçimlendirici: Aşama 3 maskeleme hesabı + Aşama 4 temiz/parazitli komut ayrımı. Özetleyici: Kısa Test (12 soru) ve Ses Dalgası rubriği.|Formative: Phase 3 masking count + Phase 4 unseen clip classification. Summative: 12-question Quick Check and Sound rubric.",
      differentiation: {
        support: "Sesi açamayan veya işitsel destek isteyen öğrenciler doğrudan 12 çubuklu görsel spektrogram tepe konumlarına (sol=Başla, orta=Dur, sağ=Zıpla) bakarak etkinliği %100 tamamlayabilir.|Learners without audio can complete 100% of the lab visually using peak bar positions (left=Start, mid=Stop, right=Jump).",
        core: "6 yeni test örneğinin en az 3'ünü farklı gürültü düzeylerinde (%0, %60, %90) karşılaştırıp güven–doğruluk tablosu tutturun.|Test ≥3 unseen clips across 0%, 60%, 90% noise and log confidence vs. accuracy.",
        extension: "Bant-geçişli filtrede alt ve üst kesim ayarlarının sinyal-gürültü oranına etkisini deneysel olarak raporlattırın.|Write a brief experimental note on how low-cut and high-cut filter bounds trade off noise removal vs. signal loss."
      },
      closure: "Ana fikir: Yapay zekâ sesi frekans örüntüleri olarak işler; gürültü ve görmediği ses varyasyonları doğruluğu etkiler, ses klonlama çağında ise tanınan bir ses bile ikinci kanaldan doğrulanmalıdır.|Key takeaway: AI processes sound as frequency patterns; noise and unseen variations reduce accuracy, and even familiar voices warrant second-channel verification."
    },
    prep: {
      tech: [
        "Mikrofon izni gerekmez; hiçbir kişisel ses kaydı toplanmaz. Tüm sesler Web Audio API ile tarayıcıda sentetik üretilir.|No microphone required; zero personal voice data collected. All audio is synthesised locally via Web Audio API.",
        "Sesi kapalı bilgisayarlarda tüm etkinlikler 12 bantlı görsel frekans grafiğiyle eksiksiz çalışır.|Works completely silently via visual 12-band frequency charts on muted PCs."
      ],
      tools: [
        "Öğrenci cihazları (kulaklık önerilir), projektör, A4 Ses Dalgası çalışma kâğıdı.|Student devices (headphones recommended), projector, printed A4 Sound Wave worksheet."
      ],
      checklist: [
        "3B Spektrogram ve sentetik ses çalma düğmeleri (en az bir hoparlörde) test edildi.|Tested 3D Spectrogram and synthetic audio playback.",
        "Aşama 4 'Parazitin ardındaki komut' 6 test örneği ve parazit kaydırıcısı doğrulandı.|Verified Phase 4 6 unseen test clips and noise slider.",
        "A4 çalışma kâğıdı ve ayrı cevap anahtarı hazırlandı.|Prepared A4 worksheet and separate answer key."
      ],
      simulations: [
        "3B Ses Dalgası & Müzik AI (Spektrogram, Komut, Gürültü Filtresi, Markov Besteci, Ses Klonu)|3D Sound & Music AI (Spectrogram, Voice Cmd, Denoise, Markov Composer, Voice Clone)",
        "Aşama 3 Deney Rotası (Sinyal eşiği ve gürültü maskeleme)|Phase 3 Inquiry Trail (Signal threshold & noise masking)",
        "Aşama 4 Uygulaması: Parazitin Ardındaki Komut (6 görmediği spektrum)|Phase 4 Practice: A Signal in the Noise (6 held-out spectra)"
      ],
      seating: "Kulaklık yoksa eşli çalışma ve kısık ses kuralı; öğretmen demosunda hoparlör kullanılır.|Paired desks with low volume or headphones; teacher speaker for whole-class demos.",
      grouping: {
        individual: "Her öğrenci 6 test örneğinde parazit etkisini ve bant filtresini bağımsız test eder.|Each student tests noise effects and band-pass filters independently.",
        group: "Bir öğrenci sesi dinleyip/çubukları okuyup komutu tahmin eder, diğeri parazit ve doğruluk tablosunu kaydeder.|One student inspects audio/bars and predicts, while the partner logs noise and batch accuracy."
      },
      troubleshooting: [
        { issue: "Tarayıcı sesi otomatik oynatmayı engelledi.|Browser blocked audio playback.", fix: "Kullanıcının bir kez çalma butonuna tıklaması gerekir; cihaz tamamen sessizse çubuk grafikleri tüm frekans bilgisini görsel olarak verir.|Click play once to unlock Web Audio; on muted devices the 12 frequency bars convey the full spectrum visually." }
      ],
      offline: "Bilgisayarsız 'Sınıf Spektrogram Alkış & Frekans Oyunu': Sınıfı 3 bölgeye ayırın — Sol (Kalın/Başla), Orta (Orta/Dur), Sağ (İnce/Zıpla). Bir öğrenci komut seçip o bölgeye el kaldırır; ardından sınıfın tamamı 'gürültü' olarak rastgele eller kaldırınca (parazit!) gözlemci öğrencinin asıl komutu seçmesinin nasıl zorlaştığını deneyimleyin.|Unplugged 'Classroom Spectrogram Game': Split class into Low (Start), Mid (Stop), High (Jump) zones. Have one zone signal a command cleanly, then add random 'noise' hands from other zones to feel how noise masks the true peak!"
    },
    questions: [
      {
        id: "L7-Q1", cat: "prior", bloom: "Hatırlama|Remember",
        step: "1. Ders · 10 dk Kavram Öğretimi|Session 1 · 10 min Concept Instruction",
        q: "3B spektrogramdaki yatay eksen (soldan sağa sütunlar) sesin hangi özelliğini gösterir?|What sound property does the horizontal axis (left-to-right columns) of the 3D spectrogram display?",
        expected: "Sesin frekansını (pes / kalın seslerden tiz / ince seslere doğru tonunu) gösterir.|Sound frequency—from low bass pitches on the left to high treble pitches on the right.",
        alternatives: ["Sesin incelik-kalınlık (frekans) bantlarını gösterir.|Frequency bands from low to high pitch.", "Solda pes, sağda tiz seslerin şiddetini gösterir.|Energy across bass (left) to treble (right) bands."],
        incomplete: "Şarkının kaç saniye sürdüğünü gösterir.|How many seconds the song lasts.",
        prompt: "Bas davula bastığında 3B dağın hangi tarafı yükseldi, kuş cıvıltısında hangi taraf yükseldi?|Which side of the 3D mountain rose for the bass drum vs. the bird chirp?",
        pedagogy: "Spektrogram eksenlerini görsel-işitsel eşleştirmeyle sabitler.|Grounds spectrogram axes via audio-visual cues."
      },
      {
        id: "L7-Q2", cat: "prior", bloom: "Anlama|Understand",
        step: "1. Ders · 5 dk Ön Bilgi|Session 1 · 5 min Prior Knowledge",
        q: "Bu laboratuvarda öğrencilerin kendi seslerini mikrofonla kaydetmeden sentetik tonlarla ses AI pratiği yapmamızın önemli bir avantajı nedir?|What is a major advantage of practicing audio AI with synthetic tones instead of recording students' real voices?",
        expected: "Öğrencilerin kişisel ses (biyometrik) verilerini toplamadan gizliliği korur ve mikrofonu olmayan cihazlarda bile herkesin deneyi tamamlamasını sağlar.|It protects student voice privacy (biometric data) and lets every device run the lab even without a microphone.",
        alternatives: ["Kişisel veri gizliliğini korur ve her bilgisayarda eşit çalışır.|Protects personal privacy and works reliably on all devices.", "Ses kaydı paylaşmadan aynı frekans mantığını güvenli biçimde öğretir.|Teaches the same frequency principles safely without collecting voice recordings."],
        incomplete: "Sadece daha kolay olduğu için.|Just because it is easier.",
        prompt: "Bir kişinin ses kaydı internet ortamına düşerse bugün ses klonlama için kötüye kullanılabilir mi?|If someone's voice recording leaks online, could it be misused for voice cloning?",
        pedagogy: "Veri gizliliği ve tasarım yoluyla mahremiyet (privacy by design) bilinci oluşturur.|Teaches privacy-by-design from lived classroom practice."
      },
      {
        id: "L7-Q3", cat: "prior", bloom: "Anlama|Understand",
        step: "1. Ders · 15 dk Rehberli Simülasyon|Session 1 · 15 min Guided Simulation",
        q: "Ses komutu sınıflandırıcısında neden eğitimde kullanılan birebir aynı temiz ses örüntüsüyle test yapmak yanıltıcıdır?|Why is testing a voice-command classifier on the exact same clean template used for training misleading?",
        expected: "Gerçek hayatta aynı kelime farklı hız, ton ve arka plan gürültüsüyle söylenir; aynı temiz örüntüyle test etmek yalnızca ezberlemeyi ölçer.|In real life the same command varies in pitch, speed, and noise; testing on the identical training template only measures memorisation.",
        alternatives: ["Görmediği yeni varyasyonlarda nasıl çalıştığını göstermez.|It fails to measure performance on unseen variations.", "Gerçekçi olmayan %100 başarı yanılsaması verir.|It creates an unrealistic 100% score illusion."],
        incomplete: "Çünkü ses dosyası eskir.|Because audio files wear out.",
        prompt: "İki farklı insan 'Başla' dediğinde ses dalgaları milimetrik olarak birebir aynı mıdır?|When two people say 'Start', are their sound waves 100% identical?",
        pedagogy: "Hafta 1'deki görmediği test ilkesini ses alanına aktarır.|Transfers unseen-test principles to audio AI."
      },
      {
        id: "L7-Q4", cat: "explore", bloom: "Uygulama|Apply",
        step: "1. Ders · 15 dk Rehberli Simülasyon|Session 1 · 15 min Guided Simulation",
        q: "Gürültü filtresi (bant-geçişli filtre) deneyinde alt kesim perdesini çok yukarı (örneğin bant 6'ya) çektiğinde ne oldu?|In the band-pass Denoise lab, what happened when you raised the low-cut floor way up (e.g., band 6)?",
        expected: "Yalnızca düşük frekanslı uğultuyu değil, insan sesinin veya kalın komutun kendi önemli frekans bantlarını da keserek sesin anlaşılırlığını bozdu.|It cut off not only low-frequency rumble but also vital speech/command frequency bands, hurting clarity.",
        alternatives: ["Gürültüyle birlikte asıl sinyalin bir kısmı da silindi.|Part of the real signal was erased along with noise.", "Aşırı dar filtre sesi boğuklaştırdı ve tanımayı zorlaştırdı.|Over-filtering muffled the voice and harmed recognition."],
        incomplete: "Ses daha temiz ve yüksek oldu.|The sound became cleaner and louder.",
        prompt: "Filtre penceresini aşırı daraltmak 'kirli suyu dökerken temiz suyu da dökmeye' nasıl benzer?|How is narrowing the filter too far like throwing away signal along with noise?",
        pedagogy: "Filtrelemede sinyal koruma vs. gürültü bastırma ödünleşimini gösterir.|Demonstrates signal-preservation vs. noise-reduction trade-off."
      },
      {
        id: "L7-Q5", cat: "explore", bloom: "Uygulama|Apply",
        step: "2. Ders · 15 dk Aşama 4 Uygulama|Session 2 · 15 min Phase 4 Practice",
        q: "Aşama 4 'Parazitin ardındaki komut' uygulamasında paraziti %0'dan %60'a çıkardığında temiz ve parazitli 12 bantlı çubuk grafikler nasıl farklılaştı?|In Phase 4 'A signal in the noise', how did the 12-band Clean vs. Noisy bar charts differ when noise rose from 0% to 60%?",
        expected: "Temiz seste yalnızca komutun ana bantları belirgin tepe yaparken, parazitli seste komşu ve uzak bantlara rastgele enerji dolup ana tepeyi gizlemeye başladı.|In clean audio only the command's main bands peaked sharply; with 60% noise random energy filled other bands and began masking the peak.",
        alternatives: ["Diğer frekans çubukları yükselip doğru komutu seçmeyi zorlaştırdı.|Other frequency bars rose, blurring the true command peak.", "Toplu 6'lı test doğruluğu %100'den aşağı düştü.|Batch 6-clip accuracy dropped below 100%."],
        incomplete: "Bütün çubuklar sıfıra indi.|All bars dropped to zero.",
        prompt: "Temiz kart ile parazitli kartı yan yana karşılaştır: hangi bantlara yeni enerji eklenmiş?|Compare the Clean and Noisy cards side by side: where did extra bar height appear?",
        pedagogy: "Spektral maskelenmeyi (spectral masking) görsel olarak somutlaştırır.|Makes spectral masking visually concrete."
      },
      {
        id: "L7-Q6", cat: "explore", bloom: "Uygulama|Apply",
        step: "1. Ders · 5 dk Ara Değerlendirme|Session 1 · 5 min Mid-Check",
        q: "Markov Zinciri ile çalışan AI Besteci bir sonraki notayı neye göre seçiyor?|How does the Markov-Chain AI Composer choose the next musical note?",
        expected: "İçinde bulunduğu mevcut notadan sonra seçilen müzik stilinde hangi notaların hangi olasılıkla geldiğine bakarak seçim yapar.|It checks the transition probabilities of which notes typically follow the current note in the chosen style.",
        alternatives: ["Önceki notadan sonraki olası notalara geçiş olasılık tablosuyla karar verir.|Using a transition probability table from the current note.", "Olasılık ağırlıklarına göre rastgele seçim yapar.|Weighted random choice from learned note transitions."],
        incomplete: "Hangi notanın daha duygusal olduğunu hissederek seçer.|By feeling which note is most emotional.",
        prompt: "Neşeli ve Gizemli stil arasında geçiş yaptığında bestecinin arka planda değiştirdiği şey duygu mu, geçiş olasılık tablosu mu?|When switching between Cheerful and Mysterious styles, did emotions change or the transition probability table?",
        pedagogy: "Üretken müzikte olasılık zincirini dil modeliyle (Lab 2) ilişkilendirir.|Connects Markov music generation to next-token prediction."
      },
      {
        id: "L7-Q7", cat: "analyze", bloom: "Analiz|Analyze",
        step: "2. Ders · 15 dk Aşama 4 Uygulama|Session 2 · 15 min Phase 4 Practice",
        q: "Model 6 görmediği ses kaydının 4'ünü doğru bildi (%67 test doğruluğu) ama yanlış tahmin ettiği kayıtta %85 güven gösterdi. Bu iki sayı arasındaki farkı nasıl açıklarsın?|The model got 4/6 unseen clips right (67% accuracy) yet showed 85% confidence on a wrong prediction. How do you explain these two numbers?",
        expected: "Güven (%85) yalnızca o tek kaydın seçilen şablona benzerliğidir; doğruluk (%67) ise tüm 6 test kaydındaki gerçek başarı oranıdır. Tek bir kayıtta yüksek güven hatayı engellemez.|Confidence (85%) reflects similarity on one single clip; accuracy (67%) is overall performance across all 6 clips. High confidence on one clip does not prevent error.",
        alternatives: ["Güven tek örnek içindir, doğruluk bütün test grubu içindir.|Confidence is per-sample; accuracy is across the full test batch.", "Gürültü yanlış şablona benzettiği için yüksek güvenle yanılabilir.|Noise can make a clip resemble the wrong template with high confidence."],
        incomplete: "%85 > %67 olduğu için model aslında %85 doğrudur.|Since 85% > 67%, the model is really 85% accurate.",
        prompt: "Aşama 4'teki iki ayrı kutuya bak: 'Model güveni' ve 'Test doğruluğu' farklı örnek seçince hangisi değişiyor?|Watch the two stat cards in Phase 4: when you switch sample 1..6 at the same noise, which number changes and which stays constant?",
        pedagogy: "Tekil güven vs. toplu doğruluk ayrımını ses verisi üzerinde pekiştirir.|Solidifies single-sample confidence vs. batch accuracy."
      },
      {
        id: "L7-Q8", cat: "analyze", bloom: "Analiz|Analyze",
        step: "2. Ders · 10 dk Deney Rotası|Session 2 · 10 min Inquiry Trail",
        q: "Deney Rotası'nda komut sinyalleri 3, 4, 6, 7, 9 iken gürültü 2'den 8'e yükseldiğinde duyulan komut sayısı 5'ten 1'e düştü. Gürültü 6 olsaydı kaç komut duyulurdu?|In the Inquiry Trail (signals 3, 4, 6, 7, 9; audible if signal > noise), how many commands are audible if noise is 6?",
        expected: "Sinyal > gürültü kuralına göre 6'dan kesin büyük olan yalnız 7 ve 9 duyulur; toplam 2 komut.|By signal > noise, only 7 and 9 strictly exceed 6—so 2 commands are audible.",
        alternatives: ["Yalnızca 7 ve 9 sinyalleri 6'yı geçer: 2 komut.|Only signals 7 and 9 exceed 6: 2 commands.", "3, 4 ve 6 gürültüye eşit veya altında kalır; 2 komut duyulur.|3, 4, and 6 are masked; 2 remain audible."],
        incomplete: "3 komut duyulur (6, 7, 9).|3 commands (6, 7, 9).",
        prompt: "Kural 'sinyal gürültüden BÜYÜKSE duyulur' diyor; 6 sayısı 6'dan büyük müdür?|The rule says 'strictly greater than noise'—is 6 greater than 6?",
        pedagogy: "Sınır koşulu ve sinyal-gürültü oranı (SNR) okuryazarlığı geliştirir.|Sharpens boundary conditions and SNR reasoning."
      },
      {
        id: "L7-Q9", cat: "analyze", bloom: "Değerlendirme|Evaluate",
        step: "2. Ders · 5 dk Tartışma|Session 2 · 5 min Debrief",
        q: "Aynı ses sınıflandırıcı sessiz ortamda %100, gürültülü ortamda %67 doğruluk aldı. Bu açığı kapatmak için hangi iki mühendislik yaklaşımı birlikte işe yarar?|A classifier scored 100% in quiet and 67% in noise. Which two engineering improvements work best together to narrow that gap?",
        expected: "1) Eğitim verisine çeşitli arka plan gürültülü ses örnekleri eklemek (veri artırma), 2) Sınıflandırmadan önce uygun bant-geçişli gürültü filtresi uygulamak.|1) Augment training data with varied background-noise samples, 2) Apply a well-tuned band-pass noise filter before classification.",
        alternatives: ["Hem gürültülü örneklerle eğitmek hem gürültü filtresi kullanmak.|Combine noisy training examples with noise filtering.", "Gürültü bastırma ön işlemesi + çeşitlendirilmiş test/eğitim kayıtları.|Denoising preprocessing + diverse noisy training/test clips."],
        incomplete: "Sadece sesi daha yüksek hoparlörden çalmak.|Just turn the speaker volume up.",
        prompt: "Yalnızca sessiz kayıtla eğitip hiç gürültü öğretmezsek yeni bir gürültüde model nasıl davranır?|If we only train on clean audio without noise, how will it behave in noise?",
        pedagogy: "Veri artırma (data augmentation) + sinyal ön işleme bütünlüğünü öğretir.|Introduces data augmentation + preprocessing synergy."
      },
      {
        id: "L7-Q10", cat: "transfer", bloom: "Uygulama|Apply",
        step: "2. Ders · 5 dk Tartışma|Session 2 · 5 min Debrief",
        q: "Bir tanıdığının sesine çok benzeyen bir arama gelip 'Acil başım dertte, hemen şifre veya para gönder' diyor. En güvenli tepki nedir?|Someone sounding just like a relative calls urgently asking for a password or money. What is the safest response?",
        expected: "Hiçbir şifre veya para göndermeden telefonu kapatıp, o kişiyi kendi bildiğin/kayıtlı numarasından veya başka bir aile üyesi üzerinden geri arayıp doğrulamak.|Hang up without sharing money or passwords, then verify by calling the person back on their known number or checking with another family member.",
        alternatives: ["Aramayı kapatıp kayıtlı numaradan kendim ararım ve aile parolamızı sorarım.|Hang up, call their saved number, and ask a family verification question.", "Aciliyet baskısına kapılmadan ikinci bir kanaldan doğrularım.|Resist urgency pressure and verify via a second channel."],
        incomplete: "Sesi benzediği için hemen yardımcı olurum.|Help immediately since the voice sounds just like them.",
        prompt: "Bugün birkaç saniyelik sosyal medya videosundan bir insanın sesi klonlanabiliyorsa ses tanıma tek başına kimlik kanıtı mıdır?|If a few seconds of video can clone a voice today, is voice tone alone proof of identity?",
        pedagogy: "Günlük hayatta hayat kurtarıcı ses klonlama güvenliği alışkanlığı kazandırır.|Builds critical real-world protection against voice-cloning scams."
      },
      {
        id: "L7-Q11", cat: "transfer", bloom: "Değerlendirme|Evaluate",
        step: "1. Ders · 5 dk Ara Değerlendirme|Session 1 · 5 min Mid-Check",
        q: "Bir arkadaşın 'Markov bestecim mutlu hissettiği için neşeli bir şarkı yazdı' diyor. Bu yorumdaki kavram yanılgısını nasıl düzeltirsin?|A friend says, 'My Markov composer felt happy, so it wrote a cheerful tune.' How do you correct that misconception?",
        expected: "Markov bestecisi duygu hissetmez; yalnızca 'neşeli' majör nota dizisinde bir notadan diğerine geçiş olasılıkları yüksek olduğu için kulağa neşeli gelen kalıplar üretir.|The Markov composer feels no emotions; it merely samples high-probability note transitions from a major-scale table that humans perceive as cheerful.",
        alternatives: ["Duygusu yoktur, sadece istatistiksel nota olasılıklarını takip eder.|No feelings—just statistical note transition probabilities.", "Neşeli hissetmek dinleyen insanın algısıdır, model sadece olasılık hesaplar.|Cheerfulness is human perception; the model just rolls weighted probabilities."],
        incomplete: "Evet, yapay zekâ sanat yaparken hisseder.|Yes, AI feels emotions when making music.",
        prompt: "Geçiş tablosundaki sayıları elle değiştirsek bestecinin 'duygusu' mu değişir, yoksa matematik kuralı mı?|If we edit numbers in the transition table, did emotions change or the math rule?",
        pedagogy: "Üretken sanatta antropomorfizmi bilimsel dille düzeltir.|Corrects anthropomorphism in generative music."
      },
      {
        id: "L7-Q12", cat: "transfer", bloom: "Yaratma|Create",
        step: "2. Ders · 5 dk Çıkış Bileti|Session 2 · 5 min Exit Ticket",
        q: "Bir doğa koruma projesinde ormanda nadir bir kuşun tiz ötüşünü rüzgâr (pes uğultu) ve dere gürültüsü içinden ayırmak istiyorsun. Hangi iki adımı birlikte tasarlarsın?|In a wildlife project, you want to isolate a high-pitched rare bird call from low wind rumble and stream noise. Which two steps work best together?",
        expected: "1) Pes rüzgâr uğultusunu kesen ama kuşun tiz frekans bandını koruyan bant-geçişli filtre uygulamak, 2) Sınıflandırıcıyı farklı rüzgâr/dere gürültülü yeni orman kayıtlarıyla test edip eğitmek.|1) Apply a band-pass filter removing low wind rumble while keeping the bird's high-frequency band, 2) Train and test on unseen forest recordings containing wind and stream noise.",
        alternatives: ["Düşük frekansları filtrele + farklı orman gürültüleriyle görmediği test setinde doğrula.|Filter low frequencies + validate on unseen noisy forest recordings.", "Kuşun frekans aralığını spektrogramda belirleyip bant filtresi ve gürültülü eğitim verisi kullan.|Identify the bird's frequency band on a spectrogram, apply a band-pass filter, and include noisy training clips."],
        incomplete: "Tüm yüksek frekansları keserim.|Cut off all high frequencies.",
        prompt: "Rüzgâr uğultusu spektrogramın solunda (pes), kuş ötüşü sağında (tiz) ise hangi tarafı kesmelisin?|If wind rumble sits on the left (low) and bird chirp on the right (high), which side should you filter out?",
        pedagogy: "Spektrogram + filtre + görmediği test bilgisini gerçek çevre projesine taşır.|Transfers spectrogram + filtering + unseen testing to wildlife conservation."
      }
    ],
    misconceptions: [
      {
        id: "L7-M1",
        belief: "Ses modelini eğitimde kullandığımız temiz kaydın aynısıyla test etmek gerçek başarısını gösterir.|Testing a voice model on the exact clean training clip shows real-world accuracy.",
        cause: "Aynı sesin farklı ortamlarda değiştiğini göz ardı etme.|Ignoring how acoustics vary across recordings and environments.",
        truth: "Gerçek başarı ancak modelin hiç görmediği yeni söyleyiş varyasyonları ve gerçekçi arka plan gürültüsü altında ölçülür.|True accuracy requires unseen utterance variations and realistic background noise.",
        probe: "Eğitim kaydında %100 alıp 6 yeni gürültülü kayıtta %67 alan modelin gerçek sınıf başarısı hangisidir?|Which reflects classroom reality: 100% on the training clip or 67% on 6 unseen noisy clips?",
        fix: "Ses Dalgası Komut sekmesi ve Aşama 4'te 6 görmediği test kaydını temiz ve %60 parazitle kıyaslayın.|Compare the 6 unseen clips at 0% vs. 60% noise in Voice Cmd and Phase 4."
      },
      {
        id: "L7-M2",
        belief: "Bir ses kaydındaki yüksek güven puanı (%90) tüm test setinin %90 doğru olduğunu gösterir.|90% confidence on one audio clip means 90% accuracy across the test set.",
        cause: "Tekil güven puanı ile toplu test doğruluğunu eş tutma.|Conflating single-item confidence with batch accuracy.",
        truth: "Güven puanı yalnız o bir kaydın şablona benzerliğidir; toplu test doğruluğu tüm yeni test kayıtlarında kaçının doğru bilindiğidir.|Confidence is similarity on one clip; batch accuracy counts correct predictions across all held-out clips.",
        probe: "Aşama 4'te farklı test örneğine geçince güven değişirken 6'lı test doğruluğu neden aynı kalıyor?|Why does confidence change as you switch samples 1..6 while 6-clip accuracy stays fixed?",
        fix: "Aşama 4 'Parazitin ardındaki komut' ekranındaki iki ayrı istatistik kartını karşılaştırın.|Compare the two separate stat cards in Phase 4."
      },
      {
        id: "L7-M3",
        belief: "Gürültü filtresini ne kadar daraltırsak ses o kadar kusursuz anlaşılır.|The narrower we make a noise filter, the cleaner and clearer speech gets.",
        cause: "'Daha çok filtre = daha az gürültü = daha iyi' varsayımı.|Assuming tighter filtering always helps.",
        truth: "Aşırı dar filtre gürültüyle birlikte insan sesinin veya komutun temel frekanslarını da siler.|An overly tight filter removes vital speech frequencies alongside noise.",
        probe: "Alt kesimi bant 6'ya çektiğinde pes 'Başla' komutu duyulabilir kalır mı?|If you raise the low-cut to band 6, is the low-pitched 'Start' command still recognisable?",
        fix: "Gürültü Sil sekmesinde alt ve üst kesimi aşırı daraltıp ses ve sinyal kaybını gözlemleyin.|Over-narrow low/high cuts in the Denoise tab and observe signal loss."
      },
      {
        id: "L7-M4",
        belief: "AI besteci şarkı yazarken mutluluk veya hüzün gibi duygular hisseder.|The AI composer feels happiness or sadness while writing music.",
        cause: "Müzik stillerinin duygu isimleriyle (Neşeli/Gizemli) etiketlenmesi.|Emotionally named style presets.",
        truth: "Markov bestecisi yalnızca seçilen stilde bir notadan diğerine geçiş olasılıklarını hesaplar; duygusu yoktur.|The Markov composer only computes note-to-note transition probabilities; it has no feelings.",
        probe: "Besteci gerçekten mutlu mu, yoksa yalnızca majör gam notalarına yüksek olasılık mı verilmiş?|Is it genuinely happy, or were major-scale notes given higher transition weights?",
        fix: "AI Besteci sekmesinde geçiş olasılığı matrisini ve stili inceleyin.|Inspect the transition probabilities in the AI Composer tab."
      },
      {
        id: "L7-M5",
        belief: "Telefonda tanıdık birinin sesini birebir duymak arayanın kesin o kişi olduğunu kanıtlar.|Hearing a familiar voice on the phone proves the caller is definitely that person.",
        cause: "Ses klonlama teknolojisinin ulaştığı gerçekçiliği bilmeme.|Underestimating modern voice-cloning realism.",
        truth: "Yapay zekâ ses klonlaması kısa ses örneklerinden çok gerçekçi taklit üretebilir; acil para/şifre istekleri mutlaka ikinci kanaldan doğrulanmalıdır.|AI voice cloning can mimic voices from short clips; urgent money/password requests must always be verified via a second channel.",
        probe: "Tanıdık sesle gelen acil şifre isteğinde ilk ne yapmalısın?|What is the safest first step on an urgent password call from a familiar voice?",
        fix: "Ses Klonu sekmesindeki 3 kaydı analiz edip sınıf içi 'ikinci kanal doğrulama' kuralı yazın.|Analyse the 3 clips in Voice Clone and draft a classroom verification rule."
      }
    ]
  };

  // ---------------------------------------------------------------------------
  // LAB 8 — HAYALDEN GÖRSELE (Prompt to Visual 3D / Diffusion · Week 8)
  // ---------------------------------------------------------------------------
  T[8] = {
    labIdx: 8,
    slug: "diff",
    week: 8,
    lesson: {
      title: "Hayalden Görsele: Difüzyon, Adım Sayısı, Tohum (Seed) ve CFG Dengesi|Prompt to Visual 3D: Diffusion, Steps, Seed & CFG Balance",
      grade: "5–8",
      totalMin: 80,
      objectives: [
        "Difüzyon modellerinin saf rastgele gürültüden adım adım gürültü temizleyerek nasıl yeni görsel oluşturduğunu açıklamak.|Explain how diffusion models iteratively denoise random noise to generate new images.",
        "Tohum (seed), adım sayısı ve CFG (prompta bağlılık) parametrelerinin çıktıya ve tekrar üretilebilirliğe etkisini deneyle ölçmek.|Measure experimentally how seed, step count, and CFG scale affect output and reproducibility.",
        "Sınıf 3B nokta bulutu simülasyonu ile gerçek piksel difüzyon modelleri arasındaki farkı ve üretken sanat etiğini değerlendirmek.|Distinguish the classroom 3D point-cloud analogy from real pixel diffusion models and evaluate generative-art ethics."
      ],
      outcomes: [
        { id: "L8-O1", text: "Difüzyon sürecinin hazır bir fotoğrafı silgiyle açmak değil, gürültüden adım adım yeni biçim üretmek olduğunu açıklar.|Explains that diffusion creates new visuals iteratively from noise rather than uncovering a hidden photo." },
        { id: "L8-O2", text: "Aynı tohum (seed) ve aynı ayarların tekrar üretilebilir sonuç verdiğini, kontrollü deneyde tek değişken değiştirildiğini kanıtlar.|Demonstrates reproducibility with identical seed/settings and single-variable control." },
        { id: "L8-O3", text: "CFG değerinin çok düşük veya aşırı yüksek olmasının kaliteyi düşürdüğünü, dengeli aralığın (6–10) en iyi sonucu verdiğini yorumlar.|Interprets why both too-low and excessive CFG hurt quality while a balanced range (6–10) works best." },
        { id: "L8-O4", text: "Latent uzayda kavram karıştırmayı yorumlar ve yapay zekâ destekli görsellerde şeffaf etiketleme/etik ilkelerini uygular.|Interprets latent-space blending and applies transparent AI-art attribution ethics." }
      ],
      prerequisites: [
        "Rastgelelik, tekrar edilebilirlik ve kontrol değişkeni kavramı.|Randomness, reproducibility, and controlled variables.",
        "Temel 3B koordinat ve yüzde puan okuma.|Basic 3D geometry and score reading."
      ],
      materials: [
        "Kodera AI Lab açık cihazlar (3B Hayalden Görsele difüzyon sahnesi).|Student devices running Kodera AI Lab (3D Prompt to Visual stage).",
        "A4 Hayalden Görsele çalışma kâğıdı.|Printed A4 Prompt to Visual worksheet."
      ],
      concepts: [
        "Difüzyon (Gürültü temizleme)|Diffusion (Denoising)",
        "Tohum (Seed)|Random seed",
        "Adım sayısı (Denoising steps)|Denoising steps",
        "CFG (Prompta bağlılık)|CFG (Classifier-Free Guidance)",
        "Latent uzay (Kavram uzayı)|Latent space",
        "Üretken AI etiği & şeffaflık|Generative AI ethics & disclosure"
      ],
      methods: [
        "3B difüzyon heykel simülasyonu|3D diffusion sculpture simulation",
        "Tek değişkenli A/B parametre deneyi|Single-variable A/B parameter experiment",
        "Üretken sanat etiği tartışması|Generative-art ethics discussion"
      ],
      session1: [
        {
          min: 5,
          phase: "Dikkat Çekme & Günlük Hayat Problemi|Hook & Daily-Life Problem",
          teacher: "Bir öğrencinin okul bilim şenliği afişi için yapay zekâdan 'uzay roketi' üretmek istediğini, ama ilk denemenin bulanık ve alakasız çıktığını anlatır.|Introduces a student generating a 'space rocket' poster whose first attempt came out blurry and off-topic.",
          student: "Hangi ayarların (adım sayısı, prompt netliği, prompta bağlılık) sonucu değiştirebileceğini tahmin eder.|Predicts which levers (steps, prompt clarity, CFG) could improve the result."
        },
        {
          min: 5,
          phase: "Ön Bilgileri Etkinleştirme|Activating Prior Knowledge",
          teacher: "3 ön bilgi sorusu yöneltir; özellikle 'Model internetten hazır bir roket resmi mi kopyalıyor?' sorusuyla kavram yanılgısını yoklar.|Asks 3 prior-knowledge prompts, probing whether students think the model copy-pastes an existing rocket picture.",
          student: "Üretken modellerin var olan resmi kopyalamaktan farkı hakkında ilk fikirlerini söyler.|Shares initial ideas on generating vs. copying images."
        },
        {
          min: 10,
          phase: "Kavram Öğretimi|Concept Instruction",
          teacher: "3B Hayalden Görsele sahnesinde 60 kürenin kaotik gürültüden 20 adımda şekle oturuşunu gösterir; bunun öğretici bir 3B difüzyon simülasyonu olduğunu, gerçek modellerin milyonlarca pikselde çalıştığını açıklar.|Demonstrates 60 orbs denoising into a 3D sculpture over 20 steps, explicitly framing it as an educational 3D diffusion simulation vs. real pixel models.",
          student: "Gürültü adımını ileri-geri oynatarak her adımda belirsizliğin nasıl azaldığını izler.|Scrubs denoising steps to watch chaos settle into form."
        },
        {
          min: 15,
          phase: "Rehberli Simülasyon (Latent Karışım, CFG, Seed)|Guided Simulation (Latent Mix, CFG, Seed)",
          teacher: "Öğrencilerin Kavram Karıştır (%50 Roket–Kedi vb.), Söz Dinleme (CFG=4, 8, 12) ve Tohum Kapısı (#42 → farklı tohum → tekrar #42) sekmelerini denemesini yönetir.|Guides exploration of Latent Mix (50% Rocket–Cat), CFG Scale (4, 8, 12), and Seed Gate (#42 → change → back to #42).",
          student: "CFG=4 (81), CFG=8 (94) ve CFG=12 (77) kalite puanlarını kaydeder; aynı seed'e dönünce birebir aynı sonucun çıktığını doğrular.|Logs CFG scores (4→81, 8→94, 12→77) and confirms returning to the same seed reproduces the exact output."
        },
        {
          min: 5,
          phase: "Ara Değerlendirme|Mid-Lesson Check",
          teacher: "'CFG'yi en sona (18–20) çekmek neden kaliteyi artırmak yerine düşürdü?' sorusunu tartışır.|Checks: 'Why did pushing CFG all the way up to 18–20 lower quality instead of raising it?'",
          student: "Aşırı CFG'nin renkleri ve şekli yapay/abartılı biçimde bozduğunu açıklar.|Explains extreme CFG over-saturates and distorts form."
        }
      ],
      session2: [
        {
          min: 5,
          phase: "Tekrar & Bağlantı Kurma|Review & Reconnect",
          teacher: "Adım sayısı, Seed ve CFG'nin üç ayrı rolünü tahtada özetler.|Summarises the three distinct roles of steps, seed, and CFG.",
          student: "Tek değişken kuralının (seed'i sabit tutup yalnız CFG veya adım değiştirmek) neden önemli olduğunu söyler.|Explains why fixing seed while varying one control enables fair testing."
        },
        {
          min: 10,
          phase: "Aşama 3 · Deney Rotası|Phase 3 · Inquiry Trail",
          teacher: "Hayalden Görsele Deney Rotası'nı (başlangıç sapması 64 px; 1, 2, 4 adımda yarıya inme benzetimi) açtırır.|Opens the Diffusion Inquiry Trail (64 px offset halving over 1, 2, 4 steps).",
          student: "Sapmanın 32 → 16 → 4 px'e indiğini hesaplar ve gerçek üreticide adım etkisini ölçmek için istem ile tohumun sabit tutulması gerektiğini savunur.|Computes remaining offset (32 → 16 → 4 px) and justifies keeping prompt and seed fixed."
        },
        {
          min: 15,
          phase: "Aşama 4 · Uygulama (Aynı Roket, Farklı Sonuç)|Phase 4 · Hands-on (One Rocket, Different Results)",
          teacher: "Aşama 4 'Aynı roket, farklı sonuç' uygulamasında A sabitken (Seed 101, 20 adım, CFG 8) B'de sırayla yalnız Seed (101/207/313), yalnız Adım (3/10/20) ve yalnız CFG (3/8/16) denemelerini yürütür.|Runs Phase 4 'One rocket, different results': fixing A (Seed 101, 20 steps, CFG 8) while varying Seed, Steps, or CFG one at a time in B.",
          student: "Seed 101'e dönünce tüm noktaların A ile birebir örtüştüğünü doğrular; 3/10/20 adımda puanın yükseldiğini ve CFG=8'in 3 ve 16'yı geçtiğini kaydeder.|Verifies Seed 101 matches A identically, steps 3→10→20 climb monotonically, and CFG=8 beats both 3 and 16."
        },
        {
          min: 5,
          phase: "Sonuçları Tartışma (Üretken Sanat Etiği)|Results Debrief (Generative Art Ethics)",
          teacher: "'Yapay zekâ ile ürettiğin bir görseli okul sergisine veya ödevine koyarken ne yapmalısın?' sorusunu tartışır.|Debriefs: 'When submitting an AI-generated visual for a school exhibit, what is the ethical practice?'",
          student: "Yapay zekâ aracıyla üretildiğini açıkça belirtme (şeffaflık) ve başka sanatçıların eserlerini izinsiz taklit etmeme kurallarını dile getirir.|Articulates transparent disclosure and respecting original artists."
        },
        {
          min: 5,
          phase: "Çıkış Bileti & Kısa Test|Exit Ticket & Quick Check",
          teacher: "Çıkış bileti ve Kısa Test'i başlatır.|Administers exit ticket and Quick Check.",
          student: "'Bulanık ve konudan uzak' ilk çıktıyı düzeltmek için kontrol edeceği 2 ayarı yazar ve Kısa Test'i tamamlar.|Names the 2 settings to inspect for a blurry, off-prompt image and completes Quick Check."
        }
      ],
      assessment: "Biçimlendirici: Aşama 3 yarılanma hesabı + Aşama 4 kontrollü A/B seed/adım/CFG deneyi (≥90 puan). Özetleyici: Kısa Test (12 soru) ve Hayalden Görsele rubriği.|Formative: Phase 3 halving math + Phase 4 controlled A/B trials (≥90). Summative: 12-question Quick Check and Diffusion rubric.",
      differentiation: {
        support: "Aşama 4'te 'Değişen tek ayar' düğmelerinin her biri için A ve B puanını yazacak 3 satırlı şablon verin.|Provide a 3-row A vs. B score template for Seed, Steps, and CFG.",
        core: "Her üç değişkeni (Seed, Adım, CFG) ayrı ayrı sınayıp kalite puanı formülünü (`CFG puanı / (1 + ortalama sapma)`) yorumlatın.|Test all three controls and explain the transparent quality formula.",
        extension: "Aynı tohumda farklı adım sayıları için kalite–süre (hesaplama maliyeti) ödünleşimini grafikleştirttirin.|Plot the quality vs. step-count (compute time) trade-off for a fixed seed."
      },
      closure: "Ana fikir: Difüzyon modelleri hazır resmi silgiyle açmaz; rastgele gürültüden adım adım yeni biçim üretir. Seed tekrar üretilebilirliği, adım sayısı netliği, dengeli CFG ise prompt uyumunu kontrol eder.|Key takeaway: Diffusion doesn't uncover a hidden photo—it builds form step-by-step from noise, governed by seed, steps, and balanced CFG."
    },
    prep: {
      tech: [
        "3B WebGL destekli tarayıcı (60 küreli 3B difüzyon heykel sahnesi için); harici görsel API'si veya internet gerekmez.|WebGL-capable browser for the 60-orb 3D diffusion sculpture; runs 100% offline with zero external image APIs."
      ],
      tools: [
        "Öğrenci cihazları, projektör, A4 Hayalden Görsele çalışma kâğıdı.|Student devices, projector, printed A4 Prompt to Visual worksheet."
      ],
      checklist: [
        "3B Hayalden Görsele (Gürültüden şekle, Latent karışım, CFG, Tohum) sekmeleri test edildi.|Tested all 3D Prompt to Visual tabs.",
        "Aşama 4 'Aynı roket, farklı sonuç' uygulamasında Seed 101 eşleşmesi ve CFG=8 ≥ 90 puan doğrulandı.|Verified Phase 4 Seed 101 replay and CFG=8 ≥ 90 score.",
        "A4 çalışma kâğıdı ve ayrı cevap anahtarı hazırlandı.|Prepared A4 worksheet and separate answer key."
      ],
      simulations: [
        "3B Hayalden Görsele (Difüzyon, Latent Uzay, CFG, Tohum Kapısı, Stil Düellosu)|3D Prompt to Visual (Denoise, Latent Space, CFG, Seed Gate, Style Duel)",
        "Aşama 3 Deney Rotası (64 px sapmanın adımlarla yarılanması)|Phase 3 Inquiry Trail (64 px offset halving across steps)",
        "Aşama 4 Uygulaması: Aynı Roket, Farklı Sonuç (Seed / Steps / CFG A-B)|Phase 4 Practice: One Rocket, Different Results (Seed / Steps / CFG A-B)"
      ],
      seating: "İkili masa düzeni; 3B heykeli döndürüp A/B çıktılarını birlikte incelemeye uygun.|Paired desks suited for inspecting A/B outputs together.",
      grouping: {
        individual: "Her öğrenci kendi A/B deneylerini yapıp aynı seed'e geri dönerek tekrarlanabilirliği kanıtlar.|Each learner runs A/B trials and proves seed reproducibility.",
        group: "Bir öğrenci A ayarını sabitler, diğeri B'de tek parametreyi değiştirip skor farkını kaydeder.|One student guards control A while the partner varies a single parameter in B."
      },
      troubleshooting: [
        { issue: "Öğrenci 'Gerçek difüzyon da 60 küreyle mi çalışıyor?' diye soruyor.|Student asks if real image generators also use 60 3D orbs.", fix: "60 kürenin gürültü temizleme fikrini görünür kılan bir sınıf benzetimi olduğunu; gerçek modellerin milyonlarca piksel/gizli özellik üzerinde çalıştığını vurgulayın.|Clarify the 60 orbs are a visual classroom model; real diffusion models operate on huge pixel/latent grids." }
      ],
      offline: "Bilgisayarsız 'Kareli Kâğıtta Gürültü Temizleme': Öğrencilere 5×5 kareli kâğıda rastgele 12 nokta çizdirin (gürültü). Öğretmen 'Roket' hedefini tarif etsin ve her 'adım'da öğrencilerin 3 noktayı hedef şekle yaklaştırmasını istesin. 1. adımda hâlâ karışık, 4. adımda belirgin bir roket çıktığını; ama her öğrencinin farklı başlangıç noktası (farklı seed!) yüzünden biraz farklı bir roket ürettiğini gösterin!|Unplugged 'Grid Denoising': Students scatter 12 random dots on a 5×5 grid (their unique 'seed'), then shift 3 dots per step toward a 'Rocket' prompt—producing recognisable yet distinct rockets after 4 steps!"
    },
    questions: [
      {
        id: "L8-Q1", cat: "prior", bloom: "Hatırlama|Remember",
        step: "1. Ders · 10 dk Kavram Öğretimi|Session 1 · 10 min Concept Instruction",
        q: "Difüzyon tabanlı bir görsel üretici model yeni bir resmi sıfırdan nasıl oluşturur?|How does a diffusion-based image generator create a new picture from scratch?",
        expected: "Saf rastgele gürültüyle başlar ve metin istemine (prompt) uyacak biçimde adım adım gürültüyü azaltarak yeni bir görsel ortaya çıkarır.|It starts from pure random noise and removes noise step-by-step guided by the text prompt to form a new image.",
        alternatives: ["Rastgele gürültüyü kademeli olarak temizleyerek biçimlendirir.|It iteratively denoises random noise into an image.", "Gürültüden net şekle adım adım dönüşüm yapar.|Step-by-step refinement from noise to visual."],
        incomplete: "İnternetten hazır resmi bulup kesip yapıştırır.|It copies and pastes an existing image from the internet.",
        prompt: "3B sahnede adım sayısını 0'dan 20'ye çekerken başlangıçta ekranda ne vardı?|When you slid steps from 0 to 20, what was on stage at step 0?",
        pedagogy: "Difüzyonun üretici (generative) doğasını kopyalamadan ayırır.|Separates generative denoising from copy-pasting."
      },
      {
        id: "L8-Q2", cat: "prior", bloom: "Anlama|Understand",
        step: "1. Ders · 10 dk Kavram Öğretimi|Session 1 · 10 min Concept Instruction",
        q: "Üretken görsel modellerde 'tohum (seed)' sayısı ne işe yarar?|What is the role of the 'seed' number in generative visual models?",
        expected: "Başlangıçtaki rastgele gürültü desenini belirler; aynı seed ve aynı ayarlar kullanıldığında birebir aynı sonuç tekrar üretilebilir.|It sets the initial random noise pattern so the exact same output can be reproduced whenever the same seed and settings are used.",
        alternatives: ["Başlangıç rastgeleliğini sabitler ve tekrar üretilebilirlik sağlar.|Fixes starting randomness and ensures reproducibility.", "Farklı seed'ler aynı istemden farklı varyasyonlar üretir.|Different seeds yield different variations of the same prompt."],
        incomplete: "Resmin boyutunu büyütür.|It enlarges the image size.",
        prompt: "Bilimsel deneyde sadece CFG'nin etkisini ölçmek istersen seed sayısını değiştirmeli misin, sabit mi tutmalısın?|To test only CFG's effect scientifically, should you change the seed or keep it fixed?",
        pedagogy: "Tohum (seed) kavramını bilimsel kontrol değişkenine bağlar.|Connects random seed to controlled experimental design."
      },
      {
        id: "L8-Q3", cat: "prior", bloom: "Anlama|Understand",
        step: "1. Ders · 5 dk Ön Bilgi|Session 1 · 5 min Prior Knowledge",
        q: "Bu laboratuvardaki 60 küreli 3B heykel simülasyonu ile gerçek piksel difüzyon modelleri arasında hangi ortak ilke ve hangi fark vardır?|What shared principle—and what key difference—exist between this lab's 60-orb 3D sculpture and real pixel diffusion models?",
        expected: "Ortak ilke: İkisi de rastgele gürültüden adım adım temizleme, seed ve CFG dengesiyle çalışır. Fark: Gerçek modeller hazır nokta bulutu yerine milyonlarca piksel/gizli katman öğrenen dev sinir ağları kullanır.|Shared principle: iterative denoising, seed, and CFG trade-offs. Difference: real models use massive neural networks over millions of pixels/latents rather than 60 pre-sculpted orbs.",
        alternatives: ["Kavram aynı (gürültü temizleme + CFG + seed), ölçek ve mimari gerçeğinde çok daha karmaşıktır.|Same core idea (denoising + CFG + seed), vastly larger neural architecture in reality.", "Sınıf simülasyonu süreci gözle görülür kılmak için 60 küreyle basitleştirilmiştir.|The classroom stage simplifies the process into 60 orbs so students can see it clearly."],
        incomplete: "Gerçek modeller de 60 tane renkli top kullanır.|Real models also use 60 coloured balls.",
        prompt: "Gerçek bir difüzyon modeli daha önce hiç çizilmemiş 'astronot kedi' sahnesini hazır nokta bulutundan mı çeker?|Does a real diffusion model pull an 'astronaut cat' from a pre-made orb list?",
        pedagogy: "Sınıf simülasyonunun sınırını dürüstçe çerçeveler.|Maintains scientific honesty about classroom analogies."
      },
      {
        id: "L8-Q4", cat: "explore", bloom: "Uygulama|Apply",
        step: "1. Ders · 15 dk Rehberli Simülasyon|Session 1 · 15 min Guided Simulation",
        q: "CFG (Prompta Bağlılık) deneyinde CFG=4, CFG=8 ve CFG=12 ayarlarını denediğinde kalite puanı hangi değerde en yüksek çıktı ve diğer ikisinde ne oldu?|In the CFG experiment (CFG = 4, 8, 12), which value scored highest in quality, and what happened at the other two?",
        expected: "CFG=8'de en yüksek kalite (94) elde edildi; CFG=4'te şekil istemden uzak ve dağınık kaldı (81), CFG=12 ve üzerinde ise aşırı zorlama nedeniyle doğallık bozuldu (77 ve daha düşük).|CFG=8 scored highest (94); CFG=4 stayed loose and off-prompt (81), while CFG=12+ distorted natural form/colour (77 or lower).",
        alternatives: ["Orta/dengeli aralık (6–10) kazandı; çok düşük de çok yüksek de puanı düşürdü.|The balanced range (6–10) won; both extremes lowered quality.", "CFG=8 hem isteme uydu hem doğal kaldı.|CFG=8 balanced prompt fit with natural quality."],
        incomplete: "CFG arttıkça puan hep yükseldi.|Higher CFG always raised the score.",
        prompt: "Aşama 4'te CFG=3, CFG=8 ve CFG=16 için B puanlarını karşılaştırır mısın?|Compare B scores in Phase 4 for CFG=3, CFG=8, and CFG=16.",
        pedagogy: "Parametrelerde 'en yüksek değer en iyi değildir' (ters U eğrisi) fikrini öğretir.|Teaches inverted-U sweet spots in hyperparameter tuning."
      },
      {
        id: "L8-Q5", cat: "explore", bloom: "Uygulama|Apply",
        step: "2. Ders · 15 dk Aşama 4 Uygulama|Session 2 · 15 min Phase 4 Practice",
        q: "Aşama 4 'Aynı roket, farklı sonuç' uygulamasında Seed'i 101 → 207 → 313 yapıp tekrar 101'e döndüğünde A ve B roketleri arasında ne gördün?|In Phase 4 'One rocket, different results', what happened when you changed Seed 101 → 207 → 313 and then returned to 101?",
        expected: "207 ve 313'te farklı nokta dizilimleri oluştu ama tekrar 101'e dönünce tüm noktaların konumu, boyutu ve rengi A ile %100 aynı oldu.|207 and 313 produced distinct dot variations, yet returning to 101 matched A's positions, sizes, and colours 100%.",
        alternatives: ["Aynı tohum aynı ayarlarla birebir aynı çıktıyı verdi.|Same seed + same settings yielded identical output.", "Farklı tohumlar eşit puanda farklı varyasyonlar üretti.|Different seeds produced distinct variations with similar scores."],
        incomplete: "101'e dönünce bambaşka bir şekil çıktı.|Returning to 101 gave a completely different shape.",
        prompt: "Ekrandaki 'Tüm noktalar aynı yerde ve aynı renkte' uyarısı hangi seed'de belirdi?|Which seed triggered the 'All point positions and colours match' confirmation?",
        pedagogy: "Sözde rastgelelik (deterministik seed) kavramını deneyle doğrular.|Proves deterministic pseudo-randomness experimentally."
      },
      {
        id: "L8-Q6", cat: "explore", bloom: "Uygulama|Apply",
        step: "1. Ders · 15 dk Rehberli Simülasyon|Session 1 · 15 min Guided Simulation",
        q: "Latent uzayda Roket ile Kedi arasında %50 karışım yaptığında ne gözlemledin ve bu bize kavram uzayı hakkında ne söyler?|What did you observe when blending 50% Rocket + 50% Cat in Latent Space, and what does that tell us about concept spaces?",
        expected: "İki şeklin koordinat ve renk özellikleri yumuşak biçimde birbirine dönüştü; latent uzayda kavramlar keskin kutular değil, aralarında geçiş yapılabilen sürekli bir harita gibidir.|Coordinates and colours blended smoothly between both forms; latent space acts like a continuous map where concepts smoothly interpolate.",
        alternatives: ["İki kavramın ortasında melez bir 3B biçim oluştu.|A hybrid 3D shape formed halfway between both concepts.", "Kavramlar sayısal uzayda konumlar olarak temsil edilir.|Concepts live as continuous points in numeric space."],
        incomplete: "Roketin üstüne kedi yapıştırıldı.|A cat was simply pasted onto a rocket.",
        prompt: "Karışım kaydırıcısını %0 → %25 → %50 → %75 → %100 çekerken noktalar aniden mi sıçrıyor, yumuşakça mı kayıyor?|As you slide mix 0% → 100%, do dots snap abruptly or glide continuously?",
        pedagogy: "Latent uzay (gizli kavram haritası) kavramını 3B geometride somutlaştırır.|Makes latent-space interpolation concrete in 3D."
      },
      {
        id: "L8-Q7", cat: "analyze", bloom: "Analiz|Analyze",
        step: "2. Ders · 10 dk Deney Rotası|Session 2 · 10 min Inquiry Trail",
        q: "Deney Rotası'nda başlangıç sapması 64 piksel iken her adımda kalan sapma yarıya iniyor (1 adım: 32, 2 adım: 16, 4 adım: 4). 5. adımda kalan sapma kaç olur?|In the Inquiry Trail, an initial 64 px offset halves each step (1→32, 2→16, 4→4). How much offset remains after step 5?",
        expected: "4 pikselin yarısı olan 2 piksel kalır; her adımda sapma hızla küçülür ama ilk adımlardaki kazanım sonraki adımlardan daha büyüktür.|Half of 4 pixels = 2 pixels; early steps remove far more error than later steps.",
        alternatives: ["64 / 2⁵ = 2 piksel kalır.|64 / 2⁵ = 2 pixels remain.", "4'ün yarısı 2 px olur.|Half of 4 is 2 px."],
        incomplete: "0 piksel olur.|0 pixels.",
        prompt: "4 sayısını 2'ye böldüğünde kaç kalır? 1. adımda 32 px azalırken 5. adımda kaç px azaldı?|What is 4 divided by 2? Compare the 32 px drop at step 1 vs. 2 px at step 5.",
        pedagogy: "Adım sayısı artışında azalan getiri (diminishing returns) matematiğini öğretir.|Shows diminishing returns in denoising steps."
      },
      {
        id: "L8-Q8", cat: "analyze", bloom: "Analiz|Analyze",
        step: "2. Ders · 15 dk Aşama 4 Uygulama|Session 2 · 15 min Phase 4 Practice",
        q: "Aşama 4'te kalite puanı `CFG puanı / (1 + ortalama sapma)` formülüyle hesaplanıyor. Adım sayısı 3'ten 20'ye çıktığında sapma küçüldüğü için puana ne oldu?|In Phase 4, score equals `CFG quality / (1 + mean error)`. What happened to score as steps increased from 3 to 20?",
        expected: "Paydadaki `(1 + sapma)` değeri 1'e yaklaştığı için toplam puan belirgin biçimde yükseldi ve 90 sınırını aştı.|As error shrank toward 0, the denominator `(1 + error)` approached 1, boosting total score past 90.",
        alternatives: ["Sapma düştükçe puan arttı (3 adım < 10 adım < 20 adım).|As error fell, score climbed (3 < 10 < 20 steps).", "Temizleme adımları arttıkça şekil hedefe yaklaştı ve puan büyüdü.|More denoising steps reduced error and raised score."],
        incomplete: "Adım sayısı puanı değiştirmedi.|Step count did not affect score.",
        prompt: "Bir sayıyı 2'ye bölersen mi daha büyük sonuç çıkar, 1.05'e bölersen mi?|Dividing 94 by 2 vs. 1.05—which yields a higher score?",
        pedagogy: "Şeffaf puanlama formülünü oran-orantı becerisiyle birleştirir.|Connects transparent scoring math to middle-school ratios."
      },
      {
        id: "L8-Q9", cat: "analyze", bloom: "Değerlendirme|Evaluate",
        step: "1. Ders · 15 dk Rehberli Simülasyon|Session 1 · 15 min Guided Simulation",
        q: "Bir arkadaşın 'Difüzyon modeli bulutun arkasında zaten gizli duran hazır bir fotoğrafı silgiyle temizleyip ortaya çıkarıyor' diyor. Bu düşüncedeki hata nedir?|A friend says, 'Diffusion wipes noise off a real photo already hidden behind the cloud.' What is wrong with that mental model?",
        expected: "Gürültünün arkasında gizli bir fotoğraf yoktur; model her adımda öğrenilmiş örüntülere ve isteme göre pikselleri/noktaları yeniden şekillendirerek yeni bir görsel üretir.|No pre-existing photo hides behind the noise; the model synthesises a new visual step-by-step from learned patterns and the prompt.",
        alternatives: ["Önceden saklı bir resim yok, her seed ve promptta yeni görüntü oluşur.|No hidden stored picture exists; each seed and prompt generates anew.", "Aynı başlangıç gürültüsüne farklı prompt verince bambaşka nesneler oluşur.|Giving the same noise a different prompt yields a totally different object."],
        incomplete: "Doğru söylüyor, bulutun arkasında fotoğraf var.|They are right; a photo is hidden behind noise.",
        prompt: "Aynı gürültü bulutuna (Seed #42) önce 'Roket', sonra 'Kedi' dersen ikisi de çıkabiliyorsa arkasında tek bir gizli fotoğraf olabilir mi?|If Seed #42 can denoise into either a Rocket OR a Cat depending on the prompt, could one hidden photo be underneath?",
        pedagogy: "Difüzyonun en kritik bilimsel kavram yanılgısını netleştirir.|Directly corrects the core diffusion misconception."
      },
      {
        id: "L8-Q10", cat: "transfer", bloom: "Uygulama|Apply",
        step: "2. Ders · 15 dk Aşama 4 Uygulama|Session 2 · 15 min Phase 4 Practice",
        q: "Bir okul afişi için ürettiğin görselin genel kompozisyonunu beğendin ama yalnızca prompta bağlılık (CFG) ayarını ince ayar yapmak istiyorsun. Nasıl bir deney yaparsın?|You like a school poster's composition and want to fine-tune only CFG. How should you run a controlled test?",
        expected: "Tohum (seed), istem (prompt) ve adım sayısını sabit tutar; yalnızca CFG değerini örneğin 6, 8 ve 10 olarak deneyip üç çıktıyı karşılaştırırım.|Keep seed, prompt, and step count fixed; vary only CFG (e.g. 6, 8, 10) and compare the three outputs.",
        alternatives: ["Seed'i kilitleyip sadece CFG'yi değiştiririm.|Lock the seed and change only CFG.", "Tek değişken kuralıyla diğer ayarları sabit bırakırım.|Apply single-variable control by fixing all other settings."],
        incomplete: "Her denemede hem seed'i hem promptu hem CFG'yi değiştiririm.|Change seed, prompt, and CFG every time.",
        prompt: "Hem seed'i hem CFG'yi aynı anda değiştirirsen farkın hangisinden kaynaklandığını bilebilir misin?|If you change both seed and CFG at once, can you tell which caused the change?",
        pedagogy: "Kontrollü deney ilkesini yaratıcı üretken araçlara uygular.|Applies controlled-experiment habits to creative AI tools."
      },
      {
        id: "L8-Q11", cat: "transfer", bloom: "Değerlendirme|Evaluate",
        step: "2. Ders · 5 dk Tartışma|Session 2 · 5 min Debrief",
        q: "Yapay zekâ görsel aracıyla ürettiğin bir çalışmayı okul sergisine veya dijital dergiye koyarken hangi etik kurallara uymalısın?|What ethical rules should you follow when displaying an AI-assisted image in a school exhibition or magazine?",
        expected: "Görselin yapay zekâ desteğiyle üretildiğini açıkça belirtmeli, kendi çiziminmiş gibi sunmamalı ve yaşayan sanatçıların eserlerini izinsiz kopyalamaktan/kişisel fotoğrafları izinsiz kullanmaktan kaçınmalıyım.|Disclose clearly that AI assisted in creating it, never claim it as purely hand-drawn, and avoid copying artists' work or using people's photos without consent.",
        alternatives: ["Şeffaf etiket ('AI ile üretildi') koymalı ve telif/gizlilik kurallarına saygı duymalıyım.|Add transparent AI attribution and respect copyright and privacy.", "Başka kişilerin yüzünü izinsiz kullanmamalıyım.|Never use real people's likenesses without permission."],
        incomplete: "Kendi elimle çizdim diye yazsam daha çok beğenilir.|Say I drew it by hand so it gets more praise.",
        prompt: "Bir fotoğraf yarışmasında AI ile üretilmiş görseli gerçek fotoğraf diye sunmak neden adil değildir?|Why is submitting an AI visual as a real camera photo unfair in a contest?",
        pedagogy: "Üretken AI şeffaflık ve yaratıcı etik bilinci geliştirir.|Develops generative-AI transparency and creative ethics."
      },
      {
        id: "L8-Q12", cat: "transfer", bloom: "Yaratma|Create",
        step: "2. Ders · 5 dk Çıkış Bileti|Session 2 · 5 min Exit Ticket",
        q: "Okul dergisi kapağı için 'uzay serası' görseli üretiyorsun; ilk deneme hem çok bulanık hem de konudan uzak çıktı. İlk kontrol edeceğin iki ayar hangisi olur ve nasıl değiştirirsin?|Your first 'space greenhouse' cover came out both blurry and off-prompt. Which two settings should you check first and how?",
        expected: "1) Adım sayısını artırırım (bulanıklığı ve kalan gürültüyü azaltmak için), 2) CFG değerini dengeli aralığa (ör. 7–9) getirir ve istemi daha net yazarım.|1) Increase denoising steps to remove blur/noise, 2) Move CFG into a balanced range (e.g., 7–9) and refine the prompt.",
        alternatives: ["Adım sayısını yükseltip CFG'yi dengeli (7–9) seviyeye çekerim.|Raise steps and set balanced CFG (7–9).", "Az adım bulanıklık yapar, düşük CFG konudan koparır; ikisini dengelerim.|Too few steps cause blur; too-low CFG ignores the prompt—adjust both."],
        incomplete: "Sadece bilgisayarın ekran parlaklığını açarım.|Just turn up screen brightness.",
        prompt: "Bulanıklık hangi parametreyle (adım mı, seed mi), konudan uzaklık hangi parametreyle (CFG mi) doğrudan ilgilidir?|Which parameter controls blur (steps vs. seed) and which controls prompt adherence (CFG)?",
        pedagogy: "Hata teşhisi (debugging) becerisini difüzyon parametrelerine uygular.|Applies parameter debugging to generative imaging."
      }
    ],
    misconceptions: [
      {
        id: "L8-M1",
        belief: "Difüzyon modeli gürültünün arkasında saklı duran gerçek bir fotoğrafı silgiyle temizler.|Diffusion wipes noise off a real hidden photograph stored underneath.",
        cause: "Gürültünün netleşmesini buğulu camı silmeye benzetme.|Comparing denoising to wiping fog off glass.",
        truth: "Arkasında önceden kayıtlı bir fotoğraf yoktur; model her adımda isteme göre gürültüden yeni biçimler üretir.|No hidden photo exists; the model synthesises new pixels/structure guided by the prompt.",
        probe: "Aynı başlangıç gürültüsüne 'Roket' deyince roket, 'Kedi' deyince kedi çıkıyorsa arkasında tek bir gizli resim olabilir mi?|If the same starting noise yields a Rocket OR a Cat depending on the prompt, can a single photo be hidden behind it?",
        fix: "Hayalden Görsele'de aynı Seed #42 ile hem Roket hem Kedi üreterek karşılaştırın.|Generate both Rocket and Cat from Seed #42 in Prompt to Visual."
      },
      {
        id: "L8-M2",
        belief: "CFG (Prompta bağlılık) değeri ne kadar yüksek olursa görsel o kadar kaliteli olur.|Higher CFG always produces a higher-quality image.",
        cause: "'Sözümü daha çok dinlesin = daha iyi' varsayımı.|Assuming stricter prompt following is always better.",
        truth: "Aşırı yüksek CFG (15–20) renkleri yakar ve biçimi yapaylaştırıp bozar; orta/dengeli aralık (6–10) en iyi kaliteyi verir.|Excessive CFG (15–20) distorts colours and form; a balanced range (6–10) scores best.",
        probe: "CFG=16 yaptığında kalite puanı CFG=8'den yüksek mi çıktı, düşük mü?|Did CFG=16 score higher or lower than CFG=8?",
        fix: "Aşama 4 'Aynı roket, farklı sonuç' uygulamasında CFG=3, 8, 16 değerlerini yan yana deneyin.|Compare CFG=3, 8, and 16 in Phase 4."
      },
      {
        id: "L8-M3",
        belief: "Üretken AI internetten bulduğu mevcut bir fotoğrafı olduğu gibi kopyalar.|Generative AI just searches and copies an existing photo verbatim.",
        cause: "Arama motoru görsel aramasıyla üretken difüzyonu karıştırma.|Conflating image search with generative diffusion.",
        truth: "Model eğitimde gördüğü görsel kavram örüntülerinden istatistiksel olarak yeni kombinasyonlar (ör. latent karışımlar) üretir.|The model synthesises new combinations from learned visual patterns rather than copy-pasting one file.",
        probe: "Latent karışımda %50 Roket + %50 Kedi daha önce internetten kopyalanmış tek bir fotoğraf mıdır?|Is a 50% Rocket + 50% Cat latent blend copied from an existing photo?",
        fix: "Kavram Karıştır sekmesinde farklı oranlarla yeni melez 3B şekiller oluşturun.|Create novel blends across ratios in the Latent Mix tab."
      },
      {
        id: "L8-M4",
        belief: "Rastgele tohum (seed) kullanılıyorsa aynı sonucu bir daha asla elde edemeyiz.|Because a random seed is used, an output can never be reproduced.",
        cause: "Bilgisayardaki sözde rastgelelik (deterministic PRNG) ile gerçek tesadüfü karıştırma.|Confusing deterministic pseudo-randomness with unrepeatable chance.",
        truth: "Bilgisayarlar seed sayısını deterministik bir formülle işler; aynı seed ve aynı parametreler her zaman aynı sonucu verir.|Computers run deterministic generators from the seed; identical seed + settings always reproduce the exact result.",
        probe: "Seed 101 → 207 → 101 yaptığında sonuç değişti mi, birebir aynı mı geldi?|When switching Seed 101 → 207 → 101, did the output change or match identically?",
        fix: "Aşama 4'te Seed 101'e geri dönerek A ve B'nin %100 eşleşmesini doğrulayın.|Return to Seed 101 in Phase 4 and confirm 100% match."
      },
      {
        id: "L8-M5",
        belief: "AI ile üretilen görsellerde telif, gizlilik veya etiketleme sorumluluğu yoktur.|AI-generated images carry no disclosure, privacy, or ethics responsibility.",
        cause: "'Bilgisayar yaptı, kural gerekmez' düşüncesi.|Thinking machine output sits outside ethical norms.",
        truth: "Yapay zekâ destekli görsellerde şeffaf etiketleme, başkalarının yüz/eser haklarına saygı ve yanıltıcı kullanmama temel dijital vatandaşlık ilkeleridir.|Transparent disclosure, respecting likeness/copyright, and avoiding deception are essential digital citizenship rules.",
        probe: "AI ile oluşturduğun bir fotoğrafı gerçek okul haberi gibi paylaşmak neden sakıncalıdır?|Why is sharing an AI-generated image as a real school news photo harmful?",
        fix: "2. ders sonundaki üretken sanat etiği tartışmasını Lab 10 (Gerçek mi, Yapay mı?) ile köprüleyin.|Bridge the Session 2 ethics debrief directly to Lab 10 (Real or AI?)."
      }
    ]
  };
})(typeof window !== "undefined" ? window : globalThis);
