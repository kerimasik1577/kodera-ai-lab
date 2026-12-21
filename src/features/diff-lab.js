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
  let [animating, setAnimating] = x.useState(!1);
  let [expanded, setExpanded] = x.useState(!1);
  let timerRef = x.useRef(null);

  let orbs = DF.computeDiffusedCloud(shapeKey, shapeKey, 0, noiseStep, 8, 101, "original");

  x.useEffect(() => () => timerRef.current && clearInterval(timerRef.current), []);

  function runDenoise() {
    if (timerRef.current) clearInterval(timerRef.current);
    setAnimating(!0);
    let cur = noiseStep < 6 ? 20 : noiseStep;
    setNoiseStep(cur);
    timerRef.current = setInterval(() => {
      cur -= 2;
      if (cur <= 0) {
        clearInterval(timerRef.current);
        timerRef.current = null;
        setNoiseStep(0);
        setAnimating(!1);
        u({ denoised: !0, marks: { ...s.marks, 0: !0 } }, "diffDenoise", null, shapeKey);
      } else {
        setNoiseStep(cur);
      }
    }, 110);
  }

  let story =
    noiseStep >= 16
      ? "Adım " + noiseStep + ": Şu an saf 3B gürültü bulutu görüyorsun! 'Gürültüyü temizle'ye bas ve yapay zekânın bu tozdan 3B heykel oymasını izle!|Step " + noiseStep + ": Pure 3D noise dust! Press 'Denoise (20 → 0)' to watch AI sculpt a 3D toy from static!"
      : noiseStep === 0
      ? "Tebrikler! Adım 0'da gürültü tamamen temizlendi ve parlak 3B " + G(DF.SHAPES[shapeKey].name) + " ortaya çıktı!|Solved! At Step 0 all noise is gone and the crisp 3D " + G(DF.SHAPES[shapeKey].name) + " emerged!"
      : "Temizleniyor (Adım " + noiseStep + ")... Parçacıklar adım adım gerçek 3B şekle yerleşiyor!|Denoising (Step " + noiseStep + ")... Orbs are snapping into the 3D sculpture!";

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
                onClick: () => setNoiseStep(20),
                children: [W.jsx(ao, {}), G("Gürültüye dağıt (Adım 20)|Scatter noise (20)")]
              })
            ]
          })
        ]
      }),
      W.jsxs("aside", {
        className: "panel socFlow",
        children: [
          W.jsx("h3", { children: G("Difüzyon nasıl çalışır?|How diffusion works") }),
          W.jsx("p", {
            children: G(
              "Görsel üreten yapay zekâ fırça kullanmaz! Rastgele gürültüyle (Adım 20) başlar ve her adımda biraz daha gürültüyü silerek gizli şekli ortaya çıkarır.|Image AI doesn’t use a brush! It starts with static noise (Step 20) and removes noise step-by-step to sculpt the shape."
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
              if (v === 0) u({ denoised: !0, marks: { ...s.marks, 0: !0 } }, "diffDenoise", null, shapeKey);
            }
          }),
          W.jsxs("div", {
            className: "rlStatsRow",
            children: [
              W.jsxs("div", { className: "rlStatCard", children: [W.jsx("small", { children: G("Kalan gürültü|Noise left") }), W.jsx("strong", { children: "%" + Math.round((noiseStep / 20) * 100) }), W.jsx("span", { children: noiseStep === 0 ? G("Tertemiz!|Clean!") : G("Temizleniyor|Noisy") })] }),
              W.jsxs("div", { className: "rlStatCard", children: [W.jsx("small", { children: G("Şeklin netliği|Clarity") }), W.jsx("strong", { children: "%" + Math.round((1 - noiseStep / 20) * 100) }), W.jsx("span", { children: G(DF.SHAPES[shapeKey].name) })] })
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
  let [alpha, setAlpha] = x.useState(0.5);
  let [moved, setMoved] = x.useState(!1);
  let [expanded, setExpanded] = x.useState(!1);

  let [kA, kB, pairLabel] = pairs[pairIdx];
  let orbs = DF.computeDiffusedCloud(kA, kB, alpha, 0, 8, 101, "original");
  let pctB = Math.round(alpha * 100);
  let pctA = 100 - pctB;

  function changeAlpha(v) {
    setAlpha(v);
    setMoved(!0);
    if (v >= 0.25 && v <= 0.75) {
      u({ morphed: !0, marks: { ...s.marks, 1: !0 } }, "diffLatent", null, kA + "-" + kB);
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
                    setMoved(!0);
                    u({ morphed: !0, marks: { ...s.marks, 1: !0 } }, "diffLatent", null, p[0] + "-" + p[1]);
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
              "Kaydırıcıyı sürükle! Gizli uzay (Latent Space) içinde iki kavramın koordinatlarını karıştırınca 3B heykel canlı biçimde dönüşüyor!|Drag the slider! Blending coordinates inside Latent Space smoothly morphs the 3D sculpture!"
          })
        ]
      }),
      W.jsxs("aside", {
        className: "panel socFlow",
        children: [
          W.jsx("h3", { children: G("3B Gizli Uzay (Latent Space)|3D Latent Space") }),
          W.jsx("p", {
            children: G(
              "Yapay zekâ her şekli gizli bir haritada sayısal bir nokta olarak saklar. İki noktanın tam ortası (%50), iki fikrin yepyeni bir birleşimidir!|AI stores every concept as a point on a hidden map. Halfway between two points (50%) creates a brand-new hybrid!"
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
  let [cfg, setCfg] = x.useState(18);
  let [sawBad, setSawBad] = x.useState(!0);
  let [expanded, setExpanded] = x.useState(!1);

  let orbs = DF.computeDiffusedCloud("robot", "robot", 0, 0, cfg, 101, "original");
  let ev = DF.evaluateCfgQuality(cfg);

  function updateCfg(v) {
    setCfg(v);
    if (v <= 3 || v >= 15) setSawBad(!0);
    if (v >= 6 && v <= 10 && sawBad) {
      u({ cfgSolved: !0, marks: { ...s.marks, 2: !0 } }, "diffCfg", null, "CFG=" + v);
    }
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
              "CFG, yapay zekânın komutuna ne kadar sıkı uyacağını belirler. Çok düşük (1–3) olursa dağılır; çok aşırı (15–20) olursa renkler yanar ve şekil diken gibi patlar!|CFG controls how tightly AI obeys your prompt. Too low (1–3) drifts; too high (15–20) burns colors and spikes the shape!"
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
            className: "line wrapLine",
            children: [
              W.jsx("button", { type: "button", className: cfg <= 3 ? "activeTab" : "", onClick: () => updateCfg(1), children: G("Çok zayıf (1)|Too weak (1)") }),
              W.jsx("button", { type: "button", className: cfg >= 6 && cfg <= 10 ? "accent" : "", onClick: () => updateCfg(8), children: G("İdeal (8)|Ideal (8)") }),
              W.jsx("button", { type: "button", className: cfg >= 15 ? "activeTab" : "", onClick: () => updateCfg(19), children: G("Aşırı yanık (19)|Burned (19)") })
            ]
          }),
          W.jsx(q, { type: ev.status === "ideal" ? "good" : "warn", children: G(ev.text) }),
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
    { id: 101, label: "Tohum #101|Seed #101", pal: "original" },
    { id: 202, label: "Tohum #202|Seed #202", pal: "neon" },
    { id: 303, label: "Tohum #303|Seed #303", pal: "gold" },
    { id: 404, label: "Tohum #404|Seed #404", pal: "ice" }
  ];
  let [seedIdx, setSeedIdx] = x.useState(0);
  let [tried, setTried] = x.useState(() => new Set([0]));
  let [expanded, setExpanded] = x.useState(!1);

  let cur = seeds[seedIdx];
  let orbs = DF.computeDiffusedCloud("planet", "planet", 0, 0, 8, cur.id, cur.pal);

  function pickSeed(idx) {
    setSeedIdx(idx);
    let next = new Set(tried);
    next.add(idx);
    setTried(next);
    let patch = { seedsTried: Math.max(s.seedsTried || 0, next.size) };
    if (next.size >= 3) patch.marks = { ...s.marks, 3: !0 };
    u(patch, "diffSeed", null, "#" + seeds[idx].id);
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
            badgeText: G(cur.label),
            storyText: "Aynı 'Gezegen' komutu, farklı Tohum (Seed) numaraları! Aynı numaraya geri dönersen birebir aynı eseri tekrar elde edersin.|Same 'Planet' prompt, different Seed numbers! Return to any seed number to reproduce that exact result."
          })
        ]
      }),
      W.jsxs("aside", {
        className: "panel socFlow",
        children: [
          W.jsx("h3", { children: G("Rastgele Tohum (Seed) Seç|Pick a Random Seed") }),
          W.jsx("div", {
            className: "socFlow",
            children: seeds.map((sd, idx) =>
              W.jsxs(
                "button",
                {
                  type: "button",
                  className: "wide " + (seedIdx === idx ? "activeTab" : ""),
                  onClick: () => pickSeed(idx),
                  children: [W.jsx(dn, {}), G(sd.label) + " · " + G(DF.PALETTES[sd.pal].name)]
                },
                sd.id
              )
            )
          }),
          W.jsx("div", {
            className: "line checkpoints",
            children: [[G("En az 3 farklı tohum dene|Try 3+ seeds") + " (" + tried.size + "/3)", tried.size >= 3]].map(([lbl, ok], idx) =>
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
  let [expanded, setExpanded] = x.useState(!1);

  let orbs = DF.computeDiffusedCloud(shapeKey, shapeKey, 0, step, cfg, 707, palKey);

  function generateArt() {
    setStep(18);
    let cur = 18;
    let iv = setInterval(() => {
      cur -= 3;
      if (cur <= 0) {
        clearInterval(iv);
        setStep(0);
        u({ artCreated: !0, marks: { ...s.marks, 4: !0 } }, "diffArt", null, shapeKey + "-" + palKey);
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
            badgeText: G(DF.PALETTES[palKey].name),
            storyText: "Şeklini ve stil paletini seçip '3B Eserimi Üret!'e bas — gürültüden kendi 3B sanatını yarat!|Pick your shape and style palette, then press 'Generate My 3D Art!'!"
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
          W.jsx(bd, { label: "Prompt Gücü (CFG)|CFG", value: cfg, min: 4, max: 14, step: 1, format: v => "CFG " + v, set: setCfg }),
          W.jsxs("button", {
            type: "button",
            className: "accent wide",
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

  let fastOrbs = DF.computeDiffusedCloud("rocket", "rocket", 0, ran ? 10 : 20, 8, 101, "original");
  let detailOrbs = DF.computeDiffusedCloud("rocket", "rocket", 0, ran ? 0 : 20, 8, 101, "original");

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
              W.jsxs("div", { className: "line spread", children: [W.jsx("h3", { children: G("A · 4 Adım (Çok hızlı)|A · 4 Steps (Fast)") }), W.jsx("span", { className: "tag warn", children: ran ? G("Bulanık %55|Fuzzy 55%") : G("Hazır|Ready") })] }),
              W.jsx(diff3DStage, { orbs: fastOrbs, noiseStep: ran ? 10 : 20, compact: !0, badgeText: G("4 Adım|4 Steps") })
            ]
          }),
          W.jsxs("section", {
            className: "panel socFlow",
            children: [
              W.jsxs("div", { className: "line spread", children: [W.jsx("h3", { children: G("B · 20 Adım (Detaylı)|B · 20 Steps (Crisp)") }), W.jsx("span", { className: "tag good", children: ran ? G("Net %98|Crisp 98%") : G("Hazır|Ready") })] }),
              W.jsx(diff3DStage, { orbs: detailOrbs, noiseStep: ran ? 0 : 20, compact: !0, badgeText: G("20 Adım|20 Steps") })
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
              children: [
                "Çünkü her ekstra adımda kalan gürültü biraz daha hassas temizlenir.|Because each extra step removes a little more residual noise.",
                "Çünkü 4 adımda roket kelimesi yanlış yazıldı.|Because rocket was misspelled in 4 steps.",
                "Çünkü 20 adımda daha fazla internet kullanıldı.|Because 20 steps downloaded more files."
              ].map((lbl, idx) =>
                W.jsx(
                  "button",
                  {
                    type: "button",
                    className: ans === idx ? (idx === 0 ? "accent" : "activeTab") : "",
                    onClick: () => {
                      setAns(idx);
                      if (idx === 0) u({ duelDone: !0, marks: { ...s.marks, 5: !0 } }, "diffDuel", null, "correct");
                    },
                    children: G(lbl)
                  },
                  idx
                )
              )
            }),
            ans >= 0 && W.jsx(q, { type: ans === 0 ? "good" : "warn", children: ans === 0 ? G("Doğru! Difüzyon adım sayısı arttıkça kalan gürültü azalır ve detaylar keskinleşir.|Correct! More denoising steps leave less noise and sharper details.") : G("A'da hâlâ dağılmış gürültü parçacıkları duruyor — B hepsini temizledi!|A still has leftover noise dust — B cleaned it away!") })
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
          W.jsx("small", { className: "growFlex", children: G("Gerçek 3B difüzyon gürültü çizelgesi, latent uzay dönüşümü ve CFG ayarı çevrim dışı çalışır.|Real 3D diffusion schedule, latent morphing and CFG tuning run offline.") }),
          W.jsxs("button", { type: "button", onClick: i, children: [W.jsx(z, {}), G("Gözlem yaz|Record an observation")] }),
          gf(e, n) && n < 5 && W.jsxs("button", { type: "button", className: "accent", onClick: () => r(n + 1), children: [G(af[8][n + 1]), W.jsx(F, {})] })
        ]
      })
    ]
  });
}
