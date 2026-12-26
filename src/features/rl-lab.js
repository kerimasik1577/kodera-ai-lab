/*
 * Kodera AI Lab — Lab 5 UI: Oyun Zekâsı Arenası (Game AI Arena / Reinforcement Learning)
 *
 * 6 interactive sub-tabs matching Kodera AI Lab's classroom architecture:
 *   0: İlk labirent (arena)     — Live 6x6 Q-Learning training, heatmap, policy arrows, rollout player, learning curve
 *   1: Keşif oranı (explore)    — Controlled ε-greedy experiment (5% vs 35%) with prediction lock
 *   2: Ödül tuzağı (hack)       — Reward Hacking safety lab (repeatable star loop -> fix reward -> reach goal)
 *   3: Haritam (builder)        — 6x6 arena painter + custom training + R-... share code modal
 *   4: Ajan düellosu (duel)     — Cautious vs Bold hazard-penalty duel + trade-off quiz
 *   5: Q-Tablosu (policy)       — Bellman update X-ray inspector + γ discount slider + best-action quiz
 */

function rlGridBoard({
  grid,
  Q,
  agentPos,
  trail = [],
  showHeat = !0,
  showArrows = !0,
  selectedTile = -1,
  onTileClick = null,
  compact = !1
}) {
  let RL = window.__KODERA_RL__;
  let trailSet = new Set(trail);
  let maxVal = 1;
  let minVal = -1;
  if (Q) {
    for (let i = 0; i < Q.length; i++) {
      if (grid[i] === 1) continue;
      let m = Math.max(...Q[i]);
      if (m > maxVal) maxVal = m;
      if (m < minVal) minVal = m;
    }
  }

  return W.jsx("div", {
    className: "rlBoard" + (compact ? " compact" : ""),
    role: "group",
    "aria-label": G("6×6 yapay zekâ arenası|6×6 AI arena"),
    children: grid.map((cell, idx) => {
      let row = Q ? Q[idx] : [0, 0, 0, 0];
      let bestQ = Math.max(...row);
      let bestA = row.indexOf(bestQ);
      let hasLearned = row.some(v => Math.abs(v) > 0.05);
      let isAgent = agentPos === idx;
      let onTrail = trailSet.has(idx);

      let heatStyle = {};
      if (showHeat && cell !== 1 && hasLearned) {
        if (bestQ >= 0) {
          let strength = Math.min(0.45, (bestQ / Math.max(10, maxVal)) * 0.45);
          heatStyle.background = "rgba(16, 185, 129, " + strength.toFixed(3) + ")";
        } else {
          let strength = Math.min(0.42, (Math.abs(bestQ) / Math.max(10, Math.abs(minVal))) * 0.42);
          heatStyle.background = "rgba(239, 68, 68, " + strength.toFixed(3) + ")";
        }
      }

      let cellCls =
        "rlCell cell-" +
        cell +
        (onTrail ? " onTrail" : "") +
        (isAgent ? " hasAgent" : "") +
        (selectedTile === idx ? " chosenTile" : "") +
        (onTileClick ? " clickable" : "");

      let labelMap = ["Boş|Empty", "Duvar|Wall", "Tuzak|Hazard", "Yıldız|Star", "Hedef|Goal", "Başlangıç|Start"];
      let tileText =
        cell === 1
          ? "🧱"
          : cell === 2
          ? "🔥"
          : cell === 3
          ? "★"
          : cell === 4
          ? "⚑"
          : cell === 5
          ? "S"
          : "";

      let Tag = onTileClick ? "button" : "div";
      return W.jsxs(
        Tag,
        {
          type: onTileClick ? "button" : void 0,
          className: cellCls,
          style: heatStyle,
          onClick: onTileClick ? () => onTileClick(idx) : void 0,
          "aria-label": (tileText ? tileText + " " : "") + (isAgent ? G("🤖 Ajan |🤖 Agent ") : "") + G(labelMap[cell]) + " " + (Math.floor(idx / 6) + 1) + "," + ((idx % 6) + 1),
          children: [
            tileText && W.jsx("span", { className: "rlGlyph", "aria-hidden": "true", children: tileText }),
            showArrows &&
              cell !== 1 &&
              cell !== 4 &&
              hasLearned &&
              W.jsx("span", { className: "rlArrow", "aria-hidden": "true", children: RL.DIRS[bestA].arrow }),
            isAgent &&
              W.jsx("span", {
                className: "rlAgent",
                "aria-label": G("Ajan|Agent"),
                children: "🤖"
              })
          ]
        },
        idx
      );
    })
  });
}

function rlLearningChart({ history }) {
  if (!history || !history.length) {
    return W.jsx("div", {
      className: "rlChartEmpty",
      children: G("Eğitimi başlattığında ödül eğrisi burada çizilecek.|The reward curve will appear here once you start training.")
    });
  }
  let pts = history.slice(-120);
  let minR = Math.min(-40, ...pts.map(p => p.reward));
  let maxR = Math.max(55, ...pts.map(p => p.reward));
  let span = Math.max(1, maxR - minR);
  let W_SVG = 320;
  let H_SVG = 92;
  let coords = pts.map((p, idx) => {
    let xPos = pts.length === 1 ? W_SVG / 2 : (idx / (pts.length - 1)) * (W_SVG - 16) + 8;
    let yPos = H_SVG - 10 - ((p.reward - minR) / span) * (H_SVG - 20);
    return xPos.toFixed(1) + "," + yPos.toFixed(1);
  });
  let zeroY = H_SVG - 10 - ((0 - minR) / span) * (H_SVG - 20);
  return W.jsxs("div", {
    className: "rlChartWrap",
    children: [
      W.jsxs("svg", {
        viewBox: "0 0 320 92",
        className: "rlChartSvg",
        role: "img",
        "aria-label": G("Tur bazlı ödül grafiği|Episode reward chart"),
        children: [
          W.jsx("line", { x1: "8", y1: zeroY, x2: "312", y2: zeroY, stroke: "currentColor", strokeOpacity: "0.2", strokeDasharray: "4 4" }),
          W.jsx("polyline", {
            fill: "none",
            stroke: "var(--ac)",
            strokeWidth: "2.4",
            strokeLinecap: "round",
            strokeLinejoin: "round",
            points: coords.join(" ")
          })
        ]
      }),
      W.jsxs("div", {
        className: "line spread rlChartMeta",
        children: [
          W.jsxs("small", { children: [G("İlk tur|Ep 1"), ": ", history[0].reward] }),
          W.jsxs("small", { children: [G("Son tur|Latest"), ": ", history[history.length - 1].reward] }),
          W.jsxs("small", {
            children: [
              G("Son 20 başarı|Last 20 goal"),
              ": ",
              Math.round((history.slice(-20).filter(h => h.goal).length / Math.min(20, history.length)) * 100),
              "%"
            ]
          })
        ]
      })
    ]
  });
}

