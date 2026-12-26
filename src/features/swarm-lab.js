/*
 * Kodera AI Lab — Lab 12 UI: Akıllı Sistem Mucidi (3D Swarm Intelligence & 12-Week Capstone Finale)
 * 6 interactive 3D tabs powered by the live 3D Floating Eco-Island & 14-Drone Boids Fleet!
 */

function swarmBoidsTab({ s, u, go }) {
  let SW = window.__KODERA_SWARM__;
  let [sep, setSep] = x.useState(20);
  let [ali, setAli] = x.useState(20);
  let [coh, setCoh] = x.useState(20);
  let [expanded, setExpanded] = x.useState(!1);
  let ev = SW.evalBoidsHarmony(sep, ali, coh);
  typeof k9UseLive === "function" && k9UseLive("swarm", 0, {
    sep: sep,
    ali: ali,
    coh: coh,
    sepSafe: ev.sepSafe,
    aliOk: ev.aliOk,
    cohOk: ev.cohOk,
    harmony: ev.harmony,
    solved: ev.solved
  });

  function updateBoids(ns, na, nc) {
    setSep(ns);
    setAli(na);
    setCoh(nc);
    let r = SW.evalBoidsHarmony(ns, na, nc);
    if (r.solved) u({ harmony: r.harmony }, "swarmBoids", 0, "%" + r.harmony);
  }

  return W.jsxs("div", {
    className: "nnMainGrid" + (expanded ? " expanded" : ""),
    children: [
      W.jsxs("section", {
        className: "panel socFlow",
        children: [
          W.jsx(swarm3DStage, {
            droneCount: 10,
            separation: sep,
            alignment: ali,
            cohesion: coh,
            expanded: expanded,
            onToggleExpand: () => setExpanded(v => !v),
            badgeText: G("Uyum|Harmony") + ": %" + ev.harmony + " · " + G(ev.sepSafe ? "Güvenli|Safe" : "Çarpışma riski|Collision risk"),
            storyText: ev.solved
              ? "Harika! Hem sürü uyumu (%" + ev.harmony + ") hem çarpışma güvenliği (Ayrılma %" + sep + ") sağlandı!|Great! Both flock harmony (" + ev.harmony + "%) and collision safety (Separation " + sep + "%) are met!"
              : ev.failReason
          })
        ]
      }),
      W.jsxs("aside", {
        className: "panel socFlow",
        children: [
          W.jsx("h3", { children: G("Doğadan İlham Alan 3 Boids Kuralı|3 Bio-Inspired Boids Rules") }),
          W.jsx(bd, { label: "1. Ayrılma (Çarpışmayı önle)|1. Separation (Avoid collisions)", value: sep, min: 0, max: 100, step: 5, format: v => "%" + v, set: v => updateBoids(v, ali, coh) }),
          W.jsx(bd, { label: "2. Hizalanma (Aynı yöne dön)|2. Alignment (Match heading)", value: ali, min: 0, max: 100, step: 5, format: v => "%" + v, set: v => updateBoids(sep, v, coh) }),
          W.jsx(bd, { label: "3. Birlik (Gruba yakın kal)|3. Cohesion (Stay together)", value: coh, min: 0, max: 100, step: 5, format: v => "%" + v, set: v => updateBoids(sep, ali, v) }),
          W.jsxs("div", {
            className: "rlStatsRow",
            children: [
              W.jsxs("div", { className: "rlStatCard", children: [W.jsx("small", { children: G("Sürü uyumu|Flock harmony") }), W.jsx("strong", { children: "%" + ev.harmony }), W.jsx("span", { children: ev.harmony >= 85 ? G("Hedef %85+ ✓|Goal 85%+ ✓") : G("Hedef: %85+|Goal: 85%+") })] }),
              W.jsxs("div", { className: "rlStatCard", children: [W.jsx("small", { children: G("Çarpışma güvenliği|Collision safety") }), W.jsx("strong", { children: ev.sepSafe ? G("Güvenli|Safe") : G("Riskli!|At risk!") }), W.jsx("span", { children: G("Ayrılma|Sep") + " %" + sep })] })
            ]
          }),
          W.jsx("div", {
            className: "line checkpoints",
            children: [
              [G("Ayrılma güvenli|Safe separation"), ev.sepSafe],
              [G("Hizalanma yeterli|Aligned heading"), ev.aliOk],
              [G("Birlik dengeli|Balanced cohesion"), ev.cohOk]
            ].map(([lbl, ok], idx) => W.jsxs("span", { className: ok ? "done" : "", children: [ok && W.jsx(H, {}), lbl] }, idx))
          }),
          !ev.solved && ev.failReason && W.jsx(q, { type: "warn", children: G(ev.failReason) }),
          gf(s, 0) && W.jsxs("button", { type: "button", className: "wide accent", onClick: () => go(1), children: [G("Sonraki: Fırtınadan kaç|Next: Dodge storms"), W.jsx(F, {})] })
        ]
      })
    ]
  });
}

