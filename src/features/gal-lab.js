/*
 * Kodera AI Lab — Lab 7 UI: Anlam Galaksisi (3D Unsupervised Learning: K-Means, Embeddings & Anomaly Radar)
 *
 * 6 kid-friendly interactive 3D WebGL sub-tabs (grades 5-8 / ages 10-14):
 *   0: Mıknatıs oyunu (cluster) — Step-by-step 3D K-Means (Assign stars -> Move magnets)
 *   1: Doğru K avı (elbow)      — 4 hidden space families + interactive Elbow curve
 *   2: Anlam uzayı (embed)      — 18 3D word stars, nearest neighbours & 3D vector analogies!
 *   3: Anomali radarı (anomaly) — Live 3D translucent radar forcefield domes catching 4 outliers
 *   4: Kendi galaksim (sandbox) — Click 3D space to drop custom stars & run K-Means
 *   5: Başlangıç tuzağı (duel)  — Side-by-side 3D Unlucky Start vs Smart Start (K-Means++)
 */

function galElbowChart({ curve = [], activeK = 2, tested = null }) {
  let visible = curve.filter(c => c.k >= 2 && (!tested || tested.has(c.k)));
  if (!visible.length) return null;
  let w = 320;
  let h = 114;
  let padL = 24;
  let padR = 16;
  let padT = 16;
  let padB = 24;
  let ks = [2, 3, 4, 5, 6];
  let maxI = Math.max(10, ...curve.filter(c => c.k >= 2).map(c => c.inertia));
  let coords = visible.map(c => {
    let slot = ks.indexOf(c.k);
    let px = padL + (Math.max(0, slot) / (ks.length - 1)) * (w - padL - padR);
    let py = padT + (1 - c.inertia / maxI) * (h - padT - padB);
    return { k: c.k, inertia: c.inertia, x: px, y: py };
  });
  let poly = coords.map(c => c.x.toFixed(1) + "," + c.y.toFixed(1)).join(" ");

  return W.jsxs("div", {
    className: "rlChartBox",
    children: [
      W.jsxs("svg", {
        viewBox: "0 0 " + w + " " + h,
        className: "rlChartSvg",
        style: { height: "112px" },
        role: "img",
        "aria-label": G("Deneylerinden oluşan dirsek grafiği|Elbow chart built from your tests"),
        children: [
          W.jsx("line", { x1: padL, y1: h - padB, x2: w - padR, y2: h - padB, stroke: "var(--line)", strokeDasharray: "4 4" }),
          ks.map((kVal, idx) => {
            let xPos = padL + (idx / (ks.length - 1)) * (w - padL - padR);
            return W.jsx("text", { x: xPos, y: h - 6, textAnchor: "middle", fontSize: "10", fontWeight: kVal === activeK ? "800" : "600", fill: kVal === activeK ? "var(--ac)" : "var(--muted)", children: "K=" + kVal }, "lbl" + kVal);
          }),
          coords.length >= 2 && W.jsx("polyline", { fill: "none", stroke: "var(--ac)", strokeWidth: "2.8", strokeLinecap: "round", strokeLinejoin: "round", points: poly }),
          coords.map(c =>
            W.jsxs(
              "g",
              {
                children: [
                  W.jsx("circle", {
                    cx: c.x,
                    cy: c.y,
                    r: c.k === activeK ? 6.5 : 4.4,
                    fill: c.k === activeK ? "#f59e0b" : "var(--ac)",
                    stroke: "#fff",
                    strokeWidth: "1.8"
                  }),
                  W.jsx("text", {
                    x: c.x,
                    y: Math.max(12, c.y - 8),
                    textAnchor: "middle",
                    fontSize: "9.5",
                    fontWeight: "700",
                    fill: "var(--ink)",
                    children: c.inertia
                  })
                ]
              },
              c.k
            )
          )
        ]
      }),
      W.jsxs("div", {
        className: "rlChartMeta",
        children: [
          W.jsx("span", { children: G("Denenen K değerleri grafiğe eklenir|Tested K values plot live") }),
          W.jsxs("span", { children: [G("Denenen|Tested"), ": ", visible.length, "/5 · K=", activeK] })
        ]
      })
    ]
  });
}

