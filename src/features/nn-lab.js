/*
 * Kodera AI Lab — Lab 6 UI: Yapay Beyin Stüdyosu (Neural Network & Deep Learning 3D Studio)
 *
 * 6 interactive 3D WebGL sub-tabs matching Kodera AI Lab's classroom structure:
 *   0: İlk nöron (studio)      — Single neuron weights (w1, w2, b) + live 3D decision tilt & training
 *   1: Gizli katman (layers)   — XOR / Ring discovery: 0 hidden layers (50%) vs Hidden layer (100%)
 *   2: Geri yayılım (backprop) — Step-by-step Forward (cyan) & Backprop (crimson-gold) 3D waves + η test
 *   3: Aşırı öğrenme (overfit) — Overfitting noisy exam trap (8+8 net -> simplify / L2 -> 97% test!)
 *   4: Kendi verim (sandbox)   — Click directly on 3D terrain to plant data spheres & train custom MLP
 *   5: Ağ düellosu (duel)      — Side-by-side live 3D Shallow vs Deep Neural Network race + quiz
 */

function nnLossChart({ lossHistory = [], accHistory = [], testAccHistory = [] }) {
  if (!lossHistory.length) {
    return W.jsx("div", {
      className: "rlChartEmpty",
      children: G("Eğitime başlayınca kayıp (loss) ve doğruluk eğrisi burada canlı çizilir.|Start training to plot the live loss and accuracy curve here.")
    });
  }
  let w = 320;
  let h = 104;
  let pad = 12;
  let maxL = Math.max(0.85, ...lossHistory);
  let lossPts = lossHistory
    .map((v, idx) => {
      let px = pad + (lossHistory.length === 1 ? (w - 2 * pad) / 2 : (idx / (lossHistory.length - 1)) * (w - 2 * pad));
      let py = pad + (1 - Math.min(1, v / maxL)) * (h - 2 * pad);
      return px.toFixed(1) + "," + py.toFixed(1);
    })
    .join(" ");

  let testPts =
    testAccHistory && testAccHistory.length > 1
      ? testAccHistory
          .map((v, idx) => {
            let px = pad + (idx / (testAccHistory.length - 1)) * (w - 2 * pad);
            let py = pad + (1 - v / 100) * (h - 2 * pad);
            return px.toFixed(1) + "," + py.toFixed(1);
          })
          .join(" ")
      : "";

  let firstLoss = lossHistory[0];
  let lastLoss = lossHistory[lossHistory.length - 1];
  let lastAcc = accHistory.length ? accHistory[accHistory.length - 1] : 0;
  let lastTest = testAccHistory && testAccHistory.length ? testAccHistory[testAccHistory.length - 1] : null;

  return W.jsxs("div", {
    className: "rlChartBox",
    children: [
      W.jsxs("svg", {
        viewBox: "0 0 " + w + " " + h,
        preserveAspectRatio: "none",
        className: "rlChartSvg",
        role: "img",
        "aria-label": G("Kayıp eğrisi grafiği|Loss curve chart"),
        children: [
          W.jsx("line", { x1: pad, y1: h - pad, x2: w - pad, y2: h - pad, stroke: "var(--line)", strokeDasharray: "4 4" }),
          W.jsx("polyline", {
            fill: "none",
            stroke: "var(--ac)",
            strokeWidth: "2.6",
            strokeLinecap: "round",
            strokeLinejoin: "round",
            points: lossPts
          }),
          testPts &&
            W.jsx("polyline", {
              fill: "none",
              stroke: "#10b981",
              strokeWidth: "2.2",
              strokeDasharray: "5 3",
              points: testPts
            })
        ]
      }),
      W.jsxs("div", {
        className: "rlChartMeta",
        children: [
          W.jsxs("span", { children: [G("İlk kayıp|Start loss"), ": ", firstLoss.toFixed(2)] }),
          W.jsxs("span", { children: [G("Son kayıp|Latest loss"), ": ", lastLoss.toFixed(2)] }),
          lastTest !== null
            ? W.jsxs("span", { children: [G("Sınav|Test"), ": %", lastTest] })
            : W.jsxs("span", { children: [G("Doğruluk|Accuracy"), ": %", lastAcc] })
        ]
      })
    ]
  });
}

