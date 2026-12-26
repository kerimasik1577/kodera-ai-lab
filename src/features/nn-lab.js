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
function nnDetails(content, title = "Teknik ayrıntılar|Technical details") {
  return x.createElement("details", { className: "nnHowDetails" },
    x.createElement("summary", null, G(title)),
    x.createElement("div", { className: "socFlow nnHowBody" }, ...content));
}

function nnColour(y) {
  return G(y ? "Mavi|Blue" : "Mercan|Coral");
}

function nnPct(p) {
  return G("%" + p + "|" + p + "%");
}

function nnProbabilityChange({ trueY, probBefore, probAfter }) {
  if (trueY == null || probBefore == null || probAfter == null) return "";
  const a = trueY ? probBefore : 100 - probBefore;
  const b = trueY ? probAfter : 100 - probAfter;
  const change = b > a ? "arttı|increased" : b < a ? "azaldı|decreased" : "aynı görünüyor|looks unchanged";
  return nnColour(trueY) + G(" olasılığı | probability ") + G(change) + " · " + nnPct(a) + " → " + nnPct(b);
}

function nnFirstScores({ initCorrect, manualCorrect, trainedCorrect, total }) {
  return [["Başlangıç|Initial", initCorrect], ["Elle ayardan sonra|After manual changes", manualCorrect],
    ["Eğitimden sonra|After training", trainedCorrect]].map(([label, value]) =>
      G(label) + " · " + (value == null ? "—" : value + "/" + total + " (" + nnPct(Math.round(value * 100 / total)) + ")")
  );
}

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
  let [wave, setWave] = x.useState({ id: 0, kind: "forward" });
  const [manualCorrect, setManualCorrect] = x.useState(null);
  let [touched, setTouched] = x.useState(!1);
  let [sessionSteps, setSessionSteps] = x.useState(0);
  let [viewChanged, setViewChanged] = x.useState(!1);
  let [expanded, setExpanded] = x.useState(!1);

  let evalNow = NN.evaluate(net, data);
  let wrongCount = evalNow.total - evalNow.correct;
  let initCorrect = x.useMemo(() => NN.evaluate(makeInitialNet(), data).correct, []);
  const scores = { initCorrect, total: evalNow.total, manualCorrect, trainedCorrect: sessionSteps ? evalNow.correct : null };
  typeof k9UseLive === "function" && k9UseLive("brain", 0, {
    epochs: net.epoch,
    sessionSteps: sessionSteps,
    acc: evalNow.acc,
    correct: evalNow.correct,
    ...scores,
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
    setManualCorrect(ev.correct);
    setSessionSteps(0);
    setPrevNet(null);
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
    setManualCorrect(null);
    setPrevNet(null);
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
              W.jsx("div", {
                className: "socFlow", "aria-live": "polite",
                children: nnFirstScores(scores).map((text, i) => W.jsx("b", { children: text }, i))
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
    { label: "Tek çizgiyle ayır|Separate with one line", sizes: [2, 1] },
    { label: "Yardımcılarla ayır|Separate with helpers", sizes: [2, 6, 1] },
    { label: "Daha fazla yardımcı kullan|Use more helpers", sizes: [2, 6, 4, 1] }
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
    trained: net.epoch > 0,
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
          flatY: cF,
          deepY: cD,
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
      setPredict(null);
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
      setDeepBest(res.train.acc);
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
      ? "Tek çizgiyi eğit. İki rengi ayırabildi mi?|Train the single line. Could it separate the two colours?"
      : diffPoints.length
      ? "Mor halkalı " + diffPoints.length + " noktada tek çizgi ile yardımcı katman farklı karar verdi; kesik çizgi tek çizginin yetmediği yeri gösteriyor!|" + diffPoints.length + " purple-ringed points got different calls from the single line vs helper layer; the dashed line marks where one line fell short!"
      : evalNow.acc >= 90
      ? "Yardımcı katman yüzeyi bükerek %" + evalNow.acc + " doğruluğa ulaştı! Tek çizgiyi de aynı veride eğitip farklı karar noktalarını kıyaslayabilirsin.|The helper layer bent the boundary to " + evalNow.acc + "%! Train the single line on this same data too to compare disagreed points."
      : "Yardımcıları eğit. Aynı topları nasıl ayırdıklarını izle.|Train the helpers. Watch how they sort the same balls.";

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
                                (focusedDiff.pt.y === 1 ? G("Gerçek: Mavi|True: Blue") : G("Gerçek: Mercan|True: Coral"))
                            }),
                            W.jsx("span", {
                              children:
                                G("Tek çizginin tahmini|Line prediction") + ": " + nnColour(focusedDiff.flatY) +
                                (focusedDiff.flatOk ? G(" (doğru)| (right)") : G(" (yanlış)| (wrong)")) + " · " +
                                G("Yardımcıların tahmini|Helpers predict") + ": " + nnColour(focusedDiff.deepY) +
                                (focusedDiff.deepOk ? G(" (doğru)| (right)") : G(" (yanlış)| (wrong)"))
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
              dsKey === "ring" ? "Ortadaki topları çevresindeki halkadan tek düz çizgiyle ayırabilir misin?|Can a single straight line separate the centre from the outer ring?" :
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
          nnDetails([G("Ağ yapısı|Network shape") + ": " + archDefs[archIdx].sizes.join(" → ")]),
          W.jsxs("button", {
            type: "button",
            className: "accent wide",
            onClick: trainCurrent,
            children: [W.jsx(ba, {}), G(archIdx === 2 ? "120 adım eğit|Train 120 steps" : "100 adım eğit|Train 100 steps")]
          }),
          archIdx === 0 &&
            flatBest !== null &&
            W.jsx(q, {
              type: "warn",
              children: G(
                "Tek çizgi %" + flatBest + " doğru ayırdı. Şimdi “Yardımcılarla ayır”ı seç ve tekrar eğit.|One line scored " + flatBest + "%. Choose “Separate with helpers” and train again."
              )
            }),
          archIdx > 0 && net.epoch > 0 &&
            evalNow.acc >= 90 &&
            W.jsx(q, {
              type: "good",
              children: G(
                "Harika! Yardımcı katman aynı veride %" + evalNow.acc + " doğruluğa ulaştı." +
                  (diffPoints.length ? " Mor halkalı " + diffPoints.length + " noktada tek çizginin yetmediği yeri görebilirsin." : "") +
                  "|Awesome! The helper layer reached " + evalNow.acc + "% on the same data." +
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
    trueY: sample.y,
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
      ...prev.slice(-1),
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
      ? bpCount < 2
        ? "Bir kez daha tahmin et ve hatayı düzelt.|Predict and fix the error once more."
        : "İki döngü tamamlandı. Gerçek rengin olasılığı nasıl değişti?|Two cycles complete. How did the probability of the true colour change?"
      : stage === "forward"
      ? "Tahmin hazır. Şimdi “Hatayı düzelt”e bas.|Prediction ready. Press “Fix error”."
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
                ? nnColour(sample.y) + " " + nnPct(sample.y ? livePct : 100 - livePct)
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
                disabled: stage !== "forward",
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
            className: "nnCompare3 nnProbabilities", "aria-live": "polite",
            children: [
              W.jsxs("div", { className: "rlStatCard", children: [
                W.jsx("small", { children: G("Gerçek renk|True colour") }),
                W.jsx("strong", { children: nnColour(sample.y) })
              ] }),
              ...[activeReport ? activeReport.probBefore : livePct, activeReport?.probAfter].map((blue, i) =>
                x.createElement("div", { className: "rlStatCard", key: i },
                  x.createElement("small", null, G(i ? "Yeni tahmin|New guess" : "Önceki tahmin|Previous guess")),
                  ...[1, 0].map(y => x.createElement(y === sample.y ? "b" : "span", { key: y },
                    nnColour(y) + " " + (blue == null ? "—" : nnPct(y ? blue : 100 - blue)))))
              )
            ]
          }),
          W.jsx("small", { children: G("Bu yüzdeler tek bir topun renk olasılıkları. Doğruluk ise tüm toplarda doğru tahminlerin oranı.|These are colour probabilities for one ball. Accuracy is the share of correct guesses across all balls.") }),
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
                        W.jsx("b", { children: (cy?.num ?? idx + 1) + ". " + G("Döngü|Cycle") }),
                        W.jsx("small", {
                          children: cy
                            ? G("Top #|Ball #") + (cy.sampleIdx + 1)
                            : idx === cycles.length
                            ? (stage === "forward" ? G("Şimdi düzelt|Fix now") : G("Tahmin et|Predict"))
                            : G("Bekliyor|Waiting")
                        })
                      ]
                    }),
                    cy
                      ? W.jsx("small", {
                          children: nnProbabilityChange(cy)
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
                    children: nnProbabilityChange(activeReport) + (activeReport.worsened
                      ? G(". Daha küçük bir adım dene. Büyük adımlar diğer toplardaki tahminleri bozabilir.|. Try a smaller step. Large steps may hurt predictions on other balls.") : "")
                  }),
                  nnDetails([
                    W.jsx("small", { children: G("Bu topun kaybı|Loss on this ball") + ": " + activeReport.lossBefore + " → " + activeReport.lossAfter }),
                    W.jsx("small", { children: G("Genel kayıp|Overall loss") + ": " + activeReport.overallLossBefore.toFixed(2) + " → " + activeReport.overallLossAfter.toFixed(2) }),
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
                  ])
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
  const [compareRuns, setCompareRuns] = x.useState([]);
  const res = compareRuns.at(-1);
  const compared = compareRuns.length === 2;
  let [sawGap, setSawGap] = x.useState(!1);
  let [expanded, setExpanded] = x.useState(!1);
  typeof k9UseLive === "function" && k9UseLive("brain", 3, {
    lastModel: res?.modelSize, lastL2: res?.l2On, sawGap,
    pending: !!res && (res.modelSize !== modelSize || res.l2On !== l2On),
    modelSize: modelSize,
    l2On: l2On,
    seenCount: compareRuns.length,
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
    const name = key === "huge" ? "Dev beyin|Huge" : key === "simple" ? "Sade beyin|Simple" : "Tek nöron|Single";
    return G(name) + (l2 ? G(" (yumuşatılmış)| (smoothed)") : "");
  }

  function runExperiment() {
    let fresh = NN.createNetwork(sizesFor(modelSize), "tanh", 55);
    let trained = NN.trainEpochs(fresh, trainData, 260, {
      lr: 0.1,
      l2: l2On ? 0.05 : 0,
      testData: testData
    });
    setNet(trained.net);
    setWave(w => ({ id: w.id + 1, kind: "backprop" }));

    const key = modelSize + (l2On ? "_l2" : "_raw");
    const entry = { key, modelSize, l2On, train: trained.train, test: trained.test };
    const nextRuns = [...compareRuns.filter(run => run.key !== key).slice(-1), entry];
    setCompareRuns(nextRuns);
    let hasGap = trained.train.acc - trained.test.acc >= 10 || trained.test.acc < 90;
    let nextSawGap = sawGap || hasGap;
    setSawGap(nextSawGap);

    let solved = trained.test.acc >= 90 && (nextRuns.length >= 2 || nextSawGap);
    let patch = {
      epochs: (s.epochs || 0) + 260,
      testAcc: Math.max(s.testAcc || 0, trained.test.acc)
    };
    if (solved) patch.overfitFixed = !0;
    if (nextRuns.length > 1) k9Check(s, 3, solved);
    u(patch, "nnOverfit", solved ? 3 : null, "train %" + trained.train.acc + " / test %" + trained.test.acc);
  }

  const story = !res
    ? "İki model de aynı 32 topla çalışacak. Sınavda 32 yeni top görecekler. Sence hangisi daha başarılı olacak?|Both models study the same 32 balls and take a test with 32 new balls. Which will do better?"
    : compared
    ? "İki modelin yeni toplardaki doğru sayılarını karşılaştır.|Compare the number of correct guesses on new balls."
    : "İlk sonuç hazır. Başka bir model seç ve aynı sınavı uygula.|First result ready. Pick another model and run the same test.";
  const [first, second] = compareRuns;
  const winner = compared && first.test.correct !== second.test.correct
    ? (first.test.correct > second.test.correct ? first : second) : null;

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
                    W.jsx("span", { children: G("Sınav puanı|Test score") })
                  ]
                })
              ]
            }),
          res &&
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
                    ...compareRuns.map(run => W.jsxs("div", {
                      className: "nnCompareRow",
                      children: [
                        W.jsx("b", { children: runLabel(run.modelSize, run.l2On) }),
                        ...[run.train, run.test].map((r, i) => W.jsx("span", {
                          className: i && run === winner ? "isGoodTxt" : "",
                          children: r.correct + "/" + r.total + " (" + nnPct(r.acc) + ")"
                        }, i))
                      ]
                    }, run.key))
                  ]
                })
              ]
            })
        ]
      }),
      W.jsxs("aside", {
        className: "panel socFlow",
        children: [
          W.jsx("h3", { children: G(compared ? "Sınav sonuçlarını karşılaştır|Compare test results" : "Yeni toplarda hangi model daha başarılı olur?|Which model will do better on new balls?") }),
          W.jsx("p", { children: res
            ? G("Son sınav|Last test") + " · " + runLabel(res.modelSize, res.l2On) + " · " + nnPct(res.test.acc)
            : G("Tahminini yap, sonra iki modeli aynı sınavda dene. Yanlış tahmin puan kaybettirmez.|Make a guess, then try two models on the same test. Wrong guesses cost no points.") }),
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
          W.jsxs("button", {
            type: "button",
            className: "accent wide",
            onClick: runExperiment,
            children: [W.jsx(ba, {}), G("260 adım eğit ve sınav yap|Train 260 & run exam")]
          }),
          W.jsx("div", {
            className: "checkpoints",
            children: [
              [G("İki ayarı kıyasla|Compare two setups") + " (" + Math.min(2, compareRuns.length) + "/2)", compareRuns.length >= 2],
              [G("İlk kez gördüklerinde %90+|90%+ on unseen examples"), !!res && res.test.acc >= 90]
            ].map(([lbl, ok], idx) => W.jsxs("span", { className: ok ? "done" : "", children: [ok && W.jsx(H, {}), lbl] }, idx))
          }),
          compared ? W.jsx(q, {
            children: (winner
              ? runLabel(winner.modelSize, winner.l2On) + G(" bu sınavda daha çok topu doğru ayırdı.| got more balls right on this test.")
              : G("İki ayar bu sınavda eşit puan aldı.|Both settings tied on this test.")) +
              G(" Çalışma puanı yüksekken sınav puanının düşmesi, modelin örnekleri ezberlediğine işaret edebilir. Küçük model her zaman daha iyi değildir. Karar vermek için yeni örneklerdeki sonuçları karşılaştır.|A high study score and a lower test score can signal memorisation. Smaller models are not always better. Compare results on unseen examples to decide.")
          }) : res && W.jsx(q, { children: G(story) }),
          nnDetails([
            W.jsxs("label", {
              className: "rlToggle",
              children: [
                W.jsx("input", { type: "checkbox", checked: l2On, onChange: ev => setL2On(ev.target.checked) }),
                W.jsx("span", { children: G("Sınırı yumuşat (L2 düzenlileştirme aç)|Smooth boundary (Enable L2)") })
              ]
            }),
            W.jsx(nnLossChart, {
              lossHistory: net.lossHistory,
              accHistory: net.accHistory,
              testAccHistory: net.testAccHistory
            })
          ]),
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
  const addedCount = points.filter(p => p.student).length;
  const [trainedPoints, setTrainedPoints] = x.useState(null);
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
        if (points[i].y !== points[j].y && points[i].x1 === points[j].x1 && points[i].x2 === points[j].x2) {
          set.add(i);
          set.add(j);
        }
      }
    }
    return set;
  }, [points]);

  typeof k9UseLive === "function" && k9UseLive("brain", 4, {
    conflicts: overlapSet.size,
    trained: trainedPoints === points,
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
    setTrainedPoints(null);
    setNet(NN.createNetwork(buildSizes(lc, nc), ac, 88));
  }

  function addPoint(x1, x2) {
    let cx = Math.max(-0.95, Math.min(0.95, +Number(x1).toFixed(2)));
    let cy = Math.max(-0.95, Math.min(0.95, +Number(x2).toFixed(2)));
    if (!Number.isFinite(cx) || !Number.isFinite(cy)) return;
    setPoints(prev => [...prev.slice(-59), { x1: cx, x2: cy, y: brush, student: true }]);
  }

  function trainCustom() {
    if (points.length < 4) return;
    let res = NN.trainEpochs(net, points, 90, { lr: 0.085 });
    setTrainedPoints(points);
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
                },
                children: G("Temizle|Clear")
              })
            ]
          }),
          W.jsx(nn3DStage, {
            net: net,
            data: points,
            highlightIndices: overlapSet,
            waveSignal: wave,
            initialView: 2,
            paintMode: !0,
            expanded: expanded,
            onToggleExpand: () => setExpanded(v => !v),
            badgeText: G("Kendi verim|My data") + " · " + points.length + " " + G("nokta|points"),
            storyText: "Renk seçip sahneye tıklayarak veya X–Y konum girişiyle nokta koy; iki renkten toplam en az 4 yeni nokta ekleyip eğit!|Pick a colour and click the stage or enter X–Y coordinates below; add at least 4 new points across both colours and train!",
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
                },
                children: G("Halka şablonu|Ring preset")
              }),
              W.jsx("button", {
                type: "button",
                onClick: () => {
                  setPoints(NN.DATASETS.spiral.data.slice(0, 30));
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
          W.jsx("b", { children: G("Hazır noktalar|Preset points") + ": " + (points.length - addedCount) +
            " · " + G("Senin eklediklerin|Your points") + ": " + addedCount }),
          W.jsx("small", { children: G("Büyük işaretler senin eklediğin noktalar.|Larger markers are your points.") }),
          W.jsx("small", { children: nnColour(1) + ": " + cyanCount + " · " + nnColour(0) + ": " + coralCount }),
          overlapSet.size > 0 ? W.jsxs("div", {
            className: "socFlow nnConflict", role: "status", children: [
              W.jsx(q, { type: "warn", children: G("Mor halkalı noktalar aynı yerde ama farklı renkte. Robot yalnızca konuma bakarak onları ayıramaz. Bir noktayı silip başka yere ekle veya hatalı rengini düzelt. İkisi de doğruysa robotun boyut gibi ek bir bilgiye ihtiyacı var.|Purple rings mark different colours at the same position. Position alone cannot distinguish them. Remove a point and place it elsewhere or correct its colour. If both are right, the robot needs another clue such as size.") }),
              ...Array.from(overlapSet, i => x.createElement("div", { className: "line wrapLine", key: i },
                "#" + (i + 1) + " " + G(points[i].student ? "Senin|Yours" : "Hazır|Preset") + " · " + nnColour(points[i].y),
                x.createElement("button", { type: "button", onClick: () => setPoints(prev => prev.filter((_, j) => j !== i)) },
                  G("Sil|Remove") + " #" + (i + 1)),
                x.createElement("button", { type: "button", onClick: () => setPoints(prev => prev.map((p, j) => j === i ? { ...p, y: 1 - p.y } : p)) },
                  "#" + (i + 1) + " → " + nnColour(1 - points[i].y))))
            ]
          }) : trainedPoints === points && evalNow.acc < 85 && W.jsx(q, { type: "warn",
            children: G("Sarı halkaları incele. Hatalı bir renk varsa düzelt veya yeni örnekler ekleyip tekrar eğit.|Check the yellow rings. Correct mislabeled colours or add examples and train again.") }),
          nnDetails([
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
          ], "Gelişmiş ayarlar|Advanced settings"),
          W.jsx("div", {
            className: "line checkpoints",
            children: [
              [G("4+ yeni nokta ekle|Add 4+ new points") + " (" + Math.min(4, addedCount) + "/4)", addedCount >= 4],
              [G("İki renkten de olsun|Both colours present"), hasCyan && hasCoral],
              [G("%85+ doğru|85%+ accuracy"), evalNow.acc >= 85]
            ].map(([lbl, ok], idx) => W.jsxs("span", { className: ok ? "done" : "", children: [ok && W.jsx(H, {}), lbl] }, idx))
          }),
          nnDetails([W.jsx(nnLossChart, {
            lossHistory: net.lossHistory,
            accHistory: net.accHistory,
            currentAcc: evalNow.acc,
            currentLoss: evalNow.loss
          })])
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
  const secondWon = resA && resB && resB.train.correct > resA.train.correct;
  const tie = resA && resB && resA.train.correct === resB.train.correct;
  typeof k9UseLive === "function" && k9UseLive("brain", 5, {
    answered: ans === 1,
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
    setAns(-1);
    setDsKey(key);
    let deepSizes = key === "spiral" ? [2, 8, 6, 1] : [2, 6, 4, 1];
    setNetA(NN.createNetwork([2, 1], "tanh", key === "spiral" ? 44 : 33));
    setNetB(NN.createNetwork(deepSizes, "tanh", key === "spiral" ? 44 : 33));
    setResA(null);
    setResB(null);
    setSpotlightPos(0);
  }

  function runDuel() {
    setAns(-1);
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
                  W.jsx("h3", { children: G("A · İlk robot|A · First robot") }),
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
                badgeText: G("İlk robot|First robot") + (resA ? " · %" + resA.train.acc : "")
              }),
              nnDetails([netA.sizes.join(" → "), W.jsx(nnLossChart, { lossHistory: netA.lossHistory, accHistory: netA.accHistory })])
            ]
          }),
          W.jsxs("section", {
            className: "panel socFlow",
            children: [
              W.jsxs("div", {
                className: "line spread",
                children: [
                  W.jsx("h3", { children: G("B · İkinci robot|B · Second robot") }),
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
                badgeText: G("İkinci robot|Second robot") + (resB ? " · %" + resB.train.acc : "")
              }),
              nnDetails([netB.sizes.join(" → "), W.jsx(nnLossChart, { lossHistory: netB.lossHistory, accHistory: netB.accHistory })])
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
                        nnDetails(["x₁=" + spotlight.pt.x1.toFixed(2) + ", x₂=" + spotlight.pt.x2.toFixed(2)])
                      ]
                    }),
                    W.jsxs("div", {
                      className: "rlStatCard",
                      children: [
                        W.jsx("small", { children: G("İlk robot|First robot") }),
                        W.jsx("strong", { children: nnColour(spotlight.okA ? spotlight.pt.y : 1 - spotlight.pt.y) }),
                        W.jsx("span", { className: spotlight.okA ? "isGoodTxt" : "isWarnTxt", children: spotlight.okA ? G("Doğru|Correct") : G("Yanlış|Wrong") })
                      ]
                    }),
                    W.jsxs("div", {
                      className: "rlStatCard",
                      children: [
                        W.jsx("small", { children: G("İkinci robot|Second robot") }),
                        W.jsx("strong", { children: nnColour(spotlight.okB ? spotlight.pt.y : 1 - spotlight.pt.y) }),
                        W.jsx("span", { className: spotlight.okB ? "isGoodTxt" : "isWarnTxt", children: spotlight.okB ? G("Doğru|Correct") : G("Yanlış|Wrong") })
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
              children: G(secondWon
                ? "İkinci robot neden daha fazla topu doğru ayırabildi?|Why could the second robot sort more balls correctly?"
                : tie
                ? "Robotlar eşit puan aldı. İkinci robotun hangi özelliği farklı?|The robots tied. What is different about the second robot?"
                : "İlk robot daha çok topu doğru ayırdı. İkinci robotun hangi özelliği farklı?|The first robot got more right. What is different about the second robot?")
            }),
            W.jsx("div", {
              className: "line wrapLine",
              "data-k9-group": "nn-duel-quiz",
              children: [
                secondWon ? "A) Daha fazla top gördüğü için.|A) It saw more balls." : "A) Daha fazla top gördü.|A) It saw more balls.",
                secondWon ? "B) Eğri bir sınır oluşturabildiği için.|B) It could make a curved boundary." : "B) Eğri bir sınır oluşturabilir.|B) It can make a curved boundary.",
                secondWon ? "C) Topların rengini değiştirdiği için.|C) It changed the colours." : "C) Topların rengini değiştirdi.|C) It changed the colours."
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
                        "Doğru! İlk robot düz bir çizgi çizer. İkinci robot sınırı bükebilir. Bu özellik her desende daha yüksek puan getirmez.|Correct! The first robot draws a straight line. The second can bend its boundary. This does not guarantee a higher score on every pattern."
                      )
                    : G(
                        "İkisi de aynı topları gördü. Renkler değişmedi. Sınırların şekline bakıp tekrar dene.|Both saw the same balls. Their colours stayed the same. Look at the boundaries and try again."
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
