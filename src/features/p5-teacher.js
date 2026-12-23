/*
 * Kodera AI Lab — Phase 5 Teacher Dashboard (`P5TeacherDashboard`)
 *
 * Unifies existing classroom roster/assignment/analysis/classic print tools (`yz`, `bz`, `xz`,
 * `gz`, `_z`, `vz`, `mz`) with Phase 5A (Lesson Plans, Prep Guides, Teacher Q&A + Answer Packs,
 * Misconceptions), Phase 5B (Printable Worksheets, Separate Answer Keys, Interactive Rubrics),
 * and Phase 5D (Class Outcome Analytics, Export/Bulk Import, Student Reports).
 */

function p5ReadChecklist(labIdx) {
  try {
    let raw = JSON.parse(localStorage.getItem("kodera.p5.prepcheck.v1") || "{}");
    return raw && typeof raw === "object" && raw[labIdx] && typeof raw[labIdx] === "object" ? raw[labIdx] : {};
  } catch {
    return {};
  }
}

function p5SaveChecklist(labIdx, map) {
  try {
    let raw = JSON.parse(localStorage.getItem("kodera.p5.prepcheck.v1") || "{}");
    if (!raw || typeof raw !== "object") raw = {};
    raw[labIdx] = map;
    localStorage.setItem("kodera.p5.prepcheck.v1", JSON.stringify(raw));
    return !0;
  } catch {
    return !1;
  }
}