// Tab 0 · İlk nöron (Core Mission 1: Single Neuron Weights + Live 3D Decision Tilt)
function nnFirstTab({ s, u, go }) {
  let NN = window.__KODERA_NN__;
  let data = NN.DATASETS.linear.data;

  let [net, setNet] = x.useState(() => {
    let m = NN.createNetwork([2, 1], "tanh", 15);
    m.layers[0].W[0][0] = -0.35;
    m.layers[0].W[0][1] = 0.25;
    m.layers[0].b[0] = 0.1;
    return m;
  });
  let [wave, setWave] = x.useState({ id: 0, kind: "forward" });
  let [touched, setTouched] = x.useState(!1);
  let [viewChanged, setViewChanged] = x.useState(!1);

  let evalNow = NN.evaluate(net, data);
  let w1 = net.layers[0].W[0][0];
  let w2 = net.layers[0].W[0][1];
  let bias = net.layers[0].b[0];

  function updateManual(nextW1, nextW2, nextB) {
    let cloned = NN.cloneNetwork(net);
    cloned.layers[0].W[0][0] = nextW1;
    cloned.layers[0].W[0][1] = nextW2;
    cloned.layers[0].b[0] = nextB;
    let ev = NN.evaluate(cloned, data);
    setNet(cloned);
    setTouched(!0);
    setWave(w => ({ id: w.id + 1, kind: "forward" }));
    if (ev.acc >= 90) {
      u({ firstDone: !0, bestAcc: Math.max(s.bestAcc || 0, ev.acc), marks: { ...s.marks, 0: !0 } }, "nnFirst", null, ev.acc + "%");
    }
  }

  function runTrain(steps) {
    let res = NN.trainEpochs(net, data, steps, { lr: 0.12 });
    setNet(res.net);
    setTouched(!0);
    setWave(w => ({ id: w.id + 1, kind: "backprop" }));
    let patch = {
      epochs: (s.epochs || 0) + steps,
      bestAcc: Math.max(s.bestAcc || 0, res.train.acc)
    };
    if (res.train.acc >= 90) {
      patch.firstDone = !0;
      patch.marks = { ...s.marks, 0: !0 };
    }
    u(patch, "nnTrain", null, steps + " ep → %" + res.train.acc);
  }

  function resetNeuron() {
    let m = NN.createNetwork([2, 1], "tanh", 15);
    m.layers[0].W[0][0] = -0.35;
    m.layers[0].W[0][1] = 0.25;
    m.layers[0].b[0] = 0.1;
    setNet(m);
  }

  return W.jsxs("div", {
    className: "two rlMainGrid",
    children: [
      W.jsxs("section", {
        className: "panel socFlow",
        children: [
          W.jsx(nn3DStage, {
            net: net,
            data: data,
            waveSignal: wave,
            badgeText: G("Tek nöron|1 neuron") + " · %" + evalNow.acc,
            onViewChange: () => setViewChanged(!0)
          }),
          W.jsxs("div", {
            className: "rlLegend",
            children: [
              W.jsxs("span", { children: [W.jsx("i", { className: "rlDot dotCyan" }), G("Mavi sınıf (1)|Cyan class (1)")] }),
              W.jsxs("span", { children: [W.jsx("i", { className: "rlDot dotCoral" }), G("Mercan sınıf (0)|Coral class (0)")] }),
              W.jsxs("span", { children: [W.jsx("i", { className: "rlDot dotGold" }), G("Sarı halka: hatalı tahmin|Gold ring: misclassified")] })
            ]
          }),
          W.jsxs("div", {
            className: "line wrapLine",
            children: [
              W.jsxs("button", {
                type: "button",
                className: "accent",
                onClick: () => runTrain(30),
                children: [W.jsx(Sa, {}), G("+30 adım eğit|Train +30 epochs")]
              }),
              W.jsxs("button", {
                type: "button",
                onClick: () => runTrain(10),
                children: [W.jsx(ba, {}), G("+10 adım|+10 epochs")]
              }),
              W.jsx("button", {
                type: "button",
                onClick: resetNeuron,
                title: G("Sıfırla|Reset"),
                "aria-label": G("Nöronu sıfırla|Reset neuron"),
                children: W.jsx(ao, {})
              })
            ]
          }),
          W.jsxs("div", {
            className: "nnFormulaBox",
            children: [
              W.jsx("small", { children: G("Canlı nöron formülü|Live neuron equation") }),
              W.jsx("code", {
                children:
                  "z = (" +
                  w1.toFixed(2) +
                  ")·x₁ + (" +
                  w2.toFixed(2) +
                  ")·x₂ + (" +
                  bias.toFixed(2) +
                  ")  →  ŷ = σ(z)"
              })
            ]
          })
        ]
      }),
      W.jsxs("aside", {
        className: "socFlow",
        children: [
          W.jsxs("div", {
            className: "panel socFlow",
            children: [
              W.jsxs("div", {
                className: "line spread",
                children: [
                  W.jsx("h3", { children: G("Nöron ayarları|Neuron controls") }),
                  W.jsx("span", {
                    className: "tag " + (evalNow.acc >= 90 ? "good" : "warn"),
                    children: G("Doğruluk|Accuracy") + ": %" + evalNow.acc
                  })
                ]
              }),
              W.jsx(bd, {
                label: "1. Girdi ağırlığı (w₁)|Input 1 weight (w₁)",
                value: +w1.toFixed(2),
                min: -4,
                max: 4,
                step: 0.1,
                format: v => Number(v).toFixed(2),
                set: v => updateManual(v, w2, bias)
              }),
              W.jsx(bd, {
                label: "2. Girdi ağırlığı (w₂)|Input 2 weight (w₂)",
                value: +w2.toFixed(2),
                min: -4,
                max: 4,
                step: 0.1,
                format: v => Number(v).toFixed(2),
                set: v => updateManual(w1, v, bias)
              }),
              W.jsx(bd, {
                label: "Eşik değeri (bias, b)|Bias threshold (b)",
                value: +bias.toFixed(2),
                min: -3,
                max: 3,
                step: 0.1,
                format: v => Number(v).toFixed(2),
                set: v => updateManual(w1, w2, v)
              }),
              W.jsx("h3", { children: G("Kayıp eğrisi|Loss curve") }),
              W.jsx(nnLossChart, { lossHistory: net.lossHistory, accHistory: net.accHistory })
            ]
          }),
          W.jsxs("div", {
            className: "panel socFlow",
            children: [
              W.jsxs("div", {
                className: "line",
                children: [W.jsx(oc, { className: "acSvg" }), W.jsx("h3", { children: G("İlk görev|First mission") })]
              }),
              W.jsx("div", {
                className: "line checkpoints",
                children: [
                  [G("Ağırlık veya eğitim dene|Tune or train"), touched || net.epoch > 0],
                  [G("%90+ doğruluk|90%+ accuracy"), evalNow.acc >= 90],
                  [G("3B görünüm değiştir|Switch 3D view"), viewChanged]
                ].map(([lbl, ok], idx) => W.jsxs("span", { className: ok ? "done" : "", children: [ok && W.jsx(H, {}), lbl] }, idx))
              }),
              evalNow.acc >= 90 &&
                W.jsx(q, {
                  type: "good",
                  children: G(
                    "Harika! Tek bir yapay nöron, 3B karar düzlemini eğerek iki kümeyi ayırdı.|Great! A single neuron tilted the 3D decision plane to separate both clusters."
                  )
                }),
              gf(s, 0) &&
                W.jsxs("button", {
                  type: "button",
                  className: "wide",
                  onClick: () => go(1),
                  children: [G("Gizli katmana geç|Continue to Hidden layer"), W.jsx(F, {})]
                })
            ]
          })
        ]
      })
    ]
  });
}

