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

function galElbowChart({ curve = [], activeK = 2, tested = new Set() }) {
  const visible = curve.filter(c => c.k >= 2).sort((a, b) => a.k - b.k);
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
        "aria-label": G("Grup sayısı ve uzaklık puanı|Groups and distance score") + " " + visible.map(c => c.k + ": " + c.inertia).join(", "),
        children: [
          W.jsx("line", { x1: padL, y1: h - padB, x2: w - padR, y2: h - padB, stroke: "var(--line)", strokeDasharray: "4 4" }),
          ks.map((kVal, idx) => {
            let xPos = padL + (idx / (ks.length - 1)) * (w - padL - padR);
            return W.jsx("text", { x: xPos, y: h - 6, textAnchor: "middle", fontSize: "10", fontWeight: kVal === activeK ? "800" : "600", fill: kVal === activeK ? "var(--ac)" : "var(--muted)", children: String(kVal) }, "lbl" + kVal);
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
                    fill: c.k === activeK ? "#f59e0b" : tested.has(c.k) ? "var(--ac)" : "var(--paper)",
                    stroke: tested.has(c.k) ? "#fff" : "var(--muted)",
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
          W.jsx("span", { children: G("Grup sayısı (K) · Dolu noktaları sen denedin. Boş noktaları model hesapladı.|Group count (K) · You tried the filled points. The model calculated the hollow ones.") }),
          W.jsx("span", { children: G("Denenen|Tried") + " " + tested.size + "/5" })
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
  const [previous, setPrevious] = x.useState(null);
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
    setPrevious(null);
    let nextA = GAL.assignClusters(points, centroids);
    if (firstInertia === null) setFirstInertia(GAL.computeInertia(points, nextA, centroids));
    setAssignments(nextA);
    setPhase("assigned");
    u({ steps: (s.steps || 0) + 1 }, "galStep", null, "assign");
  }

  function stepMove() {
    const curA = assignments;
    let nextC = GAL.moveCentroids(points, curA, centroids);
    let nextA = GAL.assignClusters(points, nextC);
    let movedDist = centroids.reduce((acc, c, idx) => acc + GAL.dist3(c, nextC[idx]), 0);
    let nextRound = round + 1;
    setPrevious(centroids);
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
    const solved = GAL.runKMeansFull(points, 3, "smart", 77, 14, centroids);
    if (centroids.some((c, i) => GAL.dist3(c, solved.centroids[i]) > 0.05)) setPrevious(centroids);
    setCentroids(solved.centroids);
    setAssignments(solved.assignments);
    setRound(r => r + solved.iterations);
    setPhase("done");
    u({ steps: (s.steps || 0) + solved.iterations }, "galAuto", 0, "inertia " + solved.inertia);
  }

  function resetGame() {
    setPrevious(null);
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
      ? "Her yıldız en yakın mıknatısa bağlandı. Her mıknatıs da kendi grubunun ortasına kaydı. Etiket olmadan üç grup bulduk.|Each star joined its closest magnet. Each magnet moved to the middle of its group. We found three groups without labels."
      : phase === "assigned"
      ? "Her yıldız en yakın mıknatısa bağlandı. Şimdi mıknatısları ortaya kaydır.|Each star joined its nearest magnet. Now move the magnets to the centres."
      : phase === "moved"
      ? "Oklar eski konumdan yeni merkeze gidiyor. Otomatik grupla ile devam et veya bir tur daha kendin dene.|Arrows run from the old positions to the new centres. Auto-cluster or try another round yourself."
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
            previous,
            centroids: centroids,
            assignments: assignments,
            expanded: expanded,
            onToggleExpand: () => setExpanded(v => !v),
            badgeText: G("3 mıknatıs|3 magnets") + (inertia === null ? "" : " · " + G("Uzaklık puanı |Distance score ") + inertia),
            storyText: story
          }),
          W.jsxs("div", {
            className: "line wrapLine",
            children: [
              W.jsxs("button", {
                type: "button",
                className: phase === "start" ? "accent" : "",
                disabled: phase === "assigned" || phase === "done",
                onClick: stepAssign,
                children: [W.jsx(ys, {}), G("1. Yıldızları bağla (Renklendir)|1. Assign stars")]
              }),
              W.jsxs("button", {
                type: "button",
                className: phase === "assigned" ? "accent" : "",
                disabled: phase !== "assigned",
                onClick: stepMove,
                children: [W.jsx(ca, {}), G("2. Mıknatısları ortaya kaydır|2. Move magnets")]
              }),
              W.jsxs("button", {
                type: "button",
                className: phase === "moved" ? "accent" : "",
                disabled: phase !== "moved",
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
                  "Yıldızlar en yakın mıknatısın rengini alır. Mıknatıs da o yıldızların ortasına gider. Bir mıknatıs taşınınca hangi yıldızın en yakın komşusu değişebilir?|Stars take the colour of their closest magnet. Each magnet moves to the middle of those stars. Which stars might switch groups when a magnet moves?"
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
                      W.jsx("small", { children: G("Toplam uzaklık puanı|Total distance score") }),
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
  const [previousK, setPreviousK] = x.useState(null);
  let [tried, setTried] = x.useState(() => new Set([2]));
  let [answerK, setAnswerK] = x.useState(-1);
  let [expanded, setExpanded] = x.useState(!1);

  let cur = curve.find(c => c.k === kVal) || curve[1];
  const canDecide = [2, 3, 4].every(k => tried.has(k));
  const nextK = [2, 3, 4].find(k => !tried.has(k));
  const previous = curve.find(c => c.k === previousK);
  const change = previous && +(cur.inertia - previous.inertia).toFixed(1);
  const difference = !previous ? G("İlk deneme|First trial")
    : G("Önceki grup sayısı |Previous group count ") + previousK + " · " + previous.inertia + " → " + cur.inertia +
      " (" + (change > 0 ? "+" : "") + change + ")";
  typeof k9UseLive === "function" && k9UseLive("galaxy", 1, {
    triedCount: tried.size,
    kVal: kVal,
    nextK: nextK,
    inertia: cur.inertia
  });

  function pickK(k) {
    if (k === kVal || (k > 4 && !canDecide)) return;
    setPreviousK(kVal);
    setAnswerK(-1);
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

  const story = canDecide
    ? "Aynı yıldızlarda 5 ve 6 grubun puanları da hesaplandı. Grafikte düşüşün ne zaman küçüldüğünü bul.|Scores for 5 and 6 groups were also calculated on these stars. Find where the drops get smaller."
    : "Aynı yıldızlarla 2, 3 ve 4 grubu dene. Her denemede yalnızca grup sayısı değişir.|Try 2, 3 and 4 groups with the same stars. Only the number of groups changes.";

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
            badgeText: G("Grup sayısı (K) |Group count (K) ") + kVal + " · " + G("Uzaklık puanı |Distance score ") + cur.inertia,
            storyText: story
          }),
          W.jsxs("div", {
            className: "line wrapLine",
            children: [
              W.jsx("b", { children: G("Grup sayısı (K)|Group count (K)") }),
              [2, 3, 4, 5, 6].map(k =>
                W.jsx(
                  "button",
                  {
                    type: "button",
                    "data-gal-k": k,
                    disabled: k > 4 && !canDecide,
                    className: kVal === k ? "activeTab" : "",
                    "aria-pressed": kVal === k,
                    onClick: () => pickK(k),
                    children: String(k) + (tried.has(k) ? " ✓" : "")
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
          W.jsx("h3", { children: G("Toplam uzaklık puanı|Total distance score") + " · " + cur.inertia }),
          W.jsx("b", { role: "status", children: difference }),
          W.jsx("p", { children: G("Puan, yıldızların kendi merkezlerine uzaklıklarının kareleri toplamıdır. Uzak bir yıldız puanı daha çok artırır.|The score adds up squared distances to each star’s centre. A faraway star adds more to the score.") }),
          canDecide && W.jsx("h3", { children: G("Dirsek grafiği|Elbow chart") }),
          canDecide && W.jsx(galElbowChart, { curve, activeK: kVal, tested: tried }),
          W.jsx("div", {
            className: "checkpoints",
            children: [
              [G("2, 3 ve 4 grubu dene|Try 2, 3 and 4 groups") + " (" + Math.min(3, tried.size) + "/3)", canDecide],
              [G("Kırılma noktasını onayla|Confirm elbow K"), answerK === 4]
            ].map(([lbl, ok], idx) => W.jsxs("span", { className: ok ? "done" : "", children: [ok && W.jsx(H, {}), lbl] }, idx))
          }),
          canDecide && W.jsx("h3", { children: G("Yeni grup eklemek nereden sonra az fark yarattı?|After how many groups did adding another make little difference?") }),
          canDecide && W.jsx("div", {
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
                  children: k + G(" gruptan sonra| groups")
                },
                k
              )
            )
          }),
          !canDecide &&
            W.jsx("small", {
              children: G("2, 3 ve 4 grubu denediğinde grafik açılacak. Her sayı bir kez sayılır.|Try 2, 3 and 4 to open the chart. Each number counts once.")
            }),
          answerK > 0 &&
            W.jsx(q, {
              type: answerK === 4 ? "good" : "warn",
              children:
                answerK === 4
                  ? G(
                      "Bu yıldızlarda 4 gruptan sonra düşüş küçüldü. Daha fazla grup, birbirine yakın yıldızları gereksiz yere bölebilir. En düşük puan her zaman en yararlı gruplama değildir.|Here the drops became small after 4 groups. Extra groups can split similar stars unnecessarily. The lowest score is not always the most useful grouping."
                    )
                  : G(
                      "En küçük sayıyı arama. Yan yana iki puan arasındaki düşüşleri karşılaştır. Büyük düşüşler nerede bitiyor?|Compare drops between neighbouring scores instead of looking for the lowest number. Where do the large drops end?"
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
  const [pairs, setPairs] = x.useState([]);
  const [firstCard, setFirstCard] = x.useState(null);
  const [miss, setMiss] = x.useState(false);
  const [arrowStep, setArrowStep] = x.useState(0);
  const cards = [
    { label: "Elma|Apple", group: "fruit" }, { label: "Kedi|Cat", group: "animal" },
    { label: "Köpek|Dog", group: "animal" }, { label: "Muz|Banana", group: "fruit" }
  ];
  const wordName = id => G(words.find(w => w.id === id).label);
  const mapReady = pairs.length === 4;
  function pair(i) {
    setMiss(false);
    if (firstCard === null) return setFirstCard(i);
    if (i !== firstCard) {
      if (cards[firstCard].group === cards[i].group) setPairs([...pairs, firstCard, i]);
      else setMiss(true);
    }
    setFirstCard(null);
  }
  typeof k9UseLive === "function" && k9UseLive("galaxy", 2, {
    mapReady, matched: pairs.length / 2, arrowStep,
    exploredWord: exploredWord,
    ranAnalogy: ranAnalogy
  });

  let selectedWord = words.find(w => w.id === selectedId) || words[0];
  let nearest = GAL.findNearestWords(selectedId, 3);
  let activeAnalogy = analogyIdx >= 0 ? GAL.ANALOGIES[analogyIdx] : null;

  function pickWord(id) {
    setArrowStep(0);
    setSelectedId(id);
    setAnalogyIdx(-1);
    setExploredWord(!0);
    if (ranAnalogy) {
      u({ analogiesDone: Math.max(1, s.analogiesDone || 0) }, "galEmbed", 2, id);
    }
  }

  function startArrow(idx) {
    setAnalogyIdx(idx);
    setSelectedId(GAL.ANALOGIES[idx].a);
    setArrowStep(1);
  }

  function advanceArrow() {
    if (arrowStep === 1) return setArrowStep(2);
    setArrowStep(3);
    setSelectedId(activeAnalogy.answer);
    setRanAnalogy(true);
    u({ analogiesDone: (s.analogiesDone || 0) + 1 }, "galAnalogy", 2, activeAnalogy.id);
  }

  if (!mapReady) {
    const h = x.createElement;
    return h(K8Split, { className: "nnMainGrid" },
      h("section", { className: "panel socFlow galPairs" },
        h("h3", null, G("Hangi kelimeler birbirine yakın?|Which words belong together?")),
        h("p", null, G("Bir kart seç, sonra aynı gruptaki diğer karta dokun.|Pick one card, then its partner in the same group.")),
        h("div", { className: "galCards", "data-k9-group": "gal-pairs" },
          ...cards.map(({ label }, i) => h("button", { key: i, type: "button", disabled: pairs.includes(i),
            "aria-pressed": i === firstCard, className: firstCard === i ? "accent" : "", onClick: () => pair(i) },
            (pairs.includes(i) ? "✓ " : "") + G(label))))),
      h("b", { className: "panel", role: "status" }, pairs.length / 2 + "/2 · " + (miss ? G("Bu ikisi farklı gruplarda. Tekrar dene.|Different groups. Try again.") :
        firstCard === null ? G("Bir kart seç.|Pick a card.") : G(cards[firstCard].label) + G(" için eşini seç.| — choose its partner."))));
  }
  const story = arrowStep === 3 ? activeAnalogy.explain
    : arrowStep ? "Başlangıç kelimesini ve okun yönünü sırayla izle.|Follow the starting word and the direction of the arrow."
    : "Meyveleri ve hayvanları eşleştirdin. Bu örnek anlam modelinde ilişkili kelimeler birbirine yakın durur.|You paired fruits and animals. In this example model, related words sit close together.";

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
            analogy: arrowStep >= 2 ? { ...activeAnalogy, reveal: arrowStep === 3 } : null,
            expanded: expanded,
            onToggleExpand: () => setExpanded(v => !v),
            badgeText: G(selectedWord.label),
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
          W.jsx("h3", { children: G("1. Bir kelime seç|1. Pick a word") }),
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
          !activeAnalogy && W.jsxs("div", {
            className: "nnDeltaList",
            children: [
              W.jsxs("small", {
                children: [G("En yakın anlam komşuları|Nearest neighbours"), " (", G(selectedWord.label), "):"]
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
          W.jsx("h3", { children: G("2. Bir ok deneyi seç|2. Choose an arrow experiment") }),
          W.jsx("div", {
            className: "socFlow",
            "data-k9-group": "gal-embed-analogies",
            children: GAL.ANALOGIES.map((an, idx) =>
              W.jsxs(
                "button",
                {
                  type: "button",
                  className: "wide " + (analogyIdx === idx ? "accent" : ""),
                  disabled: !exploredWord,
                  onClick: () => startArrow(idx),
                  children: [W.jsx(ys, {}), wordName(an.a) + G(" ile başla| · Start here")]
                },
                an.id
              )
            )
          }),
          activeAnalogy && x.createElement("div", { className: "socFlow galArrowSteps", "aria-live": "polite" },
            x.createElement("b", null, G("1. Başlangıç · |1. Start · ") + wordName(activeAnalogy.a)),
            arrowStep >= 2 && x.createElement("b", null, G("2. Değişen özellik · |2. Change · ") + wordName(activeAnalogy.b) + " → " + wordName(activeAnalogy.c)),
            arrowStep === 3 && x.createElement("b", null, G("3. Varış · |3. Arrival · ") + wordName(activeAnalogy.answer)),
            arrowStep < 3 && x.createElement("button", { type: "button", className: "accent", onClick: advanceArrow },
              G(arrowStep === 1 ? "Değişen özelliği göster|Show the change" : "Varış kelimesini göster|Show the destination"))),
          W.jsx("div", {
            className: "checkpoints",
            children: [
              [G("1. Bir kelime seçip komşularını gör|1. Inspect a word’s neighbours"), exploredWord],
              [G("2. Okun varışını gör|2. Follow the arrow to its destination"), ranAnalogy]
            ].map(([lbl, ok], idx) => W.jsxs("span", { className: ok ? "done" : "", children: [ok && W.jsx(H, {}), lbl] }, idx))
          }),
          W.jsx("small", {
            children: G(
              "Konumlar ders için hazırlanmış örnek bir anlam modelidir. Gerçek dil modelleri kelimelerin ilişkilerini metinlerden öğrenir.|Positions are part of an example meaning model made for this lesson. Real language models learn word relationships from texts."
            )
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

  const story = evalR.perfect
    ? "Gruba uymayan 4 yıldızı da buldun. Yanlış alarm kalmadı.|You found all 4 stars outside the groups with no false alarms."
    : evalR.fp > 0
    ? "Bazı normal yıldızlar alarm verdi. Eşiği biraz artır ve iki sayacı izle.|Some ordinary stars triggered alarms. Raise the threshold a little and watch both counters."
    : "Radar bazı yıldızları kaçırdı. Eşiği biraz azalt ve iki sayacı izle.|The radar missed some stars. Lower the threshold a little and watch both counters.";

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
            badgeText: G("Yanlış alarm |False alarms ") + evalR.fp + " · " + G("Kaçırılan |Missed ") + evalR.fn,
            storyText: story
          }),
          W.jsxs("div", {
            className: "nnSynGuide",
            children: [
              W.jsx("span", { children: G("△ Yanlış alarm · normal yıldız|△ False alarm · ordinary star") }),
              W.jsx("span", { children: G("□ Kaçırılan yıldız|□ Missed star") }),
              W.jsx("span", { children: G("◎ Doğru alarm|◎ Correct alert") })
            ]
          })
        ]
      }),
      W.jsxs("aside", {
        className: "panel socFlow",
        children: [
          W.jsx("h3", { children: G("Gruba uymayan yıldız|A star that does not fit the group") }),
          W.jsx("p", {
            children: G(
              "Bir yıldız en yakın merkeze eşikten daha uzaksa radar alarm verir. Gruba uymayan 4 yıldızı bul. Normal yıldızlara alarm verme.|The radar flags a star if its nearest centre is farther away than the threshold. Find the 4 stars that do not fit without flagging ordinary stars."
            )
          }),
          W.jsx(bd, {
            label: "Radar eşiği|Radar threshold",
            value: +radius.toFixed(2),
            min: 0.6,
            max: 2.2,
            step: 0.05,
            format: v => Number(v).toFixed(2),
            set: changeRadius
          }),
          x.createElement("div", { className: "galRadarCounts", role: "status" },
            ...[["△ Yanlış alarm|△ False alarms", evalR.fp], ["□ Kaçırılan yıldız|□ Missed stars", evalR.fn],
              ["◎ Yakalanan|◎ Caught", evalR.tp + "/4"]].map(([label, value]) =>
              x.createElement("div", { className: "rlStatCard", key: label },
                x.createElement("small", null, G(label)), x.createElement("strong", null, value)))),
          evalR.perfect &&
            W.jsx(q, {
              type: "good",
              children: G(
                "İki sayaç da sıfırda. Eşik çok küçükse normal yıldızlar da alarm verir. Çok büyükse gruba uymayan yıldızlar gözden kaçar.|Both counts are zero. A low threshold can flag ordinary stars. A high threshold can miss unusual ones."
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
  const added = points.filter(p => p.student).length;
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

  function editStars(next) {
    setPoints(next);
    setAssignments(next.map(() => -1));
    setCentroids([]);
    setInertia(null);
  }
  function dropStar(xVal, yVal, zVal) {
    editStars([...points.slice(-49), { id: Date.now(), x: xVal, y: yVal, z: zVal, student: true }]);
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
            groupCount: kVal,
            points: points,
            centroids: centroids,
            assignments: assignments,
            expanded: expanded,
            onToggleExpand: () => setExpanded(v => !v),
            badgeText: G("Eklediğin yıldızlar |Your stars ") + Math.min(6, added) + "/6",
            storyText: "Sahneye dokun veya klavyeyle konum seçip yıldız ekle. Altı yeni yıldız ekleyince galaksini grupla.|Tap the scene or use the keyboard to place stars. Add six new stars, then cluster your galaxy.",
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
                onClick: () => editStars(points.slice(0, -1)),
                disabled: !points.length,
                children: G("Son yıldızı sil|Undo")
              }),
              W.jsx("button", {
                type: "button",
                onClick: () => editStars([]),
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
          W.jsx("small", { children: G("Grup sayısı (K)|Group count (K)") }),
          W.jsx("div", {
            className: "line wrapLine",
            children: [2, 3, 4, 5].map(k =>
              W.jsx(
                "button",
                {
                  type: "button",
                  className: kVal === k ? "activeTab" : "",
                  onClick: () => { if (k !== kVal) { setKVal(k); editStars(points); } },
                  "aria-pressed": kVal === k,
                  children: String(k)
                },
                k
              )
            )
          }),
          inertia !== null &&
            W.jsxs("div", {
              className: "rlStatCard",
              children: [
                W.jsx("small", { children: G("Toplam uzaklık puanı|Total distance score") }),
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
function galDuelOutcome(a, b) {
  if (a === b) return G("Uzaklık puanları eşit. Bu denemede iki yöntem de aynı puanı aldı.|The distance scores are tied. Neither method scored better here.");
  return (a < b ? "A" : "B") + G(" bu denemede daha düşük uzaklık puanı aldı.| had a lower distance score in this trial.");
}

function galDuelTab({ s, u }) {
  let GAL = window.__KODERA_GAL__;
  let points = GAL.DUEL_GALAXY;

  let [resA, setResA] = x.useState(null);
  let [resB, setResB] = x.useState(null);
  let [ans, setAns] = x.useState(-1);
  const outcome = resA && galDuelOutcome(resA.inertia, resB.inertia);
  typeof k9UseLive === "function" && k9UseLive("galaxy", 5, {
    ran: !!resA,
    distA: resA ? resA.inertia : null,
    distB: resB ? resB.inertia : null
  });

  let initBad = x.useMemo(() => GAL.initCentroids(points, 3, "bad", 77), []);
  let initSmart = x.useMemo(() => GAL.initCentroids(points, 3, "smart", 77), []);

  function runDuel() {
    setAns(-1);
    const a = GAL.runKMeansFull(points, 3, "bad", 77, 12, initBad);
    const b = GAL.runKMeansFull(points, 3, "smart", 77, 12, initSmart);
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
          W.jsx("b", { children: G("Aynı yıldızlar, 3 grup. Yalnız ilk merkezlerin konumları farklı.|Same stars, 3 groups. Only the starting positions differ.") }),
          W.jsxs("button", {
            type: "button",
            className: "accent",
            onClick: resA ? () => { setResA(null); setResB(null); setAns(-1); } : runDuel,
            children: [W.jsx(ba, {}), G(resA ? "Başlangıçları tekrar göster|Show starts again" : "İki sonucu göster|Show both results")]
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
                  W.jsx("h3", { children: "A · " + G(resA ? "Sonuç|Result" : "Merkezler aynı köşede|Centres in one corner") }),
                  W.jsx("span", {
                    className: "tag",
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
                badgeText: "A · " + G(resA ? "Sonuç|Result" : "Başlangıç|Start")
              })
            ]
          }),
          W.jsxs("section", {
            className: "panel socFlow",
            children: [
              W.jsxs("div", {
                className: "line spread",
                children: [
                  W.jsx("h3", { children: "B · " + G(resA ? "Sonuç|Result" : "Merkezler ayrı bölgelerde|Centres spread apart") }),
                  W.jsx("span", {
                    className: "tag",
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
                badgeText: "B · " + G(resA ? "Sonuç|Result" : "Başlangıç|Start")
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
              children: outcome + " " + G("Bu deneyde neyi değiştirdik?|What did we change in this experiment?")
            }),
            W.jsx("div", {
              className: "line wrapLine",
              "data-k9-group": "gal-duel-quiz",
              children: [
                "A) Yıldızların yerlerini.|A) The stars’ positions.",
                "B) Mıknatısların başlangıç yerlerini.|B) The magnets’ starting positions.",
                "C) Grup sayısını.|C) The number of groups."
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
                        "Doğru. İlk merkezler değişince yıldızların en yakın olduğu mıknatıs değişebilir. Bazen farklı başlangıçlar aynı puanı verir.|Correct. Moving the starting centres can change which magnet is closest to each star. Different starts can also produce equal scores."
                      )
                    : G(
                        "Yıldızlar ve grup sayısı aynı kaldı. İki başlangıca tekrar bakıp yeniden dene.|The stars and group count stayed the same. Compare the two starts and retry."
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
              "Gruplama, kelime haritası ve radar tarayıcıda çevrim dışı da çalışır.|Clustering, the word map and radar also work offline."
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
