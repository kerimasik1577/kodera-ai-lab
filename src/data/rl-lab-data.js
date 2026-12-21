/*
 * Kodera AI Lab — Lab 5: Oyun Zekâsı Arenası (Game AI Arena / Reinforcement Learning)
 *
 * Self-contained deterministic Q-Learning engine, preset 6x6 arenas, custom map share
 * codes, cover/badge SVG artwork, 6 missions (4 core + 2 extra), 12 bilingual quiz
 * questions, and Teacher Lesson Guide.
 */
(function initKoderaRL() {
  // Cell types on 6x6 grid:
  // 0: empty, 1: wall, 2: hazard (trap), 3: bonus star, 4: goal flag, 5: start
  var GRID_N = 6;
  var DIRS = [
    { dr: -1, dc: 0, arrow: "↑", name: "Yukarı|Up" },
    { dr: 0, dc: 1, arrow: "→", name: "Sağ|Right" },
    { dr: 1, dc: 0, arrow: "↓", name: "Aşağı|Down" },
    { dr: 0, dc: -1, arrow: "←", name: "Sol|Left" }
  ];

  // Preset 6x6 maps
  var PRESET_MAPS = [
    {
      id: "starter",
      name: "Başlangıç labirenti|Starter maze",
      grid: [
        5, 0, 0, 1, 0, 0,
        0, 1, 0, 1, 0, 0,
        0, 1, 0, 0, 3, 0,
        0, 0, 2, 1, 1, 0,
        1, 0, 0, 0, 0, 0,
        0, 0, 2, 0, 0, 4
      ]
    },
    {
      id: "bridge",
      name: "Kestirme köprü|Shortcut bridge",
      grid: [
        5, 0, 0, 0, 0, 0,
        1, 1, 2, 1, 1, 0,
        0, 0, 0, 3, 1, 0,
        0, 1, 1, 0, 0, 0,
        0, 0, 2, 0, 1, 0,
        0, 0, 0, 0, 0, 4
      ]
    },
    {
      id: "corridor",
      name: "Tuzak koridoru|Hazard corridor",
      grid: [
        5, 0, 0, 0, 0, 0,
        0, 2, 2, 2, 1, 0,
        0, 0, 3, 0, 0, 0,
        1, 1, 2, 1, 0, 0,
        0, 0, 0, 0, 2, 0,
        0, 0, 1, 0, 0, 4
      ]
    }
  ];

  // Special map for Mission 2 (Exploration): close small-exit star (+15) vs unexplored big goal (+65)
  var EXPLORE_MAP = [
    5, 0, 4, 1, 0, 0,
    3, 1, 0, 1, 0, 0,
    0, 1, 0, 0, 0, 0,
    0, 0, 0, 2, 1, 0,
    0, 1, 0, 0, 0, 0,
    0, 0, 2, 0, 0, 0
  ];

  // Special map for Mission 3 (Reward Hacking): repeatable bonus star right beside Start
  var HACK_MAP = [
    5, 3, 0, 1, 0, 0,
    0, 0, 0, 1, 0, 0,
    0, 1, 0, 0, 0, 0,
    0, 1, 2, 1, 1, 0,
    0, 0, 0, 0, 0, 0,
    0, 0, 2, 0, 0, 4
  ];

  // Special map for Extra Mission 5 (Duel): risky short path through hazards vs safe long path
  var DUEL_MAP = [
    5, 0, 0, 0, 0, 0,
    0, 2, 0, 2, 1, 0,
    0, 2, 0, 2, 1, 0,
    0, 0, 0, 0, 1, 0,
    1, 1, 2, 0, 0, 0,
    0, 0, 0, 0, 0, 4
  ];

  function seededRand(seed) {
    var t = (seed >>> 0) + 1013904223;
    return function () {
      t = (Math.imul(t, 1664525) + 1013904223) >>> 0;
      return t / 4294967296;
    };
  }

  function findCell(grid, kind) {
    for (var i = 0; i < grid.length; i++) {
      if (grid[i] === kind) return i;
    }
    return kind === 5 ? 0 : grid.length - 1;
  }

  function createEmptyQ() {
    return Array.from({ length: GRID_N * GRID_N }, function () {
      return [0, 0, 0, 0];
    });
  }

  function cloneQ(Q) {
    return Q.map(function (row) {
      return row.slice();
    });
  }

  function stepEnv(grid, pos, action, opts, collectedStars) {
    var r = Math.floor(pos / GRID_N);
    var c = pos % GRID_N;
    var nr = r + DIRS[action].dr;
    var nc = c + DIRS[action].dc;

    // Out of bounds or wall -> stay in place with small bump penalty
    if (nr < 0 || nr >= GRID_N || nc < 0 || nc >= GRID_N || grid[nr * GRID_N + nc] === 1) {
      return { next: pos, reward: opts.stepCost - 2, done: false, event: "wall" };
    }

    var next = nr * GRID_N + nc;
    var cell = grid[next];

    if (cell === 4) {
      return { next: next, reward: opts.goalReward, done: true, event: "goal" };
    }
    if (cell === 2) {
      return { next: next, reward: opts.hazardPenalty, done: !!opts.endOnHazard, event: "hazard" };
    }
    if (cell === 3) {
      var canCollect = opts.repeatableStars || !collectedStars.has(next);
      if (canCollect) {
        if (!opts.repeatableStars) collectedStars.add(next);
        return { next: next, reward: opts.starReward, done: !!opts.endOnStar, event: "star" };
      }
    }
    return { next: next, reward: opts.stepCost, done: false, event: "move" };
  }

  function bestAction(row, rand) {
    var best = -Infinity;
    var ties = [];
    for (var a = 0; a < 4; a++) {
      if (row[a] > best + 1e-6) {
        best = row[a];
        ties = [a];
      } else if (Math.abs(row[a] - best) <= 1e-6) {
        ties.push(a);
      }
    }
    return ties[Math.floor(rand() * ties.length)];
  }

  function trainEpisodes(grid, initialQ, episodes, config) {
    var opts = Object.assign(
      {
        alpha: 0.35,
        gamma: 0.9,
        epsilon: 0.25,
        stepCost: -1,
        goalReward: 50,
        hazardPenalty: -30,
        starReward: 8,
        repeatableStars: false,
        endOnHazard: false,
        maxSteps: 36,
        seed: 42
      },
      config || {}
    );

    var Q = initialQ ? cloneQ(initialQ) : createEmptyQ();
    var start = findCell(grid, 5);
    var rand = seededRand(opts.seed);
    var history = [];

    for (var ep = 0; ep < episodes; ep++) {
      var pos = start;
      var totalReward = 0;
      var steps = 0;
      var reachedGoal = false;
      var hitsHazard = 0;
      var starsPicked = 0;
      var collected = new Set();
      var path = [pos];

      for (var s = 0; s < opts.maxSteps; s++) {
        var action = rand() < opts.epsilon ? Math.floor(rand() * 4) : bestAction(Q[pos], rand);
        var res = stepEnv(grid, pos, action, opts, collected);
        var nextMax = res.done ? 0 : Math.max.apply(null, Q[res.next]);
        var tdTarget = res.reward + opts.gamma * nextMax;
        Q[pos][action] = +(Q[pos][action] + opts.alpha * (tdTarget - Q[pos][action])).toFixed(3);

        totalReward += res.reward;
        steps++;
        if (res.event === "hazard") hitsHazard++;
        if (res.event === "star") starsPicked++;
        pos = res.next;
        path.push(pos);

        if (res.done) {
          if (res.event === "goal") reachedGoal = true;
          break;
        }
      }

      history.push({
        reward: Math.round(totalReward),
        steps: steps,
        goal: reachedGoal,
        hazards: hitsHazard,
        stars: starsPicked,
        path: path
      });
    }

    return { Q: Q, history: history };
  }

  function runGreedyRollout(grid, Q, config) {
    var opts = Object.assign(
      {
        stepCost: -1,
        goalReward: 50,
        hazardPenalty: -30,
        starReward: 8,
        repeatableStars: false,
        endOnHazard: false,
        maxSteps: 30
      },
      config || {}
    );
    var start = findCell(grid, 5);
    var pos = start;
    var path = [pos];
    var totalReward = 0;
    var reachedGoal = false;
    var hazards = 0;
    var stars = 0;
    var collected = new Set();
    var visitCount = {};

    for (var s = 0; s < opts.maxSteps; s++) {
      // Deterministic best action (break ties slightly by lower index)
      var row = Q[pos];
      var bestA = 0;
      for (var a = 1; a < 4; a++) {
        if (row[a] > row[bestA] + 1e-6) bestA = a;
      }
      var res = stepEnv(grid, pos, bestA, opts, collected);
      totalReward += res.reward;
      if (res.event === "hazard") hazards++;
      if (res.event === "star") stars++;
      pos = res.next;
      path.push(pos);
      visitCount[pos] = (visitCount[pos] || 0) + 1;
      if (res.done) {
        if (res.event === "goal") reachedGoal = true;
        break;
      }
      // Loop detection (especially useful to highlight reward hacking!)
      if (visitCount[pos] > 5) break;
    }

    return {
      path: path,
      steps: path.length - 1,
      reward: Math.round(totalReward),
      goal: reachedGoal,
      hazards: hazards,
      stars: stars,
      looped: !reachedGoal && path.length >= 10
    };
  }

  function encodeMapCode(grid) {
    return "R-" + grid.map(function (v) { return String(Math.max(0, Math.min(5, v | 0))); }).join("");
  }

  function decodeMapCode(code) {
    var clean = String(code || "").trim().toUpperCase();
    if (!/^R-[0-5]{36}$/.test(clean)) return null;
    var arr = clean.slice(2).split("").map(Number);
    if (arr.indexOf(5) === -1 || arr.indexOf(4) === -1) return null;
    return arr;
  }

  // Bespoke illustrated SVG cover for Lab 5 card (matches vibrant illustrated card style)
  var RL_COVER_SVG =
    "data:image/svg+xml," +
    encodeURIComponent(
      '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 360">' +
        '<defs><linearGradient id="bg" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#072b28"/><stop offset="55%" stop-color="#0d5446"/><stop offset="100%" stop-color="#147c64"/></linearGradient>' +
        '<linearGradient id="glow" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#34d399"/><stop offset="100%" stop-color="#fbbf24"/></linearGradient></defs>' +
        '<rect width="640" height="360" fill="url(#bg)"/>' +
        '<g opacity="0.22" stroke="#6ee7b7" stroke-width="2">' +
        '<path d="M120 40v280M200 40v280M280 40v280M360 40v280M440 40v280M520 40v280"/>' +
        '<path d="M80 80h480M80 140h480M80 200h480M80 260h480"/>' +
        '</g>' +
        '<path d="M160 110 H320 V170 H400 V230 H480" fill="none" stroke="url(#glow)" stroke-width="10" stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="14 10"/>' +
        '<rect x="220" y="150" width="60" height="40" rx="10" fill="#134e4a" stroke="#5eead4" stroke-width="2"/>' +
        '<rect x="380" y="90" width="60" height="40" rx="10" fill="#134e4a" stroke="#5eead4" stroke-width="2"/>' +
        '<circle cx="240" cy="230" r="22" fill="#ef4444" opacity="0.88"/><text x="240" y="238" text-anchor="middle" fill="#fff" font-size="22" font-family="system-ui" font-weight="800">!</text>' +
        '<polygon points="320,90 327,104 342,106 331,117 334,132 320,124 306,132 309,117 298,106 313,104" fill="#fbbf24"/>' +
        '<g transform="translate(160 110)"><circle r="28" fill="#10b981" stroke="#ecfdf5" stroke-width="4"/><circle cx="-9" cy="-4" r="4" fill="#fff"/><circle cx="9" cy="-4" r="4" fill="#fff"/><path d="M-9 8 Q0 15 9 8" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round"/></g>' +
        '<g transform="translate(480 230)"><circle r="28" fill="#f59e0b" stroke="#fef3c7" stroke-width="4"/><path d="M-8 14 V-14 L14 -6 L-8 2" fill="#fff"/></g>' +
        '<g fill="#a7f3d0" font-family="system-ui" font-weight="700" font-size="14"><text x="148" y="308">+50 HEDEF</text><text x="295" y="308">Q(s,a)</text><text x="435" y="308">ε · γ · α</text></g>' +
      "</svg>"
    );

  // Bespoke illustrated SVG badge for Lab 5 ("Ajan tasarımcısı / Agent designer")
  var RL_BADGE_SVG =
    "data:image/svg+xml," +
    encodeURIComponent(
      '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 120">' +
        '<defs><linearGradient id="m" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#10b981"/><stop offset="100%" stop-color="#047857"/></linearGradient></defs>' +
        '<circle cx="60" cy="60" r="52" fill="url(#m)" stroke="#a7f3d0" stroke-width="6"/>' +
        '<circle cx="60" cy="60" r="40" fill="none" stroke="#fef08a" stroke-width="2" stroke-dasharray="5 5"/>' +
        '<path d="M34 74 L50 56 L66 64 L84 42" fill="none" stroke="#fef08a" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/>' +
        '<circle cx="34" cy="74" r="7" fill="#fff"/>' +
        '<polygon points="84,30 88,39 98,40 90,47 92,57 84,52 76,57 78,47 70,40 80,39" fill="#fbbf24"/>' +
      "</svg>"
    );

  // 4 core missions + 2 extra experiments (matching exact hf[] tuple shape: [title, task, question, hint])
  var RL_MISSIONS = [
    [
      "İlk labirent|First maze",
      "Ajanı en az 40 tur eğit. Sonra öğrenilen yolu oynatıp hedef bayrağa ulaştığını gözlemle.|Train the agent for at least 40 episodes. Then play the learned policy to reach the goal flag.",
      "Hiç kural yazmadan robot doğru yolu nasıl buldu?|How did the robot find the right path without hand-written rules?",
      "Önce '+20 tur eğit' düğmesine iki kez bas, ardından 'Öğrenilen yolu oynat' ile sonucu izle.|Tap '+20 episodes' twice, then press 'Play learned path' to watch the result."
    ],
    [
      "Keşif oranı|Explore rate",
      "Keşif deneyi sekmesinde düşük (%5) ve dengeli (%35) keşif oranlarını tahmin edip 80 tur yarıştır.|In the Explore rate tab, predict and race low (5%) vs balanced (35%) exploration for 80 episodes.",
      "Hiç yeni yol denemeyen bir ajan neden en iyi rotayı kaçırabilir?|Why can an agent that never explores miss the best route?",
      "A (%5) ve B (%35) ajanlarından hangisinin kestirme hedefe ulaşacağını tahmin et ve 'Deneyi çalıştır'a bas.|Predict whether A (5%) or B (35%) finds the goal, then click 'Run experiment'."
    ],
    [
      "Ödül tuzağı|Reward trap",
      "Ödül tuzağında ajanın neden yıldız etrafında sıkıştığını gör. Ödül kuralını düzeltip hedefe ulaşmasını sağla.|Watch why the agent loops on the star in Reward trap. Fix the reward rule so it reaches the goal.",
      "Yüksek puan almak her zaman gerçek hedefe ulaştığımız anlamına gelir mi?|Does getting a high score always mean reaching the real goal?",
      "Önce mevcut hatalı ödülle eğitip tuzağı gör; sonra yıldızı tek seferlik yap veya puanını düşürüp yeniden eğit.|First train with the buggy reward to see the loop, then make stars one-time or lower their reward and retrain."
    ],
    [
      "Haritam|My map",
      "Kendi 6×6 parkurunu tasarla (en az 3 duvar ve 1 tuzak ekle), ajanı eğit ve hedefe ulaşmasını doğrula.|Design your own 6×6 arena (at least 3 walls and 1 hazard), train the agent and verify it reaches the goal.",
      "Haritayı zorlaştırdığında ajanın kaç tur daha fazla eğitime ihtiyacı oldu?|How many more episodes did the agent need on a harder map?",
      "Haritam sekmesinde duvar ve tuzak yerleştir, '80 tur eğit ve sına' düğmesine bas. İstersen harita kodunu arkadaşınla paylaş.|Place walls and hazards in My map, press 'Train 80 & test', and optionally share your map code."
    ],
    [
      "Ajan düellosu|Agent duel",
      "Aynı parkurda Temkinli ve Cesur ajanları 100 tur yarıştır. Risk ve hız arasındaki farkı soruda yorumla.|Race Cautious vs Bold agents for 100 episodes on the same map and answer the trade-off question.",
      "Tuzak cezasını artırmak ajanın seçtiği rotayı nasıl değiştirir?|How does a harsher hazard penalty change the chosen route?",
      "Ajan düellosu sekmesinde yarışı çalıştır, iki ajanın tuzak ve adım sayılarını karşılaştırıp soruyu yanıtla.|Run the duel, compare hazard hits and steps for both agents, then answer the question."
    ],
    [
      "Q-Tablosu|Q-Table",
      "Gelecek önemini (γ) değiştirip bir karenin 4 yönlü Q-değerlerini incele ve en iyi hareket sorusunu çöz.|Change the discount factor (γ), inspect a tile’s four Q-values and solve the best-action question.",
      "Sadece hemen sonraki ödüle bakan (düşük γ) bir ajan neden uzun vadeli plan yapamaz?|Why can a short-sighted agent (low γ) fail to plan ahead?",
      "Q-Tablosu sekmesinde haritadan bir kareye tıkla, γ kaydırıcısını dene ve aşağıdaki soruyu yanıtla.|Click a tile in Q-Table, test the γ slider, and answer the question below."
    ]
  ];

  // 12 bilingual quiz questions (matching exact 12-question format: [q, correct, wrong1, wrong2, explanation])
  var RL_QUIZZES = [
    [
      "Pekiştirmeli öğrenmede ajan nasıl öğrenir?|How does an agent learn in reinforcement learning?",
      "Deneme-yanılma yaparak aldığı ödül ve cezalardan|From rewards and penalties through trial and error",
      "Yalnızca önceden yazılmış kuralları ezberleyerek|Only by memorising fixed hand-written rules",
      "İnternetten hazır cevapları kopyalayarak|By copying answers from the internet",
      "Ajan ortamda hareket eder, ödül/ceza geri bildirimiyle daha iyi kararları güçlendirir.|The agent acts in an environment and reinforces better actions using reward feedback."
    ],
    [
      "Keşif oranı (ε) sıfır (%0) olursa ne risk doğar?|What is the risk when exploration rate (ε) is 0%?",
      "Ajan ilk bulduğu yola takılıp daha iyi kestirmeyi hiç denemeyebilir.|The agent may stick to its first path and never try a better shortcut.",
      "Haritadaki bütün duvarlar silinir.|All walls on the map disappear.",
      "Ajan her turda rastgele ışınlanır.|The agent teleports randomly each turn.",
      "Keşif olmazsa ajan bilmediği kareleri hiç test edemez.|Without exploration, untested paths remain undiscovered."
    ],
    [
      "Ödül tuzağı (reward hacking) ne demektir?|What does reward hacking mean?",
      "Ajanın asıl hedef yerine yüksek puan veren bir açığı sömürmesi|The agent exploits a scoring loophole instead of reaching the true goal",
      "Bilgisayarın şifresini kırmak|Cracking a computer password",
      "Ajanın bütün puanları sıfırlaması|The agent resetting all scores to zero",
      "Ödül kuralı yanlış tasarlanırsa ajan yüksek puan için istenmeyen döngülere girebilir.|A poorly designed reward can make an agent loop for points instead of solving the task."
    ],
    [
      "Q-tablosundaki bir sayı neyi temsil eder?|What does a number in a Q-table represent?",
      "O karede o yöne gitmenin beklenen toplam ödül değerini|The expected total reward of taking that action from that tile",
      "O karenin piksel rengini|The pixel colour of that tile",
      "Oyuncunun yaşını|The player’s age",
      "Q(durum, eylem), belirli bir konumda seçilen yönün uzun vadeli değer tahminidir.|Q(state, action) estimates the long-term value of an action at a given state."
    ],
    [
      "Gelecek önemi (γ) 0’a çok yakın olursa ajan nasıl davranır?|How does an agent behave when discount factor (γ) is close to 0?",
      "Yalnızca hemen sonraki adımın ödülüne bakar, uzak hedefi önemsemez.|It cares only about the immediate next reward and ignores distant goals.",
      "Her zaman en uzun yolu seçer.|It always chooses the longest path.",
      "Hiç hareket etmez.|It never moves at all.",
      "Düşük γ, uzak hedeflerin değerini hızla küçültür.|A small γ discounts future rewards sharply."
    ],
    [
      "Bir karede Q-değerleri Yukarı: 12, Sağ: 38, Aşağı: -5, Sol: 14 ise açgözlü (ε=0) ajan hangi yöne gider?|If Q-values are Up: 12, Right: 38, Down: -5, Left: 14, which way does a greedy (ε=0) agent go?",
      "Sağ|Right",
      "Aşağı|Down",
      "Sol|Left",
      "Açgözlü politika her zaman en yüksek Q-değerine (38) sahip yönü seçer.|A greedy policy picks the action with the highest Q-value (38)."
    ],
    [
      "Her adımda −1 puan (adım maliyeti) vermek ajana ne öğretir?|What does a −1 step cost encourage the agent to learn?",
      "Hedefe mümkün olan en kısa yoldan ulaşmayı|To reach the goal in as few steps as possible",
      "Haritada olabildiğince uzun dolaşmayı|To wander around the map as long as possible",
      "Duvarlara çarpmayı|To bump into walls",
      "Her fazla adım toplam puanı azalttığı için ajan kısa rotaları tercih eder.|Extra steps lower total reward, favouring shorter routes."
    ],
    [
      "Tuzak cezasını −10’dan −60’a çıkardığımızda ajan nasıl değişir?|How does changing hazard penalty from −10 to −60 affect the agent?",
      "Tuzakların yanından geçmekten kaçınıp daha güvenli yolu seçer.|It avoids hazards and prefers a safer route.",
      "Tuzaklara doğru koşar.|It runs straight into hazards.",
      "Hiçbir şey değişmez.|Nothing changes.",
      "Yüksek ceza, riskli karelerin Q-değerini düşürür.|A harsher penalty lowers Q-values near hazards."
    ],
    [
      "Öğrenme hızı (α) neyi kontrol eder?|What does the learning rate (α) control?",
      "Yeni deneyimin eski Q-değerini ne kadar hızlı güncelleyeceğini|How quickly new experience updates an old Q-value",
      "Haritanın kaç kareden oluştuğunu|How many tiles are on the map",
      "Ekranın parlaklığını|Screen brightness",
      "α=0 ise ajan hiç güncelleme yapmaz; dengeli bir α eski bilgiyi koruyarak yeni bilgiyi ekler.|α balances keeping past estimates against adopting new reward observations."
    ],
    [
      "İki ajanı adil yarıştırmak için ne sabit tutulmalıdır?|What should stay fixed to compare two agents fairly?",
      "Harita ve eğitim tur sayısı|The map and number of training episodes",
      "İki ajanın bütün ayarları|Every setting of both agents",
      "Yalnızca ekran rengi|Only the screen colour",
      "Aynı harita ve tur sayısı, değiştirilen tek ayarın etkisini net biçimde gösterir.|Holding the map and episodes constant isolates the single variable changed."
    ],
    [
      "Pekiştirmeli öğrenmenin Lab 1’deki (Model Atölyesi) gözetimli öğrenmeden temel farkı nedir?|How does reinforcement learning differ from supervised learning in Model Studio?",
      "Doğru cevap etiketleri yerine etkileşim sonrası ödül/ceza sinyali kullanılır.|It uses reward/penalty feedback from actions instead of labelled examples.",
      "Pekiştirmeli öğrenme yalnızca metinlerle çalışır.|Reinforcement learning only works on text.",
      "Hiçbir farkı yoktur.|There is no difference.",
      "Gözetimli öğrenmede etiketli veri vardır; RL’de ajan kararlarının sonucunu deneyerek görür.|Supervised learning uses labelled examples; RL learns from action outcomes."
    ],
    [
      "Gerçek dünyada pekiştirmeli öğrenme nerede kullanılır?|Where is reinforcement learning used in the real world?",
      "Oyun yapay zekâları ve robotların denge/yürüme eğitiminde|Game-playing AI and training robots to balance or walk",
      "Sadece duvar kağıdı seçerken|Only when choosing desktop wallpapers",
      "Kâğıt dosya arşivlerken|When filing paper folders",
      "Satranç/Go oynayan sistemler ve hareket öğrenen robotlar RL kullanır.|Board-game AI and motor-control robotics rely heavily on RL."
    ]
  ];

  // Teacher Lesson Guide (exact same schema as uf / oF[0..3])
  var RL_TEACHER_GUIDE = {
    target:
      "Öğrenci, pekiştirmeli öğrenmede ödül-ceza, keşif oranı (ε) ve ödül tuzağının ajan davranışını nasıl değiştirdiğini deneyle açıklar.|Explain with experiments how rewards, exploration (ε) and reward hacking shape an RL agent’s behaviour.",
    prep:
      "Önce 'İlk labirent'te 1 tur ile 60 tur sonrasını birlikte izleyin. Ardından ödül tuzağı deneyini tartışın.|Watch episode 1 vs episode 60 together in First maze, then discuss the Reward trap experiment.",
    hook:
      "Bir robota hiç yol tarifi vermeden sadece 'sıcak/soğuk' diyerek labirentten çıkmasını öğretebilir miyiz?|Can we teach a robot to escape a maze using only 'warmer/colder' rewards and no map instructions?",
    plan: [
      "İlk turda ajanın neden rastgele dolaştığını sorun. Deftere bir tahmin yazdırın.|Ask why the agent wanders on episode 1. Record a prediction.",
      "40+ tur eğittikten sonra Q-değeri ısı haritasını ve okları açtırıp inceleyin.|Train 40+ episodes, then enable the Q-value heatmap and policy arrows.",
      "Keşif oranında %5 ve %35 ajanlarını yarıştırıp kestirme yolu kimin bulduğunu kaydettirin.|Compare 5% vs 35% exploration and record which agent discovers the goal shortcut.",
      "Ödül tuzağında ajanın neden hedefe gitmeyip yıldızda takıldığını sınıfta tartışın.|Discuss why the agent farms the star instead of heading for the goal in Reward trap.",
      "Öğrencilerden ödül kuralını düzeltip ajanı tekrar hedefe ulaştırmalarını isteyin.|Have learners fix the reward design and retrain until the agent reaches the goal.",
      "Haritam bölümünde kendi 6×6 parkurlarını tasarlayıp harita kodlarını eşleriyle değiş tokuş ettirin.|Have pairs design 6×6 arenas in My map and exchange map codes.",
      "Ajan düellosunda Temkinli ve Cesur ajanların risk-hız dengesini karşılaştırın.|Compare safety vs speed between Cautious and Bold agents in Agent duel.",
      "Q-Tablosu sekmesinde γ etkisini inceleyip çıkış sorusu ve kısa testi yanıtlatın.|Explore γ in Q-Table, then complete the exit question and quiz."
    ],
    variable: "Keşif oranı (ε) ve ödül tasarımı|Exploration rate (ε) and reward design",
    control: "Aynı 6×6 harita, başlangıç noktası ve tur sayısı|Same 6×6 map, start tile and episode count",
    rows: ["A · %5 keşif|A · 5% explore", "B · %35 keşif|B · 35% explore"],
    cols: ["Hedefe ulaşma|Goal rate", "Ortalama ödül|Avg reward", "En iyi adım|Best steps"],
    why: "İki ajanı karşılaştırırken neden aynı harita ve aynı tur sayısını kullandık?|Why did we keep the same map and episode count when comparing two agents?",
    challenge: "En az 4 duvar ve 2 tuzak içeren bir harita tasarla; ajanın 80 turda %80+ başarıyla hedefe ulaşmasını sağla.|Design a map with at least 4 walls and 2 hazards where the agent reaches 80%+ success in 80 episodes.",
    exit: "Bir yapay zekâ yüksek puan alıyorsa gerçekten doğru işi yaptığından emin olabilir miyiz? Ödül tuzağından örnek ver.|If an AI gets a high score, can we be sure it did what we wanted? Give an example from Reward trap.",
    answer:
      "Hayır. Tekrarlanan +18 yıldız ödülünde ajan hedefe hiç gitmeden yıldız etrafında dönerek yüksek puan toplar. Hedef ile ödül kuralı uyumlu olmalıdır.|No. With repeatable +18 stars, the agent loops for points without reaching the goal. Rewards must align with the true objective.",
    pitfall:
      "Ajan haritayı insanlar gibi 'görmez'; yalnızca durum numaraları ve sayısal Q-değerlerini günceller.|The agent does not 'see' the maze like a human; it only updates numeric Q-values per state and action.",
    lower: "Ok yönlerini açtırın ve robotun başlangıçtan bayrağa giderken izlediği renkli yolu saydırın.|Turn on policy arrows and have students trace and count steps from start to flag.",
    upper: "Q-Tablosu sekmesinde γ=0,10 ile γ=0,95 arasındaki ok değişimini bir Bellman güncellemesiyle açıklattırın.|Have students explain how changing γ from 0.10 to 0.95 flips arrows using the Bellman update."
  };

  function rlInitState() {
    return {
      mapIdx: 0,
      episodes: 0,
      bestSteps: 0,
      goalRate: 0,
      exploreDone: false,
      hackFixed: false,
      customMap: PRESET_MAPS[0].grid.slice(),
      customRate: 0,
      duelDone: false,
      policyDone: false
    };
  }

  window.__KODERA_RL__ = {
    GRID_N: GRID_N,
    DIRS: DIRS,
    PRESET_MAPS: PRESET_MAPS,
    EXPLORE_MAP: EXPLORE_MAP,
    HACK_MAP: HACK_MAP,
    DUEL_MAP: DUEL_MAP,
    createEmptyQ: createEmptyQ,
    trainEpisodes: trainEpisodes,
    runGreedyRollout: runGreedyRollout,
    encodeMapCode: encodeMapCode,
    decodeMapCode: decodeMapCode,
    findCell: findCell,
    RL_COVER_SVG: RL_COVER_SVG,
    RL_BADGE_SVG: RL_BADGE_SVG,
    RL_MISSIONS: RL_MISSIONS,
    RL_QUIZZES: RL_QUIZZES,
    RL_TEACHER_GUIDE: RL_TEACHER_GUIDE,
    rlInitState: rlInitState
  };
})();
