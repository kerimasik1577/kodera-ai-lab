/*
 * Kodera AI Lab — Phase 5C Student Growth Dashboard (`P5StudentDashboard`)
 *
 * Replaces `eB` while preserving every existing Progress feature (CSV export,
 * notebook .txt export, classic report `mz`, 15 classic badges + certificates,
 * XP/mission progress) and adding:
 *   34.1 Kazanım Bazlı İlerleme (Outcomes — separate Completion % vs. Mastery %)
 *   34.2 Öğrenilen Kavramlar Sözlüğü (96 bilingual terms + Flashcards + Mini-Check)
 *   34.3 Kişisel Deney Defteri (Unified Phase 3 + Phase 4 + Classic Journal + A4 Print)
 *   34.4 Yanlışlarım (Auto-tracked mistakes + Shuffled Personal Retry Quiz with 0 extra XP)
 *   34.5 Önerilen Görevler (Explainable rule-based max-3 recommendations, empty-data safe)
 * Plus automatic tab hooks for Phase 5D (`Gelişim Grafiğim`, `Rozetlerim`, `Portfolyom`).
 */

function p5FmtDate(ts) {
  if (!ts) return "—";
  try {
    return new Date(ts).toLocaleDateString(U.settings.lang ? "en-GB" : "tr-TR", { day: "numeric", month: "short", year: "numeric" });
  } catch {
    return "—";
  }
}

function p5FmtPct(val) {
  if (val == null || !Number.isFinite(val)) return "—";
  return U.settings.lang ? val + "%" : "%" + String(val).replace(".",",");
}

// Inline SVG A/B comparison bar for Phase 3 Notebook entries & A4 Print
function P5MiniABChart({ valA, valB, maxVal, metric }) {
  if (!Number.isFinite(valA) || !Number.isFinite(valB)) return null;
  let cap = Math.max(1, Number(maxVal) || Math.max(valA, valB, 1));
  let wA = Math.max(4, Math.min(100, Math.round((Math.max(0, valA) / cap) * 100)));
  let wB = Math.max(4, Math.min(100, Math.round((Math.max(0, valB) / cap) * 100)));
  return W.jsxs("svg", {
    viewBox: "0 0 320 62",
    className: "p5PrintSvg",
    style: { maxHeight: "66px" },
    role: "img",
    "aria-label": G(metric || "A/B Karşılaştırma|A/B Comparison"),
    children: [
      W.jsx("text", { x: 4, y: 18, fontSize: 11, fontWeight: 700, fill: "#1f2937", children: "A" }),
      W.jsx("rect", { x: 24, y: 7, width: 220, height: 15, rx: 4, fill: "#e5e7eb" }),
      W.jsx("rect", { x: 24, y: 7, width: Math.round(2.2 * wA), height: 15, rx: 4, fill: "#2563eb" }),
      W.jsx("text", { x: 252, y: 19, fontSize: 11, fontWeight: 700, fill: "#111827", children: String(valA) }),
      W.jsx("text", { x: 4, y: 46, fontSize: 11, fontWeight: 700, fill: "#1f2937", children: "B" }),
      W.jsx("rect", { x: 24, y: 35, width: 220, height: 15, rx: 4, fill: "#e5e7eb" }),
      W.jsx("rect", { x: 24, y: 35, width: Math.round(2.2 * wB), height: 15, rx: 4, fill: "#059669" }),
      W.jsx("text", { x: 252, y: 47, fontSize: 11, fontWeight: 700, fill: "#111827", children: String(valB) })
    ]
  });
}

// A4 Print Builder for Personal Experiment Notebook (34.3)
function p5BuildNotebookPrintPages(who, groupName, entries) {
  let perPage = 4;
  let list = entries.length ? entries : [];
  let totalPages = Math.max(1, Math.ceil(list.length / perPage));
  let pages = [];

  for (let p = 0; p < totalPages; p++) {
    let slice = list.slice(p * perPage, (p + 1) * perPage);
    pages.push(
      W.jsxs(
        P5PaperSheet,
        {
          title: "Kişisel Deney Defteri|Personal Experiment Notebook",
          sub: who + " · " + groupName + " · " + list.length + " " + G("kayıt|entries"),
          labIdx: -1,
          pageNum: p + 1,
          totalPages,
          children: slice.length
            ? slice.map(en =>
                W.jsxs("div", {
                  className: "p5PaperBox",
                  children: [
                    W.jsxs("p", {
                      children: [
                        W.jsx("b", { children: G(pf[en.labIdx]?.[0] || "") }),
                        " · ",
                        G(en.sourceLabel),
                        " · ",
                        p5FmtDate(en.date),
                        " · ",
                        en.goalMet ? G("Hedefe ulaştı|Goal met") : G("Devam ediyor|In progress")
                      ]
                    }),
                    en.question && W.jsxs("p", { children: [W.jsx("b", { children: G("Araştırma Sorusu|Question") + ": " }), G(en.question)] }),
                    en.prediction && W.jsxs("p", { children: [W.jsx("b", { children: G("Tahmin|Prediction") + ": " }), en.prediction] }),
                    en.settingsSummary && W.jsxs("p", { children: [W.jsx("b", { children: G("Ayarlar|Settings") + ": " }), en.settingsSummary, en.hints > 0 ? " · " + G("İpucu|Hints") + ": " + en.hints : ""] }),
                    Number.isFinite(en.valA) && Number.isFinite(en.valB) && W.jsx(P5MiniABChart, { valA: en.valA, valB: en.valB, maxVal: en.maxVal, metric: en.metric }),
                    en.explanation && W.jsxs("p", { children: [W.jsx("b", { children: G("Açıklama|Explanation") + ": " }), G(en.explanation)] }),
                    en.personalNote && W.jsxs("p", { children: [W.jsx("b", { children: G("Kişisel Not|Personal Note") + ": " }), en.personalNote] })
                  ]
                }, en.id)
              )
            : [W.jsx("p", { children: G("Henüz kayıtlı deney bulunmuyor.|No experiments recorded yet.") })]
        },
        "nb-" + p
      )
    );
  }
  return pages;
}