// Tab 0 · Mıknatıs oyunu (Core Mission 1: Step-by-step 3D K-Means Clustering!)
function galClusterTab({ s, u, go }) {
  let GAL = window.__KODERA_GAL__;
  let points = GAL.THREE_GALAXY;

  let [centroids, setCentroids] = x.useState(() => [
    { x: -0.5, y: 1.5, z: -0.3 },
    { x: 0.4, y: 1.8, z: -0.2 },
    { x: 0.0, y: 1.3, z: 0.5 }
  ]);
  let [assignments, setAssignments] = x.useState(() => points.map(() => -1));
  let [phase, setPhase] = x.useState("start"); // start | assigned | moved | done
  let [round, setRound] = x.useState(0);
  let [firstInertia, setFirstInertia] = x.useState(null);
  let [expanded, setExpanded] = x.useState(!1);

  let assignedCount = assignments.filter(a => a >= 0).length;
  let inertia = assignedCount ? GAL.computeInertia(points, assignments, centroids) : null;
  typeof k9UseLive === "function" && k9UseLive("galaxy", 0, {
    phase: phase,
    round: round,
    assignedCount: assignedCount,
    inertia: inertia,
    firstInertia: firstInertia
  });

  function stepAssign() {
    let nextA = GAL.assignClusters(points, centroids);
    if (firstInertia === null) setFirstInertia(GAL.computeInertia(points, nextA, centroids));
    setAssignments(nextA);
    setPhase("assigned");
    u({ steps: (s.steps || 0) + 1 }, "galStep", null, "assign");
  }

  function stepMove() {
    let curA = assignments[0] === -1 ? GAL.assignClusters(points, centroids) : assignments;
    let nextC = GAL.moveCentroids(points, curA, centroids);
    let nextA = GAL.assignClusters(points, nextC);
    let movedDist = centroids.reduce((acc, c, idx) => acc + GAL.dist3(c, nextC[idx]), 0);
    let nextRound = round + 1;
    setCentroids(nextC);
    setAssignments(curA);
    setRound(nextRound);
    let settled = movedDist < 0.05 || nextRound >= 3;
    setPhase(settled ? "done" : "moved");
    let patch = { steps: (s.steps || 0) + 1 };
    if (settled) {
      setAssignments(nextA);
    }
    u(patch, "galStep", settled ? 0 : null, "move r" + nextRound);
  }

  function autoSolve() {
    let solved = GAL.runKMeansFull(points, 3, "smart", 77, 14);
    setCentroids(solved.centroids);
    setAssignments(solved.assignments);
    setRound(r => Math.max(r + 1, 3));
    setPhase("done");
    u({ steps: (s.steps || 0) + 3 }, "galAuto", 0, "inertia " + solved.inertia);
  }

  function resetGame() {
    setCentroids([
      { x: -0.5, y: 1.5, z: -0.3 },
      { x: 0.4, y: 1.8, z: -0.2 },
      { x: 0.0, y: 1.3, z: 0.5 }
    ]);
    setAssignments(points.map(() => -1));
    setPhase("start");
    setRound(0);
    setFirstInertia(null);
  }

  let story =
    phase === "done"
      ? "Harika! Hiç etiket olmadan 3 kristal mıknatıs kendiliğinden 3 yıldız ailesinin tam merkezine yerleşti!|Awesome! Without a single label, the 3 crystal magnets glided straight into the heart of all 3 star families!"
      : phase === "assigned"
      ? "Her yıldız en yakın mıknatısın rengini aldı! Şimdi '2. Mıknatısları ortaya kaydır'a bas ve 3B kayışı izle!|Every star matched its closest magnet! Now click '2. Move magnets to center' and watch them glide in 3D!"
      : phase === "moved"
      ? "Mıknatıslar gruplarının ortasına kaydı! Tekrar '1. Yıldızları bağla' → '2. Mıknatısları kaydır' yap.|Magnets glided to their group centers! Repeat '1. Assign stars' → '2. Move magnets' once more."
      : "Bu 27 yıldızın hiç etiketi yok! Önce '1. Yıldızları bağla'ya basıp her yıldızı en yakın kristal mıknatısa bağla.|These 27 stars have NO labels! Press '1. Assign stars' first to link every star to its nearest crystal magnet.";

  return W.jsxs("div", {
    className: "nnMainGrid" + (expanded ? " expanded" : ""),
    children: [
      W.jsxs("section", {
        className: "panel socFlow",
        children: [
          W.jsx(gal3DStage, {
            mode: "cluster",
            points: points,
            centroids: centroids,
            assignments: assignments,
            expanded: expanded,
            onToggleExpand: () => setExpanded(v => !v),
            badgeText: G("K=3 Mıknatıs|K=3 Magnets") + (inertia !== null ? " · " + G("Uzaklık|Dist") + ": " + inertia : ""),
            storyText: story
          }),
          W.jsxs("div", {
            className: "line wrapLine",
            children: [
              W.jsxs("button", {
                type: "button",
                className: phase === "start" || phase === "moved" ? "accent" : "",
                onClick: stepAssign,
                children: [W.jsx(ys, {}), G("1. Yıldızları bağla (Renklendir)|1. Assign stars")]
              }),
              W.jsxs("button", {
                type: "button",
                className: phase === "assigned" ? "accent" : "",
                onClick: stepMove,
                children: [W.jsx(ca, {}), G("2. Mıknatısları ortaya kaydır|2. Move magnets")]
              }),
              W.jsxs("button", {
                type: "button",
                onClick: autoSolve,
                children: [W.jsx(ba, {}), G("Otomatik grupla|Auto-cluster")]
              }),
              W.jsx("button", {
                type: "button",
                onClick: resetGame,
                "aria-label": G("Sıfırla|Reset"),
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
              W.jsx("h3", { children: G("K-Means nasıl çalışır?|How K-Means works") }),
              W.jsx("p", {
                children: G(
                  "Gözetimsiz öğrenmede öğretmen yoktur! Yapay zekâ iki basit adımı tekrarlayarak gizli grupları kendi bulur:|In unsupervised learning there is no teacher! AI finds hidden families by repeating two simple steps:"
                )
              }),
              W.jsxs("div", {
                className: "rlStatsRow",
                children: [
                  W.jsxs("div", {
                    className: "rlStatCard",
                    children: [
                      W.jsx("small", { children: G("Tamamlanan tur|Rounds done") }),
                      W.jsx("strong", { children: String(round) }),
                      W.jsx("span", { children: phase === "done" ? G("Dengede!|Settled!") : G("Devam et|Keep stepping") })
                    ]
                  }),
                  W.jsxs("div", {
                    className: "rlStatCard",
                    children: [
                      W.jsx("small", { children: G("Toplam uzaklık|Total distance") }),
                      W.jsx("strong", { children: inertia !== null ? String(inertia) : "—" }),
                      W.jsx("span", { children: G("Düşük = Daha sıkı!|Lower = Tighter!") })
                    ]
                  })
                ]
              }),
              W.jsxs("div", {
                className: "nnSynGuide",
                children: [
                  W.jsxs("span", { children: [W.jsx("i", { className: "rlDot dotCyan" }), G("Mıknatıs 1 (Turkuaz)|Magnet 1 (Cyan)")] }),
                  W.jsxs("span", { children: [W.jsx("i", { className: "rlDot dotGold" }), G("Mıknatıs 2 (Altın)|Magnet 2 (Gold)")] }),
                  W.jsxs("span", { children: [W.jsx("i", { className: "rlDot dotCoral" }), G("Mıknatıs 3 (Mercan)|Magnet 3 (Coral)")] })
                ]
              })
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
                  [G("Yıldızları bağla|Assign stars"), assignedCount > 0],
                  [G("Mıknatısları kaydır|Move magnets"), round >= 1],
                  [G("3 aileyi bul|Find 3 families"), phase === "done"]
                ].map(([lbl, ok], idx) => W.jsxs("span", { className: ok ? "done" : "", children: [ok && W.jsx(H, {}), lbl] }, idx))
              }),
              gf(s, 0) &&
                W.jsxs("button", {
                  type: "button",
                  className: "wide accent",
                  onClick: () => go(1),
                  children: [G("Sonraki: Doğru K avı|Next: Find right K"), W.jsx(F, {})]
                })
            ]
          })
        ]
      })
    ]
  });
}