function swarmAvoidTab({ s, u, go }) {
  let SW = window.__KODERA_SWARM__;
  let [sensorOn, setSensorOn] = x.useState(!1);
  let [rad, setRad] = x.useState(0.75);
  let [expanded, setExpanded] = x.useState(!1);
  let ev = SW.evalStormSafety(rad, sensorOn);
  typeof k9UseLive === "function" && k9UseLive("swarm", 1, {
    sensorOn: sensorOn,
    collisions: ev.collisions,
    safetyPct: ev.safetyPct,
    solved: ev.solved
  });

  function update(nextRad, nextSen) {
    setRad(nextRad);
    setSensorOn(nextSen);
    let r = SW.evalStormSafety(nextRad, nextSen);
    if (r.solved) u({ stormSafe: !0 }, "swarmAvoid", 1, "0 collisions");
  }

  return W.jsxs("div", {
    className: "nnMainGrid" + (expanded ? " expanded" : ""),
    children: [
      W.jsxs("section", {
        className: "panel socFlow",
        children: [
          W.jsx(swarm3DStage, {
            droneCount: 10,
            showStorms: !0,
            avoidStorms: sensorOn,
            avoidRadius: rad,
            expanded: expanded,
            onToggleExpand: () => setExpanded(v => !v),
            badgeText: G("Çarpışma|Collisions") + ": " + ev.collisions,
            storyText: ev.reason
          })
        ]
      }),
      W.jsxs("aside", {
        className: "panel socFlow",
        children: [
          W.jsx("h3", { children: G("Fırtına Sensörü ve Güvenlik Kalkanı|Storm Sensor & Shield") }),
          W.jsxs("label", {
            className: "rlToggle",
            children: [W.jsx("input", { type: "checkbox", checked: sensorOn, onChange: ev2 => update(rad, ev2.target.checked) }), W.jsx("span", { children: G("3B Fırtına Engel Sensörünü Aç|Enable 3D Storm Avoidance Sensor") })]
          }),
          W.jsx(bd, { label: "Kaçınma Yarıçapı|Avoidance Radius", value: +rad.toFixed(2), min: 0.6, max: 1.8, step: 0.05, format: v => Number(v).toFixed(2) + " m", set: v => update(v, sensorOn) }),
          W.jsxs("div", {
            className: "rlStatsRow",
            children: [
              W.jsxs("div", { className: "rlStatCard", children: [W.jsx("small", { children: G("Fırtına çarpışması|Storm hits") }), W.jsx("strong", { children: String(ev.collisions) }), W.jsx("span", { children: ev.collisions === 0 ? G("Güvenli|Safe") : G("Tehlikeli|Unsafe") })] }),
              W.jsxs("div", { className: "rlStatCard", children: [W.jsx("small", { children: G("Filo güvenliği|Fleet safety") }), W.jsx("strong", { children: "%" + ev.safetyPct }), W.jsx("span", { children: G("Hedef: 0 çarpışma|Goal: 0 hits") })] })
            ]
          }),
          W.jsx(q, { type: ev.solved ? "good" : "warn", children: G(ev.reason) }),
          gf(s, 1) && W.jsxs("button", { type: "button", className: "wide accent", onClick: () => go(2), children: [G("Sonraki: Kurtarma görevi|Next: Rescue mission"), W.jsx(F, {})] })
        ]
      })
    ]
  });
}

