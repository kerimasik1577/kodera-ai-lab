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

  function updateBoids(ns, na, nc) {
    setSep(ns);
    setAli(na);
    setCoh(nc);
    let r = SW.evalBoidsHarmony(ns, na, nc);
    if (r.solved) u({ harmony: r.harmony, marks: { ...s.marks, 0: !0 } }, "swarmBoids", null, "%" + r.harmony);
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
            badgeText: G("Sürü uyumu|Harmony") + ": %" + ev.harmony,
            storyText: ev.solved
              ? "Harika! Hiç merkezi lider olmadan 10 drone sadece 3 basit kural sayesinde uyumla uçuyor!|Awesome! With no central boss, 10 drones flock in smooth harmony using just 3 simple rules!"
              : "Ayrılma, Hizalanma ve Birlik kaydırıcılarını yükseltip 10 drone'u %85+ uyumlu bir sürüye dönüştür!|Raise Separation, Alignment and Cohesion to synchronize the 10 drones above 85% harmony!"
          })
        ]
      }),
      W.jsxs("aside", {
        className: "panel socFlow",
        children: [
          W.jsx("h3", { children: G("Doğadan İlham Alan 3 Boids Kuralı|3 Bio-Inspired Boids Rules") }),
          W.jsx(bd, { label: "1. Ayrılma (Çarpışma önle)|1. Separation", value: sep, min: 0, max: 100, step: 5, format: v => "%" + v, set: v => updateBoids(v, ali, coh) }),
          W.jsx(bd, { label: "2. Hizalanma (Aynı yöne uç)|2. Alignment", value: ali, min: 0, max: 100, step: 5, format: v => "%" + v, set: v => updateBoids(sep, v, coh) }),
          W.jsx(bd, { label: "3. Birlik (Gruba yakın kal)|3. Cohesion", value: coh, min: 0, max: 100, step: 5, format: v => "%" + v, set: v => updateBoids(sep, ali, v) }),
          W.jsxs("div", {
            className: "rlStatCard",
            children: [
              W.jsx("small", { children: G("Canlı sürü uyum skoru|Live flock harmony") }),
              W.jsx("strong", { children: "%" + ev.harmony }),
              W.jsx("span", { children: ev.solved ? G("Mükemmel sürü düzeni!|Harmonious flock!") : G("Hedef: %85+|Goal: 85%+") })
            ]
          }),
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

  function update(nextRad, nextSen) {
    setRad(nextRad);
    setSensorOn(nextSen);
    let r = SW.evalStormSafety(nextRad, nextSen);
    if (r.solved) u({ stormSafe: !0, marks: { ...s.marks, 1: !0 } }, "swarmAvoid", null, "0 collisions");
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
            storyText: ev.solved
              ? "Tebrikler! 3B fırtına sensörü ve güvenli yarıçapla tüm sürü kırmızı fırtına kürelerinin etrafından kavis çizerek geçiyor!|Congrats! The entire 3D fleet curves smoothly around both red storm domes with 0 collisions!"
              : "Adada 2 kırmızı fırtına bölgesi var! Fırtına sensörünü aç ve kaçınma yarıçapını 1.30+ yap!|2 red storms hit the island! Enable the storm sensor and raise avoidance radius to 1.30+!"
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
              W.jsxs("div", { className: "rlStatCard", children: [W.jsx("small", { children: G("Fırtına çarpışması|Storm hits") }), W.jsx("strong", { children: String(ev.collisions) }), W.jsx("span", { children: ev.collisions === 0 ? G("Güvenli!|Safe!") : G("Tehlikeli!|Unsafe!") })] }),
              W.jsxs("div", { className: "rlStatCard", children: [W.jsx("small", { children: G("Filo güvenliği|Fleet safety") }), W.jsx("strong", { children: "%" + ev.safetyPct }), W.jsx("span", { children: G("Hedef: %98|Goal: 98%") })] })
            ]
          }),
          gf(s, 1) && W.jsxs("button", { type: "button", className: "wide accent", onClick: () => go(2), children: [G("Sonraki: Kurtarma görevi|Next: Rescue mission"), W.jsx(F, {})] })
        ]
      })
    ]
  });
}

