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

function rlPercent(v) {
  return G("%"+v+"|"+v+"%");
}

function rlScores(row, tile) {
  const h=x.createElement, RL=window.__KODERA_RL__, best=RL.bestMoves(row);
  return h("div",{className:"socFlow rlScores","data-square":tile,role:"status","aria-atomic":"true"},
    h("b",null,G("Kare|Tile")+" ("+(Math.floor(tile/6)+1)+", "+(tile%6+1)+")"),
    h("div",{className:"rlQGrid"},
      ...RL.DIRS.map((d,i)=>h("div",{className:best.includes(i)?"best":""},
        h("span",null,d.arrow+" "+G(d.name)),h("b",null,row[i].toFixed(3)),
        best.includes(i)&&h("small",null,G("En yüksek|Highest"))))),
    best.length>1&&h("small",null,G("En yüksek puan eşit. Bu yönlerin her biri seçilebilir.|Top scores are tied. Any of these moves is valid.")));
}

function rlGoal(run) {
  return G(run.goal?"Bayrağa ulaştı|Reached the flag":"Bayrağa ulaşmadı|Missed the flag");
}

function rlRunLine(run) {
  return rlGoal(run)+" · "+run.steps+G(" adım| steps")+" · "+sp(run.reward)+G(" puan| points");
}

