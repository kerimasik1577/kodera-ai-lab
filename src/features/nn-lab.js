/*
 * Kodera AI Lab — Lab 6 UI: Yapay Beyin Stüdyosu (Neural Network & Deep Learning 3D Studio)
 * Kid-friendly (grades 5-8 / ages 10-14) 6-tab interactive 3D WebGL experience:
 *   - Hero-scale 60/40 3D layout + one-click full-width "Büyüt" (Expand) theater mode
 *   - Live 3D floating callouts (1. Girdi · 2. Gizli Beyin · Karar · 3B Karar Tepesi)
 *   - Plain-Turkish visual analogies & live "Ne görüyorsun?" story bar under every 3D scene
 */

function nnLossChart({ lossHistory = [], accHistory = [], testAccHistory = [] }) {
  if (!lossHistory.length) {
    return W.jsx("div", {
      className: "rlChartEmpty",
      children: G("Eğit düğmesine basınca hata grafiği (kayıp) burada canlı düşmeye başlar.|Press Train to watch the error (loss) curve drop live here.")
    });
  }
  let w = 320;
  let h = 100;
  let pad = 10;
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
        "aria-label": G("Hata eğrisi grafiği|Error curve chart"),
        children: [
          W.jsx("line", { x1: pad, y1: h - pad, x2: w - pad, y2: h - pad, stroke: "var(--line)", strokeDasharray: "4 4" }),
          W.jsx("polyline", {
            fill: "none",
            stroke: "var(--ac)",
            strokeWidth: "2.8",
            strokeLinecap: "round",
            strokeLinejoin: "round",
            points: lossPts
          }),
          testPts &&
            W.jsx("polyline", {
              fill: "none",
              stroke: "#10b981",
              strokeWidth: "2.3",
              strokeDasharray: "5 3",
              points: testPts
            })
        ]
      }),
      W.jsxs("div", {
        className: "rlChartMeta",
        children: [
          W.jsxs("span", { children: [G("Başlangıç hatası|Start error"), ": ", firstLoss.toFixed(2)] }),
          W.jsxs("span", { children: [G("Şu anki hata|Current error"), ": ", lastLoss.toFixed(2)] }),
          lastTest !== null
            ? W.jsxs("span", { children: [G("Sınav|Exam"), ": %", lastTest] })
            : W.jsxs("span", { children: [G("Doğru tahmin|Accuracy"), ": %", lastAcc] })
        ]
      })
    ]
  });
}

