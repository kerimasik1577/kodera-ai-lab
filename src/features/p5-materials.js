/*
 * Kodera AI Lab — Phase 5B Printable Worksheets (33.6), Separate Answer Keys (33.7)
 * & Interactive 5×4 Analytic Performance Rubrics (33.8)
 */

const P5_RUBRIC_LEVELS = [
  { score: 1, label: "1 · Başlangıç|1 · Beginning" },
  { score: 2, label: "2 · Gelişiyor|2 · Developing" },
  { score: 3, label: "3 · Yeterli|3 · Proficient" },
  { score: 4, label: "4 · İleri|4 · Advanced" }
];

// Pure, deterministic rubric scoring engine (used by UI, 5D analytics, portfolio, and automated tests)
function p5ScoreRubric(criteria, scoresMap) {
  let maxPer = 4;
  let maxScore = (criteria?.length || 5) * maxPer;
  let total = 0;
  let ratedCount = 0;
  let breakdown = (criteria || []).map(c => {
    let raw = Number(scoresMap?.[c.id]);
    let valid = Number.isInteger(raw) && raw >= 1 && raw <= 4;
    let val = valid ? raw : 0;
    if (valid) {
      total += val;
      ratedCount++;
    }
    return {
      id: c.id,
      name: c.name,
      score: val,
      max: maxPer,
      pct: valid ? Math.round((val / maxPer) * 100) : 0,
      needsGrowth: valid && val <= 2
    };
  });
  let pct100 = maxScore > 0 ? Math.round((total / maxScore) * 100) : 0;
  let growthAreas = breakdown.filter(b => b.needsGrowth);
  let complete = ratedCount === (criteria?.length || 5) && ratedCount > 0;
  return { total, maxScore, pct100, ratedCount, complete, breakdown, growthAreas };
}

function p5ReadAllRubrics() {
  try {
    let raw = JSON.parse(localStorage.getItem("kodera.p5.rubrics.v1") || "{}");
    return raw && typeof raw === "object" ? raw : {};
  } catch {
    return {};
  }
}

function p5RubricKey(groupKey, studentName, labIdx) {
  return JSON.stringify([String(groupKey || ""), String(studentName || ""), Number(labIdx)]);
}

function p5ReadRubricEntry(groupKey, studentName, labIdx) {
  let all = p5ReadAllRubrics();
  let rec = all[p5RubricKey(groupKey, studentName, labIdx)];
  if (!rec || typeof rec !== "object") return { scores: {}, feedback: "", updatedAt: 0 };
  return {
    scores: rec.scores && typeof rec.scores === "object" ? rec.scores : {},
    feedback: typeof rec.feedback === "string" ? rec.feedback : "",
    updatedAt: Number(rec.updatedAt) || 0
  };
}

function p5SaveRubricEntry(groupKey, studentName, labIdx, entry) {
  try {
    let all = p5ReadAllRubrics();
    all[p5RubricKey(groupKey, studentName, labIdx)] = {
      group: String(groupKey || ""),
      student: String(studentName || ""),
      labIdx: Number(labIdx),
      scores: entry.scores || {},
      feedback: String(entry.feedback || "").slice(0, 800),
      updatedAt: Date.now()
    };
    localStorage.setItem("kodera.p5.rubrics.v1", JSON.stringify(all));
    return !0;
  } catch {
    return !1;
  }
}

// Ink-friendly B&W readable inline SVG bar chart for worksheets & print
function P5WorksheetChartSvg({ chart, monochrome = !1 }) {
  if (!chart || !Array.isArray(chart.bars) || !chart.bars.length) return null;
  let W_SVG = 460;
  let H_SVG = 132;
  let padL = 34;
  let padR = 16;
  let padT = 18;
  let padB = 30;
  let plotW = W_SVG - padL - padR;
  let plotH = H_SVG - padT - padB;
  let maxVal = Math.max(1, Number(chart.max) || Math.max(...chart.bars.map(b => b.val)));
  let n = chart.bars.length;
  let slotW = plotW / n;
  let barW = Math.min(64, slotW * 0.56);
  let fills = monochrome ? ["#374151", "#6b7280", "#111827", "#4b5563"] : ["#2563eb", "#0891b2", "#059669", "#7c3aed"];

  return W.jsxs("svg", {
    viewBox: "0 0 " + W_SVG + " " + H_SVG,
    className: "p5PrintSvg",
    role: "img",
    "aria-label": G(chart.title),
    children: [
      W.jsx("line", { x1: padL, y1: padT, x2: padL, y2: padT + plotH, stroke: "#374151", strokeWidth: 1.4 }),
      W.jsx("line", { x1: padL, y1: padT + plotH, x2: W_SVG - padR, y2: padT + plotH, stroke: "#374151", strokeWidth: 1.4 }),
      [0, 0.5, 1].map((frac, gi) => {
        let y = padT + plotH * (1 - frac);
        return W.jsxs("g", {
          children: [
            W.jsx("line", { x1: padL, y1: y, x2: W_SVG - padR, y2: y, stroke: "#d1d5db", strokeDasharray: "3 3", strokeWidth: 0.8 }),
            W.jsx("text", { x: padL - 5, y: y + 3, textAnchor: "end", fontSize: 9, fill: "#374151", children: Math.round(maxVal * frac) })
          ]
        }, gi);
      }),
      chart.bars.map((b, bi) => {
        let cx = padL + slotW * (bi + 0.5);
        let bh = Math.max(2, (Math.max(0, b.val) / maxVal) * plotH);
        let y = padT + plotH - bh;
        return W.jsxs("g", {
          children: [
            W.jsx("rect", {
              x: cx - barW / 2,
              y: y,
              width: barW,
              height: bh,
              rx: 3,
              fill: fills[bi % fills.length],
              stroke: "#111827",
              strokeWidth: monochrome ? 1 : 0.4
            }),
            W.jsx("text", { x: cx, y: y - 4, textAnchor: "middle", fontSize: 10, fontWeight: 700, fill: "#111827", children: b.val }),
            W.jsx("text", { x: cx, y: padT + plotH + 15, textAnchor: "middle", fontSize: 9.5, fill: "#1f2937", children: G(b.lbl) })
          ]
        }, bi);
      })
    ]
  });
}

