/*
 * Kodera AI Lab — Phase 5D Student Growth Charts (34.6), 10 Mastery Badges (34.7)
 * & 11-Section End-of-Term Project Portfolio with A4 PDF Print (34.8)
 */

// Shared crisp SVG Line Chart (used by Student Growth Trends 34.6 & Teacher Class Analytics 33.9)
function P5LineChartSvg({ series, title }) {
  if (!Array.isArray(series) || series.length < 2) return null;
  let W_SVG = 520;
  let H_SVG = 165;
  let padL = 38;
  let padR = 18;
  let padT = 18;
  let padB = 34;
  let plotW = W_SVG - padL - padR;
  let plotH = H_SVG - padT - padB;
  let n = series.length;

  let pts = series.map((pt, idx) => {
    let xPos = padL + (n === 1 ? plotW / 2 : (idx / (n - 1)) * plotW);
    let yPos = padT + plotH * (1 - Math.max(0, Math.min(100, pt.pct)) / 100);
    return { ...pt, x: Math.round(xPos), y: Math.round(yPos) };
  });
  let poly = pts.map(p => p.x + "," + p.y).join(" ");

  return W.jsxs("svg", {
    viewBox: "0 0 " + W_SVG + " " + H_SVG,
    className: "p5PrintSvg",
    style: { maxHeight: "190px" },
    role: "img",
    "aria-label": G(title || "Zaman İçindeki Gelişim|Progress Over Time"),
    children: [
      [0, 50, 100].map((v, gi) => {
        let y = padT + plotH * (1 - v / 100);
        return W.jsxs("g", {
          children: [
            W.jsx("line", { x1: padL, y1: y, x2: W_SVG - padR, y2: y, stroke: "#d1d5db", strokeDasharray: "3 3", strokeWidth: 0.9 }),
            W.jsx("text", { x: padL - 6, y: y + 3, textAnchor: "end", fontSize: 9.5, fill: "#4b5563", children: v + "%" })
          ]
        }, gi);
      }),
      W.jsx("polyline", { fill: "none", stroke: "#2563eb", strokeWidth: 2.6, points: poly }),
      pts.map((p, pi) => {
        let showLbl = n <= 7 || pi === 0 || pi === n - 1 || pi % Math.ceil(n / 6) === 0;
        return W.jsxs("g", {
          children: [
            W.jsx("circle", { cx: p.x, cy: p.y, r: 4.2, fill: "#2563eb", stroke: "#ffffff", strokeWidth: 1.5 }),
            W.jsx("text", { x: p.x, y: p.y - 8, textAnchor: "middle", fontSize: 9.5, fontWeight: 700, fill: "#111827", children: p.pct + "%" }),
            showLbl && W.jsx("text", { x: p.x, y: padT + plotH + 16, textAnchor: "middle", fontSize: 8.5, fill: "#4b5563", children: p.date.slice(5) })
          ]
        }, pi);
      })
    ]
  });
}

// Grouped First vs. Latest SVG Bar Chart (34.6)
function P5FirstLastSvg({ items }) {
  if (!Array.isArray(items) || !items.length) return null;
  let W_SVG = 560;
  let H_SVG = 175;
  let padL = 38;
  let padR = 14;
  let padT = 22;
  let padB = 38;
  let plotW = W_SVG - padL - padR;
  let plotH = H_SVG - padT - padB;
  let slotW = plotW / items.length;
  let bw = Math.min(22, slotW * 0.34);

  return W.jsxs("svg", {
    viewBox: "0 0 " + W_SVG + " " + H_SVG,
    className: "p5PrintSvg",
    style: { maxHeight: "200px" },
    role: "img",
    "aria-label": G("İlk ve Son Deneme Karşılaştırma Grafiği|First vs. Latest Attempt Comparison Chart"),
    children: [
      W.jsx("rect", { x: padL, y: 4, width: 10, height: 10, rx: 2, fill: "#94a3b8" }),
      W.jsx("text", { x: padL + 14, y: 13, fontSize: 9.5, fill: "#334155", children: G("İlk Deneme|First Attempt") }),
      W.jsx("rect", { x: padL + 115, y: 4, width: 10, height: 10, rx: 2, fill: "#059669" }),
      W.jsx("text", { x: padL + 129, y: 13, fontSize: 9.5, fill: "#334155", children: G("Son Deneme|Latest Attempt") }),
      [0, 50, 100].map((v, gi) => {
        let y = padT + plotH * (1 - v / 100);
        return W.jsxs("g", {
          children: [
            W.jsx("line", { x1: padL, y1: y, x2: W_SVG - padR, y2: y, stroke: "#d1d5db", strokeDasharray: "3 3", strokeWidth: 0.8 }),
            W.jsx("text", { x: padL - 6, y: y + 3, textAnchor: "end", fontSize: 9, fill: "#4b5563", children: v + "%" })
          ]
        }, gi);
      }),
      items.map((it, idx) => {
        let cx = padL + slotW * (idx + 0.5);
        let h1 = Math.max(2, (Math.max(0, it.firstPct) / 100) * plotH);
        let h2 = Math.max(2, (Math.max(0, it.latestPct) / 100) * plotH);
        return W.jsxs("g", {
          children: [
            W.jsx("rect", { x: cx - bw - 2, y: padT + plotH - h1, width: bw, height: h1, rx: 3, fill: "#94a3b8" }),
            W.jsx("rect", { x: cx + 2, y: padT + plotH - h2, width: bw, height: h2, rx: 3, fill: "#059669" }),
            W.jsx("text", { x: cx, y: padT + plotH + 15, textAnchor: "middle", fontSize: 9, fill: "#1f2937", children: G(hz[it.labIdx] || "L" + (it.labIdx + 1)) })
          ]
        }, it.labIdx);
      })
    ]
  });
}