// Tab 1 · Doğru K avı (Core Mission 2: Experimental Elbow Method — Zero Spoilers!)
function galElbowTab({ s, u, go }) {
  let GAL = window.__KODERA_GAL__;
  let points = GAL.FOUR_GALAXY;
  let curve = x.useMemo(() => GAL.computeElbowCurve(points, 6), []);

  let [kVal, setKVal] = x.useState(2);
  let [tried, setTried] = x.useState(() => new Set([2]));
  let [answerK, setAnswerK] = x.useState(-1);
  let [expanded, setExpanded] = x.useState(!1);

  let cur = curve.find(c => c.k === kVal) || curve[1];
  let canDecide = tried.size >= 3;
  let nextK = [2, 3, 4, 5, 6].find(k => !tried.has(k)) || 4;
  typeof k9UseLive === "function" && k9UseLive("galaxy", 1, {
    triedCount: tried.size,
    kVal: kVal,
    nextK: nextK,
    inertia: cur.inertia
  });

  function pickK(k) {
    setKVal(k);
    setTried(prev => {
      let n = new Set(prev);
      n.add(k);
      return n;
    });
  }

  function submitBestK(k) {
    if (!canDecide) return;
    k9Check(s,1,k===4);
    setAnswerK(k);
    if (k === 4) {
      u({ elbowSolved: !0 }, "galElbow", 1, "K=4 (" + tried.size + " K tested)");
    }
  }

  let story =
    "K=" +
    kVal +
    " için toplam uzaklık (hata) = " +
    cur.inertia +
    ". Farklı K değerlerini dene (" +
    tried.size +
    "/3+ denendi) ve grafiğin nerede keskin kırılıp düzleştiğini kendin keşfet!|At K=" +
    kVal +
    ", total distance (inertia) = " +
    cur.inertia +
    ". Test at least 3 K values (" +
    tried.size +
    "/3+ tried) and spot where the curve bends and flattens!";

  return W.jsxs("div", {
    className: "nnMainGrid" + (expanded ? " expanded" : ""),
    children: [
      W.jsxs("section", {
        className: "panel socFlow",
        children: [
          W.jsx(gal3DStage, {
            mode: "cluster",
            points: points,
            centroids: cur.centroids,
            assignments: cur.assignments,
            expanded: expanded,
            onToggleExpand: () => setExpanded(v => !v),
            badgeText: "K = " + kVal + " · " + G("Uzaklık|Dist") + ": " + cur.inertia,
            storyText: story
          }),
          W.jsxs("div", {
            className: "line wrapLine",
            children: [
              W.jsx("b", { children: G("Mıknatıs sayısı (K) dene:|Try magnet count (K):") }),
              [2, 3, 4, 5, 6].map(k =>
                W.jsx(
                  "button",
                  {
                    type: "button",
                    className: kVal === k ? "activeTab" : "",
                    "aria-pressed": kVal === k,
                    onClick: () => pickK(k),
                    children: "K = " + k + (tried.has(k) ? " ✓" : "")
                  },
                  k
                )
              )
            ]
          })
        ]
      }),
      W.jsxs("aside", {
        className: "panel socFlow",
        children: [
          W.jsx("h3", { children: G("Dirsek Grafiği (Deneylerinden Oluşur)|Elbow Chart (Built from Your Tests)") }),
          W.jsx("p", {
            children: G(
              "Her farklı K değerine tıkladığında o nokta grafiğe eklenir. En az 3 farklı K deneyip eğrinin nerede keskin kırılıp düzleştiğini bul!|Each K you test gets plotted below. Test at least 3 K values to see where the error curve bends and flattens!"
            )
          }),
          W.jsx(galElbowChart, { curve: curve, activeK: kVal, tested: tried }),
          W.jsx("div", {
            className: "checkpoints",
            children: [
              [G("En az 3 farklı K dene|Test 3+ K values") + " (" + Math.min(3, tried.size) + "/3)", canDecide],
              [G("Kırılma noktasını onayla|Confirm elbow K"), gf(s, 1)]
            ].map(([lbl, ok], idx) => W.jsxs("span", { className: ok ? "done" : "", children: [ok && W.jsx(H, {}), lbl] }, idx))
          }),
          W.jsx("h3", { children: G("Kararın: Bu veri için en dengeli K hangisi?|Your verdict: Best balanced K?") }),
          W.jsx("div", {
            className: "line wrapLine",
            "data-k9-group": "gal-elbow-verdict",
            children: [2, 3, 4, 5, 6].map(k =>
              W.jsx(
                "button",
                {
                  type: "button",
                  disabled: !canDecide,
                  className: answerK === k ? (k === 4 ? "accent" : "activeTab") : "",
                  onClick: () => submitBestK(k),
                  children: "K = " + k
                },
                k
              )
            )
          }),
          !canDecide &&
            W.jsx("small", {
              children: G("Karar vermek için önce sol taraftan en az 3 farklı K düğmesini dene.|Test at least 3 different K buttons on the left before submitting your verdict.")
            }),
          answerK > 0 &&
            W.jsx(q, {
              type: answerK === 4 ? "good" : "warn",
              children:
                answerK === 4
                  ? G(
                      "Harika çıkarım! K=4’te toplam uzaklık keskin biçimde düşüyor, K=5 ve 6’da ise artık neredeyse yataylaşıyor. (Not: Gerçek veri setlerinde amaç ve ayrıntı düzeyine göre birden fazla anlamlı K olabilir.)|Great deduction! Distance drops sharply at K=4 and barely changes at K=5–6. (Note: Real datasets can have more than one useful K depending on your goal.)"
                    )
                  : G(
                      "Grafiğindeki sayılara tekrar bak: hangi K’de büyük bir düşüş olup sonraki K’lerde çizgi neredeyse yataylaşıyor?|Check your plotted numbers again: after which K does the curve drop sharply and then flatten?"
                    )
            }),
          gf(s, 1) &&
            W.jsxs("button", {
              type: "button",
              className: "wide accent",
              onClick: () => go(2),
              children: [G("Sonraki: Anlam uzayı|Next: Meaning space"), W.jsx(F, {})]
            })
        ]
      })
    ]
  });
}