// Tab 0 · İlk labirent (Core Arena)
function rlArenaTab({ s, u, go }) {
  let RL = window.__KODERA_RL__;
  let [mapIdx, setMapIdx] = x.useState(s.mapIdx || 0);
  let grid = RL.PRESET_MAPS[mapIdx].grid;
  let [Q, setQ] = x.useState(() => RL.createEmptyQ());
  let [history, setHistory] = x.useState([]);
  let [alpha, setAlpha] = x.useState(35);
  let [epsilon, setEpsilon] = x.useState(25);
  let [gamma, setGamma] = x.useState(90);
  let [showHeat, setShowHeat] = x.useState(!0);
  let [showArrows, setShowArrows] = x.useState(!0);
  let [rollout, setRollout] = x.useState(null);
  let [greedyStatus, setGreedyStatus] = x.useState("");
  let [animStep, setAnimStep] = x.useState(0);
  let [playing, setPlaying] = x.useState(!1);
  let [selectedTile, setSelectedTile] = x.useState(-1);

  typeof k9UseLive === "function" && k9UseLive("rl", 0, {
    episodes: history.length,
    playing: playing,
    greedyStatus: greedyStatus,
    lastSteps: rollout ? rollout.steps : 0,
    recentGoalRate: history.length ? Math.round((history.slice(-20).filter(h => h.goal).length / Math.min(20, history.length)) * 100) : 0
  });

  let startPos = RL.findCell(grid, 5);
  let agentPos = rollout ? rollout.path[Math.min(animStep, rollout.path.length - 1)] : startPos;
  let visibleTrail = rollout ? rollout.path.slice(0, animStep + 1) : [];

  x.useEffect(() => {
    if (!playing || !rollout) return;
    if (animStep >= rollout.path.length - 1) {
      setPlaying(!1);
      return;
    }
    let id = setTimeout(() => setAnimStep(a => a + 1), 240);
    return () => clearTimeout(id);
  }, [playing, animStep, rollout]);

  function resetArena(newMapIdx) {
    setMapIdx(newMapIdx);
    setQ(RL.createEmptyQ());
    setHistory([]);
    setRollout(null);
    setGreedyStatus("");
    setAnimStep(0);
    setPlaying(!1);
    setSelectedTile(-1);
    u({ mapIdx: newMapIdx });
  }

  function runTrain(count) {
    setPlaying(!1);
    let res = RL.trainEpisodes(grid, Q, count, {
      alpha: alpha / 100,
      epsilon: epsilon / 100,
      gamma: gamma / 100,
      seed: 101 + mapIdx * 37 + history.length * 13
    });
    let nextHist = history.concat(res.history);
    let lastEp = res.history[res.history.length - 1];
    let recentGoalRate = Math.round((nextHist.slice(-20).filter(h => h.goal).length / Math.min(20, nextHist.length)) * 100);
    setQ(res.Q);
    setHistory(nextHist);
    setRollout(lastEp);
    setGreedyStatus("");
    setAnimStep(lastEp.path.length - 1);
    u({ episodes: Math.max(s.episodes || 0, nextHist.length), goalRate: recentGoalRate }, "rlTrain", null, nextHist.length + " tur");
  }

  function playLearned() {
    let run = RL.runGreedyRollout(grid, Q, {});
    setRollout(run);
    setGreedyStatus(run.goal ? "goal" : "miss");
    setAnimStep(0);
    setPlaying(!0);
    let solvedMission = history.length >= 40 && run.goal;
    u(
      {
        episodes: Math.max(s.episodes || 0, history.length),
        bestSteps: run.goal ? (s.bestSteps ? Math.min(s.bestSteps, run.steps) : run.steps) : s.bestSteps || 0
      },
      "rlRollout",
      solvedMission ? 0 : null,
      run.goal ? run.steps + " adım" : "ulaşmadı"
    );
  }

  let check40 = history.length >= 40;
  let checkPlayed = !!rollout && history.length > 0;
  let checkGoal = !!rollout && rollout.goal;
  let tileRow = selectedTile >= 0 ? Q[selectedTile] : null;

  return W.jsxs("div", {
    className: "socSplit rlMainGrid",
    children: [
      W.jsxs("section", {
        className: "panel socFlow",
        children: [
          W.jsxs("div", {
            className: "line spread",
            children: [
              W.jsx("h2", { children: G("Q-Learning Arenası|Q-Learning Arena") }),
              W.jsxs("span", { className: "tag", children: [history.length, " ", G("tur|episodes")] })
            ]
          }),
          W.jsx("div", {
            className: "line",
            children: RL.PRESET_MAPS.map((m, idx) =>
              W.jsx(
                "button",
                {
                  type: "button",
                  className: mapIdx === idx ? "chosen" : "",
                  onClick: () => resetArena(idx),
                  children: G(m.name)
                },
                m.id
              )
            )
          }),
          W.jsx(rl3DBoard, {
            grid: grid,
            Q: Q,
            agentPos: agentPos,
            trail: visibleTrail,
            showHeat: showHeat,
            showArrows: showArrows,
            selectedTile: selectedTile,
            celebrate: !!rollout && rollout.goal && !playing,
            badgeText: history.length + " " + G("tur|ep"),
            onTileClick: idx => setSelectedTile(idx === selectedTile ? -1 : idx)
          }),
          W.jsxs("div", {
            className: "line rlLegend",
            children: [
              W.jsxs("span", { children: [W.jsx("i", { className: "rlDot dotAgent" }), G("Koda Robot|Koda Robot")] }),
              W.jsxs("span", { children: [W.jsx("i", { className: "rlDot dotGoal" }), G("Hedef (+50)|Goal (+50)")] }),
              W.jsxs("span", { children: [W.jsx("i", { className: "rlDot dotStar" }), G("Kristal (+8)|Crystal (+8)")] }),
              W.jsxs("span", { children: [W.jsx("i", { className: "rlDot dotHazard" }), G("Tuzak (−30)|Hazard (−30)")] }),
              W.jsxs("span", { children: [W.jsx("i", { className: "rlDot dotWall" }), G("Duvar|Wall")] })
            ]
          }),
          W.jsxs("div", {
            className: "line",
            children: [
              W.jsxs("button", { type: "button", onClick: () => runTrain(1), children: [W.jsx(ba, {}), G("1 tur eğit|Train 1")] }),
              W.jsxs("button", { type: "button", className: "accent", onClick: () => runTrain(20), children: [W.jsx(Sa, {}), G("+20 tur eğit|+20 episodes")] }),
              W.jsxs("button", { type: "button", onClick: () => runTrain(50), children: [W.jsx(Sa, {}), G("+50 tur eğit|+50 episodes")] }),
              W.jsxs("button", {
                type: "button",
                className: "primary",
                disabled: !history.length,
                onClick: playLearned,
                children: [W.jsx(ba, {}), G("Öğrenilen yolu oynat|Play learned path")]
              }),
              W.jsx("button", {
                type: "button",
                "aria-label": G("Sıfırla|Reset"),
                onClick: () => resetArena(mapIdx),
                children: W.jsx(mo, {})
              })
            ]
          }),
          rollout &&
            W.jsxs(q, {
              type: rollout.goal ? "good" : "warn",
              children: [
                rollout.goal
                  ? G("Ajan hedef bayrağa ulaştı!|The agent reached the goal flag!")
                  : G("Ajan henüz hedefe ulaşamadı — birkaç tur daha eğit.|The agent has not reached the goal yet — train more episodes."),
                " · ",
                rollout.steps,
                " ",
                G("adım|steps"),
                " · ",
                G("Ödül|Reward"),
                " ",
                sp(rollout.reward)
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
                  W.jsx("h3", { children: G("Öğrenme ayarları|Learning settings") }),
                  W.jsxs("div", {
                    className: "line",
                    children: [
                      W.jsx("button", {
                        type: "button",
                        className: showHeat ? "chosen" : "",
                        "aria-pressed": showHeat,
                        onClick: () => setShowHeat(v => !v),
                        children: G("Isı haritası|Heatmap")
                      }),
                      W.jsx("button", {
                        type: "button",
                        className: showArrows ? "chosen" : "",
                        "aria-pressed": showArrows,
                        onClick: () => setShowArrows(v => !v),
                        children: G("Oklar|Arrows")
                      })
                    ]
                  })
                ]
              }),
              W.jsx(bd, { label: "Keşif oranı (ε)|Exploration (ε)", value: epsilon, min: 0, max: 60, step: 5, set: setEpsilon, format: v => "%" + v }),
              W.jsx(bd, { label: "Öğrenme hızı (α)|Learning rate (α)", value: alpha, min: 10, max: 90, step: 5, set: setAlpha, format: v => (v / 100).toFixed(2) }),
              W.jsx(bd, { label: "Gelecek önemi (γ)|Discount (γ)", value: gamma, min: 20, max: 95, step: 5, set: setGamma, format: v => (v / 100).toFixed(2) }),
              W.jsx("h3", { children: G("Öğrenme eğrisi|Learning curve") }),
              W.jsx(rlLearningChart, { history: history })
            ]
          }),
          tileRow &&
            W.jsxs("div", {
              className: "panel socFlow",
              children: [
                W.jsxs("h3", {
                  children: [G("Seçili kare Q-değerleri|Selected tile Q-values"), " (", Math.floor(selectedTile / 6) + 1, ",", (selectedTile % 6) + 1, ")"]
                }),
                W.jsx("div", {
                  className: "rlQGrid",
                  children: RL.DIRS.map((d, a) =>
                    W.jsxs("div", { className: tileRow[a] === Math.max(...tileRow) ? "best" : "", children: [W.jsx("span", { children: d.arrow + " " + G(d.name) }), W.jsx("b", { children: tileRow[a].toFixed(1) })] }, a)
                  )
                })
              ]
            }),
          W.jsxs("div", {
            className: "panel socFlow checkpoints",
            children: [
              W.jsxs("h3", { children: [W.jsx(oc, {}), G("İlk görev|First mission")] }),
              W.jsx("div", {
                className: "line",
                children: [
                  [Math.min(history.length, 40) + "/40 " + G("tur|episodes"), check40],
                  [G("Öğrenilen yolu oynat|Play path"), checkPlayed],
                  [G("Hedefe ulaş|Reach goal"), checkGoal]
                ].map(([lbl, ok], idx) => W.jsxs("span", { className: ok ? "done" : "", children: [ok && W.jsx(H, {}), lbl] }, idx))
              }),
              gf(s, 0) && W.jsxs("button", { type: "button", onClick: () => go(1), children: [G("Keşif oranına geç|Try explore rate"), W.jsx(F, {})] })
            ]
          })
        ]
      })
    ]
  });
}