// ---------------------------------------------------------------------------
// 34.1 — Outcome-Based Progress Screen ("Kazanımlarım")
// ---------------------------------------------------------------------------
function P5OutcomesView({ analytics, move }) {
  let [labFilter, setLabFilter] = x.useState("all");
  let [statusFilter, setStatusFilter] = x.useState("all");

  let filtered = analytics.outcomes.filter(o => {
    if (labFilter !== "all" && o.labIdx !== Number(labFilter)) return !1;
    if (statusFilter !== "all" && o.status !== statusFilter) return !1;
    return !0;
  });

  function chipTone(st) {
    return { unassessed: "muted", beginning: "danger", developing: "warn", proficient: "good", advanced: "accent" }[st] || "muted";
  }

  let corePct = Math.round((analytics.totalCore / 48) * 100);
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
                  W.jsx("div", { className: "p5Eyebrow", children: G("Kazanım Bazlı Takip · 48 Ölçülebilir Kazanım|Outcome-Based Tracking · 48 Measurable Outcomes") }),
                  W.jsx("h2", { children: G("İlerleme ve Öğrenme Başarısı|Progress vs. Learning Mastery") })
                ]
              })
            ]
          }),
          W.jsxs("div", {
            className: "p5Grid4",
            children: [
              W.jsxs("div", {
                className: "p5Stat",
                children: [
                  W.jsx("small", { children: G("Ana görev ilerlemem|My core mission progress") }),
                  W.jsx("b", { children: p5FmtPct(corePct) }),
                  W.jsx("div", { className: "p5Bar", style: { marginTop: "6px" }, children: W.jsx("i", { style: { width: corePct + "%" } }) }),
                  W.jsx("span", { children: `${analytics.totalCore}/48 ${G("ana görev|core missions")} · ${analytics.totalExtra}/24 ${G("ek (isteğe bağlı)|extra (optional)")}` })
                ]
              }),
              W.jsxs("div", {
                className: "p5Stat",
                children: [
                  W.jsx("small", { children: G("Test başarım|Quiz accuracy") }),
                  W.jsx("b", { children: analytics.masteryPct == null ? G("Henüz yok|Not yet") : p5FmtPct(analytics.masteryPct) }),
                  W.jsx("span", {
                    children: analytics.masteryPct == null
                      ? G("Kısa test çözdüğünde hesaplanır (başarısız sayılmaz).|Calculated once you take a quick check (never marked failed).")
                      : analytics.totalQCorrect + "/" + analytics.totalQAns + " " + G("doğru (ilk deneme|correct (first try") + ": " + p5FmtPct(analytics.firstPct) + ")"
                  })
                ]
              }),
              W.jsxs("div", {
                className: "p5Stat",
                children: [
                  W.jsx("small", { children: G("Deney ve Uygulamalar|Experiments & Practicals") }),
                  W.jsxs("b", { children: [analytics.totalP3Done, "/12 · ", analytics.totalP4Pass, "/12"] }),
                  W.jsx("span", { children: G("Aşama 3 rota · Aşama 4 uygulama|Phase 3 trails · Phase 4 practicals") })
                ]
              }),
              W.jsxs("div", {
                className: "p5Stat",
                children: [
                  W.jsx("small", { children: G("Kazanım Dağılımı|Outcome Breakdown") }),
                  W.jsxs("b", { children: [analytics.strongOutcomes.length, " / ", analytics.growthOutcomes.length, " / ", analytics.unassessedOutcomes.length] }),
                  W.jsx("span", { children: G("Güçlü · Gelişiyor · Veri bekleniyor|Strong · Growth · Awaiting evidence") })
                ]
              })
            ]
          }),
          W.jsxs("details", {
            className: "p5Details",
            style: { marginTop: "12px" },
            children: [
              W.jsx("summary", { children: G("Ayrıntılı ilerleme ve ağırlıklı hesaplama|Detailed progress & weighted breakdown") }),
              W.jsxs("div", {
                className: "p5DetailsBody",
                children: [
                  W.jsxs("p", {
                    style: { margin: "0 0 6px" },
                    children: [
                      W.jsx("b", { children: G("Ağırlıklı Genel İlerleme|Weighted Overall Progress") + ": " }),
                      p5FmtPct(analytics.completionPct),
                      ` (${analytics.totalCore}/48 ${G("ana|core")} · ${analytics.totalExtra}/24 ${G("ek|extra")} · ${analytics.totalP3Done}/12 ${G("rota|trails")} · ${analytics.totalP4Pass}/12 ${G("uygulama|practicals")} · ${analytics.totalQAns}/144 ${G("soru|quiz")})`
                    ]
                  }),
                  W.jsx("p", {
                    className: "smallTxt",
                    style: { margin: 0 },
                    children: G("Ağırlıklı genel yüzde: Ana görevler %40 + Uygulamalar %20 + Deney rotaları %15 + Yanıtlanan sorular %15 + İsteğe bağlı ek deneyler %10. Ana görev yüzdesi bundan ayrıdır. Test başarısı son yanıtlarının doğruluk oranıdır. Kazanım için en az iki soru gerekir; yeterli düzey için ilgili bir görev ve %70+, ileri düzey için üç soru, %90+ ve uygulama başarısı gerekir.|Weighted overall %: Core missions 40% + Practicals 20% + Trails 15% + Questions attempted 15% + Optional extras 10% (separate from core mission %). Quiz accuracy uses latest answers. Outcomes need at least two answers; proficient needs a linked task and 70%+, advanced needs all three answers, 90%+ and a passed practical.")
                  })
                ]
              })
            ]
          }),
          W.jsxs("div", {
            className: "p5Grid2",
            style: { marginTop: "14px" },
            children: [
              W.jsxs("div", {
                className: "p5AnsCell",
                children: [
                  W.jsx("b", { children: G("Güçlü Olduğun Konular (Yeterli / İleri)|Strong Topics (Proficient / Advanced)") }),
                  analytics.strongOutcomes.length
                    ? W.jsx("div", {
                        className: "p5Chips",
                        children: analytics.strongOutcomes.slice(0, 8).map(o =>
                          W.jsxs("span", { className: "p5Chip good", children: [o.id, " · ", p5FmtPct(o.masteryPct)] }, o.id)
                        )
                      })
                    : W.jsx("p", { style: { margin: "4px 0 0" }, children: G("Kısa testlerde %70 ve üzeri başarıya ulaştığın kazanımlar burada öne çıkar.|Outcomes where you score 70%+ on quick checks will highlight here.") })
                ]
              }),
              W.jsxs("div", {
                className: "p5AnsCell warnBox",
                children: [
                  W.jsx("b", { children: G("Geliştirebileceğin Konular (Başlangıç / Gelişiyor)|Growth Topics (Beginning / Developing)") }),
                  analytics.growthOutcomes.length
                    ? W.jsx("div", {
                        className: "p5Chips",
                        children: analytics.growthOutcomes.slice(0, 8).map(o =>
                          W.jsxs("span", { className: "p5Chip warn", children: [o.id, " · ", p5FmtPct(o.masteryPct)] }, o.id)
                        )
                      })
                    : W.jsx("p", { style: { margin: "4px 0 0" }, children: G("Şu an geliştirme gerektiren düşük puanlı kazanım görünmüyor.|No low-scoring assessed outcomes flagged right now.") })
                ]
              })
            ]
          })
        ]
      }),

      W.jsxs("section", {
        className: "p5Card",
        children: [
          W.jsxs("div", {
            className: "p5HeadRow",
            children: [
              W.jsx("h3", { children: G("Laboratuvar Bazlı İlerleme ve Başarı|Lab-by-Lab Progress & Mastery") })
            ]
          }),
          W.jsx("div", {
            className: "p5Grid3",
            children: analytics.labs.map(lb =>
              W.jsxs("div", {
                className: "p5Stat tone" + lb.labIdx,
                children: [
                  W.jsxs("div", {
                    style: { display: "flex", justifyContent: "space-between", alignItems: "center", gap: "6px" },
                    children: [
                      W.jsx("strong", { style: { fontSize: "0.86rem" }, children: G(pf[lb.labIdx]?.[0] || "") }),
                      W.jsx("span", { className: "p5Chip " + chipTone(lb.status), children: lb.masteryPct == null ? G("Ölçülmedi|Unassessed") : p5FmtPct(lb.masteryPct) })
                    ]
                  }),
                  W.jsx("div", { className: "p5Bar", style: { marginTop: "8px" }, children: W.jsx("i", { style: { width: Math.round((lb.coreDone / 4) * 100) + "%" } }) }),
                  W.jsxs("span", {
                    children: [
                      lb.coreDone, "/4 ", G("ana görev|core"),
                      " · ", lb.extraDone, "/2 ", G("ek (isteğe bağlı)|extra (optional)"),
                      " · ", lb.qCorrect, "/", lb.qAnswered, " ", G("test|quiz")
                    ]
                  })
                ]
              }, lb.labIdx)
            )
          })
        ]
      }),

      W.jsxs("section", {
        className: "p5Card",
        children: [
          W.jsxs("div", {
            className: "p5FilterBar",
            children: [
              W.jsxs("select", {
                className: "p5Select",
                value: labFilter,
                "aria-label": G("Laboratuvar filtresi|Filter by lab"),
                onChange: ev => setLabFilter(ev.target.value),
                children: [
                  W.jsx("option", { value: "all", children: G("Tüm laboratuvarlar (48 kazanım)|All laboratories (48 outcomes)") }),
                  ...pf.map((row, idx) => W.jsx("option", { value: String(idx), children: (idx + 1) + ". " + G(row[0]) }, idx))
                ]
              }),
              ["all", "unassessed", "insufficient", "beginning", "developing", "proficient", "advanced"].map(st =>
                W.jsx("button", {
                  type: "button",
                  className: "p5FilterBtn" + (statusFilter === st ? " active" : ""),
                  onClick: () => setStatusFilter(st),
                  children: st === "all" ? G("Tümü|All") : G(p5LevelLabel(st))
                }, st)
              )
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
                      W.jsx("th", { children: G("Kazanım|Outcome") }),
                      W.jsx("th", { children: G("Durum|Status") }),
                      W.jsx("th", { children: G("Test Başarısı|Quiz Mastery") }),
                      W.jsx("th", { children: G("Görev & Deney|Missions & Labs") }),
                      W.jsx("th", { children: G("Eylem|Action") })
                    ]
                  })
                }),
                W.jsx("tbody", {
                  children: filtered.map(o =>
                    W.jsxs("tr", {
                      "data-outcome": o.id,
                      children: [
                        W.jsxs("td", {
                          children: [
                            W.jsx("strong", { style: { fontSize: "0.78rem", color: "var(--muted)" }, children: G(hz[o.labIdx] || "") }),
                            W.jsx("div", { style: { marginTop: "3px" }, children: G(o.text) })
                          ]
                        }),
                        W.jsx("td", {
                          children: W.jsx("span", { className: "p5Chip " + chipTone(o.status), children: G(p5LevelLabel(o.status)) })
                        }),
                        W.jsx("td", {
                          children: o.qAnswered > 0
                            ? p5FmtPct(o.masteryPct) + " (" + o.qCorrect + "/" + o.qAnswered + ")"
                            : G("Değerlendirilmedi|Not assessed")
                        }),
                        W.jsxs("td", {
                          children: [
                            o.mDone, "/", o.mTotal, " ", G("görev|missions"),
                            o.p3Done ? " · " + G("Rota ✓|Trail ✓") : "",
                            o.p4Pass ? " · " + G("Uygulama ✓|Practice ✓") : ""
                          ]
                        }),
                        W.jsx("td", {
                          children: W.jsx("button", {
                            type: "button",
                            className: "p5Btn soft",
                            onClick: () => move(ff[o.labIdx]),
                            children: G("Laba git|Open lab")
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
// 34.2 — Personal Interactive AI Concepts Glossary ("Kavram Sözlüğüm")
// ---------------------------------------------------------------------------
function P5GlossaryView({ store, updateStore, move, review }) {
  let all = window.__KODERA_P5_GLOSSARY__ || [];
  let [search, setSearch] = x.useState("");
  let [labFilter, setLabFilter] = x.useState("all");
  let [statusFilter, setStatusFilter] = x.useState(review?"review":"all");
  let [sortBy, setSortBy] = x.useState("week");
  let [flashMode, setFlashMode] = x.useState(!!review);
  let [cardIdx, setCardIdx] = x.useState(0);
  let [flipped, setFlipped] = x.useState(!1);
  let [checkPick, setCheckPick] = x.useState({});

  let learnedCount = all.filter(c => store.glossary?.[c.id]?.status === "learned").length;
  let reviewCount = all.filter(c => store.glossary?.[c.id]?.status === "review").length;
  let favCount = all.filter(c => !!store.glossary?.[c.id]?.fav).length;

  let filtered = all.filter(c => {
    if (labFilter !== "all" && c.labIdx !== Number(labFilter)) return !1;
    let st = store.glossary?.[c.id] || {};
    if (statusFilter === "learned" && st.status !== "learned") return !1;
    if (statusFilter === "review" && st.status !== "review") return !1;
    if (statusFilter === "fav" && !st.fav) return !1;
    if (search.trim()) {
      let qTxt = search.trim().toLowerCase();
      let blob = (c.tr + " " + c.en + " " + c.def + " " + c.example).toLowerCase();
      if (!blob.includes(qTxt)) return !1;
    }
    return !0;
  });

  if (sortBy === "az") {
    filtered = [...filtered].sort((a, b) => (U.settings.lang ? a.en.localeCompare(b.en, "en") : a.tr.localeCompare(b.tr, "tr")));
  } else if (sortBy === "za") {
    filtered = [...filtered].sort((a, b) => (U.settings.lang ? b.en.localeCompare(a.en, "en") : b.tr.localeCompare(a.tr, "tr")));
  }

  function setStatus(id, nextVal) {
    let cur = store.glossary?.[id] || {};
    let status = cur.status === nextVal ? "" : nextVal;
    updateStore({ ...store, glossary: { ...store.glossary, [id]: { ...cur, status } } });
  }

  function toggleFav(id) {
    let cur = store.glossary?.[id] || {};
    updateStore({ ...store, glossary: { ...store.glossary, [id]: { ...cur, fav: !cur.fav } } });
  }

  function pickMiniCheck(concept, optIdx) {
    setCheckPick(prev => ({ ...prev, [concept.id]: optIdx }));
    if (optIdx === 0) {
      let cur = store.glossary?.[concept.id] || {};
      updateStore({ ...store, glossary: { ...store.glossary, [concept.id]: { ...cur, checked: !0, status: cur.status || "learned" } } });
    }
  }

  let curCard = filtered.length ? filtered[Math.max(0, Math.min(filtered.length - 1, cardIdx))] : null;

  return W.jsxs("section", {
    className: "p5Card",
    children: [
      W.jsxs("div", {
        className: "p5HeadRow",
        children: [
          W.jsxs("div", {
            children: [
              W.jsx("div", { className: "p5Eyebrow", children: G("Kişisel Yapay Zekâ Sözlüğü · 96 Kavram (12 × 8)|Personal AI Glossary · 96 Concepts (12 × 8)") }),
              W.jsx("h2", { children: G("Öğrenilen Kavramlar Sözlüğü|AI Concepts Glossary") })
            ]
          }),
          W.jsxs("div", {
            className: "p5Actions",
            children: [
              W.jsx("button", {
                type: "button",
                className: "p5Btn " + (flashMode ? "primary" : "soft"),
                onClick: () => { setFlashMode(v => !v); setCardIdx(0); setFlipped(!1); },
                children: flashMode ? G("Liste Görünümü|List View") : G("Bilgi Kartlarıyla Tekrar|Flashcards Mode")
              })
            ]
          })
        ]
      }),
      W.jsxs("div", {
        className: "p5Grid4",
        style: { marginBottom: "14px" },
        children: [
          W.jsxs("div", { className: "p5Stat", children: [W.jsx("small", { children: G("Toplam Kavram|Total Terms") }), W.jsx("b", { children: all.length }), W.jsx("span", { children: G("Her lab için 8 kavram|8 per laboratory") })] }),
          W.jsxs("div", { className: "p5Stat", children: [W.jsx("small", { children: G("Öğrendiklerim|Learned") }), W.jsx("b", { children: learnedCount }), W.jsx("span", { children: p5FmtPct(Math.round((learnedCount / Math.max(1, all.length)) * 100)) })] }),
          W.jsxs("div", { className: "p5Stat", children: [W.jsx("small", { children: G("Tekrar Gerekenler|Needs Review") }), W.jsx("b", { children: reviewCount }), W.jsx("span", { children: G("Önerilere yansır|Linked to tips") })] }),
          W.jsxs("div", { className: "p5Stat", children: [W.jsx("small", { children: G("Favorilerim|Favorites") }), W.jsx("b", { children: favCount }), W.jsx("span", { children: G("Hızlı erişim|Quick bookmark") })] })
        ]
      }),
      W.jsxs("div", {
        className: "p5FilterBar",
        children: [
          W.jsx("input", {
            type: "search",
            className: "p5Search",
            value: search,
            onChange: ev => { setSearch(ev.target.value); setCardIdx(0); },
            placeholder: G("Türkçe veya İngilizce kavram ara...|Search Turkish or English term...")
          }),
          W.jsxs("select", {
            className: "p5Select",
            value: labFilter,
            "aria-label": G("Laboratuvar filtresi|Filter by lab"),
            onChange: ev => { setLabFilter(ev.target.value); setCardIdx(0); },
            children: [
              W.jsx("option", { value: "all", children: G("Tüm laboratuvarlar|All laboratories") }),
              ...pf.map((r, i) => W.jsx("option", { value: String(i), children: (i + 1) + ". " + G(r[0]) }, i))
            ]
          }),
          W.jsxs("select", {
            className: "p5Select",
            value: sortBy,
            "aria-label": G("Sıralama|Sort order"),
            onChange: ev => setSortBy(ev.target.value),
            children: [
              W.jsx("option", { value: "week", children: G("Laboratuvar sırası|Lab order") }),
              W.jsx("option", { value: "az", children: "A → Z" }),
              W.jsx("option", { value: "za", children: "Z → A" })
            ]
          })
        ]
      }),
      W.jsx("div", {
        className: "p5FilterBar",
        children: [
          ["all", "Tümü|All", all.length],
          ["learned", "Öğrendiğim Kavramlar|Learned", learnedCount],
          ["review", "Tekrar Etmem Gerekenler|Needs Review", reviewCount],
          ["fav", "Favorilerim|Favorites", favCount]
        ].map(([k, lbl, cnt]) =>
          W.jsxs("button", {
            type: "button",
            className: "p5FilterBtn" + (statusFilter === k ? " active" : ""),
            onClick: () => { setStatusFilter(k); setCardIdx(0); setFlipped(!1); },
            children: [G(lbl), " (", cnt, ")"]
          }, k)
        )
      }),

      !filtered.length
        ? W.jsxs("div", {
            className: "p5Empty",
            children: [
              W.jsx("h3", { children: G("Bu filtreyle eşleşen kavram bulunamadı.|No glossary concepts match this filter.") }),
              W.jsx("p", { children: G("Arama metnini veya durum filtresini temizleyerek 96 kavramın tamamına ulaşabilirsin.|Clear your search or filter to browse all 96 concepts.") })
            ]
          })
        : flashMode && curCard
        ? (() => {
            let st = store.glossary?.[curCard.id] || {};
            let order = p5ShuffleOptionIndices(curCard.labIdx, cardIdx, 1);
            let picked = checkPick[curCard.id];
            return W.jsxs("div", {
              className: "p5Flashcard",
              children: [
                W.jsxs("div", {
                  className: "p5QaTop",
                  style: { justifyContent: "center" },
                  children: [
                    W.jsx("span", { className: "p5Chip accent", children: G(pf[curCard.labIdx]?.[0] || "") }),
                    W.jsxs("span", { className: "p5Chip muted", children: [cardIdx + 1, " / ", filtered.length] })
                  ]
                }),
                W.jsx("h2", { style: { margin: "10px 0 4px" }, children: U.settings.lang ? curCard.en : curCard.tr }),
                W.jsx("p", { className: "smallTxt", children: U.settings.lang ? curCard.tr : curCard.en }),
                !flipped
                  ? W.jsx("button", {
                      type: "button",
                      className: "p5Btn primary",
                      style: { marginTop: "14px" },
                      onClick: () => setFlipped(!0),
                      children: G("Kartı Çevir (Tanım ve Örnek)|Flip Card (Definition & Example)")
                    })
                  : W.jsxs("div", {
                      style: { textAlign: "left", marginTop: "14px" },
                      children: [
                        W.jsxs("div", { className: "p5AnsCell", children: [W.jsx("b", { children: G("Tanım|Definition") }), G(curCard.def)] }),
                        W.jsxs("div", { className: "p5AnsCell", style: { marginTop: "8px" }, children: [W.jsx("b", { children: G("Günlük Hayat Örneği|Daily-Life Example") }), G(curCard.example)] }),
                        W.jsxs("div", {
                          className: "p5AnsCell",
                          style: { marginTop: "8px" },
                          children: [
                            W.jsx("b", { children: G("Pekiştirme Sorusu|Quick Check") }),
                            W.jsx("p", { style: { margin: "2px 0 8px", fontWeight: 650 }, children: G(curCard.checkQ) }),
                            W.jsx("div", {
                              style: { display: "flex", flexDirection: "column", gap: "6px" },
                              children: order.map((optIdx, bi) => {
                                let isPicked = picked === optIdx;
                                let cls = "p5Btn" + (picked != null && optIdx === 0 ? " primary" : isPicked ? " soft" : "");
                                return W.jsx("button", {
                                  type: "button",
                                  className: cls,
                                  style: { justifyContent: "flex-start", textAlign: "left" },
                                  onClick: () => pickMiniCheck(curCard, optIdx),
                                  children: G(curCard.checkOpts[optIdx])
                                }, bi);
                              })
                            }),
                            picked != null && W.jsx("p", { style: { marginTop: "8px", fontWeight: 600 }, children: (picked === 0 ? "✓ " : "→ ") + G(curCard.checkFb) })
                          ]
                        })
                      ]
                    }),
                W.jsxs("div", {
                  className: "p5Actions",
                  style: { justifyContent: "center", marginTop: "16px" },
                  children: [
                    W.jsx("button", { type: "button", className: "p5Btn", disabled: cardIdx <= 0, onClick: () => { setCardIdx(v => Math.max(0, v - 1)); setFlipped(!1); }, children: G("← Önceki|← Prev") }),
                    W.jsx("button", { type: "button", className: "p5Btn " + (st.status === "learned" ? "primary" : "soft"), onClick: () => setStatus(curCard.id, "learned"), children: G("Öğrendim ✓|Learned ✓") }),
                    W.jsx("button", { type: "button", className: "p5Btn " + (st.status === "review" ? "primary" : ""), onClick: () => setStatus(curCard.id, "review"), children: G("Tekrar Et|Review") }),
                    W.jsx("button", { type: "button", className: "p5Btn", onClick: () => toggleFav(curCard.id), children: st.fav ? "★" : "☆" }),
                    W.jsx("button", { type: "button", className: "p5Btn", disabled: cardIdx >= filtered.length - 1, onClick: () => { setCardIdx(v => Math.min(filtered.length - 1, v + 1)); setFlipped(!1); }, children: G("Sonraki →|Next →") })
                  ]
                })
              ]
            });
          })()
        : W.jsx("div", {
            className: "p5Grid2",
            children: filtered.map((c, idx) => {
              let st = store.glossary?.[c.id] || {};
              let order = p5ShuffleOptionIndices(c.labIdx, idx, 0);
              let picked = checkPick[c.id];
              return W.jsxs("article", {
                className: "p5QaCard",
                style: { marginTop: 0 },
                children: [
                  W.jsxs("div", {
                    className: "p5QaTop",
                    style: { justifyContent: "space-between" },
                    children: [
                      W.jsxs("div", {
                        className: "p5Chips",
                        style: { marginTop: 0 },
                        children: [
                          W.jsx("span", { className: "p5Chip accent", children: G(hz[c.labIdx] || "") }),
                          st.status === "learned" && W.jsx("span", { className: "p5Chip good", children: G("Öğrendim|Learned") }),
                          st.status === "review" && W.jsx("span", { className: "p5Chip warn", children: G("Tekrar|Review") })
                        ]
                      }),
                      W.jsx("button", {
                        type: "button",
                        className: "p5Btn",
                        style: { minHeight: "30px", padding: "3px 9px" },
                        "aria-label": G("Favori|Favorite"),
                        onClick: () => toggleFav(c.id),
                        children: st.fav ? "★" : "☆"
                      })
                    ]
                  }),
                  W.jsxs("h3", { style: { margin: "4px 0 2px", fontSize: "1rem" }, children: [c.tr, W.jsx("span", { style: { fontWeight: 500, color: "var(--muted)", fontSize: "0.86rem" }, children: " · " + c.en })] }),
                  W.jsx("p", { style: { margin: "6px 0", fontSize: "0.88rem", lineHeight: 1.5 }, children: G(c.def) }),
                  W.jsxs("p", { style: { margin: "0 0 8px", fontSize: "0.84rem", color: "var(--muted)" }, children: [W.jsx("b", { children: G("Örnek|Example") + ": " }), G(c.example)] }),
                  W.jsxs("details", {
                    style: { marginBottom: "10px" },
                    children: [
                      W.jsx("summary", { style: { cursor: "pointer", fontWeight: 650, fontSize: "0.83rem", color: "var(--ac)" }, children: G("Kısa pekiştirme sorusu|Quick check question") }),
                      W.jsx("p", { style: { margin: "6px 0", fontSize: "0.85rem", fontWeight: 650 }, children: G(c.checkQ) }),
                      W.jsx("div", {
                        style: { display: "flex", flexDirection: "column", gap: "5px" },
                        children: order.map((optIdx, oi) =>
                          W.jsx("button", {
                            type: "button",
                            className: "p5Btn" + (picked != null && optIdx === 0 ? " primary" : picked === optIdx ? " soft" : ""),
                            style: { justifyContent: "flex-start", textAlign: "left", fontSize: "0.81rem" },
                            onClick: () => pickMiniCheck(c, optIdx),
                            children: G(c.checkOpts[optIdx])
                          }, oi)
                        )
                      }),
                      picked != null && W.jsx("p", { style: { marginTop: "6px", fontSize: "0.82rem", fontWeight: 600 }, children: (picked === 0 ? "✓ " : "→ ") + G(c.checkFb) })
                    ]
                  }),
                  W.jsxs("div", {
                    className: "p5Actions",
                    children: [
                      W.jsx("button", { type: "button", className: "p5Btn " + (st.status === "learned" ? "primary" : "soft"), onClick: () => setStatus(c.id, "learned"), children: G("Öğrendim|Learned") }),
                      W.jsx("button", { type: "button", className: "p5Btn " + (st.status === "review" ? "primary" : ""), onClick: () => setStatus(c.id, "review"), children: G("Tekrar Et|Review") }),
                      W.jsx("button", { type: "button", className: "p5Btn", onClick: () => move(ff[c.labIdx]), children: G("Laba git →|Go to lab →") })
                    ]
                  })
                ]
              }, c.id);
            })
          })
    ]
  });
}

// ---------------------------------------------------------------------------
// 34.3 — Unified Personal Experiment Notebook ("Deney Defterim")
// ---------------------------------------------------------------------------
function P5NotebookView({ entries, store, updateStore, move, openP5Print, who, groupName }) {
  let [labFilter, setLabFilter] = x.useState("all");
  let [srcFilter, setSrcFilter] = x.useState("all");
  let [editingId, setEditingId] = x.useState("");
  let [draftNote, setDraftNote] = x.useState("");

  let filtered = entries.filter(en => {
    if (labFilter !== "all" && en.labIdx !== Number(labFilter)) return !1;
    if (srcFilter !== "all" && en.source !== srcFilter) return !1;
    return !0;
  });

  function saveNote(entryId) {
    let next = { ...store, notes: { ...store.notes, [entryId]: p5SafeText(draftNote, 500).trim() } };
    updateStore(next);
    setEditingId("");
  }

  return W.jsxs("section", {
    className: "p5Card",
    children: [
      W.jsxs("div", {
        className: "p5HeadRow",
        children: [
          W.jsxs("div", {
            children: [
              W.jsx("div", { className: "p5Eyebrow", children: G("Aşama 3 Deney Rotası + Aşama 4 Uygulamaları + Günlük|Phase 3 Inquiry + Phase 4 Practicals + Journal") }),
              W.jsx("h2", { children: G("Kişisel Deney Defterim|My Experiment Notebook") })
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
                    title: "Kişisel Deney Defteri|Personal Experiment Notebook",
                    docName: "Kodera-DeneyDefteri-" + ed(who),
                    pages: p5BuildNotebookPrintPages(who, groupName, filtered)
                  }),
                children: [W.jsx(wa, {}), G("Defteri Yazdır / PDF (A4)|Print / PDF Notebook (A4)")]
              })
            ]
          })
        ]
      }),
      W.jsxs("div", {
        className: "p5FilterBar",
        children: [
          W.jsxs("select", {
            className: "p5Select",
            value: labFilter,
            "aria-label": G("Laboratuvar filtresi|Filter by lab"),
            onChange: ev => setLabFilter(ev.target.value),
            children: [
              W.jsx("option", { value: "all", children: G("Tüm laboratuvarlar|All laboratories") }),
              ...pf.map((r, i) => W.jsx("option", { value: String(i), children: (i + 1) + ". " + G(r[0]) }, i))
            ]
          }),
          [
            ["all", "Tümü|All"],
            ["phase3", "Deney Rotası (Aşama 3)|Inquiry Trail (P3)"],
            ["phase4", "Uygulamalar (Aşama 4)|Practicals (P4)"],
            ["journal", "Günlük & Sonuç|Journal & Notes"]
          ].map(([k, lbl]) =>
            W.jsx("button", {
              type: "button",
              className: "p5FilterBtn" + (srcFilter === k ? " active" : ""),
              onClick: () => setSrcFilter(k),
              children: G(lbl)
            }, k)
          )
        ]
      }),
      !filtered.length
        ? W.jsxs("div", {
            className: "p5Empty",
            children: [
              W.jsx("h3", { children: G("Defterde henüz bu filtreye uygun deney kaydı yok.|No recorded experiments match this filter yet.") }),
              W.jsx("p", { children: G("Herhangi bir laboratuvarda Aşama 3 Deney Rotası'nı, Aşama 4 Uygulamasını veya laboratuvar günlüğünü kullandığında kayıtların otomatik olarak burada toplanır.|Run a Phase 3 Inquiry Trail, Phase 4 Practical, or lab journal entry in any lab and your records will appear here automatically.") }),
              W.jsx("button", { type: "button", className: "p5Btn primary", style: { marginTop: "12px" }, onClick: () => move(ff[0]), children: G("Model Atölyesi'ne Git|Go to Model Studio") })
            ]
          })
        : filtered.map(en =>
            W.jsxs("article", {
              className: "p5QaCard",
              children: [
                W.jsxs("div", {
                  className: "p5QaTop",
                  style: { justifyContent: "space-between" },
                  children: [
                    W.jsxs("div", {
                      className: "p5Chips",
                      style: { marginTop: 0 },
                      children: [
                        W.jsx("span", { className: "p5Chip accent", children: G(pf[en.labIdx]?.[0] || "") }),
                        W.jsx("span", { className: "p5Chip muted", children: G(en.sourceLabel) }),
                        W.jsx("span", { className: "p5Chip " + (en.goalMet ? "good" : "warn"), children: en.goalMet ? G("Hedefe ulaşıldı ✓|Goal met ✓") : G("Devam ediyor|In progress") }),
                        en.hints > 0 && W.jsxs("span", { className: "p5Chip muted", children: [G("İpucu|Hints"), ": ", en.hints] })
                      ]
                    }),
                    W.jsx("small", { className: "smallTxt", children: p5FmtDate(en.date) })
                  ]
                }),
                en.question && W.jsx("p", { className: "p5QaQ", children: G(en.question) }),
                W.jsxs("div", {
                  className: "p5Grid2",
                  children: [
                    W.jsxs("div", {
                      className: "p5AnsCell",
                      children: [
                        en.prediction && W.jsxs("p", { style: { margin: "0 0 6px" }, children: [W.jsx("b", { children: G("Tahminim|My Prediction") }), en.prediction] }),
                        en.settingsSummary && W.jsxs("p", { style: { margin: "0 0 6px" }, children: [W.jsx("b", { children: G(en.variable || "Ayarlar|Settings") }), en.settingsSummary] }),
                        en.explanation && W.jsxs("p", { style: { margin: 0 }, children: [W.jsx("b", { children: G("Açıklama / Sonuç|Explanation / Result") }), G(en.explanation)] })
                      ]
                    }),
                    W.jsxs("div", {
                      className: "p5AnsCell",
                      children: [
                        Number.isFinite(en.valA) && Number.isFinite(en.valB)
                          ? W.jsxs(W.Fragment, {
                              children: [
                                W.jsx("b", { children: G(en.metric || "A / B Sonuç Grafiği|A / B Results Chart") }),
                                W.jsx(P5MiniABChart, { valA: en.valA, valB: en.valB, maxVal: en.maxVal, metric: en.metric })
                              ]
                            })
                          : W.jsx("b", { children: G("Kişisel Defter Notum|My Personal Note") }),
                        editingId === en.id
                          ? W.jsxs("div", {
                              style: { marginTop: "6px" },
                              children: [
                                W.jsx("textarea", {
                                  className: "p5Textarea",
                                  value: draftNote,
                                  maxLength: 500,
                                  onChange: ev => setDraftNote(ev.target.value),
                                  placeholder: G("Bu deneyden çıkardığın kişisel notu yaz...|Write your personal reflection on this experiment...")
                                }),
                                W.jsxs("div", {
                                  className: "p5Actions",
                                  style: { marginTop: "6px" },
                                  children: [
                                    W.jsx("button", { type: "button", className: "p5Btn primary", onClick: () => saveNote(en.id), children: G("Notu Kaydet|Save Note") }),
                                    W.jsx("button", { type: "button", className: "p5Btn", onClick: () => setEditingId(""), children: G("Vazgeç|Cancel") })
                                  ]
                                })
                              ]
                            })
                          : W.jsxs("div", {
                              style: { marginTop: "6px" },
                              children: [
                                W.jsx("p", { style: { margin: "0 0 8px" }, children: en.personalNote || G("Henüz kişisel not eklenmedi.|No personal note added yet.") }),
                                W.jsxs("div", {
                                  className: "p5Actions",
                                  children: [
                                    W.jsx("button", { type: "button", className: "p5Btn soft", onClick: () => { setEditingId(en.id); setDraftNote(en.personalNote || ""); }, children: en.personalNote ? G("Notu Düzenle|Edit Note") : G("Not Ekle|Add Note") }),
                                    W.jsx("button", { type: "button", className: "p5Btn", onClick: () => move(ff[en.labIdx]), children: G("Tekrar Çalıştır →|Re-run in Lab →") })
                                  ]
                                })
                              ]
                            })
                      ]
                    })
                  ]
                })
              ]
            }, en.id)
          )
    ]
  });
}

// ---------------------------------------------------------------------------
// 34.4 — Wrong Answers Review & Shuffled Personal Retry Quiz ("Yanlışlarım")
// ---------------------------------------------------------------------------
function P5MistakesView({ user, redraw, notify, retryLab }) {
  let mistakes = p5CollectMistakes(user);
  let [statusFilter, setStatusFilter] = x.useState("pending");
  let [labFilter, setLabFilter] = x.useState("all");
  let [quiz, setQuiz] = x.useState(null); // { items: [...], at: 0, picked: null, right: 0 }

  let pending = mistakes.filter(m => !m.resolved);
  let resolved = mistakes.filter(m => m.resolved);

  let filtered = mistakes.filter(m => {
    if (statusFilter === "pending" && m.resolved) return !1;
    if (statusFilter === "resolved" && !m.resolved) return !1;
    if (labFilter !== "all" && m.labIdx !== Number(labFilter)) return !1;
    return !0;
  });

  x.useEffect(()=>{if(retryLab!=null)startRetryQuiz(pending.filter(m=>m.labIdx===retryLab))},[]);
  function startRetryQuiz(pool) {
    if (!pool.length) return;
    setQuiz({
      items: pool.map(m => ({
        ...m,
        order: p5ShuffleOptionIndices(m.labIdx, m.qi, m.attempts + 1)
      })),
      at: 0,
      picked: null,
      right: 0,
      done: !1
    });
  }

  function answerRetry(optIdx) {
    if (!quiz || quiz.picked != null) return;
    let item = quiz.items[quiz.at];
    p5RecordMistakeRetry(user, item.labIdx, item.qi, optIdx);
    redraw();
    setQuiz(prev => ({
      ...prev,
      picked: optIdx,
      right: prev.right + (optIdx === 0 ? 1 : 0)
    }));
  }

  function nextRetry() {
    if (!quiz) return;
    if (quiz.at + 1 >= quiz.items.length) {
      setQuiz(prev => ({ ...prev, done: !0 }));
      notify(G("Tekrar testi tamamlandı (ek XP eklenmez).|Retry quiz finished (no duplicate XP added)."));
    } else {
      setQuiz(prev => ({ ...prev, at: prev.at + 1, picked: null }));
    }
  }

  if (quiz) {
    if (quiz.done) {
      return W.jsxs("section", {
        className: "p5Card",
        children: [
          W.jsx("div", { className: "p5Eyebrow", children: G("Kişisel Tekrar Testi Tamamlandı|Personal Retry Quiz Completed") }),
          W.jsxs("h2", { children: [quiz.right, " / ", quiz.items.length, " ", G("doğru düzeltme|corrected")] }),
          W.jsx("p", { children: G("Doğru çözdüğün sorular 'Düzeltildi ✓' durumuna geçti ve kazanım başarın güncellendi. Tekrar testleri ek XP üretmez.|Corrected items are now marked 'Resolved ✓' and your outcome mastery updated. Retry quizzes never award duplicate XP.") }),
          W.jsx("button", { type: "button", className: "p5Btn primary", onClick: () => setQuiz(null), children: G("Yanlışlarım Listesine Dön|Back to Mistakes List") })
        ]
      });
    }
    let item = quiz.items[quiz.at];
    let qObj = uF[item.labIdx]?.[item.qi];
    let fbText = quiz.picked == null ? "" : (quiz.picked === 1 && qObj?.[5] ? qObj[5] : quiz.picked === 2 && qObj?.[6] ? qObj[6] : item.correctFeedback);
    return W.jsxs("section", {
      className: "p5Card tone" + item.labIdx,
      children: [
        W.jsxs("div", {
          className: "p5HeadRow",
          children: [
            W.jsxs("div", {
              children: [
                W.jsxs("div", { className: "p5Eyebrow", "data-outcome": item.outcomeId, children: [G("Kişisel Tekrar Testi|Personal Retry Quiz"), " · ", quiz.at + 1, "/", quiz.items.length] }),
                W.jsx("h2", { children: G(pf[item.labIdx]?.[0] || "") })
              ]
            }),
            W.jsx("button", { type: "button", className: "p5Btn", onClick: () => setQuiz(null), children: G("Testi Kapat|Exit Quiz") })
          ]
        }),
        W.jsx("p", { className: "p5QaQ", style: { fontSize: "1.05rem" }, children: G(item.stem) }),
        W.jsx("div", {
          style: { display: "flex", flexDirection: "column", gap: "8px", marginTop: "10px" },
          children: item.order.map((optIdx, bi) => {
            let letter = ["A", "B", "C"][bi];
            let cls = "p5Btn";
            if (quiz.picked != null) {
              if (optIdx === 0) cls += " primary";
              else if (quiz.picked === optIdx) cls += " soft";
            }
            return W.jsxs("button", {
              type: "button",
              className: cls,
              style: { justifyContent: "flex-start", textAlign: "left" },
              disabled: quiz.picked != null,
              onClick: () => answerRetry(optIdx),
              children: [W.jsx("strong", { children: letter + ")" }), G(item.options[optIdx])]
            }, bi);
          })
        }),
        quiz.picked != null &&
          W.jsxs("div", {
            className: "p5AnsCell" + (quiz.picked === 0 ? "" : " warnBox"),
            style: { marginTop: "12px" },
            children: [
              W.jsx("b", { children: quiz.picked === 0 ? G("Doğru! Yanlışın düzeltildi ✓|Correct! Mistake resolved ✓") : G("Henüz olmadı — açıklamayı incele|Not yet — review the explanation") }),
              W.jsx("p", { style: { margin: "4px 0 8px" }, children: G(fbText) }),
              W.jsx("button", {
                type: "button",
                className: "p5Btn primary",
                onClick: nextRetry,
                children: quiz.at + 1 >= quiz.items.length ? G("Sonucu Gör|Finish Review") : G("Sonraki Soru →|Next Question →")
              })
            ]
          })
      ]
    });
  }

  let retryPool = filtered.filter(m => !m.resolved);

  return W.jsxs("section", {
    className: "p5Card",
    children: [
      W.jsxs("div", {
        className: "p5HeadRow",
        children: [
          W.jsxs("div", {
            children: [
              W.jsx("div", { className: "p5Eyebrow", children: G("Hatalardan Öğrenme · Karıştırılmış Seçenekli Tekrar|Learning from Mistakes · Shuffled Retry") }),
              W.jsx("h2", { children: G("Yanlış Cevaplanan Sorularım|My Missed Questions") })
            ]
          }),
          W.jsxs("div", {
            className: "p5Actions",
            children: [
              W.jsx("button", {
                type: "button",
                className: "p5Btn primary",
                disabled: pending.length === 0,
                onClick: () => startRetryQuiz(retryPool.length ? retryPool : pending),
                children: G("Kişisel Tekrar Testi Başlat|Start Personal Retry Quiz") + (pending.length ? " (" + (retryPool.length || pending.length) + ")" : "")
              })
            ]
          })
        ]
      }),
      W.jsxs("div", {
        className: "p5Grid3",
        style: { marginBottom: "14px" },
        children: [
          W.jsxs("div", { className: "p5Stat", children: [W.jsx("small", { children: G("Tekrar Bekleyen|Needs Review") }), W.jsx("b", { children: pending.length }), W.jsx("span", { children: G("Henüz düzeltilmedi|Not yet resolved") })] }),
          W.jsxs("div", { className: "p5Stat", children: [W.jsx("small", { children: G("Düzeltilen Yanlışlar|Resolved Mistakes") }), W.jsx("b", { children: resolved.length }), W.jsx("span", { children: G("Tekrarda doğru çözüldü|Corrected on retry") })] }),
          W.jsxs("div", { className: "p5Stat", children: [W.jsx("small", { children: G("Adil Puanlama Kuralı|Fair XP Rule") }), W.jsx("b", { children: "0 " + G("ek XP|extra XP") }), W.jsx("span", { children: G("Tekrar testi kazanım başarısını günceller|Retry updates mastery without XP farming") })] })
        ]
      }),
      W.jsxs("div", {
        className: "p5FilterBar",
        children: [
          [
            ["pending", "Tekrar Bekleyenler|Pending", pending.length],
            ["resolved", "Düzeltilenler|Resolved", resolved.length],
            ["all", "Tümü|All", mistakes.length]
          ].map(([k, lbl, cnt]) =>
            W.jsxs("button", {
              type: "button",
              className: "p5FilterBtn" + (statusFilter === k ? " active" : ""),
              onClick: () => setStatusFilter(k),
              children: [G(lbl), " (", cnt, ")"]
            }, k)
          ),
          W.jsxs("select", {
            className: "p5Select",
            value: labFilter,
            "aria-label": G("Laboratuvar filtresi|Filter by lab"),
            onChange: ev => setLabFilter(ev.target.value),
            children: [
              W.jsx("option", { value: "all", children: G("Tüm laboratuvarlar|All laboratories") }),
              ...pf.map((r, i) => W.jsx("option", { value: String(i), children: (i + 1) + ". " + G(r[0]) }, i))
            ]
          })
        ]
      }),
      !filtered.length
        ? W.jsxs("div", {
            className: "p5Empty",
            children: [
              W.jsx("h3", { children: mistakes.length ? G("Bu sekmede bekleyen yanlış soru yok.|No mistakes in this filter.") : G("Henüz kayıtlı yanlış cevap bulunmuyor.|No wrong answers recorded yet.") }),
              W.jsx("p", { children: G("Laboratuvarlardaki kısa testlerde yanlış yaptığın her soru otomatik olarak burada toplanır ve açıklamasıyla tekrar çözülebilir.|Any question you miss in lab quick checks is saved here automatically with its explanation for focused retry.") })
            ]
          })
        : filtered.map(m =>
            W.jsxs("article", {
              className: "p5QaCard",
              "data-outcome": m.outcomeId,
              children: [
                W.jsxs("div", {
                  className: "p5QaTop",
                  children: [
                    W.jsx("span", { className: "p5Chip accent", children: G(pf[m.labIdx]?.[0] || "") }),
                    W.jsx("span", { className: "p5Chip " + (m.resolved ? "good" : "warn"), children: m.resolved ? G("Düzeltildi ✓|Resolved ✓") : G("Tekrar edilmeli|Needs review") }),
                    W.jsxs("span", { className: "p5Chip muted", children: [G("Yanlış sayısı|Wrong count"), ": ", m.wrongCount] }),
                    W.jsx("span", { className: "p5Chip muted", children: p5FmtDate(m.lastTs) })
                  ]
                }),
                W.jsx("p", { className: "p5QaQ", children: G(m.stem) }),
                W.jsxs("div", {
                  className: "p5Grid2",
                  children: [
                    W.jsxs("div", { className: "p5AnsCell warnBox", children: [W.jsx("b", { children: G("Verdiğin Yanlış Cevap|Your Previous Answer") }), G(m.wrongText)] }),
                    W.jsxs("div", { className: "p5AnsCell", children: [W.jsx("b", { children: G("Doğru Cevap|Correct Answer") }), G(m.correctText)] }),
                    W.jsxs("div", { className: "p5AnsCell full", children: [W.jsx("b", { children: G("Açıklama|Explanation") }), G(m.feedback)] })
                  ]
                })
              ]
            }, m.key)
          )
    ]
  });
}

// ---------------------------------------------------------------------------
// 34.5 — Explainable Rule-Based Task Recommendations ("Önerilen Görevler")
// ---------------------------------------------------------------------------
function P5RecommendationsView({ recs, move, onSwitchSection }) {
  return W.jsxs("section", {
    className: "p5Card",
    children: [
      W.jsxs("div", {
        className: "p5HeadRow",
        children: [
          W.jsxs("div", {
            children: [
              W.jsx("div", { className: "p5Eyebrow", children: G("Açıklanabilir Kural Tabanlı Öneri Sistemi · En Fazla 3 Öneri|Explainable Rule-Based Recommender · Max 3 Actions") }),
              W.jsx("h2", { children: G("Sana Özel Önerilen Görevler|Recommended Next Tasks") })
            ]
          })
        ]
      }),
      !recs.hasEnoughData
        ? W.jsxs("div", {
            className: "p5Empty",
            children: [
              W.jsx("h3", { children: G("Henüz yeterli değerlendirme verisi oluşmadı.|Not enough activity data yet.") }),
              W.jsx("p", { children: G("Yeterli veri yokken eksik öğrenmen olduğunu varsaymıyoruz. İlk laboratuvarda bir görev veya kısa test tamamladığında gerçek sonuçlarına dayanan en fazla 3 açıklanabilir öneri burada görünecek.|We never assume learning gaps without evidence. Once you finish a mission, experiment, or quick check, up to 3 transparent recommendations based on your real work will appear here.") }),
              W.jsx("button", { type: "button", className: "p5Btn primary", style: { marginTop: "12px" }, onClick: () => move(ff[0]), children: G("1. Laboratuvara Başla|Start Lab 1") })
            ]
          })
        : !recs.items.length
        ? W.jsxs("div", {
            className: "p5Empty",
            children: [
              W.jsx("h3", { children: G("Harika gidiyorsun — şu an acil bir eksik tespit edilmedi!|Great progress — no urgent gaps detected!") }),
              W.jsx("p", { children: G("Başladığın laboratuvarlarda güçlü bir performans sergiliyorsun. Yeni bir laboratuvara geçebilir veya Kavram Sözlüğüm'den bilgi kartlarıyla pekiştirme yapabilirsin.|Your active labs look strong. Feel free to explore a new lab or practice flashcards in the Glossary.") })
            ]
          })
        : W.jsx("div", {
            className: "p5Grid3",
            children: recs.items.map((item, idx) =>
              W.jsxs("article", {
                className: "p5QaCard tone" + item.labIdx,
                "data-outcome": item.outcomeId,
                style: { marginTop: 0, display: "flex", flexDirection: "column", justifyContent: "space-between", gap: "10px" },
                children: [
                  W.jsxs("div", {
                    children: [
                      W.jsxs("div", {
                        className: "p5QaTop",
                        children: [
                          W.jsxs("span", { className: "p5Chip accent", children: ["#", idx + 1, " · ", G(hz[item.labIdx] || "")] }),
                          W.jsxs("span", { className: "p5Chip muted", children: [item.durationMin, " ", G("dk|min")] }),
                          W.jsx("span", { className: "p5Chip muted", children: G(item.difficulty) })
                        ]
                      }),
                      W.jsx("h3", { style: { margin: "6px 0" }, children: G(item.title) }),
                      W.jsxs("div", {
                        className: "p5AnsCell",
                        children: [W.jsx("b", { children: G("Neden önerildi?|Why recommended?") }), G(item.reason)]
                      }),
                      item.outcomeText && W.jsx("p", { className: "smallTxt", style: { marginTop: "8px" }, children: G(item.outcomeText) })
                    ]
                  }),
                  W.jsx("button", {
                    type: "button",
                    className: "p5Btn primary",
                    onClick: () => {
                      if (item.actionType === "mistakes") onSwitchSection("mistakes",item);
                      else if (item.actionType === "glossary") onSwitchSection("glossary",item);
                      else {
                        const user=U.users[U.who], dest=k7Recommendation(item,user);
                        if(dest.mission!=null) mR(user,item.labIdx,dest.mission);
                        move(dest.path);
                      }
                    },
                    children: G("Etkinliğe Git →|Go to Activity →")
                  })
                ]
              }, item.id)
            )
          })
    ]
  });
}

// ---------------------------------------------------------------------------
// Unified Student Growth Dashboard (`P5StudentDashboard` replacing `eB`)
// ---------------------------------------------------------------------------
function P5StudentDashboard() {
  let { user, group, redraw, notify, move, openLearners } = pd();
  let mode = p5ModeTag(xu);
  let [section, selectView] = x.useState(() => {
    let initial = window.__KODERA_PROGRESS_TAB__ || "overview";
    window.__KODERA_PROGRESS_TAB__ = "";
    return initial;
  });
  const [target, setTarget] = x.useState(null);
  function setSection(name,item=null){setTarget(item);selectView(name)}
  let storeKey = U.who + ":" + mode;
  let [storeBox, setStoreBox] = x.useState(() => ({ key: storeKey, data: p5ReadStudentStore(U.who, mode) }));
  let store = storeBox.key === storeKey ? storeBox.data : p5ReadStudentStore(U.who, mode);
  let [classicPrint, setClassicPrint] = x.useState(null);
  let [classicBadge, setClassicBadge] = x.useState(null);
  let [p5Print, setP5Print] = x.useState(null);

  x.useEffect(() => {
    setStoreBox({ key: storeKey, data: p5ReadStudentStore(U.who, mode) });
  }, [storeKey]);

  x.useEffect(() => {
    if (window.__KODERA_PROGRESS_TAB__) {
      let nextTab = window.__KODERA_PROGRESS_TAB__;
      window.__KODERA_PROGRESS_TAB__ = "";
      selectView(nextTab);
    }
  });

  function updateStore(next) {
    setStoreBox({ key: storeKey, data: next });
    let res = p5WriteStudentStore(U.who, mode, next);
    if (!res.ok) {
      notify(G("Kaydedilemedi: tarayıcı depolaması kullanılamıyor.|Could not save: browser storage unavailable."));
    }
  }

  let analytics = p5ComputeStudentAnalytics(user, U.who, mode);
  let notebookEntries = p5CollectNotebookEntries(user, U.who, mode, store);
  let mistakes = p5CollectMistakes(user);
  let pendingMistakesCount = mistakes.filter(m => !m.resolved).length;
  let recs = p5BuildRecommendations(user, U.who, mode, store);
  let sum = Academy.totals(user);
  let xp = sum.xp;
  let coreDone = sum.core;
  let extraDone = sum.extra;
  let corePct = Math.round((coreDone / sum.coreTotal) * 100);
  let allCoreDone = coreDone >= sum.coreTotal;
  let completedWeeks = Academy.weeks.filter(slot => Academy.count(user.labs[slot]) >= Academy.coreCount).length;
  let nextItem = Academy.nextLesson(user);
  let activeSlot = allCoreDone
    ? Academy.weeks[Academy.weeks.length - 1]
    : (nextItem && nextItem.mission < Academy.coreCount ? nextItem.lab : Academy.weeks[0]);
  let activeWeek = Academy.weeks.indexOf(activeSlot) + 1;
  let weekCore = Academy.count(user.labs[activeSlot]);
  let weekPct = Math.round((weekCore / Academy.coreCount) * 100);
  let classicBadgesEarned = fR(user);

  let hasTrends = typeof P5TrendsView === "function";
  let hasBadges5D = typeof P5MasteryBadgesView === "function";
  let hasPortfolio = typeof P5PortfolioView === "function";

  let navItems = [
    ["overview", "Genel Bakış|Overview", ""],
    ["outcomes", "Kazanımlarım|My Outcomes", analytics.strongOutcomes.length + "/48"],
    ["notebook", "Deney Defterim|Notebook", String(notebookEntries.length)],
    ["glossary", "Kavram Sözlüğüm|Glossary", "96"],
    ["mistakes", "Yanlışlarım|Mistakes", pendingMistakesCount ? String(pendingMistakesCount) : ""],
    ["recommendations", "Önerilen Görevler|Recommended", recs.items.length ? String(recs.items.length) : ""],
    ...(hasTrends ? [["trends", "Gelişim Grafiğim|My Growth", ""]] : []),
    ...(hasBadges5D ? [["badges", "Rozetlerim|My Badges", ""]] : []),
    ...(hasPortfolio ? [["portfolio", "Portfolyom|My Portfolio", ""]] : [])
  ];

  function exportNotebookTxt() {
    sd(
      "\uFEFF" +
        [
          U.who + " · " + user.group + " · Kodera AI Lab",
          ...user.labs.flatMap((lb, ti) => [
            "",
            "====== " + G(pf[ti][0]) + " ======",
            G("Tahminler|Predictions"),
            ...Object.entries(lb.forecasts || {}).map(([k, v]) => G(hf[ti]?.[k]?.[2] || k) + "\n" + v),
            "",
            G("Gözlemler|Observations"),
            ...(lb.journal || []).slice().reverse().map(j => md(j.time) + " · " + j.text),
            "",
            G("Sonuç|Conclusion"),
            lb.reflect || "",
            "",
            G("Öğretmen notu|Feedback"),
            lb.note || ""
          ])
        ].join("\n"),
      "text/plain;charset=utf-8",
      "Kodera-" + ed(U.who) + "-" + G("defter|notebook") + ".txt"
    );
  }

  function exportStudentJson() {
    let packet = p5ExportStudentPacket(U.who, user, mode);
    sd(JSON.stringify(packet, null, 2), "application/json;charset=utf-8", "Kodera-" + ed(U.who) + ".kodera-student.json");
    notify(G("Öğrenci ilerleme dosyası (.json) indirildi; öğretmen paneline yüklenebilir.|Student progress file (.json) downloaded for Teacher Panel import."));
  }

  return W.jsxs("div", {
    className: "p5Shell",
    children: [
      W.jsxs("div", {
        className: "deskTitle",
        children: [
          W.jsxs("div", {
            children: [
              W.jsxs("div", { className: "littleHead", children: [user.group, " · ", U.who] }),
              W.jsx("h1", { children: G("Gelişimim|My progress") })
            ]
          }),
          W.jsxs("div", {
            className: "line",
            children: [
              W.jsxs("button", { type: "button", onClick: () => SR([[U.who, user]], U.who, !0), children: [W.jsx(er, {}), "CSV"] }),
              W.jsxs("button", { type: "button", onClick: exportStudentJson, children: [W.jsx(oa, {}), G("İlerleme Dosyası (.json)|Progress File (.json)")] }),
              W.jsxs("button", { type: "button", onClick: exportNotebookTxt, children: [W.jsx(oa, {}), G("Defteri indir (.txt)|Save notebook (.txt)")] }),
              W.jsxs("button", { type: "button", className: "primary", onClick: () => setClassicPrint({ type: "report", lab: -1, p: user, name: U.who }), children: [W.jsx(wa, {}), G("Rapor al|Get report")] })
            ]
          })
        ]
      }),

      W.jsx("nav", {
        className: "p5NavWrap",
        "aria-label": G("Öğrenci gelişim paneli bölümleri|Student growth dashboard sections"),
        children: W.jsx("div", {
          className: "p5Nav",
          role: "tablist",
          children: navItems.map(([key, lbl, badge]) =>
            W.jsxs("button", {
              type: "button",
              role: "tab",
              "aria-selected": section === key,
              className: "p5NavBtn" + (section === key ? " active" : ""),
              onClick: () => setSection(key),
              children: [G(lbl), badge && W.jsx("span", { className: "p5NavBadge", children: badge })]
            }, key)
          )
        })
      }),

      section === "overview" &&
        W.jsxs(W.Fragment, {
          children: [
            W.jsxs("section", {
              className: "p5Card",
              children: [
                W.jsxs("div", {
                  className: "p5HeadRow",
                  children: [
                    W.jsxs("div", {
                      children: [
                        W.jsx("div", { className: "p5Eyebrow", children: G(allCoreDone ? "Ana Program Tamamlandı · 48/48 (%100)|Core Program Completed · 48/48 (100%)" : "12 Haftalık Kişisel Öğrenme Özeti|12-Week Personal Learning Summary") }),
                        W.jsx("h2", { children: allCoreDone ? G("12 haftalık ana programı tamamladın!|You completed the 12-week core program!") : (coreDone ? G("Harika ilerliyorsun|Great momentum") : G("İlk deneyin seni bekliyor|Your first experiment awaits")) + ", " + U.who + "!" })
                      ]
                    }),
                    W.jsxs("div", {
                      className: "p5Actions",
                      children: [
                        W.jsxs("span", { className: "p5Chip accent", children: [W.jsx(gc, {}), " ", xp, " XP"] }),
                        W.jsxs("span", { className: "p5Chip good", children: [classicBadgesEarned, "/", lR.length, " ", G("rozet|badges")] }),
                        W.jsx("button", { type: "button", className: "p5Btn soft", onClick: () => openLearners?.(), children: G("Profil Değiştir|Switch Learner") })
                      ]
                    })
                  ]
                }),
                allCoreDone &&
                  W.jsxs("div", {
                    className: "p5CoreDoneBanner",
                    role: "status",
                    children: [
                      W.jsx("strong", { children: G("Ana program tamamlandı (%100) ✓|Core program complete (100%) ✓") }),
                      W.jsx("p", { style: { margin: "4px 0 0" }, children: G("48 ana görevin tamamını bitirdin! Ek deneyler, deney rotaları, uygulamalar ve kısa testler isteğe bağlı derinleşme içindir.|You finished all 48 core missions! Extra experiments, trails, hands-on practice and quizzes are optional enrichment.") })
                    ]
                  }),
                W.jsxs("div", {
                  className: "p5Grid3",
                  children: [
                    W.jsxs("div", {
                      className: "p5Stat",
                      children: [
                        W.jsx("small", { children: G("Ana görev ilerlemem|My core mission progress") }),
                        W.jsx("b", { children: p5FmtPct(corePct) }),
                        W.jsx("div", { className: "p5Bar", style: { marginTop: "6px" }, children: W.jsx("i", { style: { width: corePct + "%" } }) }),
                        W.jsx("span", { children: `${coreDone}/${sum.coreTotal} ${G("ana görev tamamlandı|core missions done")} · ${extraDone}/${sum.extraTotal} ${G("ek (isteğe bağlı)|extra (optional)")}` })
                      ]
                    }),
                    W.jsxs("div", {
                      className: "p5Stat",
                      children: [
                        W.jsx("small", { children: G("Bu haftaki ilerlemem|This week’s progress") }),
                        W.jsx("b", { children: allCoreDone ? "12/12 ✓" : `${weekCore}/${Academy.coreCount}` }),
                        W.jsx("div", { className: "p5Bar", style: { marginTop: "6px" }, children: W.jsx("i", { style: { width: (allCoreDone ? 100 : weekPct) + "%" } }) }),
                        W.jsx("span", { children: allCoreDone ? G("Tüm 12 hafta tamamlandı|All 12 weeks completed") : `${G("Hafta |Week ")}${activeWeek} · ${G(pf[activeSlot]?.[0] || "")}` })
                      ]
                    }),
                    W.jsxs("div", {
                      className: "p5Stat",
                      children: [
                        W.jsx("small", { children: G("Kazandığım XP|XP earned") }),
                        W.jsx("b", { children: `${xp} XP` }),
                        W.jsx("span", { children: `${completedWeeks}/12 ${G("hafta tamamlandı|weeks done")} · ${classicBadgesEarned}/${lR.length} ${G("rozet|badges")}` })
                      ]
                    })
                  ]
                }),
                W.jsxs("details", {
                  className: "p5Details",
                  style: { marginTop: "12px" },
                  children: [
                    W.jsx("summary", { children: G("Ayrıntılı ilerleme ve ağırlıklı hesaplama|Detailed progress & weighted breakdown") }),
                    W.jsxs("div", {
                      className: "p5DetailsBody",
                      children: [
                        W.jsxs("div", {
                          className: "p5Grid4",
                          children: [
                            W.jsxs("div", {
                              className: "p5Stat",
                              children: [
                                W.jsx("small", { children: G("Ağırlıklı Genel İlerleme|Weighted Overall Progress") }),
                                W.jsx("b", { children: p5FmtPct(analytics.completionPct) }),
                                W.jsx("div", { className: "p5Bar", style: { marginTop: "6px" }, children: W.jsx("i", { style: { width: analytics.completionPct + "%" } }) }),
                                W.jsx("span", { children: `${coreDone}/${sum.coreTotal} ${G("ana|core")} · ${extraDone}/${sum.extraTotal} ${G("ek|extra")} · ${analytics.totalQAns}/144 ${G("soru|quiz")}` })
                              ]
                            }),
                            W.jsxs("div", {
                              className: "p5Stat",
                              children: [
                                W.jsx("small", { children: G("Test başarım|Quiz accuracy") }),
                                W.jsx("b", { children: analytics.masteryPct == null ? G("Henüz yok|Unassessed") : p5FmtPct(analytics.masteryPct) }),
                                W.jsxs("span", { children: [analytics.totalQCorrect, "/", analytics.totalQAns, " ", G("doğru soru|correct quiz items")] }),
                                W.jsx("span", { children: G(p5LevelLabel(analytics.overallStatus)) }),
                                analytics.firstPct != null && W.jsx("small", { children: G("İlk → son yanıt|First → latest") + " · " + p5FmtPct(analytics.firstPct) + " → " + p5FmtPct(analytics.masteryPct) })
                              ]
                            }),
                            W.jsxs("div", {
                              className: "p5Stat",
                              children: [
                                W.jsx("small", { children: G("Deney ve Uygulamalar|Trails & Practicals") }),
                                W.jsxs("b", { children: [analytics.totalP3Done, "/12 · ", analytics.totalP4Pass, "/12"] }),
                                W.jsxs("span", { children: [notebookEntries.length, " ", G("defter kaydı|notebook records")] })
                              ]
                            }),
                            W.jsxs("div", {
                              className: "p5Stat",
                              children: [
                                W.jsx("small", { children: G("Tekrar & Sözlük|Review & Glossary") }),
                                W.jsxs("b", { children: [pendingMistakesCount, " · ", Object.values(store.glossary || {}).filter(v => v.status === "learned").length, "/96"] }),
                                W.jsx("span", { children: G("Bekleyen yanlış · Öğrenilen kavram|Pending mistakes · Learned terms") })
                              ]
                            })
                          ]
                        }),
                        W.jsx("p", {
                          className: "smallTxt",
                          style: { marginTop: "10px", marginBottom: 0 },
                          children: G("Ağırlıklı genel yüzde: Ana görevler %40 + Uygulama %20 + Deney rotası %15 + Yanıtlanan sorular %15 + İsteğe bağlı ek deneyler %10. Ana görev tamamlama oranıyla ayrı gösterilir.|Weighted overall %: Core missions 40% + Practicals 20% + Trails 15% + Questions attempted 15% + Optional extras 10%. Core mission % is shown separately.")
                        })
                      ]
                    })
                  ]
                }),
                W.jsxs("div", {
                  className: "p5Actions",
                  style: { marginTop: "12px" },
                  children: [
                    W.jsx("button", { type: "button", className: "p5Btn primary", onClick: () => setSection("outcomes"), children: G("Kazanımlarımı İncele|View My Outcomes") }),
                    W.jsx("button", { type: "button", className: "p5Btn soft", onClick: () => setSection("recommendations"), children: G("Önerilen Görevler|Recommended Tasks") }),
                    W.jsx("button", { type: "button", className: "p5Btn", onClick: () => setSection("mistakes"), children: G("Yanlışlarım|My Mistakes") + (pendingMistakesCount ? " (" + pendingMistakesCount + ")" : "") }),
                    W.jsx("button", { type: "button", className: "p5Btn", onClick: () => setSection("glossary"), children: G("Kavram Sözlüğüm|AI Glossary") })
                  ]
                })
              ]
            }),

            W.jsxs("section", {
              className: "p5Card",
              children: [
                W.jsxs("div", {
                  className: "p5HeadRow",
                  children: [
                    W.jsx("h3", { children: G("Klasik Akademi Rozetleri ve Sertifikalar|Classic Academy Badges & Certificates") }),
                    W.jsxs("small", { className: "smallTxt", children: [G("Toplam süre|Total time"), ": ", sR(oR(user))] })
                  ]
                }),
                W.jsx("div", {
                  className: "badgesRack",
                  children: lR.map((lbl, bi) => W.jsx(wR, { p: user, i: bi, onClick: () => setClassicBadge(bi) }, bi))
                })
              ]
            })
          ]
        }),

      section === "outcomes" && W.jsx(P5OutcomesView, { analytics, move }),
      section === "notebook" && W.jsx(P5NotebookView, { entries: notebookEntries, store, updateStore, move, openP5Print: setP5Print, who: U.who, groupName: user.group }),
      section === "glossary" && W.jsx(P5GlossaryView, { review:target?.actionType==="glossary", store, updateStore, move }),
      section === "mistakes" && W.jsx(P5MistakesView, { retryLab:target?.labIdx, user, redraw, notify }),
      section === "recommendations" && W.jsx(P5RecommendationsView, { recs, move, onSwitchSection: setSection }),
      section === "trends" && hasTrends && W.jsx(P5TrendsView, { user }),
      section === "badges" && hasBadges5D && W.jsx(P5MasteryBadgesView, { user, who: U.who, mode, store, onOpenClassic: setClassicBadge }),
      section === "portfolio" && hasPortfolio && W.jsx(P5PortfolioView, { user, who: U.who, mode, store, updateStore, analytics, notebookEntries, openP5Print: setP5Print, notify }, storeKey),

      classicBadge !== null &&
        W.jsxs(Sd, {
          title: lR[classicBadge],
          kind: "tone" + (classicBadge < 12 ? classicBadge : 0),
          close: () => setClassicBadge(null),
          children: [
            W.jsx("p", { children: G(uR[classicBadge]) }),
            dR(user)[classicBadge] &&
              W.jsxs("p", {
                className: "smallTxt",
                children: [G("İlerleme|Progress"), ": ", dR(user)[classicBadge][0], " / ", dR(user)[classicBadge][1]]
              }),
            dR(user)[classicBadge]?.[0] === dR(user)[classicBadge]?.[1] &&
              W.jsxs("button", {
                type: "button",
                className: "primary gapTop",
                onClick: () => {
                  let bIdx = classicBadge;
                  setClassicBadge(null);
                  setClassicPrint({ type: "cert", lab: bIdx < 12 ? bIdx : -1, p: user, name: U.who });
                },
                children: [W.jsx(wa, {}), G("Sertifikayı Yazdır|Print Certificate")]
              })
          ]
        }),

      classicPrint && W.jsx(mz, { ...classicPrint, close: () => setClassicPrint(null) }),
      p5Print && W.jsx(P5PrintModal, { ...p5Print, close: () => setP5Print(null) })
    ]
  });
}