function swarmRescueTab({ s, u, go }) {
  let SW = window.__KODERA_SWARM__;
  let [mask, setMask] = x.useState([0, 0, 0, 0]);
  let [launching, setLaunching] = x.useState(!1);
  let [expanded, setExpanded] = x.useState(!1);

  let doneCnt = mask.filter(Boolean).length;

  function launchRescue() {
    if (launching) return;
    setLaunching(!0);
    setMask([0, 0, 0, 0]);
    [0, 1, 2, 3].forEach((idx, step) => {
      setTimeout(() => {
        setMask(prev => {
          let n = prev.slice();
          n[idx] = 1;
          return n;
        });
        if (step === 3) {
          setLaunching(!1);
          u({ rescued: !0, marks: { ...s.marks, 2: !0 } }, "swarmRescue", null, "4/4");
        }
      }, (step + 1) * 320);
    });
  }

  return W.jsxs("div", {
    className: "nnMainGrid" + (expanded ? " expanded" : ""),
    children: [
      W.jsxs("section", {
        className: "panel socFlow",
        children: [
          W.jsx(swarm3DStage, {
            droneCount: 12,
            showStorms: !0,
            avoidStorms: !0,
            avoidRadius: 1.4,
            rescuedMask: mask,
            expanded: expanded,
            onToggleExpand: () => setExpanded(v => !v),
            badgeText: G("Kurtarılan|Rescued") + ": " + doneCnt + "/4",
            storyText:
              doneCnt === 4
                ? "4/4 Görev Başarılı! 12'li Koda drone filosu tüm acil bölgelere eşzamanlı ulaşıp ışıkları zümrüt yeşiline çevirdi!|4/4 Mission Success! The 12-drone fleet reached every distress beacon simultaneously!"
                : "Adada 4 acil sinyal ışığı yanıyor! 'Kurtarma Filosunu Gönder!' düğmesine bas ve 3B iş birliğini izle!|4 distress beacons are glowing on the island! Press 'Launch Rescue Fleet!' to watch cooperative 3D rescue!"
          }),
          W.jsxs("button", {
            type: "button",
            className: "accent",
            disabled: launching,
            onClick: launchRescue,
            children: [W.jsx(ba, {}), G("Kurtarma Filosunu Gönder!|Launch Rescue Fleet!")]
          })
        ]
      }),
      W.jsxs("aside", {
        className: "panel socFlow",
        children: [
          W.jsx("h3", { children: G("4 Acil Kurtarma Bölgesi|4 Distress Beacons") }),
          W.jsx("div", {
            className: "nnDeltaList",
            children: SW.BEACONS.map((b, i) =>
              W.jsxs("div", { className: "nnDeltaRow", children: [W.jsx("span", { children: G(b.name) }), W.jsx("b", { className: mask[i] ? "pos" : "neg", children: mask[i] ? G("Kurtarıldı ✓|Rescued ✓") : G("Bekliyor...|Waiting...") })] }, b.id)
            )
          }),
          gf(s, 2) && W.jsxs("button", { type: "button", className: "wide accent", onClick: () => go(3), children: [G("Büyük Final: Kendi AI Sistemim|Grand Finale: My AI System"), W.jsx(F, {})] })
        ]
      })
    ]
  });
}