function swarmRescueTab({ s, u, go }) {
  let SW = window.__KODERA_SWARM__;
  // Student controls directly determine simulated flight outcome — NO automatic 4/4 timer!
  let [sensorOn, setSensorOn] = x.useState(!1);
  let [avoidRadius, setAvoidRadius] = x.useState(0.75);
  let [strategy, setStrategy] = x.useState("single");
  let [mask, setMask] = x.useState([0, 0, 0, 0]);
  let [lastRun, setLastRun] = x.useState(null);
  let [launching, setLaunching] = x.useState(!1);
  let [expanded, setExpanded] = x.useState(!1);
  let timersRef = x.useRef([]);

  function clearTimers() {
    timersRef.current.forEach(id => clearTimeout(id));
    timersRef.current = [];
  }
  x.useEffect(() => clearTimers, []);

  let doneCnt = mask.filter(Boolean).length;
  typeof k9UseLive === "function" && k9UseLive("swarm", 2, {
    sensorOn: sensorOn,
    avoidRadius: avoidRadius,
    strategy: strategy,
    launching: launching,
    ran: !!lastRun,
    rescuedCount: lastRun ? lastRun.rescuedCount : 0,
    collisions: lastRun ? lastRun.collisions : 0,
    stepsUsed: lastRun ? lastRun.stepsUsed : 0,
    solved: !!(lastRun && lastRun.solved)
  });

  function launchRescue() {
    if (launching) return;
    clearTimers();
    setLaunching(!0);
    setMask([0, 0, 0, 0]);
    setLastRun(null);

    // Run deterministic real drone flight physics simulation!
    let sim = SW.simulateRescueMission({ sensorOn: sensorOn, avoidRadius: avoidRadius, strategy: strategy });

    // Play back ONLY the beacons genuinely reached at their simulated steps
    let totalDurationMs = Math.max(420, Math.min(1400, sim.stepsUsed * 14));
    sim.timeline.forEach(ev => {
      let delayMs = Math.round((ev.step / Math.max(1, sim.stepsUsed)) * totalDurationMs);
      timersRef.current.push(
        setTimeout(() => {
          setMask(prev => {
            let n = prev.slice();
            n[ev.beaconIdx] = 1;
            return n;
          });
        }, delayMs)
      );
    });

    timersRef.current.push(
      setTimeout(() => {
        setMask(sim.rescuedMask.slice());
        k9Check(s,2,sim.solved,sim.failReason||'',!sensorOn?'@input[type=checkbox]':
          sim.collisions?'@input[type=range]':'Paralel|Parallel');
        setLastRun(sim);
        setLaunching(!1);
        u(
          { rescued: sim.solved || !!s.rescued },
          "swarmRescue",
          sim.solved ? 2 : null,
          sim.rescuedCount + "/4 · " + sim.collisions + " hits"
        );
      }, totalDurationMs + 80)
    );
  }

  return W.jsxs("div", {
    className: "nnMainGrid" + (expanded ? " expanded" : ""),
    children: [
      W.jsxs("section", {
        className: "panel socFlow",
        children: [
          W.jsx(swarm3DStage, {
            droneCount: strategy === "parallel" ? 12 : 1,
            showStorms: !0,
            avoidStorms: sensorOn,
            avoidRadius: avoidRadius,
            rescuedMask: mask,
            expanded: expanded,
            onToggleExpand: () => setExpanded(v => !v),
            badgeText: G("Kurtarılan|Rescued") + ": " + doneCnt + "/4" + (lastRun ? " · " + G("Çarpışma|Hits") + ": " + lastRun.collisions : ""),
            storyText:
              lastRun
                ? lastRun.solved
                  ? "4/4 Başarılı! 0 çarpışmayla tüm acil işaretçilere " + lastRun.stepsUsed + " adımda ulaşıldı!|4/4 Mission Success! Reached all beacons with 0 collisions in " + lastRun.stepsUsed + " steps!"
                  : lastRun.failReason
                : "Önce sensör, kaçınma yarıçapı ve görev paylaşımını ayarla, sonra uçuş simülasyonunu başlat — sonuç doğrudan kararlarına bağlıdır!|Configure sensor, avoidance radius and task strategy, then simulate — the outcome depends directly on your choices!"
          }),
          W.jsxs("button", {
            type: "button",
            className: "accent",
            disabled: launching,
            onClick: launchRescue,
            children: [W.jsx(ba, {}), G(launching ? "Uçuş simüle ediliyor...|Simulating flight..." : "Kurtarma Uçuşunu Simüle Et|Simulate Rescue Flight")]
          })
        ]
      }),
      W.jsxs("aside", {
        className: "panel socFlow",
        children: [
          W.jsx("h3", { children: G("Kurtarma Görev Ayarları|Rescue Flight Settings") }),
          W.jsxs("label", {
            className: "rlToggle",
            children: [W.jsx("input", { type: "checkbox", checked: sensorOn, onChange: ev => { setSensorOn(ev.target.checked); setLastRun(null); } }), W.jsx("span", { children: G("Fırtına Sensörünü Aç|Enable Storm Sensor") })]
          }),
          W.jsx(bd, { label: "Kaçınma Yarıçapı|Avoidance Radius", value: +avoidRadius.toFixed(2), min: 0.6, max: 1.8, step: 0.05, format: v => Number(v).toFixed(2) + " m", set: v => { setAvoidRadius(v); setLastRun(null); } }),
          W.jsxs("div", {
            className: "line wrapLine",
            "data-k9-group": "swarm-rescue-strategy",
            children: [
              W.jsx("button", { type: "button", className: strategy === "single" ? "activeTab" : "", onClick: () => { setStrategy("single"); setLastRun(null); }, children: G("Tek Drone (Sıralı)|Solo Drone (Sequential)") }),
              W.jsx("button", { type: "button", className: strategy === "parallel" ? "accent" : "", onClick: () => { setStrategy("parallel"); setLastRun(null); }, children: G("Paralel Sürü Paylaşımı|Parallel Swarm Split") })
            ]
          }),
          W.jsx("div", {
            className: "nnDeltaList",
            children: SW.BEACONS.map((b, i) =>
              W.jsxs("div", { className: "nnDeltaRow", children: [W.jsx("span", { children: G(b.name) }), W.jsx("b", { className: mask[i] ? "pos" : "neg", children: mask[i] ? G("Ulaşıldı ✓|Reached ✓") : G("Bekliyor|Waiting") })] }, b.id)
            )
          }),
          lastRun &&
            W.jsxs("div", {
              className: "rlStatsRow",
              children: [
                W.jsxs("div", { className: "rlStatCard", children: [W.jsx("small", { children: G("Kurtarılan|Rescued") }), W.jsx("strong", { children: lastRun.rescuedCount + "/4" }), W.jsx("span", { children: lastRun.stepsUsed + " " + G("adım|steps") })] }),
                W.jsxs("div", { className: "rlStatCard", children: [W.jsx("small", { children: G("Fırtına çarpışması|Collisions") }), W.jsx("strong", { children: String(lastRun.collisions) }), W.jsx("span", { children: lastRun.solved ? G("Başarılı ✓|Passed ✓") : G("Başarısız|Failed") })] })
              ]
            }),
          lastRun && W.jsx(q, { type: lastRun.solved ? "good" : "warn", children: lastRun.solved ? G("Görev tamamlandı! Sensör, güvenli yarıçap ve paralel sürü dağılımıyla 4/4 hedefe çarpışmasız ulaştın.|Mission complete! Sensor, safe radius and parallel distribution achieved 4/4 with 0 collisions.") : G(lastRun.failReason) }),
          gf(s, 2) && W.jsxs("button", { type: "button", className: "wide accent", onClick: () => go(3), children: [G("Büyük Final: Kendi AI Sistemim|Grand Finale: My AI System"), W.jsx(F, {})] })
        ]
      })
    ]
  });
}

