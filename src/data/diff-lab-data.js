/*
 * Kodera AI Lab — Lab 9: Hayalden Görsele (3D Diffusion, Latent Space Morphing & CFG Guidance)
 *
 * 100% offline 3D mathematical diffusion engine:
 *   - 5 sculptural 60-orb 3D clay shapes (Rocket, Cat, Robot, Saturn Planet, Heart)
 *   - Real DDPM-style noise schedule: x_t = sqrt(alphaBar) * x_0 + sqrt(1 - alphaBar) * eps
 *   - Real 3D Latent Space interpolation smoothly morphing orb-by-orb between any 2 concepts
 *   - Prompt Guidance Scale (CFG) simulator (weak drift -> crisp sweet spot -> over-saturated spikes)
 *   - Deterministic Seed explorer & Style Palette Transfer
 *   - 6 missions, 12 bilingual quizzes, and Teacher Lesson Guide
 */
(function initKoderaDiff() {
  var N_ORBS = 60;

  function seededRand(seed) {
    var t = (seed >>> 0) + 1013904223;
    return function () {
      t = (Math.imul(t, 1664525) + 1013904223) >>> 0;
      return t / 4294967296;
    };
  }

  function padOrbs(arr) {
    while (arr.length < N_ORBS) {
      var ref = arr[arr.length % arr.length] || { x: 0, y: 1.5, z: 0, c: 0xffffff, s: 1 };
      arr.push({ x: ref.x, y: ref.y, z: ref.z, c: ref.c, s: ref.s * 0.85 });
    }
    return arr.slice(0, N_ORBS);
  }

  // 1. 3D Toy Rocket (60 orbs)
  function buildRocket() {
    var a = [];
    // Nose cone (coral)
    a.push({ x: 0, y: 3.15, z: 0, c: 0xf97316, s: 1.25 });
    for (var i = 0; i < 6; i++) {
      var ang = (i / 6) * Math.PI * 2;
      a.push({ x: Math.cos(ang) * 0.34, y: 2.75, z: Math.sin(ang) * 0.34, c: 0xfb7185, s: 1.1 });
    }
    // White ceramic hull rings
    var rings = [[2.35, 0.56, 8], [1.92, 0.64, 9], [1.48, 0.62, 9], [1.05, 0.52, 8]];
    for (var r = 0; r < rings.length; r++) {
      var ry = rings[r][0], rr = rings[r][1], cnt = rings[r][2];
      for (var k = 0; k < cnt; k++) {
        var an = (k / cnt) * Math.PI * 2;
        var isWindow = r === 1 && Math.sin(an) > 0.72;
        a.push({ x: Math.cos(an) * rr, y: ry, z: Math.sin(an) * rr, c: isWindow ? 0x38bdf8 : 0xf8fafc, s: isWindow ? 1.25 : 1.15 });
      }
    }
    // 3 Coral Rocket Fins
    for (var f = 0; f < 3; f++) {
      var fa = (f / 3) * Math.PI * 2 + 0.4;
      a.push({ x: Math.cos(fa) * 0.85, y: 1.05, z: Math.sin(fa) * 0.85, c: 0xf97316, s: 1.12 });
      a.push({ x: Math.cos(fa) * 1.08, y: 0.72, z: Math.sin(fa) * 1.08, c: 0xfb7185, s: 1.05 });
      a.push({ x: Math.cos(fa) * 0.92, y: 0.58, z: Math.sin(fa) * 0.92, c: 0xf97316, s: 0.98 });
    }
    // Thruster flame (golden yellow & cyan glow)
    var flames = [[0, 0.62, 0, 0xfde047, 1.25], [0.22, 0.44, 0.12, 0xfbbf24, 1.0], [-0.22, 0.44, -0.1, 0xfbbf24, 1.0], [0, 0.3, 0, 0x38bdf8, 0.95], [0.15, 0.36, -0.18, 0xf97316, 0.9], [-0.14, 0.34, 0.18, 0xfde047, 0.9], [0, 0.15, 0, 0xfef08a, 0.8], [0, 1.92, 0.72, 0x06b6d4, 1.3], [0, 2.55, 0, 0xf97316, 1.1]];
    for (var fl = 0; fl < flames.length; fl++) a.push({ x: flames[fl][0], y: flames[fl][1], z: flames[fl][2], c: flames[fl][3], s: flames[fl][4] });
    return padOrbs(a);
  }

  // 2. 3D Cute Cat Head (60 orbs)
  function buildCat() {
    var a = [];
    // Round peach-gold face shell
    for (var i = 0; i < 36; i++) {
      var phi = Math.acos(1 - (2 * (i + 0.5)) / 36);
      var th = Math.PI * (1 + Math.sqrt(5)) * i;
      var rad = 1.05;
      var x = Math.sin(phi) * Math.cos(th) * rad * 1.08;
      var y = 1.65 + Math.cos(phi) * rad * 0.94;
      var z = Math.sin(phi) * Math.sin(th) * rad * 0.95;
      a.push({ x: x, y: y, z: z, c: y < 1.35 && z > 0.2 ? 0xfff7ed : 0xfbbf24, s: 1.18 });
    }
    // Left & Right pointed ears
    var ears = [
      [-0.78, 2.52, 0.05, 0xf59e0b, 1.15], [-0.92, 2.86, 0.06, 0xfb7185, 1.05], [-0.62, 2.68, 0.12, 0xfef3c7, 0.95], [-1.02, 2.56, 0.02, 0xf59e0b, 1.0],
      [0.78, 2.52, 0.05, 0xf59e0b, 1.15], [0.92, 2.86, 0.06, 0xfb7185, 1.05], [0.62, 2.68, 0.12, 0xfef3c7, 0.95], [1.02, 2.56, 0.02, 0xf59e0b, 1.0]
    ];
    for (var e = 0; e < ears.length; e++) a.push({ x: ears[e][0], y: ears[e][1], z: ears[e][2], c: ears[e][3], s: ears[e][4] });
    // Big sparkling emerald eyes, cute pink nose & whiskers!
    var face = [
      [-0.42, 1.82, 0.96, 0x10b981, 1.25], [0.42, 1.82, 0.96, 0x10b981, 1.25],
      [0, 1.52, 1.04, 0xf43f5e, 1.05], [-0.18, 1.38, 1.02, 0xfff7ed, 0.95], [0.18, 1.38, 1.02, 0xfff7ed, 0.95],
      [-0.95, 1.52, 0.72, 0xf8fafc, 0.75], [-1.25, 1.48, 0.65, 0xf8fafc, 0.7],
      [0.95, 1.52, 0.72, 0xf8fafc, 0.75], [1.25, 1.48, 0.65, 0xf8fafc, 0.7],
      [-0.45, 0.75, 0.25, 0xf59e0b, 1.1], [0.45, 0.75, 0.25, 0xf59e0b, 1.1],
      [0, 0.85, 0.15, 0xfffbeb, 1.15], [0, 0.7, -0.35, 0xf59e0b, 1.05],
      [0.85, 0.95, -0.65, 0xf59e0b, 0.95], [1.15, 1.25, -0.78, 0xfbbf24, 0.9], [1.22, 1.62, -0.75, 0xfef08a, 0.85]
    ];
    for (var fc = 0; fc < face.length; fc++) a.push({ x: face[fc][0], y: face[fc][1], z: face[fc][2], c: face[fc][3], s: face[fc][4] });
    return padOrbs(a);
  }

  // 3. 3D Koda AI Robot (60 orbs)
  function buildRobot() {
    var a = [];
    // Boxy glossy white head
    for (var ix = -1; ix <= 1; ix++) {
      for (var iy = 0; iy <= 2; iy++) {
        for (var iz = -1; iz <= 1; iz++) {
          if (ix === 0 && iy === 1 && iz === 0) continue;
          var isVisor = iz === 1 && iy === 1;
          a.push({ x: ix * 0.52, y: 1.68 + iy * 0.44, z: iz * 0.48, c: isVisor ? (ix === 0 ? 0x0f172a : 0x22d3ee) : 0xf8fafc, s: isVisor ? 1.15 : 1.12 });
        }
      }
    }
    // Glowing emerald antenna + ear pods + torso + arms
    var extras = [
      [0, 2.95, 0, 0x10b981, 0.9], [0, 3.28, 0, 0x34d399, 1.22],
      [-0.88, 2.1, 0, 0x06b6d4, 1.15], [0.88, 2.1, 0, 0x06b6d4, 1.15],
      [-0.38, 1.12, 0.28, 0x10b981, 1.15], [0.38, 1.12, 0.28, 0x10b981, 1.15], [0, 1.15, 0.38, 0x38bdf8, 1.2],
      [-0.38, 1.12, -0.28, 0xe2e8f0, 1.1], [0.38, 1.12, -0.28, 0xe2e8f0, 1.1],
      [-0.35, 0.72, 0, 0x059669, 1.1], [0.35, 0.72, 0, 0x059669, 1.1], [0, 0.72, 0.28, 0xf8fafc, 1.1],
      [-0.88, 1.15, 0.08, 0xf8fafc, 1.05], [-1.05, 0.82, 0.14, 0x38bdf8, 1.0],
      [0.88, 1.15, 0.08, 0xf8fafc, 1.05], [1.05, 0.82, 0.14, 0x38bdf8, 1.0],
      [0, 0.42, 0, 0x38f8ff, 1.15], [-0.45, 0.42, 0, 0x22d3ee, 0.9], [0.45, 0.42, 0, 0x22d3ee, 0.9]
    ];
    for (var ex = 0; ex < extras.length; ex++) a.push({ x: extras[ex][0], y: extras[ex][1], z: extras[ex][2], c: extras[ex][3], s: extras[ex][4] });
    return padOrbs(a);
  }

  // 4. 3D Saturn Planet with Tilted Golden Ring (60 orbs)
  function buildPlanet() {
    var a = [];
    for (var i = 0; i < 34; i++) {
      var phi = Math.acos(1 - (2 * (i + 0.5)) / 34);
      var th = Math.PI * (1 + Math.sqrt(5)) * i;
      var rad = 1.0;
      var py = Math.cos(phi) * rad;
      var col = Math.abs(py) < 0.28 ? 0x38bdf8 : py > 0 ? 0x3b82f6 : 0x6366f1;
      a.push({ x: Math.sin(phi) * Math.cos(th) * rad, y: 1.75 + py, z: Math.sin(phi) * Math.sin(th) * rad, c: col, s: 1.2 });
    }
    // Tilted golden rings
    for (var j = 0; j < 26; j++) {
      var ang = (j / 26) * Math.PI * 2;
      var rx = Math.cos(ang) * 1.78;
      var rz = Math.sin(ang) * 1.78;
      var tilt = 0.44;
      a.push({
        x: rx,
        y: 1.75 + rz * Math.sin(tilt),
        z: rz * Math.cos(tilt),
        c: j % 2 === 0 ? 0xfbbf24 : 0xfde047,
        s: 0.92
      });
    }
    return padOrbs(a);
  }

  // 5. 3D Sculpted Crystal Heart (60 orbs)
  function buildHeart() {
    var a = [];
    for (var i = 0; i < 42; i++) {
      var t = (i / 42) * Math.PI * 2;
      var hx = 16 * Math.pow(Math.sin(t), 3) * 0.088;
      var hy = (13 * Math.cos(t) - 5 * Math.cos(2 * t) - 2 * Math.cos(3 * t) - Math.cos(4 * t)) * 0.088;
      a.push({ x: hx, y: 1.75 + hy, z: Math.sin(t * 2) * 0.22, c: i % 3 === 0 ? 0xf43f5e : 0xfb7185, s: 1.15 });
    }
    for (var j = 0; j < 18; j++) {
      var t2 = (j / 18) * Math.PI * 2;
      var hx2 = 16 * Math.pow(Math.sin(t2), 3) * 0.052;
      var hy2 = (13 * Math.cos(t2) - 5 * Math.cos(2 * t2) - 2 * Math.cos(3 * t2) - Math.cos(4 * t2)) * 0.052;
      a.push({ x: hx2, y: 1.78 + hy2, z: (j % 2 === 0 ? 0.34 : -0.34), c: 0xfda4af, s: 1.22 });
    }
    return padOrbs(a);
  }

  var SHAPES = {
    rocket: { id: "rocket", name: "Roket|Rocket", orbs: buildRocket() },
    cat: { id: "cat", name: "Kedi|Cat", orbs: buildCat() },
    robot: { id: "robot", name: "Robot|Robot", orbs: buildRobot() },
    planet: { id: "planet", name: "Gezegen|Planet", orbs: buildPlanet() },
    heart: { id: "heart", name: "Kalp|Heart", orbs: buildHeart() }
  };

  var PALETTES = {
    original: { id: "original", name: "Doğal Kil|Clay", remap: null },
    neon: { id: "neon", name: "Siber Neon|Neon", remap: [0x22d3ee, 0xe879f9, 0x38bdf8, 0xf43f5e, 0xa855f7] },
    gold: { id: "gold", name: "Altın Müze|Gold", remap: [0xfbbf24, 0xfde047, 0xf59e0b, 0xfffbeb, 0xd97706] },
    ice: { id: "ice", name: "Buz Kristal|Ice", remap: [0x7dd3fc, 0xe0f2fe, 0x38bdf8, 0x93c5fd, 0xc4b5fd] }
  };

  // Real DDPM-style diffusion & CFG guidance + latent morphing!
  function computeDiffusedCloud(shapeKeyA, shapeKeyB, morphAlpha, noiseStep, cfg, seed, paletteId) {
    var shA = SHAPES[shapeKeyA] || SHAPES.rocket;
    var shB = SHAPES[shapeKeyB] || shA;
    var alpha = Math.max(0, Math.min(1, morphAlpha || 0));
    var tNorm = Math.max(0, Math.min(1, (noiseStep || 0) / 20)); // 0 = clean, 1 = pure noise
    var alphaBar = Math.pow(Math.cos(tNorm * Math.PI * 0.5), 1.85);
    var sigScale = Math.sqrt(Math.max(0, alphaBar));
    var noiseScale = Math.sqrt(Math.max(0, 1 - alphaBar)) * 2.15;

    var cfgVal = cfg !== undefined ? cfg : 8;
    var weakDrift = cfgVal < 6 ? ((6 - cfgVal) / 5) * 0.88 : 0;
    var overSpike = cfgVal > 10 ? ((cfgVal - 10) / 10) * 0.65 : 0;
    var rand = seededRand(seed || 101);
    var pal = PALETTES[paletteId || "original"] || PALETTES.original;
    var seedNum = Number(seed) || 101;
    var seedYaw = (((seedNum * 37) % 13) - 6) * 0.14;
    var seedScaleY = 0.92 + ((seedNum * 17) % 9) * 0.022;
    var seedTintShift = (seedNum * 11) % 3;

    var out = [];
    for (var i = 0; i < N_ORBS; i++) {
      var a = shA.orbs[i];
      var b = shB.orbs[i];
      // Latent space morph between A and B
      var bx = a.x * (1 - alpha) + b.x * alpha;
      var by = 1.65 + (a.y * (1 - alpha) + b.y * alpha - 1.65) * seedScaleY;
      var bz = a.z * (1 - alpha) + b.z * alpha;
      var bs = a.s * (1 - alpha) + b.s * alpha;

      // Deterministic Gaussian-like 3D noise eps
      var ex = (rand() + rand() + rand() - 1.5) * 1.15;
      var ey = (rand() + rand() + rand() - 1.5) * 1.05;
      var ez = (rand() + rand() + rand() - 1.5) * 1.15;

      // Deterministic pose/micro-variation controlled solely by Seed
      var rx = bx * Math.cos(seedYaw) - bz * Math.sin(seedYaw);
      var rz = bx * Math.sin(seedYaw) + bz * Math.cos(seedYaw);
      var seedJitter = ((rand() - 0.5) * 0.08);

      // Apply forward/reverse diffusion + weak CFG wander + over-CFG spikes
      var cx = (rx + seedJitter) * sigScale + ex * (noiseScale + weakDrift);
      var cy = Math.max(0.28, (by - 1.65) * sigScale + 1.65 + ey * (noiseScale + weakDrift));
      var cz = (rz + seedJitter) * sigScale + ez * (noiseScale + weakDrift);

      if (overSpike > 0) {
        var spike = 1 + overSpike * (i % 2 === 0 ? 0.85 : -0.35);
        cx *= spike;
        cz *= spike;
        cy = 1.65 + (cy - 1.65) * spike;
      }

      var col = alpha < 0.5 ? a.c : b.c;
      if (pal.remap) col = pal.remap[(i + seedTintShift) % pal.remap.length];
      if (overSpike > 0.16 && i % 3 === 0) col = 0xff1e56; // burned over-saturated artifact

      out.push({ x: cx, y: cy, z: cz, c: col, s: bs * (0.85 + 0.15 * sigScale) });
    }
    return out;
  }

  function evaluateCfgQuality(cfg) {
    var c = Math.max(1, Math.min(20, Math.round(Number(cfg) || 8)));
    var adherence = Math.min(99, Math.round(20 + (1 - Math.exp(-c / 3.2)) * 80));
    var naturalness =
      c <= 7
        ? 98
        : c === 8
        ? 97
        : c === 9
        ? 93
        : c === 10
        ? 88
        : c === 11
        ? 80
        : c === 12
        ? 72
        : Math.max(22, 72 - (c - 12) * 7);
    var score = Math.round(Math.min(adherence, naturalness) * 0.6 + ((adherence + naturalness) / 2) * 0.4);
    var solved = score >= 90; // Exact 1-to-1 match with CFG 6..10!
    if (c < 6) {
      return {
        cfg: c,
        adherence: adherence,
        naturalness: naturalness,
        score: score,
        status: "weak",
        solved: false,
        text: "İstem uyumu düşük (%" + adherence + "): Şekil gürültü içinde dağılıyor; CFG'yi biraz yükselt.|Low prompt adherence (" + adherence + "%): Shape drifts in noise; try raising CFG."
      };
    }
    if (c > 10) {
      return {
        cfg: c,
        adherence: adherence,
        naturalness: naturalness,
        score: score,
        status: "burn",
        solved: false,
        text: "Görsel doğallık düştü (%" + naturalness + "): Aşırı CFG renkleri yakıp 3B şekli bozuyor!|Naturalness dropped (" + naturalness + "%): Excessive CFG burns colours and warps the shape!"
      };
    }
    return {
      cfg: c,
      adherence: adherence,
      naturalness: naturalness,
      score: score,
      status: "ideal",
      solved: solved,
      text: "Dengeli CFG (" + c + "): İstem uyumu %" + adherence + ", doğallık %" + naturalness + " — net ve doğal sonuç!|Balanced CFG (" + c + "): Adherence " + adherence + "%, naturalness " + naturalness + "% — crisp and natural!"
    };
  }

  function evaluateStepsQuality(steps) {
    var st = Math.max(1, Math.min(20, Math.round(Number(steps) || 20)));
    var residualNoiseStep = Math.max(0, Math.round(20 - st * 1.0));
    if (st <= 4) residualNoiseStep = 10;
    else if (st >= 20) residualNoiseStep = 0;
    var clarity = Math.round((1 - residualNoiseStep / 20) * 98);
    return { steps: st, residualNoiseStep: residualNoiseStep, clarity: Math.max(20, Math.min(98, clarity)) };
  }

  var DIFF_COVER_SVG = "__KODERA_DIFF_COVER_WEBP__";
  var DIFF_BADGE_SVG = "__KODERA_DIFF_BADGE_WEBP__";

  var DIFF_MISSIONS = [
    [
      "Gürültüden şekle|Noise to shape",
      "Bu öğretici 3B difüzyon simülasyonunda şekli gürültüye dağıt (Adım 20), sonra 'Gürültüyü temizle' ile adım adım yeniden netleştir!|In this educational 3D diffusion simulation, scatter the shape into noise (Step 20), then rebuild it via reverse denoising!",
      "Üretken görsel yapay zekâsı hazır resmi geri getirmek yerine sıfırdan nasıl şekil üretir?|How does generative image AI sculpt from noise rather than retrieving a stored picture?",
      "Önce yüksek gürültüyü (16–20) gözlemle, sonra 'Gürültüyü temizle (20 → 0)' ile Adım 0'a ulaş.|Observe high noise (16–20), then run 'Denoise (20 → 0)' down to Step 0."
    ],
    [
      "Kavram uzayı|Latent space",
      "3B Gizli Uzay (Latent Space) kaydırıcısıyla uç noktaları (%0 / %100) ve ara melez bölgeyi (%30–%70) karşılaştırarak canlı 3B dönüşümü keşfet!|Compare the endpoints (0% / 100%) and hybrid midpoint (30–70%) in 3D Latent Space to observe smooth morphing!",
      "İki kavramın tam ortasında (%50) durduğunda neden hem kediye hem robota benzeyen yeni bir tasarım ortaya çıktı?|Why does pausing at 50% create a hybrid design blending both concepts?",
      "Kaydırıcıyı bir uç noktadan (%0 veya %100) orta melez bölgeye (%30–%70) getirerek iki durumu karşılaştır.|Move the blend slider between an endpoint (0% or 100%) and the midpoint (30–70%) to compare both."
    ],
    [
      "Prompt gücü (CFG)|Prompt guidance",
      "CFG kaydırıcısında önce düşük veya aşırı yüksek bir ayarın istem uyumu ve doğallığı nasıl etkilediğini ölç, sonra kalite skorunu %90+ yapan dengeyi bul!|Test how too-low or too-high CFG affects adherence and naturalness, then find the balanced zone scoring 90%+!",
      "Prompt gücü (CFG) çok düşük ya da çok aşırı yüksek olursa istem uyumu ve doğallık nasıl değişir?|How do adherence and naturalness trade off when CFG is too low vs too high?",
      "En az bir bozuk bölgeyi (CFG ≤ 5 veya ≥ 11) ve bir dengeli değeri deneyip iki sonucu kıyasla.|Test at least one unbalanced zone (CFG ≤ 5 or ≥ 11) and one balanced setting to compare."
    ],
    [
      "Tohum (Seed) avı|Seed explorer",
      "Aynı komutta ve aynı renk paletinde 3 farklı Tohum (Seed) dene; sonra daha önce denediğin bir tohuma geri dönerek tekrarlanabilirliği doğrula!|Try 3 different Seeds with the same prompt and palette, then revisit an earlier seed to verify reproducibility!",
      "Aynı prompt, aynı ayarlar ve aynı tohum numarasıyla tekrar üretirsek sonuç değişir mi?|If we reuse the exact same prompt, settings and seed number, does the output change?",
      "3 farklı Tohum dene (#101, #202, #303/#404) ve birine tekrar tıklayarak aynı sonucun döndüğünü doğrula.|Try 3 distinct seeds and revisit one to confirm exact reproducibility."
    ],
    [
      "Kendi 3B sanatım|My 3D art",
      "Kendi kavramını, stil paletini ve dengeli CFG ayarını seçip öğretici difüzyon simülasyonuyla özel 3B eserini gürültüden üret!|Choose your concept, style palette and balanced CFG to generate your own 3D piece from noise!",
      "Stil kelimesini değiştirmek 3B nesnenin şeklini mi yoksa doku/rengini mi değiştirdi?|Did changing the style palette change the shape or the colours/finish?",
      "Bir şekil, bir stil paleti seçip '3B Eserimi Üret!' düğmesine bas.|Pick a shape and style palette, then press 'Generate My 3D Art!'."
    ],
    [
      "Adım düellosu|Steps duel",
      "Yan yana 3B sahnede '4 Adım (Hızlı)' ile '20 Adım (Detaylı)' difüzyon sonuçlarını yarıştır ve soruyu yanıtla.|Race '4 Steps (Fast)' vs '20 Steps (Detailed)' side-by-side in 3D and answer the reflection question.",
      "Daha az gürültü giderme adımı (4 adım) neden şekli dağınık ve bulanık bıraktı?|Why did fewer denoising steps (4 steps) leave the sculpture fuzzy?",
      "'İki hızı 3B yarıştır'a bas ve alttaki soruyu yanıtla.|Click 'Race both in 3D' and answer the question below."
    ]
  ];

  var DIFF_QUIZZES = [
    [
      "Difüzyon (yayılım) modelleri bir görseli veya 3B şekli nasıl üretir?|How do diffusion models generate an image or 3D shape?",
      "Saf rastgele gürültüyle başlayıp adım adım gürültüyü temizleyerek (denoising)|Starting from random noise and removing noise step-by-step (denoising)",
      "İnternetten hazır resmi kopyalayıp yapıştırarak|By copy-pasting a finished image from the web",
      "Yalnızca tek bir düz çizgi çizerek|By drawing only one straight line",
      "Difüzyon modelleri eğitimde gürültüyü geri almayı öğrenir; üretimde rastgele gürültüyü netleştirir.|Diffusion models learn to reverse noise step-by-step to sculpt clear outputs."
    ],
    [
      "Gizli uzay (Latent space) içinde 'Kedi' ve 'Robot' kavramlarının ortasında ne bulunur?|What sits halfway between 'Cat' and 'Robot' inside Latent Space?",
      "İki kavramın özelliklerini harmanlayan yaratıcı bir melez tasarım|A creative hybrid blending visual features of both concepts",
      "Tamamen boş siyah bir ekran|A completely empty black screen",
      "Yalnızca bir matematik hatası|Only a math error",
      "Gizli uzay pürüzsüz bir kavram haritasıdır; ara noktalar iki fikri akıcı biçimde birleştirir.|Latent space is a continuous concept map where midpoints smoothly blend features."
    ],
    [
      "Prompt gücü (CFG) ayarı ÇOK AŞIRI YÜKSEK (ör. 20) yapılırsa görselde ne bozulma olur?|What happens when Prompt Guidance (CFG) is cranked way too high (e.g., 20)?",
      "Renkler yanar ve kenarlar aşırı abartılı, yapay biçimde bozulur.|Colors oversaturate and shapes warp into exaggerated artifacts.",
      "Görsel her zaman %100 daha gerçekçi olur.|The image always becomes 100% more realistic.",
      "Gürültü hiç temizlenmez.|Noise is never touched.",
      "Orta CFG (6–10) isteme uyum ile görsel doğallık arasında en iyi dengeyi kurar.|Balanced CFG (6–10) keeps prompt adherence high without burning textures."
    ],
    [
      "Prompt gücü (CFG) ÇOK DÜŞÜK (ör. 1) bırakılırsa ne olur?|What happens when Prompt Guidance (CFG) is too low (e.g., 1)?",
      "Model yazdığın istemi neredeyse dinlemez, dağınık/rastgele sonuç çıkar.|The model barely follows your prompt and drifts randomly.",
      "Model istemi harfi harfine mükemmel çizer.|The model draws the prompt perfectly.",
      "Tüm pikseller beyaza döner.|Every pixel turns white.",
      "Düşük CFG, metin komutunun gürültü temizleme yönüne etkisini zayıflatır.|Low CFG weakens how strongly the prompt steers denoising."
    ],
    [
      "Rastgele Tohum (Seed) numarası neyi belirler?|What does the Random Seed number control?",
      "Üretimin başladığı başlangıç gürültü desenini — aynı tohum + aynı ayar = aynı sonuç!|The starting noise pattern — same seed + same settings = reproducible result!",
      "Kullanıcının şifresini|The user’s password",
      "İnternet hızını|Internet speed",
      "Farklı seed numaraları aynı komuttan yeni varyasyonlar üretmenin en kolay yoludur.|Changing the seed creates fresh variations from the exact same prompt."
    ],
    [
      "Gürültü giderme adım sayısı 4 yerine 20 yapıldığında ne değişir?|What changes when increasing denoising steps from 4 to 20?",
      "Üretim biraz daha uzun sürer ama detaylar ve şekil çok daha netleşir.|Generation takes slightly longer, but details become much sharper and cleaner.",
      "Şekil tamamen kaybolur.|The shape vanishes completely.",
      "Hiçbir fark oluşmaz.|Nothing changes at all.",
      "Her ekstra adım kalan gürültünün küçük bir parçasını daha hassas temizler.|Extra steps refine fine details by removing residual noise gradually."
    ],
    [
      "Difüzyon modelleri eğitilirken ilk aşamada (ileri difüzyon) eğitim görsellerine ne yapılır?|During training, what happens to real images in the forward diffusion stage?",
      "Adım adım rastgele gürültü eklenerek modelin bu gürültüyü tahmin etmesi öğretilir.|Random noise is added step-by-step so the model learns to predict and undo it.",
      "Bütün görseller siyah-beyaza çevrilir.|All images are converted to black and white.",
      "Görsellerin yarısı silinir.|Half of the images are deleted.",
      "Model, bozulmuş görsele bakıp hangi gürültünün eklendiğini tahmin ederek öğrenir.|The neural network learns by predicting the exact noise added at each step."
    ],
    [
      "İstem (prompt) içine 'Altın müze stili' veya 'Neon ışık' gibi stil kelimeleri eklemek neyi etkiler?|What does adding style words like 'Gold museum' or 'Neon light' to a prompt affect?",
      "Nesnenin ışık, renk paleti ve malzeme görünümünü|The lighting, color palette and surface style of the output",
      "Bilgisayarın saatini|The computer’s clock",
      "Klavye dilini|The keyboard language",
      "Stil belirteçleri difüzyon modelini belirli renk ve doku bölgelerine yönlendirir.|Style terms steer denoising toward specific color palettes and surface finishes."
    ],
    [
      "Üretken görsel yapay zekâ kullanırken hangi etik kurala dikkat etmeliyiz?|Which ethical rule should we follow when using generative image AI?",
      "Gerçek kişilerin izinsiz sahte görsellerini üretmemek ve AI üretimini belirtmek|Never generate deceptive images of real people without consent and disclose AI origin",
      "Her ürettiğimiz görseli gerçek fotoğraf diye paylaşmak|Claim every generated image is a real photograph",
      "Başkasının imzasını kopyalamak|Copy someone else’s signature",
      "Şeffaflık ve kişilik haklarına saygı sorumlu üretken AI kullanımının temelidir.|Transparency and consent are essential for responsible generative AI."
    ],
    [
      "Difüzyon modeli ile Lab 3'teki Dil Modeli (LLM) arasındaki temel benzerlik nedir?|What is a core similarity between Diffusion models and LLMs (Lab 3)?",
      "İkisi de büyük veri örneklerinden örüntüler öğrenip olasılıkla yeni içerik üretir.|Both learn statistical patterns from large datasets to generate new content.",
      "İkisi de yalnızca ses kaydı çalar.|Both only play sound recordings.",
      "İkisi de kural tabanlı hesap makinesidir.|Both are fixed-rule calculators.",
      "LLM token tahmin ederken Difüzyon gürültü giderir; ikisi de üretken yapay zekâdır.|LLMs predict tokens while diffusion denoises; both belong to generative AI."
    ],
    [
      "Aynı 'Roket' istemi için 3 farklı tohum (Seed) denediğimizde neden 3 farklı sonuç çıkar?|Why do 3 different seeds produce 3 different rockets for the same prompt?",
      "Başlangıçtaki rastgele gürültü bulutu her tohumda farklı olduğu için|Because each seed starts from a different random noise cloud",
      "Roket kelimesinin anlamı değiştiği için|Because the word rocket changed meaning",
      "Ekran yenilendiği için|Because the monitor refreshed",
      "Farklı başlangıç gürültüsü, gürültü temizleme yolunu farklı yaratıcı varyasyonlara götürür.|Different initial noise guides denoising toward distinct creative variations."
    ],
    [
      "Difüzyon modellerinde hız ile kalite arasındaki dengeyi hangi ayar doğrudan yönetir?|Which setting directly trades off speed vs detail quality in diffusion?",
      "Gürültü giderme adım sayısı (Steps)|The number of denoising steps",
      "Ekranın ses düzeyi|Screen volume",
      "Farenin hızı|Mouse cursor speed",
      "Az adım hızlı ama bulanık, yeterli adım daha yavaş ama net sonuç verir.|Fewer steps are fast yet rough; more steps yield sharper details."
    ]
  ];

  var DIFF_TEACHER_GUIDE = {
    target:
      "Öğrenci, üretken görsel yapay zekânın (difüzyon) rastgele gürültüden adım adım nasıl şekil oluşturduğunu, latent uzay karıştırmayı ve CFG dengesini 3B olarak açıklar.|Explain how diffusion turns random noise into 3D shapes step-by-step, latent morphing and CFG guidance.",
    prep:
      "İlk sekmede Roketi Adım 20'ye dağıtıp 'Gürültüyü temizle'ye basarak çocuklara 'sihir değil, adım adım gürültü temizleme' fikrini canlı gösterin.|Scatter the Rocket to Step 20 and animate Reverse Denoising to demystify image generation.",
    hook:
      "Yapay zekâya 'uzaya giden roket çiz' dediğimizde eline fırça mı alıyor, yoksa karlı televizyon gürültüsünün içinden roketi mi oyuyor?|When we ask AI to draw a rocket, does it hold a brush — or carve a rocket out of TV static noise?",
    plan: [
      "Gürültüden şekle sekmesinde ileri gürültü (0→20) ve ters temizleme (20→0) döngüsünü izletin.|Run forward noise (0→20) and reverse denoising (20→0) on the 3D Rocket.",
      "Kavram uzayında Kedi↔Robot kaydırıcısını %50'ye getirip gizli uzaydaki melez tasarımı tartışın.|Pause the Cat↔Robot morph at 50% and discuss latent-space blending.",
      "Prompt gücü (CFG) deneyinde 1, 8 ve 20 değerlerini karşılaştırıp 'aşırı yanık' bozulmasını gösterin.|Compare CFG 1, 8 and 20 to show weak drift vs over-saturated spikes.",
      "Tohum (Seed) avında aynı komuttan 3 farklı varyasyon ürettirin.|Generate 3 variations from the same prompt using different seeds.",
      "Kendi 3B sanatım stüdyosunda öğrencilerin stil + şekil seçip eser üretmelerini sağlayın.|Have students craft custom 3D sculptures with style palettes.",
      "Adım düellosunda 4 adım vs 20 adım hız-kalite dengesini karşılaştırın.|Compare 4 vs 20 steps side-by-side in Steps duel.",
      "Etik üretim kuralı ve 12 soruluk kısa test ile dersi tamamlayın.|Conclude with responsible AI rules and the 12-question quiz."
    ],
    variable: "Gürültü adımı (Steps), Prompt gücü (CFG) ve Tohum (Seed)|Denoising steps, Prompt guidance (CFG) and Random Seed",
    control: "Aynı 3B kavram ve aynı 60 parçacıklı difüzyon modeli|Same 3D concept and same 60-orb diffusion model",
    rows: ["A · 4 Adım (Hızlı)|A · 4 Steps (Fast)", "B · 20 Adım (Detaylı)|B · 20 Steps (Detailed)"],
    cols: ["Netlik|Sharpness", "Kalan gürültü|Residual noise", "Hız|Speed"],
    why: "Prompt gücü (CFG) 20 gibi çok yüksek seçildiğinde görsel neden iyileşmek yerine bozuldu?|Why did setting CFG to 20 make the sculpture worse instead of better?",
    challenge: "Kendi 3B sanatım sekmesinde ideal CFG (6–10) ve 20 adımla iki farklı stilde 3B eser üret.|Create two distinct 3D sculptures using balanced CFG (6–10) and 20 steps.",
    exit: "Bir arkadaşın 'Yapay zekâ resimleri internetten kesip yapıştırıyor' derse ona difüzyonun gerçekte nasıl çalıştığını nasıl açıklarsın?|How would you explain how diffusion really works to a friend who thinks AI just copy-pastes pictures?",
    answer:
      "Difüzyon modelleri hazır resim kopyalamaz; rastgele gürültü bulutuyla başlayıp öğrendiği örüntüler sayesinde gürültüyü adım adım temizleyerek yeni bir şekil oluşturur.|Diffusion does not copy-paste; it starts from random noise and denoises step-by-step using learned patterns.",
    pitfall:
      "Bu 60 parçacıklı 3B sahne öğretici bir difüzyon simülasyonudur; gerçek difüzyon modelleri hazır resimleri geri getirmez, milyonlarca örnekten öğrendikleri örüntülerle gürültüyü piksel piksel yeni bir görüntüye dönüştürür.|This 60-orb 3D stage is an educational diffusion simulation; real diffusion models do not retrieve stored photos — they learn statistical patterns to denoise into brand-new images.",
    lower: "Gürültüyü temizle düğmesine basarken 20'den 0'a geri saydırıp roketin ortaya çıkışını izletin.|Count down 20 to 0 while watching the 3D rocket emerge from noise.",
    upper: "İleri difüzyon formülündeki sinyal (√ᾱ) ve gürültü (√(1−ᾱ)) dengesini tartışın.|Discuss the signal vs noise weighting across timesteps t=20 to t=0."
  };

  function diffInitState() {
    return {
      denoised: false,
      morphed: false,
      cfgSolved: false,
      seedsTried: 0,
      artCreated: false,
      duelDone: false
    };
  }

  window.__KODERA_DIFF__ = {
    N_ORBS: N_ORBS,
    SHAPES: SHAPES,
    PALETTES: PALETTES,
    computeDiffusedCloud: computeDiffusedCloud,
    evaluateCfgQuality: evaluateCfgQuality,
    evaluateStepsQuality: evaluateStepsQuality,
    DIFF_COVER_SVG: DIFF_COVER_SVG,
    DIFF_BADGE_SVG: DIFF_BADGE_SVG,
    DIFF_MISSIONS: DIFF_MISSIONS,
    DIFF_QUIZZES: DIFF_QUIZZES,
    DIFF_TEACHER_GUIDE: DIFF_TEACHER_GUIDE,
    diffInitState: diffInitState
  };
})();
