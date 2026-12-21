/*
 * Kodera AI Lab — Phase 5 Shared A4 Print & PDF Preview Portal
 *
 * Reuses Kodera's native `.paperDialog`, `#paperOutput`, `body.paperMode`,
 * and `@media print` A4 rules so every Phase 5 document (Lesson Plans,
 * 2-page Student Worksheets, Separate Answer Keys, Analytic Rubrics,
 * Experiment Notebook, Class/Student/Outcome Reports, Portfolios) renders
 * crisp, ink-friendly black-and-white A4 pages with zero app chrome.
 */

function P5PaperSheet({ title, sub, labIdx = -1, pageNum = 1, totalPages = 1, studentHeader = !1, children }) {
  let labLabel =
    Number.isInteger(labIdx) && labIdx >= 0 && pf[labIdx]
      ? "LAB " + (labIdx + 1 < 10 ? "0" : "") + (labIdx + 1) + " · " + G(pf[labIdx][0])
      : G("Kodera AI Lab · Eğitim Materyali|Kodera AI Lab · Education Material");
  return W.jsxs("article", {
    className: "paperPage p5Paper printTone" + (labIdx >= 0 ? labIdx : 0),
    children: [
      W.jsxs("div", {
        className: "paperTop",
        children: [
          W.jsxs("strong", { children: [W.jsx("i", { children: "K" }), " Kodera AI Lab"] }),
          W.jsx("div", { children: labLabel })
        ]
      }),
      W.jsxs("div", {
        className: "paperTitle",
        children: [
          W.jsx("h1", { children: G(title) }),
          W.jsx("div", { children: typeof sub === "string" ? G(sub) : sub })
        ]
      }),
      studentHeader &&
        W.jsxs("div", {
          className: "candidate",
          children: [
            G("Ad / Takma ad|Name / Nickname"),
            " ",
            W.jsx("i", {}),
            G("Sınıf|Class"),
            " ",
            W.jsx("i", {}),
            G("Tarih|Date"),
            " ",
            W.jsx("i", {})
          ]
        }),
      W.jsx("section", { className: "paperContent", children: children }),
      W.jsxs("div", {
        className: "paperBottom",
        children: [
          W.jsxs("span", { children: ["Kodera AI Lab · ", G("12 Haftalık Yapay Zekâ Akademisi|12-Week AI Academy")] }),
          W.jsxs("span", { children: [pageNum, " / ", totalPages] })
        ]
      })
    ]
  });
}