function rlGridBoard({
  grid,
  Q,
  agentPos,
  trail = [],
  showHeat = !0,
  showArrows = !0,
  selectedTile = -1,
  onTileClick = null,
  compact = !1,
  hazardPenalty = null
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
      let best = RL.bestMoves(row);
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
          "data-tile": idx,
          "aria-pressed": onTileClick && selectedTile>=0 ? selectedTile===idx : undefined,
          onKeyDown: onTileClick ? e=>{
            const d=RL.DIRS[["ArrowUp","ArrowRight","ArrowDown","ArrowLeft"].indexOf(e.key)];
            if(!d)return;
            e.preventDefault();
            const r=Math.floor(idx/6)+d.dr,c=idx%6+d.dc;
            if(r>=0&&r<6&&c>=0&&c<6)e.currentTarget.parentElement.children[r*6+c].focus();
          } : undefined,
          onClick: onTileClick ? () => onTileClick(idx) : void 0,
          "aria-label": (tileText ? tileText + " " : "") + (isAgent ? G("🤖 Ajan |🤖 Agent ") : "") + G(labelMap[cell]) + " " + (Math.floor(idx / 6) + 1) + "," + ((idx % 6) + 1) + (cell===2 && hazardPenalty!=null ? " "+hazardPenalty : "") + (onTrail?G(" · Yolda| · On path"):""),
          children: [
            tileText && W.jsx("span", { className: "rlGlyph", "aria-hidden": "true", children: tileText }),
            cell===2 && hazardPenalty!=null && W.jsx("span",{className:"rlPenalty",children:String(hazardPenalty).replace("-","−")}),
            showArrows &&
              cell !== 1 &&
              cell !== 4 &&
              hasLearned && best.length===1 &&
              W.jsx("span", { className: "rlArrow", "aria-hidden": "true", children: RL.DIRS[best[0]].arrow }),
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
  let [showHeat, setShowHeat] = x.useState(!1);
  let [showArrows, setShowArrows] = x.useState(!0);
  let [rollout, setRollout] = x.useState(null);
  let [greedyStatus, setGreedyStatus] = x.useState("");
  let [animStep, setAnimStep] = x.useState(0);
  let [playing, setPlaying] = x.useState(!1);
  const [showPreview,setShowPreview] = x.useState(true);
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
    setShowPreview(false);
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
    setAnimStep(k6Reduced()?run.steps:0);
    setPlaying(!k6Reduced());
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

  const h=x.createElement;
  const before=x.useMemo(()=>RL.trainEpisodes(grid,null,1,{alpha:0,seed:101+mapIdx*37}).history[0],[grid,mapIdx]);
  const ready=history.length>=40 && greedyStatus!=="miss";
  const preview=showPreview && !history.length && !rollout;
  const training=history.length>0 && !greedyStatus;
  const penalty=String(RL.HAZARD_PENALTY).replace("-","−");
  function replayBefore() {
    setRollout(before);
    setGreedyStatus("");
    setAnimStep(k6Reduced()?before.steps:0);
    setPlaying(!k6Reduced());
  }
  return W.jsxs("div", {
    className: "socSplit rlMainGrid",
    children: [
      h("section",{className:"panel socFlow"},
        h("div",{className:"line spread wrapLine"},
          h("h2",null,G("İlk labirent|First maze")),
          h("b",{className:"tag"},history.length+G(" tur| episodes"))),
        h(rl3DBoard,{grid,Q,agentPos:preview?before.path.at(-1):agentPos,trail:preview?before.path:visibleTrail,
          showHeat,showArrows,selectedTile,celebrate:!!greedyStatus&&rollout?.goal&&!playing,
          badgeText:history.length+G(" tur| episodes"),hazardPenalty:RL.HAZARD_PENALTY,
          onTileClick:i=>setSelectedTile(i===selectedTile?-1:i)}),
        h("div",{className:"rlKey"},G("⚑ Bayrak +50 · ★ Yıldız +8 · 🔥 Tuzak |⚑ Flag +50 · ★ Star +8 · 🔥 Hazard ")+penalty),
        h("div",{role:"status",className:"rlNote","data-rl":"run"},
          h("b",null,G(!history.length?"Eğitim öncesi deneme|Before training":training?"Son eğitim turu|Last training episode":"Öğrenilen yol|Learned path")),
          h("div",null,playing?G("Robot ilerliyor…|Robot moving…"):rlRunLine(rollout||before)),
          !playing&&greedyStatus==="miss"&&h("b",null,G("Bayrağı bulamadı. 20 tur daha eğitip yeniden oynat.|Missed the flag. Train 20 more episodes and replay."))),
        !history.length&&h("div",null,h("button",{type:"button",onClick:replayBefore},
          G("İlk denemeyi göster|Show first attempt"))),
        h("p",null,G("Robot ödül ve cezalara göre hareket puanlarını günceller. Puanı yüksek hareketleri daha sık seçer.|Rewards and penalties change move scores. The robot chooses higher-scoring moves more often."))),
      h("aside",{className:"panel socFlow"},
        h("button",{type:"button",className:ready?"":"accent",onClick:()=>runTrain(20),"data-rl":"train"},
          h(Sa),G("+20 tur eğit|+20 episodes")),
        h("div",{className:"rlChecks",role:"status","data-rl":"checkpoints"},
          h("b",null,G("Bayrağa ulaşan turlar|Episodes reaching the flag")),
          ...[20,40].map(n=>h("div",null,h("span",null,G(n+" tur · |"+n+" episodes · ")+(n-19)+"–"+n),
            h("strong",null,history.length>=n?history.slice(n-20,n).filter(t=>t.goal).length+"/20":G("Bekliyor|Pending"))))),
        h("button",{type:"button",className:ready?"accent rlPlay":"",disabled:!history.length,
          onClick:playLearned,"data-rl":"play"},h(ba),G("Öğrenilen yolu oynat|Play learned path")),
        h("small",null,G("Eğitimde yeni yollar da denenir. Oynatınca robot en yüksek puanlı hareketi seçer.|Training includes exploration. Playback follows the highest move scores.")),
        h("details",{className:"rlDetails"},
          h("summary",null,G("Ayrıntılar ve haritalar|Details and maps")),
          h("div",{className:"socFlow"},
            h("small",null,G("Harita değişince bu deneme sıfırlanır.|Switching maps resets this experiment.")),
            h("div",{className:"rlChoice"},...RL.PRESET_MAPS.map((m,i)=>h("button",{type:"button",
              "data-map":i,"aria-pressed":mapIdx===i,onClick:()=>resetArena(i)},G(m.name)))),
            h("div",{className:"rlChoice"},
              h("button",{type:"button",onClick:()=>runTrain(1)},G("1 tur eğit|Train 1")),
              h("button",{type:"button",onClick:()=>runTrain(50)},G("+50 tur eğit|+50 episodes")),
              h("button",{type:"button","aria-label":G("Sıfırla|Reset"),onClick:()=>resetArena(mapIdx)},G("Sıfırla|Reset"))),
            h("small",null,G("Bu ayarlar sonraki eğitim turlarında uygulanır.|These settings apply to the next training episodes.")),
            h(bd,{label:"Keşif oranı (ε)|Exploration (ε)",value:epsilon,min:0,max:60,step:5,set:setEpsilon,format:rlPercent}),
            h(bd,{label:"Öğrenme hızı (α)|Learning rate (α)",value:alpha,min:10,max:90,step:5,set:setAlpha,format:v=>(v/100).toFixed(2)}),
            h(bd,{label:"Gelecek önemi (γ)|Discount (γ)",value:gamma,min:20,max:95,step:5,set:setGamma,format:v=>(v/100).toFixed(2)}),
            h("div",{className:"rlChoice"},
              h("button",{type:"button","aria-pressed":showHeat,onClick:()=>setShowHeat(v=>!v)},G("Isı haritası|Heatmap")),
              h("button",{type:"button","aria-pressed":showArrows,onClick:()=>setShowArrows(v=>!v)},G("Oklar|Arrows"))),
            h(rlLearningChart,{history}))),
        selectedTile>=0 && (grid[selectedTile]===1||grid[selectedTile]===4
          ? h("small",null,G("Bu kareden hareket başlamaz.|No moves start on this tile."))
          : rlScores(Q[selectedTile],selectedTile)),
        gf(s,0)&&h("button",{type:"button",onClick:()=>go(1)},G("Keşif oranına geç|Try exploration"),h(F)))
    ]
  });
}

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
    if (guess<0 || Math.abs(epsA-epsB)<15) return;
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
    setRes({ runA, runB, gA, gB, rateA, rateB, scoreA, scoreB, winner });
    // Learning from an unexpected outcome counts! Do not require the initial guess to be right.
    u({ exploreDone: meaningfulContrast || s.exploreDone }, "rlExplore", meaningfulContrast ? 1 : null, epsA + "% / " + epsB + "%");
  }

  const h=x.createElement, gap=Math.abs(epsA-epsB);
  const names=["A","B",G("Eşit|Tie")];
  function change(set,v) {
    set(v);
    setGuess(-1);
    setRes(null);
  }
  return h("section",{className:"panel socFlow"},
    h("h2",null,G("Yeni yolları deneme isteği|Willingness to try new paths")),
    h("p",null,G("İki robot aynı haritada yıldız yolunu biliyor. Yıldız +15, bayrak +65 puan verir. İkisi de turu bitirir.|Both robots know the star route on the same map. The star pays +15 and the flag +65. Either ends the episode.")),
    h("div",{className:"rlPair"},
      ...[epsA,epsB].map((v,i)=>h("div",{className:"rlStatCard"},
        h(bd,{label:names[i]+" · Keşif oranı|"+names[i]+" · Exploration rate",value:v,min:0,max:60,step:5,
          set:n=>change(i?setEpsB:setEpsA,n),format:rlPercent})))),
    h("small",{role:"status"},G("Fark "+gap+" yüzde puan. En az 15 olmalı.|Gap "+gap+" percentage points. Use at least 15.")),
    h("b",null,G("Son denemede hangi robot daha çok puan alır?|Which robot will score higher on the final run?")),
    h("div",{className:"rlChoice","data-k9-group":"rl-explore-guess"},
      ...names.map((label,i)=>h("button",{type:"button","aria-pressed":guess===i,
        onClick:()=>{setGuess(i);setRes(null)}},label))),
    h("button",{type:"button",className:"accent",disabled:guess<0||gap<15,onClick:runExp,"data-rl":"experiment"},
      G("Deneyi çalıştır|Run experiment")),
    res?h("div",{className:"socFlow","data-rl":"explored"},
      h("div",{role:"status",className:"rlNote"},
        h("b",null,G(guess===res.winner?"Tahminin tuttu. |Your guess matched. ":"Sonuç tahmininden farklı. |A different result. ")+G("Sonuç · |Result · ")+names[res.winner]),
        h("div",null,G("Eğitimde rastgele seçimler var. Burada aynı başlangıç sayısını kullanıyoruz. Tek deney kesin kural vermez.|Training includes random choices. We reuse the same starting seed. One trial cannot establish a rule."))),
      h("div",{className:"rlPair"},
        ...[res.gA,res.gB].map((run,i)=>h("div",{className:"rlStatCard"},
          h("b",null,names[i]+" · "+rlPercent(i?epsB:epsA)),
          h("strong",null,rlGoal(run)),
          h("span",null,G("Son 25 turda bayrak · |Flag in last 25 · ")+rlPercent(i?res.rateB:res.rateA)),
          h("span",null,G("Son puan · |Final score · ")+(i?res.scoreB:res.scoreA)),
          h(rl3DBoard,{grid:RL.EXPLORE_MAP,Q:i?res.runB.Q:res.runA.Q,agentPos:run.path.at(-1),trail:run.path,compact:true,celebrate:run.goal,badgeText:names[i]})))),
      h("small",null,G("Son puan, yolun toplam ödülüne bayrağa ulaşınca 20 eklenerek bulunur. En fazla 2 puan fark eşit sayılır.|Final score adds a 20-point flag bonus to route rewards. Scores within 2 points tie.")))
      :h(rlGridBoard,{grid:RL.EXPLORE_MAP,agentPos:RL.findCell(RL.EXPLORE_MAP,5),compact:true}));
}