function nnVisualGuide() {
  if(k7FlatView())return W.jsx("small",{children:G("1 = mavi, 0 = mercan. Sarı halka yanlış tahmini gösterir.|1 = blue, 0 = coral. Yellow rings mark incorrect predictions.")});
  return W.jsxs("div", {
    className: "nnSynGuide",
    children: [
      W.jsxs("span", { children: [W.jsx("i", { className: "rlDot dotCyan" }), G("Mavi tepe / bağ = Mavi sınıf (+)|Cyan hill / link = Cyan (+)")] }),
      W.jsxs("span", { children: [W.jsx("i", { className: "rlDot dotCoral" }), G("Mercan vadi / bağ = Mercan sınıf (−)|Coral valley / link = Coral (−)")] }),
      W.jsxs("span", { children: [W.jsx("i", { className: "rlDot dotGold" }), G("Sarı halka = Hatalı tahmin|Yellow ring = Wrong guess")] })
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
  let [sessionSteps, setSessionSteps] = x.useState(0);
  let [viewChanged, setViewChanged] = x.useState(!1);
  let [expanded, setExpanded] = x.useState(!1);

  let evalNow = NN.evaluate(net, data);
  let initCorrect = x.useMemo(() => {
    let m = NN.createNetwork([2, 1], "tanh", 15);
    m.layers[0].W[0][0] = -0.35;
    m.layers[0].W[0][1] = 0.25;
    m.layers[0].b[0] = 0.1;
    return NN.evaluate(m, data).correct;
  }, []);
  typeof k9UseLive === "function" && k9UseLive("brain", 0, {
    epochs: net.epoch,
    sessionSteps: sessionSteps,
    acc: evalNow.acc,
    correct: evalNow.correct,
    total: evalNow.total,
    initCorrect: initCorrect,
    touched: touched
  });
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
      u({ firstDone: !0, bestAcc: Math.max(s.bestAcc || 0, ev.acc) }, "nnFirst", 0, ev.acc + "%");
    }
  }

  function runTrain(steps) {
    let res = NN.trainEpochs(net, data, steps, { lr: 0.12 });
    setNet(res.net);
    setTouched(!0);
    setSessionSteps(c => c + steps);
    setWave(w => ({ id: w.id + 1, kind: "backprop" }));
    let patch = {
      epochs: (s.epochs || 0) + steps,
      bestAcc: Math.max(s.bestAcc || 0, res.train.acc)
    };
    let ok = res.train.acc >= 90;
    if (ok) patch.firstDone = !0;
    u(patch, "nnTrain", ok ? 0 : null, steps + " ep → %" + res.train.acc);
  }

  function resetNeuron() {
    let m = NN.createNetwork([2, 1], "tanh", 15);
    m.layers[0].W[0][0] = -0.35;
    m.layers[0].W[0][1] = 0.25;
    m.layers[0].b[0] = 0.1;
    setNet(m);
    setTouched(!1);
    setSessionSteps(0);
  }

  let story =
    evalNow.acc >= 90
      ? "Süper! Beyaz çizgi iki grubu tam ortadan ayırdı: Mavi toplar mavi tepede, mercan toplar mercan vadide!|Awesome! The white river splits both groups cleanly: cyan spheres on the blue hill, coral in the valley!"
      : "Amaç: Mavi topları mavi tepenin üstüne, mercan topları mercan vadiye geçir. Kaydırıcıları oyna ya da '+30 adım eğit'e bas!|Goal: Put cyan spheres on the blue hill and coral spheres in the valley. Move the sliders or press '+30 epochs'!";

  return W.jsxs("div", {
    className: "nnMainGrid" + (expanded ? " expanded" : ""),
    children: [
      W.jsxs("section", {
        className: "panel socFlow",
        children: [
          W.jsx(nn3DStage, {
            net: net,
            data: data,
            waveSignal: wave,
            expanded: expanded,
            onToggleExpand: () => setExpanded(v => !v),
            badgeText: G("Tek nöron|1 neuron") + " · %" + evalNow.acc,
            storyText: story,
            onViewChange: () => setViewChanged(!0)
          }),
          W.jsx(nnVisualGuide, {}),
          W.jsxs("div", {
            className: "line wrapLine",
            children: [
              W.jsxs("button", {
                type: "button",
                className: "accent",
                onClick: () => runTrain(30),
                children: [W.jsx(Sa, {}), G("+30 adım eğit|Train +30 steps")]
              }),
              W.jsxs("button", {
                type: "button",
                onClick: () => runTrain(10),
                children: [W.jsx(ba, {}), G("+10 adım|+10 steps")]
              }),
              W.jsx("button", {
                type: "button",
                onClick: resetNeuron,
                title: G("Sıfırla|Reset"),
                "aria-label": G("Nöronu sıfırla|Reset neuron"),
                children: W.jsx(ao, {})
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
                  W.jsx("h3", { children: G("Tek nöron kumandası|Single neuron controls") }),
                  W.jsx("span", {
                    className: "tag " + (evalNow.acc >= 90 ? "good" : "warn"),
                    children: G("Doğru|Accuracy") + ": %" + evalNow.acc
                  })
                ]
              }),
              W.jsx(bd, {
                label: "Sağa–Sola Eğim (w₁)|Left–Right Tilt (w₁)",
                value: +w1.toFixed(2),
                min: -4,
                max: 4,
                step: 0.1,
                format: v => Number(v).toFixed(2),
                set: v => updateManual(v, w2, bias)
              }),
              W.jsx(bd, {
                label: "Öne–Arkaya Eğim (w₂)|Front–Back Tilt (w₂)",
                value: +w2.toFixed(2),
                min: -4,
                max: 4,
                step: 0.1,
                format: v => Number(v).toFixed(2),
                set: v => updateManual(w1, v, bias)
              }),
              W.jsx(bd, {
                label: "Tepe Yüksekliği (eşik b)|Hill Height (bias b)",
                value: +bias.toFixed(2),
                min: -3,
                max: 3,
                step: 0.1,
                format: v => Number(v).toFixed(2),
                set: v => updateManual(w1, w2, v)
              }),
              W.jsxs("div", {
                className: "nnFormulaBox",
                children: [
                  W.jsx("small", { children: G("Nöronun yaptığı hesap (kalın bağ = büyük sayı)|How this neuron decides (thick link = big weight)") }),
                  W.jsx("code", {
                    children:
                      "Puan = (" +
                      w1.toFixed(2) +
                      ")×x₁ + (" +
                      w2.toFixed(2) +
                      ")×x₂ + (" +
                      bias.toFixed(2) +
                      ")"
                  })
                ]
              }),
              W.jsx("h3", { children: G("Hata grafiği (aşağı inmesi iyi!)|Error chart (lower is better!)") }),
              W.jsx(nnLossChart, { lossHistory: net.lossHistory, accHistory: net.accHistory })
            ]
          }),
          W.jsxs("div", {
            className: "panel socFlow",
            children: [
              W.jsxs("div", {
                className: "line",
                children: [W.jsx(oc, { className: "acSvg" }), W.jsx("h3", { children: G("Görev kontrolü|Mission checklist") })]
              }),
              W.jsx("div", {
                className: "line checkpoints",
                children: [
                  [G("Tepeyi eğ veya eğit|Tilt or train"), touched || net.epoch > 0],
                  [G("%90+ doğru ayır|90%+ correct"), evalNow.acc >= 90],
                  ...(k7FlatView()?[]:[[G("3B görünüm değiştir|Try 3D views"), viewChanged]])
                ].map(([lbl, ok], idx) => W.jsxs("span", { className: ok ? "done" : "", children: [ok && W.jsx(H, {}), lbl] }, idx))
              }),
              gf(s, 0) &&
                W.jsxs("button", {
                  type: "button",
                  className: "wide accent",
                  onClick: () => go(1),
                  children: [G("Sonraki: Gizli katman|Next: Hidden layer"), W.jsx(F, {})]
                })
            ]
          })
        ]
      })
    ]
  });
}