function P5WriteArea({ lines = 3 }) {
  return W.jsx("div", {
    className: "p5WriteLines",
    "aria-hidden": "true",
    children: Array.from({ length: lines }, (_, i) => W.jsx("i", {}, i))
  });
}

// 33.6 — Strictly 2-page A4 Student Worksheet (NO teacher answer key content!)
function p5BuildWorksheetPrintPages(labIdx) {
  let mat = window.__KODERA_P5_MATERIALS__?.[labIdx];
  let tp = window.__KODERA_P5_TEACHER__?.[labIdx];
  if (!mat) return [];
  let ws = mat.worksheet;
  let wk = tp?.week || labIdx + 1;

  let page1 = W.jsxs(
    P5PaperSheet,
    {
      title: ws.title,
      sub: G("Hafta|Week") + " " + wk + " · " + G("Öğrenci Çalışma Kâğıdı · Sayfa 1|Student Worksheet · Page 1"),
      labIdx: labIdx,
      pageNum: 1,
      totalPages: 2,
      studentHeader: !0,
      children: [
        W.jsxs("div", {
          className: "p5PaperBox",
          children: [
            W.jsxs("p", { children: [W.jsx("b", { children: G("Öğrenme Hedefi|Learning Objective") + ": " }), G(ws.objective)] }),
            W.jsxs("p", { style: { marginTop: "4px" }, children: [W.jsx("b", { children: G("Günlük Hayat Problemi|Daily-Life Problem") + ": " }), G(ws.problem)] })
          ]
        }),
        W.jsx("h2", { children: G("1. Tahmin Et (Deneyden Önce)|1. Predict (Before Testing)") }),
        W.jsx("p", { children: G(ws.prediction) }),
        W.jsx(P5WriteArea, { lines: 3 }),
        W.jsx("h2", { children: G("2. Simülasyon Yönergeleri (Aşama 3 & Aşama 4)|2. Simulation Instructions (Phase 3 & Phase 4)") }),
        W.jsx("ol", { style: { margin: "4px 0 6px", paddingLeft: "18px" }, children: ws.steps.map((s, i) => W.jsx("li", { children: G(s) }, i)) }),
        W.jsx("h2", { children: G("3. Deney Sonuçlarını Kaydetme Tablosu|3. Experiment Results Table") }),
        W.jsxs("table", {
          className: "p5PaperTable",
          children: [
            W.jsx("thead", { children: W.jsx("tr", { children: ws.tableHeaders.map((h, i) => W.jsx("th", { children: G(h) }, i)) }) }),
            W.jsx("tbody", {
              children: ws.tableRows.map((rowLbl, ri) =>
                W.jsxs("tr", {
                  children: [
                    W.jsx("td", { children: W.jsx("b", { children: G(rowLbl) }) }),
                    ...ws.tableHeaders.slice(1).map((_, ci) => W.jsx("td", { style: { height: "26px" }, children: " " }, ci))
                  ]
                }, ri)
              )
            })
          ]
        }),
        W.jsx("h2", { children: G("4. A / B Karşılaştırması|4. A / B Comparison") }),
        W.jsx("p", { children: G(ws.abPrompt) }),
        W.jsx(P5WriteArea, { lines: 3 })
      ]
    },
    "ws-1"
  );

  let page2 = W.jsxs(
    P5PaperSheet,
    {
      title: ws.title,
      sub: G("Hafta|Week") + " " + wk + " · " + G("Öğrenci Çalışma Kâğıdı · Sayfa 2|Student Worksheet · Page 2"),
      labIdx: labIdx,
      pageNum: 2,
      totalPages: 2,
      children: [
        W.jsx("h2", { children: G("5. Grafik Yorumlama|5. Chart Interpretation") }),
        W.jsxs("div", {
          className: "p5PaperBox",
          children: [
            W.jsx("b", { children: G(ws.chart.title) }),
            W.jsx(P5WorksheetChartSvg, { chart: ws.chart, monochrome: !0 })
          ]
        }),
        W.jsx("p", { children: G(ws.chart.question) }),
        W.jsx(P5WriteArea, { lines: 3 }),
        W.jsx("h2", { children: G("6. Açık Uçlu Düşünme Soruları|6. Open-Ended Thinking Questions") }),
        ws.openQuestions.map((oq, oi) =>
          W.jsxs("div", {
            style: { marginBottom: "6px" },
            children: [
              W.jsxs("p", { children: [W.jsx("b", { children: String.fromCharCode(97 + oi) + ") " }), G(oq)] }),
              W.jsx(P5WriteArea, { lines: 2 })
            ]
          }, oi)
        ),
        W.jsx("h2", { children: G("7. Gerçek Hayat Uygulaması|7. Real-World Transfer") }),
        W.jsx("p", { children: G(ws.transfer) }),
        W.jsx(P5WriteArea, { lines: 3 }),
        W.jsx("h2", { children: G("8. Öz Değerlendirme|8. Self-Assessment") }),
        W.jsxs("table", {
          className: "p5PaperTable",
          children: [
            W.jsx("thead", {
              children: W.jsxs("tr", {
                children: [
                  W.jsx("th", { children: G("Kazanım İfadesi|Learning Statement") }),
                  W.jsx("th", { style: { width: "12%", textAlign: "center" }, children: G("Evet|Yes") }),
                  W.jsx("th", { style: { width: "14%", textAlign: "center" }, children: G("Kısmen|Partly") }),
                  W.jsx("th", { style: { width: "14%", textAlign: "center" }, children: G("Tekrar|Review") })
                ]
              })
            }),
            W.jsx("tbody", {
              children: ws.selfChecks.map((sc, si) =>
                W.jsxs("tr", {
                  children: [
                    W.jsx("td", { children: G(sc) }),
                    W.jsx("td", { style: { textAlign: "center" }, children: "☐" }),
                    W.jsx("td", { style: { textAlign: "center" }, children: "☐" }),
                    W.jsx("td", { style: { textAlign: "center" }, children: "☐" })
                  ]
                }, si)
              )
            })
          ]
        }),
        W.jsx("h2", { children: G("9. Çıkış Bileti|9. Exit Ticket") }),
        W.jsxs("div", {
          className: "p5PaperBox",
          children: [W.jsx("p", { children: G(ws.exitTicket) }), W.jsx(P5WriteArea, { lines: 2 })]
        })
      ]
    },
    "ws-2"
  );

  return [page1, page2];
}

