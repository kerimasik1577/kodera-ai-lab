/*
 * Kodera AI Lab — Lab 12: Akıllı Sistem Mucidi (3D Swarm Intelligence / Boids & 12-Week Capstone)
 *
 * 100% offline multi-agent simulation + 12-week semester synthesis:
 *   - Real 3D Boids rules evaluator (Separation, Alignment, Cohesion -> live Harmony Score)
 *   - Storm obstacle avoidance evaluator
 *   - 4-Beacon Eco-Island cooperative rescue mission
 *   - 4-Pillar AI System Architect Capstone (Sensors + Brain + Swarm/Reward + Ethics/Safety)
 *   - 6 missions, 12 bilingual quizzes, and Teacher Lesson Guide
 */
(function initKoderaSwarm() {
  var BEACONS = [
    { id: 0, name: "Kuzey Koyu|North Bay", x: -1.85, y: 0.95, z: -1.35 },
    { id: 1, name: "Doğu Tepesi|East Hill", x: 1.9, y: 1.15, z: -1.1 },
    { id: 2, name: "Güney Feneri|South Beacon", x: 1.55, y: 0.95, z: 1.65 },
    { id: 3, name: "Batı Ormanı|West Woods", x: -1.65, y: 1.05, z: 1.45 }
  ];

  var STORMS = [
    { x: 0.0, y: 1.35, z: -0.95, r: 0.72 },
    { x: 0.65, y: 1.35, z: 0.95, r: 0.68 }
  ];

  function evalBoidsHarmony(sep, ali, coh) {
    // Explicit safety + alignment + cohesion evaluation — NEVER report 97% while unsafe!
    var s = Math.max(0, Math.min(100, Number(sep) || 0));
    var a = Math.max(0, Math.min(100, Number(ali) || 0));
    var c = Math.max(0, Math.min(100, Number(coh) || 0));
    var sepSafe = s >= 40 && s <= 90;
    var aliOk = a >= 50;
    var cohOk = c >= 40 && c <= 92;

    var sepScore = s < 40 ? Math.round(s * 1.8) : s > 90 ? Math.max(40, Math.round(100 - (s - 90) * 3.5)) : 96;
    var aliScore = a < 50 ? Math.round(a * 1.55) : Math.min(98, Math.round(80 + (a - 50) * 0.36));
    var cohScore = c < 40 ? Math.round(c * 1.8) : c > 92 ? Math.max(40, Math.round(100 - (c - 92) * 3.5)) : 96;

    var rawHarmony = Math.round((sepScore + aliScore + cohScore) / 3);
    var collisionRisk = s < 40;
    // Cap harmony whenever collision safety is violated so displayed score and pass check stay strictly consistent
    var harmony = collisionRisk ? Math.min(76, rawHarmony) : Math.min(99, rawHarmony);
    var solved = sepSafe && aliOk && cohOk && harmony >= 85;
    var failReason = "";
    if (!sepSafe) {
      failReason =
        s < 40
          ? "Mesafeni koru (%" + s + ") çok düşük: dronlar çarpışma riskinde! Güvenli mesafe için artır.|Keep your distance (" + s + "%) is too low: drones risk colliding! Increase it for safe spacing."
          : "Mesafeni koru (%" + s + ") çok yüksek: dronlar birbirinden çok uzaklaşıyor; biraz düşür.|Keep your distance (" + s + "%) is too high: drones scatter apart; lower it slightly.";
    } else if (!aliOk) {
      failReason = "Aynı yöne uç (%" + a + ") düşük: dronlar ortak yön tutturamıyor; biraz artır.|Fly the same way (" + a + "%) is too low: drones cannot hold a common heading; raise it.";
    } else if (!cohOk) {
      failReason =
        c < 40
          ? "Takıma yakın kal (%" + c + ") düşük: sürü bütünlüğü dağılıyor; biraz artır.|Stay close to the team (" + c + "%) is too low: the flock drifts apart; raise it."
          : "Takıma yakın kal (%" + c + ") çok yüksek: dronlar merkeze sıkışıyor; biraz düşür.|Stay close to the team (" + c + "%) is too high: drones crowd the center; lower it slightly.";
    }
    return {
      harmony: harmony,
      sepScore: sepScore,
      aliScore: aliScore,
      cohScore: cohScore,
      sepSafe: sepSafe,
      aliOk: aliOk,
      cohOk: cohOk,
      collisionRisk: collisionRisk,
      solved: solved,
      failReason: failReason
    };
  }

  function evalStormSafety(avoidRadius, sensorOn) {
    var rad = Math.max(0.5, Math.min(2.0, Number(avoidRadius) || 0.75));
    if (!sensorOn) {
      return {
        collisions: 7,
        safetyPct: 38,
        solved: false,
        reason: "Fırtına sensörü kapalı olduğu için drone'lar kırmızı fırtına bölgelerini algılayamıyor!|Storm sensor is off, so drones cannot detect red storm zones!"
      };
    }
    var collisions = rad >= 1.25 ? 0 : rad >= 0.95 ? 2 : 5;
    var safetyPct = collisions === 0 ? 98 : collisions === 2 ? 76 : 50;
    return {
      collisions: collisions,
      safetyPct: safetyPct,
      solved: collisions === 0,
      reason:
        collisions === 0
          ? "Tüm dronlar fırtına alanından güvenli yay çizerek geçti (0 çarpışma)!|All drones curved safely around both storm domes (0 collisions)!"
          : "Kaçınma mesafesi (" + rad.toFixed(2) + " m) dar kaldığı için " + collisions + " fırtına çarpışması yaşandı — daha uzaktan dönmeleri için mesafeyi artır!|Avoidance distance (" + rad.toFixed(2) + " m) is too tight (" + collisions + " collisions) — widen the distance so drones turn earlier!"
    };
  }

  // Deterministic step-by-step flight physics simulator tying rescue outcomes directly to drone paths & storm avoidance!
  function simulateRescueMission(opts) {
    var cfg = opts || {};
    var sensorOn = !!cfg.sensorOn;
    var avoidRadius = Math.max(0.5, Math.min(2.0, Number(cfg.avoidRadius) || 0.75));
    var strategy = cfg.strategy === "single" ? "single" : "parallel";
    var maxSteps = Number.isInteger(cfg.maxSteps) ? Math.max(1, Math.min(96, cfg.maxSteps)) : 96;
    var speed = 0.072;
    var arrivalTol = 0.28;
    var stormCoreScale = 0.88;

    // Launch positions chosen so direct routes cross storm paths if avoidance is off/too small
    var squads =
      strategy === "parallel"
        ? [
            { x: 0.58, z: -0.62, targets: [0], tIdx: 0, alive: true, hitMask: 0 },
            { x: -0.68, z: -0.82, targets: [1], tIdx: 0, alive: true, hitMask: 0 },
            { x: -0.22, z: 0.28, targets: [2], tIdx: 0, alive: true, hitMask: 0 },
            { x: 1.28, z: 0.68, targets: [3], tIdx: 0, alive: true, hitMask: 0 }
          ]
        : [{ x: 0.58, z: -0.62, targets: [0, 1, 2, 3], tIdx: 0, alive: true, hitMask: 0 }];

    var rescuedMask = [0, 0, 0, 0];
    var timeline = [];
    var collisions = 0;
    var stepsUsed = 0;
    var glancing = sensorOn && avoidRadius >= 1.05 && avoidRadius < 1.25;

    for (var step = 1; step <= maxSteps; step++) {
      stepsUsed = step;
      var anyActive = false;
      for (var d = 0; d < squads.length; d++) {
        var dr = squads[d];
        if (!dr.alive || dr.tIdx >= dr.targets.length) continue;
        anyActive = true;

        var bIdx = dr.targets[dr.tIdx];
        var tgt = BEACONS[bIdx];
        var dx = tgt.x - dr.x;
        var dz = tgt.z - dr.z;
        var distT = Math.hypot(dx, dz) + 1e-6;
        var vx = dx / distT;
        var vz = dz / distT;

        if (sensorOn) {
          for (var si = 0; si < STORMS.length; si++) {
            var stm = STORMS[si];
            var sx = dr.x - stm.x;
            var sz = dr.z - stm.z;
            var sd = Math.hypot(sx, sz) + 1e-6;
            // Effective sensor buffer scales with avoidRadius, capped so nearby beacons stay reachable
            var detectR = Math.min(stm.r + 0.56, stm.r + Math.max(0.05, (avoidRadius - 0.55) * 0.85));
            if (sd < detectR) {
              var nearGoalAtten = distT < 0.65 ? Math.max(0.35, distT / 0.65) : 1;
              var strength = ((detectR - sd) / detectR) * (avoidRadius >= 1.25 ? 2.9 : 0.72) * nearGoalAtten;
              var rx = sx / sd;
              var rz = sz / sd;
              // Tangential swirl around storm dome so drone curves smoothly instead of stalling
              var tx = -rz;
              var tz = rx;
              vx += (rx + tx * 0.85) * strength;
              vz += (rz + tz * 0.85) * strength;
            }
          }
        }

        var vMag = Math.hypot(vx, vz) + 1e-6;
        dr.x += (vx / vMag) * speed;
        dr.z += (vz / vMag) * speed;

        // Real storm collision check
        var hitStormIdx = -1;
        for (var si2 = 0; si2 < STORMS.length; si2++) {
          var stm2 = STORMS[si2];
          if (Math.hypot(dr.x - stm2.x, dr.z - stm2.z) < stm2.r * stormCoreScale) {
            hitStormIdx = si2;
            break;
          }
        }
        if (hitStormIdx >= 0) {
          if (glancing) {
            var bit = 1 << hitStormIdx;
            if (!(dr.hitMask & bit)) {
              dr.hitMask |= bit;
              collisions++;
            }
            // Borderline margin: drone clips storm edge, logs collision, deflects outward and keeps flying
            var stHit = STORMS[hitStormIdx];
            var hx = dr.x - stHit.x;
            var hz = dr.z - stHit.z;
            var hd = Math.hypot(hx, hz) + 1e-6;
            var pushR = stHit.r * stormCoreScale + 0.05;
            dr.x = stHit.x + (hx / hd) * pushR - (hz / hd) * 0.06;
            dr.z = stHit.z + (hz / hd) * pushR + (hx / hd) * 0.06;
          } else {
            collisions++;
            dr.alive = false;
            continue;
          }
        }

        // Real beacon arrival check
        if (Math.hypot(dr.x - tgt.x, dr.z - tgt.z) <= arrivalTol) {
          if (!rescuedMask[bIdx]) {
            rescuedMask[bIdx] = 1;
            timeline.push({ step: step, beaconIdx: bIdx });
          }
          dr.tIdx++;
        }
      }
      if (!anyActive || rescuedMask[0] + rescuedMask[1] + rescuedMask[2] + rescuedMask[3] === 4) break;
    }

    var rescuedCount = rescuedMask[0] + rescuedMask[1] + rescuedMask[2] + rescuedMask[3];
    var unvisitedBeacons = BEACONS.filter(function (_, idx) { return !rescuedMask[idx]; }).map(function (b) { return b.id; });
    var unvisitedCount = unvisitedBeacons.length;
    var collisionFailed = collisions > 0;
    var unvisitedFailed = unvisitedCount > 0;
    var solved = rescuedCount === 4 && collisions === 0;
    var failReason = "";
    if (!solved) {
      if (collisionFailed && !unvisitedFailed) {
        failReason = "4/4 hedefe ulaşıldı, ancak " + collisions + " fırtına çarpışması oldu — çarpışmalı uçuş başarılı sayılmaz! Kaçınma mesafesini artır.|All 4/4 targets were reached, but " + collisions + " storm collision(s) occurred — a flight with collisions does not pass! Widen the avoidance distance.";
      } else if (!sensorOn) {
        failReason = "Fırtına sensörü kapalı: " + collisions + " çarpışma oldu ve " + unvisitedCount + " hedef ziyaret edilmedi (" + rescuedCount + "/4).|Storm sensor was off: " + collisions + " collision(s) occurred and " + unvisitedCount + " target(s) were not visited (" + rescuedCount + "/4).";
      } else if (collisionFailed && unvisitedFailed) {
        failReason = "Kaçınma mesafesi (" + avoidRadius.toFixed(2) + " m) dar: " + collisions + " çarpışma oldu ve " + unvisitedCount + " hedef ziyaret edilmedi (" + rescuedCount + "/4). Mesafeyi artır!|Avoidance distance (" + avoidRadius.toFixed(2) + " m) was too tight: " + collisions + " collision(s) and " + unvisitedCount + " unvisited target(s) (" + rescuedCount + "/4). Widen the distance!";
      } else if (strategy === "single") {
        failReason = "0 çarpışma, ancak " + unvisitedCount + " hedef ziyaret edilmedi (" + rescuedCount + "/4). Tek sıralı uçuş süre sınırında (" + maxSteps + " adım) yetişemedi; paralel sürü paylaşımını seç.|0 collisions, but " + unvisitedCount + " target(s) were not visited (" + rescuedCount + "/4). Sequential flight ran out of time (" + maxSteps + " steps); switch to parallel swarm split.";
      } else {
        failReason = "0 çarpışma, ancak " + unvisitedCount + " hedef ziyaret edilmedi (" + rescuedCount + "/4). Ayarlarını kontrol et.|0 collisions, but " + unvisitedCount + " target(s) were not visited (" + rescuedCount + "/4). Check your settings.";
      }
    }

    return {
      rescuedMask: rescuedMask,
      rescuedCount: rescuedCount,
      unvisitedCount: unvisitedCount,
      unvisitedBeacons: unvisitedBeacons,
      collisionFailed: collisionFailed,
      unvisitedFailed: unvisitedFailed,
      collisions: collisions,
      stepsUsed: stepsUsed,
      timeline: timeline,
      solved: solved,
      failReason: failReason
    };
  }

  function evalSwarmScale(count) {
    var c = Math.max(1, Math.min(20, Math.round(Number(count) || 2)));
    // Realistic parallel speedup with diminishing returns from coordination overhead
    var scanSec = Math.max(3, Math.round(36 / (1 + (c - 1) * 0.58)));
    return { count: c, scanSec: scanSec };
  }

  // 3 realistic neutral options per pillar (2 valid engineering trade-offs + 1 flawed choice) -> 16 passing designs!
  var CAPSTONE_PILLARS = {
    sensor: [
      { id: "timed_route", label: "Zamanlayıcılı Sabit Rota|Fixed Timed Route", score: 8, flaw: true, note: "Fırtına ve engelleri anlık algılayamadığı için uçuşta çarpışma riski taşır.|Cannot sense moving storms or obstacles, causing collision risk." },
      { id: "vision_radar", label: "Kamera + Fırtına Radarı|Camera + Storm Radar", score: 25, flaw: false, note: "Görsel nesne tanıma ve fırtına mesafe ölçümünü dengeler; biraz daha fazla enerji kullanır.|Balances visual recognition and storm ranging with slightly higher battery draw." },
      { id: "lidar_thermal", label: "LiDAR + Termal Tarayıcı|LiDAR + Thermal Scanner", score: 23, flaw: false, note: "Gece ve yoğun siste yüksek güvenlik sağlar; renk ayrıntıları daha sınırlıdır.|Strong in fog and darkness, trading off fine colour detail." }
    ],
    brain: [
      { id: "static_map", label: "Eski Harita Ezberi|Memorised Static Map", score: 9, flaw: true, note: "Yeni hava koşullarına ve değişen hedef konumlarına uyum sağlayamaz.|Overfits to past maps and fails when hazards shift." },
      { id: "nn_cluster", label: "Sinir Ağı + Kümeleme Planlayıcı|Neural Net + Cluster Planner", score: 25, flaw: false, note: "Hedefleri bölgelere ayırıp engelleri anlık sınıflandırır; eğitim verisi kalitesine bağlıdır.|Clusters targets and classifies hazards live; requires well-balanced training data." },
      { id: "hybrid_ml", label: "Hibrit Kural + Hafif ML Modeli|Hybrid Rules + Compact ML", score: 22, flaw: false, note: "Düşük işlem gücüyle açıklanabilir ve hızlı kararlar verir; karmaşık şekillerde daha sadedir.|Fast, interpretable decisions on low power with simpler perception." }
    ],
    reward: [
      { id: "speed_only", label: "Yalnızca En Kısa Süre Puanı|Fastest Time Only", score: 8, flaw: true, note: "Güvenlik cezası olmadığı için drone'ları fırtına içinden kestirmeye iter.|Without safety penalties, drones cut dangerously through storms." },
      { id: "rescue_safety", label: "Kurtarma + Güvenli Uçuş Dengesi|Rescue + Safe Flight Balance", score: 25, flaw: false, note: "Hedef kurtarmayı ödüllendirirken çarpışma ve aşırı pil tüketimini cezalandırır.|Rewards rescues while penalising collisions and excessive battery drain." },
      { id: "energy_coop", label: "Enerji Tasarruflu İş Birliği|Energy-Aware Cooperation", score: 22, flaw: false, note: "En yakın drone'u görevlendirip menzili uzatır; biraz daha temkinli hızda uçar.|Assigns the nearest drone to extend range at slightly slower speed." }
    ],
    ethics: [
      { id: "full_auto_all_data", label: "Tam Otomatik + Sınırsız Kayıt|Full Auto + Unrestricted Data", score: 8, flaw: true, note: "Kişisel veriyi sınırlamaz ve uç durumlarda insan durdurma/itiraz mekanizması içermez.|Lacks data minimization and provides no human override in edge cases." },
      { id: "privacy_human", label: "Gizlilik Kalkanı + İnsan Onayı|Privacy Shield + Human Override", score: 25, flaw: false, note: "Yüz/kimlik verisini korur ve belirsiz acil kararlarda insan operatörü devrede tutar.|Protects privacy and keeps a human operator in charge of uncertain cases." },
      { id: "minimal_audit", label: "Veri Minimizasyonu + Şeffaf Günlük|Data Minimization + Audit Log", score: 23, flaw: false, note: "Yalnızca görev verisi toplar, kararları kaydeder ve acil insan durdurma freni sunar.|Collects minimal data, logs decisions transparently and offers an emergency stop." }
    ]
  };

  function evalCapstone(picks) {
    var p = picks || {};
    var sObj = CAPSTONE_PILLARS.sensor.find(function (x) { return x.id === p.sensor; }) || CAPSTONE_PILLARS.sensor[0];
    var bObj = CAPSTONE_PILLARS.brain.find(function (x) { return x.id === p.brain; }) || CAPSTONE_PILLARS.brain[0];
    var rObj = CAPSTONE_PILLARS.reward.find(function (x) { return x.id === p.reward; }) || CAPSTONE_PILLARS.reward[0];
    var eObj = CAPSTONE_PILLARS.ethics.find(function (x) { return x.id === p.ethics; }) || CAPSTONE_PILLARS.ethics[0];
    var total = sObj.score + bObj.score + rObj.score + eObj.score;
    var flaws = [sObj, bObj, rObj, eObj].filter(function (o) { return o.flaw; });
    var ready = flaws.length === 0 && total >= 88;
    var tradeoffs = [sObj, bObj, rObj, eObj].map(function (o) { return o.note; });
    var reasons = flaws.map(function (o) { return o.label + " → " + o.note; });
    return {
      total: total,
      ready: ready,
      flawCount: flaws.length,
      reasons: reasons,
      tradeoffs: tradeoffs,
      hasStormSensor: !sObj.flaw
    };
  }

  var SWARM_COVER_SVG = "__KODERA_SWARM_COVER_WEBP__";
  var SWARM_BADGE_SVG = "__KODERA_SWARM_BADGE_WEBP__";

  var SWARM_MISSIONS = [
    [
      "Sürü kuralları|Swarm rules",
      "Mesafeni koru, Aynı yöne uç ve Takıma yakın kal kurallarını sırayla dengeleyerek 10 dronu çarpışmasız ve uyumlu (%85+) bir sürüye dönüştür!|Balance Keep your distance, Fly the same way, and Stay close to the team to guide 10 drones into a safe, harmonious flock (85%+)!",
      "Mesafeni koru çok düşük kalırsa diğer iki ayar yüksek olsa bile sürü neden güvenli sayılmaz?|Why is a swarm unsafe when Keep your distance is too low, even if the other two rules are high?",
      "Önce vurgulu kuralı ayarla: çarpışma varsa Mesafeni koru’yu, yön dağınıksa Aynı yöne uç’u, sürü kopuyorsa Takıma yakın kal’ı düzenle.|Adjust the highlighted rule first: Keep your distance for collisions, Fly the same way for heading, and Stay close to the team for cohesion."
    ],
    [
      "Fırtınadan kaç|Dodge storms",
      "Fırtına sensörünü aç, tehlikeden ne kadar uzakta döneceklerini ayarla ve uçuşu dene: 0 çarpışmaya ulaş!|Turn on the storm sensor, set how far from danger drones should turn, and test the flight to reach 0 collisions!",
      "Sensör kapalıyken veya kaçınma mesafesi çok kısayken uçuşta ne oldu?|What happened during flight when the sensor was off or avoidance distance was too short?",
      "Önce sensörü açıp kaçınma halkasını gör, mesafeyi genişlet ve her değişiklikten sonra “Uçuşu dene”ye bas.|Turn on the sensor to see the avoidance ring, widen the distance, and press “Test flight” after each change."
    ],
    [
      "Kurtarma görevi|Rescue mission",
      "Sırayla sensör, mesafe, görev paylaşımı ve uçuş simülasyonunu ayarla: 0 çarpışmayla 4 hedefin hepsine ulaş!|Configure sensor, distance, task sharing, and simulation in order: reach all 4 targets with 0 collisions!",
      "Başarısız bir uçuşta çarpışma hatasıyla ziyaret edilmeyen hedef hatası arasında nasıl bir fark gördün?|In a failed run, what difference did you notice between collision failures and unvisited targets?",
      "Sonuçta çarpışma varsa sensör ve mesafeyi, ziyaret edilmeyen hedef varsa görev paylaşımını değiştirip tekrar simüle et.|If collisions occur adjust sensing and distance; if targets stay unvisited switch task sharing and retry."
    ],
    [
      "Kendi AI sistemim|My AI system",
      "Beş konudan birini seç. İki veri, eşik, iki model ve insan kontrolü gerekçeni tamamlayıp portfolyo özetini oluştur.|Choose one of five topics. Complete two signals, a threshold, two models, and your human oversight rationale to build your portfolio summary.",
      "Hangi hatayı azaltmayı seçtin ve insan kontrolü kimi koruyor?|Which error did you choose to reduce, and who does human oversight protect?",
      "Takılırsan her adımdaki “Bir örnek göster”i incele, ama kendi seçimini kendin yaz. A ve B modellerini aynı 8 örnekte karşılaştır.|If stuck, inspect “Show an example” on any step, then write your own answer. Compare models A and B on the same 8 cases."
    ],
    [
      "Sürü boyutu|Swarm size",
      "Aynı adada 2, 8 ve 14 dronluk tarama sürelerini otomatik kaydet; 2→8 ve 8→14 geçişlerinde kazanılan süreleri karşılaştır.|Auto-record scan times for 2, 8, and 14 drones on the same island; compare time saved across 2→8 and 8→14.",
      "İkinci +6 drone neden ilk +6 drone kadar süre kazandırmadı?|Why did the second +6 drones save less time than the first +6 drones?",
      "2, 8 ve 14 dronun kayıtlı sürelerine ve iki geçişin kazanç kartlarına bakıp gözlem sorusunu yanıtla.|Compare the recorded times for 2, 8, and 14 drones and both transition savings cards, then answer the check."
    ],
    [
      "Tek vs Sürü|Solo vs Swarm",
      "Aynı adada 1 drone ile 10 dronu yarıştır; sonuçtan sonra dayanıklılığı ve bu senaryonun sınırlarını değerlendir!|Compare 1 drone against 10 drones on the same island; after seeing the result, evaluate resilience and the scenario’s limits!",
      "Bir drone arızalandığında tek robotlu sistem mi yoksa sürü mü görevi sürdürebilir? Bu sonuç her durumda hız garantisi verir mi?|If one drone fails, can a solo system or a swarm keep working? Does this guarantee speed in every case?",
      "“Final Yarışını Başlat”a bas, iki sonucu incele ve mezuniyet sorusunu yanıtla.|Press “Start Finale Race”, inspect both outcomes, and answer the graduation question."
    ]
  ];

  var SWARM_QUIZZES = [
    [
      "Sürü zekâsında (Boids) kuşların veya drone'ların çarpışmadan birlikte uçmasını sağlayan 3 temel kural nedir?|What are the 3 core Boids rules that let birds or drones flock without colliding?",
      "Ayrılma (çarpışma önleme), Hizalanma (aynı yön) ve Birlik (gruba yakın kalma)|Separation (avoid collisions), Alignment (match direction) and Cohesion (stay together)",
      "Sadece rastgele dönmek|Only spinning randomly",
      "Tek bir çizgide durmak|Standing still in one spot",
      "Bu 3 basit yerel kural merkezi bir lider olmadan büyüleyici kolektif davranış (emergence) doğurur.|Those 3 simple local rules produce emergent coordinated flocking with no central boss."
    ],
    [
      "Sürü zekâsında 'belirme / kendiliğinden düzen' (emergence) ne demektir?|What does 'emergence' mean in swarm intelligence?",
      "Basit kuralları izleyen çok sayıda ajanın birlikte karmaşık ve akıllı bir düzen oluşturması|Complex, smart collective behaviour arising from many simple agents following local rules",
      "Sadece tek bir dev bilgisayarın her şeyi yönetmesi|One giant boss computer micromanaging every step",
      "Tüm drone'ların kapanması|Turning all drones off",
      "Karınca kolonileri ve kuş sürüleri doğadaki en güzel emergence örnekleridir.|Ant colonies and bird flocks are nature’s classic examples of emergence."
    ],
    [
      "Bir kurtarma görevinde 10'lu drone sürüsünün tek bir robota göre en büyük dayanıklılık avantajı nedir?|What is a 10-drone swarm’s biggest resilience advantage over a single robot in rescue missions?",
      "Bir drone arızalansa bile diğer 9 drone görevi paylaşarak tamamlayabilir.|Even if one drone fails, the remaining 9 continue and complete the mission.",
      "Tek robot her zaman 10 kat daha hızlıdır.|A single robot is always 10x faster.",
      "Sürünün hiç pile ihtiyacı yoktur.|Swarms never need batteries.",
      "Dağıtık (merkeziyetsiz) sürü sistemleri tek nokta arızasına karşı çok dayanıklıdır.|Decentralised swarms avoid single points of failure."
    ],
    [
      "Boids kurallarında 'Ayrılma' (Separation) kuralını 0 yaparsak 3B sürüye ne olur?|What happens if we set the 'Separation' rule to 0 in a 3D swarm?",
      "Drone'lar birbirine çok yaklaşıp üst üste biner ve çarpışır.|Drones crowd together and collide with one another.",
      "Drone'lar mükemmel aralıkla uçar.|Drones maintain perfect spacing.",
      "Fırtınalar kaybolur.|Storms disappear.",
      "Ayrılma kuralı her ajanın kişisel güvenlik mesafesini korur.|Separation maintains safe personal distance between neighbouring agents."
    ],
    [
      "12 haftalık yapay zekâ eğitiminde gördüğümüz 'Gözetimli Öğrenme' (Lab 1) ile 'Gözetimsiz Öğrenme' (Lab 7) arasındaki fark nedir?|What is the difference between Supervised (Lab 1) and Unsupervised Learning (Lab 7)?",
      "Gözetimli öğrenmede etiketli örnekler vardır; gözetimsiz öğrenme etiketsiz veriden gruplar keşfeder.|Supervised uses labeled examples; unsupervised discovers clusters from unlabeled data.",
      "İkisi tamamen aynı şeydir.|They are completely identical.",
      "Gözetimsiz öğrenme yalnızca metin yazar.|Unsupervised learning only writes text.",
      "Etiketlerin varlığı bu iki temel makine öğrenmesi dalını birbirinden ayırır.|The presence or absence of labels defines these two core ML paradigms."
    ],
    [
      "12 haftalık kursta öğrendiğimiz 'Pekiştirmeli Öğrenme' (Lab 5) neyle öğrenir?|How does Reinforcement Learning (Lab 5) learn?",
      "Deneme-yanılma yaparak aldığı ödül ve ceza sinyalleriyle|Through trial-and-error feedback from rewards and penalties",
      "Yalnızca önceden çizilmiş haritaları ezberleyerek|Only by memorising static drawings",
      "Ses frekanslarıyla|Only through audio pitch",
      "RL ajanları doğru ödül tasarımıyla karmaşık hedeflere kendi kendine strateji geliştirir.|RL agents discover strategies through well-aligned reward signals."
    ],
    [
      "Gerçek dünyada akıllı bir kurtarma drone sistemi tasarlarken hangi 4 bileşen birlikte çalışmalıdır?|Which 4 pillars should work together in a real-world smart rescue drone system?",
      "Güvenilir sensörler, iyi eğitilmiş model/beyin, doğru ödül/iş birliği kuralı ve etik/güvenlik denetimi|Reliable sensors, well-trained model, aligned reward/coordination and ethics/safety oversight",
      "Yalnızca parlak LED ışıklar|Only bright LED lights",
      "Sadece rastgele tahminler|Only random guessing",
      "Gerçek yapay zekâ ürünleri veri, model, etkileşim ve güvenlik/etik sütunlarının bütünüdür.|Real AI systems unite data/sensors, models, action policies and safety/ethics."
    ],
    [
      "Bir yapay zekâ sistemi %98 doğru çalışıyor olsa bile neden mutlaka 'insan güvenlik freni' bulunmalıdır?|Even if an AI system is 98% accurate, why must it include a human safety override?",
      "Kalan %2'lik beklenmedik uç durumlarda (fırtına, yanlış algılama) can/mal güvenliğini korumak için|To protect safety during the remaining 2% unexpected edge cases or misreadings",
      "İnsanların canı sıkılmasın diye|Just to keep people busy",
      "Çünkü %98 çok kötü bir puandır|Because 98% is useless",
      "Özellikle gerçek dünya robotik ve sağlık sistemlerinde uç durum güvenliği hayati önem taşır.|In real-world robotics and safety-critical domains, edge-case overrides save lives."
    ],
    [
      "Doğada hangi canlılar sürü zekâsına (swarm intelligence) ilham verir?|Which creatures in nature inspire swarm intelligence algorithms?",
      "Karınca kolonileri, bal arıları ve göç eden kuş sürüleri|Ant colonies, honeybees and flocking birds",
      "Yalnızca kayalar|Only rocks",
      "Tek başına duran ağaçlar|Single stationary trees",
      "Karınca kolonisi optimizasyonu ve kuş sürüsü (Boids) algoritmaları doğadan esinlenmiştir.|Ant Colony Optimization and Boids flocking are directly bio-inspired."
    ],
    [
      "Aşağıdakilerden hangisi 12 haftalık Yapay Zekâ Akademisi'nin en önemli altın ilkesidir?|Which of the following is the golden takeaway of the 12-week AI Academy?",
      "Yapay zekâ sihir değildir; veri, matematik ve insan sorumluluğuyla çalışan güçlü bir araçtır!|AI is not magic — it is a powerful tool built on data, math and human responsibility!",
      "Yapay zekâ her zaman %100 hatasız ve kusursuzdur.|AI is always 100% flawless and infallible.",
      "Yapay zekâyı sadece yetişkin bilim insanları anlayabilir.|Only adult scientists can understand AI.",
      "Veriyi, modeli, sınırları ve etiği anlayan her genç sorumlu bir yapay zekâ mucidi olabilir!|Every learner who understands data, models, limits and ethics can be a responsible AI creator!"
    ],
    [
      "Sürüde 'Birlik' (Cohesion) kuralını aşırı küçük (0) yaparsak ne olur?|What happens if we set 'Cohesion' to 0 in a flock?",
      "Drone'lar bir arada kalamayıp adanın dört bir yanına dağılır.|Drones fail to stay grouped and drift apart across the sky.",
      "Drone'lar tek bir noktaya yapışır.|Drones glue into one single spot.",
      "Hiçbir drone hareket etmez.|No drone moves.",
      "Birlik kuralı komşu ajanları nazikçe sürü merkezine doğru çeker.|Cohesion gently steers neighbours toward their local group center."
    ],
    [
      "Kendi yapay zekâ projeni tasarlarken ilk atman gereken en doğru adım nedir?|What is the smartest first step when designing your own AI project?",
      "Çözmek istediğin gerçek problemi, ihtiyacın olan adil veriyi ve güvenlik sınırlarını netleştirmek|Clearly define the real problem, the fair data needed and the safety boundaries",
      "Veriye hiç bakmadan rastgele kod yazmak|Write random code without checking any data",
      "İnsanların kişisel şifrelerini toplamak|Collect people’s private passwords",
      "İyi problem tanımı, temiz/adil veri ve etik tasarım başarılı her AI projesinin temelidir.|Clear problem framing, clean/fair data and ethical guardrails start every great AI project."
    ]
  ];

  var SWARM_TEACHER_GUIDE = {
    target:
      "Öğrenci, sürü zekâsı (Boids) kurallarını 3B kurtarma drone filosu üzerinde deneyimler ve 12 haftalık tüm AI kavramlarını kendi akıllı sistem tasarımında birleştirir.|Experience 3D Boids swarm rules on a rescue drone fleet and synthesize all 12 weeks of AI concepts in a capstone system.",
    prep:
      "İlk sekmede 3B Eko-Ada üzerindeki 10 drone'un 3 basit kuralla nasıl uyumlu uçtuğunu gösterin; ardından 4. sekmede dönem sonu projesini sınıfla kutlayın!|Showcase the 10-drone 3D Eco-Island flock in Tab 1, then celebrate the 12-week Capstone Builder in Tab 4!",
    hook:
      "Binlerce kuş gökyüzünde bir lider olmadan çarpışmadan nasıl dans eder — ve biz 12 haftada öğrendiklerimizle kendi akıllı kurtarma sistemimizi nasıl kurarız?|How do thousands of birds dance without a leader — and how can we combine all 12 weeks into our own rescue AI?",
    plan: [
      "Sürü kurallarında Ayrılma, Hizalanma ve Birlik kaydırıcılarıyla 3B drone filosunu %85+ uyuma getirin.|Tune Separation, Alignment and Cohesion to hit 85%+ flock harmony.",
      "Fırtınadan kaçta 3B fırtına sensörünü açıp 0 çarpışmayla güvenli uçuşu sağlayın.|Enable the 3D storm sensor for 0-collision flight.",
      "Kurtarma görevinde 4 acil işaretçiyi sürüyle eşzamanlı kurtartın.|Deploy the fleet across all 4 Eco-Island beacons.",
      "Dördüncü görevde bir problem seçtirin. İki modelin sonuçlarını ve insan denetiminin rolünü proje raporuyla sundurun.|In mission four, choose a problem. Present the two models and the role of human oversight using the project report.",
      "Tek vs Sürü düellosu ve 12 soruluk final testiyle 12 haftalık Kodera AI Lab mezuniyet sertifikasını verin!|Celebrate graduation with Solo vs Swarm duel, the final quiz and certificates!"
    ],
    variable: "Boids kuralları, fırtına sensörü yarıçapı ve sürü boyutu|Boids weights, storm sensor radius and swarm size",
    control: "Aynı 3B Eko-Ada ve aynı 4 acil kurtarma noktası|Same 3D Eco-Island and same 4 rescue beacons",
    rows: ["A · Tek Robot|A · Solo Drone", "B · 10'lu İş Birlikçi Sürü|B · 10-Drone Swarm"],
    cols: ["Kurtarma süresi|Rescue time", "Arıza dayanıklılığı|Resilience", "Ada taraması|Coverage"],
    why: "12 haftalık yolculukta teknik becerilerin (veri, sinir ağı, görü, RL) yanına neden güvenlik ve etik de ekledik?|Why did our 12-week journey pair technical skills with safety and ethics?",
    challenge: "Başka bir konuda ikinci bir rapor oluştur. Aynı eşik neden farklı hatalar üretti?|Create a second report on a different topic. Why did the same threshold produce different errors?",
    exit: "12 haftada öğrendiğin tüm yapay zekâ dallarından seni en çok heyecanlandıran hangisi oldu ve onunla dünyadaki hangi sorunu çözmek isterdin?|Which AI field from our 12 weeks excited you most, and what real-world problem would you solve with it?",
    answer:
      "Açık uçlu değerlendirme: Öğrencinin seçtiği AI yöntemini (görü, ses, sinir ağı, RL, kümeleme, sürü) somut bir problem ve etik/güvenlik önlemiyle eşleştirmesi beklenir.|Open-ended reflection connecting a learned AI method to a real problem plus a safety/ethics safeguard.",
    pitfall:
      "Sürü zekâsında her ajan diğer bütün ajanları değil, yalnızca yakın komşularını görür; düzen yerel etkileşimlerden kendiliğinden doğar.|Swarm agents only observe nearby neighbours; global order emerges automatically from local rules.",
    lower: "3B adadaki 10 beyaz-altın drone'un fırtına kırmızı kürelerinden nasıl kavis çizerek kaçtığını izletin.|Watch the 10 white-and-gold drones curve gracefully around the red 3D storm domes.",
    upper: "Merkezi kontrol vs dağıtık sürü mimarisinin ölçeklenebilirlik ve hata toleransı farklarını tartıştırın.|Compare centralised control vs decentralised swarm scalability and fault tolerance."
  };

  function swarmInitState() {
    return {
      harmony: 0,
      stormSafe: false,
      rescued: false,
      capstoneScore: 0,
      sizesTried: 0,
      duelDone: false
    };
  }

  window.__KODERA_SWARM__ = {
    BEACONS: BEACONS,
    STORMS: STORMS,
    CAPSTONE_PILLARS: CAPSTONE_PILLARS,
    evalBoidsHarmony: evalBoidsHarmony,
    evalStormSafety: evalStormSafety,
    simulateRescueMission: simulateRescueMission,
    evalSwarmScale: evalSwarmScale,
    evalCapstone: evalCapstone,
    SWARM_COVER_SVG: SWARM_COVER_SVG,
    SWARM_BADGE_SVG: SWARM_BADGE_SVG,
    SWARM_MISSIONS: SWARM_MISSIONS,
    SWARM_QUIZZES: SWARM_QUIZZES,
    SWARM_TEACHER_GUIDE: SWARM_TEACHER_GUIDE,
    swarmInitState: swarmInitState
  };
})();