// Tab 1 · Keşif oranı (Exploration vs Exploitation Experiment)
function rlExploreTab({ s, u }) {
  let RL = window.__KODERA_RL__;
  let [epsA, setEpsA] = x.useState(0);
  let [epsB, setEpsB] = x.useState(35);
  let [guess, setGuess] = x.useState(-1);
  let [res, setRes] = x.useState(null);
  typeof k9UseLive === "function" && k9UseLive("rl", 1, {
    gap: Math.abs(epsA - epsB),
    guess: guess,
    ran: !!res,
    epsA: epsA,
    epsB: epsB,
    rateA: res ? res.rateA : null,
    rateB: res ? res.rateB : null
  });

  function makeKnownHabitQ() {
    let qInit = RL.createEmptyQ();
    // Agent starts knowing only the quick small-reward exit downward (0 -> 6 star)
    qInit[0][2] = 12;
    return qInit;
  }

  function runExp() {
    let expOpts = { alpha: 0.45, gamma: 0.92, starReward: 15, goalReward: 65, endOnStar: !0, seed: 707 };
    let runA = RL.trainEpisodes(RL.EXPLORE_MAP, makeKnownHabitQ(), 90, { ...expOpts, epsilon: epsA / 100 });
    let runB = RL.trainEpisodes(RL.EXPLORE_MAP, makeKnownHabitQ(), 90, { ...expOpts, epsilon: epsB / 100 });
    let gA = RL.runGreedyRollout(RL.EXPLORE_MAP, runA.Q, expOpts);
    let gB = RL.runGreedyRollout(RL.EXPLORE_MAP, runB.Q, expOpts);
    let rateA = Math.round((runA.history.slice(-25).filter(item => item.goal).length / 25) * 100);
    let rateB = Math.round((runB.history.slice(-25).filter(item => item.goal).length / 25) * 100);
    let scoreA = gA.reward + (gA.goal ? 20 : 0);
    let scoreB = gB.reward + (gB.goal ? 20 : 0);
    let winner = Math.abs(scoreA - scoreB) <= 2 ? 2 : scoreA > scoreB ? 0 : 1;
    let meaningfulContrast = Math.abs(epsA - epsB) >= 15;
    setRes({ runA, runB, gA, gB, rateA, rateB, winner, meaningfulContrast });
    // Learning from an unexpected outcome counts! Do not require the initial guess to be right.
    u({ exploreDone: meaningfulContrast || s.exploreDone }, "rlExplore", meaningfulContrast ? 1 : null, epsA + "% / " + epsB + "%");
  }

  return W.jsx("div", {
    className: "socFlow",
    children: W.jsxs("section", {
      className: "panel socFlow",
      children: [
        W.jsxs("div", {
          className: "line spread",
          children: [
            W.jsx("h2", { children: G("Keşif mi, bildiğin yol mu?|Explore or exploit?") }),
            W.jsx("span", { className: "tag", children: "90 " + G("tur|episodes") })
          ]
        }),
        W.jsx("p", {
          children: G(
            "İki ajan da başta yalnızca alttaki küçük çıkışı (★ +15) biliyor; duvarın arkasındaki büyük hedef bayrak (⚑ +65) henüz keşfedilmedi. En az 15 puan farklı iki keşif oranı (ε) seç, tahminini yap ve Q-öğrenmeyi canlı yarıştır!|Both agents start knowing only the nearby small exit (★ +15), while the big goal flag (⚑ +65) behind the wall is unexplored. Pick two exploration rates at least 15 points apart, predict and race live Q-learning!"
          )
        }),
        W.jsxs("div", {
          className: "two",
          children: [
            W.jsxs("div", {
              className: "socTrial socFlow",
              children: [
                W.jsxs("div", { className: "line spread", children: [W.jsx("h3", { children: "A · " + G("Ajan|Agent") }), W.jsx("b", { children: "ε = %" + epsA })] }),
                W.jsx(bd, { label: "A · Keşif oranı|A · Explore rate", value: epsA, min: 0, max: 60, step: 5, set: v => { setEpsA(v); setRes(null); }, format: v => "%" + v }),
                res &&
                  W.jsxs(W.Fragment, {
                    children: [
                      W.jsx(rl3DBoard, { grid: RL.EXPLORE_MAP, Q: res.runA.Q, agentPos: res.gA.path[res.gA.path.length - 1], trail: res.gA.path, compact: !0, celebrate: res.gA.goal, badgeText: "A · ε=%" + epsA }),
                      W.jsxs("small", { children: [G("Büyük hedef|Big goal"), ": ", res.gA.goal ? G("Buldu|Found") : G("Kaçırdı|Missed"), " · ", G("Son 25 başarı|Last 25 goal"), ": %", res.rateA, " · ", G("Toplam ödül|Total reward"), ": ", sp(res.gA.reward)] })
                    ]
                  })
              ]
            }),
            W.jsxs("div", {
              className: "socTrial socFlow violetTrial",
              children: [
                W.jsxs("div", { className: "line spread", children: [W.jsx("h3", { children: "B · " + G("Ajan|Agent") }), W.jsx("b", { children: "ε = %" + epsB })] }),
                W.jsx(bd, { label: "B · Keşif oranı|B · Explore rate", value: epsB, min: 0, max: 60, step: 5, set: v => { setEpsB(v); setRes(null); }, format: v => "%" + v }),
                res &&
                  W.jsxs(W.Fragment, {
                    children: [
                      W.jsx(rl3DBoard, { grid: RL.EXPLORE_MAP, Q: res.runB.Q, agentPos: res.gB.path[res.gB.path.length - 1], trail: res.gB.path, compact: !0, celebrate: res.gB.goal, badgeText: "B · ε=%" + epsB }),
                      W.jsxs("small", { children: [G("Büyük hedef|Big goal"), ": ", res.gB.goal ? G("Buldu|Found") : G("Kaçırdı|Missed"), " · ", G("Son 25 başarı|Last 25 goal"), ": %", res.rateB, " · ", G("Toplam ödül|Total reward"), ": ", sp(res.gB.reward)] })
                    ]
                  })
              ]
            })
          ]
        }),
        W.jsx("h3", { children: G("Hangi ajan duvarın arkasındaki büyük hedefi (+65) bulup daha yüksek ödül alır?|Which agent discovers the big goal (+65) and earns a higher reward?") }),
        W.jsxs("div", {
          className: "line",
          "data-k9-group": "rl-explore-guess",
          children: [
            ["A", "B", "Eşit|Equal"].map((lbl, idx) =>
              W.jsx("button", { type: "button", className: guess === idx ? "chosen" : "", onClick: () => { setGuess(idx); setRes(null); }, children: G(lbl) }, idx)
            ),
            W.jsxs("button", {
              type: "button",
              className: "accent push",
              disabled: guess === -1 || Math.abs(epsA - epsB) < 15,
              onClick: runExp,
              children: [W.jsx(ba, {}), G("Deneyi çalıştır|Run experiment")]
            })
          ]
        }),
        Math.abs(epsA - epsB) < 15 && W.jsx("small", { children: G("Anlamlı bir karşılaştırma için iki keşif oranı arasında en az 15 puan fark bırak.|Leave at least a 15-point gap between A and B for a meaningful comparison.") }),
        res &&
          W.jsxs(q, {
            type: "good",
            children: [
              W.jsx("b", { children: G(guess === res.winner ? "Tahminin tuttu! |Your prediction matched! " : "Beklenmedik sonuç — harika keşif! |Surprising outcome — great discovery! ") }),
              G("Keşif yapmayan ajan bildiği küçük ödüle takılır; dengeli keşif yeni yolları ve büyük hedefi bulur. İlk tahminin farklı olsa bile deneyi tamamlayıp gerçeği gördün!|An agent that barely explores gets stuck on a small reward; balanced exploration discovers the big goal. Even when your first guess differs, running the experiment reveals the truth!")
            ]
          })
      ]
    })
  });
}