function P5PrintModal({ title, docName = "Kodera-Materyal", pages = [], close }) {
  let dlgRef = x.useRef(null);
  let scrollRef = x.useRef(null);
  let [pageIdx, setPageIdx] = x.useState(0);
  let [fitScale, setFitScale] = x.useState(1);
  let [zoomed, setZoomed] = x.useState(!1);

  let label = G(title || "A4 Baskı Önizleme|A4 Print Preview");
  let safePages = Array.isArray(pages) && pages.length ? pages : [];

  x.useLayoutEffect(() => {
    let el = dlgRef.current;
    if (!el) return;
    let prevFocus = document.activeElement;
    try { el.showModal(); } catch {}
    let ro = new ResizeObserver(entries => {
      let w = entries[0]?.contentRect?.width;
      if (w > 0) setFitScale(Math.min(1, (w - 24) / (18048 / 25.4)));
    });
    if (scrollRef.current) ro.observe(scrollRef.current);
    document.body.classList.add("paperMode");
    function onKey(ev) {
      if (ev.key === "ArrowRight") setPageIdx(v => Math.min(safePages.length - 1, v + 1));
      if (ev.key === "ArrowLeft") setPageIdx(v => Math.max(0, v - 1));
    }
    el.addEventListener("keydown", onKey);
    return () => {
      ro.disconnect();
      el.removeEventListener("keydown", onKey);
      document.body.classList.remove("paperMode");
      try { el.close(); } catch {}
      prevFocus?.focus?.({ preventScroll: !0 });
    };
  }, [safePages.length]);

  x.useEffect(() => {
    scrollRef.current?.scrollTo(0, 0);
  }, [pageIdx, zoomed]);

  let scale = zoomed ? 1 : fitScale;
  let cur = Math.max(0, Math.min(safePages.length - 1, pageIdx));

  return TR.createPortal(
    W.jsxs(W.Fragment, {
      children: [
        W.jsxs("dialog", {
          className: "paperDialog",
          ref: dlgRef,
          "aria-label": label,
          onCancel: ev => {
            ev.preventDefault();
            close();
          },
          children: [
            W.jsxs("div", {
              className: "printTools",
              children: [
                W.jsxs("div", {
                  className: "line",
                  children: [
                    W.jsx(vd, { icon: sl, label: "Kapat|Close", onClick: close }),
                    W.jsx("b", { children: label })
                  ]
                }),
                W.jsxs("div", {
                  className: "line",
                  children: [
                    W.jsx(vd, { label: "Önceki sayfa|Previous page", icon: lt, disabled: cur === 0, onClick: () => setPageIdx(cur - 1) }),
                    cur + 1,
                    "/",
                    safePages.length,
                    W.jsx(vd, { label: "Sonraki sayfa|Next page", icon: dt, disabled: cur + 1 >= safePages.length, onClick: () => setPageIdx(cur + 1) }),
                    fitScale < 1 && W.jsx(vd, { label: "Yakınlaştır|Zoom", icon: zoomed ? dl : ll, onClick: () => setZoomed(v => !v) })
                  ]
                }),
                W.jsxs("button", {
                  type: "button",
                  className: "primary",
                  onClick: () => {
                    if (!window.print) return;
                    let oldTitle = document.title;
                    document.title = docName;
                    setTimeout(() => {
                      window.print();
                      document.title = oldTitle;
                    }, 90);
                  },
                  children: [W.jsx(wa, {}), G("Yazdır / PDF|Print / PDF")]
                })
              ]
            }),
            W.jsx("div", {
              className: "paperScroll",
              ref: scrollRef,
              children: W.jsx("div", {
                className: "paperSpace",
                style: { height: (26400 / 25.4) * scale, width: (18048 / 25.4) * scale },
                children: W.jsx("div", {
                  style: { transform: "scale(" + scale + ")", transformOrigin: "left top" },
                  children: safePages[cur]
                })
              })
            }),
            W.jsxs("div", {
              className: "printHint",
              children: [
                G("PDF için yazıcı listesinden PDF olarak kaydet seçeneğini seç. A4 boyut kullan ve tarayıcı üst/alt bilgilerini kapat.|Choose Save as PDF in the print dialog. Use A4 paper and disable browser headers/footers."),
                " · ",
                safePages.length,
                " ",
                G("sayfa|page(s)")
              ]
            })
          ]
        }),
        W.jsx("div", { id: "paperOutput", "aria-hidden": "true", children: safePages })
      ]
    }),
    document.body
  );
}