// ---------------------------------------------------------------------------
// 34.6 — First vs. Latest Comparable Attempts ("Gelişim Grafiğim")
// ---------------------------------------------------------------------------
function P5TrendsView({ user }) {
  let fl = p5ComputeFirstVsLatest(user);
  let comparableLabs = fl.perLab.filter(l => l.canCompare);

  return W.jsxs("div", {
    children: [
      W.jsxs("section", {
        className: "p5Card",
        children: [
          W.jsxs("div", {
            className: "p5HeadRow",
            children: [
              W.jsxs("div", {
                children: [
                  W.jsx("div", { className: "p5Eyebrow", children: G("Karşılaştırılabilir Ölçümler · İlk ve Son Deneme Farkı|Comparable Assessments · First vs. Latest Growth") }),
                  W.jsx("h2", { children: G("Öğrenme Sürecindeki Gelişimim|My Learning Growth Over Time") })
                ]
              })
            ]
          }),
          W.jsxs("div", {
            className: "p5Grid4",
            children: [
              W.jsxs("div", { className: "p5Stat", children: [W.jsx("small", { children: G("İlk Deneme Ortalaması|First Attempt") }), W.jsx("b", { children: fl.canCompare ? p5FmtPct(fl.firstPct) : "—" }), W.jsxs("span", { children: [fl.comparableCount, " ", G("karşılaştırılabilir soru|comparable items")] })] }),
              W.jsxs("div", { className: "p5Stat", children: [W.jsx("small", { children: G("Son Deneme Ortalaması|Latest Attempt") }), W.jsx("b", { children: fl.canCompare ? p5FmtPct(fl.latestPct) : "—" }), W.jsxs("span", { children: [fl.totalAttempts, " ", G("toplam deneme|total attempts")] })] }),
              W.jsxs("div", { className: "p5Stat", children: [W.jsx("small", { children: G("Yüzde Puan Değişimi|Change (pp)") }), W.jsx("b", { children: fl.canCompare ? (fl.deltaPp >= 0 ? "+" : "") + fl.deltaPp + " " + G("yp|pp") : G("Hesaplanamaz|N/A") }), W.jsx("span", { children: fl.canCompare ? G("Son − İlk farkı|Latest minus First") : G("En az 2 deneme gerekir|Requires ≥2 attempts") })] }),
              W.jsxs("div", { className: "p5Stat", children: [W.jsx("small", { children: G("En Yüksek Test Başarısı|Highest Recorded Score") }), W.jsx("b", { children: fl.highestPct != null ? p5FmtPct(fl.highestPct) : "—" }), W.jsxs("span", { children: [fl.singleAttemptCount, " ", G("tek denemelik soru|single-try items")] })] })
            ]
          }),
          !fl.canCompare
            ? W.jsxs("div", {
                className: "p5Empty",
                style: { marginTop: "14px" },
                children: [
                  W.jsx("h3", { children: fl.singleAttemptCount > 0 ? G("Tek deneme bulunduğu için gelişim henüz hesaplanamıyor.|Growth cannot yet be calculated from a single attempt.") : G("Henüz karşılaştırılabilir değerlendirme kaydı yok.|No comparable assessments recorded yet.") }),
                  W.jsx("p", { children: G("Yalnızca en az 2 kez yanıtlanan karşılaştırılabilir sorularda ilk ve son deneme farkı hesaplanır. Yanlışlarım sekmesinden tekrar testi çözdüğünde gerçek gelişim grafiğin burada otomatik oluşur.|First-vs-latest growth is calculated strictly on comparable questions attempted at least twice. Retry items in My Mistakes or a lab quick check to generate your growth chart.") })
                ]
              })
            : W.jsxs("div", {
                className: "p5Grid2",
                style: { marginTop: "14px" },
                children: [
                  W.jsxs("div", {
                    className: "p5AnsCell",
                    children: [
                      W.jsx("b", { children: G("Laboratuvarlara Göre İlk vs. Son Başarı|First vs. Latest Mastery by Lab") }),
                      W.jsx(P5FirstLastSvg, { items: comparableLabs })
                    ]
                  }),
                  W.jsxs("div", {
                    className: "p5AnsCell",
                    children: [
                      W.jsx("b", { children: G("Tarihlere Göre Başarı Eğrisi|Accuracy Trend by Date") }),
                      fl.series.length >= 2
                        ? W.jsx(P5LineChartSvg, { series: fl.series, title: "Tarihlere Göre Başarı|Accuracy by Date" })
                        : W.jsx("p", { style: { marginTop: "8px" }, children: G("Farklı günlerde denemeler yaptıkça zaman çizelgesi grafiği burada çizilir.|As you practice across multiple dates, your timeline curve will appear here.") })
                    ]
                  })
                ]
              })
        ]
      }),
      fl.perOutcome.length > 0 &&
        W.jsxs("section", {
          className: "p5Card",
          children: [
            W.jsx("h3", { style: { marginTop: 0 }, children: G("Kazanım Bazlı Gelişim (İlk → Son)|Outcome-Level Growth (First → Latest)") }),
            W.jsx("div", {
              className: "p5TableWrap",
              children: W.jsxs("table", {
                className: "p5Table",
                children: [
                  W.jsx("thead", {
                    children: W.jsxs("tr", {
                      children: [
                        W.jsx("th", { children: G("Kazanım|Outcome") }),
                        W.jsx("th", { children: G("Karşılaştırılabilir Soru|Comparable Items") }),
                        W.jsx("th", { children: G("İlk|First") }),
                        W.jsx("th", { children: G("Son|Latest") }),
                        W.jsx("th", { children: G("Değişim|Delta") })
                      ]
                    })
                  }),
                  W.jsx("tbody", {
                    children: fl.perOutcome.map(o =>
                      W.jsxs("tr", {
                        "data-outcome": o.id,
                        children: [
                          W.jsx("td", { children: G(o.text) }),
                          W.jsx("td", { children: o.comparableCount }),
                          W.jsx("td", { children: p5FmtPct(o.firstPct) }),
                          W.jsx("td", { children: p5FmtPct(o.latestPct) }),
                          W.jsx("td", {
                            children: W.jsx("span", {
                              className: "p5Chip " + (o.deltaPp > 0 ? "good" : o.deltaPp < 0 ? "warn" : "muted"),
                              children: (o.deltaPp >= 0 ? "+" : "") + o.deltaPp + " " + G("yp|pp")
                            })
                          })
                        ]
                      }, o.id)
                    )
                  })
                ]
              })
            })
          ]
        })
    ]
  });
}