// Tab 2 · Anlam uzayı (Core Mission 3: 3D Word Embeddings & Vector Math!)
function galEmbedTab({ s, u, go }) {
  let GAL = window.__KODERA_GAL__;
  let words = GAL.WORD_EMBEDDINGS;
  let [selectedId, setSelectedId] = x.useState("kedi");
  let [analogyIdx, setAnalogyIdx] = x.useState(-1);
  let [expanded, setExpanded] = x.useState(!1);
  let [exploredWord, setExploredWord] = x.useState(!1);
  let [ranAnalogy, setRanAnalogy] = x.useState(!1);
  typeof k9UseLive === "function" && k9UseLive("galaxy", 2, {
    exploredWord: exploredWord,
    ranAnalogy: ranAnalogy
  });

  let selectedWord = words.find(w => w.id === selectedId) || words[0];
  let nearest = GAL.findNearestWords(selectedId, 3);
  let activeAnalogy = analogyIdx >= 0 ? GAL.ANALOGIES[analogyIdx] : null;

  function pickWord(id) {
    setSelectedId(id);
    setAnalogyIdx(-1);
    setExploredWord(!0);
    if (ranAnalogy) {
      u({ analogiesDone: Math.max(1, s.analogiesDone || 0) }, "galEmbed", 2, id);
    }
  }

  function runAnalogy(idx) {
    setAnalogyIdx(idx);
    setRanAnalogy(!0);
    let an = GAL.ANALOGIES[idx];
    setSelectedId(an.answer);
    u(
      { analogiesDone: (s.analogiesDone || 0) + 1 },
      "galAnalogy",
      exploredWord ? 2 : null,
      an.id
    );
  }

  let story = activeAnalogy
    ? activeAnalogy.explain
    : "'" +
      G(selectedWord.label) +
      "' yıldızına en yakın 3 komşu mavi ışınlarla bağlandı! (Bu 3B konumlar öğretim amacıyla hazırlandı; gerçek modeller bunları büyük metinlerden öğrenir.)|The 3 closest neighbours to '" +
      G(selectedWord.label) +
      "' are linked! (These 3D spots are pre-placed for class; real models learn vectors from huge texts.)";

  return W.jsxs("div", {
    className: "nnMainGrid" + (expanded ? " expanded" : ""),
    children: [
      W.jsxs("section", {
        className: "panel socFlow",
        children: [
          W.jsx(gal3DStage, {
            mode: "embed",
            points: words,
            selectedWordId: selectedId,
            nearestIds: activeAnalogy ? [] : nearest.map(n => n.word.id),
            analogy: activeAnalogy,
            expanded: expanded,
            onToggleExpand: () => setExpanded(v => !v),
            badgeText: activeAnalogy ? G("3B Kelime Matematiği!|3D Word Math!") : G(selectedWord.label),
            storyText: story,
            onPickWord: pickWord
          }),
          W.jsxs("div", {
            className: "nnSynGuide",
            children: [
              W.jsxs("span", { children: [W.jsx("i", { className: "rlDot dotCyan" }), G("Kraliyet|Royalty")] }),
              W.jsxs("span", { children: [W.jsx("i", { className: "rlDot dotGold" }), G("Uzay|Space")] }),
              W.jsxs("span", { children: [W.jsx("i", { className: "rlDot dotCoral" }), G("Hayvanlar|Animals")] }),
              W.jsxs("span", { children: [W.jsx("i", { className: "rlDot dotGoal" }), G("Okul & Spor|School & Sport")] })
            ]
          })
        ]
      }),
      W.jsxs("aside", {
        className: "panel socFlow",
        children: [
          W.jsx("h3", { children: G("1. Bir kelime seç (3B komşularını gör)|1. Pick a word (see 3D neighbours)") }),
          W.jsx("div", {
            className: "galChipList",
            children: ["kedi", "roket", "futbol", "kral", "gunes", "kitap"].map(id => {
              let w = words.find(it => it.id === id);
              return W.jsx(
                "button",
                {
                  type: "button",
                  className: selectedId === id && !activeAnalogy ? "activeTab" : "",
                  onClick: () => pickWord(id),
                  children: G(w.label)
                },
                id
              );
            })
          }),
          W.jsxs("div", {
            className: "nnDeltaList",
            children: [
              W.jsxs("small", {
                children: [G("En yakın 3B anlam komşuları|Nearest 3D neighbours"), " (", G(selectedWord.label), "):"]
              }),
              nearest.map((n, idx) =>
                W.jsxs(
                  "div",
                  {
                    className: "nnDeltaRow",
                    children: [
                      W.jsx("span", { children: (idx + 1) + ". " + G(n.word.label) }),
                      W.jsx("b", { className: "pos", children: "%" + n.sim + " " + G("benzer|similar") })
                    ]
                  },
                  n.word.id
                )
              )
            ]
          }),
          W.jsx("h3", { children: G("2. 3B Kelime Matematiği (Vektör Okları)|2. 3D Word Math (Vector Arrows)") }),
          W.jsx("div", {
            className: "socFlow",
            "data-k9-group": "gal-embed-analogies",
            children: GAL.ANALOGIES.map((an, idx) =>
              W.jsxs(
                "button",
                {
                  type: "button",
                  className: "wide " + (analogyIdx === idx ? "accent" : ""),
                  onClick: () => runAnalogy(idx),
                  children: [W.jsx(ys, {}), G(an.title)]
                },
                an.id
              )
            )
          }),
          W.jsx("div", {
            className: "checkpoints",
            children: [
              [G("1. Bir kelime seçip komşularını gör|1. Inspect a word’s neighbours"), exploredWord],
              [G("2. Bir 3B vektör oku dene|2. Run a 3D vector analogy"), ranAnalogy]
            ].map(([lbl, ok], idx) => W.jsxs("span", { className: ok ? "done" : "", children: [ok && W.jsx(H, {}), lbl] }, idx))
          }),
          W.jsx("small", {
            children: G(
              "Bilimsel not: Bu 3B uzay ders için önceden konumlandırılmış sade bir modeldir; gerçek dil modelleri kelime vektörlerini büyük metinlerden yüzlerce boyutta öğrenir.|Scientific note: These 3D spots are pre-placed for teaching; real language models learn vectors in hundreds of dimensions from huge text corpora."
            )
          }),
          activeAnalogy &&
            W.jsx(q, {
              type: "good",
              children:
                G("3B Altın Ok cevabı gösterdi: |The 3D Golden Arrow points to: ") +
                G(words.find(w => w.id === activeAnalogy.answer).label) +
                "!"
            }),
          gf(s, 2) &&
            W.jsxs("button", {
              type: "button",
              className: "wide accent",
              onClick: () => go(3),
              children: [G("Sonraki: Anomali radarı|Next: Anomaly radar"), W.jsx(F, {})]
            })
        ]
      })
    ]
  });
}

