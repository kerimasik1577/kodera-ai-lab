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

  let focusIdx = !ev.sepSafe ? 0 : !ev.aliOk ? 1 : !ev.cohOk ? 2 : -1;
  let rules = [
    {
      label: "1. Mesafeni koru|1. Keep your distance",
      tip: "Ayrılma kuralı: dronların çarpışmasını önler.|Separation rule: prevents drones from colliding.",
      value: sep,
      ok: ev.sepSafe,
      set: v => updateBoids(v, ali, coh)
    },
    {
      label: "2. Aynı yöne uç|2. Fly the same way",
      tip: "Hizalanma kuralı: dronları ortak yöne çevirir.|Alignment rule: steers drones toward a shared heading.",
      value: ali,
      ok: ev.aliOk,
      set: v => updateBoids(sep, v, coh)
    },
    {
      label: "3. Takıma yakın kal|3. Stay close to the team",
      tip: "Birlik kuralı: sürünün dağılmasını önler.|Cohesion rule: keeps the team flying together.",
      value: coh,
      ok: ev.cohOk,
      set: v => updateBoids(sep, ali, v)
    }
  ];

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
            badgeText: G("Uyum|Harmony") + ": %" + ev.harmony + " · " + G(ev.sepSafe ? "Güvenli ✓|Safe ✓" : "Çarpışma riski !|Collision risk !"),
            storyText: ev.solved
              ? "Harika! Hem sürü uyumu (%" + ev.harmony + ") hem üç güvenlik kuralı sağlandı!|Great! Both flock harmony (" + ev.harmony + "%) and all three safety rules are met!"
              : ev.failReason
          })
        ]
      }),
      W.jsxs("aside", {
        className: "panel socFlow",
        children: [
          W.jsx("h3", { children: G("Dron Takımının 3 Kuralı|3 Rules for Your Drone Team") }),
          rules.map((rule, idx) => {
            let isFocus = focusIdx === idx;
            return W.jsxs(
              "div",
              {
                className: "swarmRuleCard" + (isFocus ? " isFocus" : rule.ok ? " isDone" : " isWait"),
                "data-rule": idx,
                "data-focus": isFocus ? "true" : "false",
                children: [
                  W.jsxs("div", {
                    className: "swarmRuleHead",
                    children: [
                      W.jsx("span", {
                        className: "swarmRuleTag",
                        children: isFocus
                          ? G("→ Şimdi bunu ayarla|→ Adjust this now")
                          : rule.ok
                            ? G("✓ Güvenli|✓ Safe")
                            : G("○ Sırada|○ Up next")
                      })
                    ]
                  }),
                  W.jsx(bd, { label: rule.label, tip: rule.tip, value: rule.value, min: 0, max: 100, step: 5, format: v => "%" + v, set: rule.set })
                ]
              },
              idx
            );
          }),
          W.jsxs("div", {
            className: "rlStatsRow",
            children: [
              W.jsxs("div", { className: "rlStatCard", children: [W.jsx("small", { children: G("Sürü uyumu|Flock harmony") }), W.jsx("strong", { children: "%" + ev.harmony }), W.jsx("span", { children: ev.harmony >= 85 ? G("Hedef %85+ ✓|Goal 85%+ ✓") : G("Hedef: %85+|Goal: 85%+") })] }),
              W.jsxs("div", { className: "rlStatCard", children: [W.jsx("small", { children: G("Çarpışma güvenliği|Collision safety") }), W.jsx("strong", { children: ev.sepSafe ? G("Güvenli ✓|Safe ✓") : G("Riskli !|At risk !") }), W.jsx("span", { children: G("Mesafeni koru|Distance") + " %" + sep })] })
            ]
          }),
          W.jsx("div", {
            className: "line checkpoints swarmChecks",
            children: [
              [G("Mesafeni koru|Keep your distance"), ev.sepSafe],
              [G("Aynı yöne uç|Fly the same way"), ev.aliOk],
              [G("Takıma yakın kal|Stay close to the team"), ev.cohOk]
            ].map(([lbl, ok], idx) => W.jsxs("span", { className: ok ? "done" : "", children: [ok ? W.jsx(H, {}) : W.jsx("span", { "aria-hidden": !0, children: "○" }), lbl] }, idx))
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
  let [flight, setFlight] = x.useState(null);
  let [expanded, setExpanded] = x.useState(!1);
  typeof k9UseLive === "function" && k9UseLive("swarm", 1, {
    sensorOn: sensorOn,
    rad: rad,
    ran: !!flight,
    collisions: flight ? flight.collisions : null,
    safetyPct: flight ? flight.safetyPct : null,
    solved: !!(flight && flight.solved)
  });

  function update(nextRad, nextSen) {
    setRad(nextRad);
    setSensorOn(nextSen);
    // Changing settings requires a new flight test — never count pre-flight zero collisions as success!
    setFlight(null);
  }

  function runFlight() {
    let r = SW.evalStormSafety(rad, sensorOn);
    setFlight({ ...r, rad: rad, sensorOn: sensorOn });
    k9Check(s, 1, r.solved, r.reason, !sensorOn ? "@input[type=checkbox]" : "@input[type=range]");
    if (r.solved) u({ stormSafe: !0 }, "swarmAvoid", 1, "0 collisions");
    else u({ stormSafe: !!s.stormSafe }, "swarmAvoid", null, r.collisions + " collisions");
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
            badgeText: flight
              ? G("Çarpışma|Collisions") + ": " + flight.collisions + (flight.solved ? " ✓" : " ✕")
              : G(sensorOn ? "Kaçınma halkası|Avoidance ring" : "Sensör kapalı|Sensor off") + (sensorOn ? ": " + rad.toFixed(2) + " m · " + G("Uçuş bekleniyor|Ready to fly") : " · " + G("Uçuş bekleniyor|Ready to fly")),
            storyText: flight
              ? flight.reason
              : sensorOn
                ? "Kaçınma halkası sahnede görünüyor (" + rad.toFixed(2) + " m). Sonucu görmek için “Uçuşu dene”ye bas!|The avoidance ring is visible on stage (" + rad.toFixed(2) + " m). Press “Test flight” to see the result!"
                : "Önce fırtına sensörünü aç, tehlikeden kaçınma mesafesini ayarla ve “Uçuşu dene”ye bas.|First enable the storm sensor, set how far from danger drones turn, and press “Test flight”."
          })
        ]
      }),
      W.jsxs("aside", {
        className: "panel socFlow",
        children: [
          W.jsx("h3", { children: G("Fırtına Sensörü ve Kaçınma Halkası|Storm Sensor & Avoidance Ring") }),
          W.jsxs("label", {
            className: "rlToggle",
            children: [W.jsx("input", { type: "checkbox", checked: sensorOn, onChange: ev2 => update(rad, ev2.target.checked) }), W.jsx("span", { children: G("Fırtına Engel Sensörünü Aç|Enable Storm Avoidance Sensor") })]
          }),
          W.jsx(bd, {
            label: "Tehlikeden ne kadar uzakta dönsün?|How far from danger should it turn?",
            tip: "Sensör açıkken sahnedeki kaçınma halkasının mesafesini ayarlar.|Adjusts the avoidance ring radius shown when the sensor is on.",
            value: +rad.toFixed(2),
            min: 0.6,
            max: 1.8,
            step: 0.05,
            format: v => Number(v).toFixed(2) + " m",
            set: v => update(v, sensorOn)
          }),
          W.jsxs("button", {
            type: "button",
            className: "accent wide",
            onClick: runFlight,
            children: [W.jsx(ba, {}), G("Uçuşu dene|Test flight")]
          }),
          W.jsxs("div", {
            className: "rlStatsRow",
            children: [
              W.jsxs("div", {
                className: "rlStatCard",
                children: [
                  W.jsx("small", { children: G("Fırtına çarpışması|Storm hits") }),
                  W.jsx("strong", { children: flight ? String(flight.collisions) : "—" }),
                  W.jsx("span", { children: !flight ? G("Uçuş yapılmadı|Not flown yet") : flight.collisions === 0 ? G("✓ Güvenli|✓ Safe") : G("✕ Tehlikeli|✕ Unsafe") })
                ]
              }),
              W.jsxs("div", {
                className: "rlStatCard",
                children: [
                  W.jsx("small", { children: G("Filo güvenliği|Fleet safety") }),
                  W.jsx("strong", { children: flight ? "%" + flight.safetyPct : "—" }),
                  W.jsx("span", { children: flight ? G("Hedef: 0 çarpışma|Goal: 0 hits") : G("Önce uçuşu dene|Test flight first") })
                ]
              })
            ]
          }),
          flight
            ? W.jsx(q, { type: flight.solved ? "good" : "warn", children: G(flight.reason) })
            : W.jsx(q, { children: G("Uçuş yapılmadan sıfır çarpışma başarı sayılmaz. Ayarını yapıp “Uçuşu dene”ye bas.|Zero collisions before flying does not count as success. Adjust settings and press “Test flight”.") }),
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
    unvisitedCount: lastRun ? lastRun.unvisitedCount : 4,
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
            showBeaconLabels: !0,
            rescueRan: !!lastRun,
            expanded: expanded,
            onToggleExpand: () => setExpanded(v => !v),
            badgeText: G("Hedef|Targets") + ": " + doneCnt + "/4" + (lastRun ? " · " + G("Çarpışma|Hits") + ": " + lastRun.collisions : ""),
            storyText:
              lastRun
                ? lastRun.solved
                  ? "4/4 Başarılı! 0 çarpışmayla tüm acil hedeflere " + lastRun.stepsUsed + " adımda ulaşıldı!|4/4 Mission Success! Reached all targets with 0 collisions in " + lastRun.stepsUsed + " steps!"
                  : lastRun.failReason
                : "Adımları sırayla tamamla: 1) Sensör, 2) Kaçınma mesafesi, 3) Görev paylaşımı, 4) Uçuş simülasyonu.|Complete steps in order: 1) Sensor, 2) Distance, 3) Task sharing, 4) Simulation."
          })
        ]
      }),
      W.jsxs("aside", {
        className: "panel socFlow",
        children: [
          W.jsx("h3", { children: G("Kurtarma Görevi: 4 Adım|Rescue Mission: 4 Steps") }),
          W.jsxs("div", {
            className: "swarmStepCard",
            children: [
              W.jsx("small", { className: "swarmStepNum", children: G("1. Adım · Sensör|Step 1 · Sensor") }),
              W.jsxs("label", {
                className: "rlToggle",
                children: [W.jsx("input", { type: "checkbox", checked: sensorOn, onChange: ev => { setSensorOn(ev.target.checked); setLastRun(null); setMask([0, 0, 0, 0]); } }), W.jsx("span", { children: G("Fırtına Sensörünü Aç|Enable Storm Sensor") })]
              })
            ]
          }),
          W.jsxs("div", {
            className: "swarmStepCard",
            children: [
              W.jsx("small", { className: "swarmStepNum", children: G("2. Adım · Mesafe|Step 2 · Distance") }),
              W.jsx(bd, { label: "Tehlikeden ne kadar uzakta dönsün?|How far from danger should it turn?", value: +avoidRadius.toFixed(2), min: 0.6, max: 1.8, step: 0.05, format: v => Number(v).toFixed(2) + " m", set: v => { setAvoidRadius(v); setLastRun(null); setMask([0, 0, 0, 0]); } })
            ]
          }),
          W.jsxs("div", {
            className: "swarmStepCard",
            children: [
              W.jsx("small", { className: "swarmStepNum", children: G("3. Adım · Görev paylaşımı|Step 3 · Task sharing") }),
              W.jsxs("div", {
                className: "line wrapLine",
                "data-k9-group": "swarm-rescue-strategy",
                children: [
                  W.jsx("button", { type: "button", className: strategy === "single" ? "activeTab" : "", "aria-pressed": strategy === "single", onClick: () => { setStrategy("single"); setLastRun(null); setMask([0, 0, 0, 0]); }, children: G("Tek Drone (Sıralı)|Solo Drone (Sequential)") }),
                  W.jsx("button", { type: "button", className: strategy === "parallel" ? "accent" : "", "aria-pressed": strategy === "parallel", onClick: () => { setStrategy("parallel"); setLastRun(null); setMask([0, 0, 0, 0]); }, children: G("Paralel Sürü Paylaşımı|Parallel Swarm Split") })
                ]
              })
            ]
          }),
          W.jsxs("div", {
            className: "swarmStepCard",
            children: [
              W.jsx("small", { className: "swarmStepNum", children: G("4. Adım · Simülasyon|Step 4 · Simulation") }),
              W.jsxs("button", {
                type: "button",
                className: "accent wide",
                disabled: launching,
                onClick: launchRescue,
                children: [W.jsx(ba, {}), G(launching ? "Uçuş simüle ediliyor...|Simulating flight..." : "Kurtarma Uçuşunu Simüle Et|Simulate Rescue Flight")]
              })
            ]
          }),
          W.jsxs("div", {
            className: "nnDeltaList swarmTargetList",
            role: "list",
            "aria-label": G("Dört kurtarma hedefi|Four rescue targets"),
            children: SW.BEACONS.map((b, i) => {
              let reached = !!mask[i];
              let missed = !!(lastRun && !reached);
              let hitEntry = lastRun && lastRun.timeline.find(ev => ev.beaconIdx === i);
              return W.jsxs("div", {
                className: "nnDeltaRow" + (reached ? " isOk" : missed ? " isMiss" : ""),
                role: "listitem",
                children: [
                  W.jsxs("span", { children: [W.jsx("b", { className: "swarmIdx", children: String(i + 1) }), " ", G(b.name)] }),
                  W.jsx("b", {
                    className: reached ? "pos" : "neg",
                    children: reached
                      ? G("✓ Ulaşıldı|✓ Reached") + (hitEntry ? " (" + hitEntry.step + ")" : "")
                      : missed
                        ? G("✕ Ziyaret edilmedi|✕ Not visited")
                        : launching
                          ? G("… Taranıyor|… Scanning")
                          : G("○ Bekliyor|○ Waiting")
                  })
                ]
              }, b.id);
            })
          }),
          lastRun &&
            W.jsxs("div", {
              className: "rlStatsRow swarmFailSplit",
              children: [
                W.jsxs("div", {
                  className: "rlStatCard" + (lastRun.collisionFailed ? " isAlert" : " isClear"),
                  "data-check": "collisions",
                  children: [
                    W.jsx("small", { children: G("Fırtına çarpışması|Storm collisions") }),
                    W.jsx("strong", { children: (lastRun.collisionFailed ? "✕ " : "✓ ") + String(lastRun.collisions) }),
                    W.jsx("span", { children: lastRun.collisionFailed ? G("Çarpışma hatası|Collision failure") : G("Çarpışma yok|No collisions") })
                  ]
                }),
                W.jsxs("div", {
                  className: "rlStatCard" + (lastRun.unvisitedFailed ? " isAlert" : " isClear"),
                  "data-check": "unvisited",
                  children: [
                    W.jsx("small", { children: G("Ziyaret edilmeyen hedef|Unvisited targets") }),
                    W.jsx("strong", { children: (lastRun.unvisitedFailed ? "✕ " : "✓ ") + lastRun.unvisitedCount + " / 4" }),
                    W.jsx("span", { children: lastRun.unvisitedFailed ? G("Ulaşılan: |Reached: ") + lastRun.rescuedCount + "/4" : G("4/4 hedefe ulaşıldı|4/4 targets reached") })
                  ]
                })
              ]
            }),
          lastRun && W.jsx(q, { type: lastRun.solved ? "good" : "warn", children: lastRun.solved ? G("Görev tamamlandı! Sensör, güvenli mesafe ve paralel sürü paylaşımıyla 4/4 hedefe 0 çarpışmayla ulaştın.|Mission complete! Sensor, safe distance, and parallel sharing reached 4/4 with 0 collisions.") : G(lastRun.failReason) }),
          gf(s, 2) && W.jsxs("button", { type: "button", className: "wide accent", onClick: () => go(3), children: [G("Final projeme geç: Kendi AI sistemim|Go to final project: My AI system"), W.jsx(F, {})] })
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
  let t2 = SW.evalSwarmScale(2).scanSec;
  let t8 = SW.evalSwarmScale(8).scanSec;
  let t14 = SW.evalSwarmScale(14).scanSec;
  let [cnt, setCnt] = x.useState(2);
  let [recorded, setRecorded] = x.useState(() => {
    let init = { 2: t2 };
    let saved = s && s.scaleTimes;
    if (saved && typeof saved === "object") {
      for (let n of [2, 8, 14]) if (Number.isFinite(saved[n])) init[n] = saved[n];
    }
    return init;
  });
  let [obsPick, setObsPick] = x.useState(null);
  let [expanded, setExpanded] = x.useState(!1);

  let scaleEval = SW.evalSwarmScale(cnt);
  let triedCount = [2, 8, 14].filter(n => recorded[n] != null).length;
  let nextSize = [2, 8, 14].find(n => recorded[n] == null);
  let saved1 = recorded[2] != null && recorded[8] != null ? recorded[2] - recorded[8] : null;
  let saved2 = recorded[8] != null && recorded[14] != null ? recorded[8] - recorded[14] : null;
  let unit = G("sn|s");
  typeof k9UseLive === "function" && k9UseLive("swarm", 4, {
    triedCount: triedCount,
    nextLabel: nextSize ? nextSize + " Drone" : "",
    t2: t2,
    t8: t8,
    t14: t14
  });

  function pickCount(n) {
    setCnt(n);
    let sec = SW.evalSwarmScale(n).scanSec;
    let next = { ...recorded, [n]: sec };
    setRecorded(next);
    let nextTried = [2, 8, 14].filter(k => next[k] != null).length;
    u({ sizesTried: Math.max(s.sizesTried || 0, nextTried), scaleTimes: next }, "swarmScale", null, n + " drones");
  }

  function answerObs(idx) {
    setObsPick(idx);
    let ok = idx === 0;
    k9Check(s, 4, ok, ok ? "" : "2 → 8 geçişinde kazanılan saniyeyle (" + (t2 - t8) + " sn) 8 → 14 geçişini (" + (t8 - t14) + " sn) karşılaştır!|Compare seconds saved from 2 → 8 (" + (t2 - t8) + " s) against 8 → 14 (" + (t8 - t14) + " s)!");
    if (ok) u({ sizesTried: Math.max(s.sizesTried || 0, triedCount), scaleTimes: recorded, scaleChecked: !0 }, "swarmScaleCheck", 4, "diminishing-returns");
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
            badgeText: cnt + " drone · " + scaleEval.scanSec + " " + unit,
            storyText: cnt + " drone ile adanın tamamını taramak yaklaşık " + scaleEval.scanSec + " saniye sürüyor! 2, 8 ve 14 dronun kaydedilen sürelerini karşılaştır.|With " + cnt + " drones, scanning the island takes ~" + scaleEval.scanSec + " seconds! Compare the recorded times for 2, 8 and 14 drones."
          })
        ]
      }),
      W.jsxs("aside", {
        className: "panel socFlow",
        children: [
          W.jsx("h3", { children: G("Sürü Boyutunu Seç (Otomatik Kayıt)|Pick Swarm Size (Auto-Recorded)") }),
          W.jsx("div", {
            className: "line wrapLine",
            children: [2, 8, 14].map(n =>
              W.jsx("button", { type: "button", className: cnt === n ? "accent" : "", "aria-pressed": cnt === n, onClick: () => pickCount(n), children: n + " Drone" }, n)
            )
          }),
          W.jsx("div", {
            className: "nnDeltaList swarmScaleTable",
            "aria-label": G("Otomatik kaydedilen tarama süreleri|Auto-recorded scan times"),
            children: [2, 8, 14].map(n => {
              let val = recorded[n];
              return W.jsxs("div", {
                className: "nnDeltaRow" + (cnt === n ? " isFocus" : ""),
                children: [
                  W.jsx("span", { children: n + " Drone" }),
                  W.jsx("b", {
                    className: val != null ? "pos" : "",
                    children: val != null ? "✓ " + val + " " + unit : G("○ Henüz denenmedi|○ Not tested yet")
                  })
                ]
              }, n);
            })
          }),
          W.jsxs("div", {
            className: "rlStatsRow swarmDeltaRow",
            children: [
              W.jsxs("div", {
                className: "rlStatCard",
                "data-transition": "2-8",
                children: [
                  W.jsx("small", { children: G("1. Geçiş · 2 → 8 (+6 drone)|Transition 1 · 2 → 8 (+6)") }),
                  W.jsx("strong", { children: saved1 != null ? "−" + saved1 + " " + unit : "—" }),
                  W.jsx("span", { children: saved1 != null ? G("Kazanılan süre|Time saved") + " (" + recorded[2] + " → " + recorded[8] + " " + unit + ")" : G("8 dronu dene|Test 8 drones") })
                ]
              }),
              W.jsxs("div", {
                className: "rlStatCard",
                "data-transition": "8-14",
                children: [
                  W.jsx("small", { children: G("2. Geçiş · 8 → 14 (+6 drone)|Transition 2 · 8 → 14 (+6)") }),
                  W.jsx("strong", { children: saved2 != null ? "−" + saved2 + " " + unit : "—" }),
                  W.jsx("span", { children: saved2 != null ? G("Kazanılan süre|Time saved") + " (" + recorded[8] + " → " + recorded[14] + " " + unit + ")" : G("14 dronu dene|Test 14 drones") })
                ]
              })
            ]
          }),
          (triedCount >= 3 || gf(s, 4)) &&
            W.jsxs("div", {
              className: "socFlow",
              "data-k9-group": "swarm-scale-obs",
              children: [
                W.jsx("b", { children: G("Gözlem kontrolü: Drone sayısını 2 → 8 → 14 yaptığında süre nasıl değişti?|Observation check: How did scan time change from 2 → 8 → 14 drones?") }),
                obsChoices.map((c, idx) =>
                  W.jsx(
                    "button",
                    {
                      type: "button",
                      className: obsPick === idx ? (idx === 0 ? "accent" : "activeTab") : "",
                      "aria-pressed": obsPick === idx,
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
                        : "İki geçiş kartını yan yana karşılaştır: ilk +6 drone ile ikinci +6 dronun kazandırdığı süre aynı mı?|Compare both transition cards side by side: did the first +6 drones save the same time as the next +6?"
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
  let correctIdx = 1;
  typeof k9UseLive === "function" && k9UseLive("swarm", 5, {
    ran: ran,
    soloRescued: soloSim.rescuedCount,
    swarmRescued: swarmSim.rescuedCount
  });

  let choices = [
    "10 dron bu yarışı kazandığı için her görevde her zaman tek drondan hızlıdır|Because 10 drones won this race, a swarm is always faster in every task",
    "Kalan 9 drone açık hedefleri paylaşabildiği için tek arızada görev durmaz; ama her koşulda hız garantisi vermez|The remaining 9 drones can share open targets so one failure does not halt the task, though it does not guarantee speed everywhere",
    "Sürüdeki dronlar sensör veya pil harcamadan sabit bir çizgide sonsuza dek uçar|Swarm drones fly forever along a fixed line without sensors or battery"
  ];

  return W.jsxs("div", {
    className: "socFlow",
    children: [
      W.jsxs("div", {
        className: "panel line spread wrapLine",
        children: [
          W.jsxs("div", {
            children: [
              W.jsx("b", { children: G("Aynı Adada Karşılaştırma: 1 Drone vs 10 Drone|Same-Island Comparison: 1 Drone vs 10 Drones") }),
              W.jsx("small", { className: "swarmSubNote", children: G("Aynı ada · Aynı 4 hedef · Aynı fırtına ayarları|Same island · Same 4 targets · Same storm settings") })
            ]
          }),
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
              W.jsxs("div", {
                className: "line spread",
                children: [
                  W.jsx("h3", { children: G("A · Tek Drone (1 drone)|A · Solo (1 drone)") }),
                  W.jsx("span", {
                    className: ran ? (soloSim.solved ? "tag good" : "tag warn") : "tag",
                    children: ran ? soloSim.stepsUsed + " " + G("adım|steps") + " · " + soloSim.rescuedCount + "/4" : G("Hazır|Ready")
                  })
                ]
              }),
              W.jsx(swarm3DStage, { droneCount: 1, showStorms: !0, avoidStorms: !0, avoidRadius: 1.4, rescuedMask: ran ? soloSim.rescuedMask : [0, 0, 0, 0], compact: !0, badgeText: G("1 Drone|1 Drone") })
            ]
          }),
          W.jsxs("section", {
            className: "panel socFlow",
            children: [
              W.jsxs("div", {
                className: "line spread",
                children: [
                  W.jsx("h3", { children: G("B · 10’lu Sürü (10 drone)|B · 10-Drone Swarm (10 drones)") }),
                  W.jsx("span", {
                    className: ran ? (swarmSim.solved ? "tag good" : "tag warn") : "tag",
                    children: ran ? swarmSim.stepsUsed + " " + G("adım|steps") + " · " + swarmSim.rescuedCount + "/4 ✓" : G("Hazır|Ready")
                  })
                ]
              }),
              W.jsx(swarm3DStage, { droneCount: 10, showStorms: !0, avoidStorms: !0, avoidRadius: 1.4, rescuedMask: ran ? swarmSim.rescuedMask : [0, 0, 0, 0], compact: !0, badgeText: G("10 Drone|10 Drones") })
            ]
          })
        ]
      }),
      ran &&
        W.jsxs("section", {
          className: "panel socFlow",
          children: [
            W.jsx(q, {
              children: G(
                "Bu ada senaryosunda 10 drone 4 hedefi paylaşarak " + swarmSim.stepsUsed + " adımda tamamladı; 1 drone " + soloSim.stepsUsed + " adımda " + soloSim.rescuedCount + "/4 hedefe ulaştı. Bu tek senaryo sürünün her görevde her zaman daha hızlı olacağını garantilemez; alan boyutu, koordinasyon yükü ve görev türü hızı değiştirebilir.|In this island scenario, 10 drones split the 4 targets and finished in " + swarmSim.stepsUsed + " steps, while 1 drone reached " + soloSim.rescuedCount + "/4 in " + soloSim.stepsUsed + " steps. One scenario does not guarantee a swarm is always faster in every task—space, coordination overhead, and task type can change speed."
              )
            }),
            W.jsx("h3", { children: G("Mezuniyet sorusu|Graduation question") }),
            W.jsx("p", { children: G("Bu karşılaştırmaya göre, fırtınada bir drone arızalanırsa neden 10’lu sürü tek drona göre daha dayanıklıdır ve bu senaryodan ne çıkarılabilir?|Based on this comparison, why is a 10-drone swarm more resilient than a solo drone if one fails, and what can we conclude from this scenario?") }),
            W.jsx("div", {
              className: "line wrapLine",
              "data-k9-group": "swarm-duel-quiz",
              children: choices.map((lbl, idx) =>
                W.jsx(
                  "button",
                  {
                    type: "button",
                    className: ans === idx ? (idx === correctIdx ? "accent" : "activeTab") : "",
                    "aria-pressed": ans === idx,
                    onClick: () => {
                      setAns(idx);
                      k9Check(s, 5, idx === correctIdx);
                      if (idx === correctIdx) u({ duelDone: !0 }, "swarmDuel", 5, "correct");
                    },
                    children: G(lbl)
                  },
                  idx
                )
              )
            }),
            ans >= 0 &&
              W.jsx(q, {
                type: ans === correctIdx ? "good" : "warn",
                children:
                  ans === correctIdx
                    ? G("Doğru! Görev paylaşımı tek nokta arızasını önler; yine de tek bir senaryodan her koşul için genel hız garantisi çıkarılmaz.|Correct! Task sharing avoids a single point of failure, yet one scenario never guarantees universal speed in all conditions.")
                    : ans === 0
                      ? G("Tek bir ada senaryosu genel hız garantisi vermez; koordinasyon yükü, dar alan veya görev türü sonucu değiştirebilir.|One island scenario does not guarantee universal speed; coordination overhead, tight space, or task type can change outcomes.")
                      : G("Her drone sınırlı pil ve yerel sensörle uçar; sürüdeki fark görev paylaşımı ve arıza dayanıklılığıdır.|Every drone relies on limited battery and local sensors; the key difference is task sharing and fault tolerance.")
              })
          ]
        })
    ]
  });
}

function swarmScene({ s: e, u: t, k: n, go: r, openJournal: i }) {
  let Tab = [swarmBoidsTab, swarmAvoidTab, swarmRescueTab, k6Projection ? swarmArchitectTab : K13Final, swarmScaleTab, swarmDuelTab][n] || swarmBoidsTab;
  let icons = [ca, ss, ir, gc, wc, vr];
  let lastDroneRef = x.useRef(n === 3 ? 0 : n);
  if (n !== 3) lastDroneRef.current = n;
  let droneCoreDone = [0, 1, 2].filter(idx => gf(e, idx)).length;
  let dronePath = "#swarm/" + (rf[11][lastDroneRef.current] || "boids");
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
      W.jsxs("nav", {
        className: "swarmEntryBar",
        "aria-label": G("12. hafta bölümleri|Week 12 entries"),
        children: [
          W.jsxs("a", {
            href: dronePath,
            className: "swarmEntry" + (n !== 3 ? " isActive" : ""),
            "aria-current": n !== 3 ? "page" : undefined,
            onClick: ev => { ev.preventDefault(); if (n === 3) r(lastDroneRef.current); },
            children: [
              W.jsx(ca, { "aria-hidden": !0 }),
              W.jsxs("span", {
                children: [
                  W.jsx("strong", { children: G("Dron takımım|My drone team") }),
                  W.jsx("small", { children: G("Sürü · Fırtına · Kurtarma|Flock · Storms · Rescue") + " · " + droneCoreDone + "/3" })
                ]
              })
            ]
          }),
          W.jsxs("a", {
            href: "#swarm/architect",
            className: "swarmEntry" + (n === 3 ? " isActive" : ""),
            "aria-current": n === 3 ? "page" : undefined,
            onClick: ev => { ev.preventDefault(); if (n !== 3) r(3); },
            children: [
              W.jsx(gc, { "aria-hidden": !0 }),
              W.jsxs("span", {
                children: [
                  W.jsx("strong", { children: G("Final projem|My final project") }),
                  W.jsx("small", { children: gf(e, 3) ? G("✓ Rapor hazır|✓ Report ready") : G("7 adım · Kendi AI sistemim|7 steps · My AI system") })
                ]
              })
            ]
          })
        ]
      }),
      W.jsx(Tab, { s: e, u: t, go: r }, n + "-" + U.who),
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
