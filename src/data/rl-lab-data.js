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
  var HAZARD_PENALTY = -30;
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
        hazardPenalty: HAZARD_PENALTY,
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
        hazardPenalty: HAZARD_PENALTY,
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

  // A hazard costs points but does not end a builder episode. Only walls block movement.
  function hasOpenPath(grid) {
    if (!Array.isArray(grid) || grid.length !== GRID_N * GRID_N ||
        grid.filter(c => c === 5).length !== 1 || grid.filter(c => c === 4).length !== 1) return false;
    const start = grid.indexOf(5), seen = new Set([start]), queue = [start];
    for (const pos of queue) {
      if (grid[pos] === 4) return true;
      for (const {dr, dc} of DIRS) {
        const r = Math.floor(pos / GRID_N) + dr, c = pos % GRID_N + dc;
        if (r < 0 || c < 0 || r >= GRID_N || c >= GRID_N) continue;
        const next = r * GRID_N + c;
        if (grid[next] !== 1 && !seen.has(next)) {
          seen.add(next);
          queue.push(next);
        }
      }
    }
    return false;
  }

  function bestMoves(row) {
    const top = Math.max(...row);
    return row.flatMap((score, i) => Math.abs(score - top) <= 1e-6 ? [i] : []);
  }

  function rewardMet(goal, last20) {
    return goal && last20 >= 12;
  }

  function rewardTrial(starReward, stepCost, repeatable) {
    const opts = { alpha: 0.4, gamma: 0.92, epsilon: 0.25, starReward, stepCost,
      goalReward: 50, hazardPenalty: HAZARD_PENALTY, repeatableStars: repeatable, seed: 909 };
    const trained = trainEpisodes(HACK_MAP, null, 120, opts);
    const greedy = runGreedyRollout(HACK_MAP, trained.Q, opts);
    const flags = trained.history.filter(e => e.goal).length;
    const last20 = trained.history.slice(-20).filter(e => e.goal).length;
    const recentGoals = Math.round(100 * last20 / 20);
    const visits = greedy.path.filter(i => HACK_MAP[i] === 3).length;
    return { trained, greedy, flags, last20, recentGoals, visits, starReward, stepCost, repeatable,
      hacked: !greedy.goal && greedy.stars >= 2, fixed: rewardMet(greedy.goal, last20) };
  }

  function encodeMapCode(grid) {
    return "R-" + grid.map(function (v) { return String(Math.max(0, Math.min(5, v | 0))); }).join("");
  }

  function decodeMapCode(code) {
    var clean = String(code || "").trim().toUpperCase();
    if (!/^R-[0-5]{36}$/.test(clean)) return null;
    var arr = clean.slice(2).split("").map(Number);
    if (arr.filter(v => v === 5).length !== 1 || arr.filter(v => v === 4).length !== 1) return null;
    return arr;
  }

  // 3D Clay Diorama Cover & Transparent 3D Gold-Emerald Enamel Badge (embedded as WebP data URIs at build time from src/assets/)
  var RL_COVER_SVG = "__KODERA_RL_COVER_WEBP__";
  var RL_BADGE_SVG = "__KODERA_RL_BADGE_WEBP__";

  // 4 core missions + 2 extra experiments (matching exact hf[] tuple shape: [title, task, question, hint])
  var RL_MISSIONS = [
    [
      "İlk labirent|First maze",
      "Aynı labirentte eğitim öncesi denemeyi, 20 ve 40 turu karşılaştır. Öğrenilen yolu oynat.|Compare the untrained attempt with 20 and 40 episodes on the same maze. Play the learned path.",
      "Robot ödüllerden ve cezalardan ne öğreniyor?|What does the robot learn from rewards and penalties?",
      "“+20 tur eğit”e iki kez bas. Bayrağı bulamazsa 20 tur daha eğitip yeniden oynat.|Press “+20 episodes” twice. If the robot misses the flag, add 20 and replay."
    ],
    [
      "Keşif oranı|Explore rate",
      "Aynı haritada iki robot için farklı keşif oranları seç. Önce tahmin et, sonra 90 turu karşılaştır.|Set two exploration rates on one map. Predict first, then compare 90 episodes.",
      "Yeni yollar denemek ne zaman işe yarayabilir?|When might trying new paths help?",
      "Oranlar en az 15 yüzde puan farklı olsun. Tahminin tutmasa da deneyi tamamlayabilirsin.|Use a gap of at least 15 percentage points. Your guess can be wrong."
    ],
    [
      "Ödül tuzağı|Reward trap",
      "120 tur eğit. Yıldız ziyaretlerini ve bayrağa ulaşan turları karşılaştır.|Train for 120 episodes. Compare star visits and episodes reaching the flag.",
      "Yıldız puanı artınca robot bayrağı unutabilir mi?|Could star points distract the robot from the flag?",
      "Yalnız yıldız ödülünü azaltıp yeniden sına. Son 20 turda en az 12 başarı ve son denemede bayrağa ulaşmak gerekiyor.|Lower only the star reward. Aim for at least 12 of the last 20 and reach the flag on the final run."
    ],
    [
      "Haritam|My map",
      "En az üç duvar ve bir tuzak yerleştir. Bayrağa açık bir yol bırak.|Place at least three walls and a hazard. Leave a path to the flag.",
      "Haritanı değiştirince robotun eski yolu neden işe yaramayabilir?|Why might the old route fail after a map change?",
      "Duvarı silmek için aynı aracı kullanarak tekrar seç. Yolu kontrol et ve 80 tur eğit.|Choose a wall again with the wall tool to remove it. Check the path and train for 80 episodes."
    ],
    [
      "Ajan düellosu|Agent duel",
      "İki robotu aynı haritada 100 tur yarıştır. Başarı, adım ve tuzak sayılarını karşılaştır.|Run 100 episodes on one map. Compare successes, steps and hazard hits.",
      "Aynı sayıda adım, aynı risk anlamına gelir mi?|Does the same number of steps mean the same risk?",
      "Son yolu ve eğitim boyunca kaç kez tuzağa düştüklerini ayrı incele.|Compare the final route with hazard hits over training."
    ],
    [
      "Q-Tablosu|Q-Table",
      "Bir kare seç. Gelecek ödüllerin önemini değiştir ve dört hareketin puanlarını incele.|Pick a tile. Change how much future rewards matter and read the four move scores.",
      "En yüksek puanı birden çok yön paylaşabilir mi?|Can more than one direction have the top score?",
      "Her ayarda robot yeniden eğitilir. Eşitlikte en yüksek puanlı yönlerden birini seç.|The robot retrains after each change. If scores tie, choose any top direction."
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
      customMap: PRESET_MAPS[0].grid.map(c => c === 5 || c === 4 ? c : 0),
      customRate: 0,
      duelDone: false,
      policyDone: false
    };
  }

  window.__KODERA_RL__ = {
    GRID_N: GRID_N,
    HAZARD_PENALTY, hasOpenPath, bestMoves, rewardMet, rewardTrial,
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