// Tab 3 · Anomali radarı (Core Mission 4: Live 3D Translucent Forcefield Radar Domes!)
function galAnomalyTab({ s, u, go }) {
  let GAL = window.__KODERA_GAL__;
  let points = GAL.ANOMALY_GALAXY;

  let [radius, setRadius] = x.useState(0.75);
  let [expanded, setExpanded] = x.useState(!1);

  let evalR = GAL.evaluateAnomalyRadar(points, radius);
  typeof k9UseLive === "function" && k9UseLive("galaxy", 3, {
    tp: evalR.tp,
    fp: evalR.fp,
    fn: evalR.fn,
    perfect: evalR.perfect,
    radius: +radius.toFixed(2)
  });

  function changeRadius(nextR) {
    setRadius(nextR);
    let ev = GAL.evaluateAnomalyRadar(points, nextR);
    if (ev.perfect) {
      u({ anomalyPerfect: !0 }, "galAnomaly", 3, "r=" + nextR.toFixed(2));
    }
  }

  let story = evalR.perfect
    ? "Mükemmel radar ayarı! 3B koruma küreleri tüm normal yıldızları sararken dışarıda kalan 4/4 aykırı yıldızı 0 yanlış alarmla yakaladın!|Perfect radar! The 3D domes cover every normal star while catching all 4/4 outliers with 0 false alarms!"
    : evalR.fp > 0
    ? "Radar küresi çok dar! " + evalR.fp + " tane normal yıldız dışarıda kalıp yanlış alarm verdi — kaydırıcıyı biraz sağa çek!|Radar dome is too tight! " + evalR.fp + " normal stars triggered false alarms — slide right!"
    : "Radar küresi çok geniş! " + evalR.fn + " tane aykırı (sahte) yıldız içeri sızıp kaçtı — kaydırıcıyı biraz sola çek!|Radar dome is too wide! " + evalR.fn + " outliers slipped inside — slide left!";

  return W.jsxs("div", {
    className: "nnMainGrid" + (expanded ? " expanded" : ""),
    children: [
      W.jsxs("section", {
        className: "panel socFlow",
        children: [
          W.jsx(gal3DStage, {
            mode: "anomaly",
            points: points,
            centroids: evalR.centroids,
            radarRadius: radius,
            anomalyFlags: evalR.flags,
            showLinks: !1,
            expanded: expanded,
            onToggleExpand: () => setExpanded(v => !v),
            badgeText: G("Yakalanan|Caught") + ": " + evalR.tp + "/4 · " + G("Yanlış alarm|False alarm") + ": " + evalR.fp,
            storyText: story
          }),
          W.jsxs("div", {
            className: "nnSynGuide",
            children: [
              W.jsxs("span", { children: [W.jsx("i", { className: "rlDot dotCyan" }), G("Küredeki yıldızlar = Normal|Inside domes = Normal")] }),
              W.jsxs("span", { children: [W.jsx("i", { className: "rlDot dotHazard" }), G("Sarı halkalı kırmızı = Anomali alarmı!|Yellow-ringed red = Anomaly alert!")] })
            ]
          })
        ]
      }),
      W.jsxs("aside", {
        className: "panel socFlow",
        children: [
          W.jsx("h3", { children: G("3B Anomali Radarı|3D Anomaly Radar") }),
          W.jsx("p", {
            children: G(
              "Uzay istasyonu sensörlerinden 4 tanesi bozuk (anomali) sinyal gönderiyor! 3B radar kürelerinin yarıçapını öyle ayarla ki tüm 4 aykırı yakalansın, normal yıldızlar yanlış alarm vermesin.|4 sensors are sending faulty (anomaly) signals! Tune the 3D radar dome radius to catch all 4 outliers with 0 false alarms."
            )
          }),
          W.jsx(bd, {
            label: "3B Radar Yarıçapı (Eşik)|3D Radar Radius (Threshold)",
            value: +radius.toFixed(2),
            min: 0.6,
            max: 2.2,
            step: 0.05,
            format: v => Number(v).toFixed(2),
            set: changeRadius
          }),
          W.jsxs("div", {
            className: "rlStatsRow",
            children: [
              W.jsxs("div", {
                className: "rlStatCard",
                children: [
                  W.jsx("small", { children: G("Yakalanan aykırı|Anomalies caught") }),
                  W.jsx("strong", { children: evalR.tp + " / 4" }),
                  W.jsx("span", { children: evalR.tp === 4 ? G("Hepsi yakalandı!|All caught!") : evalR.fn + " " + G("kaçtı!|missed!") })
                ]
              }),
              W.jsxs("div", {
                className: "rlStatCard",
                children: [
                  W.jsx("small", { children: G("Yanlış alarm|False alarms") }),
                  W.jsx("strong", { children: String(evalR.fp) }),
                  W.jsx("span", { children: evalR.fp === 0 ? G("Tertemiz!|Clean!") : G("Normal yıldızlar!|Normal stars!") })
                ]
              })
            ]
          }),
          evalR.perfect &&
            W.jsx(q, {
              type: "good",
              children: G(
                "Tebrikler! %100 hassasiyetle 4 aykırı yıldızı yakaladın ve 0 normal yıldızı rahatsız ettin.|Congrats! Caught 4/4 anomalies with 0 false alarms!"
              )
            }),
          gf(s, 3) &&
            W.jsxs("button", {
              type: "button",
              className: "wide accent",
              onClick: () => go(4),
              children: [G("Sonraki: Kendi galaksim|Next: My galaxy"), W.jsx(F, {})]
            })
        ]
      })
    ]
  });
}