function swarmArchitectTab({ s, u, go }) {
  let SW = window.__KODERA_SWARM__;
  let [picks, setPicks] = x.useState({ sensor: "blind", brain: "flat", reward: "hack", ethics: "none" });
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
    if (ev.ready) patch.marks = { ...s.marks, 3: !0 };
    u(patch, "swarmCapstone", null, ev.total + "/100");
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
            avoidStorms: picks.sensor === "cam",
            avoidRadius: picks.sensor === "cam" ? 1.45 : 0.5,
            rescuedMask: tested && ev.ready ? [1, 1, 1, 1] : [0, 0, 0, 0],
            expanded: expanded,
            onToggleExpand: () => setExpanded(v => !v),
            badgeText: G("Sistem puanı|System score") + ": " + ev.total + "/100",
            storyText: tested && ev.ready
              ? "TEBRİKLER YAPAY ZEKÂ MUCİDİ! 12 haftanın 4 temel sütununu (Sensör + Beyin + Ödül + Etik) kusursuz birleştirdin!|CONGRATS AI INVENTOR! You united all 4 pillars of the 12-week academy (Sensors + Brain + Reward + Ethics)!"
              : "12 Haftalık Büyük Final! Sağdaki 4 sütundan en akıllı ve güvenli parçaları seç, sonra 'Sistemimi 3B Sına!'ya bas!|12-Week Grand Finale! Choose the smartest, safest parts across all 4 pillars and press 'Test My System in 3D!'!"
          })
        ]
      }),
      W.jsxs("aside", {
        className: "panel socFlow",
        children: [
          W.jsx("h3", { children: G("12 Haftalık Akıllı Sistem Tasarımı|12-Week AI System Builder") }),
          [
            ["sensor", "1. Duyular & Sensör|1. Sensors & Vision"],
            ["brain", "2. Öğrenme Beyni|2. AI Brain"],
            ["reward", "3. Ödül & Hedef Kuralı|3. Reward & Policy"],
            ["ethics", "4. Etik & Güvenlik Kalkanı|4. Ethics & Safety"]
          ].map(([key, title]) =>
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
                      W.jsx("button", { type: "button", className: picks[key] === opt.id ? "activeTab" : "", style: { fontSize: ".77rem", padding: "5px 9px" }, onClick: () => setPillar(key, opt.id), children: G(opt.label) }, opt.id)
                    )
                  })
                ]
              },
              key
            )
          ),
          W.jsxs("button", { type: "button", className: "accent wide", onClick: runTest, children: [W.jsx(ys, {}), G("Sistemimi 3B Sına!|Test My System in 3D!")] }),
          tested && W.jsx(q, { type: ev.ready ? "good" : "warn", children: ev.ready ? G("100/100 Mükemmel Sistem! Hem güçlü hem adil ve güvenli!|100/100 Masterpiece! Strong, fair and safe!") : G("Sistem puanı: " + ev.total + "/100. Eksik kalan sensör, beyin, ödül veya etik kalkanını güçlendir!|Score: " + ev.total + "/100. Upgrade any weak pillar above!") }),
          gf(s, 3) && W.jsxs("button", { type: "button", className: "wide", onClick: () => go(4), children: [G("Sonraki: Sürü boyutu|Next: Swarm size"), W.jsx(F, {})] })
        ]
      })
    ]
  });
}

function swarmScaleTab({ s, u }) {
  let [cnt, setCnt] = x.useState(2);
  let [tried, setTried] = x.useState(() => new Set([2]));
  let [expanded, setExpanded] = x.useState(!1);

  let scanSec = cnt === 2 ? 22 : cnt === 8 ? 7 : 4;

  function pickCount(n) {
    setCnt(n);
    let next = new Set(tried);
    next.add(n);
    setTried(next);
    let patch = { sizesTried: Math.max(s.sizesTried || 0, next.size) };
    if (next.size >= 3) patch.marks = { ...s.marks, 4: !0 };
    u(patch, "swarmScale", null, n + " drones");
  }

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
            badgeText: cnt + " drone · " + scanSec + " sn",
            storyText: cnt + " drone ile adanın tamamını taramak yaklaşık " + scanSec + " saniye sürüyor! 2, 8 ve 14 drone farkını dene.|With " + cnt + " drones, scanning the island takes ~" + scanSec + " seconds! Try 2, 8 and 14 drones."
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
              W.jsxs("div", { className: "rlStatCard", children: [W.jsx("small", { children: G("Ada tarama süresi|Island scan time") }), W.jsx("strong", { children: scanSec + " sn" }), W.jsx("span", { children: cnt >= 14 ? G("Çok hızlı!|Ultra fast!") : G("Daha fazla iş birliği|More teamwork") })] }),
              W.jsxs("div", { className: "rlStatCard", children: [W.jsx("small", { children: G("Denenen boyut|Sizes tested") }), W.jsx("strong", { children: tried.size + " / 3" }), W.jsx("span", { children: tried.size >= 3 ? G("Tamamlandı!|Done!") : G("3'ünü de dene|Try all 3") })] })
            ]
          })
        ]
      })
    ]
  });
}