function swarmArchitectTab({ s, u, go }) {
  let SW = window.__KODERA_SWARM__;
  let [picks, setPicks] = x.useState({ sensor: "timed_route", brain: "static_map", reward: "speed_only", ethics: "full_auto_all_data" });
  let [tested, setTested] = x.useState(!1);
  let [expanded, setExpanded] = x.useState(!1);
  let ev = SW.evalCapstone(picks);

  function setPillar(key, val) {
    setPicks(prev => ({ ...prev, [key]: val }));
    setTested(!1);
  }

  function runTest() {
    setTested(!0);
    let patch = { capstoneScore: Math.max(s.capstoneScore || 0, ev.total) };
    const firstRisk=Object.keys(picks).find(key=>SW.CAPSTONE_PILLARS[key].find(opt=>opt.id===picks[key])?.flaw);
    k9Check(s,3,ev.ready,'',firstRisk?'@select[data-part="'+firstRisk+'"]':'@.k8part select');
    u(patch, "swarmCapstone", k6Projection && ev.ready ? 3 : null, ev.total + "/100");
  }

  return W.jsxs("div", {
    className: "nnMainGrid" + (expanded ? " expanded" : ""),
    children: [
      W.jsxs("section", {
        className: "panel socFlow",
        children: [
          W.jsx(swarm3DStage, {
            droneCount: ev.ready ? 12 : 6,
            showStorms: !0,
            avoidStorms: ev.hasStormSensor,
            avoidRadius: ev.hasStormSensor ? 1.45 : 0.65,
            rescuedMask: tested && ev.ready ? [1, 1, 1, 1] : [0, 0, 0, 0],
            expanded: expanded,
            onToggleExpand: () => setExpanded(v => !v),
            badgeText: G("Sistem puanı|System score") + ": " + ev.total + "/100",
            storyText: tested
              ? ev.ready
                ? "Tebrikler! Savunulabilir bir sistem mimarisi kurdun (" + ev.total + "/100). Her geçerli tasarımın kendi mühendislik ödünleşimleri vardır!|Congrats! You built a sound AI architecture (" + ev.total + "/100). Every valid design balances real engineering trade-offs!"
                : "Tasarım sınamadan geçemedi (" + ev.total + "/100) — sağdaki zayıf bileşen raporunu inceleyip mimarini güçlendir!|System did not pass (" + ev.total + "/100) — review the failure diagnostics on the right and refine your design!"
              : "Dört bölümden birer parça seç. Sonra “Sistemimi 3B Sına!”ya bas. Birden fazla doğru çözüm var.|Pick one option in each section and press “Test My System in 3D!”. More than one solution works."
          })
        ]
      }),
      W.jsxs("aside", {
        className: "panel socFlow",
        children: [
          W.jsx("h3", { children: G("12 Haftalık Akıllı Sistem Tasarımı|12-Week AI System Builder") }),
          [
            ["sensor", "1. Duyular & Sensör|1. Sensors & Vision"],
            ["brain", "2. Öğrenme & Karar Modeli|2. Learning & Decision Model"],
            ["reward", "3. Ödül & Görev Kuralı|3. Reward & Policy"],
            ["ethics", "4. Etik, Gizlilik & İnsan Denetimi|4. Ethics, Privacy & Oversight"]
          ].map(([key, title]) =>
            !k6Projection ? W.jsxs("label", {
              className: "k8part",
              children: [
                W.jsx("span", {children:G(title)}),
                W.jsx("select", {
                  value: picks[key], "data-part": key,
                  onChange: e => setPillar(key, e.target.value),
                  children: SW.CAPSTONE_PILLARS[key].map(opt =>
                    W.jsx("option", {value:opt.id, children:G(opt.label)}, opt.id)
                  )
                })
              ]
            }, key) :
            W.jsxs(
              "div",
              {
                className: "socFlow",
                style: { gap: "4px" },
                children: [
                  W.jsx("small", { children: G(title) }),
                  W.jsx("div", {
                    className: "line wrapLine",
                    children: SW.CAPSTONE_PILLARS[key].map(opt =>
                      W.jsx("button", { type: "button", className: picks[key] === opt.id ? "activeTab" : "", style: { fontSize: ".75rem", padding: "5px 8px" }, onClick: () => setPillar(key, opt.id), children: G(opt.label) }, opt.id)
                    )
                  })
                ]
              },
              key
            )
          ),
          W.jsxs("button", { type: "button", className: "accent wide", onClick: runTest, children: [W.jsx(ys, {}), G("Sistemimi 3B Sına!|Test My System in 3D!")] }),
          tested &&
            W.jsx(q, {
              type: ev.ready ? "good" : "warn",
              children: ev.ready
                ? G("Geçerli Sistem Tasarımı (" + ev.total + "/100)! Seçtiğin mimari güvenlik ve etik sınırlarını karşılıyor. Farklı geçerli kombinasyonların ödünleşimlerini de deneyebilirsin.|Valid System Design (" + ev.total + "/100)! Your architecture satisfies safety and ethics standards. Try other valid trade-off combinations too!")
                : G("Başarısız (" + ev.total + "/100 · " + ev.flawCount + " kritik risk): |Failed (" + ev.total + "/100 · " + ev.flawCount + " critical risk): ") + G(ev.reasons[0] || "")
            }),
          gf(s, 3) && W.jsxs("button", { type: "button", className: "wide", onClick: () => go(4), children: [G("Sonraki: Sürü boyutu|Next: Swarm size"), W.jsx(F, {})] })
        ]
      })
    ]
  });
}

