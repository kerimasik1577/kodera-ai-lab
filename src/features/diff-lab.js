/*
 * Kodera AI Lab — Lab 9 UI: Hayalden Görsele (3D Diffusion & Generative Art Studio)
 * 6 kid-friendly interactive 3D tabs:
 *   0: Gürültüden şekle (denoise) — Forward Noise (0->20) & Animated Reverse Denoising (20->0)!
 *   1: Kavram uzayı (latent)      — Live 3D Latent Space morphing (Cat <-> Robot, Rocket <-> Planet)
 *   2: Prompt gücü (cfg)          — Tune CFG guidance (1 weak -> 7 ideal -> 20 burned spikes!)
 *   3: Tohum (Seed) avı (seed)    — Deterministic Seed variations from the same prompt
 *   4: Kendi 3B sanatım (studio)  — Combine shape + style palette + CFG + denoising animation
 *   5: Adım düellosu (duel)       — Side-by-side 3D race: 4 Steps (Fuzzy) vs 20 Steps (Crisp)
 */

function diffDenoiseTab({ s, u, go }) {
  let DF = window.__KODERA_DIFF__;
  let [shapeKey, setShapeKey] = x.useState("rocket");
  let [noiseStep, setNoiseStep] = x.useState(20);
  let [sawNoisy, setSawNoisy] = x.useState(!0);
  let [reachedClean, setReachedClean] = x.useState(!1);
  let [obsPick, setObsPick] = x.useState(null);
  let [animating, setAnimating] = x.useState(!1);
  let [expanded, setExpanded] = x.useState(!1);
  let timerRef = x.useRef(null);
  typeof k9UseLive === "function" && k9UseLive("diff", 0, {
    noiseStep: noiseStep,
    animating: animating,
    reachedClean: reachedClean,
    sawNoisy: sawNoisy,
    shapeName: DF.SHAPES[shapeKey].name
  });

  let orbs = DF.computeDiffusedCloud(shapeKey, shapeKey, 0, noiseStep, 8, 101, "original");

  x.useEffect(() => () => timerRef.current && clearInterval(timerRef.current), []);

  function runDenoise() {
    if (timerRef.current) clearInterval(timerRef.current);
    setAnimating(!0);
    let cur = noiseStep < 10 ? 20 : noiseStep;
    setSawNoisy(!0);
    setNoiseStep(cur);
    timerRef.current = setInterval(() => {
      cur -= 2;
      if (cur <= 0) {
        clearInterval(timerRef.current);
        timerRef.current = null;
        setNoiseStep(0);
        setReachedClean(!0);
        setAnimating(!1);
        u({ denoised: !0 }, "diffDenoise", null, shapeKey);
      } else {
        setNoiseStep(cur);
      }
    }, 110);
  }

  function answerObs(idx) {
    setObsPick(idx);
    let ok = idx === 0;
    k9Check(s, 0, ok, ok ? "" : "Adım 20’den 0’a inerken noktaların ara adımlarda nasıl kademeli toparlandığına bak — hazır resim tek tıkla açılmadı!|Watch how the points gather gradually across intermediate steps from 20 to 0—no saved photo was opened in one click!");
    if (ok) u({ denoised: !0, denoiseChecked: !0 }, "diffDenoiseCheck", 0, shapeKey);
  }

  let obsChoices = [
    "Gürültü adım adım azaltılarak yapı kademeli netleşti|Noise shrank step by step as structure gradually cleared",
    "Hazır bir fotoğraf arşivden tek tıkla kopyalandı|A saved photo was copied from storage in one click",
    "Parçacıklar hiç hareket etmeden aynı yerde kaldı|Particles never moved and stayed unchanged"
  ];

  let story =
    noiseStep >= 16
      ? "Adım " + noiseStep + ": Öğretici 3B difüzyon simülasyonu! 'Gürültüyü temizle'ye basıp gürültünün adım adım nasıl azaldığını gözlemle.|Step " + noiseStep + ": Educational 3D diffusion simulation! Press 'Denoise (20 → 0)' to observe gradual noise removal."
      : noiseStep === 0
      ? "Adım 0'da gürültü temizlendi ve 3B " + G(DF.SHAPES[shapeKey].name) + " netleşti. Şimdi alttaki gözlem kontrolüyle ne gördüğünü doğrula.|Noise cleared at Step 0 for the 3D " + G(DF.SHAPES[shapeKey].name) + ". Confirm what you observed in the check below."
      : "Temizleniyor (Adım " + noiseStep + ")... Her adımda gürültü payı küçülüp yapı netleşiyor.|Denoising (Step " + noiseStep + ")... Residual noise shrinks step-by-step as structure emerges.";

  return W.jsxs("div", {
    className: "nnMainGrid" + (expanded ? " expanded" : ""),
    children: [
      W.jsxs("section", {
        className: "panel socFlow",
        children: [
          W.jsx("div", {
            className: "line wrapLine",
            children: ["rocket", "cat", "robot", "planet", "heart"].map(k =>
              W.jsx(
                "button",
                {
                  type: "button",
                  className: shapeKey === k ? "activeTab" : "",
                  onClick: () => setShapeKey(k),
                  children: G(DF.SHAPES[k].name)
                },
                k
              )
            )
          }),
          W.jsx(diff3DStage, {
            orbs: orbs,
            noiseStep: noiseStep,
            conceptLabel: G(DF.SHAPES[shapeKey].name),
            cfgVal: 8,
            expanded: expanded,
            onToggleExpand: () => setExpanded(v => !v),
            badgeText: G("Adım|Step") + " " + noiseStep + "/20",
            storyText: story
          }),
          W.jsxs("div", {
            className: "line wrapLine",
            children: [
              W.jsxs("button", {
                type: "button",
                className: "accent",
                disabled: animating,
                onClick: runDenoise,
                children: [W.jsx(ys, {}), G("Gürültüyü temizle (20 → 0)|Denoise (20 → 0)")]
              }),
              W.jsxs("button", {
                type: "button",
                disabled: animating,
                onClick: () => { setNoiseStep(20); setSawNoisy(!0); },
                children: [W.jsx(ao, {}), G("Gürültüye dağıt (Adım 20)|Scatter noise (20)")]
              })
            ]
          })
        ]
      }),
      W.jsxs("aside", {
        className: "panel socFlow",
        children: [
          W.jsx("h3", { children: G("Öğretici Difüzyon Simülasyonu|Educational Diffusion Simulation") }),
          W.jsx("p", {
            children: G(
              "Bu 60 parçacıklı 3B sahne, difüzyonun gürültü temizleme mantığını göstermek için hazırlanmış basitleştirilmiş bir simülasyondur. Gerçek difüzyon modelleri hazır resmi arşivden geri getirmez; öğrendikleri görsel örüntülerle gürültüden yeni görüntüler oluşturur.|This 60-orb 3D stage is a simplified educational simulation of denoising. Real diffusion models do not retrieve stored pictures; they generate new images from learned visual patterns."
            )
          }),
          W.jsx(bd, {
            label: "Gürültü Adımı (t)|Noise Step (t)",
            value: noiseStep,
            min: 0,
            max: 20,
            step: 1,
            format: v => G("Adım|Step") + " " + v + " (%" + Math.round((v / 20) * 100) + ")",
            set: v => {
              setNoiseStep(v);
              if (v >= 14) setSawNoisy(!0);
              if (v === 0 && sawNoisy) {
                setReachedClean(!0);
                u({ denoised: !0 }, "diffDenoise", null, shapeKey);
              }
            }
          }),
          W.jsxs("div", {
            className: "rlStatsRow",
            children: [
              W.jsxs("div", { className: "rlStatCard", children: [W.jsx("small", { children: G("Kalan gürültü|Noise left") }), W.jsx("strong", { children: "%" + Math.round((noiseStep / 20) * 100) }), W.jsx("span", { children: noiseStep === 0 ? G("Temizlendi|Cleaned") : G("Gürültülü|Noisy") })] }),
              W.jsxs("div", { className: "rlStatCard", children: [W.jsx("small", { children: G("Şeklin netliği|Clarity") }), W.jsx("strong", { children: "%" + Math.round((1 - noiseStep / 20) * 100) }), W.jsx("span", { children: G(DF.SHAPES[shapeKey].name) })] })
            ]
          }),
          (reachedClean || gf(s, 0)) &&
            W.jsxs("div", {
              className: "socFlow",
              "data-k9-group": "diff-denoise-obs",
              children: [
                W.jsx("b", { children: G("Gözlem kontrolü: Adım 20’den 0’a giderken şekil nasıl ortaya çıktı?|Observation check: How did the shape emerge from Step 20 to Step 0?") }),
                obsChoices.map((c, idx) =>
                  W.jsx(
                    "button",
                    {
                      type: "button",
                      className: obsPick === idx ? (idx === 0 ? "accent" : "activeTab") : "",
                      onClick: () => answerObs(idx),
                      children: G(c)
                    },
                    idx
                  )
                ),
                obsPick !== null &&
                  W.jsx(q, {
                    type: obsPick === 0 ? "good" : "warn",
                    children: G(
                      obsPick === 0
                        ? "Doğru! Difüzyon modelleri hazır fotoğrafı arşivden çekmez; gürültüyü adım adım azaltarak yeni yapı oluşturur.|Correct! Diffusion models do not retrieve stored photos—they reduce noise step by step to form new structure."
                        : "Kaydırıcıyı 20 → 10 → 0 arasında hareket ettirip parçacıkların nasıl adım adım şekillendiğine tekrar bak.|Move the slider through 20 → 10 → 0 and watch how the particles gradually form the outline."
                    )
                  })
              ]
            }),
          gf(s, 0) &&
            W.jsxs("button", {
              type: "button",
              className: "wide accent",
              onClick: () => go(1),
              children: [G("Sonraki: Kavram uzayı|Next: Latent space"), W.jsx(F, {})]
            })
        ]
      })
    ]
  });
}