// Tab 1 · Gizli katman (Core Mission 2: Flat Ruler vs Flexible 3D Clay!)
function nnLayersTab({ s, u, go }) {
  let NN = window.__KODERA_NN__;
  let [dsKey, setDsKey] = x.useState("xor");
  let [predict, setPredict] = x.useState(null);
  let [archIdx, setArchIdx] = x.useState(0);
  let [expanded, setExpanded] = x.useState(!1);

  let archDefs = [
    { label: "0 gizli katman (Düz cetvel) [2→1]|0 hidden (Flat ruler) [2→1]", sizes: [2, 1] },
    { label: "1 gizli katman (6 nöron) [2→6→1]|1 hidden (6 neurons) [2→6→1]", sizes: [2, 6, 1] },
    { label: "2 gizli katman (Derin beyin) [2→6→4→1]|2 hidden (Deep brain) [2→6→4→1]", sizes: [2, 6, 4, 1] }
  ];

  let [net, setNet] = x.useState(() => NN.createNetwork([2, 1], "tanh", 22));
  let [wave, setWave] = x.useState({ id: 0, kind: "forward" });
  let [flatBest, setFlatBest] = x.useState(null);
  let [deepBest, setDeepBest] = x.useState(null);

  let data = NN.DATASETS[dsKey].data;
  let evalNow = NN.evaluate(net, data);
  typeof k9UseLive === "function" && k9UseLive("brain", 1, {
    predicted: predict !== null,
    archIdx: archIdx,
    flatBest: flatBest,
    deepBest: deepBest,
    acc: evalNow.acc
  });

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

    if (archIdx === 0) {
      setFlatBest(res.train.acc);
    } else {
      setDeepBest(prev => Math.max(prev || 0, res.train.acc));
    }

    let patch = {
      epochs: (s.epochs || 0) + epochs,
      bestAcc: Math.max(s.bestAcc || 0, res.train.acc)
    };
    let ok = archIdx > 0 && res.train.acc >= 90;
    if (ok) patch.layersDone = !0;
    if(archIdx>0)k9Check(s,1,ok);
    u(patch, "nnLayers", ok ? 1 : null, archDefs[archIdx].sizes.join("-") + " → %" + res.train.acc);
  }

  let story =
    archIdx === 0
      ? "0 gizli katman sert ve düz bir tahta gibidir — çapraz köşeleri ayırmak için bükülemez!|0 hidden layers act like a stiff flat board — it cannot bend around opposite corners!"
      : evalNow.acc >= 90
      ? "İşte gizli katmanın gücü! 3B karar yüzeyi bükülüp çapraz köşeleri %" + evalNow.acc + " doğrulukla ayırdı!|That’s the power of hidden neurons! The 3D surface bent like clay to split the corners at " + evalNow.acc + "%!"
      : "Şimdi '100 adım eğit'e bas ve gizli nöronların 3B yüzeyi nasıl büktüğünü canlı izle!|Now press 'Train 100 steps' and watch the hidden neurons bend the 3D hill live!";

  return W.jsxs("div", {
    className: "nnMainGrid" + (expanded ? " expanded" : ""),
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
            expanded: expanded,
            onToggleExpand: () => setExpanded(v => !v),
            badgeText: "[" + net.sizes.join("→") + "] · %" + evalNow.acc,
            storyText: story
          }),
          W.jsxs("div", {
            className: "rlStatsRow",
            children: [
              W.jsxs("div", {
                className: "rlStatCard",
                children: [
                  W.jsx("small", { children: G("0 gizli katman (Düz tahta)|0 hidden (Flat board)") }),
                  W.jsx("strong", { children: flatBest !== null ? "%" + flatBest : "—" }),
                  W.jsx("span", { children: G("Bükülemez, %50'de kalır|Cannot bend, stalls at 50%") })
                ]
              }),
              W.jsxs("div", {
                className: "rlStatCard",
                children: [
                  W.jsx("small", { children: G("Gizli katmanlı (Esnek hamur)|Hidden layer (Flexible clay)") }),
                  W.jsx("strong", { children: deepBest !== null ? "%" + deepBest : "—" }),
                  W.jsx("span", { children: G("3B tepe bükülür ve çözer!|3D hill bends & solves!") })
                ]
              })
            ]
          })
        ]
      }),
      W.jsxs("aside", {
        className: "panel socFlow",
        children: [
          W.jsx("h3", { children: G("1. Önce tahmin et|1. Make a guess") }),
          W.jsx("p", {
            children: G(
              "Tek bir düz cetvel çizerek çapraz duran Mavi ve Mercan köşeleri ayırabilir misin?|Can you separate opposite Cyan and Coral corners using only one straight ruler line?"
            )
          }),
          W.jsx("div", {
            className: "line wrapLine",
            "data-k9-group": "nn-layers-predict",
            children: [
              "Evet, tek çizgi yeter|Yes, one line works",
              "Hayır, yüzeyin bükülmesi gerek|No, surface must bend"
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
          W.jsx("h3", { children: G("2. Beyin gücünü seç|2. Pick brain depth") }),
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
            children: [W.jsx(ba, {}), G("100 adım eğit ve 3B bükülmeyi izle|Train 100 steps & watch 3D bend")]
          }),
          archIdx === 0 &&
            flatBest !== null &&
            W.jsx(q, {
              type: "warn",
              children: G(
                "Gördün mü? Düz yüzey %50'de tıkandı! Şimdi '1 gizli katman (6 nöron)' seçeneğine tıklayıp tekrar eğit.|See? A flat board gets stuck at 50%! Now pick '1 hidden (6 neurons)' and train again."
              )
            }),
          deepBest !== null &&
            deepBest >= 90 &&
            W.jsx(q, {
              type: "good",
              children: G(
                "Harika! Gizli katman sayesinde 3B yüzey bükülerek tüm çapraz köşeleri ayırdı.|Awesome! Hidden neurons bent the 3D surface to cleanly separate all corners."
              )
            }),
          gf(s, 1) &&
            W.jsxs("button", {
              type: "button",
              className: "wide",
              onClick: () => go(2),
              children: [G("Sonraki: Geri yayılım|Next: Backprop"), W.jsx(F, {})]
            })
        ]
      })
    ]
  });
}