// Tab 4 · Kendi galaksim (Extra Experiment 1: Click 3D Space to Drop Custom Stars!)
function galSandboxTab({ s, u }) {
  let GAL = window.__KODERA_GAL__;
  let [points, setPoints] = x.useState(() => [
    { id: 1, x: -1.8, y: 1.4, z: -1.1 },
    { id: 2, x: -1.4, y: 1.6, z: -0.8 },
    { id: 3, x: 1.7, y: 1.5, z: -0.9 },
    { id: 4, x: 1.5, y: 1.8, z: -1.2 },
    { id: 5, x: 0.1, y: 1.3, z: 1.6 },
    { id: 6, x: 0.4, y: 1.5, z: 1.9 }
  ]);
  let [added, setAdded] = x.useState(0);
  let [kVal, setKVal] = x.useState(3);
  let [centroids, setCentroids] = x.useState([]);
  let [assignments, setAssignments] = x.useState(() => new Array(6).fill(-1));
  let [inertia, setInertia] = x.useState(null);
  let [expanded, setExpanded] = x.useState(!1);
  typeof k9UseLive === "function" && k9UseLive("galaxy", 4, {
    added: added,
    pointsLen: points.length,
    kVal: kVal,
    clustered: inertia !== null,
    inertia: inertia
  });

  function dropStar(xVal, yVal, zVal) {
    setPoints(prev => [...prev.slice(-49), { id: Date.now(), x: xVal, y: yVal, z: zVal }]);
    setAssignments(prev => [...prev.slice(-49), -1]);
    setAdded(c => c + 1);
  }

  function clusterMine() {
    if (points.length < kVal) return;
    let res = GAL.runKMeansFull(points, kVal, "smart", 101 + points.length, 16);
    setCentroids(res.centroids);
    setAssignments(res.assignments);
    setInertia(res.inertia);
    let patch = { customStars: Math.max(s.customStars || 0, added) };
    u(patch, "galCustom", added >= 6 ? 4 : null, points.length + " stars K=" + kVal);
  }

  return W.jsxs("div", {
    className: "nnMainGrid" + (expanded ? " expanded" : ""),
    children: [
      W.jsxs("section", {
        className: "panel socFlow",
        children: [
          W.jsx(gal3DStage, {
            mode: "sandbox",
            points: points,
            centroids: centroids,
            assignments: assignments,
            expanded: expanded,
            onToggleExpand: () => setExpanded(v => !v),
            badgeText: G("3B Editör|3D Builder") + " · " + points.length + " " + G("yıldız|stars"),
            storyText: "3B dairesel platformun üstüne tıklayarak kendi yıldız adalarını kur, K mıknatıs sayısını seç ve 'Galaksimi grupla'ya bas!|Click above the 3D circular pedestal to plant star islands, pick K magnets and press 'Cluster my galaxy'!",
            onDropStar: dropStar
          }),
          W.jsxs("div", {
            className: "line wrapLine",
            children: [
              W.jsxs("button", {
                type: "button",
                className: "accent",
                onClick: clusterMine,
                disabled: points.length < kVal,
                children: [W.jsx(ca, {}), G("Galaksimi grupla (K-Means)|Cluster my galaxy")]
              }),
              W.jsx("button", {
                type: "button",
                onClick: () => {
                  setPoints(prev => prev.slice(0, -1));
                  setAssignments(prev => prev.slice(0, -1));
                },
                disabled: !points.length,
                children: G("Son yıldızı sil|Undo")
              }),
              W.jsx("button", {
                type: "button",
                onClick: () => {
                  setPoints([]);
                  setCentroids([]);
                  setAssignments([]);
                  setAdded(0);
                  setInertia(null);
                },
                children: G("Temizle|Clear")
              })
            ]
          })
        ]
      }),
      W.jsxs("aside", {
        className: "panel socFlow",
        children: [
          W.jsx("h3", { children: G("Kendi galaksi ayarların|Custom galaxy controls") }),
          W.jsx("small", { children: G("Kaç mıknatıs (K) koyalım?|How many magnets (K)?") }),
          W.jsx("div", {
            className: "line wrapLine",
            children: [2, 3, 4, 5].map(k =>
              W.jsx(
                "button",
                {
                  type: "button",
                  className: kVal === k ? "activeTab" : "",
                  onClick: () => setKVal(k),
                  children: "K = " + k
                },
                k
              )
            )
          }),
          inertia !== null &&
            W.jsxs("div", {
              className: "rlStatCard",
              children: [
                W.jsx("small", { children: G("Galaksinin sıkılık skoru (Toplam uzaklık)|Tightness score (Inertia)") }),
                W.jsx("strong", { children: String(inertia) }),
                W.jsx("span", { children: points.length + " " + G("yıldız|stars") + " · " + kVal + " " + G("grup|clusters") })
              ]
            }),
          W.jsx("div", {
            className: "line checkpoints",
            children: [
              [G("6+ yeni yıldız yerleştir|Plant 6+ new stars") + " (" + Math.min(6, added) + "/6)", added >= 6],
              [G("K-Means çalıştır|Run K-Means"), inertia !== null]
            ].map(([lbl, ok], idx) => W.jsxs("span", { className: ok ? "done" : "", children: [ok && W.jsx(H, {}), lbl] }, idx))
          })
        ]
      })
    ]
  });
}