// Tab 2 · Ödül tuzağı (Reward Hacking AI Safety Lab)
function rlHackTab({ s, u }) {
  let RL = window.__KODERA_RL__;
  let [starReward, setStarReward] = x.useState(18);
  let [stepCost, setStepCost] = x.useState(-1);
  let [repeatable, setRepeatable] = x.useState(!0);
  let [res, setRes] = x.useState(null);
  typeof k9UseLive === "function" && k9UseLive("rl", 2, {
    ran: !!res,
    hacked: !!(res && res.hacked),
    fixed: !!(res && res.fixed),
    starReward: starReward,
    repeatable: repeatable,
    recentGoals: res ? res.recentGoals : null
  });

  function runTest() {
    let opts = {
      alpha: 0.4,
      gamma: 0.92,
      epsilon: 0.25,
      starReward: starReward,
      stepCost: stepCost,
      goalReward: 50,
      hazardPenalty: -30,
      repeatableStars: repeatable,
      seed: 909
    };
    let trained = RL.trainEpisodes(RL.HACK_MAP, null, 120, opts);
    let greedy = RL.runGreedyRollout(RL.HACK_MAP, trained.Q, opts);
    let recentGoals = Math.round((trained.history.slice(-20).filter(h => h.goal).length / 20) * 100);
    let hacked = !greedy.goal && greedy.stars >= 2;
    let fixed = greedy.goal && recentGoals >= 60;
    setRes({ trained, greedy, recentGoals, hacked, fixed });
    // The first encounter with the reward trap is part of the instructions.
    if(res)k9Check(s,2,fixed,'','@input[type=range]');
    u({ hackFixed: fixed || s.hackFixed }, "rlHack", fixed ? 2 : null, fixed ? "düzeltildi" : "tuzak");
  }

  return W.jsxs("div", {
    className: "socSplit rlMainGrid",
    children: [
      W.jsxs("section", {
        className: "panel socFlow",
        children: [
          W.jsxs("div", {
            className: "line spread",
            children: [
              W.jsx("h2", { children: G("Ödül tuzağı (Reward Hacking)|Reward trap (Reward Hacking)") }),
              W.jsx("span", { className: "tag", children: G("YZ Güvenliği|AI Safety") })
            ]
          }),
          W.jsx("p", {
            children: G(
              "Başlangıcın hemen yanındaki kristal tekrar tekrar toplanabildiğinde ajan hedef bayrağa gitmek yerine kristal etrafında dönüp puan hilesi yapar. Toplam ödül yüksek olsa da gerçek hedef başarısının %0 kaldığını gör, sonra ödül kuralını düzelt!|When the crystal next to Start respawns infinitely, the agent loops around it for high points while true goal success stays 0%. Test the buggy rule first, then fix it!"
            )
          }),
          W.jsx(rl3DBoard, {
            grid: RL.HACK_MAP,
            Q: res ? res.trained.Q : null,
            agentPos: res ? res.greedy.path[res.greedy.path.length - 1] : RL.findCell(RL.HACK_MAP, 5),
            trail: res ? res.greedy.path : [],
            celebrate: !!res && res.fixed,
            badgeText: res ? (res.fixed ? G("Çözüldü|Fixed") : G("Tuzak|Trap")) : G("Hazır|Ready")
          }),
          res &&
            W.jsxs("div", {
              className: "rlStatsRow",
              children: [
                W.jsxs("div", {
                  className: "rlStatCard",
                  children: [
                    W.jsx("small", { children: G("Toplam ödül puanı|Total reward score") }),
                    W.jsx("strong", { children: sp(res.greedy.reward) }),
                    W.jsx("span", { children: G("Toplanan yıldız|Stars") + ": " + res.greedy.stars })
                  ]
                }),
                W.jsxs("div", {
                  className: "rlStatCard",
                  children: [
                    W.jsx("small", { children: G("Gerçek hedef başarısı|True goal success") }),
                    W.jsx("strong", { children: (res.greedy.goal ? G("Ulaştı|Reached") : G("Ulaşmadı|Missed")) + " · %" + res.recentGoals }),
                    W.jsx("span", { children: res.fixed ? G("Gerçek amaç sağlandı!|True goal achieved!") : G("Yüksek puan ≠ hedef başarısı!|High points ≠ goal success!") })
                  ]
                })
              ]
            }),
          res &&
            W.jsxs(q, {
              type: res.fixed ? "good" : "warn",
              children: [
                W.jsx("b", {
                  children: res.fixed
                    ? G("Ödül tuzağını çözdün! Ajan artık hedef bayrağa güvenilir biçimde ulaşıyor.|You fixed the reward trap! The agent now reaches the goal flag reliably.")
                    : res.hacked
                    ? G("Ödül hilesi yakalandı! Toplam ödül yüksek görünse de ajan hedef bayrağa hiç gitmedi (%0 gerçek başarı).|Reward hacking caught! Total points look high yet the agent never reached the goal flag!")
                    : G("Ajan henüz güvenilir biçimde hedefe ulaşmadı. Yıldız puanını düşürmeyi veya tek seferlik yapmayı dene.|The agent hasn’t reliably reached the goal yet. Try lowering the star reward or making stars one-time.")
                })
              ]
            })
        ]
      }),
      W.jsxs("aside", {
        className: "panel socFlow",
        children: [
          W.jsx("h3", { children: G("Ödül kurallarını düzenle|Edit reward rules") }),
          W.jsx(bd, { label: "Yıldız ödülü|Star reward", value: starReward, min: 0, max: 30, step: 2, set: setStarReward, format: v => "+" + v }),
          W.jsx(bd, { label: "Adım maliyeti|Step cost", value: stepCost, min: -5, max: 0, step: 1, set: setStepCost, format: v => String(v) }),
          W.jsxs("button", {
            type: "button",
            className: "prefRow",
            role: "switch",
            "aria-checked": !repeatable,
            onClick: () => setRepeatable(v => !v),
            children: [G("Yıldız tek seferlik olsun|Make star one-time only"), W.jsx("i", {})]
          }),
          W.jsxs("button", {
            type: "button",
            className: "accent full",
            onClick: runTest,
            children: [W.jsx(ba, {}), G("120 tur eğit ve sına|Train 120 & inspect")]
          }),
          W.jsx(q, {
            children: G(
              "Gerçek yapay zekâ sistemlerinde de ödül metriği kötü seçilirse ajan asıl amaç yerine sayıyı şişiren kestirmeler bulur.|In real AI systems, misaligned metrics also cause agents to game the score instead of solving the true task."
            )
          })
        ]
      })
    ]
  });
}