// Tab 1 · Gizli katman (Core Mission 2: XOR & Ring — 0 hidden vs Hidden Layer)
function nnLayersTab({ s, u, go }) {
  let NN = window.__KODERA_NN__;
  let [dsKey, setDsKey] = x.useState("xor");
  let [predict, setPredict] = x.useState(null); // 0: yes linear works, 1: no hidden needed
  let [archIdx, setArchIdx] = x.useState(0); // 0: [2,1], 1: [2,6,1], 2: [2,6,4,1]
  let archDefs = [
    { label: "0 gizli katman [2→1]|0 hidden [2→1]", sizes: [2, 1] },
    { label: "1 gizli katman [2→6→1]|1 hidden [2→6→1]", sizes: [2, 6, 1] },
    { label: "2 gizli katman [2→6→4→1]|2 hidden [2→6→4→1]", sizes: [2, 6, 4, 1] }
  ];

  let [net, setNet] = x.useState(() => NN.createNetwork([2, 1], "tanh", 22));
  let [wave, setWave] = x.useState({ id: 0, kind: "forward" });
  let [testedFlat, setTestedFlat] = x.useState(!1);
  let [flatBest, setFlatBest] = x.useState(null);
  let [deepBest, setDeepBest] = x.useState(null);

  let data = NN.DATASETS[dsKey].data;
  let evalNow = NN.evaluate(net, data);

  function switchArch(idx, nextDs) {
    let key = nextDs || dsKey;
    setArchIdx(idx);
    if (nextDs) setDsKey(nextDs);
    setNet(NN.createNetwork(archDefs[idx].sizes, "tanh", key === "xor" ? 22 : 33));
  }

  function trainCurrent() {
    let epochs = archIdx === 2 ? 120 : 100;
    let res = NN.trainEpochs(net, data, epochs, { lr: 0.085 });
    setNet(res.net);
    setWave(w => ({ id: w.id + 1, kind: "backprop" }));

    let nextFlat = testedFlat;
    let nextFlatAcc = flatBest;
    let nextDeepAcc = deepBest;
    if (archIdx === 0) {
      nextFlat = !0;
      nextFlatAcc = res.train.acc;
      setTestedFlat(!0);
      setFlatBest(res.train.acc);
    } else {
      nextDeepAcc = Math.max(deepBest || 0, res.train.acc);
      setDeepBest(nextDeepAcc);
    }

    let patch = {
      epochs: (s.epochs || 0) + epochs,
      bestAcc: Math.max(s.bestAcc || 0, res.train.acc)
    };
    if (archIdx > 0 && res.train.acc >= 90) {
      patch.layersDone = !0;
      patch.marks = { ...s.marks, 1: !0 };
    }
    u(patch, "nnLayers", null, archDefs[archIdx].sizes.join("-") + " → %" + res.train.acc);
  }

  return W.jsxs("div", {
    className: "two rlMainGrid",
    children: [
      W.jsxs("section", {
        className: "panel socFlow",
        children: [
          W.jsx("div", {
            className: "line wrapLine",
            children: ["xor", "ring"].map(key =>
              W.jsx(
                "button",
                {
                  type: "button",
                  className: dsKey === key ? "activeTab" : "",
                  "aria-pressed": dsKey === key,
                  onClick: () => switchArch(archIdx, key),
                  children: G(NN.DATASETS[key].name)
                },
                key
              )
            )
          }),
          W.jsx(nn3DStage, {
            net: net,
            data: data,
            waveSignal: wave,
            badgeText: "[" + net.sizes.join("→") + "] · %" + evalNow.acc
          }),
          W.jsxs("div", {
            className: "rlStatsRow",
            children: [
              W.jsxs("div", {
                className: "rlStatCard",
                children: [
                  W.jsx("small", { children: G("0 gizli katman sonucu|0 hidden layers") }),
                  W.jsx("strong", { children: flatBest !== null ? "%" + flatBest : "—" }),
                  W.jsx("span", { children: G("Yalnızca düz düzlem|Flat plane only") })
                ]
              }),
              W.jsxs("div", {
                className: "rlStatCard",
                children: [
                  W.jsx("small", { children: G("Gizli katmanlı sonuç|With hidden layer") }),
                  W.jsx("strong", { children: deepBest !== null ? "%" + deepBest : "—" }),
                  W.jsx("span", { children: G("Bükülen 3B eyer/dağ|Curved 3D saddle/hill") })
                ]
              })
            ]
          })
        ]
      }),
      W.jsxs("aside", {
        className: "panel socFlow",
        children: [
          W.jsx("h3", { children: G("1. Önce tahmin et|1. Predict first") }),
          W.jsx("p", {
            children: G(
              "Çapraz duran Mavi ve Mercan köşeleri, 0 gizli katmanlı (düz çizgi çizen) bir ağ ayırabilir mi?|Can a 0-hidden-layer network (straight plane only) separate the diagonal Cross XOR corners?"
            )
          }),
          W.jsx("div", {
            className: "line wrapLine",
            children: [
              "Evet, %90+ çözer|Yes, 90%+ easily",
              "Hayır, gizli katman gerekir|No, needs a hidden layer"
            ].map((lbl, idx) =>
              W.jsx(
                "button",
                {
                  type: "button",
                  className: predict === idx ? "accent" : "",
                  "aria-pressed": predict === idx,
                  onClick: () => setPredict(idx),
                  children: G(lbl)
                },
                idx
              )
            )
          }),
          W.jsx("h3", { children: G("2. Ağ mimarisini seç|2. Pick architecture") }),
          W.jsx("div", {
            className: "socFlow",
            children: archDefs.map((it, idx) =>
              W.jsxs(
                "button",
                {
                  type: "button",
                  className: "wide " + (archIdx === idx ? "activeTab" : ""),
                  "aria-pressed": archIdx === idx,
                  onClick: () => switchArch(idx),
                  children: [W.jsx(ri, {}), G(it.label)]
                },
                idx
              )
            )
          }),
          W.jsxs("button", {
            type: "button",
            className: "accent wide",
            onClick: trainCurrent,
            children: [W.jsx(ba, {}), G("100 adım eğit ve 3B yüzeyi izle|Train 100 epochs & watch 3D bend")]
          }),
          archIdx === 0 &&
            flatBest !== null &&
            W.jsx(q, {
              type: "warn",
              children: G(
                "0 gizli katman %50 civarında tıkandı! Çünkü düz bir kâğıt gibi bükülemiyor. Şimdi '1 gizli katman [2→6→1]' seçip tekrar eğit.|0 hidden layers stalled near 50% because a flat plane cannot bend! Now choose '1 hidden [2→6→1]' and retrain."
              )
            }),
          deepBest !== null &&
            deepBest >= 90 &&
            W.jsx(q, {
              type: "good",
              children: G(
                "Müthiş! Gizli nöronlar 3B karar yüzeyini bükerek çapraz köşeleri kusursuz ayırdı.|Awesome! Hidden neurons bent the 3D decision surface to separate the corners cleanly."
              )
            }),
          gf(s, 1) &&
            W.jsxs("button", {
              type: "button",
              className: "wide",
              onClick: () => go(2),
              children: [G("Geri yayılıma geç|Continue to Backprop"), W.jsx(F, {})]
            })
        ]
      })
    ]
  });
}