// 33.7 — Separate Teacher Answer Key A4 Print Pages (Strictly isolated from student sheets)
function p5BuildAnswerKeyPrintPages(labIdx) {
  let mat = window.__KODERA_P5_MATERIALS__?.[labIdx];
  let tp = window.__KODERA_P5_TEACHER__?.[labIdx];
  if (!mat) return [];
  let ak = mat.answerKey;
  let ws = mat.worksheet;
  let wk = tp?.week || labIdx + 1;

  let page1 = W.jsxs(
    P5PaperSheet,
    {
      title: "Cevap Anahtarı · " + G(pf[labIdx][0]) + "|Answer Key · " + G(pf[labIdx][0]),
      sub: G("Hafta|Week") + " " + wk + " · " + G("Yalnızca Öğretmen Kopyası|Teacher Copy Only"),
      labIdx: labIdx,
      pageNum: 1,
      totalPages: 1,
      children: [
        W.jsx("div", { className: "p5KeyBanner", children: G("ÖĞRETMEN CEVAP ANAHTARI — ÖĞRENCİ ÇIKTISINDAN AYRI TUTUNUZ|TEACHER ANSWER KEY — KEEP SEPARATE FROM STUDENT WORKSHEETS") }),
        W.jsx("h2", { children: G("Beklenen Deney Tablosu ve Hesaplamalar|Expected Experiment Table & Calculations") }),
        W.jsxs("table", {
          className: "p5PaperTable",
          children: [
            W.jsx("thead", {
              children: W.jsxs("tr", {
                children: [W.jsx("th", { style: { width: "42%" }, children: G("Deney / Ayar|Trial / Setting") }), W.jsx("th", { children: G("Doğrulanmış Beklenen Sonuç|Verified Expected Result") })]
              })
            }),
            W.jsx("tbody", {
              children: ak.expectedTable.map(([k, v], i) =>
                W.jsxs("tr", { children: [W.jsx("td", { children: W.jsx("b", { children: G(k) }) }), W.jsx("td", { children: G(v) })] }, i)
              )
            })
          ]
        }),
        W.jsxs("div", { className: "p5PaperBox", children: [W.jsx("b", { children: G("Simülasyon Hesaplama Açıklaması|Simulation Calculation Walkthrough") + ": " }), G(ak.calculations)] }),
        W.jsx("h2", { children: G("A/B Karşılaştırması ve Grafik Yorumu Cevapları|A/B & Chart Answers") }),
        W.jsxs("p", { children: [W.jsx("b", { children: G("A/B Yanıtı|A/B Answer") + ": " }), G(ak.abAnswer)] }),
        W.jsxs("p", { children: [W.jsx("b", { children: G("Grafik Yanıtı|Chart Answer") + ": " }), G(ak.chartAnswer)] }),
        W.jsx("h2", { children: G("Açık Uçlu Sorular ve Transfer Örnek Cevapları|Open-Ended & Transfer Sample Answers") }),
        ak.openAnswers.map((ans, idx) =>
          W.jsxs("p", { children: [W.jsx("b", { children: String.fromCharCode(97 + idx) + ") " + G(ws.openQuestions[idx]) + " → " }), G(ans)] }, idx)
        ),
        W.jsxs("p", { children: [W.jsx("b", { children: G("Gerçek Hayat Transferi|Transfer") + ": " }), G(ak.transferAnswer)] }),
        W.jsx("h2", { children: G("Kabul Edilebilir Alternatifler ve Kısmi Puanlama|Acceptable Alternatives & Partial Credit") }),
        W.jsx("ul", { style: { margin: "4px 0", paddingLeft: "18px" }, children: ak.alternatives.map((a, i) => W.jsx("li", { children: G(a) }, i)) }),
        W.jsxs("div", { className: "p5PaperBox", children: [W.jsx("b", { children: G("Kısmi Puanlama Önerisi|Partial Credit Guidance") + ": " }), G(ak.partialCredit)] })
      ]
    },
    "ak-1"
  );

  return [page1];
}