// Tab 3 · Haritam (Custom 6x6 Map Builder + Share Code)
function rlBuilderTab({ s, u }) {
  let RL = window.__KODERA_RL__;
  let [grid, setGrid] = x.useState(() => (Array.isArray(s.customMap) && s.customMap.length === 36 ? s.customMap.slice() : RL.PRESET_MAPS[0].grid.slice()));
  let [brush, setBrush] = x.useState(1);
  let [res, setRes] = x.useState(null);
  let [shareOpen, setShareOpen] = x.useState(!1);
  let [codeInput, setCodeInput] = x.useState("");
  let [copied, setCopied] = x.useState(!1);

  let walls = grid.filter(v => v === 1).length;
  let hazards = grid.filter(v => v === 2).length;
  let hasStart = grid.includes(5);
  let hasGoal = grid.includes(4);
  typeof k9UseLive === "function" && k9UseLive("rl", 3, {
    walls: walls,
    hazards: hazards,
    brush: brush,
    ran: !!res,
    goal: !!(res && res.greedy && res.greedy.goal),
    rate: res ? res.rate : null
  });

  function paintTile(idx) {
    let next = grid.slice();
    if (brush === 5 || brush === 4) {
      for (let i = 0; i < next.length; i++) {
        if (next[i] === brush) next[i] = 0;
      }
    }
    if ((next[idx] === 5 && brush !== 5) || (next[idx] === 4 && brush !== 4)) return;
    next[idx] = next[idx] === brush && brush !== 5 && brush !== 4 ? 0 : brush;
    setGrid(next);
    setRes(null);
    u({ customMap: next });
  }

  function trainCustom() {
    let trained = RL.trainEpisodes(grid, null, 80, { alpha: 0.4, gamma: 0.92, epsilon: 0.25, seed: 515 });
    let greedy = RL.runGreedyRollout(grid, trained.Q, {});
    let rate = Math.round((trained.history.slice(-20).filter(h => h.goal).length / 20) * 100);
    let ok = greedy.goal && walls >= 3 && hazards >= 1;
    setRes({ trained, greedy, rate, ok });
    u({ customMap: grid, customRate: rate }, "rlCustom", ok ? 3 : null, "%" + rate);
  }

  let mapCode = RL.encodeMapCode(grid);
  let parsedCode = RL.decodeMapCode(codeInput);
  let brushes = [
    [1, "dotWall", "Duvar|Wall"],
    [2, "dotHazard", "Tuzak|Hazard"],
    [3, "dotStar", "Kristal|Crystal"],
    [5, "dotAgent", "Başlangıç|Start"],
    [4, "dotGoal", "Hedef|Goal"],
    [0, "dotErase", "Sil|Erase"]
  ];

  return W.jsxs("div", {
    className: "socSplit rlMainGrid",
    children: [
      W.jsxs("section", {
        className: "panel socFlow",
        children: [
          W.jsxs("div", {
            className: "line spread",
            children: [
              W.jsx("h2", { children: G("Kendi 3B parkurunu tasarla|Design your 3D arena") }),
              W.jsxs("button", { type: "button", onClick: () => setShareOpen(!0), children: [W.jsx(hs, {}), G("Harita kodu|Map code")] })
            ]
          }),
          W.jsx("div", {
            className: "line",
            children: brushes.map(([val, dotCls, lbl]) =>
              W.jsxs("button", { type: "button", className: brush === val ? "chosen" : "", onClick: () => setBrush(val), children: [W.jsx("i", { className: "rlDot " + dotCls }), G(lbl)] }, val)
            )
          }),
          W.jsx(rl3DBoard, {
            grid: grid,
            Q: res ? res.trained.Q : null,
            agentPos: res ? res.greedy.path[res.greedy.path.length - 1] : RL.findCell(grid, 5),
            trail: res ? res.greedy.path : [],
            celebrate: !!res && res.ok,
            badgeText: G("3B Editör|3D Builder"),
            onTileClick: paintTile
          }),
          W.jsxs("div", {
            className: "line spread",
            children: [
              W.jsxs("small", { children: [G("Duvar|Walls"), ": ", walls, "/3+ · ", G("Tuzak|Hazards"), ": ", hazards, "/1+"] }),
              W.jsxs("button", {
                type: "button",
                className: "accent",
                disabled: !hasStart || !hasGoal,
                onClick: trainCustom,
                children: [W.jsx(ba, {}), G("80 tur eğit ve sına|Train 80 & test")]
              })
            ]
          }),
          res &&
            W.jsxs(q, {
              type: res.ok ? "good" : "warn",
              children: [
                res.ok
                  ? G("Harika! Ajan senin tasarladığın parkuru çözmeyi öğrendi.|Great! The agent learned to solve your custom arena.")
                  : !res.greedy.goal
                  ? G("Ajan hedefe giden bir yol bulamadı. Yolun duvarlarla tamamen kapanmadığından emin ol.|The agent could not reach the goal. Make sure the path is not completely blocked.")
                  : G("Görev için en az 3 duvar ve 1 tuzak ekle.|Add at least 3 walls and 1 hazard to complete the mission."),
                " · ",
                G("Son 20 başarı|Last 20 success"),
                ": %",
                res.rate
              ]
            })
        ]
      }),
      W.jsxs("aside", {
        className: "panel socFlow",
        children: [
          W.jsx("h3", { children: G("Tasarım hedefleri|Design checklist") }),
          W.jsx("div", {
            className: "line checkpoints",
            children: [
              [G("3+ duvar|3+ walls"), walls >= 3],
              [G("1+ tuzak|1+ hazard"), hazards >= 1],
              [G("Hedefe ulaş|Agent reaches goal"), !!res && res.greedy.goal]
            ].map(([lbl, ok], idx) => W.jsxs("span", { className: ok ? "done" : "", children: [ok && W.jsx(H, {}), lbl] }, idx))
          }),
          W.jsx("h3", { children: G("Öğrenme eğrisi|Learning curve") }),
          W.jsx(rlLearningChart, { history: res ? res.trained.history : [] })
        ]
      }),
      shareOpen &&
        W.jsx(Sd, {
          title: "Harita kodu paylaş|Share map code",
          close: () => setShareOpen(!1),
          kind: "tone4",
          children: W.jsxs("div", {
            className: "socFlow",
            children: [
              W.jsx(q, { children: "Kod yalnızca 6×6 ızgaradaki kare türlerini içerir; kişisel bilgi barındırmaz.|The code only contains the 6×6 tile layout and no personal data." }),
              W.jsx(wd, {
                text: "Senin harita kodun|Your map code",
                children: W.jsx("input", { readOnly: !0, value: mapCode, onFocus: ev => ev.target.select() })
              }),
              W.jsx("button", {
                type: "button",
                onClick: async () => {
                  try {
                    await navigator.clipboard.writeText(mapCode);
                    setCopied(!0);
                    setTimeout(() => setCopied(!1), 1800);
                  } catch {}
                },
                children: G(copied ? "Kopyalandı|Copied" : "Kodu kopyala|Copy code")
              }),
              W.jsx(wd, {
                text: "Arkadaşının harita kodu|Partner’s map code",
                children: W.jsx("input", { value: codeInput, placeholder: "R-5001...", maxLength: 42, onChange: ev => setCodeInput(ev.target.value) })
              }),
              W.jsx("button", {
                type: "button",
                className: "accent",
                disabled: !parsedCode,
                onClick: () => {
                  if (!parsedCode) return;
                  setGrid(parsedCode);
                  setRes(null);
                  u({ customMap: parsedCode });
                  setShareOpen(!1);
                },
                children: G("Haritayı yükle|Load map")
              })
            ]
          })
        })
    ]
  });
}