function diffLatentTab({ s, u, go }) {
  let DF = window.__KODERA_DIFF__;
  let pairs = [
    ["cat", "robot", "Kedi ↔ Robot|Cat ↔ Robot"],
    ["rocket", "planet", "Roket ↔ Gezegen|Rocket ↔ Planet"],
    ["heart", "cat", "Kalp ↔ Kedi|Heart ↔ Cat"]
  ];
  let [pairIdx, setPairIdx] = x.useState(0);
  let [alpha, setAlpha] = x.useState(0);
  let [zones, setZones] = x.useState(() => new Set(["left"]));
  let [expanded, setExpanded] = x.useState(!1);

  let [kA, kB] = pairs[pairIdx];
  let orbs = DF.computeDiffusedCloud(kA, kB, alpha, 0, 8, 101, "original");
  let pctB = Math.round(alpha * 100);
  let pctA = 100 - pctB;
  typeof k9UseLive === "function" && k9UseLive("diff", 1, {
    hasLeft: zones.has("left"),
    hasMid: zones.has("mid"),
    hasRight: zones.has("right"),
    pctB: pctB
  });

  function changeAlpha(v) {
    setAlpha(v);
    let next = new Set(zones);
    if (v <= 0.15) next.add("left");
    if (v >= 0.3 && v <= 0.7) next.add("mid");
    if (v >= 0.85) next.add("right");
    setZones(next);
    if (next.has("left") && next.has("mid") && next.has("right")) {
      u({ morphed: !0 }, "diffLatent", 1, kA + "-" + kB + "@" + Math.round(v * 100));
    }
  }

  return W.jsxs("div", {
    className: "nnMainGrid" + (expanded ? " expanded" : ""),
    children: [
      W.jsxs("section", {
        className: "panel socFlow",
        children: [
          W.jsx("div", {
            className: "line wrapLine",
            children: pairs.map((p, idx) =>
              W.jsx(
                "button",
                {
                  type: "button",
                  className: pairIdx === idx ? "activeTab" : "",
                  onClick: () => {
                    setPairIdx(idx);
                    setAlpha(0);
                  },
                  children: G(p[2])
                },
                idx
              )
            )
          }),
          W.jsx(diff3DStage, {
            orbs: orbs,
            noiseStep: 0,
            conceptLabel: "%" + pctA + " " + G(DF.SHAPES[kA].name) + " + %" + pctB + " " + G(DF.SHAPES[kB].name),
            cfgVal: 8,
            expanded: expanded,
            onToggleExpand: () => setExpanded(v => !v),
            badgeText: G("Gizli Uzay|Latent") + " · %" + pctB,
            storyText:
              "İki uç kavramı (%0 ve %100) ve orta melez bölgeyi (%30–%70) birlikte karşılaştır!|Compare both endpoint concepts (0% and 100%) alongside the hybrid blend (30–70%)!"
          })
        ]
      }),
      W.jsxs("aside", {
        className: "panel socFlow",
        children: [
          W.jsx("h3", { children: G("3B Gizli Uzay (Latent Space)|3D Latent Space") }),
          W.jsx("p", {
            children: G(
              "Gizli uzay, kavram özelliklerinin sayısal koordinatlara dönüştürüldüğü sürekli bir haritadır. Burada öğretici 3B noktalar arasında geçiş yaparak ara karışımı gözlemlersin.|Latent space maps learned features onto continuous coordinates. Here you compare pure concepts and hybrid midpoints in our 3D model."
            )
          }),
          W.jsx(bd, {
            label: "Dönüşüm Oranı|Morph Blend",
            value: +alpha.toFixed(2),
            min: 0,
            max: 1,
            step: 0.05,
            format: v => "%" + Math.round((1 - v) * 100) + " / %" + Math.round(v * 100),
            set: changeAlpha
          }),
          W.jsxs("div", {
            className: "line wrapLine",
            children: [
              W.jsx("button", { type: "button", onClick: () => changeAlpha(0), children: G(DF.SHAPES[kA].name) + " (%100)" }),
              W.jsx("button", { type: "button", className: "accent", onClick: () => changeAlpha(0.5), children: G("Melez %50|Hybrid 50%") }),
              W.jsx("button", { type: "button", onClick: () => changeAlpha(1), children: G(DF.SHAPES[kB].name) + " (%100)" })
            ]
          }),
          W.jsx("div", {
            className: "line checkpoints",
            children: [
              [G("Uç A (%0)|End A (0%)"), zones.has("left")],
              [G("Ara melez (%30–%70)|Hybrid blend (30–70%)"), zones.has("mid")],
              [G("Uç B (%100)|End B (100%)"), zones.has("right")]
            ].map(([lbl, ok], idx) => W.jsxs("span", { className: ok ? "done" : "", children: [ok && W.jsx(H, {}), lbl] }, idx))
          }),
          gf(s, 1) &&
            W.jsxs("button", {
              type: "button",
              className: "wide accent",
              onClick: () => go(2),
              children: [G("Sonraki: Prompt gücü (CFG)|Next: CFG guidance"), W.jsx(F, {})]
            })
        ]
      })
    ]
  });
}