function swarmDuelTab({ s, u }) {
  let [ran, setRan] = x.useState(!1);
  let [ans, setAns] = x.useState(-1);

  return W.jsxs("div", {
    className: "socFlow",
    children: [
      W.jsxs("div", {
        className: "panel line spread wrapLine",
        children: [
          W.jsx("b", { children: G("12. Hafta Final Yarışı: Tek Robot vs 10'lu İş Birlikçi Sürü!|Week 12 Finale Race: Solo Drone vs 10-Drone Swarm!") }),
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
              W.jsxs("div", { className: "line spread", children: [W.jsx("h3", { children: G("A · Tek Robot (1 Drone)|A · Solo (1 Drone)") }), W.jsx("span", { className: "tag warn", children: ran ? "18 sn · 1/4" : G("Hazır|Ready") })] }),
              W.jsx(swarm3DStage, { droneCount: 1, rescuedMask: ran ? [1, 0, 0, 0] : [0, 0, 0, 0], compact: !0, badgeText: G("Tek|Solo") })
            ]
          }),
          W.jsxs("section", {
            className: "panel socFlow",
            children: [
              W.jsxs("div", { className: "line spread", children: [W.jsx("h3", { children: G("B · 10'lu Sürü Zekâsı|B · 10-Drone Swarm") }), W.jsx("span", { className: "tag good", children: ran ? "4 sn · 4/4 ✓" : G("Hazır|Ready") })] }),
              W.jsx(swarm3DStage, { droneCount: 10, rescuedMask: ran ? [1, 1, 1, 1] : [0, 0, 0, 0], compact: !0, badgeText: G("Sürü|Swarm") })
            ]
          })
        ]
      }),
      ran &&
        W.jsxs("section", {
          className: "panel socFlow",
          children: [
            W.jsx("h3", { children: G("Mezuniyet sorusu|Graduation question") }),
            W.jsx("p", { children: G("Fırtınada bir drone arızalanırsa neden 10'lu sürü sistemi tek robota göre çok daha güvenilirdir?|If one drone fails during a storm, why is a 10-drone swarm far more reliable than a solo robot?") }),
            W.jsx("div", {
              className: "line wrapLine",
              children: [
                "Çünkü kalan 9 drone iş birliğiyle görevi kesintisiz tamamlayabilir (tek nokta arızası yok)!|Because the other 9 drones collaborate to finish the mission (no single point of failure)!",
                "Çünkü sürüde hiç sensör gerekmez.|Because swarms need no sensors.",
                "Çünkü tek robot hiç uçamaz.|Because a solo robot cannot fly."
              ].map((lbl, idx) =>
                W.jsx(
                  "button",
                  {
                    type: "button",
                    className: ans === idx ? (idx === 0 ? "accent" : "activeTab") : "",
                    onClick: () => {
                      setAns(idx);
                      if (idx === 0) u({ duelDone: !0, marks: { ...s.marks, 5: !0 } }, "swarmDuel", null, "correct");
                    },
                    children: G(lbl)
                  },
                  idx
                )
              )
            }),
            ans >= 0 && W.jsx(q, { type: ans === 0 ? "good" : "warn", children: ans === 0 ? G("Tebrikler! 12 Haftalık Yapay Zekâ Akademisi'nin büyük finalini başarıyla tamamladın!|Congratulations! You completed the 12-Week AI Academy Grand Finale!") : G("Sürü sisteminin sırrı görev paylaşımı ve arıza dayanıklılığıdır!|A swarm’s strength is teamwork and resilience against single failures!") })
          ]
        })
    ]
  });
}

function swarmScene({ s: e, u: t, k: n, go: r, openJournal: i }) {
  let Tab = [swarmBoidsTab, swarmAvoidTab, swarmRescueTab, swarmArchitectTab, swarmScaleTab, swarmDuelTab][n] || swarmBoidsTab;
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
      W.jsx(Tab, { s: e, u: t, go: r }, n),
      W.jsxs("div", {
        className: "line panel socialFooter",
        children: [
          W.jsx("span", { className: "socLogo", children: W.jsx(gc, {}) }),
          W.jsx("small", { className: "growFlex", children: G("Gerçek 3B Boids sürü fiziği ve 12 haftalık Yapay Zekâ Akademisi bitirme stüdyosu çevrim dışı çalışır.|Real 3D Boids flocking physics and the 12-week AI Academy capstone run offline.") }),
          W.jsxs("button", { type: "button", onClick: i, children: [W.jsx(z, {}), G("Gözlem yaz|Record an observation")] }),
          gf(e, n) && n < 5 && W.jsxs("button", { type: "button", className: "accent", onClick: () => r(n + 1), children: [G(af[11][n + 1]), W.jsx(F, {})] })
        ]
      })
    ]
  });
}