function swarmScaleTab({ s, u }) {
  let SW = window.__KODERA_SWARM__;
  let [cnt, setCnt] = x.useState(2);
  let [tried, setTried] = x.useState(() => new Set([2]));
  let [obsPick, setObsPick] = x.useState(null);
  let [expanded, setExpanded] = x.useState(!1);

  let scaleEval = SW.evalSwarmScale(cnt);
  let t2 = SW.evalSwarmScale(2).scanSec;
  let t8 = SW.evalSwarmScale(8).scanSec;
  let t14 = SW.evalSwarmScale(14).scanSec;
  let nextSize = [2, 8, 14].find(n => !tried.has(n));
  typeof k9UseLive === "function" && k9UseLive("swarm", 4, {
    triedCount: tried.size,
    nextLabel: nextSize ? nextSize + " Drone" : "",
    t2: t2,
    t8: t8,
    t14: t14
  });

  function pickCount(n) {
    setCnt(n);
    let next = new Set(tried);
    next.add(n);
    setTried(next);
    u({ sizesTried: Math.max(s.sizesTried || 0, next.size) }, "swarmScale", null, n + " drones");
  }

  function answerObs(idx) {
    setObsPick(idx);
    let ok = idx === 0;
    k9Check(s, 4, ok, ok ? "" : "2 → 8 geçişinde kazanılan saniyeyle (" + (t2 - t8) + " sn) 8 → 14 geçişini (" + (t8 - t14) + " sn) karşılaştır!|Compare seconds saved from 2 → 8 (" + (t2 - t8) + " s) against 8 → 14 (" + (t8 - t14) + " s)!");
    if (ok) u({ sizesTried: Math.max(s.sizesTried || 0, tried.size), scaleChecked: !0 }, "swarmScaleCheck", 4, "diminishing-returns");
  }

  let obsChoices = [
    "Önce hızla kısaldı, sonra koordinasyon nedeniyle kazanç yavaşladı|It dropped sharply first, then gains slowed due to coordination",
    "Eklenen her drone süreyi hep aynı sabit miktarda azalttı|Each added drone reduced time by the exact same fixed amount",
    "Daha fazla drone her zaman taramayı daha yavaş yaptı|More drones always made scanning slower"
  ];

  return W.jsxs("div", {
    className: "nnMainGrid" + (expanded ? " expanded" : ""),
    children: [
      W.jsxs("section", {
        className: "panel socFlow",
        children: [
          W.jsx(swarm3DStage, {
            droneCount: cnt,
            expanded: expanded,
            onToggleExpand: () => setExpanded(v => !v),
            badgeText: cnt + " drone · " + scaleEval.scanSec + " sn",
            storyText: cnt + " drone ile adanın tamamını taramak yaklaşık " + scaleEval.scanSec + " saniye sürüyor! 2, 8 ve 14 drone farkını karşılaştır.|With " + cnt + " drones, scanning the island takes ~" + scaleEval.scanSec + " seconds! Compare 2, 8 and 14 drones."
          })
        ]
      }),
      W.jsxs("aside", {
        className: "panel socFlow",
        children: [
          W.jsx("h3", { children: G("Sürü Boyutunu Seç|Pick Swarm Size") }),
          W.jsx("div", {
            className: "line wrapLine",
            children: [2, 8, 14].map(n =>
              W.jsx("button", { type: "button", className: cnt === n ? "accent" : "", onClick: () => pickCount(n), children: n + " Drone" }, n)
            )
          }),
          W.jsxs("div", {
            className: "rlStatsRow",
            children: [
              W.jsxs("div", { className: "rlStatCard", children: [W.jsx("small", { children: G("Ada tarama süresi|Island scan time") }), W.jsx("strong", { children: scaleEval.scanSec + " sn" }), W.jsx("span", { children: cnt >= 14 ? G("En hızlı tarama|Fastest scan") : G("Daha fazla iş birliği|More teamwork") })] }),
              W.jsxs("div", { className: "rlStatCard", children: [W.jsx("small", { children: G("Denenen boyut|Sizes tested") }), W.jsx("strong", { children: tried.size + " / 3" }), W.jsx("span", { children: tried.size >= 3 ? G("Gözlemini doğrula|Verify observation") : G("3'ünü de dene|Try all 3") })] })
            ]
          }),
          (tried.size >= 3 || gf(s, 4)) &&
            W.jsxs("div", {
              className: "socFlow",
              "data-k9-group": "swarm-scale-obs",
              children: [
                W.jsx("small", { children: G("Ölçülen süreler|Measured times") + ": 2 Drone = " + t2 + " sn · 8 Drone = " + t8 + " sn · 14 Drone = " + t14 + " sn" }),
                W.jsx("b", { children: G("Gözlem kontrolü: Drone sayısını 2 → 8 → 14 yaptığında süre nasıl değişti?|Observation check: How did scan time change from 2 → 8 → 14 drones?") }),
                obsChoices.map((c, idx) =>
                  W.jsx(
                    "button",
                    {
                      type: "button",
                      className: obsPick === idx ? (idx === 0 ? "accent" : "activeTab") : "",
                      onClick: () => answerObs(idx),
                      children: G(c)
                    },
                    idx
                  )
                ),
                obsPick !== null &&
                  W.jsx(q, {
                    type: obsPick === 0 ? "good" : "warn",
                    children: G(
                      obsPick === 0
                        ? "Doğru! 2→8 geçişi " + (t2 - t8) + " sn kazandırırken 8→14 geçişi " + (t8 - t14) + " sn kazandırdı; koordinasyon sınırı azalan getiri yaratır.|Correct! 2→8 saved " + (t2 - t8) + " s while 8→14 saved only " + (t8 - t14) + " s—coordination overhead creates diminishing returns."
                        : "Üç ölçüme yan yana bak: ilk +6 drone ile ikinci +6 dronun kazandırdığı süre aynı mı?|Compare the three times side by side: did the first +6 drones save the same time as the next +6?"
                    )
                  })
              ]
            })
        ]
      })
    ]
  });
}