// 33.8 — Printable A4 Analytic Rubric (Blank OR Scored Student Copy)
function p5BuildRubricPrintPages(labIdx, studentName, savedRec) {
  let mat = window.__KODERA_P5_MATERIALS__?.[labIdx];
  if (!mat) return [];
  let criteria = mat.rubric;
  let calc = savedRec ? p5ScoreRubric(criteria, savedRec.scores) : null;

  let page1 = W.jsxs(
    P5PaperSheet,
    {
      title: "Performans Rubriği · " + G(pf[labIdx][0]) + "|Performance Rubric · " + G(pf[labIdx][0]),
      sub: studentName ? studentName + (calc ? " · " + calc.total + "/" + calc.maxScore + " (%" + calc.pct100 + ")" : "") : G("Boş Analitik Rubrik · 5 Ölçüt × 4 Düzey|Blank Analytic Rubric · 5 Criteria × 4 Levels"),
      labIdx: labIdx,
      pageNum: 1,
      totalPages: 1,
      studentHeader: !studentName,
      children: [
        studentName &&
          calc &&
          W.jsxs("div", {
            className: "p5PaperBox",
            children: [
              W.jsxs("p", {
                children: [
                  W.jsx("b", { children: G("Öğrenci|Student") + ": " }),
                  studentName,
                  "   ·   ",
                  W.jsx("b", { children: G("Toplam|Total") + ": " }),
                  calc.total,
                  " / ",
                  calc.maxScore,
                  "   ·   ",
                  W.jsx("b", { children: G("Başarı|Score") + ": " }),
                  "%",
                  calc.pct100
                ]
              }),
              calc.growthAreas.length > 0 &&
                W.jsxs("p", {
                  children: [
                    W.jsx("b", { children: G("Geliştirilmesi Gereken Alanlar|Growth Areas") + ": " }),
                    calc.growthAreas.map(g => G(g.name) + " (" + g.score + "/4)").join(" · ")
                  ]
                })
            ]
          }),
        W.jsxs("table", {
          className: "p5PaperTable",
          children: [
            W.jsx("thead", {
              children: W.jsxs("tr", {
                children: [
                  W.jsx("th", { style: { width: "17%" }, children: G("Ölçüt|Criterion") }),
                  ...P5_RUBRIC_LEVELS.map(lv => W.jsx("th", { children: G(lv.label) }, lv.score)),
                  W.jsx("th", { style: { width: "8%", textAlign: "center" }, children: G("Puan|Pts") })
                ]
              })
            }),
            W.jsx("tbody", {
              children: criteria.map(c => {
                let picked = Number(savedRec?.scores?.[c.id]) || 0;
                return W.jsxs("tr", {
                  children: [
                    W.jsx("td", { children: W.jsx("b", { children: G(c.name) }) }),
                    ...c.levels.map((desc, li) =>
                      W.jsx("td", {
                        style: picked === li + 1 ? { background: "#e5e7eb", fontWeight: 700 } : void 0,
                        children: G(desc)
                      }, li)
                    ),
                    W.jsx("td", { style: { textAlign: "center", fontWeight: 700 }, children: picked ? picked + "/4" : "___/4" })
                  ]
                }, c.id);
              })
            })
          ]
        }),
        W.jsx("h2", { children: G("Öğretmen Geri Bildirimi|Teacher Feedback") }),
        savedRec?.feedback
          ? W.jsx("div", { className: "p5PaperBox", children: W.jsx("p", { children: savedRec.feedback }) })
          : W.jsx(P5WriteArea, { lines: 4 })
      ]
    },
    "rub-1"
  );

  return [page1];
}