// ---------------------------------------------------------------------------
// 34.7 — Original SVG Emblems + 10 Real-Learning Mastery Badges ("Rozetlerim")
// ---------------------------------------------------------------------------
function P5MasteryBadgeSvg({ icon, color, earned }) {
  let stroke = earned ? color : "#94a3b8";
  let bg = earned ? color : "#cbd5e1";
  let inner = {
    magnify: W.jsxs("g", { stroke: "#fff", strokeWidth: 2.6, fill: "none", strokeLinecap: "round", children: [W.jsx("circle", { cx: 26, cy: 25, r: 9 }), W.jsx("line", { x1: 33, y1: 32, x2: 40, y2: 39 })] }),
    flask: W.jsxs("g", { stroke: "#fff", strokeWidth: 2.4, fill: "none", strokeLinejoin: "round", children: [W.jsx("path", { d: "M24 15h8M26 15v8l-8 14a2 2 0 0 0 1.8 3h16.4a2 2 0 0 0 1.8-3l-8-14v-8" }), W.jsx("line", { x1: 21, y1: 32, x2: 35, y2: 32 })] }),
    shield: W.jsxs("g", { stroke: "#fff", strokeWidth: 2.4, fill: "none", strokeLinejoin: "round", children: [W.jsx("path", { d: "M28 14l11 4v9c0 7-4.5 11.5-11 14-6.5-2.5-11-7-11-14v-9z" }), W.jsx("path", { d: "M23 28l3.5 3.5L34 24" })] }),
    cpu: W.jsxs("g", { stroke: "#fff", strokeWidth: 2.2, fill: "none", children: [W.jsx("rect", { x: 20, y: 20, width: 16, height: 16, rx: 3 }), W.jsx("path", { d: "M24 15v5M32 15v5M24 36v5M32 36v5M15 24h5M15 32h5M36 24h5M36 32h5" })] }),
    check: W.jsxs("g", { stroke: "#fff", strokeWidth: 2.6, fill: "none", strokeLinecap: "round", strokeLinejoin: "round", children: [W.jsx("rect", { x: 17, y: 15, width: 22, height: 26, rx: 3 }), W.jsx("path", { d: "M22 28l4 4 8-9" })] }),
    scale: W.jsxs("g", { stroke: "#fff", strokeWidth: 2.2, fill: "none", strokeLinecap: "round", children: [W.jsx("line", { x1: 28, y1: 15, x2: 28, y2: 39 }), W.jsx("line", { x1: 17, y1: 21, x2: 39, y2: 21 }), W.jsx("path", { d: "M17 21l-4 9h8zM39 21l-4 9h8z" }), W.jsx("line", { x1: 22, y1: 39, x2: 34, y2: 39 })] }),
    compass: W.jsxs("g", { stroke: "#fff", strokeWidth: 2.2, fill: "none", children: [W.jsx("circle", { cx: 28, cy: 28, r: 12 }), W.jsx("polygon", { points: "28,20 32,28 28,36 24,28", fill: "#fff" })] }),
    wrench: W.jsx("path", { d: "M35 19a6 6 0 0 1-7.8 7.8L20 34a2.2 2.2 0 1 1-3-3l7.2-7.2A6 6 0 0 1 32 16l-3 3 3 3z", stroke: "#fff", strokeWidth: 2.2, fill: "none", strokeLinejoin: "round" }),
    trend: W.jsxs("g", { stroke: "#fff", strokeWidth: 2.6, fill: "none", strokeLinecap: "round", strokeLinejoin: "round", children: [W.jsx("polyline", { points: "16,35 24,27 29,31 39,19" }), W.jsx("polyline", { points: "33,19 39,19 39,25" })] }),
    star: W.jsx("polygon", { points: "28,14 31.8,22.5 41,23.5 34,29.8 36,39 28,34.2 20,39 22,29.8 15,23.5 24.2,22.5", fill: "#fff" })
  }[icon] || W.jsx("circle", { cx: 28, cy: 28, r: 9, fill: "#fff" });

  return W.jsxs("svg", {
    viewBox: "0 0 56 56",
    width: 54,
    height: 54,
    "aria-hidden": "true",
    children: [
      W.jsx("circle", { cx: 28, cy: 28, r: 26, fill: bg, opacity: earned ? 0.16 : 0.2 }),
      W.jsx("circle", { cx: 28, cy: 28, r: 21, fill: bg, stroke: stroke, strokeWidth: 2 }),
      inner
    ]
  });
}

function P5MasteryBadgesView({ user, who, mode, store, onOpenClassic }) {
  let badges = p5EvaluateMasteryBadges(user, who, mode, store);
  let earnedCount = badges.filter(b => b.earned).length;

  return W.jsxs("div", {
    children: [
      W.jsxs("section", {
        className: "p5Card",
        children: [
          W.jsxs("div", {
            className: "p5HeadRow",
            children: [
              W.jsxs("div", {
                children: [
                  W.jsx("div", { className: "p5Eyebrow", children: G("Gerçek Öğrenme Kanıtına Dayalı Başarı Rozetleri|Evidence-Based Mastery Badges") }),
                  W.jsxs("h2", { children: [G("Başarı Rozetlerim|My Mastery Badges"), " · ", earnedCount, " / ", badges.length] })
                ]
              })
            ]
          }),
          W.jsx("p", {
            className: "smallTxt",
            style: { marginTop: 0, marginBottom: "14px" },
            children: G("Bu rozetler yalnızca bir sayfayı açarak veya aynı soruyu tekrarlayarak kazanılmaz; ölçülebilir kazanım başarısı, A/B deneyleri, uygulamalar ve gerçek gelişim gerektirir.|These badges cannot be earned by visiting pages or repeating one action; each requires measurable mastery, experiments, practicals, or verified growth.")
          }),
          W.jsx("div", {
            className: "p5BadgeGrid",
            children: badges.map(b =>
              W.jsxs("article", {
                className: "p5BadgeCard" + (b.earned ? " earned" : ""),
                children: [
                  W.jsxs("div", {
                    style: { display: "flex", alignItems: "center", gap: "12px" },
                    children: [
                      W.jsx(P5MasteryBadgeSvg, { icon: b.icon, color: b.color, earned: b.earned }),
                      W.jsxs("div", {
                        children: [
                          W.jsx("strong", { style: { fontSize: "0.95rem" }, children: G(b.name) }),
                          W.jsx("div", {
                            style: { marginTop: "3px" },
                            children: W.jsx("span", {
                              className: "p5Chip " + (b.earned ? "good" : "muted"),
                              children: b.earned ? G("Kazanıldı ✓|Earned ✓") + " · " + p5FmtDate(b.earnedAt) : p5FmtPct(b.pct)
                            })
                          })
                        ]
                      })
                    ]
                  }),
                  W.jsx("p", { style: { margin: 0, fontSize: "0.84rem", lineHeight: 1.45 }, children: G(b.desc) }),
                  W.jsxs("div", {
                    className: "p5AnsCell",
                    style: { padding: "7px 9px", fontSize: "0.78rem" },
                    children: [W.jsx("b", { children: G("Kazanma Koşulu|Criteria") }), G(b.rule)]
                  }),
                  W.jsx("div", { className: "p5Bar", children: W.jsx("i", { style: { width: b.pct + "%", background: b.earned ? "var(--success)" : b.color } }) }),
                  W.jsxs("small", { className: "smallTxt", children: [b.cur, " / ", b.target, " (", p5FmtPct(b.pct), ")"] })
                ]
              }, b.id)
            )
          })
        ]
      }),

      W.jsxs("section", {
        className: "p5Card",
        children: [
          W.jsxs("div", {
            className: "p5HeadRow",
            children: [
              W.jsxs("h3", { children: [G("Klasik Laboratuvar Rozetleri ve Sertifikalar|Classic Lab Badges & Certificates"), " (", fR(user), "/", lR.length, ")"] })
            ]
          }),
          W.jsx("div", {
            className: "badgesRack",
            children: lR.map((lbl, bi) => W.jsx(wR, { p: user, i: bi, onClick: () => onOpenClassic(bi) }, bi))
          })
        ]
      })
    ]
  });
}