function diffCfgTab({ s, u, go }) {
  let DF = window.__KODERA_DIFF__;
  let [cfg, setCfg] = x.useState(16);
  let [zones, setZones] = x.useState(() => new Set());
  let [expanded, setExpanded] = x.useState(!1);

  let orbs = DF.computeDiffusedCloud("robot", "robot", 0, 0, cfg, 101, "original");
  let ev = DF.evaluateCfgQuality(cfg);
  typeof k9UseLive === "function" && k9UseLive("diff", 2, {
    testedBad: zones.has("weak") || zones.has("burn"),
    solved: ev.solved,
    score: ev.score,
    cfg: cfg
  });

  function updateCfg(v) {
    setCfg(v);
    let r = DF.evaluateCfgQuality(v);
    let next = new Set(zones);
    next.add(r.status); // "weak", "burn", or "ideal"
    setZones(next);
    let testedUnbalanced = next.has("weak") || next.has("burn");
    if (r.solved && testedUnbalanced) {
      u({ cfgSolved: !0 }, "diffCfg", 2, "CFG=" + v + " (" + r.score + "%)");
    }
  }

  let testedBad = zones.has("weak") || zones.has("burn");

  return W.jsxs("div", {
    className: "nnMainGrid" + (expanded ? " expanded" : ""),
    children: [
      W.jsxs("section", {
        className: "panel socFlow",
        children: [
          W.jsx(diff3DStage, {
            orbs: orbs,
            noiseStep: 0,
            conceptLabel: G("Robot|Robot"),
            cfgVal: cfg,
            expanded: expanded,
            onToggleExpand: () => setExpanded(v => !v),
            badgeText: "CFG = " + cfg + " · %" + ev.score,
            storyText: ev.text
          })
        ]
      }),
      W.jsxs("aside", {
        className: "panel socFlow",
        children: [
          W.jsx("h3", { children: G("Prompt Gücü (CFG) Dengesi|Prompt Guidance (CFG)") }),
          W.jsx("p", {
            children: G(
              "Kalite puanı iki bileşenden hesaplanır: İstem Uyumu ve Görsel Doğallık. Zayıf CFG'de uyum düşer; aşırı CFG'de doğallık bozulur. En az bir dengesiz bölgeyi (%90 altı) test edip dengeli aralığı (%90+) yakala!|Quality combines Prompt Adherence and Visual Naturalness. Weak CFG lowers adherence; excessive CFG hurts naturalness. Test at least one unbalanced zone (<90%) and find the balanced zone (90%+)!"
            )
          }),
          W.jsx(bd, {
            label: "Prompt Gücü (CFG)|Guidance Scale (CFG)",
            value: cfg,
            min: 1,
            max: 20,
            step: 1,
            format: v => "CFG " + v,
            set: updateCfg
          }),
          W.jsxs("div", {
            className: "rlStatsRow",
            children: [
              W.jsxs("div", { className: "rlStatCard", children: [W.jsx("small", { children: G("İstem uyumu|Adherence") }), W.jsx("strong", { children: "%" + ev.adherence }), W.jsx("span", { children: ev.adherence >= 85 ? G("Güçlü|Strong") : G("Zayıf|Weak") })] }),
              W.jsxs("div", { className: "rlStatCard", children: [W.jsx("small", { children: G("Görsel doğallık|Naturalness") }), W.jsx("strong", { children: "%" + ev.naturalness }), W.jsx("span", { children: ev.naturalness >= 85 ? G("Doğal|Natural") : G("Aşırı yanık|Over-cooked") })] }),
              W.jsxs("div", { className: "rlStatCard", children: [W.jsx("small", { children: G("Kalite puanı|Quality score") }), W.jsx("strong", { children: "%" + ev.score }), W.jsx("span", { children: ev.solved ? G("Hedef: %90+ ✓|Goal: 90%+ ✓") : G("Hedef: %90+|Goal: 90%+") })] })
            ]
          }),
          W.jsxs("div", {
            className: "line wrapLine",
            children: [
              W.jsx("button", { type: "button", className: cfg <= 5 ? "activeTab" : "", onClick: () => updateCfg(3), children: G("Zayıf (3)|Weak (3)") }),
              W.jsx("button", { type: "button", className: ev.solved ? "accent" : "", onClick: () => updateCfg(8), children: G("Dengeli (8)|Balanced (8)") }),
              W.jsx("button", { type: "button", className: cfg >= 11 ? "activeTab" : "", onClick: () => updateCfg(16), children: G("Aşırı (16)|Extreme (16)") })
            ]
          }),
          W.jsx("div", {
            className: "line checkpoints",
            children: [
              [G("Dengesiz CFG dene (≤5 veya ≥11)|Test unbalanced CFG (≤5 or ≥11)"), testedBad],
              [G("Kalite ≥ %90 dengeyi bul|Find 90%+ balanced CFG"), ev.solved]
            ].map(([lbl, ok], idx) => W.jsxs("span", { className: ok ? "done" : "", children: [ok && W.jsx(H, {}), lbl] }, idx))
          }),
          W.jsx(q, { type: ev.solved ? "good" : "warn", children: G(ev.text) }),
          gf(s, 2) &&
            W.jsxs("button", {
              type: "button",
              className: "wide accent",
              onClick: () => go(3),
              children: [G("Sonraki: Tohum (Seed) avı|Next: Seed explorer"), W.jsx(F, {})]
            })
        ]
      })
    ]
  });
}