function P5LessonPlanView({ labIdx, openP5Print }) {
  let pack = window.__KODERA_P5_TEACHER__?.[labIdx];
  if (!pack) {
    return W.jsx("div", { className: "p5Empty", children: W.jsx("p", { children: G("Ders planı bulunamadı.|Lesson plan unavailable.") }) });
  }
  let ls = pack.lesson;
  let sum1 = ls.session1.reduce((acc, s) => acc + s.min, 0);
  let sum2 = ls.session2.reduce((acc, s) => acc + s.min, 0);

  function renderSession(title, steps, sum) {
    return W.jsxs("div", {
      className: "p5SessionBox",
      children: [
        W.jsxs("div", {
          className: "p5SessionHead",
          children: [
            W.jsx("h3", { children: G(title) }),
            W.jsxs("span", { className: "p5Chip accent", children: [sum, " ", G("dakika|minutes")] })
          ]
        }),
        steps.map((st, idx) =>
          W.jsxs("div", {
            className: "p5StepRow",
            children: [
              W.jsxs("div", { className: "p5StepTime", children: [st.min, " ", G("dk|min")] }),
              W.jsxs("div", {
                className: "p5StepBody",
                children: [
                  W.jsx("h4", { children: G(st.phase) }),
                  W.jsxs("div", {
                    className: "p5ActPair",
                    children: [
                      W.jsxs("div", {
                        className: "p5ActBox",
                        children: [W.jsx("strong", { children: G("Öğretmen Etkinliği|Teacher Activity") }), G(st.teacher)]
                      }),
                      W.jsxs("div", {
                        className: "p5ActBox",
                        children: [W.jsx("strong", { children: G("Öğrenci Etkinliği|Student Activity") }), G(st.student)]
                      })
                    ]
                  })
                ]
              })
            ]
          }, idx)
        )
      ]
    });
  }

  return W.jsxs("div", {
    className: "tone" + labIdx,
    children: [
      W.jsxs("section", {
        className: "p5Card",
        children: [
          W.jsxs("div", {
            className: "p5HeadRow",
            children: [
              W.jsxs("div", {
                children: [
                  W.jsxs("div", { className: "p5Eyebrow", children: [G("Hafta|Week"), " ", pack.week, " · ", G(ls.grade + ". sınıf|Grades " + ls.grade), " · ", sum1 + sum2, " ", G("dk (2 × 40)|min (2 × 40)")] }),
                  W.jsx("h2", { children: G(ls.title) })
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
                        title: "Ders Planı · " + G(pf[labIdx][0]) + "|Lesson Plan · " + G(pf[labIdx][0]),
                        docName: "Kodera-DersPlani-Lab" + (labIdx + 1),
                        pages: p5BuildLessonPrintPages(labIdx)
                      }),
                    children: [W.jsx(wa, {}), G("Ders Planını Yazdır / PDF|Print / PDF Lesson Plan")]
                  })
                ]
              })
            ]
          }),
          W.jsxs("div", {
            className: "p5Grid4",
            children: [
              W.jsxs("div", { className: "p5Stat", children: [W.jsx("small", { children: G("Toplam Süre|Total Duration") }), W.jsxs("b", { children: [sum1 + sum2, " ", G("dk|min")] }), W.jsx("span", { children: "2 × 40 " + G("dk|min") })] }),
              W.jsxs("div", { className: "p5Stat", children: [W.jsx("small", { children: G("Sınıf Seviyesi|Grade Level") }), W.jsx("b", { children: ls.grade }), W.jsx("span", { children: G("Ortaokul|Middle school") })] }),
              W.jsxs("div", { className: "p5Stat", children: [W.jsx("small", { children: G("Ölçülebilir Kazanım|Outcomes") }), W.jsx("b", { children: ls.outcomes.length }), W.jsx("span", { children: G("Soru ve deneylerle eşli|Mapped to quizzes & labs") })] }),
              W.jsxs("div", { className: "p5Stat", children: [W.jsx("small", { children: G("Temel Kavram|Key Concepts") }), W.jsx("b", { children: ls.concepts.length }), W.jsx("span", { children: G("Sözlükle bağlantılı|Linked to glossary") })] })
            ]
          }),
          W.jsxs("div", {
            className: "p5Grid2",
            style: { marginTop: "14px" },
            children: [
              W.jsxs("div", {
                children: [
                  W.jsx("h3", { children: G("Öğrenme Hedefleri|Learning Objectives") }),
                  W.jsx("ul", { className: "p5List", children: ls.objectives.map((o, i) => W.jsx("li", { children: G(o) }, i)) }),
                  W.jsx("h3", { style: { marginTop: "14px" }, children: G("Ön Koşul Bilgiler|Prerequisites") }),
                  W.jsx("ul", { className: "p5List", children: ls.prerequisites.map((o, i) => W.jsx("li", { children: G(o) }, i)) }),
                  W.jsx("h3", { style: { marginTop: "14px" }, children: G("Gerekli Materyaller|Materials") }),
                  W.jsx("ul", { className: "p5List", children: ls.materials.map((o, i) => W.jsx("li", { children: G(o) }, i)) })
                ]
              }),
              W.jsxs("div", {
                children: [
                  W.jsx("h3", { children: G("Ölçülebilir Kazanımlar|Measurable Outcomes") }),
                  ls.outcomes.map(o =>
                    W.jsxs("div", {
                      className: "p5OutcomeRow",
                      children: [W.jsx("span", { className: "p5OutcomeId", children: o.id }), W.jsx("span", { children: G(o.text) })]
                    }, o.id)
                  ),
                  W.jsx("h3", { style: { marginTop: "14px" }, children: G("Temel Kavramlar|Core Concepts") }),
                  W.jsx("div", {
                    className: "p5Chips",
                    children: ls.concepts.map((c, i) => W.jsx("span", { className: "p5Chip accent", children: G(c) }, i))
                  }),
                  W.jsx("h3", { style: { marginTop: "14px" }, children: G("Öğretim Yöntemleri|Instructional Methods") }),
                  W.jsx("div", {
                    className: "p5Chips",
                    children: ls.methods.map((m, i) => W.jsx("span", { className: "p5Chip", children: G(m) }, i))
                  })
                ]
              })
            ]
          }),
          renderSession("Birinci Ders · 40 Dakika (Kavram & Rehberli Simülasyon)|Session 1 · 40 Minutes (Concepts & Guided Simulation)", ls.session1, sum1),
          renderSession("İkinci Ders · 40 Dakika (Aşama 3 Deney Rotası & Aşama 4 Uygulama)|Session 2 · 40 Minutes (Phase 3 Trail & Phase 4 Hands-on)", ls.session2, sum2)
        ]
      }),
      W.jsxs("section", {
        className: "p5Card",
        children: [
          W.jsx("h3", { children: G("Farklılaştırılmış Öğretim Önerileri|Differentiated Instruction") }),
          W.jsxs("div", {
            className: "p5Grid3",
            style: { marginTop: "10px" },
            children: [
              W.jsxs("div", { className: "p5AnsCell", children: [W.jsx("b", { children: G("Destekleyici Düzey|Support") }), G(ls.differentiation.support)] }),
              W.jsxs("div", { className: "p5AnsCell", children: [W.jsx("b", { children: G("Temel Düzey|Core") }), G(ls.differentiation.core)] }),
              W.jsxs("div", { className: "p5AnsCell", children: [W.jsx("b", { children: G("Derinleştirme / İleri|Extension") }), G(ls.differentiation.extension)] })
            ]
          }),
          W.jsxs("div", {
            className: "p5Grid2",
            style: { marginTop: "12px" },
            children: [
              W.jsxs("div", { className: "p5AnsCell", children: [W.jsx("b", { children: G("Ölçme ve Değerlendirme|Assessment") }), G(ls.assessment)] }),
              W.jsxs("div", { className: "p5AnsCell", children: [W.jsx("b", { children: G("Ders Sonu Değerlendirmesi & Kapanış|Lesson Closure") }), G(ls.closure)] })
            ]
          })
        ]
      })
    ]
  });
}