// ---------------------------------------------------------------------------
// 34.8 — 11-Section End-of-Term Project Portfolio ("Portfolyom") + A4 Print
// ---------------------------------------------------------------------------
function p5CollectPortfolioData(user, who, mode, store, analytics, notebookEntries) {
  let glossary = window.__KODERA_P5_GLOSSARY__ || [];
  let learnedTerms = glossary.filter(c => store.glossary?.[c.id]?.status === "learned");
  let fl = p5ComputeFirstVsLatest(user);
  let masteryBadges = p5EvaluateMasteryBadges(user, who, mode, store);
  let earnedMastery = masteryBadges.filter(b => b.earned);
  let earnedClassic = lR.map((lbl, i) => ({ lbl, i, got: dR(user)[i]?.[0] === dR(user)[i]?.[1] })).filter(x => x.got);

  let topExperiments = notebookEntries
    .slice()
    .sort((a, b) => Number(b.goalMet) - Number(a.goalMet) || (b.date || 0) - (a.date || 0))
    .slice(0, 5);

  let selectedIds = new Set(store.portfolio?.selectedIds || []);
  let selectedWorks = notebookEntries.filter(e => selectedIds.has(e.id));

  // Teacher feedback synced from BOTH lab.note AND saved Phase 5B rubrics
  let teacherFeedback = [];
  for (let labIdx = 0; labIdx < 12; labIdx++) {
    let rub = typeof p5ReadRubricEntry === "function" ? p5ReadRubricEntry(user.group, who, labIdx) : null;
    let rubCalc = rub && Object.keys(rub.scores || {}).length && typeof p5ScoreRubric === "function"
      ? p5ScoreRubric(window.__KODERA_P5_MATERIALS__?.[labIdx]?.rubric || [], rub.scores)
      : null;
    let noteTxt = String(user.labs?.[labIdx]?.note || "").trim();
    let fbTxt = (rub?.feedback || "").trim() || noteTxt;
    if (fbTxt || (rubCalc && rubCalc.ratedCount > 0)) {
      teacherFeedback.push({
        labIdx,
        text: fbTxt,
        rubricScore: rubCalc && rubCalc.ratedCount > 0 ? rubCalc.total + "/" + rubCalc.maxScore + " (" + p5FmtPct(rubCalc.pct100) + ")" : ""
      });
    }
  }

  let capLab = analytics.labs[11];
  let capP4 = p5ReadPhase4(who, mode, "swarm");
  let capReflect = String(user.labs?.[11]?.reflect || "").trim();
  let capReports = typeof k13Reports === "function" ? k13Reports(user.labs?.[11]) : [];

  return {
    learnedTerms,
    fl,
    earnedMastery,
    earnedClassic,
    topExperiments,
    selectedWorks,
    teacherFeedback,
    capstone: { lab: capLab, p4: capP4, reflect: capReflect, reports: capReports }
  };
}