function diffSeedTab({ s, u, go }) {
  let DF = window.__KODERA_DIFF__;
  let seeds = [
    { id: 101, label: "Tohum #101|Seed #101" },
    { id: 202, label: "Tohum #202|Seed #202" },
    { id: 303, label: "Tohum #303|Seed #303" },
    { id: 404, label: "Tohum #404|Seed #404" }
  ];
  let [seedIdx, setSeedIdx] = x.useState(0);
  let [tried, setTried] = x.useState(() => new Set());
  let [reverified, setReverified] = x.useState(!1);
  let [expanded, setExpanded] = x.useState(!1);

  let cur = seeds[seedIdx];
  let nextSeed = seeds.find((_, idx) => !tried.has(idx));
  let firstSeed = seeds.find((_, idx) => tried.has(idx));
  typeof k9UseLive === "function" && k9UseLive("diff", 3, {
    triedCount: tried.size,
    reverified: reverified,
    nextLabel: nextSeed ? nextSeed.label : "",
    revisitLabel: firstSeed ? firstSeed.label : ""
  });
  // Same prompt ("planet"), same palette ("original"), same CFG (8): ONLY Seed changes!
  let orbs = DF.computeDiffusedCloud("planet", "planet", 0, 0, 8, cur.id, "original");
  let sig = Math.round(orbs[0].x * 100) + "," + Math.round(orbs[0].y * 100) + "," + Math.round(orbs[0].z * 100);

  function pickSeed(idx) {
    let wasTried = tried.has(idx);
    let next = new Set(tried);
    next.add(idx);
    let nextRever = reverified || (wasTried && next.size >= 2);
    setSeedIdx(idx);
    setTried(next);
    setReverified(nextRever);
    let patch = { seedsTried: Math.max(s.seedsTried || 0, next.size) };
    let done = next.size >= 3 && nextRever;
    u(patch, "diffSeed", done ? 3 : null, "#" + seeds[idx].id);
  }

  return W.jsxs("div", {
    className: "nnMainGrid" + (expanded ? " expanded" : ""),
    children: [
      W.jsxs("section", {
        className: "panel socFlow",
        children: [
          W.jsx(diff3DStage, {
            orbs: orbs,
            noiseStep: 0,
            conceptLabel: G("Gezegen|Planet") + " #" + cur.id,
            cfgVal: 8,
            expanded: expanded,
            onToggleExpand: () => setExpanded(v => !v),
            badgeText: G(cur.label) + " · ID " + sig,
            storyText: "Aynı 'Gezegen' komutu ve aynı renk paleti — yalnızca Tohum (Seed) değişiyor! Daha önce seçtiğin bir tohuma geri dönünce koordinat imzasının (ID) birebir aynı kaldığını gör!|Same 'Planet' prompt and palette — only the Seed changes! Revisit an earlier seed to verify the coordinate signature matches identically!"
          })
        ]
      }),
      W.jsxs("aside", {
        className: "panel socFlow",
        children: [
          W.jsx("h3", { children: G("Rastgele Tohum (Seed) ve Tekrarlanabilirlik|Seed Explorer & Reproducibility") }),
          W.jsx("p", {
            children: G(
              "Tohum numarası başlangıçtaki rastgele gürültüyü sabitler. Farklı tohumlar aynı komuttan yeni pozlar üretir; aynı tohum ve ayarlar her zaman birebir aynı sonucu verir.|The seed fixes the initial noise. Different seeds yield fresh poses for the same prompt; reusing a seed with identical settings reproduces the exact same output."
            )
          }),
          W.jsx("div", {
            className: "socFlow",
            children: seeds.map((sd, idx) =>
              W.jsxs(
                "button",
                {
                  type: "button",
                  className: "wide " + (seedIdx === idx ? "activeTab" : ""),
                  onClick: () => pickSeed(idx),
                  children: [W.jsx(dn, {}), G(sd.label), tried.has(idx) ? " ✓" : ""]
                },
                sd.id
              )
            )
          }),
          W.jsxs("div", {
            className: "rlStatCard",
            children: [
              W.jsx("small", { children: G("3B koordinat imzası|3D coordinate signature") + " (#" + cur.id + ")" }),
              W.jsx("strong", { children: sig }),
              W.jsx("span", { children: G("Aynı tohum = her seferinde aynı imza|Same seed = identical signature") })
            ]
          }),
          W.jsx("div", {
            className: "line checkpoints",
            children: [
              [G("En az 3 farklı tohum dene|Try 3+ distinct seeds") + " (" + tried.size + "/3)", tried.size >= 3],
              [G("Bir tohuma dönüp tekrarlanabilirliği doğrula|Revisit a seed to verify repeatability"), reverified]
            ].map(([lbl, ok], idx) =>
              W.jsxs("span", { className: ok ? "done" : "", children: [ok && W.jsx(H, {}), lbl] }, idx)
            )
          }),
          gf(s, 3) &&
            W.jsxs("button", {
              type: "button",
              className: "wide accent",
              onClick: () => go(4),
              children: [G("Sonraki: Kendi 3B sanatım|Next: My 3D art"), W.jsx(F, {})]
            })
        ]
      })
    ]
  });
}