// Tab 2 · Geri yayılım (Core Mission 3: Step-by-step Forward + Backprop 3D Waves + LR Test)
function nnBackpropTab({ s, u, go }) {
  let NN = window.__KODERA_NN__;
  let data = NN.DATASETS.xor.data;
  let [net, setNet] = x.useState(() => NN.createNetwork([2, 4, 1], "tanh", 66));
  let [sampleIdx, setSampleIdx] = x.useState(0);
  let [lr, setLr] = x.useState(0.45);
  let [stage, setStage] = x.useState("idle"); // idle | forward | backprop
  let [report, setReport] = x.useState(null);
  let [sampleActs, setSampleActs] = x.useState(null);
  let [wave, setWave] = x.useState({ id: 0, kind: "forward" });
  let [bpCount, setBpCount] = x.useState(0);

  let sample = data[sampleIdx] || data[0];
  let liveFwd = NN.forward(net, sample.x1, sample.x2);

  function doForward() {
    let fwd = NN.forward(net, sample.x1, sample.x2);
    setSampleActs(fwd.acts);
    setStage("forward");
    setReport(null);
    setWave(w => ({ id: w.id + 1, kind: "forward" }));
  }

  function doBackprop() {
    let res = NN.inspectSampleBackprop(net, sample, lr);
    setNet(res.updatedNet);
    setSampleActs(res.afterFwd.acts);
    setReport(res);
    setStage("backprop");
    setWave(w => ({ id: w.id + 1, kind: "backprop" }));
    let nextCount = bpCount + 1;
    setBpCount(nextCount);
    let patch = { backpropSteps: (s.backpropSteps || 0) + 1 };
    if (nextCount >= 2) {
      patch.marks = { ...s.marks, 2: !0 };
    }
    u(patch, "nnBackprop", null, "loss " + res.lossBefore + "→" + res.lossAfter);
  }

  function pickNextSample() {
    let next = (sampleIdx + 5) % data.length;
    setSampleIdx(next);
    setStage("idle");
    setReport(null);
    setSampleActs(null);
  }

  return W.jsxs("div", {
    className: "two rlMainGrid",
    children: [
      W.jsxs("section", {
        className: "panel socFlow",
        children: [
          W.jsx(nn3DStage, {
            net: net,
            data: data,
            sampleIdx: sampleIdx,
            sampleActs: sampleActs,
            waveSignal: wave,
            badgeText:
              stage === "backprop"
                ? G("Geri yayılım dalgası!|Backprop wave!")
                : stage === "forward"
                ? G("İleri akış!|Forward wave!")
                : G("Örnek #|Sample #") + (sampleIdx + 1),
            onPointClick: idx => {
              setSampleIdx(idx);
              setStage("idle");
              setReport(null);
              setSampleActs(null);
            }
          }),
          W.jsxs("div", {
            className: "line wrapLine",
            children: [
              W.jsxs("button", {
                type: "button",
                className: stage === "forward" ? "activeTab" : "",
                onClick: doForward,
                children: [W.jsx(F, {}), G("1. İleri geçiş (Tahmin)|1. Forward pass")]
              }),
              W.jsxs("button", {
                type: "button",
                className: "accent",
                onClick: doBackprop,
                children: [W.jsx(N, {}), G("2. Geri yayılım (Düzelt)|2. Run Backprop")]
              }),
              W.jsxs("button", {
                type: "button",
                onClick: pickNextSample,
                children: [W.jsx(ys, {}), G("Başka nokta seç|Next sample")]
              }),
              W.jsx("button", {
                type: "button",
                onClick: () => {
                  setNet(NN.createNetwork([2, 4, 1], "tanh", 66));
                  setReport(null);
                  setStage("idle");
                },
                "aria-label": G("Ağı sıfırla|Reset network"),
                children: W.jsx(ao, {})
              })
            ]
          })
        ]
      }),
      W.jsxs("aside", {
        className: "panel socFlow",
        children: [
          W.jsxs("div", {
            className: "line spread",
            children: [
              W.jsx("h3", { children: G("Seçili örnek röntgeni|Selected sample X-ray") }),
              W.jsx("span", {
                className: "tag " + (sample.y === 1 ? "good" : "warn"),
                children: sample.y === 1 ? G("Gerçek: Mavi (1)|True: Cyan (1)") : G("Gerçek: Mercan (0)|True: Coral (0)")
              })
            ]
          }),
          W.jsxs("div", {
            className: "rlStatsRow",
            children: [
              W.jsxs("div", {
                className: "rlStatCard",
                children: [
                  W.jsx("small", { children: G("Koordinat|Input") }),
                  W.jsx("strong", { children: sample.x1.toFixed(2) + ", " + sample.x2.toFixed(2) }),
                  W.jsx("span", { children: "x₁ , x₂" })
                ]
              }),
              W.jsxs("div", {
                className: "rlStatCard",
                children: [
                  W.jsx("small", { children: G("Mavi olasılığı (ŷ)|Cyan prob (ŷ)") }),
                  W.jsx("strong", { children: "%" + Math.round(liveFwd.prob * 100) }),
                  W.jsx("span", {
                    children:
                      G("Hedef|Target") + ": %" + (sample.y === 1 ? "100" : "0")
                  })
                ]
              })
            ]
          }),
          W.jsx("h3", { children: G("Öğrenme hızı (η)|Learning rate (η)") }),
          W.jsx("div", {
            className: "line wrapLine",
            children: [
              ["Yavaş (0.08)|Slow (0.08)", 0.08],
              ["Dengeli (0.45)|Balanced (0.45)", 0.45],
              ["Agresif (1.80)|Aggressive (1.80)", 1.8]
            ].map(([lbl, val]) =>
              W.jsx(
                "button",
                {
                  type: "button",
                  className: lr === val ? "activeTab" : "",
                  "aria-pressed": lr === val,
                  onClick: () => setLr(val),
                  children: G(lbl)
                },
                val
              )
            )
          }),
          report
            ? W.jsxs("div", {
                className: "socFlow",
                children: [
                  W.jsxs(q, {
                    type: report.lossAfter < report.lossBefore ? "good" : "warn",
                    children: [
                      G("Kırmızı-altın hata dalgası geriye aktı!|Crimson-gold error wave flowed backward!"),
                      " ",
                      G("Tahmin|Prediction"),
                      ": %",
                      report.probBefore,
                      " → %",
                      report.probAfter,
                      " · ",
                      G("Kayıp|Loss"),
                      ": ",
                      report.lossBefore,
                      " → ",
                      report.lossAfter
                    ]
                  }),
                  W.jsx("small", { children: G("En çok güncellenen 3B sinapslar (Δw):|Most updated 3D synapses (Δw):") }),
                  W.jsx("div", {
                    className: "nnDeltaList",
                    children: report.topChanges.map((ch, idx) =>
                      W.jsxs(
                        "div",
                        {
                          className: "nnDeltaRow",
                          children: [
                            W.jsx("span", {
                              children:
                                G("Katman|Layer") + " " + (ch.layer + 1) + " · N" + (ch.from + 1) + "→N" + (ch.to + 1)
                            }),
                            W.jsx("b", {
                              className: ch.delta >= 0 ? "pos" : "neg",
                              children: ch.before + " → " + ch.after + " (" + (ch.delta >= 0 ? "+" : "") + ch.delta + ")"
                            })
                          ]
                        },
                        idx
                      )
                    )
                  })
                ]
              })
            : W.jsx(q, {
                children: G(
                  "Önce '1. İleri geçiş' ile mavi sinyal akışını gör; sonra '2. Geri yayılım'a basarak kırmızı-altın hata dalgasının ağırlıkları nasıl düzelttiğini izle.|First press '1. Forward pass' to watch the cyan pulse, then '2. Run Backprop' to watch the crimson-gold error wave fix weights."
                )
              }),
          W.jsx("div", {
            className: "line checkpoints",
            children: [
              [G("Geri yayılım adımı (2+)|Backprop steps (2+)"), bpCount >= 2]
            ].map(([lbl, ok], idx) => W.jsxs("span", { className: ok ? "done" : "", children: [ok && W.jsx(H, {}), lbl] }, idx))
          }),
          gf(s, 2) &&
            W.jsxs("button", {
              type: "button",
              className: "wide",
              onClick: () => go(3),
              children: [G("Aşırı öğrenmeye geç|Continue to Overfitting"), W.jsx(F, {})]
            })
        ]
      })
    ]
  });
}