// ---------------------------------------------------------------------------
// 33.6 Interactive Worksheet Preview View
// ---------------------------------------------------------------------------
function P5WorksheetsView({ labIdx, openP5Print }) {
  let mat = window.__KODERA_P5_MATERIALS__?.[labIdx];
  if (!mat) return null;
  let ws = mat.worksheet;

  return W.jsxs("section", {
    className: "p5Card tone" + labIdx,
    children: [
      W.jsxs("div", {
        className: "p5HeadRow",
        children: [
          W.jsxs("div", {
            children: [
              W.jsx("div", { className: "p5Eyebrow", children: G("Yazdırılabilir Öğrenci Çalışma Kâğıdı · 2 Sayfa A4|Printable Student Worksheet · 2 Pages A4") }),
              W.jsx("h2", { children: G(ws.title) })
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
                    title: ws.title,
                    docName: "Kodera-CalismaKagidi-Lab" + (labIdx + 1),
                    pages: p5BuildWorksheetPrintPages(labIdx)
                  }),
                children: [W.jsx(wa, {}), G("A4 Baskı Önizleme / PDF (2 Sayfa)|A4 Print Preview / PDF (2 Pages)")]
              })
            ]
          })
        ]
      }),
      W.jsxs("div", {
        className: "p5Grid2",
        children: [
          W.jsxs("div", {
            className: "p5AnsCell",
            children: [W.jsx("b", { children: G("Öğrenme Hedefi|Learning Objective") }), G(ws.objective)]
          }),
          W.jsxs("div", {
            className: "p5AnsCell",
            children: [W.jsx("b", { children: G("Günlük Hayat Problemi|Daily-Life Problem") }), G(ws.problem)]
          })
        ]
      }),
      W.jsxs("div", {
        className: "p5Grid2",
        style: { marginTop: "12px" },
        children: [
          W.jsxs("div", {
            children: [
              W.jsx("h3", { children: G("1. Tahmin Sorusu|1. Prediction Prompt") }),
              W.jsx("p", { children: G(ws.prediction) }),
              W.jsx("h3", { style: { marginTop: "12px" }, children: G("2. Simülasyon Yönergeleri|2. Simulation Steps") }),
              W.jsx("ul", { className: "p5List", children: ws.steps.map((s, i) => W.jsx("li", { children: G(s) }, i)) }),
              W.jsx("h3", { style: { marginTop: "12px" }, children: G("4. A / B Karşılaştırması|4. A / B Comparison") }),
              W.jsx("p", { children: G(ws.abPrompt) })
            ]
          }),
          W.jsxs("div", {
            children: [
              W.jsx("h3", { children: G("5. Grafik Yorumlama|5. Chart Interpretation") }),
              W.jsxs("div", {
                className: "p5AnsCell",
                children: [
                  W.jsx("b", { children: G(ws.chart.title) }),
                  W.jsx(P5WorksheetChartSvg, { chart: ws.chart }),
                  W.jsx("p", { style: { marginTop: "6px" }, children: G(ws.chart.question) })
                ]
              })
            ]
          })
        ]
      }),
      W.jsx("h3", { style: { marginTop: "14px" }, children: G("3. Deney Sonuçlarını Kaydetme Tablosu (Boş Öğrenci Şablonu)|3. Experiment Recording Table (Blank Student Copy)") }),
      W.jsx("div", {
        className: "p5TableWrap",
        style: { marginTop: "6px" },
        children: W.jsxs("table", {
          className: "p5Table",
          children: [
            W.jsx("thead", { children: W.jsx("tr", { children: ws.tableHeaders.map((h, i) => W.jsx("th", { children: G(h) }, i)) }) }),
            W.jsx("tbody", {
              children: ws.tableRows.map((rowLbl, ri) =>
                W.jsxs("tr", {
                  children: [
                    W.jsx("td", { children: W.jsx("b", { children: G(rowLbl) }) }),
                    ...ws.tableHeaders.slice(1).map((_, ci) => W.jsx("td", { style: { color: "var(--muted)" }, children: "—" }, ci))
                  ]
                }, ri)
              )
            })
          ]
        })
      }),
      W.jsxs("div", {
        className: "p5Grid2",
        style: { marginTop: "14px" },
        children: [
          W.jsxs("div", {
            className: "p5AnsCell",
            children: [
              W.jsx("b", { children: G("6–7. Açık Uçlu Sorular & Gerçek Hayat Transferi|6–7. Open Questions & Transfer") }),
              W.jsx("ul", { className: "p5List", children: [...ws.openQuestions, ws.transfer].map((qTxt, i) => W.jsx("li", { children: G(qTxt) }, i)) })
            ]
          }),
          W.jsxs("div", {
            className: "p5AnsCell",
            children: [
              W.jsx("b", { children: G("8–9. Öz Değerlendirme & Çıkış Bileti|8–9. Self-Assessment & Exit Ticket") }),
              W.jsx("ul", { className: "p5List", children: ws.selfChecks.map((s, i) => W.jsx("li", { children: "☐ " + G(s) }, i)) }),
              W.jsx("p", { style: { marginTop: "8px", fontWeight: 650 }, children: G(ws.exitTicket) })
            ]
          })
        ]
      }),
      W.jsx("p", {
        className: "smallTxt",
        style: { marginTop: "10px" },
        children: G("Not: Öğrenci çıktısında cevap anahtarı yer almaz. Cevaplar ayrı 'Cevap Anahtarları' sekmesindedir.|Note: Student printouts exclude answers. See the separate 'Answer Keys' tab for verified solutions.")
      })
    ]
  });
}