// Tab 2 · Geri yayılım (Core Mission 3: Step-by-step Blue Forward Wave & Red-Gold Fix Wave)
function nnBackpropTab({ s, u, go }) {
  let NN = window.__KODERA_NN__;
  let data = NN.DATASETS.xor.data;
  let [net, setNet] = x.useState(() => NN.createNetwork([2, 4, 1], "tanh", 66));
  let [sampleIdx, setSampleIdx] = x.useState(0);
  let [lr, setLr] = x.useState(0.45);
  let [stage, setStage] = x.useState("idle");
  let [report, setReport] = x.useState(null);
  let [sampleActs, setSampleActs] = x.useState(null);
  let [wave, setWave] = x.useState({ id: 0, kind: "forward" });
  let [bpCount, setBpCount] = x.useState(0);
  let [expanded, setExpanded] = x.useState(!1);

  let sample = data[sampleIdx] || data[0];
  let liveFwd = NN.forward(net, sample.x1, sample.x2);
  typeof k9UseLive === "function" && k9UseLive("brain", 2, {
    stage: stage,
    bpCount: bpCount,
    lossBefore: report ? report.lossBefore : null,
    lossAfter: report ? report.lossAfter : null,
    probBefore: report ? report.probBefore : null,
    probAfter: report ? report.probAfter : null
  });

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
    u(patch, "nnBackprop", nextCount >= 2 ? 2 : null, "loss " + res.lossBefore + "→" + res.lossAfter);
  }

  function pickNextSample() {
    let next = (sampleIdx + 5) % data.length;
    setSampleIdx(next);
    setStage("idle");
    setReport(null);
    setSampleActs(null);
  }

  let story =
    stage === "backprop"
      ? "Kırmızı-altın dalga geriye aktı! Beyin hatasını fark etti ve en çok sorumlu 3B bağların kalınlığını düzeltti!|The crimson-gold wave flowed backward! The brain spotted its mistake and adjusted the responsible 3D links!"
      : stage === "forward"
      ? "Parlak mavi ışık girdiden çıktıya doğru aktı ve beyin tahminini yaptı! Şimdi '2. Hatayı düzelt'e bas.|Bright cyan light traveled from input to output to make a guess! Now click '2. Fix error (Backprop)'."
      : "Altın ışınla işaretli topa bak: 1. İleri geçişte mavi tahmin ışığını, 2. Geri yayılımda kırmızı düzeltme dalgasını izle!|Look at the gold-lit sphere: watch the cyan prediction wave in step 1, then the red correction wave in step 2!";

  return W.jsxs("div", {
    className: "nnMainGrid" + (expanded ? " expanded" : ""),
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
            expanded: expanded,
            onToggleExpand: () => setExpanded(v => !v),
            badgeText:
              stage === "backprop"
                ? G("Kırmızı düzeltme dalgası!|Red fix wave!")
                : stage === "forward"
                ? G("Mavi tahmin akışı!|Blue forward flow!")
                : G("Seçili top #|Selected #") + (sampleIdx + 1),
            storyText: story,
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
                children: [W.jsx(F, {}), G("1. İleri geçiş (Tahmin et)|1. Forward (Guess)")]
              }),
              W.jsxs("button", {
                type: "button",
                className: "accent",
                onClick: doBackprop,
                children: [W.jsx(N, {}), G("2. Geri yayılım (Hatayı düzelt)|2. Backprop (Fix error)")]
              }),
              W.jsxs("button", {
                type: "button",
                onClick: pickNextSample,
                children: [W.jsx(ys, {}), G("Başka top seç|Next sphere")]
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
              W.jsx("h3", { children: G("Altın topun karne kartı|Selected sphere card") }),
              W.jsx("span", {
                className: "tag " + (sample.y === 1 ? "good" : "warn"),
                children: sample.y === 1 ? G("Gerçek: Mavi top|True: Cyan") : G("Gerçek: Mercan top|True: Coral")
              })
            ]
          }),
          W.jsxs("div", {
            className: "rlStatsRow",
            children: [
              W.jsxs("div", {
                className: "rlStatCard",
                children: [
                  W.jsx("small", { children: G("Beynin tahmini|Brain guess") }),
                  W.jsx("strong", { children: "%" + Math.round(liveFwd.prob * 100) + " " + G("Mavi|Cyan") }),
                  W.jsx("span", { children: G("Hedef|Goal") + ": %" + (sample.y === 1 ? "100" : "0") })
                ]
              }),
              W.jsxs("div", {
                className: "rlStatCard",
                children: [
                  W.jsx("small", { children: G("Topun yeri|Position") }),
                  W.jsx("strong", { children: sample.x1.toFixed(1) + " , " + sample.x2.toFixed(1) }),
                  W.jsx("span", { children: "x₁ , x₂" })
                ]
              })
            ]
          }),
          W.jsx("h3", { children: G("Düzeltme adımı büyüklüğü (η)|Step size (η)") }),
          W.jsx("div", {
            className: "line wrapLine",
            children: [
              ["Küçük adım (0.08)|Small (0.08)", 0.08],
              ["İdeal adım (0.45)|Balanced (0.45)", 0.45],
              ["Dev adım (1.80)|Huge (1.80)", 1.8]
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
                      G("Beyin öğrendi!|Brain improved!"),
                      " ",
                      G("Tahmin|Guess"),
                      ": %",
                      report.probBefore,
                      " → %",
                      report.probAfter,
                      " · ",
                      G("Hata|Error"),
                      ": ",
                      report.lossBefore,
                      " → ",
                      report.lossAfter
                    ]
                  }),
                  W.jsx("small", { children: G("En çok değişen 3B sinaps bağları (Δw):|Most updated 3D synapse links (Δw):") }),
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
                  "Yapay beyin hatasını nasıl düzeltir? Önce '1. İleri geçiş'e, sonra '2. Geri yayılım'a bas ve 3B ışık dalgalarını izle!|How does an AI brain fix mistakes? Click '1. Forward', then '2. Backprop' and watch the 3D light waves!"
                )
              }),
          W.jsx("div", {
            className: "line checkpoints",
            children: [
              [G("En az 2 kez geri yayılım uygula|Run backprop 2+ times") + " (" + Math.min(2, bpCount) + "/2)", bpCount >= 2]
            ].map(([lbl, ok], idx) => W.jsxs("span", { className: ok ? "done" : "", children: [ok && W.jsx(H, {}), lbl] }, idx))
          }),
          gf(s, 2) &&
            W.jsxs("button", {
              type: "button",
              className: "wide",
              onClick: () => go(3),
              children: [G("Sonraki: Aşırı öğrenme|Next: Overfitting"), W.jsx(F, {})]
            })
        ]
      })
    ]
  });
}