// Tab 5 · Başlangıç tuzağı (Extra Experiment 2: Unlucky Corner Start vs Smart K-Means++ Duel!)
function galDuelTab({ s, u }) {
  let GAL = window.__KODERA_GAL__;
  let points = GAL.DUEL_GALAXY;

  let [resA, setResA] = x.useState(null);
  let [resB, setResB] = x.useState(null);
  let [ans, setAns] = x.useState(-1);
  typeof k9UseLive === "function" && k9UseLive("galaxy", 5, {
    ran: !!resA,
    distA: resA ? resA.inertia : null,
    distB: resB ? resB.inertia : null
  });

  let initBad = x.useMemo(() => GAL.initCentroids(points, 3, "bad", 77), []);
  let initSmart = x.useMemo(() => GAL.initCentroids(points, 3, "smart", 77), []);

  function runDuel() {
    let a = GAL.runKMeansFull(points, 3, "bad", 77, 12);
    let b = GAL.runKMeansFull(points, 3, "smart", 77, 12);
    setResA(a);
    setResB(b);
    u({ duelDone: !0 }, "galDuel", null, "bad:" + a.inertia + " vs smart:" + b.inertia);
  }

  function pickAns(idx) {
    setAns(idx);
    if(resA)k9Check(s,5,idx===1);
    if (resA && idx === 1) {
      u({ duelDone: !0 }, "galDuel", 5, "correct");
    }
  }

  return W.jsxs("div", {
    className: "socFlow",
    children: [
      W.jsxs("div", {
        className: "panel line spread wrapLine",
        children: [
          W.jsx("b", { children: G("Aynı 3B galaksi, iki farklı başlangıç!|Same 3D galaxy, two starting strategies!") }),
          W.jsxs("button", {
            type: "button",
            className: "accent",
            onClick: runDuel,
            children: [W.jsx(ba, {}), G("İki yöntemi 3B yarıştır|Race both in 3D")]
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
                  W.jsx("h3", { children: G("A · Şanssız başlangıç (Aynı köşe)|A · Unlucky start (One corner)") }),
                  W.jsx("span", {
                    className: "tag warn",
                    children: resA ? G("Uzaklık|Dist") + ": " + resA.inertia : G("Hazır|Ready")
                  })
                ]
              }),
              W.jsx(gal3DStage, {
                mode: "cluster",
                points: points,
                centroids: resA ? resA.centroids : initBad,
                assignments: resA ? resA.assignments : points.map(() => -1),
                compact: !0,
                badgeText: G("Şanssız|Unlucky") + (resA ? " · " + resA.inertia : "")
              })
            ]
          }),
          W.jsxs("section", {
            className: "panel socFlow",
            children: [
              W.jsxs("div", {
                className: "line spread",
                children: [
                  W.jsx("h3", { children: G("B · Akıllı başlangıç (K-Means++)|B · Smart start (K-Means++)") }),
                  W.jsx("span", {
                    className: "tag good",
                    children: resB ? G("Uzaklık|Dist") + ": " + resB.inertia : G("Hazır|Ready")
                  })
                ]
              }),
              W.jsx(gal3DStage, {
                mode: "cluster",
                points: points,
                centroids: resB ? resB.centroids : initSmart,
                assignments: resB ? resB.assignments : points.map(() => -1),
                compact: !0,
                badgeText: "K-Means++" + (resB ? " · " + resB.inertia : "")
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
            W.jsx("h3", { children: G("Yarış yorumu|Duel reflection") }),
            W.jsx("p", {
              children: G(
                "Aynı galakside B (K-Means++) uzaklığı " +
                  resB.inertia +
                  "'e düşürürken A neden " +
                  resA.inertia +
                  "'te tıkandı?|Why did B (K-Means++) reach " +
                  resB.inertia +
                  " while A got stuck at " +
                  resA.inertia +
                  " on the exact same galaxy?"
              )
            }),
            W.jsx("div", {
              className: "line wrapLine",
              "data-k9-group": "gal-duel-quiz",
              children: [
                "A yönteminde küme merkezleri hiç hareket etmediği için|Because centroids never moved in method A",
                "Mıknatısları baştan birbirinden uzağa (akıllıca) dağıtmak her ailenin ayrı yakalanmasını sağladığı için|Spreading starting magnets far apart lets each star family be captured cleanly",
                "B'de daha çok mıknatıs (K=6) kullanıldığı için|Because B used more magnets (K=6)"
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
                        "Doğru! K-Means++ başlangıç mıknatıslarını birbirinden uzak seçerek sıkışma tuzağını önler.|Correct! K-Means++ spreads initial magnets far apart to avoid poor local traps."
                      )
                    : G(
                        "İki tarafta da K=3 mıknatıs ve aynı yıldızlar vardı — tek fark mıknatısların nerede başladığıydı!|Both sides had K=3 magnets and identical stars — only their starting positions differed!"
                      )
              })
          ]
        })
    ]
  });
}

function galScene({ s: e, u: t, k: n, go: r, openJournal: i }) {
  let Tab = [galClusterTab, galElbowTab, galEmbedTab, galAnomalyTab, galSandboxTab, galDuelTab][n] || galClusterTab;
  let galTabIcons = [ca, nt, na, to, ys, vr];
  return W.jsxs("div", {
    className: "social socFlow rlLab nnLab galLab",
    children: [
      W.jsx("div", {
        className: "modeNav socialModes",
        role: "group",
        "aria-label": G("Gözetimsiz öğrenme deneyleri|Unsupervised learning experiments"),
        children: af[6].map((lbl, idx) => {
          let Icon = galTabIcons[idx] || ca;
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
          W.jsx("span", { className: "socLogo", children: W.jsx(ca, {}) }),
          W.jsx("small", {
            className: "growFlex",
            children: G(
              "Gerçek 3B K-Means kümeleme, kelime vektörleri ve anomali radarı tarayıcıda çevrim dışı çalışır.|Real 3D K-Means clustering, word embeddings and anomaly radar run 100% offline in the browser."
            )
          }),
          W.jsxs("button", { type: "button", onClick: i, children: [W.jsx(z, {}), G("Gözlem yaz|Record an observation")] }),
          gf(e, n) &&
            n < 5 &&
            W.jsxs("button", {
              type: "button",
              className: "accent",
              onClick: () => r(n + 1),
              children: [G(af[6][n + 1]), W.jsx(F, {})]
            })
        ]
      })
    ]
  });
}