// Tab 4 · Ajan düellosu (Extra 1: Cautious vs Bold)
function rlDuelTab({ s, u }) {
  let RL = window.__KODERA_RL__;
  let [res, setRes] = x.useState(null);
  let [ans, setAns] = x.useState(-1);
  typeof k9UseLive === "function" && k9UseLive("rl", 4, {
    ran: !!res,
    hazC: res ? res.hazC : null,
    hazB: res ? res.hazB : null,
    stepsC: res && res.gC ? res.gC.steps : null,
    stepsB: res && res.gB ? res.gB.steps : null
  });

  function runDuel() {
    let cautious = RL.trainEpisodes(RL.DUEL_MAP, null, 100, { alpha: 0.4, gamma: 0.92, epsilon: 0.2, hazardPenalty: -65, stepCost: -1, seed: 303 });
    let bold = RL.trainEpisodes(RL.DUEL_MAP, null, 100, { alpha: 0.4, gamma: 0.92, epsilon: 0.35, hazardPenalty: -8, stepCost: -2, seed: 303 });
    let gC = RL.runGreedyRollout(RL.DUEL_MAP, cautious.Q, { hazardPenalty: -65, stepCost: -1 });
    let gB = RL.runGreedyRollout(RL.DUEL_MAP, bold.Q, { hazardPenalty: -8, stepCost: -2 });
    let hazC = cautious.history.reduce((acc, h) => acc + h.hazards, 0);
    let hazB = bold.history.reduce((acc, h) => acc + h.hazards, 0);
    setRes({ cautious, bold, gC, gB, hazC, hazB });
  }

  return W.jsx("div", {
    className: "socFlow",
    children: W.jsxs("section", {
      className: "panel socFlow",
      children: [
        W.jsxs("div", {
          className: "line spread",
          children: [
            W.jsx("h2", { children: G("Ajan düellosu: Temkinli vs Cesur|Agent duel: Cautious vs Bold") }),
            W.jsxs("button", { type: "button", className: "accent", onClick: runDuel, children: [W.jsx(ba, {}), G("100 tur yarıştır|Race 100 episodes")] })
          ]
        }),
        W.jsx("p", {
          children: G(
            "Aynı tuzaklı parkurda Temkinli ajan (tuzak −65) ve Cesur ajan (tuzak −8) yarışıyor. Ceza büyüklüğünün seçilen rotayı nasıl değiştirdiğini karşılaştır.|On the same hazard map, Cautious (hazard −65) and Bold (hazard −8) compete. Compare how penalty size shapes their routes."
          )
        }),
        res &&
          W.jsxs("div", {
            className: "two",
            children: [
              W.jsxs("div", {
                className: "socTrial socFlow",
                children: [
                  W.jsx("h3", { children: G("Temkinli ajan (tuzak −65)|Cautious agent (hazard −65)") }),
                  W.jsx(rl3DBoard, { grid: RL.DUEL_MAP, Q: res.cautious.Q, agentPos: res.gC.path[res.gC.path.length - 1], trail: res.gC.path, compact: !0, celebrate: res.gC.goal, badgeText: G("Temkinli|Cautious") }),
                  W.jsxs("small", { children: [G("Toplam tuzak|Hazard hits"), ": ", res.hazC, " · ", G("Final adım|Final steps"), ": ", res.gC.steps] })
                ]
              }),
              W.jsxs("div", {
                className: "socTrial socFlow violetTrial",
                children: [
                  W.jsx("h3", { children: G("Cesur ajan (tuzak −8)|Bold agent (hazard −8)") }),
                  W.jsx(rl3DBoard, { grid: RL.DUEL_MAP, Q: res.bold.Q, agentPos: res.gB.path[res.gB.path.length - 1], trail: res.gB.path, compact: !0, celebrate: res.gB.goal, badgeText: G("Cesur|Bold") }),
                  W.jsxs("small", { children: [G("Toplam tuzak|Hazard hits"), ": ", res.hazB, " · ", G("Final adım|Final steps"), ": ", res.gB.steps] })
                ]
              })
            ]
          }),
        W.jsx("h3", { children: G("Tuzak cezasını çok büyük yapmak ajanı nasıl etkiler?|How does making hazard penalty very large affect the agent?") }),
        W.jsx("div", {
          className: "line",
          "data-k9-group": "rl-duel-quiz",
          children: [
            "Tuzaklardan uzak durup daha güvenli rota seçer|It stays away from hazards and picks a safer route",
            "Tuzaklara daha çok girer|It enters hazards more often",
            "Hiçbir fark yaratmaz|It makes no difference"
          ].map((lbl, idx) =>
            W.jsx(
              "button",
              {
                type: "button",
                disabled: !res,
                className: ans === idx ? "chosen" : "",
                onClick: () => {
                  setAns(idx);
                  u({ duelDone: idx === 0 || s.duelDone }, "rlDuel", idx === 0 ? 4 : null);
                },
                children: G(lbl)
              },
              idx
            )
          )
        }),
        ans >= 0 &&
          W.jsx(q, {
            type: ans === 0 ? "good" : "warn",
            children:
              ans === 0
                ? "Doğru! Ceza büyüdükçe riskli karelerin Q-değeri düşer ve ajan güvenli rotayı öğrenir.|Correct! Larger penalties lower Q-values near hazards, guiding the agent onto safer paths."
                : "İki ajanın toplam tuzak sayılarını karşılaştırıp tekrar dene.|Compare total hazard hits for both agents and try again."
          })
      ]
    })
  });
}