// Tab 3 · Aşırı öğrenme (Core Mission 4: Memorizer vs True Learner!)
function nnOverfitTab({ s, u, go }) {
  let NN = window.__KODERA_NN__;
  let trainData = NN.DATASETS.noisy.data;
  let testData = NN.DATASETS.noisy.test;

  let [modelSize, setModelSize] = x.useState("huge");
  let [l2On, setL2On] = x.useState(!1);
  let [showTest, setShowTest] = x.useState(!0);
  let [net, setNet] = x.useState(() => NN.createNetwork([2, 8, 8, 1], "tanh", 55));
  let [wave, setWave] = x.useState({ id: 0, kind: "forward" });
  let [res, setRes] = x.useState(null);
  let [seenModes, setSeenModes] = x.useState(() => new Set());
  let [sawGap, setSawGap] = x.useState(!1);
  let [expanded, setExpanded] = x.useState(!1);
  typeof k9UseLive === "function" && k9UseLive("brain", 3, {
    modelSize: modelSize,
    l2On: l2On,
    seenCount: seenModes.size,
    lastTrainAcc: res ? res.train.acc : null,
    lastTestAcc: res ? res.test.acc : null,
    testCorrect: res ? res.test.correct : null,
    testTotal: res ? res.test.total : null
  });

  function sizesFor(key) {
    if (key === "linear") return [2, 1];
    if (key === "simple") return [2, 3, 1];
    return [2, 8, 8, 1];
  }

  function runExperiment() {
    let fresh = NN.createNetwork(sizesFor(modelSize), "tanh", 55);
    let trained = NN.trainEpochs(fresh, trainData, 260, {
      lr: 0.1,
      l2: l2On ? 0.05 : 0,
      testData: testData
    });
    setNet(trained.net);
    setRes(trained);
    setWave(w => ({ id: w.id + 1, kind: "backprop" }));

    let cfgKey = modelSize + (l2On ? "_l2" : "_raw");
    let nextSeen = new Set(seenModes);
    nextSeen.add(cfgKey);
    setSeenModes(nextSeen);
    let hasGap = trained.train.acc - trained.test.acc >= 10 || trained.test.acc < 90;
    let nextSawGap = sawGap || hasGap;
    setSawGap(nextSawGap);

    let solved = trained.test.acc >= 90 && (nextSeen.size >= 2 || nextSawGap);
    let patch = {
      epochs: (s.epochs || 0) + 260,
      testAcc: Math.max(s.testAcc || 0, trained.test.acc)
    };
    if (solved) patch.overfitFixed = !0;
    if(nextSeen.size>1)k9Check(s,3,solved);
    u(patch, "nnOverfit", solved ? 3 : null, "train %" + trained.train.acc + " / test %" + trained.test.acc);
  }

  let story = !res
    ? "Küreler çalışma verisi (8 tanesi hatalı etiketli!), elmaslar ise görmediği gerçek sınav! Önce Dev beyin (8+8) ile eğitip iki puanı karşılaştır.|Spheres are study data (8 mislabeled!), diamonds are the unseen exam! Train Huge (8+8) first and compare both scores."
    : res.test.acc >= 90 && seenModes.size >= 2
    ? "Süper! 3B tepe pürüzsüzleşti — beyin hatalı noktaları ezberlemek yerine ana deseni öğrendi ve sınavda " +
      res.test.correct + "/" + res.test.total + " (%" + res.test.acc + ") aldı!|Awesome! The 3D hill smoothed out and scored " +
      res.test.correct + "/" + res.test.total + " (" + res.test.acc + "%) on unseen exam diamonds!"
    : res.test.acc >= 90
    ? "Güzel test puanı (%" + res.test.acc + ")! Karşılaştırmak için bir de Dev beyin (8+8, L2 kapalı) ile dene ve aşırı öğrenme farkını gözlemle.|Strong test score (" + res.test.acc + "%)! Also test Huge (8+8, L2 off) to compare the overfitting gap."
    : "Aşırı öğrenme yakalandı! Çalışma verisinde " +
      res.train.correct + "/" + res.train.total + " (%" + res.train.acc + ") alırken gerçek sınav elmaslarında " +
      res.test.correct + "/" + res.test.total + " (%" + res.test.acc + ")'e düştü!|Overfitting caught! Scored " +
      res.train.correct + "/" + res.train.total + " (" + res.train.acc + "%) on study data, yet dropped to " +
      res.test.correct + "/" + res.test.total + " (" + res.test.acc + "%) on the real exam!";

  return W.jsxs("div", {
    className: "nnMainGrid" + (expanded ? " expanded" : ""),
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
            expanded: expanded,
            onToggleExpand: () => setExpanded(v => !v),
            badgeText: res
              ? G("Çalışma|Study") + " %" + res.train.acc + " · " + G("Sınav|Exam") + " %" + res.test.acc
              : G("Ezberci vs Anlayan|Memoriser vs Learner"),
            storyText: story
          }),
          W.jsxs("div", {
            className: "nnSynGuide",
            children: [
              W.jsxs("span", { children: [W.jsx("i", { className: "rlDot dotCyan" }), G("Yuvarlak küreler = Çalışma verisi (8 hatalı)|Spheres = Study set (8 noisy)")] }),
              W.jsxs("span", { children: [W.jsx("i", { className: "rlDot dotGold" }), G("Parlak elmaslar = Gerçek sınav (Test)|Diamonds = Real unseen exam")] })
            ]
          }),
          res &&
            W.jsxs("div", {
              className: "rlStatsRow",
              children: [
                W.jsxs("div", {
                  className: "rlStatCard",
                  children: [
                    W.jsx("small", { children: G("Çalışma puanı (Eğitim)|Study score (Train)") }),
                    W.jsx("strong", { children: res.train.correct + "/" + res.train.total + " (%" + res.train.acc + ")" }),
                    W.jsx("span", { children: G("8 hatalı etiket dahil|Includes 8 noisy labels") })
                  ]
                }),
                W.jsxs("div", {
                  className: "rlStatCard",
                  children: [
                    W.jsx("small", { children: G("Gerçek sınav puanı (Test)|Real exam score (Test)") }),
                    W.jsx("strong", { children: res.test.correct + "/" + res.test.total + " (%" + res.test.acc + ")" }),
                    W.jsx("span", { children: res.test.acc >= 90 ? G("Genelleme güçlü!|Strong generalization!") : G("Eğitim–test farkı yüksek!|Large train–test gap!") })
                  ]
                })
              ]
            })
        ]
      }),
      W.jsxs("aside", {
        className: "panel socFlow",
        children: [
          W.jsx("h3", { children: G("Ezberci mi, anlayan mı?|Memoriser or learner?") }),
          W.jsx("p", {
            children: G(
              "Çok büyük bir beyin (8+8), çalışma verisindeki hatalı etiketleri de ezberleyip gerçek sınavda düşebilir. İki farklı ayarı karşılaştır: önce dev ağı dene, sonra Sade beyin (3 nöron) veya L2 yumuşatma aç!|A huge brain (8+8) can memorize noisy study labels and drop on the exam. Compare at least two setups: try Huge first, then Simple (3) or Smooth (L2)!"
            )
          }),
          W.jsx("div", {
            className: "line wrapLine",
            children: [
              ["huge", "Dev beyin (8+8)|Huge (8+8)"],
              ["simple", "Sade beyin (3 nöron)|Simple (3)"],
              ["linear", "Tek nöron (1)|Single (1)"]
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
              W.jsx("span", { children: G("Tepeyi yumuşat (L2 düzenlileştirme aç)|Smooth the 3D hill (Enable L2)") })
            ]
          }),
          W.jsxs("label", {
            className: "rlToggle",
            children: [
              W.jsx("input", { type: "checkbox", checked: showTest, onChange: ev => setShowTest(ev.target.checked) }),
              W.jsx("span", { children: G("Gerçek sınav elmaslarını 3B göster|Show unseen exam diamonds in 3D") })
            ]
          }),
          W.jsxs("button", {
            type: "button",
            className: "accent wide",
            onClick: runExperiment,
            children: [W.jsx(ba, {}), G("260 adım eğit ve sınav yap|Train 260 & run exam")]
          }),
          W.jsx("div", {
            className: "checkpoints",
            children: [
              [G("En az 2 ayar karşılaştır|Compare 2+ setups") + " (" + Math.min(2, seenModes.size) + "/2)", seenModes.size >= 2],
              [G("Test başarısı %90+|Test accuracy 90%+"), !!res && res.test.acc >= 90]
            ].map(([lbl, ok], idx) => W.jsxs("span", { className: ok ? "done" : "", children: [ok && W.jsx(H, {}), lbl] }, idx))
          }),
          res &&
            W.jsx(q, {
              type: res.test.acc >= 90 ? "good" : "warn",
              children:
                res.test.acc >= 90
                  ? seenModes.size >= 2
                    ? G(
                        "Harika! İki ayarı karşılaştırdın ve görmediği sınav elmaslarında %" +
                          res.test.acc +
                          " başarı kazandın!|Solved! You compared setups and reached " +
                          res.test.acc +
                          "% on unseen exam diamonds!"
                      )
                    : G(
                        "Sınav puanın %" +
                          res.test.acc +
                          "! Karşılaştırma görevini tamamlamak için bir kez de Dev beyin (8+8, L2 kapalı) ile çalıştırıp farkı gör.|You scored " +
                          res.test.acc +
                          "% on the exam! Also run Huge (8+8, L2 off) once to compare the difference."
                      )
                  : G(
                      "Dikkat: Çalışmada " +
                        res.train.correct + "/" + res.train.total + " (%" + res.train.acc + ") aldı ama gerçek sınavda " +
                        res.test.correct + "/" + res.test.total + " (%" + res.test.acc + ")'e düştü! Şimdi 'Sade beyin (3 nöron)' seç veya 'Tepeyi yumuşat (L2)' açıp tekrar dene.|Notice: " +
                        res.train.correct + "/" + res.train.total + " (" + res.train.acc + "%) on study notes, but " +
                        res.test.correct + "/" + res.test.total + " (" + res.test.acc + "%) on the exam! Pick 'Simple (3)' or enable 'Smooth (L2)' and retrain."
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
              children: [G("Sonraki: Kendi verim|Next: My data"), W.jsx(F, {})]
            })
        ]
      })
    ]
  });
}