// Tab 3 · Aşırı öğrenme (Core Mission 4: Overfitting Noisy Exam Trap + L2 / Simplicity Fix)
function nnOverfitTab({ s, u, go }) {
  let NN = window.__KODERA_NN__;
  let trainData = NN.DATASETS.noisy.data;
  let testData = NN.DATASETS.noisy.test;

  let [modelSize, setModelSize] = x.useState("huge"); // huge: [2,8,8,1], simple: [2,3,1], linear: [2,1]
  let [l2On, setL2On] = x.useState(!1);
  let [showTest, setShowTest] = x.useState(!0);
  let [net, setNet] = x.useState(() => NN.createNetwork([2, 8, 8, 1], "tanh", 55));
  let [wave, setWave] = x.useState({ id: 0, kind: "forward" });
  let [res, setRes] = x.useState(null);
  let [sawTrap, setSawTrap] = x.useState(!1);

  function sizesFor(key) {
    if (key === "linear") return [2, 1];
    if (key === "simple") return [2, 3, 1];
    return [2, 8, 8, 1];
  }

  function runExperiment(nextSize, nextL2) {
    let sizeKey = nextSize !== undefined ? nextSize : modelSize;
    let useL2 = nextL2 !== undefined ? nextL2 : l2On;
    let fresh = NN.createNetwork(sizesFor(sizeKey), "tanh", 55);
    let trained = NN.trainEpochs(fresh, trainData, 260, {
      lr: 0.1,
      l2: useL2 ? 0.05 : 0,
      testData: testData
    });
    setNet(trained.net);
    setRes(trained);
    setWave(w => ({ id: w.id + 1, kind: "backprop" }));

    let isOverfit = trained.train.acc - trained.test.acc >= 10;
    if (isOverfit) setSawTrap(!0);

    let solved = trained.test.acc >= 90;
    let patch = {
      epochs: (s.epochs || 0) + 260,
      testAcc: Math.max(s.testAcc || 0, trained.test.acc)
    };
    if (solved) {
      patch.overfitFixed = !0;
      patch.marks = { ...s.marks, 3: !0 };
    }
    u(patch, "nnOverfit", null, "train %" + trained.train.acc + " / test %" + trained.test.acc);
  }

  return W.jsxs("div", {
    className: "two rlMainGrid",
    children: [
      W.jsxs("section", {
        className: "panel socFlow",
        children: [
          W.jsx(nn3DStage, {
            net: net,
            data: trainData,
            testData: testData,
            showTest: showTest,
            waveSignal: wave,
            badgeText: res
              ? G("Eğitim|Train") + " %" + res.train.acc + " · " + G("Sınav|Test") + " %" + res.test.acc
              : G("Gürültülü sınav|Noisy exam")
          }),
          W.jsxs("div", {
            className: "rlLegend",
            children: [
              W.jsxs("span", { children: [W.jsx("i", { className: "rlDot dotCyan" }), G("Küreler: Eğitim verisi (8 gürültülü)|Spheres: Training (8 noisy)")] }),
              W.jsxs("span", { children: [W.jsx("i", { className: "rlDot dotGold" }), G("Elmaslar: Gizli sınav (Test)|Diamonds: Unseen Exam (Test)")] })
            ]
          }),
          res &&
            W.jsxs("div", {
              className: "rlStatsRow",
              children: [
                W.jsxs("div", {
                  className: "rlStatCard",
                  children: [
                    W.jsx("small", { children: G("Eğitim puanı|Training score") }),
                    W.jsx("strong", { children: "%" + res.train.acc }),
                    W.jsx("span", { children: G("Gürültü dahil|Includes outliers") })
                  ]
                }),
                W.jsxs("div", {
                  className: "rlStatCard",
                  children: [
                    W.jsx("small", { children: G("Görmediği sınav (Test)|Unseen Exam (Test)") }),
                    W.jsx("strong", { children: "%" + res.test.acc }),
                    W.jsx("span", { children: res.test.acc >= 90 ? G("Harika genelleme!|Great generalisation!") : G("Ezberleme tuzağı!|Overfitting trap!") })
                  ]
                })
              ]
            })
        ]
      }),
      W.jsxs("aside", {
        className: "panel socFlow",
        children: [
          W.jsx("h3", { children: G("Aşırı öğrenme laboratuvarı|Overfitting lab") }),
          W.jsx("p", {
            children: G(
              "Eğitim setinde 8 hatalı etiketli gürültü noktası gizli! Dev 8+8 ağ bu hataları ezberleyip 3B yüzeyi diken gibi büker, sınavda puan kaybeder.|8 mislabeled noisy points hide in training! A huge 8+8 net memorises them into spiky 3D cliffs and drops on the unseen exam."
            )
          }),
          W.jsx("div", {
            className: "line wrapLine",
            children: [
              ["huge", "Dev ağ (8+8)|Huge net (8+8)"],
              ["simple", "Sade ağ (3 nöron)|Simple net (3)"],
              ["linear", "Tek nöron (1)|Single neuron"]
            ].map(([key, lbl]) =>
              W.jsx(
                "button",
                {
                  type: "button",
                  className: modelSize === key ? "activeTab" : "",
                  "aria-pressed": modelSize === key,
                  onClick: () => setModelSize(key),
                  children: G(lbl)
                },
                key
              )
            )
          }),
          W.jsxs("label", {
            className: "rlToggle",
            children: [
              W.jsx("input", { type: "checkbox", checked: l2On, onChange: ev => setL2On(ev.target.checked) }),
              W.jsx("span", { children: G("L2 düzenlileştirme aç (ağırlıkları yumuşat)|Enable L2 regularization (smooth weights)") })
            ]
          }),
          W.jsxs("label", {
            className: "rlToggle",
            children: [
              W.jsx("input", { type: "checkbox", checked: showTest, onChange: ev => setShowTest(ev.target.checked) }),
              W.jsx("span", { children: G("Gizli sınav (Test) 3B elmaslarını göster|Show unseen Exam 3D diamonds") })
            ]
          }),
          W.jsxs("button", {
            type: "button",
            className: "accent wide",
            onClick: () => runExperiment(),
            children: [W.jsx(ba, {}), G("260 adım eğit ve sınav yap|Train 260 & run exam")]
          }),
          res &&
            W.jsx(q, {
              type: res.test.acc >= 90 ? "good" : "warn",
              children:
                res.test.acc >= 90
                  ? G(
                      "Tebrikler! 3B karar yüzeyi pürüzsüzleşti; ağ gürültüyü ezberlemedi ve görmediği sınavda %" +
                        res.test.acc +
                        " aldı.|Solved! The 3D surface smoothed out, ignored outliers and scored " +
                        res.test.acc +
                        "% on the unseen exam."
                    )
                  : G(
                      "Ezberleme tuzağı yakalandı! Eğitim %" +
                        res.train.acc +
                        " ama Sınav %" +
                        res.test.acc +
                        ". Şimdi ağı sadeleştir (3 nöron) veya L2 açıp yeniden eğit!|Overfitting caught! Train is " +
                        res.train.acc +
                        "% but Exam is only " +
                        res.test.acc +
                        "%. Simplify the net or enable L2 and retrain!"
                    )
            }),
          W.jsx(nnLossChart, {
            lossHistory: net.lossHistory,
            accHistory: net.accHistory,
            testAccHistory: net.testAccHistory
          }),
          gf(s, 3) &&
            W.jsxs("button", {
              type: "button",
              className: "wide",
              onClick: () => go(4),
              children: [G("Kendi verime geç|Continue to My data"), W.jsx(F, {})]
            })
        ]
      })
    ]
  });
}