function diffStudioTab({ s, u }) {
  let DF = window.__KODERA_DIFF__;
  let [shapeKey, setShapeKey] = x.useState("heart");
  let [palKey, setPalKey] = x.useState("neon");
  let [cfg, setCfg] = x.useState(8);
  let [step, setStep] = x.useState(0);
  let [animating, setAnimating] = x.useState(!1);
  let [lastRun, setLastRun] = x.useState(null);
  let [expanded, setExpanded] = x.useState(!1);
  let ivRef = x.useRef(null);

  x.useEffect(() => () => ivRef.current && clearInterval(ivRef.current), []);

  let orbs = DF.computeDiffusedCloud(shapeKey, shapeKey, 0, step, cfg, 707, palKey);
  let cfgEv = DF.evaluateCfgQuality(cfg);
  typeof k9UseLive === "function" && k9UseLive("diff", 4, {
    animating: animating,
    score: cfgEv.score,
    solved: cfgEv.solved,
    lastScore: lastRun ? lastRun.score : null
  });

  function generateArt() {
    if (ivRef.current) clearInterval(ivRef.current);
    setAnimating(!0);
    setStep(18);
    let cur = 18;
    let snapCfg = cfg;
    let snapShape = shapeKey;
    let snapPal = palKey;
    ivRef.current = setInterval(() => {
      cur -= 3;
      if (cur <= 0) {
        clearInterval(ivRef.current);
        ivRef.current = null;
        setStep(0);
        setAnimating(!1);
        let ev = DF.evaluateCfgQuality(snapCfg);
        setLastRun({ cfg: snapCfg, score: ev.score, solved: ev.solved });
        k9Check(s, 4, ev.solved, ev.solved ? "" : "CFG ayarı dengesiz kaldığı için kalite %" + ev.score + " oldu. Kaliteyi ≥ %90 yapan bir CFG seçip tekrar üret!|CFG was unbalanced so quality scored " + ev.score + "%. Tune CFG for ≥ 90% quality and regenerate!", "@input[type=range]");
        u({ artCreated: ev.solved || !!s.artCreated }, "diffArt", ev.solved ? 4 : null, snapShape + "-" + snapPal + "-CFG" + snapCfg);
      } else {
        setStep(cur);
      }
    }, 95);
  }

  return W.jsxs("div", {
    className: "nnMainGrid" + (expanded ? " expanded" : ""),
    children: [
      W.jsxs("section", {
        className: "panel socFlow",
        children: [
          W.jsx(diff3DStage, {
            orbs: orbs,
            noiseStep: step,
            conceptLabel: G(DF.SHAPES[shapeKey].name) + " · " + G(DF.PALETTES[palKey].name),
            cfgVal: cfg,
            expanded: expanded,
            onToggleExpand: () => setExpanded(v => !v),
            badgeText: G(DF.PALETTES[palKey].name) + " · CFG " + cfg,
            storyText: "Şeklini, stil paletini ve dengeli CFG ayarını seçip '3B Eserimi Üret!'e bas — bu öğretici simülasyonda gürültüden 3B sanat oluştur!|Pick your shape, style palette and a balanced CFG, then press 'Generate My 3D Art!' to denoise your custom piece!"
          })
        ]
      }),
      W.jsxs("aside", {
        className: "panel socFlow",
        children: [
          W.jsx("h3", { children: G("1. Şekil seç|1. Pick shape") }),
          W.jsx("div", {
            className: "galChipList",
            children: Object.keys(DF.SHAPES).map(k =>
              W.jsx("button", { type: "button", className: shapeKey === k ? "activeTab" : "", onClick: () => setShapeKey(k), children: G(DF.SHAPES[k].name) }, k)
            )
          }),
          W.jsx("h3", { children: G("2. Stil paleti seç|2. Pick style palette") }),
          W.jsx("div", {
            className: "galChipList",
            children: Object.keys(DF.PALETTES).map(k =>
              W.jsx("button", { type: "button", className: palKey === k ? "activeTab" : "", onClick: () => setPalKey(k), children: G(DF.PALETTES[k].name) }, k)
            )
          }),
          W.jsx(bd, { label: "Prompt Gücü (CFG)|CFG", value: cfg, min: 3, max: 16, step: 1, format: v => "CFG " + v + " (%" + DF.evaluateCfgQuality(v).score + ")", set: setCfg }),
          W.jsx(q, { type: cfgEv.solved ? "good" : "warn", children: G(cfgEv.text) }),
          lastRun && !lastRun.solved &&
            W.jsx(q, { type: "warn", children: G("Son üretim CFG " + lastRun.cfg + " ile %" + lastRun.score + " kalite verdi. Hedef ≥ %90: CFG'yi dengeleyip yeniden üret!|Last run scored " + lastRun.score + "% at CFG " + lastRun.cfg + ". Target ≥ 90%: balance CFG and regenerate!") }),
          W.jsxs("button", {
            type: "button",
            className: "accent wide",
            disabled: animating,
            onClick: generateArt,
            children: [W.jsx(ys, {}), G("3B Eserimi Üret!|Generate My 3D Art!")]
          })
        ]
      })
    ]
  });
}