// Tab 4 · Kendi verim (Extra Experiment 1: Click 3D Surface to Plant Spheres!)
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
  let [brush, setBrush] = x.useState(1);
  let [layers, setLayers] = x.useState(1);
  let [neurons, setNeurons] = x.useState(6);
  let [act, setAct] = x.useState("tanh");
  let [net, setNet] = x.useState(() => NN.createNetwork([2, 6, 1], "tanh", 88));
  let [wave, setWave] = x.useState({ id: 0, kind: "forward" });
  let [expanded, setExpanded] = x.useState(!1);

  let evalNow = NN.evaluate(net, points);
  let hasCyan = points.some(p => p.y === 1);
  let hasCoral = points.some(p => p.y === 0);
  typeof k9UseLive === "function" && k9UseLive("brain", 4, {
    addedCount: addedCount,
    hasCyan: hasCyan,
    hasCoral: hasCoral,
    acc: evalNow.acc,
    pointsLen: points.length
  });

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
    u(patch, "nnCustom", ok ? 4 : null, points.length + " pts → %" + res.train.acc);
  }

  return W.jsxs("div", {
    className: "nnMainGrid" + (expanded ? " expanded" : ""),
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
                children: [W.jsx("i", { className: "rlDot dotCyan" }), G("Mavi top bırak|Drop Cyan")]
              }),
              W.jsxs("button", {
                type: "button",
                className: brush === 0 ? "activeTab" : "",
                "aria-pressed": brush === 0,
                onClick: () => setBrush(0),
                children: [W.jsx("i", { className: "rlDot dotCoral" }), G("Mercan top bırak|Drop Coral")]
              }),
              W.jsx("button", {
                type: "button",
                onClick: () => setPoints(prev => prev.slice(0, -1)),
                disabled: !points.length,
                children: G("Son topu sil|Undo")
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
            expanded: expanded,
            onToggleExpand: () => setExpanded(v => !v),
            badgeText: G("3B Editör|3D Painter") + " · " + points.length + " " + G("top|spheres"),
            storyText: "1. Yukarıdan renk seç → 2. 3B tepeye tıklayıp toplarını diz → 3. '90 adım eğit'e bas ve kendi yapay beynini izle!|1. Pick a colour above → 2. Click the 3D surface to drop spheres → 3. Press 'Train 90 steps'!",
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
                children: [W.jsx(ba, {}), G("90 adım eğit|Train 90 steps")]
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
              W.jsx("h3", { children: G("Kendi beynini tasarla|Build your brain") }),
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
          W.jsx("small", { children: G("Bükülme şekli (Aktivasyon)|Curve shape (Activation)") }),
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
              [G("4+ top ekle|Drop 4+ spheres") + " (" + addedCount + "/4)", addedCount >= 4],
              [G("İki renk de olsun|Both colours"), hasCyan && hasCoral],
              [G("%85+ doğru|85%+ accuracy"), evalNow.acc >= 85]
            ].map(([lbl, ok], idx) => W.jsxs("span", { className: ok ? "done" : "", children: [ok && W.jsx(H, {}), lbl] }, idx))
          }),
          W.jsx(nnLossChart, { lossHistory: net.lossHistory, accHistory: net.accHistory })
        ]
      })
    ]
  });
}