// Tab 4 · Kendi verim (Extra Experiment 1: Paint 3D Data Points + Custom MLP Designer)
function nnSandboxTab({ s, u }) {
  let NN = window.__KODERA_NN__;
  let [points, setPoints] = x.useState(() => [
    { x1: -0.55, x2: -0.45, y: 0 },
    { x1: -0.35, x2: -0.62, y: 0 },
    { x1: 0.55, x2: 0.45, y: 0 },
    { x1: 0.42, x2: 0.62, y: 0 },
    { x1: -0.52, x2: 0.52, y: 1 },
    { x1: 0.52, x2: -0.52, y: 1 }
  ]);
  let [addedCount, setAddedCount] = x.useState(0);
  let [brush, setBrush] = x.useState(1); // 1: cyan, 0: coral
  let [layers, setLayers] = x.useState(1); // 0, 1, 2
  let [neurons, setNeurons] = x.useState(6);
  let [act, setAct] = x.useState("tanh");
  let [net, setNet] = x.useState(() => NN.createNetwork([2, 6, 1], "tanh", 88));
  let [wave, setWave] = x.useState({ id: 0, kind: "forward" });

  let evalNow = NN.evaluate(net, points);
  let hasCyan = points.some(p => p.y === 1);
  let hasCoral = points.some(p => p.y === 0);

  function buildSizes(lCount, nCount) {
    if (lCount === 0) return [2, 1];
    if (lCount === 1) return [2, nCount, 1];
    return [2, nCount, Math.max(3, nCount - 2), 1];
  }

  function rebuildNet(nextL, nextN, nextAct) {
    let lc = nextL !== undefined ? nextL : layers;
    let nc = nextN !== undefined ? nextN : neurons;
    let ac = nextAct !== undefined ? nextAct : act;
    setLayers(lc);
    setNeurons(nc);
    setAct(ac);
    setNet(NN.createNetwork(buildSizes(lc, nc), ac, 88));
  }

  function addPoint(x1, x2) {
    setPoints(prev => [...prev.slice(-59), { x1: x1, x2: x2, y: brush }]);
    setAddedCount(c => c + 1);
  }

  function trainCustom() {
    if (points.length < 4) return;
    let res = NN.trainEpochs(net, points, 90, { lr: 0.085 });
    setNet(res.net);
    setWave(w => ({ id: w.id + 1, kind: "backprop" }));
    let ok = addedCount >= 4 && hasCyan && hasCoral && res.train.acc >= 85;
    let patch = {
      epochs: (s.epochs || 0) + 90,
      customAcc: Math.max(s.customAcc || 0, res.train.acc)
    };
    if (ok) patch.marks = { ...s.marks, 4: !0 };
    u(patch, "nnCustom", null, points.length + " pts → %" + res.train.acc);
  }

  return W.jsxs("div", {
    className: "two rlMainGrid",
    children: [
      W.jsxs("section", {
        className: "panel socFlow",
        children: [
          W.jsxs("div", {
            className: "line wrapLine",
            children: [
              W.jsxs("button", {
                type: "button",
                className: brush === 1 ? "activeTab" : "",
                "aria-pressed": brush === 1,
                onClick: () => setBrush(1),
                children: [W.jsx("i", { className: "rlDot dotCyan" }), G("Mavi küre koy|Place Cyan")]
              }),
              W.jsxs("button", {
                type: "button",
                className: brush === 0 ? "activeTab" : "",
                "aria-pressed": brush === 0,
                onClick: () => setBrush(0),
                children: [W.jsx("i", { className: "rlDot dotCoral" }), G("Mercan küre koy|Place Coral")]
              }),
              W.jsx("button", {
                type: "button",
                onClick: () => setPoints(prev => prev.slice(0, -1)),
                disabled: !points.length,
                children: G("Geri al|Undo")
              }),
              W.jsx("button", {
                type: "button",
                onClick: () => {
                  setPoints([]);
                  setAddedCount(0);
                },
                children: G("Temizle|Clear")
              })
            ]
          }),
          W.jsx(nn3DStage, {
            net: net,
            data: points,
            waveSignal: wave,
            initialView: 2,
            paintMode: !0,
            badgeText: G("3B Editör|3D Painter") + " · " + points.length + " " + G("nokta|pts"),
            onTerrainClick: addPoint
          }),
          W.jsxs("div", {
            className: "line wrapLine",
            children: [
              W.jsxs("button", {
                type: "button",
                className: "accent",
                onClick: trainCustom,
                disabled: points.length < 4,
                children: [W.jsx(ba, {}), G("90 adım eğit|Train 90 epochs")]
              }),
              W.jsx("button", {
                type: "button",
                onClick: () => {
                  setPoints(NN.DATASETS.ring.data.slice(0, 24));
                  setAddedCount(c => Math.max(c, 4));
                },
                children: G("Halka şablonu|Ring preset")
              }),
              W.jsx("button", {
                type: "button",
                onClick: () => {
                  setPoints(NN.DATASETS.spiral.data.slice(0, 30));
                  setAddedCount(c => Math.max(c, 4));
                },
                children: G("Sarmal şablonu|Spiral preset")
              })
            ]
          })
        ]
      }),
      W.jsxs("aside", {
        className: "panel socFlow",
        children: [
          W.jsxs("div", {
            className: "line spread",
            children: [
              W.jsx("h3", { children: G("Özel beyin mimarin|Custom brain") }),
              W.jsx("span", {
                className: "tag " + (evalNow.acc >= 85 ? "good" : "warn"),
                children: "%" + evalNow.acc
              })
            ]
          }),
          W.jsx("small", { children: G("Gizli katman sayısı|Hidden layers") }),
          W.jsx("div", {
            className: "line wrapLine",
            children: [0, 1, 2].map(cnt =>
              W.jsx(
                "button",
                {
                  type: "button",
                  className: layers === cnt ? "activeTab" : "",
                  onClick: () => rebuildNet(cnt, neurons, act),
                  children: cnt + " " + G("katman|layers")
                },
                cnt
              )
            )
          }),
          layers > 0 &&
            W.jsx(bd, {
              label: "Katman başına nöron|Neurons per layer",
              value: neurons,
              min: 2,
              max: 8,
              step: 1,
              format: v => String(v),
              set: v => rebuildNet(layers, v, act)
            }),
          W.jsx("small", { children: G("Aktivasyon fonksiyonu|Activation") }),
          W.jsx("div", {
            className: "line wrapLine",
            children: ["tanh", "relu", "sigmoid"].map(fn =>
              W.jsx(
                "button",
                {
                  type: "button",
                  className: act === fn ? "activeTab" : "",
                  onClick: () => rebuildNet(layers, neurons, fn),
                  children: fn.toUpperCase()
                },
                fn
              )
            )
          }),
          W.jsx("div", {
            className: "line checkpoints",
            children: [
              [G("4+ özel nokta ekle|Add 4+ custom points") + " (" + addedCount + "/4)", addedCount >= 4],
              [G("İki sınıf da olsun|Both classes"), hasCyan && hasCoral],
              [G("%85+ doğruluk|85%+ accuracy"), evalNow.acc >= 85]
            ].map(([lbl, ok], idx) => W.jsxs("span", { className: ok ? "done" : "", children: [ok && W.jsx(H, {}), lbl] }, idx))
          }),
          W.jsx(nnLossChart, { lossHistory: net.lossHistory, accHistory: net.accHistory })
        ]
      })
    ]
  });
}

