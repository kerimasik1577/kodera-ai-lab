/*
 * Kodera AI Lab — Lab 7: Anlam Galaksisi (Unsupervised Learning: 3D K-Means, Embeddings & Anomaly Radar)
 *
 * Self-contained deterministic 3D Unsupervised Learning engine (100% offline in-browser):
 *   - Real 3D K-Means (step-by-step Assign & Move + Smart K-Means++ vs Bad-Init comparison)
 *   - Real Inertia / Elbow curve calculator (K = 1..6)
 *   - Real 3D Word Embeddings (18 bilingual everyday concepts, cosine similarity, vector analogies!)
 *   - Real 3D Distance-Based Anomaly Detector (26 normal stars + 4 hidden alien/outlier signals)
 *   - 6 missions (4 core + 2 extra), 12 bilingual quiz questions, and Teacher Lesson Guide
 */
(function initKoderaGalaxy() {
  var CLUSTER_COLORS = [
    { hex: 0x06b6d4, css: "#06b6d4", name: "Turkuaz|Cyan" },
    { hex: 0xf59e0b, css: "#f59e0b", name: "Altın|Gold" },
    { hex: 0xfb7185, css: "#fb7185", name: "Mercan|Coral" },
    { hex: 0x10b981, css: "#10b981", name: "Zümrüt|Emerald" },
    { hex: 0xa855f7, css: "#a855f7", name: "Mor|Violet" },
    { hex: 0x3b82f6, css: "#3b82f6", name: "Safir|Sapphire" }
  ];

  function seededRand(seed) {
    var t = (seed >>> 0) + 1013904223;
    return function () {
      t = (Math.imul(t, 1664525) + 1013904223) >>> 0;
      return t / 4294967296;
    };
  }

  function dist3(a, b) {
    var dx = a.x - b.x;
    var dy = a.y - b.y;
    var dz = a.z - b.z;
    return Math.sqrt(dx * dx + dy * dy + dz * dz);
  }

  function makeClusterPoints(centers, perCluster, spread, seed) {
    var rand = seededRand(seed);
    var pts = [];
    for (var c = 0; c < centers.length; c++) {
      var ctr = centers[c];
      for (var i = 0; i < perCluster; i++) {
        // Box-Muller-like bounded 3D scatter
        var u = (rand() + rand() - 1) * spread;
        var v = (rand() + rand() - 1) * spread * 0.78;
        var w = (rand() + rand() - 1) * spread;
        pts.push({
          id: c * perCluster + i,
          x: +(ctr[0] + u).toFixed(3),
          y: +(ctr[1] + v).toFixed(3),
          z: +(ctr[2] + w).toFixed(3),
          trueGroup: c,
          anomaly: false
        });
      }
    }
    return pts;
  }

  // 1. Starter 3-Cluster 3D Galaxy (Mission 0: Mıknatıs oyunu)
  var THREE_GALAXY = makeClusterPoints(
    [
      [-1.75, 1.35, -1.15],
      [1.85, 2.05, -0.75],
      [0.1, 1.05, 1.75]
    ],
    9,
    0.72,
    701
  );

  // 2. 4-Cluster 3D Galaxy (Mission 1: Doğru K avı & Dirsek Grafiği)
  var FOUR_GALAXY = makeClusterPoints(
    [
      [-1.9, 1.25, -1.45],
      [1.95, 1.3, -1.35],
      [-1.7, 2.1, 1.45],
      [1.8, 2.0, 1.5]
    ],
    8,
    0.58,
    702
  );

  // 3. 3D Word Embeddings Galaxy (Mission 2: Anlam uzayı — 18 everyday words + real 3D vector analogies!)
  // Carefully positioned in 3D semantic space so:
  //   - Animals cluster, Space cluster, Sports/School cluster, Royalty cluster
  //   - Kral - Erkek + Kadın ≈ Kraliçe (exact parallel 3D vector!)
  //   - Güneş - Gündüz + Gece ≈ Ay (exact parallel 3D vector!)
  var WORD_EMBEDDINGS = [
    // Royalty family (supports exact Kral - Erkek + Kadın = Kraliçe!)
    { id: "kral", label: "Kral|King", group: 0, x: -1.65, y: 2.35, z: -1.25 },
    { id: "kralice", label: "Kraliçe|Queen", group: 0, x: -0.65, y: 2.35, z: -0.25 },
    { id: "erkek", label: "Erkek|Man", group: 0, x: -1.95, y: 1.45, z: -1.55 },
    { id: "kadin", label: "Kadın|Woman", group: 0, x: -0.95, y: 1.45, z: -0.55 },
    { id: "prens", label: "Prens|Prince", group: 0, x: -1.35, y: 2.05, z: -1.05 },

    // Space family (supports exact Güneş - Gündüz + Gece = Ay!)
    { id: "gunes", label: "Güneş|Sun", group: 1, x: 1.45, y: 2.45, z: -1.3 },
    { id: "ay", label: "Ay|Moon", group: 1, x: 2.35, y: 1.65, z: -0.45 },
    { id: "gunduz", label: "Gündüz|Day", group: 1, x: 1.15, y: 1.95, z: -1.6 },
    { id: "gece", label: "Gece|Night", group: 1, x: 2.05, y: 1.15, z: -0.75 },
    { id: "roket", label: "Roket|Rocket", group: 1, x: 1.75, y: 2.1, z: -0.95 },

    // Animals family
    { id: "kedi", label: "Kedi|Cat", group: 2, x: -1.45, y: 1.15, z: 1.45 },
    { id: "kopek", label: "Köpek|Dog", group: 2, x: -1.05, y: 1.32, z: 1.75 },
    { id: "aslan", label: "Aslan|Lion", group: 2, x: -1.85, y: 1.48, z: 1.65 },
    { id: "yunus", label: "Yunus|Dolphin", group: 2, x: -1.35, y: 0.92, z: 2.05 },

    // School & Sports family
    { id: "futbol", label: "Futbol|Football", group: 3, x: 1.35, y: 1.08, z: 1.45 },
    { id: "basketbol", label: "Basketbol|Basketball", group: 3, x: 1.78, y: 1.28, z: 1.65 },
    { id: "kitap", label: "Kitap|Book", group: 3, x: 1.05, y: 1.52, z: 1.25 },
    { id: "kalem", label: "Kalem|Pencil", group: 3, x: 0.88, y: 1.38, z: 1.55 }
  ];

  var ANALOGIES = [
    {
      id: "royalty",
      title: "Kral − Erkek + Kadın = ?|King − Man + Woman = ?",
      a: "kral",
      b: "erkek",
      c: "kadin",
      answer: "kralice",
      explain:
        "3B uzayda 'Erkek → Kadın' oku ile 'Kral → Kraliçe' oku birbirine paraleldir! Yapay zekâ bu yönü kopyalayarak Kraliçe'yi bulur.|In 3D space, the 'Man → Woman' arrow is parallel to 'King → Queen'! AI copies that direction to land on Queen."
    },
    {
      id: "sky",
      title: "Güneş − Gündüz + Gece = ?|Sun − Day + Night = ?",
      a: "gunes",
      b: "gunduz",
      c: "gece",
      answer: "ay",
      explain:
        "Güneş'ten Gündüz'ü çıkarıp Gece yönüne gidince 3B ok tam 'Ay' yıldızına ulaşır!|Subtracting Day from Sun and moving in the Night direction lands the 3D arrow straight on Moon!"
    }
  ];

  // 4. Anomaly Radar Galaxy (Mission 3: 26 normal stars in 2 clusters + 4 sneaky anomalies!)
  function makeAnomalyGalaxy() {
    var normal = makeClusterPoints(
      [
        [-1.65, 1.45, -0.55],
        [1.65, 1.65, 0.55]
      ],
      13,
      0.95,
      704
    );
    var aliens = [
      { id: 100, x: -0.35, y: 2.35, z: -1.55, trueGroup: -1, anomaly: true },
      { id: 101, x: 2.25, y: 2.45, z: -0.95, trueGroup: -1, anomaly: true },
      { id: 102, x: -2.15, y: 2.1, z: 1.05, trueGroup: -1, anomaly: true },
      { id: 103, x: 0.45, y: 0.85, z: 1.85, trueGroup: -1, anomaly: true }
    ];
    return normal.concat(aliens);
  }
  var ANOMALY_GALAXY = makeAnomalyGalaxy();

  // 5. Duel Galaxy (Extra 2: 3 well-separated clusters where bad corner init fails vs smart K-Means++ wins!)
  var DUEL_GALAXY = makeClusterPoints(
    [
      [-2.05, 1.45, -1.2],
      [2.0, 1.85, -1.1],
      [0.05, 1.3, 2.05]
    ],
    10,
    0.58,
    705
  );

  // K-Means core algorithms
  function initCentroids(points, K, mode, seed) {
    if (!points.length) return [];
    var rand = seededRand(seed || 99);
    if (mode === "bad") {
      // Deliberately drop all K magnets tightly inside the first cluster's corner!
      var anchor = points[0];
      var bad = [];
      for (var b = 0; b < K; b++) {
        bad.push({
          x: +(anchor.x - 0.15 + b * 0.14).toFixed(3),
          y: +(anchor.y + 0.08 * (b % 2)).toFixed(3),
          z: +(anchor.z - 0.12 + b * 0.11).toFixed(3)
        });
      }
      return bad;
    }

    // Smart K-Means++ spread initialization
    var cents = [];
    var first = points[Math.floor(rand() * points.length)];
    cents.push({ x: first.x, y: first.y, z: first.z });
    while (cents.length < K) {
      var bestPt = points[0];
      var bestDist = -1;
      for (var i = 0; i < points.length; i++) {
        var minD = Infinity;
        for (var j = 0; j < cents.length; j++) {
          var d = dist3(points[i], cents[j]);
          if (d < minD) minD = d;
        }
        // Slight deterministic jitter to keep variety while picking far clusters
        var score = minD * (0.92 + rand() * 0.16);
        if (score > bestDist) {
          bestDist = score;
          bestPt = points[i];
        }
      }
      cents.push({ x: bestPt.x, y: bestPt.y, z: bestPt.z });
    }
    return cents;
  }

  function assignClusters(points, centroids) {
    if (!centroids.length) return points.map(function () { return -1; });
    return points.map(function (pt) {
      var bestC = 0;
      var bestD = Infinity;
      for (var c = 0; c < centroids.length; c++) {
        var d = dist3(pt, centroids[c]);
        if (d < bestD) {
          bestD = d;
          bestC = c;
        }
      }
      return bestC;
    });
  }

  function moveCentroids(points, assignments, centroids) {
    return centroids.map(function (oldC, c) {
      var sx = 0, sy = 0, sz = 0, cnt = 0;
      for (var i = 0; i < points.length; i++) {
        if (assignments[i] === c) {
          sx += points[i].x;
          sy += points[i].y;
          sz += points[i].z;
          cnt++;
        }
      }
      if (!cnt) return { x: oldC.x, y: oldC.y, z: oldC.z };
      return {
        x: +(sx / cnt).toFixed(3),
        y: +(sy / cnt).toFixed(3),
        z: +(sz / cnt).toFixed(3)
      };
    });
  }

  function computeInertia(points, assignments, centroids) {
    if (!points.length || !centroids.length) return 0;
    var sum = 0;
    for (var i = 0; i < points.length; i++) {
      var c = assignments[i];
      if (c >= 0 && centroids[c]) {
        var d = dist3(points[i], centroids[c]);
        sum += d * d;
      }
    }
    return +sum.toFixed(1);
  }

  function runKMeansFull(points, K, mode, seed, maxIters) {
    var cents = initCentroids(points, K, mode || "smart", seed || 77);
    var assigns = assignClusters(points, cents);
    var limit = maxIters || 16;
    var iters = 0;
    for (var it = 0; it < limit; it++) {
      iters++;
      var nextCents = moveCentroids(points, assigns, cents);
      var nextAssigns = assignClusters(points, nextCents);
      var moved = false;
      for (var c = 0; c < cents.length; c++) {
        if (dist3(cents[c], nextCents[c]) > 0.008) moved = true;
      }
      cents = nextCents;
      assigns = nextAssigns;
      if (!moved) break;
    }
    return {
      centroids: cents,
      assignments: assigns,
      inertia: computeInertia(points, assigns, cents),
      iterations: iters
    };
  }

  function computeElbowCurve(points, maxK) {
    var hi = maxK || 6;
    var out = [];
    for (var k = 1; k <= hi; k++) {
      var res = runKMeansFull(points, k, "smart", 70 + k * 7, 18);
      out.push({ k: k, inertia: res.inertia, centroids: res.centroids, assignments: res.assignments });
    }
    return out;
  }

  function findNearestWords(wordId, count) {
    var target = WORD_EMBEDDINGS.find(function (w) { return w.id === wordId; });
    if (!target) return [];
    var scored = WORD_EMBEDDINGS.filter(function (w) { return w.id !== wordId; }).map(function (w) {
      var d = dist3(target, w);
      var sim = Math.max(12, Math.min(99, Math.round(100 * Math.exp(-d * 0.42))));
      return { word: w, rawDist: d, dist: +d.toFixed(2), sim: sim };
    });
    scored.sort(function (a, b) { return b.sim - a.sim || a.rawDist - b.rawDist; });
    return scored.slice(0, count || 3);
  }

  function evaluateAnomalyRadar(points, radius) {
    // Healthy cluster centers learned from the dense cores (ignoring extreme outliers)
    var normalOnly = points.filter(function (p) { return !p.anomaly; });
    var fit = runKMeansFull(normalOnly, 2, "smart", 42, 14);
    var cents = fit.centroids;
    var flags = [];
    var tp = 0, fp = 0, fn = 0, tn = 0;
    for (var i = 0; i < points.length; i++) {
      var pt = points[i];
      var d0 = dist3(pt, cents[0]);
      var d1 = dist3(pt, cents[1]);
      var minD = Math.min(d0, d1);
      var flagged = minD > radius;
      flags.push({ flagged: flagged, dist: +minD.toFixed(2), nearest: d0 <= d1 ? 0 : 1 });
      if (pt.anomaly && flagged) tp++;
      else if (!pt.anomaly && flagged) fp++;
      else if (pt.anomaly && !flagged) fn++;
      else tn++;
    }
    return {
      centroids: cents,
      flags: flags,
      tp: tp,
      fp: fp,
      fn: fn,
      tn: tn,
      totalAnomalies: tp + fn,
      perfect: tp === 4 && fp === 0
    };
  }

  // 3D Clay Diorama Cover & Transparent 3D Gold-Cyan Enamel Badge (embedded as WebP at build time)
  var GAL_COVER_SVG = "__KODERA_GAL_COVER_WEBP__";
  var GAL_BADGE_SVG = "__KODERA_GAL_BADGE_WEBP__";

  // 4 core missions + 2 extra experiments
  var GAL_MISSIONS = [
    [
      "Mıknatıs oyunu|Magnet game",
      "Etiketsiz yıldızları 3 gruba ayır! '1. Yıldızları bağla' ve '2. Mıknatısları kaydır' adımlarını uygulayarak K-Means'in kendi kendine gruplamasını izle.|Group unlabeled stars into 3 families! Step through '1. Assign stars' and '2. Move magnets' to watch K-Means self-organize.",
      "Hiç öğretmen veya etiket olmadan yapay zekâ bu 3 yıldız ailesini nasıl buldu?|How did AI find these 3 star families without any teacher or labels?",
      "'1. Yıldızları bağla' ve '2. Mıknatısları kaydır' düğmelerine sırayla bas (ya da 'Otomatik grupla' de).|Press '1. Assign stars' and '2. Move magnets' in order (or press 'Auto-cluster')."
    ],
    [
      "Doğru K avı|Find the right K",
      "Bu uzay galaksisinde kaç doğal küme olduğunu keşfet! En az 3 farklı K değerini deneyerek kendi Dirsek Grafiğini oluştur ve kırılma noktasını belirle.|Discover how many natural clusters appear in this galaxy! Test at least 3 different K values to build your Elbow chart and spot the bend.",
      "K sayısını çok küçük (2) veya çok büyük (6) seçmek kümeleri nasıl etkiledi? Her gerçek veri setinde tek bir mutlak K olur mu?|How did choosing K too small (2) or too large (6) affect clusters? Does every real dataset have only one absolute K?",
      "Önce K=2..6 düğmelerinden en az üçünü deneyip grafiği oluştur; eğrinin keskin kırılıp düzleştiği K değerini seç.|First test at least three K values from 2 to 6 to plot the curve, then select the K where the drop flattens sharply."
    ],
    [
      "Anlam uzayı|Meaning space",
      "Öğretim amaçlı hazırlanmış 3B Anlam Galaksisi'nde bir kelimenin en yakın komşularını incele ve 3B vektör oklarıyla kelime matematiğini dene.|Explore nearest neighbours in this classroom 3D Meaning Galaxy, then test 3D vector-arrow word math.",
      "Gerçek dil modelleri bu kelime konumlarını milyonlarca metinden nasıl öğrenir?|How do real language models learn word coordinates from millions of texts?",
      "Önce bir kelime seçip 3B komşularını gör, ardından sağ panelden bir 3B vektör oku deneyi çalıştır.|First click a word to inspect its 3D neighbours, then run a 3D vector analogy on the right."
    ],
    [
      "Anomali radarı|Anomaly radar",
      "3B Radar Eşiği kaydırıcısını ayarlayarak normal yıldızlara yanlış alarm vermeden aykırı yıldızların tamamını (%100) yakala.|Tune the 3D Radar Radius slider to catch all outlier stars with zero false alarms on normal stars.",
      "Radar küresini çok daraltırsak veya çok genişletirsek hangi iki farklı hata oluşur?|What two opposite errors occur when the radar bubble is too small vs too large?",
      "Kaydırıcıyı yavaşça oynat: yanlış alarm (normal yıldız) ve kaçan aykırı sayılarını aynı anda 0 yapan denge yarıçapını bul.|Adjust the slider gently until both false alarms (normal stars) and missed outliers reach 0."
    ],
    [
      "Kendi galaksim|My galaxy",
      "3B sahneye tıklayarak en az 6 kendi yıldızını yerleştir, mıknatıs sayısını (K) seç ve K-Means'in senin galaksini gruplamasını izle.|Click the 3D space to plant at least 6 custom stars, choose K magnets and run K-Means on your own galaxy.",
      "Kendi yıldızlarını tek bir yığın yerine ayrı adalar halinde dizdiğinde K-Means nasıl davrandı?|How did K-Means behave when you placed stars in separate islands vs one pile?",
      "3B sahneye en az 6 kez tıkla ve 'Galaksimi grupla' düğmesine bas.|Click the 3D stage at least 6 times and press 'Cluster my galaxy'."
    ],
    [
      "Başlangıç tuzağı|Start trap",
      "Aynı galakside 'Şanssız Başlangıç' ile 'Akıllı Başlangıç (K-Means++)' mıknatıslarını yan yana 3B yarıştır ve soruyu yanıtla.|Race 'Unlucky Start' vs 'Smart Start (K-Means++)' side-by-side in 3D on the same galaxy and answer the question.",
      "Mıknatısların hepsini aynı köşeden başlatmak neden daha kötü bir gruplamaya yol açtı?|Why did starting all magnets in one corner cause a worse clustering?",
      "'İki yöntemi 3B yarıştır'a bas, toplam uzaklık puanlarını karşılaştır ve soruyu yanıtla.|Press 'Race both in 3D', compare total distance scores and answer the question."
    ]
  ];

  // 12 bilingual quiz questions
  var GAL_QUIZZES = [
    [
      "Gözetimsiz öğrenmenin (unsupervised learning) en temel özelliği nedir?|What is the key feature of unsupervised learning?",
      "Verilerde önceden yazılmış doğru cevap etiketi yoktur; model benzerlikleri kendi keşfeder.|Data has no pre-written labels; the model discovers groups and patterns on its own.",
      "Her örneğin mutlaka öğretmence tek tek etiketlenmesi gerekir.|Every single example must be hand-labeled by a teacher.",
      "Sadece oyun skorlarıyla çalışır.|It only works with video game scores.",
      "Gözetimsiz öğrenme, etiketsiz ham verideki gizli grupları ve yapıları bulur.|Unsupervised learning finds hidden clusters and structure in unlabeled data."
    ],
    [
      "K-Means algoritmasındaki 'K' harfi neyi gösterir?|What does 'K' stand for in K-Means clustering?",
      "Verilerin ayrılacağı grup (küme / mıknatıs) sayısını|The number of clusters (groups / magnets) to form",
      "Bilgisayarın klavye tuş sayısını|The number of keyboard keys",
      "Yalnızca en büyük yıldızın adını|Only the name of the biggest star",
      "K=3 seçtiğimizde algoritma verileri 3 küme merkezine (mıknatısa) ayırır.|Choosing K=3 asks the algorithm to partition the data into 3 cluster centers."
    ],
    [
      "K-Means'in tekrarlanan iki temel adımı sırasıyla hangisidir?|What are the two repeating steps of K-Means?",
      "1) Her noktayı en yakın merkeze bağla, 2) Her merkezi kendi grubunun ortasına kaydır.|1) Assign each point to its nearest center, 2) Move each center to its group’s average.",
      "1) Tüm verileri sil, 2) Rastgele bir renk boya.|1) Delete all data, 2) Paint one random colour.",
      "1) Sadece en uzak noktayı seç, 2) Merkezleri sabitle.|1) Pick only the farthest point, 2) Freeze centers forever.",
      "Bağla ve Ortala adımları merkezler artık kıpırdamayana kadar tekrarlanır.|Assign and Move repeat until the cluster centers stop shifting."
    ],
    [
      "Dirsek grafiğinde (Elbow method) doğru K sayısı nasıl anlaşılır?|How do you spot the best K on an Elbow chart?",
      "Toplam uzaklık eğrisinin keskin biçimde kırılıp yataylaşmaya başladığı dirsek noktasından|At the sharp bend where total distance stops dropping steeply and flattens out",
      "Her zaman K=1 seçerek|By always picking K=1",
      "En yüksek hata değerine bakarak|By picking the highest error value",
      "Doğru küme sayısından sonra yeni mıknatıs eklemek uzaklığı artık çok az azaltır.|Beyond the true number of clusters, extra centers only shrink inertia slightly."
    ],
    [
      "Anlam uzayında (word embeddings) 'Kedi' ve 'Köpek' neden birbirine çok yakın durur?|Why do 'Cat' and 'Dog' sit close together in embedding space?",
      "Benzer bağlamlarda ve benzer özelliklerle (evcil hayvan) geçtikleri için|Because they appear in similar contexts and share traits (pets / animals)",
      "İkisi de aynı harfle bittiği için|Because both end with the same letter",
      "Rastgele yerleştirildikleri için|Because they were placed completely randomly",
      "Gömme (embedding) vektörleri anlamca yakın kavramları geometrik olarak yakına koyar.|Embeddings map semantically related concepts to nearby coordinates."
    ],
    [
      "3B Anlam Galaksisi'nde 'Kral − Erkek + Kadın' vektör hesabı neden 'Kraliçe'ye ulaşır?|Why does 'King − Man + Woman' land near 'Queen' in 3D embedding space?",
      "Anlam ilişkileri uzayda paralel yön okları (vektörler) oluşturduğu için|Because meaning relationships form consistent parallel direction arrows in space",
      "Sözlükte alt alta yazıldıkları için|Because they are adjacent alphabetically",
      "Harf sayıları eşit olduğu için|Because they have the same letter count",
      "Vektör uzayı cinsiyet, zaman veya kategori gibi ilişkileri yön okları olarak kodlar.|Embedding spaces encode relationships like gender or time as consistent vector offsets."
    ],
    [
      "Anomali (aykırı değer) tespiti gerçek dünyada en çok nerede işe yarar?|Where is anomaly detection most useful in the real world?",
      "Kredi kartı dolandırıcılığını veya arızalı fabrika sensörlerini yakalamada|Catching credit-card fraud or faulty factory/spacecraft sensors",
      "Sadece resim çerçevesi seçmede|Only choosing picture frames",
      "Kelimeleri alfabetik sıralamada|Sorting words alphabetically",
      "Normal davranış kümelerinin çok dışında kalan işlemler anomali radarıyla yakalanır.|Events far outside normal behaviour clusters trigger anomaly alerts."
    ],
    [
      "Anomali radarının yarıçapını (eşiği) gereğinden fazla KÜÇÜLTÜRSEK ne olur?|What happens if we make the anomaly radar radius TOO SMALL?",
      "Normal yıldızların bir kısmı da yanlışlıkla 'anomali' diye işaretlenir (yanlış alarm).|Some normal points get flagged by mistake (false alarms).",
      "Hiçbir nokta uyarı vermez.|No point ever triggers an alert.",
      "Kümeler kendiliğinden yok olur.|Clusters vanish automatically.",
      "Çok dar radar eşiği sağlıklı örnekleri dışarıda bırakıp yanlış alarmları artırır.|An overly tight threshold pushes healthy points outside, causing false positives."
    ],
    [
      "Anomali radarının yarıçapını gereğinden fazla BÜYÜTÜRSEK ne risk oluşur?|What is the risk of making the anomaly radar radius TOO LARGE?",
      "Gerçek aykırı/sahte noktalar da normal sanılıp radardan kaçabilir.|True anomalies slip inside the dome and go undetected.",
      "Bütün normal noktalar silinir.|All normal points are deleted.",
      "Mıknatıs sayısı 100 olur.|The number of magnets becomes 100.",
      "Çok geniş bir eşik güvenlik açığı doğurur; tehlikeli aykırı noktalar yakalanamaz.|An overly wide threshold misses real outliers."
    ],
    [
      "K-Means'te bütün mıknatısları aynı köşede başlatırsak ne sorun çıkabilir?|What can go wrong if all K-Means magnets start in the same corner?",
      "Bazı kümeler birleşip bazıları bölünebilir; daha kötü (yüksek uzaklıklı) bir çözüme takılabilir.|Clusters can merge or split poorly, trapping K-Means in a worse local solution.",
      "Algoritma her zaman kesin mükemmel sonucu bulur.|The algorithm always finds the guaranteed perfect grouping.",
      "Hiçbir yıldız renklenmez.|No star gets colored.",
      "Bu yüzden K-Means++ mıknatısları baştan birbirinden uzağa akıllıca dağıtır.|That is why K-Means++ spreads initial centers far apart before iterating."
    ],
    [
      "Müzik uygulamasının benzer şarkıları kendi kendine 'Sakin', 'Enerjik', 'Odak' listelerine ayırması hangi yönteme benzer?|A music app automatically grouping similar songs into Calm, Energetic and Focus moods resembles which method?",
      "Gözetimsiz öğrenme (Kümeleme)|Unsupervised learning (Clustering)",
      "Yalnızca kural tabanlı hesap makinesi|Only a fixed rule calculator",
      "Sabit şifre çözme|Static password cracking",
      "Tempo ve ritim gibi sayısal özelliklere göre benzer şarkıları gruplamak kümelemedir.|Grouping items by similarity in numerical features is classic clustering."
    ],
    [
      "K-Means'te toplam uzaklık (inertia) puanının DÜŞÜK olması neyi gösterir?|What does a LOWER total distance (inertia) score mean in K-Means?",
      "Yıldızların kendi grup merkezlerine daha sıkı ve derli toplu toplandığını|That stars sit tighter and closer around their assigned cluster centers",
      "Yıldızların tamamen dağıldığını|That stars are scattered randomly",
      "Verilerin bozulduğunu|That the data is corrupted",
      "Aynı K değeri için daha düşük toplam uzaklık, daha kaliteli bir kümeleme demektir.|For the same K, lower inertia indicates tighter, cleaner clusters."
    ]
  ];

  var GAL_TEACHER_GUIDE = {
    target:
      "Öğrenci, gözetimsiz öğrenmede etiketsiz verilerin K-Means ile nasıl gruplandığını, 3B anlam uzayında kavram yakınlığını ve anomali tespitini deneyle açıklar.|Explain how unsupervised learning groups unlabeled data via K-Means, maps word meanings in 3D space, and detects anomalies.",
    prep:
      "İlk sekmede '1. Yıldızları bağla' ve '2. Mıknatısları kaydır' adımlarını sınıfta adım adım gösterip çocuklardan mıknatısların nereye kayacağını tahmin ettirin.|Step through Assign and Move together in Magnet game and have students predict where each 3D magnet will glide.",
    hook:
      "Önünüze hiç ismi yazmayan 30 yabancı meyve konsaydı, öğretmen olmadan bunları nasıl gruplardınız? İşte yapay zekâ da bunu yapıyor!|If you were handed 30 unfamiliar fruits with no names, how would you sort them without a teacher? That is unsupervised learning!",
    plan: [
      "Mıknatıs oyununda beyaz etiketsiz yıldızları gösterip 'Hangi yıldız hangi mıknatısa gider?' sorusunu sorun.|Show unlabeled white stars in Magnet game and ask which magnet pulls each star.",
      "Bağla → Kaydır döngüsünü 3 kez tekrarlatarak mıknatısların kendiliğinden 3 ailenin tam ortasına oturmasını izletin.|Repeat Assign → Move 3 times and watch the 3D magnets settle in the heart of each family.",
      "Doğru K avında K=2, 3, 4, 5 denettirip Dirsek Grafiği'ndeki kırılmayı kaydettirin.|Test K=2..5 in Find the right K and record where the Elbow curve bends sharply.",
      "Anlam uzayında Kedi/Roket komşularını inceletip 'Kral − Erkek + Kadın = Kraliçe' 3B vektör okunu sınıfla tartışın.|Explore word neighbourhoods and discuss the 3D 'King − Man + Woman = Queen' vector arrow.",
      "Anomali radarında 3B radar kürelerini daraltıp genişleterek yanlış alarm vs kaçan aykırı dengesini keşfettirin.|Adjust the 3D radar domes in Anomaly radar to balance false alarms against missed outliers.",
      "Kendi galaksim bölümünde çocukların kendi 3B yıldız adalarını kurup K-Means ile gruplamalarını sağlayın.|Let learners plant their own 3D star islands in My galaxy and cluster them.",
      "Başlangıç tuzağında Şanssız vs Akıllı Başlangıç (K-Means++) düellosunu karşılaştırın.|Compare Unlucky Start vs K-Means++ side-by-side in Start trap.",
      "Çıkış sorusu ve 12 soruluk kısa test ile Gözetimli vs Gözetimsiz farkını pekiştirin.|Wrap up with the exit prompt and 12-question quiz contrasting supervised vs unsupervised AI."
    ],
    variable: "Küme sayısı (K), radar eşiği ve başlangıç mıknatıs konumu|Cluster count (K), radar radius and initial magnet placement",
    control: "Aynı 3B yıldız galaksisi ve aynı K-Means kuralı|Same 3D star galaxy and same K-Means update rule",
    rows: ["A · Şanssız başlangıç|A · Unlucky start", "B · Akıllı başlangıç (K-Means++)|B · Smart start (K-Means++)"],
    cols: ["Toplam uzaklık|Total distance", "Bulunan aile|Families found", "Sonuç kalitesi|Cluster quality"],
    why: "Lab 1 (Model Atölyesi) ile Lab 7 (Anlam Galaksisi) arasındaki en büyük veri farkı nedir?|What is the biggest difference between data in Lab 1 (Model Studio) and Lab 7 (Meaning Galaxy)?",
    challenge: "Anomali radarında 0 yanlış alarm ile 4/4 aykırı yıldızı yakala ve kendi galaksinde 4 ayrı yıldız adası oluşturup grupla.|Catch 4/4 anomalies with 0 false alarms in Anomaly radar, then build and cluster 4 custom islands in My galaxy.",
    exit: "Etiketsiz veride yapay zekânın kendi kendine gruplama yapması hangi mesleklerde veya uygulamalarda işimize yarar? 2 örnek ver.|Give 2 real-world examples where grouping unlabeled data automatically is helpful.",
    answer:
      "Müzik/film önerilerinde benzer içerikleri gruplamak, uzay/tıp sensörlerinde anormal arızaları yakalamak ve banka dolandırıcılığını fark etmek.|Grouping similar songs/movies, spotting faulty space/medical sensors, and flagging fraudulent bank transactions.",
    pitfall:
      "K-Means kümelerin 'adını' (ör. Kedi veya Galaksi) bilmez; sadece 3B sayısal uzaklıklara bakarak birbirine yakın olanları aynı renge toplar.|K-Means does not know semantic names; it only groups nearby numerical coordinates together.",
    lower: "Mıknatıs oyununda sadece 3 renkli mıknatısın yıldızları kendine çekmesini izletip renkleri saydırın.|Focus on watching the 3 coloured magnets pull nearby stars in Magnet game.",
    upper: "Anlam uzayında kosinüs yakınlığı ve paralel vektör (Kral − Erkek + Kadın) geometrisini açıklattırın.|Have older learners explain vector arithmetic and similarity percentages in Meaning space."
  };

  function galInitState() {
    return {
      steps: 0,
      elbowSolved: false,
      analogiesDone: 0,
      anomalyPerfect: false,
      customStars: 0,
      duelDone: false
    };
  }

  window.__KODERA_GAL__ = {
    CLUSTER_COLORS: CLUSTER_COLORS,
    THREE_GALAXY: THREE_GALAXY,
    FOUR_GALAXY: FOUR_GALAXY,
    WORD_EMBEDDINGS: WORD_EMBEDDINGS,
    ANALOGIES: ANALOGIES,
    ANOMALY_GALAXY: ANOMALY_GALAXY,
    DUEL_GALAXY: DUEL_GALAXY,
    dist3: dist3,
    initCentroids: initCentroids,
    assignClusters: assignClusters,
    moveCentroids: moveCentroids,
    computeInertia: computeInertia,
    runKMeansFull: runKMeansFull,
    computeElbowCurve: computeElbowCurve,
    findNearestWords: findNearestWords,
    evaluateAnomalyRadar: evaluateAnomalyRadar,
    GAL_COVER_SVG: GAL_COVER_SVG,
    GAL_BADGE_SVG: GAL_BADGE_SVG,
    GAL_MISSIONS: GAL_MISSIONS,
    GAL_QUIZZES: GAL_QUIZZES,
    GAL_TEACHER_GUIDE: GAL_TEACHER_GUIDE,
    galInitState: galInitState
  };
})();