function diffDuelTab({ s, u }) {
  let DF = window.__KODERA_DIFF__;
  let [ran, setRan] = x.useState(!1);
  let [ans, setAns] = x.useState(-1);

  let fastEval = DF.evaluateStepsQuality(4);
  let detailEval = DF.evaluateStepsQuality(20);
  typeof k9UseLive === "function" && k9UseLive("diff", 5, {
    ran: ran,
    fastClarity: fastEval.clarity,
    detailClarity: detailEval.clarity
  });
  let fastOrbs = DF.computeDiffusedCloud("rocket", "rocket", 0, ran ? fastEval.residualNoiseStep : 20, 8, 101, "original");
  let detailOrbs = DF.computeDiffusedCloud("rocket", "rocket", 0, ran ? detailEval.residualNoiseStep : 20, 8, 101, "original");

  return W.jsxs("div", {
    className: "socFlow",
    children: [
      W.jsxs("div", {
        className: "panel line spread wrapLine",
        children: [
          W.jsx("b", { children: G("Aynı gürültü bulutu: 4 Adım vs 20 Adım!|Same noise cloud: 4 Steps vs 20 Steps!") }),
          W.jsxs("button", {
            type: "button",
            className: "accent",
            onClick: () => { setRan(!0); u({ duelDone: !0 }, "diffDuel", null, "4 vs 20"); },
            children: [W.jsx(ba, {}), G("İki hızı 3B yarıştır|Race both in 3D")]
          })
        ]
      }),
      W.jsxs("div", {
        className: "two",
        children: [
          W.jsxs("section", {
            className: "panel socFlow",
            children: [
              W.jsxs("div", { className: "line spread", children: [W.jsx("h3", { children: G("A · 4 Adım (Hızlı)|A · 4 Steps (Fast)") }), W.jsx("span", { className: "tag warn", children: ran ? G("Netlik|Clarity") + ": %" + fastEval.clarity : G("Hazır|Ready") })] }),
              W.jsx(diff3DStage, { orbs: fastOrbs, noiseStep: ran ? fastEval.residualNoiseStep : 20, compact: !0, badgeText: G("4 Adım|4 Steps") })
            ]
          }),
          W.jsxs("section", {
            className: "panel socFlow",
            children: [
              W.jsxs("div", { className: "line spread", children: [W.jsx("h3", { children: G("B · 20 Adım (Detaylı)|B · 20 Steps (Detailed)") }), W.jsx("span", { className: "tag good", children: ran ? G("Netlik|Clarity") + ": %" + detailEval.clarity : G("Hazır|Ready") })] }),
              W.jsx(diff3DStage, { orbs: detailOrbs, noiseStep: ran ? detailEval.residualNoiseStep : 20, compact: !0, badgeText: G("20 Adım|20 Steps") })
            ]
          })
        ]
      }),
      ran &&
        W.jsxs("section", {
          className: "panel socFlow",
          children: [
            W.jsx("h3", { children: G("Düello sorusu|Duel question") }),
            W.jsx("p", { children: G("Neden 20 adımlı difüzyon 4 adımlıya göre çok daha net bir 3B roket üretti?|Why did 20 diffusion steps produce a much sharper 3D rocket than 4 steps?") }),
            W.jsx("div", {
              className: "line wrapLine",
              "data-k9-group": "diff-duel-quiz",
              children: [
                "Her ekstra adımda kalan gürültünün bir kısmı daha hassas biçimde temizlendiği için|Because each extra step removes another portion of residual noise carefully",
                "4 adımda model başlangıç gürültüsünü hiç değiştirmeden bıraktığı için|Because 4 steps leave the starting noise completely untouched",
                "20 adımda model arşivden hazır bir roket fotoğrafı indirdiği için|Because 20 steps retrieve a stored rocket photo from memory"
              ].map((lbl, idx) =>
                W.jsx(
                  "button",
                  {
                    type: "button",
                    className: ans === idx ? (idx === 0 ? "accent" : "activeTab") : "",
                    onClick: () => {
                      setAns(idx);
                      k9Check(s,5,idx===0);
                      if (idx === 0) u({ duelDone: !0 }, "diffDuel", 5, "correct");
                    },
                    children: G(lbl)
                  },
                  idx
                )
              )
            }),
            ans >= 0 && W.jsx(q, { type: ans === 0 ? "good" : "warn", children: ans === 0 ? G("Doğru! Difüzyon adım sayısı arttıkça kalan gürültü azalır ve ayrıntılar keskinleşir.|Correct! More denoising steps leave less residual noise and sharper details.") : ans === 1 ? G("4 adım da gürültüyü bir miktar temizledi (netlik %" + fastEval.clarity + "), ancak 20 adım kadar ayrıntı işleyemedi.|4 steps did remove some noise (" + fastEval.clarity + "% clarity), just not enough to refine all details.") : G("Difüzyon modelleri hazır fotoğraf indirmez; adım adım gürültü azaltarak üretir.|Diffusion models do not fetch stored photos; they refine shapes by gradual denoising.") })
          ]
        })
    ]
  });
}