// 33.7 Separate Teacher Answer Keys View
function P5AnswerKeysView({ labIdx, openP5Print }) {
  let mat = window.__KODERA_P5_MATERIALS__?.[labIdx];
  if (!mat) return null;
  let ak = mat.answerKey;
  let ws = mat.worksheet;

  return W.jsxs("section", {
    className: "p5Card tone" + labIdx,
    children: [
      W.jsxs("div", {
        className: "p5HeadRow",
        children: [
          W.jsxs("div", {
            children: [
              W.jsx("div", { className: "p5Eyebrow", children: G("Öğretmen Cevap Anahtarı · Simülasyonlarla Doğrulanmış|Teacher Answer Key · Verified Against Live Models") }),
              W.jsxs("h2", { children: [G(pf[labIdx][0]), " · ", G("Cevap Anahtarı|Answer Key")] })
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
                    title: "Cevap Anahtarı · " + G(pf[labIdx][0]) + "|Answer Key · " + G(pf[labIdx][0]),
                    docName: "Kodera-CevapAnahtari-Lab" + (labIdx + 1),
                    pages: p5BuildAnswerKeyPrintPages(labIdx)
                  }),
                children: [W.jsx(wa, {}), G("Cevap Anahtarını Yazdır / PDF|Print / PDF Answer Key")]
              })
            ]
          })
        ]
      }),
      W.jsx("h3", { children: G("Beklenen Deney Sonuçları|Expected Experiment Results") }),
      W.jsx("div", {
        className: "p5TableWrap",
        style: { marginTop: "6px" },
        children: W.jsxs("table", {
          className: "p5Table",
          children: [
            W.jsx("thead", {
              children: W.jsxs("tr", {
                children: [W.jsx("th", { children: G("Deney / Ayar|Trial / Setting") }), W.jsx("th", { children: G("Doğrulanmış Sonuç|Verified Result") })]
              })
            }),
            W.jsx("tbody", {
              children: ak.expectedTable.map(([k, v], i) =>
                W.jsxs("tr", { children: [W.jsx("td", { children: W.jsx("b", { children: G(k) }) }), W.jsx("td", { children: G(v) })] }, i)
              )
            })
          ]
        })
      }),
      W.jsxs("div", {
        className: "p5AnsCell",
        style: { marginTop: "12px" },
        children: [W.jsx("b", { children: G("Hesaplama Doğrulaması|Calculation Explanation") }), G(ak.calculations)]
      }),
      W.jsxs("div", {
        className: "p5Grid2",
        style: { marginTop: "12px" },
        children: [
          W.jsxs("div", { className: "p5AnsCell", children: [W.jsx("b", { children: G("A/B Karşılaştırması Cevabı|A/B Comparison Answer") }), G(ak.abAnswer)] }),
          W.jsxs("div", { className: "p5AnsCell", children: [W.jsx("b", { children: G("Grafik Yorumu Cevabı|Chart Interpretation Answer") }), G(ak.chartAnswer)] })
        ]
      }),
      W.jsxs("div", {
        className: "p5Grid2",
        style: { marginTop: "12px" },
        children: [
          W.jsxs("div", {
            className: "p5AnsCell",
            children: [
              W.jsx("b", { children: G("Açık Uçlu Örnek Cevaplar|Open-Ended Sample Answers") }),
              ak.openAnswers.map((a, idx) =>
                W.jsxs("p", { style: { marginTop: "6px" }, children: [W.jsx("strong", { children: String.fromCharCode(97 + idx) + ") " + G(ws.openQuestions[idx]) }), W.jsx("br", {}), G(a)] }, idx)
              )
            ]
          }),
          W.jsxs("div", {
            className: "p5AnsCell",
            children: [
              W.jsx("b", { children: G("Gerçek Hayat Transferi Örnek Cevabı|Transfer Sample Answer") }),
              W.jsx("p", { children: G(ak.transferAnswer) }),
              W.jsx("b", { style: { marginTop: "10px" }, children: G("Kabul Edilebilir Alternatifler|Acceptable Alternatives") }),
              W.jsx("ul", { className: "p5List", children: ak.alternatives.map((a, i) => W.jsx("li", { children: G(a) }, i)) }),
              W.jsx("b", { style: { marginTop: "10px" }, children: G("Kısmi Puanlama Önerisi|Partial Credit Guidance") }),
              W.jsx("p", { children: G(ak.partialCredit) })
            ]
          })
        ]
      })
    ]
  });
}

