/*
 * Kodera AI Lab — Lab 6 UI: Yapay Beyin Stüdyosu (Neural Network & Deep Learning 3D Studio)
 * Kid-friendly (grades 5-8 / ages 10-14) 6-tab interactive 3D WebGL experience:
 *   - Hero-scale 60/40 3D layout + one-click full-width "Büyüt" (Expand) theater mode
 *   - Live 3D floating callouts (1. Girdi · 2. Gizli Beyin · Karar · 3B Karar Tepesi)
 *   - Plain-Turkish visual analogies & live "Ne görüyorsun?" story bar under every 3D scene
 */

function nnLossChart({ lossHistory = [], accHistory = [], testAccHistory = [], currentAcc = null, currentLoss = null }) {
  let effLoss = lossHistory.length ? lossHistory[lossHistory.length - 1] : currentLoss;
  let effAcc = accHistory.length ? accHistory[accHistory.length - 1] : currentAcc;
  let showUncertainNote = effAcc === 100 && typeof effLoss === "number" && effLoss > 0;

  if (!lossHistory.length) {
    return W.jsxs("div", {
      className: "rlChartBox",
      children: [
        W.jsx("div", {
          className: "rlChartEmpty",
          children: G("Eğit düğmesine basınca hata grafiği (kayıp) burada canlı düşmeye başlar.|Press Train to watch the error (loss) curve drop live here.")
        }),
        showUncertainNote &&
          W.jsx("p", {
            className: "nnLossExplain",
            children: G("Tüm renkleri doğru seçti ama her tahmininden tam emin değildi.|It chose every colour correctly, yet wasn’t fully confident in every prediction.")
          })
      ]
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
  let lastAcc = accHistory.length ? accHistory[accHistory.length - 1] : (currentAcc ?? 0);
  let lastTest = testAccHistory && testAccHistory.length ? testAccHistory[testAccHistory.length - 1] : null;
  let chartUncertain = (lastAcc === 100 || currentAcc === 100) && lastLoss > 0;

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
          W.jsxs("span", { children: [G("Başlangıç kaybı|Start loss"), ": ", firstLoss.toFixed(2)] }),
          W.jsxs("span", { children: [G("Şu anki kayıp|Current loss"), ": ", lastLoss.toFixed(2)] }),
          lastTest !== null
            ? W.jsxs("span", { children: [G("İlk kez gördükleri|Unseen test"), ": %", lastTest] })
            : W.jsxs("span", { children: [G("Doğru tahmin|Accuracy"), ": %", lastAcc] })
        ]
      }),
      chartUncertain &&
        W.jsx("p", {
          className: "nnLossExplain",
          children: G("Tüm renkleri doğru seçti ama her tahmininden tam emin değildi.|It chose every colour correctly, yet wasn’t fully confident in every prediction.")
        })
    ]
  });
}

function nnVisualGuide({ showPrev = !1, showDiff = !1 } = {}) {
  if (k7FlatView()) {
    return W.jsx("small", {
      children: G(
        "Mavi ve mercan toplar · Sarı halka = hatalı tahmin" +
          (showPrev ? " · Kesik çizgi = önceki çizgi" : "") +
          (showDiff ? " · Mor halka = farklı karar" : "") +
          "|Cyan and coral balls · Yellow ring = wrong guess" +
          (showPrev ? " · Dashed line = previous line" : "") +
          (showDiff ? " · Purple ring = different decision" : "")
      )
    });
  }
  return W.jsxs("div", {
    className: "nnSynGuide",
    children: [
      W.jsxs("span", { children: [W.jsx("i", { className: "rlDot dotCyan" }), G("Mavi top / bölge|Cyan ball / zone")] }),
      W.jsxs("span", { children: [W.jsx("i", { className: "rlDot dotCoral" }), G("Mercan top / bölge|Coral ball / zone")] }),
      W.jsxs("span", { children: [W.jsx("i", { className: "rlDot dotGold" }), G("Sarı halka = Hatalı tahmin|Yellow ring = Wrong guess")] }),
      showPrev && W.jsxs("span", { children: [W.jsx("i", { className: "nnDashSwatch" }), G("Kesik çizgi = Önceki çizgi|Dashed line = Previous line")] }),
      showDiff && W.jsxs("span", { children: [W.jsx("i", { className: "nnDiffSwatch" }), G("Mor halka = Farklı karar|Purple ring = Different call")] })
    ]
  });
}