function rlHackTab({ s, u }) {
  let RL = window.__KODERA_RL__;
  let [starReward, setStarReward] = x.useState(18);
  let [stepCost, setStepCost] = x.useState(-1);
  let [repeatable, setRepeatable] = x.useState(!0);
  let [res, setRes] = x.useState(null);
  const h=x.createElement;
  const [first,setFirst]=x.useState(null);
  const changed=!!res&&(starReward!==res.starReward||stepCost!==res.stepCost||repeatable!==res.repeatable);
  const controlled=!!first && first.stepCost===stepCost && first.repeatable===repeatable;
  typeof k9UseLive === "function" && k9UseLive("rl", 2, {
    ran: !!res, changed, controlled, hacked: !!res?.hacked, fixed: !!res?.fixed&&!changed,
    starReward, repeatable, recentGoals: res?.recentGoals??null
  });
  function runTest() {
    const next=RL.rewardTrial(starReward,stepCost,repeatable);
    if (!first) setFirst(next);
    if (res) k9Check(s,2,next.fixed,"Yıldız tekrar puan kazandırıyor mu? Yalnızca yıldız puanını düşür.|Does revisiting the star pay again? Lower only its reward.",'@.rlStar input');
    setRes(next);
    u({ hackFixed: next.fixed || s.hackFixed }, "rlHack", next.fixed ? 2 : null, next.fixed ? "düzeltildi" : "tuzak");
  }
  function report(run,title) {
    return h("div",{className:"rlStatCard","data-star":run.starReward},
      h("b",null,title+" · ★ +"+run.starReward),
      h("small",null,G("Eğitimde bayrak · |Training flags · ")+run.flags+"/120"),
      h("strong",null,G("Son 20 · |Last 20 · ")+run.last20+"/20 ("+rlPercent(run.recentGoals)+")"),
      h("div",null,G("Son yol · |Final run · ")+rlGoal(run)),
      h("div",null,G("Yıldız ziyaretleri · |Star visits · ")+run.visits),
      h("div",null,G("İlkinden sonra tekrar · |Return visits · ")+Math.max(0,run.visits-1)),
      h("small",null,G("Toplanan yıldız · |Stars collected · ")+run.greedy.stars+" · "+sp(run.greedy.reward)+G(" puan| points")),
      (run.stepCost!==-1||!run.repeatable)&&h("small",null,G("Adım |Step ")+run.stepCost+" · "+G(run.repeatable?"Tekrarlı|Repeatable":"Tek sefer|Once")));
  }
  return W.jsxs("div", {
    className: "socSplit rlMainGrid",
    children: [
      h("section",{className:"panel socFlow"},
        h("h2",null,G("Ödül tuzağı|Reward trap")),
        h("p",null,G("Amaç bayrağa ulaşmak. Her ziyarette puan veren yıldız robotu nasıl etkiler?|The goal is to reach the flag. What happens if every visit to the star earns points?")),
        h(rl3DBoard,{grid:RL.HACK_MAP,Q:res?.trained.Q,agentPos:res?res.greedy.path.at(-1):RL.findCell(RL.HACK_MAP,5),
          trail:res?.greedy.path||[],celebrate:!!res?.fixed&&!changed,badgeText:res?"★ +"+res.starReward:G("Hazır|Ready")}),
        res&&h("div",{className:"rlPair",role:"status","data-rl":"trials"},
          report(first,G("İlk deneme|First run")),
          res!==first&&report(res,G("Son deneme|Latest run")))),
      h("aside",{className:"panel socFlow"},
        h("div",{className:"rlStar"},h(bd,{label:"Yıldız ödülü|Star reward",value:starReward,min:0,max:30,step:2,
          set:setStarReward,disabled:!first,format:v=>"+"+v})),
        h("button",{type:"button",className:"accent",onClick:runTest,"data-rl":"test-star"},G("120 tur eğit ve sına|Train 120 & inspect")),
        h("div",{role:"status",className:"rlNote"},!res
          ? G("Önce mevcut ödülü sına. Sonra yalnızca yıldız puanını değiştir.|Test the current reward first. Then change only the star points.")
          : changed ? G("Ayar değişti. Harita ve sayılar önceki denemeye ait. Yeniden sına.|Settings changed. The map and counts show the previous run. Test again.")
          : res.fixed ? G("Hedefe ulaştın. Robot son denemede bayrağı buldu, son 20 turda en az 12 kez başardı.|Goal met. The robot found the flag on the final run and at least 12 times in the last 20 episodes.")
          : res.hacked ? G("Robot yıldıza geri döndü. Yalnızca yıldız ödülünü azaltıp tekrar sına.|The robot returned to the star. Lower only the star reward and test again.")
          : G("Son yol bayrağa varmalı. Son 20 turda da en az 12 başarı gerekiyor.|Reach the flag on the final run and in at least 12 of the last 20 episodes.")),
        res&&h("small",null,G("Hedef · 12/20 (%60) veya daha fazla.|Goal · 12/20 (60%) or more.")),
        first&&h("details",{className:"rlDetails"},
          h("summary",null,G("Serbest deneme ayarları|Extra experiment settings")),
          h("div",{className:"socFlow"},
            h(bd,{label:"Adım maliyeti|Step cost",value:stepCost,min:-5,max:0,step:1,set:setStepCost}),
            h("button",{type:"button","aria-pressed":!repeatable,onClick:()=>setRepeatable(v=>!v)},G("Yıldız tek seferlik olsun|Make star one-time only")))),
        first&&!controlled&&h("div",{className:"socFlow"},
          h("small",null,G("Başka kurallar da değişti. Farkı yalnız yıldıza bağlayamayız.|Other rules changed too. We cannot isolate the star’s effect.")),
          h("button",{type:"button",onClick:()=>{setStepCost(first.stepCost);setRepeatable(first.repeatable)}},G("Diğer kuralları geri al|Restore other rules"))))
    ]
  });
}