// 33.8 Interactive Performance Rubric Scorer & Printer
function P5RubricsView({ labIdx, rows, groupKey, openP5Print }) {
  let { notify, redraw } = pd();
  let mat = window.__KODERA_P5_MATERIALS__?.[labIdx];
  let studentNames = (rows || []).map(([name]) => name);
  let [student, setStudent] = x.useState(() => studentNames[0] || "");
  let [scores, setScores] = x.useState({});
  let [feedback, setFeedback] = x.useState("");
  let [savedAt, setSavedAt] = x.useState(0);

  x.useEffect(() => {
    if (!studentNames.includes(student)) setStudent(studentNames[0] || "");
  }, [groupKey, studentNames.join(",")]);

  x.useEffect(() => {
    if (!student) {
      setScores({});
      setFeedback("");
      setSavedAt(0);
      return;
    }
    let rec = p5ReadRubricEntry(groupKey, student, labIdx);
    setScores(rec.scores);
    setFeedback(rec.feedback);
    setSavedAt(rec.updatedAt);
  }, [groupKey, student, labIdx]);

  if (!mat) return null;
  let criteria = mat.rubric;
  let summary = p5ScoreRubric(criteria, scores);

  function pickCell(cid, val) {
    setScores(prev => ({ ...prev, [cid]: val }));
  }

  function handleSave() {
    if (!student) return;
    let ok = p5SaveRubricEntry(groupKey, student, labIdx, { scores, feedback });
    if (ok) {
      setSavedAt(Date.now());
      // Sync optional short feedback note to existing student lab.note if teacher wrote feedback
      if (U.users[student]?.labs?.[labIdx] && feedback.trim()) {
        U.users[student].labs[labIdx].note = feedback.trim();
        redraw();
      }
      notify(G("Rubrik puanlaması kaydedildi|Rubric evaluation saved") + " · " + student + " (" + summary.total + "/" + summary.maxScore + ")");
    } else {
      notify(G("Kaydedilemedi: tarayıcı depolaması kullanılamıyor.|Could not save: browser storage unavailable."));
    }
  }

  return W.jsxs("section", {
    className: "p5Card tone" + labIdx,
    children: [
      W.jsxs("div", {
        className: "p5HeadRow",
        children: [
          W.jsxs("div", {
            children: [
              W.jsx("div", { className: "p5Eyebrow", children: G("Analitik Performans Rubriği · 5 Ölçüt × 4 Düzey|Analytic Performance Rubric · 5 Criteria × 4 Levels") }),
              W.jsxs("h2", { children: [G(pf[labIdx][0]), " · ", G("Rubrik Değerlendirmesi|Rubric Assessment")] })
            ]
          }),
          W.jsxs("div", {
            className: "p5Actions",
            children: [
              studentNames.length > 0 &&
                W.jsx("select", {
                  className: "p5Select",
                  value: student,
                  "aria-label": G("Öğrenci seç|Select student"),
                  onChange: e => setStudent(e.target.value),
                  children: studentNames.map(n => W.jsx("option", { value: n, children: n }, n))
                }),
              W.jsxs("button", {
                type: "button",
                className: "p5Btn soft",
                onClick: () =>
                  openP5Print({
                    title: "Boş Rubrik · " + G(pf[labIdx][0]) + "|Blank Rubric · " + G(pf[labIdx][0]),
                    docName: "Kodera-Rubrik-Bos-Lab" + (labIdx + 1),
                    pages: p5BuildRubricPrintPages(labIdx, "", null)
                  }),
                children: [W.jsx(wa, {}), G("Boş Rubrik Yazdır|Print Blank Rubric")]
              }),
              student &&
                W.jsxs("button", {
                  type: "button",
                  className: "p5Btn primary",
                  onClick: () =>
                    openP5Print({
                      title: "Rubrik · " + student + " · " + G(pf[labIdx][0]) + "|Rubric · " + student + " · " + G(pf[labIdx][0]),
                      docName: "Kodera-Rubrik-" + ed(student) + "-Lab" + (labIdx + 1),
                      pages: p5BuildRubricPrintPages(labIdx, student, { scores, feedback })
                    }),
                  children: [W.jsx(wa, {}), G("Puanlı Rubriği Yazdır|Print Scored Rubric")]
                })
            ]
          })
        ]
      }),
      W.jsxs("div", {
        className: "p5Grid4",
        style: { marginBottom: "14px" },
        children: [
          W.jsxs("div", { className: "p5Stat", children: [W.jsx("small", { children: G("Toplam Puan|Total Score") }), W.jsxs("b", { children: [summary.total, " / ", summary.maxScore] }), W.jsxs("span", { children: [summary.ratedCount, "/5 ", G("ölçüt seçildi|criteria scored")] })] }),
          W.jsxs("div", { className: "p5Stat", children: [W.jsx("small", { children: G("100 Üzerinden Başarı|Score out of 100") }), W.jsxs("b", { children: ["%", summary.pct100] }), W.jsx("span", { children: summary.complete ? G("Tam değerlendirildi|Fully scored") : G("Eksik ölçüt var|Partially scored") })] }),
          W.jsxs("div", { className: "p5Stat", children: [W.jsx("small", { children: G("Güçlü Ölçüt (3–4)|Strong Criteria (3–4)") }), W.jsx("b", { children: summary.breakdown.filter(b => b.score >= 3).length }), W.jsx("span", { children: G("Yeterli veya İleri|Proficient or Advanced") })] }),
          W.jsxs("div", { className: "p5Stat", children: [W.jsx("small", { children: G("Gelişim Alanı (1–2)|Growth Areas (1–2)") }), W.jsx("b", { children: summary.growthAreas.length }), W.jsx("span", { children: summary.growthAreas.length ? G("Destek önerilir|Support advised") : G("Belirtilen eksik yok|None flagged") })] })
        ]
      }),
      W.jsx("div", {
        className: "p5TableWrap",
        children: W.jsxs("table", {
          className: "p5Table",
          children: [
            W.jsx("thead", {
              children: W.jsxs("tr", {
                children: [
                  W.jsx("th", { style: { minWidth: "150px" }, children: G("Değerlendirme Ölçütü|Criterion") }),
                  ...P5_RUBRIC_LEVELS.map(lv => W.jsx("th", { style: { minWidth: "155px" }, children: G(lv.label) }, lv.score))
                ]
              })
            }),
            W.jsx("tbody", {
              children: criteria.map(c => {
                let picked = Number(scores[c.id]) || 0;
                return W.jsxs("tr", {
                  children: [
                    W.jsxs("td", {
                      children: [
                        W.jsx("b", { children: G(c.name) }),
                        W.jsx("div", {
                          style: { marginTop: "6px" },
                          children: W.jsx("span", {
                            className: "p5Chip " + (picked >= 3 ? "good" : picked >= 1 ? "warn" : "muted"),
                            children: picked ? picked + "/4" : G("Seçilmedi|Unrated")
                          })
                        })
                      ]
                    }),
                    ...c.levels.map((desc, li) => {
                      let val = li + 1;
                      let isPicked = picked === val;
                      return W.jsx("td", {
                        children: W.jsx("button", {
                          type: "button",
                          className: "p5RubricCell" + (isPicked ? " picked" : ""),
                          "aria-pressed": isPicked,
                          onClick: () => pickCell(c.id, val),
                          children: G(desc)
                        })
                      }, val);
                    })
                  ]
                }, c.id);
              })
            })
          ]
        })
      }),
      summary.growthAreas.length > 0 &&
        W.jsxs("div", {
          className: "p5AnsCell warnBox",
          style: { marginTop: "12px" },
          children: [
            W.jsx("b", { children: G("Geliştirilmesi Gereken Alanlar|Recommended Growth Areas") }),
            W.jsx("div", {
              className: "p5Chips",
              children: summary.growthAreas.map(g => W.jsxs("span", { className: "p5Chip warn", children: [G(g.name), " (", g.score, "/4)"] }, g.id))
            })
          ]
        }),
      W.jsxs("div", {
        style: { marginTop: "14px" },
        children: [
          W.jsx("label", {
            htmlFor: "p5RubricFb",
            style: { display: "block", fontWeight: 700, marginBottom: "6px", fontSize: "0.88rem" },
            children: G("Öğretmen Geri Bildirimi|Teacher Feedback") + (student ? " · " + student : "")
          }),
          W.jsx("textarea", {
            id: "p5RubricFb",
            className: "p5Textarea",
            value: feedback,
            maxLength: 800,
            onChange: e => setFeedback(e.target.value),
            placeholder: G("Öğrencinin güçlü yönlerini ve bir sonraki hedefini yazın...|Write student strengths and next growth target...")
          }),
          W.jsxs("div", {
            className: "p5Actions",
            style: { marginTop: "10px", justifyContent: "space-between" },
            children: [
              W.jsxs("small", {
                className: "smallTxt",
                children: savedAt ? G("Son kayıt|Last saved") + ": " + new Date(savedAt).toLocaleString(U.settings.lang ? "en" : "tr") : G("Henüz bu öğrenci/lab için kayıtlı rubrik yok.|No saved rubric for this learner/lab yet.")
              }),
              W.jsxs("div", {
                className: "p5Actions",
                children: [
                  W.jsx("button", {
                    type: "button",
                    className: "p5Btn",
                    onClick: () => { setScores({}); setFeedback(""); },
                    children: G("Seçimleri Temizle|Clear")
                  }),
                  W.jsx("button", {
                    type: "button",
                    className: "p5Btn primary",
                    disabled: !student,
                    onClick: handleSave,
                    children: G("Rubriği Kaydet|Save Rubric")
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