function p5BuildPortfolioPrintPages(user, who, mode, store, analytics, notebookEntries) {
  let pdData = p5CollectPortfolioData(user, who, mode, store, analytics, notebookEntries);
  let completedLabs = analytics.labs.filter(l => l.coreDone > 0 || l.qAnswered > 0 || l.p3Done || l.p4Pass);
  let phase3Charts = notebookEntries.filter(e => Number.isFinite(e.valA) && Number.isFinite(e.valB)).slice(0, 3);

  let page1 = W.jsxs(
    P5PaperSheet,
    {
      title: "Dönem Sonu Yapay Zekâ Proje Portfolyosu|End-of-Term AI Project Portfolio",
      sub: who + " · " + user.group + " · " + G("12 Haftalık Akademi · Sayfa 1|12-Week Academy · Page 1"),
      labIdx: 11,
      pageNum: 1,
      totalPages: 2,
      children: [
        W.jsx("h2", { children: G("1. Öğrenci Profili|1. Student Profile") }),
        W.jsxs("div", {
          className: "p5PaperBox",
          children: [
            W.jsxs("p", { children: [W.jsx("b", { children: G("Öğrenci|Student") + ": " }), who, " · ", W.jsx("b", { children: G("Sınıf|Class") + ": " }), user.group, " · ", W.jsx("b", { children: "XP: " }), analytics.totalXp, " · ", W.jsx("b", { children: G("Ana görev|Core") + ": " }), analytics.totalCore, "/48 · ", W.jsx("b", { children: G("Ek|Extra") + ": " }), analytics.totalExtra, "/24 · ", W.jsx("b", { children: G("Ağırlıklı ilerleme|Weighted progress") + ": " }), p5FmtPct(analytics.completionPct), " · ", W.jsx("b", { children: G("Ölçülen Başarı|Mastery") + ": " }), analytics.masteryPct == null ? "—" : p5FmtPct(analytics.masteryPct)] })
          ]
        }),
        W.jsx("h2", { children: G("2. Tamamlanan Laboratuvarlar|2. Completed Laboratories") }),
        W.jsxs("table", {
          className: "p5PaperTable",
          children: [
            W.jsx("thead", { children: W.jsxs("tr", { children: [W.jsx("th", { children: G("Laboratuvar|Lab") }), W.jsx("th", { children: G("İlerleme|Progress") }), W.jsx("th", { children: G("Başarı|Mastery") }), W.jsx("th", { children: G("Görev|Missions") }), W.jsx("th", { children: G("Deney / Uyg.|P3 / P4") })] }) }),
            W.jsx("tbody", {
              children: (completedLabs.length ? completedLabs : analytics.labs.slice(0, 4)).map(lb =>
                W.jsxs("tr", {
                  children: [
                    W.jsx("td", { children: G(pf[lb.labIdx][0]) }),
                    W.jsx("td", { children: p5FmtPct(lb.completionPct) }),
                    W.jsx("td", { children: lb.masteryPct == null ? "—" : p5FmtPct(lb.masteryPct) }),
                    W.jsxs("td", { children: [lb.coreDone, "/4 + ", lb.extraDone, "/2"] }),
                    W.jsxs("td", { children: [lb.p3Done ? "✓" : "—", " / ", lb.p4Pass ? "✓" : "—"] })
                  ]
                }, lb.labIdx)
              )
            })
          ]
        }),
        W.jsx("h2", { children: G("3. Öğrenilen Kavramlar|3. Learned Concepts") }),
        W.jsx("p", { children: pdData.learnedTerms.length ? pdData.learnedTerms.map(t => (U.settings.lang ? t.en : t.tr)).join(" · ") : G("Sözlükten henüz kavram işaretlenmedi.|No glossary concepts marked as learned yet.") }),
        W.jsx("h2", { children: G("4. En Başarılı Deneyler & 5. Seçilen Çalışmalar|4. Top Experiments & 5. Selected Works") }),
        (pdData.selectedWorks.length ? pdData.selectedWorks : pdData.topExperiments).length
          ? W.jsx("ul", {
              style: { margin: "4px 0", paddingLeft: "18px" },
              children: (pdData.selectedWorks.length ? pdData.selectedWorks : pdData.topExperiments).slice(0, 5).map(w =>
                W.jsxs("li", { children: [W.jsx("b", { children: G(pf[w.labIdx]?.[0] || "") + " (" + G(w.sourceLabel) + "): " }), G(w.explanation), w.personalNote ? " — " + w.personalNote : ""] }, w.id)
              )
            })
          : W.jsx("p", { children: G("Henüz deney kaydı eklenmedi.|No experiments recorded yet.") })
      ]
    },
    "pf-1"
  );

  let page2 = W.jsxs(
    P5PaperSheet,
    {
      title: "Dönem Sonu Yapay Zekâ Proje Portfolyosu|End-of-Term AI Project Portfolio",
      sub: who + " · " + user.group + " · " + G("Sayfa 2|Page 2"),
      labIdx: 11,
      pageNum: 2,
      totalPages: 2,
      children: [
        W.jsx("h2", { children: G("6. Deney Sonuçları ve Grafikler|6. Experiment Results & Charts") }),
        phase3Charts.length
          ? phase3Charts.map(en =>
              W.jsxs("div", {
                className: "p5PaperBox",
                children: [
                  W.jsxs("p", { children: [W.jsx("b", { children: G(pf[en.labIdx][0]) }), " · ", en.settingsSummary] }),
                  W.jsx(P5MiniABChart, { valA: en.valA, valB: en.valB, maxVal: en.maxVal, metric: en.metric })
                ]
              }, en.id)
            )
          : W.jsx("p", { children: G("Aşama 3 kontrollü A/B deneyleri tamamlandıkça karşılaştırma grafikleri burada yer alır.|A/B comparison charts appear here once Phase 3 trails are completed.") }),
        W.jsx("h2", { children: G("7. Öğrenme Sürecindeki Gelişim & 8. Kazanılan Rozetler|7. Learning Growth & 8. Earned Badges") }),
        W.jsx("p", {
          children: pdData.fl.canCompare
            ? G("İlk deneme|First") + ": " + p5FmtPct(pdData.fl.firstPct) + " → " + G("Son deneme|Latest") + ": " + p5FmtPct(pdData.fl.latestPct) + " (" + (pdData.fl.deltaPp >= 0 ? "+" : "") + pdData.fl.deltaPp + " " + G("yp|pp") + ", " + pdData.fl.comparableCount + " " + G("soru|items") + ")"
            : G("Henüz en az 2 denemeli karşılaştırılabilir ölçüm yok.|No multi-attempt comparable assessments yet.")
        }),
        W.jsxs("p", {
          children: [
            W.jsx("b", { children: G("Rozetler|Badges") + ": " }),
            [...pdData.earnedMastery.map(b => G(b.name)), ...pdData.earnedClassic.map(b => G(b.lbl))].join(" · ") || G("Henüz rozet kazanılmadı.|No badges earned yet.")
          ]
        }),
        W.jsx("h2", { children: G("9. Öğrenci Öz Değerlendirmesi|9. Student Self-Reflection") }),
        W.jsxs("div", {
          className: "p5PaperBox",
          children: [
            W.jsx("p", { children: store.portfolio?.reflection || G("Öğrenci öz değerlendirmesi henüz yazılmadı.|No self-reflection written yet.") }),
            store.portfolio?.goal && W.jsxs("p", { style: { marginTop: "4px" }, children: [W.jsx("b", { children: G("Gelecek Hedefim|Next Goal") + ": " }), store.portfolio.goal] })
          ]
        }),
        W.jsx("h2", { children: G("10. Öğretmen Geri Bildirimi|10. Teacher Feedback") }),
        pdData.teacherFeedback.length
          ? W.jsx("ul", {
              style: { margin: "4px 0", paddingLeft: "18px" },
              children: pdData.teacherFeedback.map(tf =>
                W.jsxs("li", { children: [W.jsx("b", { children: G(pf[tf.labIdx][0]) + (tf.rubricScore ? " (" + tf.rubricScore + ")" : "") + ": " }), tf.text || "—"] }, tf.labIdx)
              )
            })
          : W.jsx("p", { children: G("Henüz öğretmen rubrik veya not geri bildirimi eklenmedi.|No teacher rubric or note feedback recorded yet.") }),
        W.jsx("h2", { children: G("11. Dönem Sonu Akıllı Sistem Mucidi Projesi|11. Capstone Smart System Inventor Project") }),
        W.jsxs("div", {
          className: "p5PaperBox",
          children: [
            W.jsxs("p", {
              children: [
                W.jsx("b", { children: G("Görevler|Missions") + ": " }), pdData.capstone.lab.coreDone, "/4 + ", pdData.capstone.lab.extraDone, "/2 · ",
                W.jsx("b", { children: G("Test Başarısı|Quiz Mastery") + ": " }), pdData.capstone.lab.masteryPct == null ? "—" : p5FmtPct(pdData.capstone.lab.masteryPct), " · ",
                W.jsx("b", { children: G("Kurtarma Uygulaması (Aşama 4)|Rescue Practical (P4)") + ": " }), pdData.capstone.p4.pass ? G("Başarılı ✓|Passed ✓") : G("Henüz tamamlanmadı|Not yet passed")
              ]
            }),
            pdData.capstone.reports.length > 0 &&
              pdData.capstone.reports.map(([t, d]) => {
                let chosen = d.choice === 1 ? d.second : d.first;
                return W.jsxs("p", {
                  style: { marginTop: "4px" },
                  children: [
                    W.jsx("b", { children: G(t.title) + ": " }),
                    "AB"[d.choice], " · ", k13Rule(t, chosen), " (", k13Score(t, chosen), ") · ", G(t.choices[d.guard])
                  ]
                }, t.id);
              }),
            pdData.capstone.reflect && W.jsxs("p", { style: { marginTop: "4px" }, children: [W.jsx("b", { children: G("Proje Özeti|Project Reflection") + ": " }), pdData.capstone.reflect] })
          ]
        })
      ]
    },
    "pf-2"
  );

  return k13Append(user,[page1, page2]);
}