function swarmDuelTab({ s, u }) {
  let SW = window.__KODERA_SWARM__;
  let [ran, setRan] = x.useState(!1);
  let [ans, setAns] = x.useState(-1);

  let soloSim = SW.simulateRescueMission({ sensorOn: !0, avoidRadius: 1.4, strategy: "single" });
  let swarmSim = SW.simulateRescueMission({ sensorOn: !0, avoidRadius: 1.4, strategy: "parallel" });
  typeof k9UseLive === "function" && k9UseLive("swarm", 5, {
    ran: ran,
    soloRescued: soloSim.rescuedCount,
    swarmRescued: swarmSim.rescuedCount
  });

  return W.jsxs("div", {
    className: "socFlow",
    children: [
      W.jsxs("div", {
        className: "panel line spread wrapLine",
        children: [
          W.jsx("b", { children: G("12. Hafta Final Yarışı: Tek Drone vs 10'lu İş Birlikçi Sürü|Week 12 Finale Race: Solo Drone vs 10-Drone Swarm") }),
          W.jsxs("button", {
            type: "button",
            className: "accent",
            onClick: () => { setRan(!0); u({ duelDone: !0 }, "swarmDuel", null, "1 vs 10"); },
            children: [W.jsx(gc, {}), G("Final Yarışını Başlat|Start Finale Race")]
          })
        ]
      }),
      W.jsxs("div", {
        className: "two",
        children: [
          W.jsxs("section", {
            className: "panel socFlow",
            children: [
              W.jsxs("div", { className: "line spread", children: [W.jsx("h3", { children: G("A · Tek Drone (Sıralı)|A · Solo (Sequential)") }), W.jsx("span", { className: "tag warn", children: ran ? soloSim.stepsUsed + " " + G("adım|steps") + " · " + soloSim.rescuedCount + "/4" : G("Hazır|Ready") })] }),
              W.jsx(swarm3DStage, { droneCount: 1, showStorms: !0, avoidStorms: !0, avoidRadius: 1.4, rescuedMask: ran ? soloSim.rescuedMask : [0, 0, 0, 0], compact: !0, badgeText: G("Tek|Solo") })
            ]
          }),
          W.jsxs("section", {
            className: "panel socFlow",
            children: [
              W.jsxs("div", { className: "line spread", children: [W.jsx("h3", { children: G("B · 10'lu Sürü (Paralel)|B · 10-Drone Swarm (Parallel)") }), W.jsx("span", { className: "tag good", children: ran ? swarmSim.stepsUsed + " " + G("adım|steps") + " · " + swarmSim.rescuedCount + "/4 ✓" : G("Hazır|Ready") })] }),
              W.jsx(swarm3DStage, { droneCount: 10, showStorms: !0, avoidStorms: !0, avoidRadius: 1.4, rescuedMask: ran ? swarmSim.rescuedMask : [0, 0, 0, 0], compact: !0, badgeText: G("Sürü|Swarm") })
            ]
          })
        ]
      }),
      ran &&
        W.jsxs("section", {
          className: "panel socFlow",
          children: [
            W.jsx("h3", { children: G("Mezuniyet sorusu|Graduation question") }),
            W.jsx("p", { children: G("Fırtınada bir drone arızalanırsa neden 10'lu sürü sistemi tek drone'a göre daha dayanıklıdır?|If one drone fails during a storm, why is a 10-drone swarm more resilient than a solo drone?") }),
            W.jsx("div", {
              className: "line wrapLine",
              "data-k9-group": "swarm-duel-quiz",
              children: [
                "Kalan 9 drone görevi paylaşarak sürdürdüğü için tek nokta arızası oluşmaz|The remaining 9 drones share the workload, avoiding a single point of failure",
                "Sürüdeki drone'lar sensör kullanmadan yalnızca sabit bir rota izlediği için|Swarm drones need no sensors because they fly a fixed pre-coded line",
                "10 drone her zaman hiç enerji harcamadan sonsuza dek uçabildiği için|Ten drones can always fly forever without consuming battery power"
              ].map((lbl, idx) =>
                W.jsx(
                  "button",
                  {
                    type: "button",
                    className: ans === idx ? (idx === 0 ? "accent" : "activeTab") : "",
                    onClick: () => {
                      setAns(idx);
                      k9Check(s,5,idx===0);
                      if (idx === 0) u({ duelDone: !0 }, "swarmDuel", 5, "correct");
                    },
                    children: G(lbl)
                  },
                  idx
                )
              )
            }),
            ans >= 0 && W.jsx(q, { type: ans === 0 ? "good" : "warn", children: ans === 0 ? G("Doğru! Görev paylaşımı ve tek nokta arızasından kaçınmak dağıtık sürü sistemlerinin temel avantajıdır.|Correct! Workload sharing and avoiding a single point of failure make decentralised swarms resilient.") : ans === 1 ? G("Sürüdeki her drone yine yerel sensörlerle engelleri ve komşularını algılar.|Each swarm drone still relies on local sensors to detect obstacles and neighbours.") : G("Her drone sınırlı enerjiyle uçar; avantajı görevleri paralel paylaşması ve arıza toleransıdır.|Every drone has limited energy; the advantage is parallel task sharing and fault tolerance.") })
          ]
        })
    ]
  });
}