// Tab 0 · İlk nöron (Core Mission 1: Clean First View + Dashed Previous Line + Collapsible Math)
function nnFirstTab({ s, u, go }) {
  let NN = window.__KODERA_NN__;
  let data = NN.DATASETS.linear.data;

  function makeInitialNet() {
    let m = NN.createNetwork([2, 1], "tanh", 15);
    m.layers[0].W[0][0] = -0.35;
    m.layers[0].W[0][1] = 0.25;
    m.layers[0].b[0] = 0.1;
    return m;
  }

  let [net, setNet] = x.useState(makeInitialNet);
  let [prevNet, setPrevNet] = x.useState(null);
  let [prevCorrect, setPrevCorrect] = x.useState(null);
  let [wave, setWave] = x.useState({ id: 0, kind: "forward" });
  let [touched, setTouched] = x.useState(!1);
  let [sessionSteps, setSessionSteps] = x.useState(0);
  let [viewChanged, setViewChanged] = x.useState(!1);
  let [expanded, setExpanded] = x.useState(!1);

  let evalNow = NN.evaluate(net, data);
  let wrongCount = evalNow.total - evalNow.correct;
  let initCorrect = x.useMemo(() => NN.evaluate(makeInitialNet(), data).correct, []);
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
    cloned.layers[0].W[0][0] = Math.max(-4, Math.min(4, +nextW1.toFixed(2)));
    cloned.layers[0].W[0][1] = Math.max(-4, Math.min(4, +nextW2.toFixed(2)));
    cloned.layers[0].b[0] = Math.max(-3, Math.min(3, +nextB.toFixed(2)));
    let ev = NN.evaluate(cloned, data);
    setNet(cloned);
    setTouched(!0);
    setWave(w => ({ id: w.id + 1, kind: "forward" }));
    if (ev.acc >= 90) {
      u({ firstDone: !0, bestAcc: Math.max(s.bestAcc || 0, ev.acc) }, "nnFirst", 0, ev.acc + "%");
    }
  }

  function nudgeLine(kind) {
    let mag = Math.max(0.55, Math.hypot(w1, w2));
    let ang = Math.atan2(w2, w1);
    if (kind === "cw") {
      let na = ang - 0.52;
      updateManual(Math.cos(na) * mag, Math.sin(na) * mag, bias);
    } else if (kind === "ccw") {
      let na = ang + 0.52;
      updateManual(Math.cos(na) * mag, Math.sin(na) * mag, bias);
    } else if (kind === "up") {
      updateManual(w1, w2, bias + 0.35);
    } else if (kind === "down") {
      updateManual(w1, w2, bias - 0.35);
    }
  }

  function runTrain(steps) {
    let beforeEv = NN.evaluate(net, data);
    setPrevNet(NN.cloneNetwork(net));
    setPrevCorrect(beforeEv.correct);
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
    setNet(makeInitialNet());
    setPrevNet(null);
    setPrevCorrect(null);
    setTouched(!1);
    setSessionSteps(0);
  }

  let story =
    evalNow.acc >= 90
      ? prevNet
        ? "Harika! Kesik çizgi önceki hâli gösteriyor. Robot hatalarına bakarak ayırma çizgisini kaydırdı ve " +
          evalNow.correct + "/" + evalNow.total + " (%" + evalNow.acc + ") doğru yaptı!|Great! The dashed line shows where it started. The robot shifted its dividing line from its mistakes and reached " +
          evalNow.correct + "/" + evalNow.total + " (" + evalNow.acc + "%)!"
        : "Süper! Ayırma çizgisi iki rengi ayırdı: " +
          evalNow.correct + "/" + evalNow.total + " (%" + evalNow.acc + ") doğru!|Awesome! The dividing line split both colours cleanly: " +
          evalNow.correct + "/" + evalNow.total + " (" + evalNow.acc + "%)!"
      : "Önce aşağıdaki tuşlarla ayırma çizgisini dene, sonra 'Robotu 30 adım eğit'e basıp önceki çizgiyi kesik çizgi olarak karşılaştır!|Try moving the dividing line first, then press 'Train robot 30 steps' to see your previous line as a dashed line!";

  return W.jsxs("div", {
    className: "nnMainGrid" + (expanded ? " expanded" : ""),
    children: [
      W.jsxs("section", {
        className: "panel socFlow",
        children: [
          W.jsx(nn3DStage, {
            net: net,
            prevNet: prevNet,
            data: data,
            waveSignal: wave,
            expanded: expanded,
            onToggleExpand: () => setExpanded(v => !v),
            badgeText: G("Doğru|Correct") + ": " + evalNow.correct + "/" + evalNow.total + " (%" + evalNow.acc + ")",
            storyText: story,
            onViewChange: () => setViewChanged(!0)
          }),
          W.jsx(nnVisualGuide, { showPrev: !!prevNet }),
          W.jsxs("div", {
            className: "line wrapLine",
            children: [
              W.jsxs("button", {
                type: "button",
                className: "accent",
                onClick: () => runTrain(30),
                children: [W.jsx(Sa, {}), G("Robotu 30 adım eğit|Train robot 30 steps")]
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
                  W.jsx("h3", { children: G("Ayırma çizgisini dene|Try the dividing line") }),
                  W.jsx("span", {
                    className: "tag " + (evalNow.acc >= 90 ? "good" : "warn"),
                    children: evalNow.correct + "/" + evalNow.total + " (%" + evalNow.acc + ")"
                  })
                ]
              }),
              W.jsxs("div", {
                className: "rlStatsRow",
                children: [
                  W.jsxs("div", {
                    className: "rlStatCard",
                    children: [
                      W.jsx("small", { children: G("Doğru ayrılan|Sorted right") }),
                      W.jsx("strong", { children: evalNow.correct + "/" + evalNow.total }),
                      W.jsx("span", { children: "%" + evalNow.acc + " · " + G("Hedef %90+|Goal 90%+") })
                    ]
                  }),
                  W.jsxs("div", {
                    className: "rlStatCard",
                    children: [
                      W.jsx("small", { children: G("Sarı hata halkası|Yellow error rings") }),
                      W.jsx("strong", { children: String(wrongCount) }),
                      W.jsx("span", { children: wrongCount === 0 ? G("Hiç yanlış kalmadı!|No mistakes left!") : G("Hatalı tahmin|Wrong guesses") })
                    ]
                  })
                ]
              }),
              W.jsx("small", {
                className: "nnSubLabel",
                children: G("1. Önce çizgiyi elle dene, sonra robotu 30 adım eğit:|1. Try adjusting the line first, then train the robot 30 steps:")
              }),
              W.jsxs("div", {
                className: "nnLinePad",
                children: [
                  W.jsx("button", { type: "button", onClick: () => nudgeLine("ccw"), children: G("↺ Sola döndür|↺ Tilt left") }),
                  W.jsx("button", { type: "button", onClick: () => nudgeLine("cw"), children: G("↻ Sağa döndür|↻ Tilt right") }),
                  W.jsx("button", { type: "button", onClick: () => nudgeLine("up"), children: G("↑ Yukarı kaydır|↑ Shift up") }),
                  W.jsx("button", { type: "button", onClick: () => nudgeLine("down"), children: G("↓ Aşağı kaydır|↓ Shift down") })
                ]
              }),
              prevNet &&
                W.jsx(q, {
                  type: evalNow.acc >= 90 ? "good" : "warn",
                  children: G(
                    "Kesik çizgi önceki çizgiyi gösteriyor. Robot hatalara bakarak çizgiyi kaydırdı: " +
                      prevCorrect + "/" + evalNow.total + " → " + evalNow.correct + "/" + evalNow.total + " (%" + evalNow.acc + ").|" +
                      "The dashed line shows the previous boundary. Looking at its errors, the robot moved the line: " +
                      prevCorrect + "/" + evalNow.total + " → " + evalNow.correct + "/" + evalNow.total + " (" + evalNow.acc + "%)."
                  )
                }),
              W.jsxs("details", {
                className: "nnHowDetails",
                children: [
                  W.jsx("summary", { children: G("Nasıl hesaplanıyor?|How is it calculated?") }),
                  W.jsxs("div", {
                    className: "socFlow nnHowBody",
                    children: [
                      W.jsx("small", {
                        children: G(
                          "Bu tek nöronlu yapı en küçük yapay sinir ağı (MLP) birimidir. Aşağıdaki üç sayı (w₁, w₂, b) çizginin eğimini ve yerini belirler.|This single neuron is the smallest Multi-Layer Perceptron (MLP) unit. The three numbers (w₁, w₂, b) control the line’s tilt and position."
                        )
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
                        label: "Eşik değeri (b)|Bias (b)",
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
                          W.jsx("small", { children: G("Karar formülü|Decision formula") }),
                          W.jsx("code", {
                            children:
                              "Puan = (" +
                              w1.toFixed(2) +
                              ")×x₁ + (" +
                              w2.toFixed(2) +
                              ")×x₂ + (" +
                              bias.toFixed(2) +
                              ")"
                          }),
                          W.jsxs("small", {
                            children: [G("Kayıp (hata)|Loss"), ": ", evalNow.loss.toFixed(2)]
                          })
                        ]
                      }),
                      evalNow.acc === 100 &&
                        evalNow.loss > 0 &&
                        W.jsx("p", {
                          className: "nnLossExplain",
                          children: G("Tüm renkleri doğru seçti ama her tahmininden tam emin değildi.|It chose every colour correctly, yet wasn’t fully confident in every prediction.")
                        }),
                      W.jsx("h4", { className: "nnSubHeading", children: G("Kayıp grafiği|Loss chart") }),
                      W.jsx(nnLossChart, {
                        lossHistory: net.lossHistory,
                        accHistory: net.accHistory,
                        currentAcc: evalNow.acc,
                        currentLoss: evalNow.loss
                      })
                    ]
                  })
                ]
              })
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
                  [G("Çizgiyi dene veya robotu eğit|Try line or train robot"), touched || net.epoch > 0],
                  [G("%90+ doğru ayır|90%+ correct"), evalNow.acc >= 90],
                  ...(k7FlatView() ? [] : [[G("3B görünüm değiştir|Try 3D views"), viewChanged]])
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

// Tab 1 · Gizli katman (Core Mission 2: Single Line vs Helper Layer on Same Data + Disagreed Points!)
function nnLayersTab({ s, u, go }) {
  let NN = window.__KODERA_NN__;
  let [dsKey, setDsKey] = x.useState("xor");
  let [predict, setPredict] = x.useState(null);
  let [archIdx, setArchIdx] = x.useState(0);
  let [expanded, setExpanded] = x.useState(!1);

  let archDefs = [
    { label: "Tek çizgi (0 gizli katman) [2→1]|Single line (0 hidden) [2→1]", sizes: [2, 1] },
    { label: "Yardımcı katman (1 gizli katman · 6 nöron) [2→6→1]|Helper layer (1 hidden · 6 neurons) [2→6→1]", sizes: [2, 6, 1] },
    { label: "2 yardımcı katman (Derin ağ) [2→6→4→1]|2 helper layers (Deep) [2→6→4→1]", sizes: [2, 6, 4, 1] }
  ];

  let [net, setNet] = x.useState(() => NN.createNetwork([2, 1], "tanh", 22));
  let [wave, setWave] = x.useState({ id: 0, kind: "forward" });
  let [flatBest, setFlatBest] = x.useState(null);
  let [deepBest, setDeepBest] = x.useState(null);
  let [flatNet, setFlatNet] = x.useState(null);
  let [deepNet, setDeepNet] = x.useState(null);
  let [showDiff, setShowDiff] = x.useState(!0);
  let [focusPos, setFocusPos] = x.useState(0);

  let data = NN.DATASETS[dsKey].data;
  let evalNow = NN.evaluate(net, data);
  typeof k9UseLive === "function" && k9UseLive("brain", 1, {
    predicted: predict !== null,
    archIdx: archIdx,
    flatBest: flatBest,
    deepBest: deepBest,
    acc: evalNow.acc
  });

  let diffPoints = x.useMemo(() => {
    if (!flatNet || !deepNet) return [];
    let out = [];
    for (let i = 0; i < data.length; i++) {
      let pt = data[i];
      let pF = NN.forward(flatNet, pt.x1, pt.x2).prob;
      let pD = NN.forward(deepNet, pt.x1, pt.x2).prob;
      let cF = pF >= 0.5 ? 1 : 0;
      let cD = pD >= 0.5 ? 1 : 0;
      if (cF !== cD) {
        out.push({
          idx: i,
          pt: pt,
          flatPct: Math.round(pF * 100),
          deepPct: Math.round(pD * 100),
          flatOk: cF === pt.y,
          deepOk: cD === pt.y
        });
      }
    }
    return out;
  }, [flatNet, deepNet, data]);

  let diffSet = x.useMemo(() => new Set(diffPoints.map(it => it.idx)), [diffPoints]);
  let rescuedCount = diffPoints.filter(it => !it.flatOk && it.deepOk).length;
  let focusedDiff = showDiff && diffPoints.length ? diffPoints[focusPos % diffPoints.length] : null;

  function switchArch(idx, nextDs) {
    let key = nextDs || dsKey;
    setArchIdx(idx);
    if (nextDs && nextDs !== dsKey) {
      setDsKey(nextDs);
      setFlatNet(null);
      setDeepNet(null);
      setFlatBest(null);
      setDeepBest(null);
      setFocusPos(0);
    }
    setNet(NN.createNetwork(archDefs[idx].sizes, "tanh", key === "xor" ? 22 : 33));
  }

  function trainCurrent() {
    let epochs = archIdx === 2 ? 120 : 100;
    let res = NN.trainEpochs(net, data, epochs, { lr: 0.085 });
    setNet(res.net);
    setWave(w => ({ id: w.id + 1, kind: "backprop" }));

    if (archIdx === 0) {
      setFlatBest(res.train.acc);
      setFlatNet(res.net);
    } else {
      setDeepBest(prev => Math.max(prev || 0, res.train.acc));
      setDeepNet(res.net);
      setFocusPos(0);
    }

    let patch = {
      epochs: (s.epochs || 0) + epochs,
      bestAcc: Math.max(s.bestAcc || 0, res.train.acc)
    };
    let ok = archIdx > 0 && res.train.acc >= 90;
    if (ok) patch.layersDone = !0;
    if (archIdx > 0) k9Check(s, 1, ok);
    u(patch, "nnLayers", ok ? 1 : null, archDefs[archIdx].sizes.join("-") + " → %" + res.train.acc);
  }

  let story =
    archIdx === 0
      ? "Tek çizgi (0 gizli katman) bükülemez — aynı veride önce tek çizgiyi eğitip nerede tıkandığını gör!|A single line (0 hidden) cannot bend — train it first on this data to see where it stalls!"
      : diffPoints.length
      ? "Mor halkalı " + diffPoints.length + " noktada tek çizgi ile yardımcı katman farklı karar verdi; kesik çizgi tek çizginin yetmediği yeri gösteriyor!|" + diffPoints.length + " purple-ringed points got different calls from the single line vs helper layer; the dashed line marks where one line fell short!"
      : evalNow.acc >= 90
      ? "Yardımcı katman yüzeyi bükerek %" + evalNow.acc + " doğruluğa ulaştı! Tek çizgiyi de aynı veride eğitip farklı karar noktalarını kıyaslayabilirsin.|The helper layer bent the boundary to " + evalNow.acc + "%! Train the single line on this same data too to compare disagreed points."
      : "Şimdi '100 adım eğit'e bas ve yardımcı katmanın aynı veriyi nasıl ayırdığını izle!|Now press 'Train 100 steps' and watch the helper layer separate the same data!";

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
            prevNet: archIdx > 0 && flatNet ? flatNet : null,
            data: data,
            highlightIndices: showDiff && diffPoints.length ? diffSet : null,
            sampleIdx: focusedDiff ? focusedDiff.idx : -1,
            waveSignal: wave,
            expanded: expanded,
            onToggleExpand: () => setExpanded(v => !v),
            badgeText: (archIdx === 0 ? G("Tek çizgi|Single line") : G("Yardımcı katman|Helper layer")) + " · %" + evalNow.acc,
            storyText: story
          }),
          W.jsx(nnVisualGuide, { showPrev: archIdx > 0 && !!flatNet, showDiff: showDiff && diffPoints.length > 0 }),
          W.jsxs("div", {
            className: "rlStatsRow",
            children: [
              W.jsxs("div", {
                className: "rlStatCard",
                children: [
                  W.jsx("small", { children: G("1. Tek çizgi (aynı veri)|1. Single line (same data)") }),
                  W.jsx("strong", { children: flatBest !== null ? "%" + flatBest : "—" }),
                  W.jsx("span", { children: G("Düz sınır, bükülemez|Flat line, cannot bend") })
                ]
              }),
              W.jsxs("div", {
                className: "rlStatCard",
                children: [
                  W.jsx("small", { children: G("2. Yardımcı katmanlı ağ|2. Helper-layer net") }),
                  W.jsx("strong", { children: deepBest !== null ? "%" + deepBest : "—" }),
                  W.jsx("span", { children: G("Kıvrılır ve köşeleri ayırır|Curves around corners") })
                ]
              })
            ]
          }),
          W.jsxs("div", {
            className: "nnDiffCard",
            children: [
              W.jsxs("div", {
                className: "line spread wrapLine",
                children: [
                  W.jsx("b", { children: G("Tek çizgi nerede yetmedi?|Where did one line fall short?") }),
                  diffPoints.length > 0 &&
                    W.jsx("span", {
                      className: "tag good",
                      children: diffPoints.length + " " + G("farklı karar|disagreements")
                    })
                ]
              }),
              diffPoints.length > 0
                ? W.jsxs("div", {
                    className: "socFlow",
                    children: [
                      W.jsx("small", {
                        children: G(
                          "Aynı " + data.length + " noktada tek çizgi ile yardımcı katman " + diffPoints.length +
                            " noktada farklı karar verdi (mor halkalar). Yardımcı katman bunların " + rescuedCount +
                            " tanesini doğru tarafa aldı.|On the same " + data.length +
                            " points, the single line and helper layer disagreed on " + diffPoints.length +
                            " points (purple rings). The helper layer rescued " + rescuedCount + " of them."
                        )
                      }),
                      focusedDiff &&
                        W.jsxs("div", {
                          className: "nnDiffSample",
                          children: [
                            W.jsx("span", {
                              children:
                                G("Top #|Ball #") + (focusedDiff.idx + 1) + " · " +
                                (focusedDiff.pt.y === 1 ? G("Gerçek: Mavi|True: Cyan") : G("Gerçek: Mercan|True: Coral"))
                            }),
                            W.jsx("span", {
                              children:
                                G("Tek çizgi|1 line") + ": " + (focusedDiff.flatOk ? G("Doğru|Right") : G("Yanlış|Wrong")) +
                                " (%" + focusedDiff.flatPct + ") · " +
                                G("Yardımcı katman|Helper") + ": " + (focusedDiff.deepOk ? G("Doğru|Right") : G("Yanlış|Wrong")) +
                                " (%" + focusedDiff.deepPct + ")"
                            })
                          ]
                        }),
                      W.jsxs("div", {
                        className: "line wrapLine",
                        children: [
                          W.jsx("button", {
                            type: "button",
                            className: showDiff ? "activeTab" : "",
                            "aria-pressed": showDiff,
                            onClick: () => setShowDiff(v => !v),
                            children: G(showDiff ? "Fark noktaları işaretli|Disagreed points marked" : "Fark noktalarını işaretle|Mark disagreed points")
                          }),
                          showDiff &&
                            W.jsx("button", {
                              type: "button",
                              onClick: () => setFocusPos(p => (p + 1) % diffPoints.length),
                              children: G("Sıradaki fark noktası|Next disagreed point") + " (" + ((focusPos % diffPoints.length) + 1) + "/" + diffPoints.length + ")"
                            })
                        ]
                      })
                    ]
                  })
                : W.jsx("small", {
                    children: G(
                      "Aynı veri üzerinde önce tek çizgiyi, sonra yardımcı katmanlı ağı eğitince farklı karar verilen noktalar burada mor halkayla işaretlenecek.|Train the single line first, then the helper-layer net on the same data to highlight every point where their decisions differ."
                    )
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
              "Tek bir düz çizgi çizerek çapraz duran Mavi ve Mercan köşeleri ayırabilir misin?|Can you separate opposite Cyan and Coral corners using only one straight line?"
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
          W.jsx("h3", { children: G("2. Aynı veride iki ağı sırayla eğit|2. Train both nets on the same data") }),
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
            children: [W.jsx(ba, {}), G("100 adım eğit|Train 100 steps")]
          }),
          archIdx === 0 &&
            flatBest !== null &&
            W.jsx(q, {
              type: "warn",
              children: G(
                "Tek çizgi %" + flatBest + "'de kaldı! Şimdi 'Yardımcı katman (1 gizli katman · 6 nöron)' seçeneğine geçip aynı veride tekrar eğit.|Single line stalled at " + flatBest + "%! Now pick 'Helper layer (1 hidden · 6 neurons)' and train on the same data."
              )
            }),
          deepBest !== null &&
            deepBest >= 90 &&
            W.jsx(q, {
              type: "good",
              children: G(
                "Harika! Yardımcı katman aynı veride %" + deepBest + " doğruluğa ulaştı." +
                  (diffPoints.length ? " Mor halkalı " + diffPoints.length + " noktada tek çizginin yetmediği yeri görebilirsin." : "") +
                  "|Awesome! The helper layer reached " + deepBest + "% on the same data." +
                  (diffPoints.length ? " Check the " + diffPoints.length + " purple-ringed points where one line fell short." : "")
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

// Tab 2 · Geri yayılım (Core Mission 3: Two Predict→Fix Cycles, Side-by-Side Same Ball, Big-Step Overshoot)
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
  let [cycles, setCycles] = x.useState([]);
  let [expanded, setExpanded] = x.useState(!1);

  let sample = data[sampleIdx] || data[0];
  let liveFwd = NN.forward(net, sample.x1, sample.x2);
  let livePct = Math.round(liveFwd.prob * 100);
  let activeReport = report && report.sampleIdx === sampleIdx ? report : null;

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
    let beforeAll = NN.evaluate(net, data);
    let res = NN.inspectSampleBackprop(net, sample, lr);
    let afterAll = NN.evaluate(res.updatedNet, data);
    let sampleWorse = res.lossAfter > res.lossBefore;
    let overallWorse = afterAll.loss > beforeAll.loss + 0.04 || afterAll.acc < beforeAll.acc;
    let worsened = sampleWorse || (lr >= 1.5 && overallWorse);
    let fullReport = Object.assign({}, res, {
      sampleIdx: sampleIdx,
      trueY: sample.y,
      lrUsed: lr,
      overallLossBefore: beforeAll.loss,
      overallLossAfter: afterAll.loss,
      overallAccBefore: beforeAll.acc,
      overallAccAfter: afterAll.acc,
      sampleWorse: sampleWorse,
      overallWorse: overallWorse,
      worsened: worsened
    });
    setNet(res.updatedNet);
    setSampleActs(res.afterFwd.acts);
    setReport(fullReport);
    setStage("backprop");
    setWave(w => ({ id: w.id + 1, kind: "backprop" }));
    let nextCount = bpCount + 1;
    setBpCount(nextCount);
    setCycles(prev => [
      ...prev.slice(-3),
      {
        num: nextCount,
        sampleIdx: sampleIdx,
        trueY: sample.y,
        probBefore: res.probBefore,
        probAfter: res.probAfter,
        lossBefore: res.lossBefore,
        lossAfter: res.lossAfter,
        overallLossBefore: beforeAll.loss,
        overallLossAfter: afterAll.loss,
        worsened: worsened,
        lrUsed: lr
      }
    ]);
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

  function resetBackprop() {
    setNet(NN.createNetwork([2, 4, 1], "tanh", 66));
    setReport(null);
    setSampleActs(null);
    setStage("idle");
    setBpCount(0);
    setCycles([]);
  }

  let story =
    stage === "backprop" && activeReport && activeReport.worsened
      ? "Büyük düzeltme adımı dengeyi bozdu! Adım çok büyük olduğunda tahminler savrulup genel hata artabilir.|That large step upset the balance! When a step is too big, predictions overshoot and overall error can worsen."
      : stage === "backprop"
      ? "Hata geriye aktı ve bağlantılar güncellendi! Aynı topta 'Tahmin et → Hatayı düzelt' döngüsünü bir kez daha tekrarla.|The error flowed backward and updated the links! Repeat the 'Predict → Fix error' cycle once more."
      : stage === "forward"
      ? "Tahmin yapıldı (%" + livePct + " Mavi)! Şimdi '2. Geri yayılım (Hatayı düzelt)' düğmesine bas ve yeni tahmini yan yana karşılaştır.|Prediction made (" + livePct + "% Cyan)! Now click '2. Backprop (Fix error)' and compare the new guess side by side."
      : "Aynı top için 'Tahmin et → Hatayı düzelt' döngüsünü iki kez çalıştır; gerçek renk, önceki ve yeni tahmini yan yana izle!|Run the 'Predict → Fix error' loop twice on the same ball and compare true colour, previous guess and new guess side by side!";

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
                ? G("Hatayı düzelt · Döngü #|Fix error · Cycle #") + bpCount
                : stage === "forward"
                ? G("Tahmin et · %|Predict · ") + livePct + (U.settings.lang ? "%" : "")
                : G("Seçili top #|Selected ball #") + (sampleIdx + 1),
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
                onClick: resetBackprop,
                title: G("Sıfırla|Reset"),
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
              W.jsx("h3", { children: G("Aynı top: Gerçek ve tahminler|Same ball: True vs guesses") }),
              W.jsx("span", {
                className: "tag",
                children: G("Top #|Ball #") + (sampleIdx + 1)
              })
            ]
          }),
          W.jsxs("div", {
            className: "nnCompare3",
            children: [
              W.jsxs("div", {
                className: "rlStatCard",
                children: [
                  W.jsx("small", { children: G("Gerçek renk|True colour") }),
                  W.jsxs("strong", {
                    children: [
                      W.jsx("i", { className: "rlDot " + (sample.y === 1 ? "dotCyan" : "dotCoral") }),
                      " ",
                      sample.y === 1 ? G("Mavi|Cyan") : G("Mercan|Coral")
                    ]
                  }),
                  W.jsx("span", { children: G("Hedef|Goal") + ": %" + (sample.y === 1 ? "100" : "0") + " " + G("Mavi|Cyan") })
                ]
              }),
              W.jsxs("div", {
                className: "rlStatCard",
                children: [
                  W.jsx("small", { children: G("Önceki tahmin|Previous guess") }),
                  W.jsx("strong", {
                    children: "%" + (activeReport ? activeReport.probBefore : livePct) + " " + G("Mavi|Cyan")
                  }),
                  W.jsx("span", {
                    children: activeReport
                      ? G("Hata|Error") + ": " + activeReport.lossBefore
                      : stage === "forward"
                      ? G("Tahmin hazır|Guess ready")
                      : G("Başlangıç|Start")
                  })
                ]
              }),
              W.jsxs("div", {
                className: "rlStatCard",
                children: [
                  W.jsx("small", { children: G("Yeni tahmin|New guess") }),
                  W.jsx("strong", {
                    children: activeReport ? "%" + activeReport.probAfter + " " + G("Mavi|Cyan") : "—"
                  }),
                  W.jsx("span", {
                    children: activeReport
                      ? G("Hata|Error") + ": " + activeReport.lossAfter
                      : G("Düzeltmeye bas|Press Fix error")
                  })
                ]
              })
            ]
          }),
          W.jsx("h3", { children: G("Tahmin et → Hatayı düzelt (2 döngü)|Predict → Fix error (2 cycles)") }),
          W.jsx("div", {
            className: "nnCycleGrid",
            children: [0, 1].map(idx => {
              let cy = cycles[idx];
              return W.jsxs(
                "div",
                {
                  className: "nnCycleCard" + (cy ? (cy.worsened ? " isWarn" : " isDone") : ""),
                  children: [
                    W.jsxs("div", {
                      className: "line spread",
                      children: [
                        W.jsx("b", { children: (idx + 1) + ". " + G("Döngü|Cycle") }),
                        W.jsx("small", {
                          children: cy
                            ? (cy.worsened ? G("Kötüleşti!|Worsened!") : G("Tamam|Done"))
                            : idx === cycles.length
                            ? (stage === "forward" ? G("Şimdi düzelt|Fix now") : G("Tahmin et|Predict"))
                            : G("Bekliyor|Waiting")
                        })
                      ]
                    }),
                    cy
                      ? W.jsx("small", {
                          children:
                            "%" + cy.probBefore + " → %" + cy.probAfter + " · " +
                            G("Hata|Error") + " " + cy.lossBefore + " → " + cy.lossAfter
                        })
                      : W.jsx("small", { children: G("1. Tahmin et → 2. Hatayı düzelt|1. Predict → 2. Fix error") })
                  ]
                },
                idx
              );
            })
          }),
          W.jsx("h3", { children: G("Düzeltme adımının büyüklüğü|Correction step size") }),
          W.jsx("div", {
            className: "line wrapLine",
            children: [
              ["Küçük adım (0.08)|Small (0.08)", 0.08],
              ["Dengeli adım (0.45)|Balanced (0.45)", 0.45],
              ["Büyük adım (1.80)|Large (1.80)", 1.8]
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
          activeReport
            ? W.jsxs("div", {
                className: "socFlow",
                children: [
                  W.jsx(q, {
                    type: activeReport.worsened ? "warn" : "good",
                    children: activeReport.sampleWorse
                      ? G(
                          "Büyük adım hedefi aştı ve tahmin kötüleşti! Bu topta hata " +
                            activeReport.lossBefore + " → " + activeReport.lossAfter +
                            " yükseldi. Daha küçük bir düzeltme adımı dene.|The big step overshot and worsened the prediction! Error on this ball rose " +
                            activeReport.lossBefore + " → " + activeReport.lossAfter +
                            ". Try a smaller step."
                        )
                      : activeReport.worsened
                      ? G(
                          "Büyük adım dengeyi bozdu! Bu top %" + activeReport.probBefore + " → %" + activeReport.probAfter +
                            " yaklaşsa da diğer toplarda genel hata kötüleşti (" +
                            activeReport.overallLossBefore.toFixed(2) + " → " + activeReport.overallLossAfter.toFixed(2) +
                            ", genel doğru: %" + activeReport.overallAccBefore + " → %" + activeReport.overallAccAfter +
                            "). Daha dengeli bir düzeltme adımı seç!|That large step hurt overall accuracy! Even though this ball moved " +
                            activeReport.probBefore + "% → " + activeReport.probAfter + "%, overall error worsened (" +
                            activeReport.overallLossBefore.toFixed(2) + " → " + activeReport.overallLossAfter.toFixed(2) +
                            "). Pick a steadier step!"
                        )
                      : G(
                          "Düzeltme işe yaradı! Bu topun tahmini %" + activeReport.probBefore + " → %" + activeReport.probAfter +
                            " oldu, hata " + activeReport.lossBefore + " → " + activeReport.lossAfter +
                            " düştü.|Fix worked! Prediction moved " + activeReport.probBefore + "% → " + activeReport.probAfter +
                            "% and error dropped " + activeReport.lossBefore + " → " + activeReport.lossAfter + "."
                        )
                  }),
                  W.jsx("small", { children: G("En çok güncellenen bağlantılar:|Most updated connections:") }),
                  W.jsx("div", {
                    className: "nnDeltaList",
                    children: activeReport.topChanges.map((ch, idx) =>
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
                  "Önce '1. İleri geçiş (Tahmin et)', sonra '2. Geri yayılım (Hatayı düzelt)' düğmesine bas. İstersen 'Büyük adım (1.80)' ile aşırı düzeltmenin ne yaptığını da dene!|Press '1. Forward (Guess)', then '2. Backprop (Fix error)'. You can also test 'Large (1.80)' to see what happens when the step is too big!"
                )
              }),
          W.jsx("div", {
            className: "line checkpoints",
            children: [
              [G("Tahmin et → Hatayı düzelt (2 kez)|Predict → Fix error (2×)") + " (" + Math.min(2, bpCount) + "/2)", bpCount >= 2]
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

// Tab 3 · Aşırı öğrenme (Core Mission 4: "Ezberledi mi, öğrendi mi?" — Same Split 8+8 vs Small Net)
function nnOverfitTab({ s, u, go }) {
  let NN = window.__KODERA_NN__;
  let trainData = NN.DATASETS.noisy.data;
  let testData = NN.DATASETS.noisy.test;

  let [modelSize, setModelSize] = x.useState("huge");
  let [l2On, setL2On] = x.useState(!1);
  let [viewSet, setViewSet] = x.useState("both"); // "train" | "test" | "both"
  let [net, setNet] = x.useState(() => NN.createNetwork([2, 8, 8, 1], "tanh", 55));
  let [wave, setWave] = x.useState({ id: 0, kind: "forward" });
  let [res, setRes] = x.useState(null);
  let [compareRuns, setCompareRuns] = x.useState({ huge: null, small: null });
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

  let showTrain = viewSet !== "test";
  let showTest = viewSet !== "train";

  function sizesFor(key) {
    if (key === "linear") return [2, 1];
    if (key === "simple") return [2, 3, 1];
    return [2, 8, 8, 1];
  }

  function runLabel(key, l2) {
    if (key === "huge") return l2 ? G("8+8 ağ (L2 yumuşatma)|8+8 net (L2 smooth)") : G("8+8 ağ|8+8 net");
    if (key === "simple") return G("Küçük ağ (3 nöron)|Small net (3 neurons)") + (l2 ? " + L2" : "");
    return G("Küçük ağ (Tek nöron)|Small net (1 neuron)") + (l2 ? " + L2" : "");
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

    let entry = {
      label: runLabel(modelSize, l2On),
      train: trained.train,
      test: trained.test
    };
    setCompareRuns(prev => ({
      huge: modelSize === "huge" && !l2On ? entry : prev.huge,
      small: modelSize !== "huge" || l2On ? entry : prev.small
    }));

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
    if (nextSeen.size > 1) k9Check(s, 3, solved);
    u(patch, "nnOverfit", solved ? 3 : null, "train %" + trained.train.acc + " / test %" + trained.test.acc);
  }

  let story = !res
    ? "Aynı veri ayrımında 32 çalıştığı örnek (8'i hatalı etiketli) ve 32 ilk kez gördüğü örnek var. Önce 8+8 ağı, sonra küçük ağı eğitip karşılaştır!|Same split: 32 studied examples (8 mislabeled) and 32 seen for the first time. Train the 8+8 net first, then the small net!"
    : res.test.acc >= 90 && seenModes.size >= 2
    ? "Öğrendi! İlk kez gördüklerinde " + res.test.correct + "/" + res.test.total + " (%" + res.test.acc + ") doğru yaptı!|It learned the real rule! Scored " + res.test.correct + "/" + res.test.total + " (" + res.test.acc + "%) on examples seen for the first time!"
    : res.test.acc >= 90
    ? "İlk kez gördüklerinde %" + res.test.acc + " aldı! Kıyaslamak için bir de Dev beyin (8+8) ile aynı ayrımı çalıştır.|Scored " + res.test.acc + "% on unseen examples! Now also run Huge (8+8) on the same split to compare."
    : "Ezberledi! Çalıştığı örneklerde " +
      res.train.correct + "/" + res.train.total + " (%" + res.train.acc + ") alırken ilk kez gördüklerinde " +
      res.test.correct + "/" + res.test.total + " (%" + res.test.acc + ")'e düştü!|Memorised! Scored " +
      res.train.correct + "/" + res.train.total + " (" + res.train.acc + "%) on studied examples, yet dropped to " +
      res.test.correct + "/" + res.test.total + " (" + res.test.acc + "%) on unseen ones!";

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
            showTrain: showTrain,
            showTest: showTest,
            showTestErrors: !0,
            waveSignal: wave,
            expanded: expanded,
            onToggleExpand: () => setExpanded(v => !v),
            badgeText: res
              ? G("Çalıştığı|Studied") + " %" + res.train.acc + " · " + G("İlk kez|Unseen") + " %" + res.test.acc
              : G("Ezberledi mi, öğrendi mi?|Memorised or learned?"),
            storyText: story
          }),
          W.jsxs("div", {
            className: "nnViewSplit",
            role: "group",
            "aria-label": G("Sahne örnek seçimi|Stage sample view"),
            children: [
              [
                ["train", "Çalıştığı örnekler (32)|Studied examples (32)"],
                ["test", "İlk kez gördükleri (32)|Seen for first time (32)"],
                ["both", "İkisini birlikte göster|Show both"]
              ].map(([key, lbl]) =>
                W.jsx(
                  "button",
                  {
                    type: "button",
                    className: viewSet === key ? "activeTab" : "",
                    "aria-pressed": viewSet === key,
                    onClick: () => setViewSet(key),
                    children: G(lbl)
                  },
                  key
                )
              )
            ]
          }),
          W.jsxs("div", {
            className: "nnSynGuide",
            children: [
              W.jsxs("span", { children: [W.jsx("i", { className: "rlDot dotCyan" }), G("Küreler = Çalıştığı örnekler (8 hatalı)|Spheres = Studied examples (8 noisy)")] }),
              W.jsxs("span", { children: [W.jsx("i", { className: "rlDot dotGold" }), G("Elmaslar = İlk kez gördükleri (Test)|Diamonds = Seen for first time (Test)")] })
            ]
          }),
          res &&
            W.jsxs("div", {
              className: "rlStatsRow",
              children: [
                W.jsxs("div", {
                  className: "rlStatCard",
                  children: [
                    W.jsx("small", { children: G("Çalıştığı örnekler|Studied examples") }),
                    W.jsx("strong", { children: res.train.correct + "/" + res.train.total + " (%" + res.train.acc + ")" }),
                    W.jsx("span", { children: G("32 eğitim örneği (8'i hatalı)|32 training examples (8 noisy)") })
                  ]
                }),
                W.jsxs("div", {
                  className: "rlStatCard",
                  children: [
                    W.jsx("small", { children: G("İlk kez gördükleri|Seen for the first time") }),
                    W.jsx("strong", { children: res.test.correct + "/" + res.test.total + " (%" + res.test.acc + ")" }),
                    W.jsx("span", { children: res.test.acc >= 90 ? G("Kuralı öğrendi!|Learned the rule!") : G("Ezberleme belirtisi!|Sign of memorisation!") })
                  ]
                })
              ]
            }),
          (compareRuns.huge || compareRuns.small) &&
            W.jsxs("div", {
              className: "nnOverfitTable",
              children: [
                W.jsx("small", {
                  className: "nnSubLabel",
                  children: G("Aynı 32 eğitim / 32 test ayrımında kıyaslama|Comparison on the exact same 32 train / 32 test split")
                }),
                W.jsxs("div", {
                  className: "nnCompareRows",
                  children: [
                    W.jsxs("div", {
                      className: "nnCompareHead",
                      children: [
                        W.jsx("span", { children: G("Model|Model") }),
                        W.jsx("span", { children: G("Çalıştığı örnekler|Studied") }),
                        W.jsx("span", { children: G("İlk kez gördükleri|Unseen") })
                      ]
                    }),
                    W.jsxs("div", {
                      className: "nnCompareRow",
                      children: [
                        W.jsx("b", { children: G("8+8 ağ|8+8 net") }),
                        W.jsx("span", { children: compareRuns.huge ? compareRuns.huge.train.correct + "/32 (%" + compareRuns.huge.train.acc + ")" : "—" }),
                        W.jsx("span", { className: compareRuns.huge && compareRuns.huge.test.acc < 90 ? "isWarnTxt" : "", children: compareRuns.huge ? compareRuns.huge.test.correct + "/32 (%" + compareRuns.huge.test.acc + ")" : "—" })
                      ]
                    }),
                    W.jsxs("div", {
                      className: "nnCompareRow",
                      children: [
                        W.jsx("b", { children: compareRuns.small ? compareRuns.small.label : G("Küçük ağ|Small net") }),
                        W.jsx("span", { children: compareRuns.small ? compareRuns.small.train.correct + "/32 (%" + compareRuns.small.train.acc + ")" : "—" }),
                        W.jsx("span", { className: compareRuns.small && compareRuns.small.test.acc >= 90 ? "isGoodTxt" : "", children: compareRuns.small ? compareRuns.small.test.correct + "/32 (%" + compareRuns.small.test.acc + ")" : "—" })
                      ]
                    })
                  ]
                })
              ]
            })
        ]
      }),
      W.jsxs("aside", {
        className: "panel socFlow",
        children: [
          W.jsx("h3", { children: G("Ezberledi mi, öğrendi mi?|Did it memorise or learn?") }),
          W.jsx("p", {
            children: G(
              "8+8 ağ ve küçük ağı aynı eğitim/test ayrımıyla kıyasla: büyük ağ çalıştığı hatalı örnekleri ezberlerken küçük ağ ilk kez gördüklerinde daha iyi sonuç verir.|Compare the 8+8 net and a small net on the same train/test split: the large net memorises noisy studied points while the small net scores higher on unseen ones."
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
              W.jsx("span", { children: G("Sınırı yumuşat (L2 düzenlileştirme aç)|Smooth boundary (Enable L2)") })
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
              [G("8+8 ve küçük ağı kıyasla|Compare 8+8 & small net") + " (" + Math.min(2, seenModes.size) + "/2)", seenModes.size >= 2],
              [G("İlk kez gördüklerinde %90+|90%+ on unseen examples"), !!res && res.test.acc >= 90]
            ].map(([lbl, ok], idx) => W.jsxs("span", { className: ok ? "done" : "", children: [ok && W.jsx(H, {}), lbl] }, idx))
          }),
          res &&
            W.jsx(q, {
              type: res.test.acc >= 90 ? "good" : "warn",
              children:
                res.test.acc >= 90
                  ? seenModes.size >= 2
                    ? G(
                        "Harika! Aynı ayrımda iki ağı kıyasladın ve ilk kez gördüklerinde %" +
                          res.test.acc +
                          " başarı kazandın!|Solved! You compared both models on the same split and hit " +
                          res.test.acc +
                          "% on unseen examples!"
                      )
                    : G(
                        "İlk kez gördüklerinde %" +
                          res.test.acc +
                          " aldı! Kıyaslamayı tamamlamak için bir kez de Dev beyin (8+8, L2 kapalı) ile çalıştır.|Scored " +
                          res.test.acc +
                          "% on unseen examples! Run Huge (8+8, L2 off) once to finish the comparison."
                      )
                  : G(
                      "Ezberleme yakalandı: Çalıştığı örneklerde " +
                        res.train.correct + "/" + res.train.total + " (%" + res.train.acc + ") aldı ama ilk kez gördüklerinde " +
                        res.test.correct + "/" + res.test.total + " (%" + res.test.acc + ")'e düştü! Şimdi küçük ağı ('Sade beyin (3 nöron)') seç veya L2 açıp tekrar dene.|Overfitting caught: " +
                        res.train.correct + "/" + res.train.total + " (" + res.train.acc + "%) on studied examples, but " +
                        res.test.correct + "/" + res.test.total + " (" + res.test.acc + "%) on unseen ones! Pick 'Simple (3)' or enable L2 and retrain."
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

// Tab 4 · Kendi verim (Extra Experiment 1: Click + Keyboard Position Entry + Two-Colour 4-Point Rule + Overlap Hint)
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
  let [kbX, setKbX] = x.useState(-0.4);
  let [kbY, setKbY] = x.useState(0.4);
  let [layers, setLayers] = x.useState(1);
  let [neurons, setNeurons] = x.useState(6);
  let [act, setAct] = x.useState("tanh");
  let [net, setNet] = x.useState(() => NN.createNetwork([2, 6, 1], "tanh", 88));
  let [wave, setWave] = x.useState({ id: 0, kind: "forward" });
  let [expanded, setExpanded] = x.useState(!1);

  let evalNow = NN.evaluate(net, points);
  let cyanCount = points.filter(p => p.y === 1).length;
  let coralCount = points.filter(p => p.y === 0).length;
  let hasCyan = cyanCount > 0;
  let hasCoral = coralCount > 0;

  let overlapSet = x.useMemo(() => {
    let set = new Set();
    for (let i = 0; i < points.length; i++) {
      for (let j = i + 1; j < points.length; j++) {
        if (points[i].y !== points[j].y && Math.hypot(points[i].x1 - points[j].x1, points[i].x2 - points[j].x2) < 0.34) {
          set.add(i);
          set.add(j);
        }
      }
    }
    return set;
  }, [points]);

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
    let cx = Math.max(-0.95, Math.min(0.95, +Number(x1).toFixed(2)));
    let cy = Math.max(-0.95, Math.min(0.95, +Number(x2).toFixed(2)));
    if (!Number.isFinite(cx) || !Number.isFinite(cy)) return;
    setPoints(prev => [...prev.slice(-59), { x1: cx, x2: cy, y: brush }]);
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
                children: [W.jsx("i", { className: "rlDot dotCyan" }), G("Mavi nokta|Cyan point")]
              }),
              W.jsxs("button", {
                type: "button",
                className: brush === 0 ? "activeTab" : "",
                "aria-pressed": brush === 0,
                onClick: () => setBrush(0),
                children: [W.jsx("i", { className: "rlDot dotCoral" }), G("Mercan nokta|Coral point")]
              }),
              W.jsx("button", {
                type: "button",
                onClick: () => setPoints(prev => prev.slice(0, -1)),
                disabled: !points.length,
                children: G("Son noktayı sil|Undo")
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
            highlightIndices: net.epoch > 0 && evalNow.acc < 85 && overlapSet.size ? overlapSet : null,
            waveSignal: wave,
            initialView: 2,
            paintMode: !0,
            expanded: expanded,
            onToggleExpand: () => setExpanded(v => !v),
            badgeText: G("Kendi verim|My data") + " · " + points.length + " " + G("nokta|points"),
            storyText: "Renk seçip sahneye tıklayarak veya alttaki X–Y konum girişiyle nokta koy; iki renkten toplam en az 4 yeni nokta ekleyip eğit!|Pick a colour and click the stage or enter X–Y coordinates below; add at least 4 new points across both colours and train!",
            onTerrainClick: addPoint
          }),
          !k7FlatView() &&
            W.jsxs("div", {
              className: "nnCoordBar",
              children: [
                W.jsx("small", { children: G("Klavye ile konum girişi|Keyboard position entry") }),
                W.jsxs("div", {
                  className: "nnCoordInputs",
                  children: [
                    W.jsxs("label", {
                      children: [
                        "X ",
                        W.jsx("input", {
                          type: "number",
                          min: -0.95,
                          max: 0.95,
                          step: 0.1,
                          value: kbX,
                          "aria-label": G("X konumu|X position"),
                          onChange: ev => setKbX(Number(ev.target.value))
                        })
                      ]
                    }),
                    W.jsxs("label", {
                      children: [
                        "Y ",
                        W.jsx("input", {
                          type: "number",
                          min: -0.95,
                          max: 0.95,
                          step: 0.1,
                          value: kbY,
                          "aria-label": G("Y konumu|Y position"),
                          onChange: ev => setKbY(Number(ev.target.value))
                        })
                      ]
                    }),
                    W.jsx("button", {
                      type: "button",
                      onClick: () => addPoint(kbX, kbY),
                      children: G("Nokta ekle|Add point")
                    })
                  ]
                })
              ]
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
              W.jsx("h3", { children: G("Kendi verini eğit|Train your own data") }),
              W.jsx("span", {
                className: "tag " + (evalNow.acc >= 85 ? "good" : "warn"),
                children: evalNow.correct + "/" + evalNow.total + " (%" + evalNow.acc + ")"
              })
            ]
          }),
          W.jsx(q, {
            type: addedCount >= 4 && hasCyan && hasCoral ? "good" : "",
            children: G(
              "Koşul: İki renkten toplam en az 4 yeni nokta ekle (" +
                Math.min(4, addedCount) + "/4 · Mavi: " + cyanCount + ", Mercan: " + coralCount + ").|" +
                "Rule: Add at least 4 new points across both colours (" +
                Math.min(4, addedCount) + "/4 · Cyan: " + cyanCount + ", Coral: " + coralCount + ")."
            )
          }),
          net.epoch > 0 &&
            evalNow.acc < 85 &&
            W.jsx(q, {
              type: "warn",
              children: G(
                "Doğruluk %85 altında (%" + evalNow.acc + "). Farklı renklerden üst üste binen veya çakışan noktaları incele" +
                  (overlapSet.size ? " (" + overlapSet.size + " çakışan nokta mor halkayla işaretlendi)" : "") +
                  "; gerekirse noktaları ayrı bölgelere koyup yeniden eğit ya da gizli katman ekle.|" +
                  "Accuracy is below 85% (" + evalNow.acc + "%). Inspect any overlapping opposite-colour points" +
                  (overlapSet.size ? " (" + overlapSet.size + " overlapping points are marked in purple)" : "") +
                  "; separate them and retrain, or add a hidden layer."
              )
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
              [G("4+ yeni nokta ekle|Add 4+ new points") + " (" + Math.min(4, addedCount) + "/4)", addedCount >= 4],
              [G("İki renkten de olsun|Both colours present"), hasCyan && hasCoral],
              [G("%85+ doğru|85%+ accuracy"), evalNow.acc >= 85]
            ].map(([lbl, ok], idx) => W.jsxs("span", { className: ok ? "done" : "", children: [ok && W.jsx(H, {}), lbl] }, idx))
          }),
          W.jsx(nnLossChart, {
            lossHistory: net.lossHistory,
            accHistory: net.accHistory,
            currentAcc: evalNow.acc,
            currentLoss: evalNow.loss
          })
        ]
      })
    ]
  });
}

// Tab 5 · Ağ düellosu (Extra Experiment 2: Same Data Race + Disagreement Close-Up + Watering Bridge)
function nnDuelTab({ s, u }) {
  let NN = window.__KODERA_NN__;
  let [dsKey, setDsKey] = x.useState("ring");
  let [netA, setNetA] = x.useState(() => NN.createNetwork([2, 1], "tanh", 33));
  let [netB, setNetB] = x.useState(() => NN.createNetwork([2, 6, 4, 1], "tanh", 33));
  let [resA, setResA] = x.useState(null);
  let [resB, setResB] = x.useState(null);
  let [wave, setWave] = x.useState({ id: 0, kind: "forward" });
  let [spotlightPos, setSpotlightPos] = x.useState(0);
  let [ans, setAns] = x.useState(-1);

  let data = NN.DATASETS[dsKey].data;
  typeof k9UseLive === "function" && k9UseLive("brain", 5, {
    ran: !!resA,
    accA: resA ? resA.train.acc : null,
    accB: resB ? resB.train.acc : null
  });

  let diffItems = x.useMemo(() => {
    if (!resA || !resB) return [];
    let out = [];
    for (let i = 0; i < data.length; i++) {
      let pt = data[i];
      let pA = NN.forward(netA, pt.x1, pt.x2).prob;
      let pB = NN.forward(netB, pt.x1, pt.x2).prob;
      let cA = pA >= 0.5 ? 1 : 0;
      let cB = pB >= 0.5 ? 1 : 0;
      if (cA !== cB) {
        out.push({
          idx: i,
          pt: pt,
          pA: Math.round(pA * 100),
          pB: Math.round(pB * 100),
          okA: cA === pt.y,
          okB: cB === pt.y
        });
      }
    }
    out.sort((a, b) => (b.okB && !b.okA ? 1 : 0) - (a.okB && !a.okA ? 1 : 0));
    return out;
  }, [resA, resB, netA, netB, data]);

  let spotlight = diffItems.length ? diffItems[spotlightPos % diffItems.length] : null;

  function switchDs(key) {
    setDsKey(key);
    let deepSizes = key === "spiral" ? [2, 8, 6, 1] : [2, 6, 4, 1];
    setNetA(NN.createNetwork([2, 1], "tanh", key === "spiral" ? 44 : 33));
    setNetB(NN.createNetwork(deepSizes, "tanh", key === "spiral" ? 44 : 33));
    setResA(null);
    setResB(null);
    setSpotlightPos(0);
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
    setSpotlightPos(0);
    setWave(w => ({ id: w.id + 1, kind: "backprop" }));
    u({ duelDone: !0, epochs: (s.epochs || 0) + epochs }, "nnDuel", null, "A:%" + a.train.acc + " vs B:%" + b.train.acc);
  }

  function pickAns(idx) {
    setAns(idx);
    if (resA) k9Check(s, 5, idx === 1);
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
              ),
              W.jsx("span", {
                className: "tag",
                children: G("Aynı |Same ") + data.length + " " + G("veri noktası|data points")
              })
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
                  W.jsx("h3", { children: G("A · Sığ ağ (0 gizli) [2→1]|A · Shallow (0 hidden) [2→1]") }),
                  W.jsx("span", {
                    className: "tag warn",
                    children: resA ? resA.train.correct + "/" + resA.train.total + " (%" + resA.train.acc + ")" : G("Hazır|Ready")
                  })
                ]
              }),
              W.jsx(nn3DStage, {
                net: netA,
                data: data,
                sampleIdx: spotlight ? spotlight.idx : -1,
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
                        ? G("B · Derin ağ [2→8→6→1]|B · Deep net [2→8→6→1]")
                        : G("B · Derin ağ [2→6→4→1]|B · Deep net [2→6→4→1]")
                  }),
                  W.jsx("span", {
                    className: "tag good",
                    children: resB ? resB.train.correct + "/" + resB.train.total + " (%" + resB.train.acc + ")" : G("Hazır|Ready")
                  })
                ]
              }),
              W.jsx(nn3DStage, {
                net: netB,
                data: data,
                sampleIdx: spotlight ? spotlight.idx : -1,
                waveSignal: wave,
                compact: !0,
                badgeText: G("Derin|Deep") + (resB ? " · %" + resB.train.acc : "")
              }),
              W.jsx(nnLossChart, { lossHistory: netB.lossHistory, accHistory: netB.accHistory })
            ]
          })
        ]
      }),
      spotlight &&
        W.jsxs("section", {
          className: "panel socFlow nnSpotlightCard",
          children: [
            W.jsxs("div", {
              className: "line spread wrapLine",
              children: [
                W.jsx("h3", { children: G("Yakın inceleme: İki ağın farklı karar verdiği örnek|Close-up: An example where both networks disagreed") }),
                diffItems.length > 1 &&
                  W.jsx("button", {
                    type: "button",
                    onClick: () => setSpotlightPos(p => (p + 1) % diffItems.length),
                    children: G("Başka fark örneği|Next differing point") + " (" + ((spotlightPos % diffItems.length) + 1) + "/" + diffItems.length + ")"
                  })
              ]
            }),
            W.jsxs("div", {
              className: "nnSpotlightGrid",
              children: [
                W.jsxs("svg", {
                  viewBox: "0 0 120 120",
                  className: "nnZoomSvg",
                  role: "img",
                  "aria-label": G("Seçili örneğin yakın görünümü|Zoomed view of selected example"),
                  children: [
                    W.jsx("rect", { x: 2, y: 2, width: 116, height: 116, rx: 12, fill: "var(--sub)", stroke: "var(--line)" }),
                    W.jsx("line", { x1: 60, y1: 6, x2: 60, y2: 114, stroke: "var(--line)", strokeDasharray: "3 3" }),
                    W.jsx("line", { x1: 6, y1: 60, x2: 114, y2: 60, stroke: "var(--line)", strokeDasharray: "3 3" }),
                    data.map((p, idx) => {
                      let cx = 60 + p.x1 * 48;
                      let cy = 60 - p.x2 * 48;
                      let isSpot = idx === spotlight.idx;
                      return W.jsxs(
                        "g",
                        {
                          children: [
                            isSpot && W.jsx("circle", { cx: cx, cy: cy, r: 10.5, fill: "none", stroke: "#f59e0b", strokeWidth: 2.5 }),
                            W.jsx("circle", {
                              cx: cx,
                              cy: cy,
                              r: isSpot ? 6 : 3.2,
                              fill: p.y === 1 ? "#0284c7" : "#e11d48",
                              opacity: isSpot ? 1 : 0.45
                            })
                          ]
                        },
                        idx
                      );
                    })
                  ]
                }),
                W.jsxs("div", {
                  className: "nnCompare3",
                  children: [
                    W.jsxs("div", {
                      className: "rlStatCard",
                      children: [
                        W.jsx("small", { children: G("Seçili örnek · #|Selected point · #") + (spotlight.idx + 1) }),
                        W.jsxs("strong", {
                          children: [
                            W.jsx("i", { className: "rlDot " + (spotlight.pt.y === 1 ? "dotCyan" : "dotCoral") }),
                            " ",
                            spotlight.pt.y === 1 ? G("Mavi|Cyan") : G("Mercan|Coral")
                          ]
                        }),
                        W.jsx("span", { children: "x₁=" + spotlight.pt.x1.toFixed(2) + ", x₂=" + spotlight.pt.x2.toFixed(2) })
                      ]
                    }),
                    W.jsxs("div", {
                      className: "rlStatCard",
                      children: [
                        W.jsx("small", { children: G("A · Sığ ağ kararı|A · Shallow call") }),
                        W.jsx("strong", { children: "%" + spotlight.pA + " " + G("Mavi|Cyan") }),
                        W.jsx("span", { className: spotlight.okA ? "isGoodTxt" : "isWarnTxt", children: spotlight.okA ? G("Doğru|Correct") : G("Yanlış (tek çizgi yetmedi)|Wrong (line couldn’t bend)") })
                      ]
                    }),
                    W.jsxs("div", {
                      className: "rlStatCard",
                      children: [
                        W.jsx("small", { children: G("B · Derin ağ kararı|B · Deep call") }),
                        W.jsx("strong", { children: "%" + spotlight.pB + " " + G("Mavi|Cyan") }),
                        W.jsx("span", { className: spotlight.okB ? "isGoodTxt" : "isWarnTxt", children: spotlight.okB ? G("Doğru (eğri sınır ayırdı)|Correct (curved boundary)") : G("Yanlış|Wrong") })
                      ]
                    })
                  ]
                })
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
                "İki ağı karşılaştır! B'nin yüzeyi halka/sarmal gibi büküp çok daha yüksek doğruluğa çıkmasını sağlayan temel fark nedir?|Compare both networks! What let Net B bend around the ring/spiral to achieve much higher accuracy?"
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
                        "Doğru! Gizli katmanlar birleşerek sınırı kubbe ya da sarmal gibi büküp zor şekilleri çözer.|Correct! Hidden layers combine to bend the boundary into domes or spirals to solve hard shapes."
                      )
                    : G(
                        "İki sahneye tekrar bak: Sığ ağ düz çizgide kalırken, derin ağ sınırı halka/sarmal gibi büktü.|Look at both stages again: shallow stays flat, while deep bends into a ring/spiral."
                      )
              })
          ]
        }),
      W.jsxs("section", {
        className: "panel nnBridgeCard",
        children: [
          W.jsxs("div", {
            className: "socFlow",
            children: [
              W.jsx("b", { children: G("Sulama uygulamasına geçiş|Next: Watering practice") }),
              W.jsx("p", {
                children: G(
                  "Renk kararında noktaların konumu nasıl Mavi veya Mercan tahminini belirliyorsa, sulama kararında da toprağın kuruluğu ve etiket bilgisi aynı mantıkla sula/sulama olasılığını belirler.|Just as point positions drive the Cyan or Coral colour decision here, soil dryness and sticker signals drive the water/skip probability in the watering practice using the same decision rule."
                )
              })
            ]
          }),
          W.jsxs("button", {
            type: "button",
            className: "accent",
            onClick: () => {
              location.hash = "#brain/practice";
            },
            children: [G("Sulama uygulamasına geç|Open watering practice"), W.jsx(F, {})]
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
              "Bu yapay sinir ağı stüdyosu tarayıcıda tamamen çevrim dışı çalışır.|This neural network studio runs 100% offline in your browser."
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