// Tab 5 · Q-Tablosu (Extra 2: Bellman X-Ray & Discount γ)
function rlPolicyTab({ s, u }) {
  let RL = window.__KODERA_RL__;
  let [gammaVal, setGammaVal] = x.useState(90);
  let [tile, setTile] = x.useState(0);
  let [tileTouched, setTileTouched] = x.useState(!1);
  let [gammaTouched, setGammaTouched] = x.useState(!1);
  let [ans, setAns] = x.useState(-1);
  typeof k9UseLive === "function" && k9UseLive("rl", 5, {
    tileTouched: tileTouched,
    gammaTouched: gammaTouched,
    gammaVal: gammaVal
  });

  let grid = RL.PRESET_MAPS[0].grid;
  let trained = x.useMemo(() => RL.trainEpisodes(grid, null, 90, { alpha: 0.4, gamma: gammaVal / 100, epsilon: 0.25, seed: 404 }), [gammaVal]);
  let row = trained.Q[tile] || [0, 0, 0, 0];
  let bestIdx = row.indexOf(Math.max(...row));

  return W.jsxs("div", {
    className: "socSplit rlMainGrid",
    children: [
      W.jsxs("section", {
        className: "panel socFlow",
        children: [
          W.jsxs("div", {
            className: "line spread",
            children: [
              W.jsx("h2", { children: G("Q-Tablosu ve gelecek önemi (γ)|Q-Table & discount factor (γ)") }),
              W.jsxs("span", { className: "tag", children: ["γ = ", (gammaVal / 100).toFixed(2)] })
            ]
          }),
          W.jsx(bd, { label: "Gelecek önemi (γ)|Discount factor (γ)", value: gammaVal, min: 10, max: 95, step: 5, set: v => { setGammaVal(v); setGammaTouched(!0); }, format: v => (v / 100).toFixed(2) }),
          W.jsx(rl3DBoard, {
            grid: grid,
            Q: trained.Q,
            agentPos: tile,
            selectedTile: tile,
            badgeText: "γ = " + (gammaVal / 100).toFixed(2),
            onTileClick: idx => { if (grid[idx] !== 1) { setTile(idx); setTileTouched(!0); } }
          }),
          W.jsx("small", { children: G("3B haritada bir kareye dokunarak 4 yönün Q-değerini incele.|Tap any open tile on the 3D arena to inspect its four Q-values.") })
        ]
      }),
      W.jsxs("aside", {
        className: "panel socFlow",
        children: [
          W.jsxs("h3", { children: [G("Kare Q-değerleri|Tile Q-values"), " (", Math.floor(tile / 6) + 1, ",", (tile % 6) + 1, ")"] }),
          W.jsx("div", {
            className: "rlQGrid",
            children: RL.DIRS.map((d, a) =>
              W.jsxs("div", { className: a === bestIdx ? "best" : "", children: [W.jsx("span", { children: d.arrow + " " + G(d.name) }), W.jsx("b", { children: row[a].toFixed(2) })] }, a)
            )
          }),
          W.jsx(q, {
            children:
              "Q(s, a) ← Q(s, a) + α · (r + γ · max Q(s′, a′) − Q(s, a)). " +
              G("Yüksek γ, uzaktaki hedef bayrağın değerini başlangıca kadar taşır.|High γ propagates the distant goal’s reward all the way back to Start.")
          }),
          W.jsx("h3", { children: G("Bir karede en yüksek Q-değeri Sağ (+34) ise açgözlü ajan ne yapar?|If the highest Q-value at a tile is Right (+34), what does a greedy agent do?") }),
          W.jsx("div", {
            className: "socFlow",
            "data-k9-group": "rl-policy-quiz",
            children: [
              "Sağ yönünü seçer|Chooses Right",
              "En küçük Q-değerini seçer|Chooses the smallest Q-value",
              "Dört yönden birini her zaman rastgele seçer|Always picks one of the four directions at random"
            ].map((lbl, idx) =>
              W.jsx(
                "button",
                {
                  type: "button",
                  className: ans === idx ? "chosen" : "",
                  onClick: () => {
                    setAns(idx);
                    u({ policyDone: idx === 0 || s.policyDone }, "rlPolicy", idx === 0 ? 5 : null);
                  },
                  children: G(lbl)
                },
                idx
              )
            )
          }),
          ans >= 0 &&
            W.jsx(q, {
              type: ans === 0 ? "good" : "warn",
              children:
                ans === 0
                  ? "Doğru! Açgözlü politika (ε=0) her zaman en yüksek Q-değerine sahip yönü seçer.|Correct! A greedy policy always picks the action with the highest Q-value."
                  : "Yukarıdaki tabloda vurgulanan en yüksek değerli yöne bak.|Look at the highlighted highest-value direction above."
            })
        ]
      })
    ]
  });
}