function P5PrepGuideView({ labIdx }) {
  let pack = window.__KODERA_P5_TEACHER__?.[labIdx];
  let [checks, setChecks] = x.useState(() => p5ReadChecklist(labIdx));
  let [storageErr, setStorageErr] = x.useState(!1);

  x.useEffect(() => {
    setChecks(p5ReadChecklist(labIdx));
  }, [labIdx]);

  if (!pack) return null;
  let pr = pack.prep;
  let doneCount = pr.checklist.filter((_, idx) => !!checks[idx]).length;

  function toggleItem(idx) {
    let next = { ...checks, [idx]: !checks[idx] };
    setChecks(next);
    if (!p5SaveChecklist(labIdx, next)) setStorageErr(!0);
  }

  return W.jsxs("div", {
    className: "tone" + labIdx,
    children: [
      W.jsxs("section", {
        className: "p5Card",
        children: [
          W.jsxs("div", {
            className: "p5HeadRow",
            children: [
              W.jsxs("div", {
                children: [
                  W.jsx("div", { className: "p5Eyebrow", children: G("Ders Öncesi Hazırlık Rehberi|Pre-Lesson Preparation Guide") }),
                  W.jsx("h2", { children: G(pf[labIdx][0]) })
                ]
              }),
              W.jsxs("span", {
                className: "p5Chip " + (doneCount === pr.checklist.length ? "good" : "accent"),
                children: [G("Kontrol Listesi|Checklist"), ": ", doneCount, "/", pr.checklist.length]
              })
            ]
          }),
          W.jsxs("div", {
            className: "p5Grid2",
            children: [
              W.jsxs("div", {
                children: [
                  W.jsx("h3", { children: G("Ders Öncesi Kontrol Listesi|Pre-Lesson Checklist") }),
                  pr.checklist.map((item, idx) =>
                    W.jsxs("label", {
                      className: "p5CheckRow" + (checks[idx] ? " checked" : ""),
                      children: [
                        W.jsx("input", { type: "checkbox", checked: !!checks[idx], onChange: () => toggleItem(idx) }),
                        W.jsx("span", { children: G(item) })
                      ]
                    }, idx)
                  ),
                  storageErr && W.jsx("p", { className: "smallTxt", children: G("Not: Tarayıcı depolaması kapalı olduğu için işaretler geçicidir.|Note: Browser storage unavailable; ticks are temporary.") }),
                  W.jsx("h3", { style: { marginTop: "15px" }, children: G("Kullanılacak Simülasyonlar|Simulations Used") }),
                  W.jsx("ul", { className: "p5List", children: pr.simulations.map((s, i) => W.jsx("li", { children: G(s) }, i)) })
                ]
              }),
              W.jsxs("div", {
                children: [
                  W.jsx("h3", { children: G("Teknik Hazırlıklar|Technical Preparation") }),
                  W.jsx("ul", { className: "p5List", children: pr.tech.map((t, i) => W.jsx("li", { children: G(t) }, i)) }),
                  W.jsx("h3", { style: { marginTop: "14px" }, children: G("Gerekli Araçlar|Required Tools") }),
                  W.jsx("ul", { className: "p5List", children: pr.tools.map((t, i) => W.jsx("li", { children: G(t) }, i)) }),
                  W.jsx("h3", { style: { marginTop: "14px" }, children: G("Sınıf Düzeni & Çalışma Biçimi|Seating & Grouping") }),
                  W.jsxs("div", { className: "p5AnsCell", style: { marginTop: "8px" }, children: [W.jsx("b", { children: G("Sınıf Düzeni|Seating") }), G(pr.seating)] }),
                  W.jsxs("div", { className: "p5AnsCell", style: { marginTop: "8px" }, children: [W.jsx("b", { children: G("Bireysel Çalışma|Individual Work") }), G(pr.grouping.individual)] }),
                  W.jsxs("div", { className: "p5AnsCell", style: { marginTop: "8px" }, children: [W.jsx("b", { children: G("Eşli / Grup Çalışması|Pair / Group Work") }), G(pr.grouping.group)] })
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
            className: "p5Grid2",
            children: [
              W.jsxs("div", {
                children: [
                  W.jsx("h3", { children: G("Muhtemel Teknik / Pedagojik Sorunlar ve Çözümleri|Troubleshooting") }),
                  pr.troubleshooting.map((tr, i) =>
                    W.jsxs("div", {
                      className: "p5AnsCell",
                      style: { marginTop: "8px" },
                      children: [
                        W.jsx("b", { children: G("Sorun|Issue") + ": " + G(tr.issue) }),
                        W.jsx("div", { children: G("Çözüm|Fix") + ": " + G(tr.fix) })
                      ]
                    }, i)
                  )
                ]
              }),
              W.jsxs("div", {
                children: [
                  W.jsx("h3", { children: G("İnternet / Bilgisayar Sorunu İçin Alternatif Etkinlik|Unplugged / Offline Alternative") }),
                  W.jsxs("div", {
                    className: "p5AnsCell warnBox",
                    style: { marginTop: "8px" },
                    children: [
                      W.jsx("b", { children: G("Bilgisayarsız Sınıf Uygulaması|Unplugged Classroom Activity") }),
                      G(pr.offline)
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

function P5TeacherQAView({ labIdx }) {
  let pack = window.__KODERA_P5_TEACHER__?.[labIdx];
  let [cat, setCat] = x.useState("all");
  let [search, setSearch] = x.useState("");
  let [openMap, setOpenMap] = x.useState({});
  let [showAll, setShowAll] = x.useState(!1);

  x.useEffect(() => {
    setOpenMap({});
    setShowAll(!1);
  }, [labIdx]);

  if (!pack) return null;

  const CATS = [
    ["all", "Tümü (12)|All (12)"],
    ["prior", "Ön Bilgi (3)|Prior Knowledge (3)"],
    ["explore", "Keşfetme (3)|Exploration (3)"],
    ["analyze", "Analiz & Yorum (3)|Analysis (3)"],
    ["transfer", "Günlük Hayat Transferi (3)|Daily-Life Transfer (3)"]
  ];
  const CAT_LABEL = {
    prior: "Ön Bilgi|Prior Knowledge",
    explore: "Keşfetme|Exploration",
    analyze: "Analiz & Yorum|Analysis",
    transfer: "Transfer|Transfer"
  };

  let needle = search.trim().toLocaleLowerCase("tr");
  let filtered = pack.questions.filter(item => {
    if (cat !== "all" && item.cat !== cat) return !1;
    if (!needle) return !0;
    return (G(item.q) + " " + G(item.expected) + " " + G(item.bloom) + " " + G(item.step)).toLocaleLowerCase("tr").includes(needle);
  });

  function toggleAll() {
    let next = !showAll;
    setShowAll(next);
    let m = {};
    if (next) pack.questions.forEach(q => { m[q.id] = !0; });
    setOpenMap(m);
  }

  return W.jsxs("section", {
    className: "p5Card tone" + labIdx,
    children: [
      W.jsxs("div", {
        className: "p5HeadRow",
        children: [
          W.jsxs("div", {
            children: [
              W.jsx("div", { className: "p5Eyebrow", children: G("Öğretmen Soruları ve Beklenen Öğrenci Cevapları|Teacher Questions & Expected Student Answers") }),
              W.jsxs("h2", { children: [G(pf[labIdx][0]), " · ", pack.questions.length, " ", G("Soru|Questions")] })
            ]
          }),
          W.jsxs("div", {
            className: "p5Actions",
            children: [
              W.jsx("button", {
                type: "button",
                className: "p5Btn " + (showAll ? "primary" : "soft"),
                onClick: toggleAll,
                "aria-pressed": showAll,
                children: G(showAll ? "Tüm Cevapları Gizle|Hide All Answers" : "Tüm Cevapları Göster|Show All Answers")
              })
            ]
          })
        ]
      }),
      W.jsxs("div", {
        className: "p5FilterBar",
        children: [
          CATS.map(([k, lbl]) =>
            W.jsx("button", {
              type: "button",
              className: "p5FilterBtn" + (cat === k ? " active" : ""),
              onClick: () => setCat(k),
              "aria-pressed": cat === k,
              children: G(lbl)
            }, k)
          ),
          W.jsx("input", {
            type: "search",
            className: "p5Search",
            value: search,
            onChange: e => setSearch(e.target.value),
            placeholder: G("Soru, Bloom düzeyi veya ders adımı ara...|Search questions, Bloom level, or step..."),
            "aria-label": G("Öğretmen sorularında ara|Search teacher questions")
          })
        ]
      }),
      filtered.length === 0
        ? W.jsx("div", { className: "p5Empty", children: W.jsx("p", { children: G("Aramanızla eşleşen soru bulunamadı.|No matching questions found.") }) })
        : filtered.map((item, idx) => {
            let isOpen = !!openMap[item.id];
            return W.jsxs("article", {
              className: "p5QaCard",
              children: [
                W.jsxs("div", {
                  className: "p5QaTop",
                  children: [
                    W.jsx("span", { className: "p5OutcomeId", children: "#" + (idx + 1) }),
                    W.jsx("span", { className: "p5Chip accent", children: G(CAT_LABEL[item.cat]) }),
                    W.jsx("span", { className: "p5Chip good", children: "Bloom: " + G(item.bloom) }),
                    W.jsx("span", { className: "p5Chip muted", children: G(item.step) })
                  ]
                }),
                W.jsx("p", { className: "p5QaQ", children: G(item.q) }),
                W.jsx("button", {
                  type: "button",
                  className: "p5Btn soft",
                  "aria-expanded": isOpen,
                  onClick: () => setOpenMap(prev => ({ ...prev, [item.id]: !prev[item.id] })),
                  children: G(isOpen ? "Beklenen Cevabı Gizle ▲|Hide Expected Answer ▲" : "Beklenen Cevap ve Yönlendirme ▼|Show Expected Answer & Guidance ▼")
                }),
                isOpen &&
                  W.jsxs("div", {
                    className: "p5QaAns",
                    children: [
                      W.jsxs("div", {
                        className: "p5AnsCell full",
                        children: [W.jsx("b", { children: G("Beklenen Öğrenci Cevabı|Expected Student Answer") }), G(item.expected)]
                      }),
                      W.jsxs("div", {
                        className: "p5AnsCell",
                        children: [
                          W.jsx("b", { children: G("Kabul Edilebilir Alternatifler|Acceptable Alternatives") }),
                          W.jsx("ul", { className: "p5List", children: item.alternatives.map((a, ai) => W.jsx("li", { children: G(a) }, ai)) })
                        ]
                      }),
                      W.jsxs("div", {
                        className: "p5AnsCell warnBox",
                        children: [W.jsx("b", { children: G("Eksik / Yüzeysel Cevap Örneği|Incomplete Answer Example") }), G(item.incomplete)]
                      }),
                      W.jsxs("div", {
                        className: "p5AnsCell",
                        children: [W.jsx("b", { children: G("Yanlış Cevapta Yönlendirici Soru|Guiding Prompt if Wrong") }), G(item.prompt)]
                      }),
                      W.jsxs("div", {
                        className: "p5AnsCell",
                        children: [W.jsx("b", { children: G("Öğretmene Pedagojik Not|Pedagogical Note") }), G(item.pedagogy)]
                      })
                    ]
                  })
              ]
            }, item.id);
          })
    ]
  });
}

function P5MisconceptionsView({ labIdx }) {
  let pack = window.__KODERA_P5_TEACHER__?.[labIdx];
  if (!pack) return null;
  return W.jsxs("section", {
    className: "p5Card tone" + labIdx,
    children: [
      W.jsxs("div", {
        className: "p5HeadRow",
        children: [
          W.jsxs("div", {
            children: [
              W.jsx("div", { className: "p5Eyebrow", children: G("Yaygın Kavram Yanılgıları ve Düzeltme Stratejileri|Common Misconceptions & Remediation") }),
              W.jsxs("h2", { children: [G(pf[labIdx][0]), " · ", pack.misconceptions.length, " ", G("Kavram Yanılgısı|Misconceptions")] })
            ]
          })
        ]
      }),
      pack.misconceptions.map((m, idx) =>
        W.jsxs("article", {
          className: "p5MiscCard",
          children: [
            W.jsxs("p", {
              className: "p5MiscBelief",
              children: [
                W.jsx("span", { className: "p5Chip warn", style: { marginRight: "8px" }, children: G("Yanılgı|Misconception") + " #" + (idx + 1) }),
                "“",
                G(m.belief),
                "”"
              ]
            }),
            W.jsxs("div", {
              className: "p5MiscGrid",
              children: [
                W.jsxs("div", { className: "p5AnsCell", children: [W.jsx("b", { children: G("Muhtemel Nedeni|Likely Cause") }), G(m.cause)] }),
                W.jsxs("div", { className: "p5AnsCell", children: [W.jsx("b", { children: G("Bilimsel Doğru Açıklama|Scientifically Accurate Explanation") }), G(m.truth)] }),
                W.jsxs("div", { className: "p5AnsCell warnBox", children: [W.jsx("b", { children: G("Yanılgıyı Ortaya Çıkaran Soru|Diagnostic Probe Question") }), G(m.probe)] }),
                W.jsxs("div", { className: "p5AnsCell", children: [W.jsx("b", { children: G("Düzeltici Simülasyon / Etkinlik|Corrective Simulation / Activity") }), G(m.fix)] })
              ]
            })
          ]
        }, m.id)
      )
    ]
  });
}

function P5TeacherDashboard() {
  let { user: e, redraw: t } = pd();
  let [groupKey, setGroupKey] = x.useState(e.group);
  let groupObj = U.groups[groupKey] || U.groups[e.group];
  let rows = Object.entries(U.users).filter(([, u]) => u.group === groupKey);
  let [labIdx, setLabIdx] = x.useState(groupObj.lab || 0);
  let [section, setSection] = x.useState("overview");
  let [modal, setModal] = x.useState("");
  let [person, setPerson] = x.useState(null);
  let [classicPrint, setClassicPrint] = x.useState(null);
  let [p5Print, setP5Print] = x.useState(null);

  let closeModal = () => setModal("");
  function pickGroup(g) {
    setGroupKey(g);
    if (U.groups[g]) setLabIdx(U.groups[g].lab || 0);
  }

  let has5B = typeof P5WorksheetsView === "function";
  let has5D = typeof P5ClassAnalyticsView === "function";

  let navItems = [
    ["overview", "Genel Bakış|Overview"],
    ["lessons", "Ders Planları|Lesson Plans"],
    ["prep", "Hazırlık Rehberleri|Prep Guides"],
    ["qa", "Soru ve Cevaplar|Q&A Guide"],
    ["misconceptions", "Kavram Yanılgıları|Misconceptions"]
  ];
  if (has5B) {
    navItems.push(
      ["worksheets", "Çalışma Kâğıtları|Worksheets"],
      ["keys", "Cevap Anahtarları|Answer Keys"],
      ["rubrics", "Rubrikler|Rubrics"]
    );
  }
  if (has5D) {
    navItems.push(
      ["analytics", "Sınıf Analizi|Class Analytics"],
      ["reports", "Öğrenci Raporları|Student Reports"]
    );
  } else {
    navItems.push(
      ["classicAnalysis", "Öğrenme Analizi|Learning Analysis"],
      ["classicMaterials", "Hızlı Yazdır|Quick Print"]
    );
  }

  let needsLabBar = ["lessons", "prep", "qa", "misconceptions", "worksheets", "keys", "rubrics", "classicAnalysis", "classicMaterials"].includes(section);

  return W.jsxs("div", {
    className: "p5Shell",
    children: [
      !xu && W.jsxs("div",{className:"line spread gapBottom",children:[
        W.jsx("small",{children:G("Öğretmen alanı bu tarayıcıda çalışır. Ortak cihazlarda takma ad kullan. Bu görünüm parola korumalı değildir.|Local teacher area. Use aliases on shared devices. This view has no password protection.")}),
        W.jsx("a",{className:"btn",href:location.pathname+"#home",children:G("Öğrenci görünümüne dön|Return to student view")})
      ]}),
      !xu && W.jsx(K6PilotEntry,{}),
      W.jsxs("div", {
        className: "deskTitle",
        children: [
          W.jsxs("div", {
            children: [
              W.jsx("div", { className: "littleHead", children: G("Kodera · Öğretmen Merkezi · 12 Haftalık Akademi|Kodera · Teacher Hub · 12-Week Academy") }),
              W.jsx("h1", { children: G("Öğretmen paneli|Teacher dashboard") })
            ]
          }),
          W.jsxs("div", {
            className: "line",
            children: [
              W.jsx("select", {
                value: groupKey,
                "aria-label": G("Sınıf|Class"),
                onChange: ev => pickGroup(ev.target.value),
                children: Object.entries(U.groups).map(([k, v]) =>
                  W.jsxs("option", { value: k, children: [k, v.archived ? G(" · arşiv| · archived") : ""] }, k)
                )
              }),
              !xu &&
                W.jsxs(W.Fragment, {
                  children: [
                    W.jsxs("button", { type: "button", onClick: () => setModal("group"), children: [W.jsx(Sa, {}), G("Yeni sınıf|New class")] }),
                    groupKey !== e.group &&
                      W.jsxs("button", {
                        type: "button",
                        onClick: () => {
                          groupObj.archived = !groupObj.archived;
                          t();
                        },
                        children: [W.jsx(k, {}), G(groupObj.archived ? "Geri getir|Unarchive" : "Arşivle|Archive")]
                      })
                  ]
                })
            ]
          })
        ]
      }),

      W.jsx("nav", {
        className: "p5NavWrap",
        "aria-label": G("Öğretmen paneli bölümleri|Teacher dashboard sections"),
        children: W.jsx("div", {
          className: "p5Nav",
          role: "tablist",
          children: navItems.map(([key, lbl]) =>
            W.jsx("button", {
              type: "button",
              role: "tab",
              "aria-selected": section === key,
              className: "p5NavBtn" + (section === key ? " active" : ""),
              onClick: () => setSection(key),
              children: G(lbl)
            }, key)
          )
        })
      }),

      needsLabBar &&
        W.jsx("div", {
          className: "p5LabStrip",
          role: "group",
          "aria-label": G("Laboratuvar seçimi|Select laboratory"),
          children: k7Weeks.map(idx => {
            const name=hz[idx];
            let wk = window.__KODERA_P5_TEACHER__?.[idx]?.week || idx + 1;
            return W.jsxs("button", {
              type: "button",
              className: "p5LabPill tone" + idx + (labIdx === idx ? " active" : ""),
              "aria-pressed": labIdx === idx,
              onClick: () => setLabIdx(idx),
              children: [W.jsxs("span", { className: "p5Wk", children: [G("H|W"), wk] }), G(name)]
            }, idx);
          })
        }),

      section === "overview" && W.jsx(yz, { rows: rows, g: groupKey, open: (m, p) => { setPerson(p); setModal(m); }, print: setClassicPrint }, groupKey),
      section === "lessons" && W.jsx(P5LessonPlanView, { labIdx: labIdx, openP5Print: setP5Print }),
      section === "prep" && W.jsx(P5PrepGuideView, { labIdx: labIdx }),
      section === "qa" && W.jsx(P5TeacherQAView, { labIdx: labIdx }),
      section === "misconceptions" && W.jsx(P5MisconceptionsView, { labIdx: labIdx }),
      section === "worksheets" && has5B && W.jsx(P5WorksheetsView, { labIdx: labIdx, openP5Print: setP5Print }),
      section === "keys" && has5B && W.jsx(P5AnswerKeysView, { labIdx: labIdx, openP5Print: setP5Print }),
      section === "rubrics" && has5B && W.jsx(P5RubricsView, { labIdx: labIdx, rows: rows, groupKey: groupKey, openP5Print: setP5Print }),
      section === "analytics" && has5D && W.jsx(P5ClassAnalyticsView, { rows: rows, groupKey: groupKey, labIdx: labIdx, setLabIdx: setLabIdx, openP5Print: setP5Print }),
      section === "reports" && has5D && W.jsx(P5StudentReportsView, { rows: rows, groupKey: groupKey, openPerson: p => { setPerson(p); setModal("person"); }, openClassicPrint: setClassicPrint, openP5Print: setP5Print }),
      section === "classicAnalysis" && W.jsx(bz, { rows: rows, i: labIdx }),
      section === "classicMaterials" && W.jsx(xz, { i: labIdx, print: setClassicPrint }),

      W.jsx("div", {
        className: "gapTop",
        children: W.jsx(q, {
          type: "plain",
          icon: Er,
          children: xu
            ? "Güncel kayıtlar için değişiklikleri kaydedip sayfayı yenile.|Sync and refresh for updated records."
            : "Bu uygulama yalnızca bu tarayıcıda (localStorage) çalışır; gerçek sunucu yetkilendirmesi veya otomatik çoklu cihaz sınıf eşitlemesi yoktur. Farklı cihazlardaki öğrenci kayıtları için dışa/içe aktarma kullanın ve takma ad tercih edin.|This app runs locally in this browser (localStorage) without server authentication or automatic multi-device sync. Use file export/import across devices and use student nicknames."
        })
      }),

      (modal === "group" || modal === "learner") && W.jsx(gz, { g: groupKey, close: closeModal, pick: pickGroup, groupMode: modal === "group" }),
      modal === "assign" && W.jsx(_z, { g: groupKey, close: () => { setLabIdx(groupObj.lab); closeModal(); } }),
      modal === "person" && W.jsx(vz, { name: person, print: setClassicPrint, close: closeModal }),
      classicPrint && W.jsx(mz, { ...classicPrint, close: () => setClassicPrint(null) }),
      p5Print && W.jsx(P5PrintModal, { ...p5Print, close: () => setP5Print(null) })
    ]
  });
}