// Build 2-page A4 Printable Lesson Plan + Prep Summary for any lab (0..11)
function p5BuildLessonPrintPages(labIdx) {
  let pack = window.__KODERA_P5_TEACHER__?.[labIdx];
  if (!pack) return [];
  let ls = pack.lesson;
  let pr = pack.prep;

  let page1 = W.jsxs(
    P5PaperSheet,
    {
      title: ls.title,
      sub: G("Hafta|Week") + " " + pack.week + " · " + G(ls.grade + ". sınıf|Grades " + ls.grade) + " · 2 × 40 " + G("dk|min"),
      labIdx: labIdx,
      pageNum: 1,
      totalPages: 2,
      children: [
        W.jsx("h2", { children: G("Öğrenme Hedefleri ve Ölçülebilir Kazanımlar|Learning Objectives & Measurable Outcomes") }),
        W.jsx("ul", {
          children: ls.objectives.map((o, i) => W.jsx("li", { children: G(o) }, i))
        }),
        W.jsxs("table", {
          className: "p5PaperTable",
          children: [
            W.jsx("thead", {
              children: W.jsxs("tr", {
                children: [W.jsx("th", { style: { width: "16%" }, children: G("Kod|Code") }), W.jsx("th", { children: G("Ölçülebilir Kazanım|Measurable Outcome") })]
              })
            }),
            W.jsx("tbody", {
              children: ls.outcomes.map(o =>
                W.jsxs("tr", { children: [W.jsx("td", { children: W.jsx("b", { children: o.id }) }), W.jsx("td", { children: G(o.text) })] }, o.id)
              )
            })
          ]
        }),
        W.jsxs("div", {
          className: "p5PaperBox",
          children: [
            W.jsxs("p", { children: [W.jsx("b", { children: G("Ön Koşullar|Prerequisites") + ": " }), ls.prerequisites.map(s => G(s)).join(" · ")] }),
            W.jsxs("p", { children: [W.jsx("b", { children: G("Temel Kavramlar|Key Concepts") + ": " }), ls.concepts.map(s => G(s)).join(", ")] }),
            W.jsxs("p", { children: [W.jsx("b", { children: G("Materyaller|Materials") + ": " }), ls.materials.map(s => G(s)).join(" · ")] }),
            W.jsxs("p", { children: [W.jsx("b", { children: G("Öğretim Yöntemleri|Methods") + ": " }), ls.methods.map(s => G(s)).join(" · ")] })
          ]
        }),
        W.jsx("h2", { children: G("1. Ders Planı (40 Dakika)|Session 1 Plan (40 Minutes)") }),
        W.jsxs("table", {
          className: "p5PaperTable",
          children: [
            W.jsx("thead", {
              children: W.jsxs("tr", {
                children: [
                  W.jsx("th", { style: { width: "10%" }, children: G("Süre|Time") }),
                  W.jsx("th", { style: { width: "22%" }, children: G("Aşama|Phase") }),
                  W.jsx("th", { children: G("Öğretmen Etkinliği|Teacher Activity") }),
                  W.jsx("th", { children: G("Öğrenci Etkinliği|Student Activity") })
                ]
              })
            }),
            W.jsx("tbody", {
              children: ls.session1.map((st, idx) =>
                W.jsxs("tr", {
                  children: [
                    W.jsx("td", { children: st.min + " " + G("dk|m") }),
                    W.jsx("td", { children: W.jsx("b", { children: G(st.phase) }) }),
                    W.jsx("td", { children: G(st.teacher) }),
                    W.jsx("td", { children: G(st.student) })
                  ]
                }, idx)
              )
            })
          ]
        })
      ]
    },
    "lp-1"
  );

  let page2 = W.jsxs(
    P5PaperSheet,
    {
      title: ls.title,
      sub: G("2. Ders, Farklılaştırma ve Hazırlık Özeti|Session 2, Differentiation & Prep Summary"),
      labIdx: labIdx,
      pageNum: 2,
      totalPages: 2,
      children: [
        W.jsx("h2", { children: G("2. Ders Planı (40 Dakika)|Session 2 Plan (40 Minutes)") }),
        W.jsxs("table", {
          className: "p5PaperTable",
          children: [
            W.jsx("thead", {
              children: W.jsxs("tr", {
                children: [
                  W.jsx("th", { style: { width: "10%" }, children: G("Süre|Time") }),
                  W.jsx("th", { style: { width: "22%" }, children: G("Aşama|Phase") }),
                  W.jsx("th", { children: G("Öğretmen Etkinliği|Teacher Activity") }),
                  W.jsx("th", { children: G("Öğrenci Etkinliği|Student Activity") })
                ]
              })
            }),
            W.jsx("tbody", {
              children: ls.session2.map((st, idx) =>
                W.jsxs("tr", {
                  children: [
                    W.jsx("td", { children: st.min + " " + G("dk|m") }),
                    W.jsx("td", { children: W.jsx("b", { children: G(st.phase) }) }),
                    W.jsx("td", { children: G(st.teacher) }),
                    W.jsx("td", { children: G(st.student) })
                  ]
                }, idx)
              )
            })
          ]
        }),
        W.jsx("h2", { children: G("Farklılaştırılmış Öğretim ve Değerlendirme|Differentiation & Assessment") }),
        W.jsxs("div", {
          className: "p5PaperBox",
          children: [
            W.jsxs("p", { children: [W.jsx("b", { children: G("Destek|Support") + ": " }), G(ls.differentiation.support)] }),
            W.jsxs("p", { children: [W.jsx("b", { children: G("Temel|Core") + ": " }), G(ls.differentiation.core)] }),
            W.jsxs("p", { children: [W.jsx("b", { children: G("Derinleştirme|Extension") + ": " }), G(ls.differentiation.extension)] }),
            W.jsxs("p", { children: [W.jsx("b", { children: G("Ölçme ve Değerlendirme|Assessment") + ": " }), G(ls.assessment)] }),
            W.jsxs("p", { children: [W.jsx("b", { children: G("Ders Sonu Kapanış|Closure") + ": " }), G(ls.closure)] })
          ]
        }),
        W.jsx("h2", { children: G("Çevrimdışı / Bilgisayarsız Alternatif Etkinlik|Unplugged / Offline Fallback") }),
        W.jsx("div", { className: "p5PaperBox", children: W.jsx("p", { children: G(pr.offline) }) })
      ]
    },
    "lp-2"
  );

  return [page1, page2];
}