function diffScene({ s: e, u: t, k: n, go: r, openJournal: i }) {
  let Tab = [diffDenoiseTab, diffLatentTab, diffCfgTab, diffSeedTab, diffStudioTab, diffDuelTab][n] || diffDenoiseTab;
  let icons = [ys, ca, hs, dn, ua, vr];
  return W.jsxs("div", {
    className: "social socFlow rlLab nnLab diffLab",
    children: [
      W.jsx("div", {
        className: "modeNav socialModes",
        role: "group",
        "aria-label": G("Difüzyon ve üretken sanat deneyleri|Diffusion & generative art experiments"),
        children: af[8].map((lbl, idx) => {
          let Icon = icons[idx] || ys;
          return W.jsxs("button", { type: "button", "aria-pressed": idx === n, onClick: () => r(idx), children: [W.jsx(Icon, {}), G(lbl), gf(e, idx) && W.jsx(H, { className: "markOk" })] }, idx);
        })
      }),
      W.jsx(Tab, { s: e, u: t, go: r }, n),
      W.jsxs("div", {
        className: "line panel socialFooter",
        children: [
          W.jsx("span", { className: "socLogo", children: W.jsx(ys, {}) }),
          W.jsx("small", { className: "growFlex", children: G("Öğretici 3B difüzyon simülasyonu: gürültü çizelgesi, gizli uzay, CFG ve tohum deneyleri çevrim dışı çalışır.|Educational 3D diffusion simulation: noise schedule, latent space, CFG and seed experiments run offline.") }),
          W.jsxs("button", { type: "button", onClick: i, children: [W.jsx(z, {}), G("Gözlem yaz|Record an observation")] }),
          gf(e, n) && n < 5 && W.jsxs("button", { type: "button", className: "accent", onClick: () => r(n + 1), children: [G(af[8][n + 1]), W.jsx(F, {})] })
        ]
      })
    ]
  });
}