// Tab 5 · Ağ düellosu (Extra Experiment 2: Bigger Side-by-Side 3D Shallow vs Deep Race)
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
  typeof k9UseLive === "function" && k9UseLive("brain", 5, {
    ran: !!resA,
    accA: resA ? resA.train.acc : null,
    accB: resB ? resB.train.acc : null
  });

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
    if(resA)k9Check(s,5,idx===1);
    if (resA && idx === 1) {
      u({ duelDone: !0 }, "nnDuel", 5, "correct");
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
              W.jsx("b", { children: G("Yarış arenası|Duel arena") }),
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
            children: [W.jsx(ba, {}), G("İki beyni 3B yarıştır|Race both 3D brains")]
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
                  W.jsx("h3", { children: G("A · Sığ beyin (0 gizli) [2→1]|A · Shallow (0 hidden) [2→1]") }),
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
                        ? G("B · Derin beyin [2→8→6→1]|B · Deep brain [2→8→6→1]")
                        : G("B · Derin beyin [2→6→4→1]|B · Deep brain [2→6→4→1]")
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
            W.jsx("h3", { children: G("Yarış yorumu|Duel question") }),
            W.jsx("p", {
              children: G(
                "İki 3B tepeyi karşılaştır! B'nin yüzeyi halka/sarmal gibi büküp neredeyse %100 yapmasını sağlayan temel fark nedir?|Compare the two 3D hills! What let Net B bend around the ring/spiral to hit nearly 100%?"
              )
            }),
            W.jsx("div", {
              className: "line wrapLine",
              "data-k9-group": "nn-duel-quiz",
              children: [
                "Sığ ağın eğitim sırasında ağırlıklarını hiç güncellememesi|Shallow networks never updating weights during training",
                "Gizli katmanların basit şekilleri birleştirip 3B eğriler oluşturması|Hidden layers combining simple shapes into 3D curves",
                "Derin ağın sadece tek bir doğrusal sınır çizmesi|Deep networks drawing only one flat linear boundary"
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
                        "Doğru! Gizli katmanlar birleşerek 3B yüzeyi kubbe ya da sarmal gibi büküp zor şekilleri çözer.|Correct! Hidden layers combine to bend the 3D surface into domes or spirals to solve hard shapes."
                      )
                    : G(
                        "İki 3B sahneye tekrar bak: Sığ beyin düz eğim kalırken, derin beyin yüzeyi kubbe/sarmal gibi büktü.|Look at both 3D stages again: shallow stays flat, while deep bends into a dome/spiral."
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
              "Gerçek çok katmanlı yapay sinir ağı (MLP + Geri Yayılım) tarayıcıda tamamen çevrim dışı çalışır.|Real Multi-Layer Perceptron (Backpropagation) runs 100% offline in the browser."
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