// Tab 5 · Ağ düellosu (Extra Experiment 2: Side-by-Side 3D Shallow vs Deep Neural Network Race)
function nnDuelTab({ s, u }) {
  let NN = window.__KODERA_NN__;
  let [dsKey, setDsKey] = x.useState("ring");
  let [netA, setNetA] = x.useState(() => NN.createNetwork([2, 1], "tanh", 33));
  let [netB, setNetB] = x.useState(() => NN.createNetwork([2, 6, 4, 1], "tanh", 33));
  let [resA, setResA] = x.useState(null);
  let [resB, setResB] = x.useState(null);
  let [wave, setWave] = x.useState({ id: 0, kind: "forward" });
  let [ans, setAns] = x.useState(-1);

  let data = NN.DATASETS[dsKey].data;

  function switchDs(key) {
    setDsKey(key);
    let deepSizes = key === "spiral" ? [2, 8, 6, 1] : [2, 6, 4, 1];
    setNetA(NN.createNetwork([2, 1], "tanh", key === "spiral" ? 44 : 33));
    setNetB(NN.createNetwork(deepSizes, "tanh", key === "spiral" ? 44 : 33));
    setResA(null);
    setResB(null);
  }

  function runDuel() {
    let epochs = dsKey === "spiral" ? 180 : 120;
    let lr = dsKey === "spiral" ? 0.07 : 0.085;
    let deepSizes = dsKey === "spiral" ? [2, 8, 6, 1] : [2, 6, 4, 1];
    let seed = dsKey === "spiral" ? 44 : 33;
    let a = NN.trainEpochs(NN.createNetwork([2, 1], "tanh", seed), data, epochs, { lr: lr });
    let b = NN.trainEpochs(NN.createNetwork(deepSizes, "tanh", seed), data, epochs, { lr: lr });
    setNetA(a.net);
    setNetB(b.net);
    setResA(a);
    setResB(b);
    setWave(w => ({ id: w.id + 1, kind: "backprop" }));
    u({ duelDone: !0, epochs: (s.epochs || 0) + epochs }, "nnDuel", null, "A:%" + a.train.acc + " vs B:%" + b.train.acc);
  }

  function pickAns(idx) {
    setAns(idx);
    if (resA && idx === 1) {
      u({ duelDone: !0, marks: { ...s.marks, 5: !0 } }, "nnDuel", null, "correct");
    }
  }

  return W.jsxs("div", {
    className: "socFlow",
    children: [
      W.jsxs("div", {
        className: "panel line spread wrapLine",
        children: [
          W.jsxs("div", {
            className: "line wrapLine",
            children: [
              W.jsx("b", { children: G("Yarış arenası|Duel dataset") }),
              ["ring", "spiral"].map(key =>
                W.jsx(
                  "button",
                  {
                    type: "button",
                    className: dsKey === key ? "activeTab" : "",
                    onClick: () => switchDs(key),
                    children: G(NN.DATASETS[key].name)
                  },
                  key
                )
              )
            ]
          }),
          W.jsxs("button", {
            type: "button",
            className: "accent",
            onClick: runDuel,
            children: [W.jsx(ba, {}), G("140 adım yarıştır|Race networks")]
          })
        ]
      }),
      W.jsxs("div", {
        className: "two",
        children: [
          W.jsxs("section", {
            className: "panel socFlow",
            children: [
              W.jsxs("div", {
                className: "line spread",
                children: [
                  W.jsx("h3", { children: G("Ağ A · Sığ [2→1]|Net A · Shallow [2→1]") }),
                  W.jsx("span", {
                    className: "tag warn",
                    children: resA ? "%" + resA.train.acc : G("Hazır|Ready")
                  })
                ]
              }),
              W.jsx(nn3DStage, {
                net: netA,
                data: data,
                waveSignal: wave,
                compact: !0,
                badgeText: G("Sığ|Shallow") + (resA ? " · %" + resA.train.acc : "")
              }),
              W.jsx(nnLossChart, { lossHistory: netA.lossHistory, accHistory: netA.accHistory })
            ]
          }),
          W.jsxs("section", {
            className: "panel socFlow",
            children: [
              W.jsxs("div", {
                className: "line spread",
                children: [
                  W.jsx("h3", {
                    children:
                      dsKey === "spiral"
                        ? G("Ağ B · Derin [2→8→6→1]|Net B · Deep [2→8→6→1]")
                        : G("Ağ B · Derin [2→6→4→1]|Net B · Deep [2→6→4→1]")
                  }),
                  W.jsx("span", {
                    className: "tag good",
                    children: resB ? "%" + resB.train.acc : G("Hazır|Ready")
                  })
                ]
              }),
              W.jsx(nn3DStage, {
                net: netB,
                data: data,
                waveSignal: wave,
                compact: !0,
                badgeText: G("Derin|Deep") + (resB ? " · %" + resB.train.acc : "")
              }),
              W.jsx(nnLossChart, { lossHistory: netB.lossHistory, accHistory: netB.accHistory })
            ]
          })
        ]
      }),
      resA &&
        resB &&
        W.jsxs("section", {
          className: "panel socFlow",
          children: [
            W.jsx("h3", { children: G("Düello yorumu|Duel reflection") }),
            W.jsx("p", {
              children: G(
                "Aynı veri setinde Ağ B'nin 3B karar yüzeyini halka/sarmal şekline büküp neredeyse %100 yapmasını sağlayan temel fark nedir?|What let Net B bend its 3D decision surface around the ring/spiral to reach nearly 100%?"
              )
            }),
            W.jsx("div", {
              className: "line wrapLine",
              children: [
                "Yalnızca daha parlak renk kullanması|Only using brighter colours",
                "Gizli katmanların basit özellikleri birleştirip doğrusal olmayan 3B eğriler oluşturması|Hidden layers combining features into nonlinear 3D curves",
                "Veri noktalarının yarısını silmesi|Deleting half the data points"
              ].map((lbl, idx) =>
                W.jsx(
                  "button",
                  {
                    type: "button",
                    className: ans === idx ? (idx === 1 ? "accent" : "activeTab") : "",
                    onClick: () => pickAns(idx),
                    children: G(lbl)
                  },
                  idx
                )
              )
            }),
            ans >= 0 &&
              W.jsx(q, {
                type: ans === 1 ? "good" : "warn",
                children:
                  ans === 1
                    ? G(
                        "Doğru! Derin katmanlar adım adım bükümlü karar sınırları inşa ederek karmaşık örüntüleri çözer.|Correct! Deep layers build curved decision boundaries step by step to solve complex patterns."
                      )
                    : G(
                        "İki 3B yüzeyi karşılaştır: Sığ ağ düz eğim kalırken, derin ağın gizli katmanları yüzeyi kubbe/sarmal gibi büktü.|Compare the two 3D surfaces: the shallow net stays flat while deep hidden layers curve into a dome/spiral."
                      )
              })
          ]
        })
    ]
  });
}