function P5PortfolioView({ user, who, mode, store, updateStore, analytics, notebookEntries, openP5Print, notify }) {
  let pdData = p5CollectPortfolioData(user, who, mode, store, analytics, notebookEntries);
  let [reflection, setReflection] = x.useState(store.portfolio?.reflection || "");
  let [goal, setGoal] = x.useState(store.portfolio?.goal || "");

  x.useEffect(() => {
    setReflection(store.portfolio?.reflection || "");
    setGoal(store.portfolio?.goal || "");
  }, [who, mode]);

  let selectedSet = new Set(store.portfolio?.selectedIds || []);

  function togglePick(entryId) {
    let next = new Set(selectedSet);
    if (next.has(entryId)) next.delete(entryId);
    else next.add(entryId);
    updateStore({ ...store, portfolio: { ...store.portfolio, selectedIds: Array.from(next) } });
  }

  function saveReflection() {
    updateStore({
      ...store,
      portfolio: {
        ...store.portfolio,
        reflection: p5SafeText(reflection, 800),
        goal: p5SafeText(goal, 300)
      }
    });
    notify(G("Portfolyo öz değerlendirmesi kaydedildi.|Portfolio self-reflection saved."));
  }

  let phase3Charts = notebookEntries.filter(e => Number.isFinite(e.valA) && Number.isFinite(e.valB)).slice(0, 4);

  return W.jsxs("div", {
    children: [
      W.jsx(K13Shelf,{user,openP5Print}),
      W.jsxs("section", {
        className: "p5Card",
        children: [
          W.jsxs("div", {
            className: "p5HeadRow",
            children: [
              W.jsxs("div", {
                children: [
                  W.jsx("div", { className: "p5Eyebrow", children: G("11 Bölümlü Kişisel Dijital Portfolyo · Gerçek Kayıtlardan Oluşturulur|11-Section Personal Digital Portfolio · Auto-Built from Real Work") }),
                  W.jsx("h2", { children: G("Dönem Sonu Proje Portfolyom|My End-of-Term Project Portfolio") })
                ]
              }),
              W.jsxs("div", {
                className: "p5Actions",
                children: [
                  W.jsxs("button", {
                    type: "button",
                    className: "p5Btn primary",
                    onClick: () =>
                      openP5Print({
                        title: "Dönem Sonu Proje Portfolyosu|End-of-Term Project Portfolio",
                        docName: "Kodera-Portfolyo-" + ed(who),
                        pages: p5BuildPortfolioPrintPages(user, who, mode, store, analytics, notebookEntries)
                      }),
                    children: [W.jsx(wa, {}), G("Portfolyoyu Yazdır / PDF (A4)|Print / PDF Portfolio (A4)")]
                  })
                ]
              })
            ]
          }),

          // 1. Öğrenci Profili
          W.jsx("h3", { children: G("1. Öğrenci Profili|1. Student Profile") }),
          W.jsxs("div", {
            className: "p5Grid4",
            children: [
              W.jsxs("div", { className: "p5Stat", children: [W.jsx("small", { children: G("Öğrenci & Sınıf|Student & Class") }), W.jsx("b", { style: { fontSize: "1.1rem" }, children: who }), W.jsx("span", { children: user.group })] }),
              W.jsxs("div", { className: "p5Stat", children: [W.jsx("small", { children: G("Ağırlıklı İlerleme & XP|Weighted Progress & XP") }), W.jsx("b", { children: p5FmtPct(analytics.completionPct) }), W.jsxs("span", { children: [analytics.totalCore, "/48 ", G("ana|core"), " · ", analytics.totalExtra, "/24 ", G("ek|extra"), " · ", analytics.totalXp, " XP"] })] }),
              W.jsxs("div", { className: "p5Stat", children: [W.jsx("small", { children: G("Ölçülen Başarı|Assessed Mastery") }), W.jsx("b", { children: analytics.masteryPct == null ? "—" : p5FmtPct(analytics.masteryPct) }), W.jsxs("span", { children: [analytics.strongOutcomes.length, "/48 ", G("güçlü kazanım|strong outcomes")] })] }),
              W.jsxs("div", { className: "p5Stat", children: [W.jsx("small", { children: G("Seçili Çalışmalar|Curated Works") }), W.jsx("b", { children: selectedSet.size }), W.jsxs("span", { children: [notebookEntries.length, " ", G("toplam kayıt içinden|of total records")] })] })
            ]
          })
        ]
      }),

      // 2. Tamamlanan Laboratuvarlar & 3. Öğrenilen Kavramlar
      W.jsxs("section", {
        className: "p5Card",
        children: [
          W.jsx("h3", { style: { marginTop: 0 }, children: G("2. Tamamlanan Laboratuvarlar|2. Completed Laboratories") }),
          W.jsx("div", {
            className: "p5TableWrap",
            children: W.jsxs("table", {
              className: "p5Table",
              children: [
                W.jsx("thead", { children: W.jsxs("tr", { children: [W.jsx("th", { children: G("Laboratuvar|Lab") }), W.jsx("th", { children: G("İlerleme|Progress") }), W.jsx("th", { children: G("Başarı|Mastery") }), W.jsx("th", { children: G("Görevler|Missions") }), W.jsx("th", { children: G("Aşama 3 / 4|P3 / P4") })] }) }),
                W.jsx("tbody", {
                  children: analytics.labs.map(lb =>
                    W.jsxs("tr", {
                      children: [
                        W.jsx("td", { children: W.jsx("b", { children: G(pf[lb.labIdx][0]) }) }),
                        W.jsx("td", { children: p5FmtPct(lb.completionPct) }),
                        W.jsx("td", { children: lb.masteryPct == null ? G("Ölçülmedi|Unassessed") : p5FmtPct(lb.masteryPct) }),
                        W.jsxs("td", { children: [lb.coreDone, "/4 + ", lb.extraDone, "/2"] }),
                        W.jsxs("td", { children: [lb.p3Done ? G("Rota ✓|Trail ✓") : "—", " · ", lb.p4Pass ? G("Uyg ✓|Prac ✓") : "—"] })
                      ]
                    }, lb.labIdx)
                  )
                })
              ]
            })
          }),
          W.jsx("h3", { style: { marginTop: "16px" }, children: G("3. Öğrenilen Kavramlar|3. Learned Concepts") + " (" + pdData.learnedTerms.length + "/96)" }),
          pdData.learnedTerms.length
            ? W.jsx("div", { className: "p5Chips", children: pdData.learnedTerms.map(t => W.jsx("span", { className: "p5Chip accent", children: U.settings.lang ? t.en : t.tr }, t.id)) })
            : W.jsx("p", { className: "smallTxt", children: G("Kavram Sözlüğüm sekmesinde 'Öğrendim' işaretlediğin kavramlar portfolyona otomatik eklenir.|Concepts you mark 'Learned' in the Glossary automatically appear here.") })
        ]
      }),

      // 4. En Başarılı Deneyler & 5. Öğrencinin Seçtiği Çalışmalar
      W.jsxs("section", {
        className: "p5Card",
        children: [
          W.jsxs("div", {
            className: "p5Grid2",
            children: [
              W.jsxs("div", {
                children: [
                  W.jsx("h3", { style: { marginTop: 0 }, children: G("4. En Başarılı Deneyler (Otomatik)|4. Top Experiments (Auto-Selected)") }),
                  pdData.topExperiments.length
                    ? pdData.topExperiments.map(en =>
                        W.jsxs("div", {
                          className: "p5AnsCell",
                          style: { marginBottom: "8px" },
                          children: [
                            W.jsx("b", { children: G(pf[en.labIdx][0]) + " · " + G(en.sourceLabel) }),
                            W.jsx("div", { children: G(en.explanation) })
                          ]
                        }, en.id)
                      )
                    : W.jsx("p", { className: "smallTxt", children: G("Henüz kayıtlı deney bulunmuyor.|No recorded experiments yet.") })
                ]
              }),
              W.jsxs("div", {
                children: [
                  W.jsx("h3", { style: { marginTop: 0 }, children: G("5. Öğrencinin Seçtiği Çalışmalar (Portfolyoya Ekle)|5. Student-Selected Works (Curate Portfolio)") }),
                  notebookEntries.length
                    ? notebookEntries.slice(0, 10).map(en => {
                        let picked = selectedSet.has(en.id);
                        return W.jsxs("label", {
                          className: "p5CheckRow" + (picked ? " checked" : ""),
                          style: { textDecoration: "none" },
                          children: [
                            W.jsx("input", { type: "checkbox", checked: picked, onChange: () => togglePick(en.id) }),
                            W.jsxs("span", {
                              style: { textDecoration: "none", color: "var(--ink)" },
                              children: [W.jsx("b", { children: G(pf[en.labIdx][0]) }), " · ", G(en.sourceLabel), " — ", G(en.explanation).slice(0, 90)]
                            })
                          ]
                        }, en.id);
                      })
                    : W.jsx("p", { className: "smallTxt", children: G("Deney yaptıkça portfolyonda sergilemek istediğin çalışmaları buradan seçebilirsin.|As you record experiments, check the ones you want to showcase in your portfolio.") })
                ]
              })
            ]
          })
        ]
      }),

      // 6. Grafikler, 7. Gelişim & 8. Rozetler
      W.jsxs("section", {
        className: "p5Card",
        children: [
          W.jsx("h3", { style: { marginTop: 0 }, children: G("6. Deney Sonuçları ve Grafikler|6. Experiment Results & Charts") }),
          phase3Charts.length
            ? W.jsx("div", {
                className: "p5Grid2",
                children: phase3Charts.map(en =>
                  W.jsxs("div", {
                    className: "p5AnsCell",
                    children: [
                      W.jsx("b", { children: G(pf[en.labIdx][0]) + " · " + en.settingsSummary }),
                      W.jsx(P5MiniABChart, { valA: en.valA, valB: en.valB, maxVal: en.maxVal, metric: en.metric })
                    ]
                  }, en.id)
                )
              })
            : W.jsx("p", { className: "smallTxt", children: G("Aşama 3 A/B deneyleri tamamlandıkça sonuç grafikleri burada otomatik görüntülenir.|Phase 3 A/B comparison charts appear automatically once completed.") }),
          W.jsxs("div", {
            className: "p5Grid2",
            style: { marginTop: "14px" },
            children: [
              W.jsxs("div", {
                className: "p5AnsCell",
                children: [
                  W.jsx("b", { children: G("7. Öğrenme Sürecindeki Gelişim|7. Learning Process Growth") }),
                  pdData.fl.canCompare
                    ? W.jsxs("p", { style: { margin: "4px 0 0" }, children: [G("İlk Deneme|First"), ": ", p5FmtPct(pdData.fl.firstPct), " → ", G("Son Deneme|Latest"), ": ", p5FmtPct(pdData.fl.latestPct), " (", (pdData.fl.deltaPp >= 0 ? "+" : ""), pdData.fl.deltaPp, " ", G("yp|pp"), " · ", pdData.fl.comparableCount, " ", G("karşılaştırılabilir soru|comparable items"), ")"] })
                    : W.jsx("p", { style: { margin: "4px 0 0" }, children: G("Tek deneme veya henüz karşılaştırılabilir tekrar olmadığı için gelişim farkı hesaplanmadı.|No multi-attempt comparable assessments yet to calculate growth.") })
                ]
              }),
              W.jsxs("div", {
                className: "p5AnsCell",
                children: [
                  W.jsx("b", { children: G("8. Kazanılan Rozetler|8. Earned Badges") }),
                  W.jsx("div", {
                    className: "p5Chips",
                    children: [
                      ...pdData.earnedMastery.map(b => W.jsx("span", { className: "p5Chip good", children: "★ " + G(b.name) }, b.id)),
                      ...pdData.earnedClassic.map(b => W.jsx("span", { className: "p5Chip accent", children: G(b.lbl) }, "cl-" + b.i))
                    ]
                  }),
                  !pdData.earnedMastery.length && !pdData.earnedClassic.length && W.jsx("p", { style: { margin: "4px 0 0" }, children: G("Henüz kazanılmış rozet yok.|No badges earned yet.") })
                ]
              })
            ]
          })
        ]
      }),

      // 9. Öz Değerlendirme, 10. Öğretmen Geri Bildirimi & 11. Akıllı Sistem Mucidi Final Projesi
      W.jsxs("section", {
        className: "p5Card",
        children: [
          W.jsxs("div", {
            className: "p5Grid2",
            children: [
              W.jsxs("div", {
                children: [
                  W.jsx("h3", { style: { marginTop: 0 }, children: G("9. Öğrenci Öz Değerlendirmesi|9. Student Self-Reflection") }),
                  W.jsx("textarea", {
                    className: "p5Textarea",
                    value: reflection,
                    maxLength: 800,
                    "aria-label": G("Öğrenci öz değerlendirmesi|Student self-reflection"),
                    onChange: ev => setReflection(ev.target.value),
                    placeholder: G("12 hafta boyunca seni en çok şaşırtan deney ne oldu? Yapay zekâya bakışın nasıl değişti?|What surprised you most across the 12 weeks? How did your understanding of AI change?")
                  }),
                  W.jsx("input", {
                    type: "text",
                    className: "p5Search",
                    style: { width: "100%", marginTop: "8px" },
                    value: goal,
                    maxLength: 300,
                    "aria-label": G("Bir sonraki öğrenme hedefim|My next learning goal"),
                    onChange: ev => setGoal(ev.target.value),
                    placeholder: G("Bir sonraki hedefim...|My next learning goal...")
                  }),
                  W.jsx("button", { type: "button", className: "p5Btn primary", style: { marginTop: "8px" }, onClick: saveReflection, children: G("Öz Değerlendirmeyi Kaydet|Save Self-Reflection") })
                ]
              }),
              W.jsxs("div", {
                children: [
                  W.jsx("h3", { style: { marginTop: 0 }, children: G("10. Öğretmen Geri Bildirimi|10. Teacher Feedback") }),
                  pdData.teacherFeedback.length
                    ? pdData.teacherFeedback.map(tf =>
                        W.jsxs("div", {
                          className: "p5AnsCell",
                          style: { marginBottom: "8px" },
                          children: [
                            W.jsx("b", { children: G(pf[tf.labIdx][0]) + (tf.rubricScore ? " · " + tf.rubricScore : "") }),
                            W.jsx("div", { children: tf.text || G("Rubrik puanı kaydedildi.|Rubric score recorded.") })
                          ]
                        }, tf.labIdx)
                      )
                    : W.jsx("p", { className: "smallTxt", children: G("Öğretmen panelinde rubrik puanı veya not eklendiğinde burada otomatik görünür.|Teacher rubric scores and notes added in the Teacher Panel appear here automatically.") }),

                  W.jsx("h3", { style: { marginTop: "14px" }, children: G("11. Dönem Sonu Akıllı Sistem Mucidi Projesi|11. Capstone Smart System Inventor Project") }),
                  W.jsxs("div", {
                    className: "p5AnsCell",
                    children: [
                      W.jsx("b", { children: G("Lab 12 · Sürü Zekâsı & Uçtan Uca Sistem Tasarımı|Lab 12 · Swarm AI & End-to-End System Design") }),
                      W.jsxs("p", {
                        style: { margin: "4px 0" },
                        children: [
                          G("Ana Görevler|Core Missions"), ": ", pdData.capstone.lab.coreDone, "/4 · ",
                          G("Ek Deney|Extras"), ": ", pdData.capstone.lab.extraDone, "/2 · ",
                          G("Test Başarısı|Quiz Mastery"), ": ", pdData.capstone.lab.masteryPct == null ? "—" : p5FmtPct(pdData.capstone.lab.masteryPct), " · ",
                          G("Kurtarma Uygulaması|Rescue Practical"), ": ", pdData.capstone.p4.pass ? G("Başarılı ✓|Passed ✓") : G("Bekliyor|Pending")
                        ]
                      }),
                      pdData.capstone.reports.length > 0 &&
                        pdData.capstone.reports.map(([t, d]) => {
                          let chosen = d.choice === 1 ? d.second : d.first;
                          return W.jsxs("p", {
                            style: { margin: "4px 0 0" },
                            children: [
                              W.jsx("b", { children: G(t.title) + ": " }),
                              "AB"[d.choice], " · ", k13Rule(t, chosen), " (", k13Score(t, chosen), ") · ", G(t.choices[d.guard])
                            ]
                          }, t.id);
                        }),
                      pdData.capstone.reflect && W.jsx("p", { style: { margin: "4px 0 0" }, children: pdData.capstone.reflect })
                    ]
                  })
                ]
              })
            ]
          })
        ]
      })
    ]
  });
}