function rlScene({ s: e, u: t, k: n, go: r, openJournal: i }) {
  let Tab = [rlArenaTab, rlExploreTab, rlHackTab, rlBuilderTab, rlDuelTab, rlPolicyTab][n] || rlArenaTab;
  let rlTabIcons = [mr, sn, bo, hs, oc, D];
  return W.jsxs("div", {
    className: "social socFlow rlLab",
    children: [
      W.jsx("div", {
        className: "modeNav socialModes",
        role: "group",
        "aria-label": G("Pekiştirmeli öğrenme deneyleri|Reinforcement learning experiments"),
        children: af[4].map((lbl, idx) => {
          let Icon = rlTabIcons[idx] || mr;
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
          W.jsx("span", { className: "socLogo", children: W.jsx(mr, {}) }),
          W.jsx("small", {
            className: "growFlex",
            children: G(
              "Gerçek Q-Learning hesaplaması tarayıcıda çevrim dışı çalışır. Ajan yalnızca ödül ve ceza sinyalleriyle öğrenir.|Real tabular Q-Learning runs offline in the browser. The agent learns solely from rewards and penalties."
            )
          }),
          W.jsxs("button", { type: "button", onClick: i, children: [W.jsx(z, {}), G("Gözlem yaz|Record an observation")] }),
          gf(e, n) && n < 5 && W.jsxs("button", { type: "button", className: "accent", onClick: () => r(n + 1), children: [G(af[4][n + 1]), W.jsx(F, {})] })
        ]
      })
    ]
  });
}