function swarmScene({ s: e, u: t, k: n, go: r, openJournal: i }) {
  let Tab = [swarmBoidsTab, swarmAvoidTab, swarmRescueTab, k6Projection ? swarmArchitectTab : K13Final, swarmScaleTab, swarmDuelTab][n] || swarmBoidsTab;
  let icons = [ca, ss, ir, gc, wc, vr];
  return W.jsxs("div", {
    className: "social socFlow rlLab nnLab swarmLab",
    children: [
      W.jsx("div", {
        className: "modeNav socialModes",
        role: "group",
        "aria-label": G("Sürü zekâsı ve final deneyleri|Swarm intelligence & capstone experiments"),
        children: af[11].map((lbl, idx) => {
          let Icon = icons[idx] || gc;
          return W.jsxs("button", { type: "button", "aria-pressed": idx === n, onClick: () => r(idx), children: [W.jsx(Icon, {}), G(lbl), gf(e, idx) && W.jsx(H, { className: "markOk" })] }, idx);
        })
      }),
      W.jsx(Tab, { s: e, u: t, go: r }, n===3?n+"-"+U.who:n),
      W.jsxs("div", {
        className: "line panel socialFooter",
        children: [
          W.jsx("span", { className: "socLogo", children: W.jsx(gc, {}) }),
          W.jsx("small", { className: "growFlex", children: G("Sürü simülasyonu, kurtarma uçuşu ve final projesi çevrim dışı çalışır.|The flock simulation, rescue flight and final project work offline.") }),
          W.jsxs("button", { type: "button", onClick: i, children: [W.jsx(z, {}), G("Gözlem yaz|Record an observation")] }),
          gf(e, n) && n < 5 && W.jsxs("button", { type: "button", className: "accent", onClick: () => r(n + 1), children: [G(af[11][n + 1]), W.jsx(F, {})] })
        ]
      })
    ]
  });
}