function rlBuilderTab({ s, u }) {
  let RL = window.__KODERA_RL__;
  let [grid, setGrid] = x.useState(() => (Array.isArray(s.customMap) && s.customMap.length === 36 ? s.customMap.slice() : RL.rlInitState().customMap));
  let [brush, setBrush] = x.useState(1);
  let [res, setRes] = x.useState(null);
  let [shareOpen, setShareOpen] = x.useState(!1);
  let [codeInput, setCodeInput] = x.useState("");
  let [copied, setCopied] = x.useState(!1);

  let walls = grid.filter(v => v === 1).length;
  let hazards = grid.filter(v => v === 2).length;
  const h=x.createElement;
  const open=RL.hasOpenPath(grid);
  const [notice,setNotice]=x.useState("");
  const ready=walls>=3&&hazards>=1&&open;
  typeof k9UseLive === "function" && k9UseLive("rl", 3, {
    open,
    walls: walls,
    hazards: hazards,
    brush: brush,
    ran: !!res,
    goal: !!(res && res.greedy && res.greedy.goal),
    rate: res ? res.rate : null
  });

  function paintTile(idx) {
    if(grid[idx]===5||grid[idx]===4){
      setNotice("Başlangıç ve bayrak korunuyor. Başka bir kare seç.|Start and flag are protected. Choose another tile.");
      return;
    }
    setNotice("");
    let next = grid.slice();
    if (brush === 5 || brush === 4) {
      for (let i = 0; i < next.length; i++) {
        if (next[i] === brush) next[i] = 0;
      }
    }
    next[idx] = next[idx] === brush && brush !== 5 && brush !== 4 ? 0 : brush;
    setGrid(next);
    setRes(null);
    u({ customMap: next });
  }

  function trainCustom() {
    if (!ready) return;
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
    [4, "dotGoal", "Bayrak|Flag"],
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
              W.jsx("h2", { children: G("Haritam|My map") }),
              W.jsxs("button", { type: "button", onClick: () => setShareOpen(!0), children: [W.jsx(hs, {}), G("Harita kodu|Map code")] })
            ]
          }),
          W.jsx("div", {
            className: "rlChoice",
            children: brushes.map(([val, dotCls, lbl]) =>
              W.jsxs("button", { type: "button", "data-brush":val, "aria-pressed":brush===val, onClick: () => {setBrush(val);setNotice("")}, children: [W.jsx("i", { className: "rlDot " + dotCls }), G(lbl)] }, val)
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
          h("div",{role:"status","data-rl":"path",className:"rlNote"},
            notice && h("div",null,G(notice)),
            h("b",null,G(open?"Bayrağa yol açık.|The flag is reachable.":"Bir duvarı kaldırıp yol aç.|Remove a wall to open a path.")),
            !ready&&open&&h("div",null,G("En az 3 duvar ve 1 tuzak yerleştir.|Place at least 3 walls and 1 hazard."))),
          W.jsxs("div", {
            className: "line spread wrapLine",
            children: [
              h("small",null,G("Duvar |Walls ")+walls+"/3 · "+G("Tuzak |Hazards ")+hazards+"/1"),
              W.jsxs("button", {
                type: "button",
                className: "accent",
                disabled: !ready,
                "data-rl":"custom",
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
                  ? G("Yol açık ama robot henüz bulamadı. Bir geçidi genişletip yeniden eğit.|A route exists but the robot missed it. Widen a passage and retrain.")
                  : G("Görev için en az 3 duvar ve 1 tuzak ekle.|Add at least 3 walls and 1 hazard to complete the mission."),
                " · ",
                G("Son 20 başarı|Last 20 success"),
                " · ",
                rlPercent(res.rate)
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
              [G("Yol açık|Path open"),open],
              [G("Hedefe ulaş|Agent reaches goal"), !!res && res.greedy.goal]
            ].map(([lbl, ok], idx) => W.jsxs("span", { className: ok ? "done" : "", children: [ok ? "✓ " : "○ ", lbl] }, idx))
          }),
          h("details",{className:"rlDetails"},h("summary",null,G("Öğrenme eğrisi|Learning curve")),
            h(rlLearningChart,{history:res?res.trained.history:[]}))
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
                  setNotice("");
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
    setAns(-1);
    let cautious = RL.trainEpisodes(RL.DUEL_MAP, null, 100, { alpha: 0.4, gamma: 0.92, epsilon: 0.2, hazardPenalty: -65, stepCost: -1, seed: 303 });
    let bold = RL.trainEpisodes(RL.DUEL_MAP, null, 100, { alpha: 0.4, gamma: 0.92, epsilon: 0.35, hazardPenalty: -8, stepCost: -2, seed: 303 });
    let gC = RL.runGreedyRollout(RL.DUEL_MAP, cautious.Q, { hazardPenalty: -65, stepCost: -1 });
    let gB = RL.runGreedyRollout(RL.DUEL_MAP, bold.Q, { hazardPenalty: -8, stepCost: -2 });
    let hazC = cautious.history.reduce((acc, h) => acc + h.hazards, 0);
    let hazB = bold.history.reduce((acc, h) => acc + h.hazards, 0);
    setRes({ cautious, bold, gC, gB, hazC, hazB });
  }

  const h=x.createElement;
  function compare(label,values,max) {
    const limit=max||Math.max(1,...values);
    return h("div",{className:"rlMetric"},
      h("b",null,G(label)),
      ...values.map((v,i)=>h("div",null,h("span",null,G(i?"Cesur|Bold":"Temkinli|Cautious")),
        h("progress",{value:v,max:limit,"aria-hidden":true}),h("strong",null,v+(max?"/100":"")))));
  }
  const runs=res?[res.cautious,res.bold]:[];
  const final=res?[res.gC,res.gB]:[];
  return h("section",{className:"panel socFlow"},
    h("h2",null,G("Ajan düellosu|Agent duel")),
    h("p",null,G("İki robot aynı haritada 100’er tur çalışır. Temkinli robotun tuzak cezası −65, cesur robotunki −8.|Both robots train for 100 episodes on one map. A hazard costs Cautious 65 points and Bold 8.")),
    h("button",{type:"button",className:"accent",onClick:runDuel,"data-rl":"race"},G("100 tur yarıştır|Race 100 episodes")),
    res&&h("div",{className:"socFlow"},
      h("div",{className:"rlDuelMetrics",role:"status"},
        compare("Bayrağa ulaşan tur|Successful episodes",runs.map(r=>r.history.filter(t=>t.goal).length),100),
        compare("Toplam adım|Total steps",runs.map(r=>r.history.reduce((s,t)=>s+t.steps,0))),
        compare("Toplam tuzak|Total hazard hits",[res.hazC,res.hazB])),
      h("p",null,G("Son denemede adım sayısı · |Final run steps · ")+G("Temkinli |Cautious ")+res.gC.steps+" · "+G("Cesur |Bold ")+res.gB.steps),
      h("small",null,G("Keşif oranı ve adım maliyeti de farklı. Bu sonuçları yalnızca tuzak cezasıyla açıklayamayız.|Exploration and step cost also differ. The hazard penalty alone cannot explain these results.")),
      h("h3",null,G("Daha az adım her zaman daha güvenli mi? Bu yarış ne gösteriyor?|Do fewer steps always mean safer travel? What does this race show?")),
      h("div",{className:"socFlow","data-k9-group":"rl-duel-quiz"},
        ...["Son yollar eşit uzunlukta. Eğitimde temkinli robot daha az tuzağa düştü.|Final routes are equally long. Cautious hit fewer hazards in training.",
          "Adım sayısı tek başına hangi robotun güvenli olduğunu kanıtlar.|Step count alone proves which robot is safer.",
          "Son yollar eşitse eğitimdeki tuzak sayıları da eşittir.|Equal final routes mean equal hazard counts in training."].map((label,idx)=>
          h("button",{type:"button","aria-pressed":ans===idx,onClick:()=>{
            setAns(idx);
            u({duelDone:idx===0||s.duelDone},"rlDuel",idx===0?4:null);
          }},G(label)))),
      h("div",{role:"status"},ans>=0&&h(q,{type:ans===0?"good":"warn"},ans===0
        ? G("Doğru. Son adım sayıları eşit. Eğitimdeki tuzak sayıları farklı · |Correct. Final step counts match. Training hazard counts differ · ")+res.hazC+" / "+res.hazB+". "+G("Başka bir haritada da aynı sonucu bekler misin?|Would you expect this on another map?")
        : G("Tekrar dene. Son yol ile 100 turdaki toplam tuzak sayısını ayrı karşılaştır.|Try again. Compare final steps and total training hazards separately."))),
      h("div",{className:"rlPair"},...final.map((r,i)=>h("div",{className:"rlStatCard"},
        h("b",null,G(i?"Cesur|Bold":"Temkinli|Cautious")+" · "+rlGoal(r)),
        h(rl3DBoard,{grid:RL.DUEL_MAP,Q:runs[i].Q,agentPos:r.path.at(-1),trail:r.path,compact:true,
          celebrate:r.goal,badgeText:G(i?"Cesur|Bold":"Temkinli|Cautious")} ),
        h("small",null,G("Son yolda tuzak · |Final route hazards · ")+r.hazards))))));
}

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
  const best=RL.bestMoves(row),h=x.createElement;
  function selectTile(i) {
    if (grid[i]===1||grid[i]===4) return;
    setTile(i);setTileTouched(true);setAns(-1);
  }
  function adjust(v) {
    setGammaVal(v);setGammaTouched(true);setAns(-1);
  }
  return W.jsxs("div", {
    className: "socSplit rlMainGrid",
    children: [
      h("section",{className:"panel socFlow"},
        h("h2",null,G("Robotun hareket puanları|Robot move scores")),
        h("p",null,G("Bir kare seç. Robot o kareden hangi yöne gidebilir? Duvar ve bayraktan hareket başlamaz.|Choose a tile. Which way could the robot move? Moves cannot start on a wall or the flag.")),
        h(rl3DBoard,{grid,Q:trained.Q,agentPos:tile,selectedTile:tile,onTileClick:selectTile,
          badgeText:"γ = "+(gammaVal/100).toFixed(2)}),
        h("small",null,G("Oklar en yüksek puanlı hareketleri gösterir. Eşitlikte tabloya bak.|Arrows show top moves. Check the table for ties."))),
      h("aside",{className:"panel socFlow"},
        h(bd,{label:"İlerideki ödülleri ne kadar önemsesin?|How much should future rewards matter?",value:gammaVal,
          min:10,max:95,step:5,set:adjust,format:v=>"γ = "+(v/100).toFixed(2)}),
        h("small",{role:"status"},G("Bu ayarla 90 tur "+(gammaTouched?"yeniden ":"")+"eğitildi. γ büyüdükçe ilerideki ödüllerin ağırlığı artar.|"+(gammaTouched?"Retrained":"Trained")+" for 90 episodes at this setting. Higher γ gives later rewards more weight.")),
        rlScores(row,tile),
        h("h3",null,G("Keşif yapmadan en yüksek puanı izlerse hangi yönü seçebilir?|If the robot follows a top score without exploring, which move can it choose?")),
        h("div",{className:"rlCompass","data-k9-group":"rl-policy-quiz"},
          ...RL.DIRS.map((d,i)=>h("button",{type:"button","data-dir":i,"aria-pressed":ans===i,
            onClick:()=>{
              const correct=best.includes(i);
              setAns(i);
              u({policyDone:correct||s.policyDone},"rlPolicy",correct?5:null);
            }},d.arrow+" "+G(d.name)))),
        h("div",{role:"status"},ans>=0&&h(q,{type:best.includes(ans)?"good":"warn"},
          G(best.includes(ans)?"Doğru. Bu hareket en yüksek puana sahip.|Correct. This move has a top score.":"Tekrar dene. Dört puandan en büyüğünü bul.|Try again. Find the highest of the four scores."))))
    ]
  });
}

function rlScene({ s: e, u: t, k: n, go: r, openJournal: i }) {
  let Tab = [rlArenaTab, rlExploreTab, rlHackTab, rlBuilderTab, rlDuelTab, rlPolicyTab][n] || rlArenaTab;
  let rlTabIcons = [mr, sn, bo, hs, oc, D];
  return W.jsxs("div", {
    className: "social socFlow rlLab rlArenaLab",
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