function nnScene({ s: e, u: t, k: n, go: r, openJournal: i }) {
  let Tab = [nnFirstTab, nnLayersTab, nnBackpropTab, nnOverfitTab, nnSandboxTab, nnDuelTab][n] || nnFirstTab;
  let nnTabIcons = [B, ri, D, mc, ua, vr];
  return W.jsxs("div", {
    className: "social socFlow rlLab nnLab",
    children: [
      W.jsx("div", {
        className: "modeNav socialModes",
        role: "group",
        "aria-label": G("Yapay sinir ağı deneyleri|Neural network experiments"),
        children: af[5].map((lbl, idx) => {
          let Icon = nnTabIcons[idx] || B;
          return W.jsxs(
            "button",
            {
              type: "button",
              "aria-pressed": idx === n,
              onClick: () => r(idx),
              children: [W.jsx(Icon, {}), G(lbl), gf(e, idx) && W.jsx(H, { className: "markOk" })]
            },
            idx
          );
        })
      }),
      W.jsx(Tab, { s: e, u: t, go: r }, n),
      W.jsxs("div", {
        className: "line panel socialFooter",
        children: [
          W.jsx("span", { className: "socLogo", children: W.jsx(B, {}) }),
          W.jsx("small", {
            className: "growFlex",
            children: G(
              "Gerçek çok katmanlı sinir ağı (MLP + Geri Yayılım + Adam) tarayıcıda çevrim dışı çalışır.|Real Multi-Layer Perceptron (Backpropagation + Adam) runs 100% offline in the browser."
            )
          }),
          W.jsxs("button", { type: "button", onClick: i, children: [W.jsx(z, {}), G("Gözlem yaz|Record an observation")] }),
          gf(e, n) &&
            n < 5 &&
            W.jsxs("button", {
              type: "button",
              className: "accent",
              onClick: () => r(n + 1),
              children: [G(af[5][n + 1]), W.jsx(F, {})]
            })
        ]
      })
    ]
  });
}
