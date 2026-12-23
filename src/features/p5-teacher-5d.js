/*
 * Kodera AI Lab — Phase 5D Teacher Class Outcome Analytics (33.9),
 * Printable Class / Student / Outcome A4 Reports, CSV Export,
 * and Validated Multi-File Student Progress Bulk Import
 */

// Lab Mastery & Progress Grouped SVG Bar Chart
function P5LabMasteryBarSvg({ labStats }) {
  let W_SVG = 620;
  let H_SVG = 178;
  let padL = 36;
  let padR = 12;
  let padT = 22;
  let padB = 38;
  let plotW = W_SVG - padL - padR;
  let plotH = H_SVG - padT - padB;
  let slotW = plotW / 12;
  let bw = Math.min(14, slotW * 0.34);

  return W.jsxs("svg", {
    viewBox: "0 0 " + W_SVG + " " + H_SVG,
    className: "p5PrintSvg",
    style: { maxHeight: "200px" },
    role: "img",
    "aria-label": G("Laboratuvar Bazlı İlerleme ve Başarı Grafiği|Lab Progress and Mastery Bar Chart"),
    children: [
      W.jsx("rect", { x: padL, y: 4, width: 10, height: 10, rx: 2, fill: "#93c5fd" }),
      W.jsx("text", { x: padL + 14, y: 13, fontSize: 9.5, fill: "#334155", children: G("İlerleme %|Completion %") }),
      W.jsx("rect", { x: padL + 102, y: 4, width: 10, height: 10, rx: 2, fill: "#2563eb" }),
      W.jsx("text", { x: padL + 116, y: 13, fontSize: 9.5, fill: "#334155", children: G("Ölçülen Başarı %|Assessed Mastery %") }),
      [0, 50, 100].map((v, gi) => {
        let y = padT + plotH * (1 - v / 100);
        return W.jsxs("g", {
          children: [
            W.jsx("line", { x1: padL, y1: y, x2: W_SVG - padR, y2: y, stroke: "#d1d5db", strokeDasharray: "3 3", strokeWidth: 0.8 }),
            W.jsx("text", { x: padL - 5, y: y + 3, textAnchor: "end", fontSize: 9, fill: "#4b5563", children: v + "%" })
          ]
        }, gi);
      }),
      k7Order(labStats || []).map((lb, idx) => {
        let cx = padL + slotW * (idx + 0.5);
        let hc = Math.max(2, (lb.avgCompletionPct / 100) * plotH);
        let hm = lb.avgMasteryPct != null ? Math.max(2, (lb.avgMasteryPct / 100) * plotH) : 0;
        return W.jsxs("g", {
          children: [
            W.jsx("rect", { x: cx - bw - 1.5, y: padT + plotH - hc, width: bw, height: hc, rx: 2.5, fill: "#93c5fd" }),
            hm > 0
              ? W.jsx("rect", { x: cx + 1.5, y: padT + plotH - hm, width: bw, height: hm, rx: 2.5, fill: "#2563eb" })
              : W.jsx("text", { x: cx + bw / 2 + 1.5, y: padT + plotH - 4, textAnchor: "middle", fontSize: 9, fill: "#94a3b8", children: "—" }),
            W.jsx("text", { x: cx, y: padT + plotH + 14, textAnchor: "middle", fontSize: 8.5, fill: "#1f2937", children: G("H|W") + (k7Weeks.indexOf(lb.labIdx)+1) })
          ]
        }, idx);
      })
    ]
  });
}

// Per-Question Accuracy Distribution SVG
function P5QuestionDistSvg({ questionList }) {
  let list = (questionList || []).slice(0, 12);
  if (!list.length) return null;
  let W_SVG = 560;
  let H_SVG = 152;
  let padL = 34;
  let padR = 12;
  let padT = 16;
  let padB = 34;
  let plotW = W_SVG - padL - padR;
  let plotH = H_SVG - padT - padB;
  let slotW = plotW / list.length;
  let bw = Math.min(28, slotW * 0.58);

  return W.jsxs("svg", {
    viewBox: "0 0 " + W_SVG + " " + H_SVG,
    className: "p5PrintSvg",
    style: { maxHeight: "175px" },
    role: "img",
    "aria-label": G("Soru Bazlı Başarı Dağılımı|Question Accuracy Distribution"),
    children: [
      [0, 50, 100].map((v, gi) => {
        let y = padT + plotH * (1 - v / 100);
        return W.jsxs("g", {
          children: [
            W.jsx("line", { x1: padL, y1: y, x2: W_SVG - padR, y2: y, stroke: "#d1d5db", strokeDasharray: "3 3", strokeWidth: 0.8 }),
            W.jsx("text", { x: padL - 5, y: y + 3, textAnchor: "end", fontSize: 9, fill: "#4b5563", children: v + "%" })
          ]
        }, gi);
      }),
      list.map((q, idx) => {
        let cx = padL + slotW * (idx + 0.5);
        let pct = q.accuracyPct ?? 0;
        let bh = Math.max(2, (pct / 100) * plotH);
        let fill = pct >= 70 ? "#059669" : pct >= 50 ? "#d97706" : "#dc2626";
        return W.jsxs("g", {
          children: [
            W.jsx("rect", { x: cx - bw / 2, y: padT + plotH - bh, width: bw, height: bh, rx: 3, fill }),
            W.jsx("text", { x: cx, y: padT + plotH - bh - 4, textAnchor: "middle", fontSize: 8.5, fontWeight: 700, fill: "#111827", children: pct + "%" }),
            W.jsx("text", { x: cx, y: padT + plotH + 14, textAnchor: "middle", fontSize: 8.5, fill: "#1f2937", children: G("H|W") + (k7Weeks.indexOf(q.labIdx)+1) + "·S" + (q.qi + 1) })
          ]
        }, q.key);
      })
    ]
  });
}

// ---------------------------------------------------------------------------
// Printable A4 Reports (Class, Outcome, Individual Student)
// ---------------------------------------------------------------------------
function p5BuildClassReportPrintPages(groupKey, ca) {
  let page1 = W.jsxs(
    P5PaperSheet,
    {
      title: "Sınıf Kazanım ve Başarı Analizi Raporu|Class Outcome & Mastery Analytics Report",
      sub: G("Sınıf|Class") + ": " + groupKey + " · " + ca.studentCount + " " + G("öğrenci|students") + " · " + new Date().toLocaleDateString(U.settings.lang ? "en-GB" : "tr-TR"),
      labIdx: -1,
      pageNum: 1,
      totalPages: 1,
      children: [
        W.jsxs("div", {
          className: "p5PaperBox",
          children: [
            W.jsxs("p", {
              children: [
                W.jsx("b", { children: G("Ortalama İlerleme|Avg Progress") + ": " }), p5FmtPct(ca.avgCompletionPct), " · ",
                W.jsx("b", { children: G("Ortalama Ölçülen Başarı|Avg Mastery") + ": " }), ca.avgMasteryPct == null ? G("Veri yok|No data") : p5FmtPct(ca.avgMasteryPct), " · ",
                W.jsx("b", { children: G("Destek İhtiyacı|Needs Support") + ": " }), ca.supportNeeded.length, " · ",
                W.jsx("b", { children: G("Rubrik Ort.|Rubric Avg") + ": " }), ca.rubricSummary.avgPct == null ? "—" : p5FmtPct(ca.rubricSummary.avgPct)
              ]
            })
          ]
        }),
        W.jsx("h2", { children: G("Öğrenci Performans Tablosu|Student Performance Table") }),
        W.jsxs("table", {
          className: "p5PaperTable",
          children: [
            W.jsx("thead", { children: W.jsxs("tr", { children: [W.jsx("th", { children: G("Öğrenci|Student") }), W.jsx("th", { children: G("İlerleme|Progress") }), W.jsx("th", { children: G("Başarı|Mastery") }), W.jsx("th", { children: G("Görev|Missions") }), W.jsx("th", { children: G("P3 / P4|P3 / P4") }), W.jsx("th", { children: G("İlk→Son|First→Last") }), W.jsx("th", { children: G("Rubrik|Rubric") })] }) }),
            W.jsx("tbody", {
              children: ca.students.map(s =>
                W.jsxs("tr", {
                  children: [
                    W.jsx("td", { children: W.jsx("b", { children: s.name }) }),
                    W.jsx("td", { children: p5FmtPct(s.completionPct) }),
                    W.jsx("td", { children: s.masteryPct == null ? "—" : p5FmtPct(s.masteryPct) }),
                    W.jsxs("td", { children: [s.coreDone, "/48 + ", s.extraDone, "/24"] }),
                    W.jsxs("td", { children: [s.p3Done, "/12 · ", s.p4Pass, "/12"] }),
                    W.jsx("td", { children: s.deltaPp == null ? "—" : (s.deltaPp >= 0 ? "+" : "") + s.deltaPp + " " + G("yp|pp") }),
                    W.jsx("td", { children: s.rubricAvgPct == null ? "—" : p5FmtPct(s.rubricAvgPct) })
                  ]
                }, s.name)
              )
            })
          ]
        }),
        W.jsx("h2", { children: G("Sınıfın Güçlü ve Destek Gerektiren Kazanımları|Strong & Growth Outcomes") }),
        W.jsxs("p", { children: [W.jsx("b", { children: G("Güçlü|Strong") + ": " }), ca.strongClassOutcomes.slice(0, 6).map(o => o.id + " (" + p5FmtPct(o.avgMasteryPct) + ")").join(", ") || G("Henüz yeterli veri yok.|Not enough data yet.")] }),
        W.jsxs("p", { children: [W.jsx("b", { children: G("Destek Gerektiren|Needs Focus") + ": " }), ca.weakClassOutcomes.slice(0, 6).map(o => o.id + " (" + p5FmtPct(o.avgMasteryPct) + ")").join(", ") || G("Belirgin düşük kazanım yok.|No low outcomes flagged.")] }),
        ca.mostMissedQuestions.length > 0 &&
          W.jsxs(W.Fragment, {
            children: [
              W.jsx("h2", { children: G("En Çok Yanlış Yapılan Sorular|Most Missed Questions") }),
              W.jsx("ul", {
                style: { margin: "4px 0", paddingLeft: "18px" },
                children: ca.mostMissedQuestions.slice(0, 5).map(mq =>
                  W.jsxs("li", { children: [W.jsx("b", { children: mq.outcomeId + " (" + mq.everWrong + " " + G("hata|misses") + "): " }), G(mq.stem)] }, mq.key)
                )
              })
            ]
          })
      ]
    },
    "cls-rep-1"
  );
  return [page1];
}

function p5BuildOutcomeReportPrintPages(groupKey, ca) {
  let list = ca.outcomeStats.slice(0, 24);
  let page1 = W.jsxs(
    P5PaperSheet,
    {
      title: "Kazanım Bazlı Sınıf Raporu|Outcome-Based Class Report",
      sub: G("Sınıf|Class") + ": " + groupKey + " · " + list.length + " " + G("kazanım|outcomes"),
      labIdx: -1,
      pageNum: 1,
      totalPages: 1,
      children: [
        W.jsxs("table", {
          className: "p5PaperTable",
          children: [
            W.jsx("thead", { children: W.jsxs("tr", { children: [W.jsx("th", { children: "ID" }), W.jsx("th", { children: G("Kazanım|Outcome") }), W.jsx("th", { children: G("Ölçülen|Assessed") }), W.jsx("th", { children: G("Ort. Başarı|Avg Mastery") }), W.jsx("th", { children: G("Düzey|Level") })] }) }),
            W.jsx("tbody", {
              children: list.map(o =>
                W.jsxs("tr", {
                  children: [
                    W.jsx("td", { children: W.jsx("b", { children: o.id }) }),
                    W.jsx("td", { children: G(o.text) }),
                    W.jsx("td", { children: o.assessedN + "/" + ca.studentCount }),
                    W.jsx("td", { children: o.avgMasteryPct == null ? "—" : p5FmtPct(o.avgMasteryPct) }),
                    W.jsx("td", { children: G(p5LevelLabel(o.status)) })
                  ]
                }, o.id)
              )
            })
          ]
        })
      ]
    },
    "out-rep-1"
  );
  return [page1];
}

function p5BuildStudentReportPrintPages(studentName, user, groupKey, mode) {
  let an = p5ComputeStudentAnalytics(user, studentName, mode);
  let fl = p5ComputeFirstVsLatest(user);
  let mistakes = p5CollectMistakes(user);
  let pending = mistakes.filter(m => !m.resolved);

  let page1 = W.jsxs(
    P5PaperSheet,
    {
      title: "Bireysel Öğrenci Gelişim Raporu|Individual Student Progress Report",
      sub: studentName + " · " + groupKey + " · " + new Date().toLocaleDateString(U.settings.lang ? "en-GB" : "tr-TR"),
      labIdx: -1,
      pageNum: 1,
      totalPages: 1,
      children: [
        W.jsxs("div", {
          className: "p5PaperBox",
          children: [
            W.jsxs("p", {
              children: [
                W.jsx("b", { children: G("İlerleme|Progress") + ": " }), p5FmtPct(an.completionPct), " · ",
                W.jsx("b", { children: G("Ölçülen Başarı|Mastery") + ": " }), an.masteryPct == null ? G("Ölçülmedi|Unassessed") : p5FmtPct(an.masteryPct), " · ",
                W.jsx("b", { children: "XP: " }), an.totalXp, " · ",
                W.jsx("b", { children: G("İlk→Son Farkı|First→Last") + ": " }), fl.canCompare ? (fl.deltaPp >= 0 ? "+" : "") + fl.deltaPp + " " + G("yp|pp") : "—"
              ]
            })
          ]
        }),
        W.jsx("h2", { children: G("12 Laboratuvar Performansı|12-Lab Performance") }),
        W.jsxs("table", {
          className: "p5PaperTable",
          children: [
            W.jsx("thead", { children: W.jsxs("tr", { children: [W.jsx("th", { children: G("Laboratuvar|Lab") }), W.jsx("th", { children: G("İlerleme|Progress") }), W.jsx("th", { children: G("Test Başarısı|Quiz Mastery") }), W.jsx("th", { children: G("Görevler|Missions") }), W.jsx("th", { children: G("Aşama 3 / 4|P3 / P4") }), W.jsx("th", { children: G("Rubrik|Rubric") })] }) }),
            W.jsx("tbody", {
              children: k7Order(an.labs).map(lb => {
                let rec = typeof p5ReadRubricEntry === "function" ? p5ReadRubricEntry(groupKey, studentName, lb.labIdx) : null;
                let sc = rec && Object.keys(rec.scores || {}).length ? p5ScoreRubric(window.__KODERA_P5_MATERIALS__?.[lb.labIdx]?.rubric || [], rec.scores) : null;
                return W.jsxs("tr", {
                  children: [
                    W.jsx("td", { children: G(pf[lb.labIdx][0]) }),
                    W.jsx("td", { children: p5FmtPct(lb.completionPct) }),
                    W.jsx("td", { children: lb.masteryPct == null ? "—" : p5FmtPct(lb.masteryPct) + " (" + lb.qCorrect + "/" + lb.qAnswered + ")" }),
                    W.jsxs("td", { children: [lb.coreDone, "/4 + ", lb.extraDone, "/2"] }),
                    W.jsxs("td", { children: [lb.p3Done ? "✓" : "—", " / ", lb.p4Pass ? "✓" : "—"] }),
                    W.jsx("td", { children: sc && sc.ratedCount > 0 ? sc.total + "/20 (" + p5FmtPct(sc.pct100) + ")" : "—" })
                  ]
                }, lb.labIdx);
              })
            })
          ]
        }),
        W.jsxs("p", { style: { marginTop: "8px" }, children: [W.jsx("b", { children: G("Güçlü Kazanımlar|Strong Outcomes") + ": " }), an.strongOutcomes.slice(0, 8).map(o => o.id).join(", ") || "—"] }),
        W.jsxs("p", { children: [W.jsx("b", { children: G("Destek Gerektiren Kazanımlar|Growth Outcomes") + ": " }), an.growthOutcomes.slice(0, 8).map(o => o.id).join(", ") || "—"] }),
        W.jsxs("p", { children: [W.jsx("b", { children: G("Bekleyen Yanlış Soru Sayısı|Pending Mistakes") + ": " }), pending.length] })
      ]
    },
    "st-rep-1"
  );
  return k13Append(user,[page1]);
}

// ---------------------------------------------------------------------------
// 33.9 — Class Outcome Analytics Screen ("Sınıf Analizi")
// ---------------------------------------------------------------------------
function P5ClassAnalyticsView({ rows, groupKey, labIdx, setLabIdx, openP5Print }) {
  let { redraw, notify } = pd();
  let mode = p5ModeTag(xu);
  let [studentFilter, setStudentFilter] = x.useState("all");
  let [labFilter, setLabFilter] = x.useState("all");
  let [outcomeFilter, setOutcomeFilter] = x.useState("all");
  let [rangeFilter, setRangeFilter] = x.useState("all");
  let [importLog, setImportLog] = x.useState(null);
  let fileInputRef = x.useRef(null);

  let ca = p5ComputeClassAnalytics(
    rows,
    groupKey,
    { student: studentFilter, lab: labFilter, outcome: outcomeFilter, range: rangeFilter },
    mode
  );

  // Outcomes shown in Heatmap: either selected lab's 4 outcomes, or first 12 active/filtered outcomes
  let heatOutcomes = labFilter !== "all"
    ? ca.outcomeStats.filter(o => o.labIdx === Number(labFilter))
    : ca.outcomeStats.filter(o => o.labIdx === labIdx);

  async function handleBulkImport(ev) {
    let files = Array.from(ev.target.files || []);
    if (!files.length) return;
    ev.target.value = "";
    const pending=[],preview=[],shadow={users:{...U.users},groups:U.groups};
    const counts={imported:0,updated:0,duplicate:0,error:0,details:[]};
    for(const file of files){
      try{
        const parsed=JSON.parse(await file.text());
        for(const packet of Array.isArray(parsed)?parsed:[parsed]){
          const check=p5ValidateStudentPacket(packet);
          if(!check.ok){counts.error++;counts.details.push({status:"error",file:file.name,reason:check.reason});continue}
          const name=k7PacketName(shadow,packet,groupKey,check);
          const tag=shadow.users[name]?G("Güncelle|Update"):G("Yeni|New");
          shadow.users[name]={group:groupKey,studentId:packet.studentId,legacyOrigin:packet.studentId?null:JSON.stringify([check.group,check.name])};
          preview.push(tag+" · "+check.group+" / "+check.name+" → "+groupKey+" / "+name+
            (name!==check.name?G(" (aynı ad, ayrı profil)| (matching name, separate profile)"):"")+
            (!packet.studentId?G(" (eski dosya, kimlik yok)| (legacy, no ID)"):""));
          pending.push({packet,file:file.name});
        }
      }catch{counts.error++;counts.details.push({file:file.name,status:"error",reason:"Dosya okunamadı.|Cannot read file."})}
    }
    if(pending.length&&!confirm(G("İçe aktarma önizlemesi|Import preview")+" · "+groupKey+"\n"+
       preview.join("\n")+"\n"+G("Geçersiz dosya veya kayıt|Invalid files or records")+" · "+counts.error+
       "\n"+G("Eski dosyalarda aynı kaynak sınıfı ve ad aynı öğrenci sayılır. Devam edilsin mi?|Legacy records match by original class and name. Continue?")))return;
    for(const {packet,file} of pending){
      try{
        const res=p5MergeStudentPacket(U,packet,mode,groupKey);
        counts[res.status]++;counts.details.push({file,...res});
      }catch{counts.error++;counts.details.push({file,status:"error",reason:"Kayıt uygulanamadı. Dosyayı, diğer sekmeleri ve depolama alanını kontrol et.|Cannot save. Check file, other tabs and storage."})}
    }
    redraw();
    setImportLog(counts);
    notify(
      G("İçe aktarma tamamlandı|Import complete") +
        ": +" + counts.imported +
        " · " + G("güncellenen|updated") + " " + counts.updated +
        " · " + G("yinelenen|duplicate") + " " + counts.duplicate +
        (counts.error ? " · " + G("hata|errors") + " " + counts.error : "")
    );
  }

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
                  W.jsx("div", { className: "p5Eyebrow", children: G("Sınıfın Kazanım Bazlı Başarı Analizi · Yalnızca Gerçek Veriler|Class Outcome Mastery Analytics · Real Learner Data Only") }),
                  W.jsxs("h2", { children: [groupKey, " · ", G("Öğrenme Analitiği|Learning Analytics")] })
                ]
              }),
              W.jsxs("div", {
                className: "p5Actions",
                children: [
                  W.jsx("input", {
                    ref: fileInputRef,
                    type: "file",
                    accept: ".json,application/json",
                    multiple: !0,
                    style: { display: "none" },
                    onChange: handleBulkImport
                  }),
                  W.jsx("button", {
                    type: "button",
                    className: "p5Btn soft",
                    onClick: () => fileInputRef.current?.click(),
                    children: G("Öğrenci Dosyalarını Toplu İçe Aktar (.json)|Bulk Import Student Files (.json)")
                  }),
                  W.jsxs("button", {
                    type: "button",
                    className: "p5Btn",
                    onClick: () => cd(p5BuildClassCsvRows(ca), "Kodera-SinifAnalizi-" + ed(groupKey)),
                    children: [W.jsx(er, {}), G("Analiz CSV|Analytics CSV")]
                  }),
                  W.jsxs("button", {
                    type: "button",
                    className: "p5Btn primary",
                    onClick: () =>
                      openP5Print({
                        title: "Sınıf Analiz Raporu · " + groupKey + "|Class Analytics Report · " + groupKey,
                        docName: "Kodera-SinifRaporu-" + ed(groupKey),
                        pages: p5BuildClassReportPrintPages(groupKey, ca)
                      }),
                    children: [W.jsx(wa, {}), G("Sınıf Raporu (A4)|Class Report (A4)")]
                  }),
                  W.jsxs("button", {
                    type: "button",
                    className: "p5Btn",
                    onClick: () =>
                      openP5Print({
                        title: "Kazanım Raporu · " + groupKey + "|Outcome Report · " + groupKey,
                        docName: "Kodera-KazanimRaporu-" + ed(groupKey),
                        pages: p5BuildOutcomeReportPrintPages(groupKey, ca)
                      }),
                    children: [W.jsx(wa, {}), G("Kazanım Raporu|Outcome Report")]
                  })
                ]
              })
            ]
          }),

          // Explicit localStorage / GitHub Pages Sync Notice
          W.jsx("div", {
            style: { marginBottom: "12px" },
            children: W.jsx(q, {
              type: "plain",
              icon: Er,
              children: "Veri Saklama Bilgisi: Kodera AI Lab GitHub Pages üzerinde sunucusuz (localStorage) çalışır; farklı bilgisayarlardaki öğrenci verileri otomatik eşlenmez. Öğrenciler 'Gelişimim → İlerleme Dosyası (.json)' ile dosyalarını indirip öğretmene gönderebilir; öğretmen bu ekrandan toplu içe aktararak tüm sınıfı güvenle birleştirebilir.|Storage Notice: Kodera AI Lab runs client-side on GitHub Pages (localStorage) without automatic multi-device real-time sync. Students can export '.kodera-student.json' from My Progress and teachers can bulk-import files here safely without duplicates."
            })
          }),

          importLog &&
            W.jsxs("div", {
              className: "p5AnsCell",
              style: { marginBottom: "12px" },
              children: [
                W.jsx("b", { children: G("Toplu İçe Aktarma Özeti|Bulk Import Summary") }),
                W.jsxs("p", {
                  style: { margin: "4px 0" },
                  children: [
                    G("Yeni eklenen|Imported"), ": ", importLog.imported, " · ",
                    G("Güncellenen|Updated"), ": ", importLog.updated, " · ",
                    G("Yinelenen (atlandı)|Duplicates skipped"), ": ", importLog.duplicate, " · ",
                    G("Geçersiz / bozuk|Rejected"), ": ", importLog.error
                  ]
                }),
                importLog.details.filter(d=>d.updates?.length).map((d,i)=>W.jsx("p",{children:d.name+" · "+G("Güncellenen uygulamalar|Updated practicals")+" · "+d.updates.map(slug=>G(pf[ff.indexOf(slug)][0])).join(", ")},i)),
                importLog.details.filter(d => d.status === "error").map((d, i) =>
                  W.jsxs("p", { style: { margin: "2px 0", color: "#dc2626" }, children: [d.file, ": ", G(d.reason)] }, i)
                )
              ]
            }),

          // Filters: Student, Lab, Outcome, Date Range
          W.jsxs("div", {
            className: "p5FilterBar",
            children: [
              W.jsxs("select", {
                className: "p5Select",
                value: studentFilter,
                "aria-label": G("Öğrenci filtresi|Filter by student"),
                onChange: ev => setStudentFilter(ev.target.value),
                children: [
                  W.jsx("option", { value: "all", children: G("Tüm öğrenciler|All students") + " (" + rows.length + ")" }),
                  ...rows.map(([n]) => W.jsx("option", { value: n, children: n }, n))
                ]
              }),
              W.jsxs("select", {
                className: "p5Select",
                value: String(labFilter),
                "aria-label": G("Laboratuvar filtresi|Filter by lab"),
                onChange: ev => {
                  let v = ev.target.value;
                  setLabFilter(v);
                  setOutcomeFilter("all");
                  if (v !== "all") setLabIdx(Number(v));
                },
                children: [
                  W.jsx("option", { value: "all", children: G("Tüm laboratuvarlar|All laboratories") }),
                  ...k7Weeks.map((i,week)=>W.jsx("option",{value:String(i),children:(week+1)+". "+G(pf[i][0])},i))
                ]
              }),
              W.jsxs("select", {
                className: "p5Select",
                value: outcomeFilter,
                "aria-label": G("Kazanım filtresi|Filter by outcome"),
                onChange: ev => setOutcomeFilter(ev.target.value),
                children: [
                  W.jsx("option", { value: "all", children: G("Tüm kazanımlar|All outcomes") }),
                  ...ca.outcomeStats.map(o => W.jsx("option", { value: o.id, children: o.id + " · " + G(o.text).slice(0, 48) }, o.id))
                ]
              }),
              W.jsxs("select", {
                className: "p5Select",
                value: rangeFilter,
                "aria-label": G("Tarih aralığı|Date range"),
                onChange: ev => setRangeFilter(ev.target.value),
                children: [
                  W.jsx("option", { value: "all", children: G("Tüm tarihler|All time") }),
                  W.jsx("option", { value: "7d", children: G("Son 7 gün|Last 7 days") }),
                  W.jsx("option", { value: "30d", children: G("Son 30 gün|Last 30 days") }),
                  W.jsx("option", { value: "90d", children: G("Son 90 gün|Last 90 days") })
                ]
              })
            ]
          }),

          // Class KPIs (Strictly Real Data — Never Fabricated!)
          W.jsxs("div", {
            className: "p5Grid4",
            children: [
              W.jsxs("div", { className: "p5Stat", children: [W.jsx("small", { children: G("Sınıf Genel İlerlemesi|Class Avg Progress") }), W.jsx("b", { children: p5FmtPct(ca.avgCompletionPct) }), W.jsxs("span", { children: [ca.studentCount, " ", G("öğrenci|learners")] })] }),
              W.jsxs("div", { className: "p5Stat", children: [W.jsx("small", { children: G("Sınıf Başarı Ortalaması|Class Avg Mastery") }), W.jsx("b", { children: ca.avgMasteryPct == null ? G("Veri yok|No data") : p5FmtPct(ca.avgMasteryPct) }), W.jsxs("span", { children: [ca.assessedStudentCount, "/", ca.studentCount, " ", G("değerlendirildi|assessed")] })] }),
              W.jsxs("div", { className: "p5Stat", children: [W.jsx("small", { children: G("İlk → Son Gelişim|First → Latest Delta") }), W.jsx("b", { children: ca.avgDeltaPp == null ? "—" : (ca.avgDeltaPp >= 0 ? "+" : "") + ca.avgDeltaPp + " " + G("yp|pp") }), W.jsxs("span", { children: [ca.comparableStudentCount, " ", G("karşılaştırılabilir öğrenci|comparable learners")] })] }),
              W.jsxs("div", { className: "p5Stat", children: [W.jsx("small", { children: G("Destek İhtiyacı / Rubrik|Support / Rubrics") }), W.jsxs("b", { children: [ca.supportNeeded.length, " · ", ca.rubricSummary.avgPct == null ? "—" : p5FmtPct(ca.rubricSummary.avgPct)] }), W.jsxs("span", { children: [ca.rubricSummary.count, " ", G("rubrik değerlendirmesi|rubrics scored")] })] })
            ]
          })
        ]
      }),

      // Visualizations Row 1: Lab Bar Chart + Time Progression Line Chart
      W.jsxs("section", {
        className: "p5Card",
        children: [
          W.jsxs("div", {
            className: "p5Grid2",
            children: [
              W.jsxs("div", {
                className: "p5AnsCell",
                children: [
                  W.jsx("b", { children: G("Laboratuvar Bazlı İlerleme ve Başarı Grafiği|Lab Progress & Mastery Chart") }),
                  W.jsx(P5LabMasteryBarSvg, { labStats: ca.labStats })
                ]
              }),
              W.jsxs("div", {
                className: "p5AnsCell",
                children: [
                  W.jsx("b", { children: G("Zaman İçerisindeki Gelişim Grafiği|Class Accuracy Over Time") }),
                  ca.timeSeries.length >= 2
                    ? W.jsx(P5LineChartSvg, { series: ca.timeSeries, title: "Sınıf Zaman Grafiği|Class Time Series" })
                    : W.jsx("p", { style: { marginTop: "10px" }, children: G("En az iki farklı güne ait gerçek değerlendirme verisi oluştuğunda zaman eğrisi burada çizilir.|Time-series trend draws once real assessment responses span at least two dates.") })
                ]
              })
            ]
          })
        ]
      }),

      // Visualization Row 2: Outcome Mastery Heatmap (Student × Outcome Matrix)
      W.jsxs("section", {
        className: "p5Card",
        children: [
          W.jsxs("div", {
            className: "p5HeadRow",
            children: [
              W.jsxs("div", {
                children: [
                  W.jsx("h3", { children: G("Kazanım Başarı Isı Haritası · Öğrenci × Kazanım Matrisi|Outcome Mastery Heatmap · Student × Outcome Matrix") }),
                  W.jsxs("small", { className: "smallTxt", children: [G("Gösterilen laboratuvar|Showing lab"), ": ", G(pf[labFilter === "all" ? labIdx : Number(labFilter)][0])] })
                ]
              }),
              W.jsxs("div", {
                className: "p5Chips",
                children: [
                  W.jsx("span", { className: "p5HeatCell p5Heat-unassessed", children: G("Ölçülmedi|N/A") }),
                  W.jsx("span", { className: "p5HeatCell p5Heat-beginning", children: "<50%" }),
                  W.jsx("span", { className: "p5HeatCell p5Heat-developing", children: "50–69%" }),
                  W.jsx("span", { className: "p5HeatCell p5Heat-proficient", children: "70–89%" }),
                  W.jsx("span", { className: "p5HeatCell p5Heat-advanced", children: "≥90%" })
                ]
              })
            ]
          }),
          ca.students.length === 0
            ? W.jsx("div", { className: "p5Empty", children: W.jsx("p", { children: G("Bu sınıfta henüz öğrenci kaydı bulunmuyor.|No students in this class yet.") }) })
            : W.jsx("div", {
                className: "p5TableWrap",
                children: W.jsxs("table", {
                  className: "p5Table",
                  children: [
                    W.jsx("thead", {
                      children: W.jsxs("tr", {
                        children: [
                          W.jsx("th", { children: G("Öğrenci|Student") }),
                          ...heatOutcomes.map(o => W.jsx("th", { title: G(o.text), children: o.id }, o.id)),
                          W.jsx("th", { children: G("Genel Başarı|Overall") })
                        ]
                      })
                    }),
                    W.jsx("tbody", {
                      children: ca.students.map(s =>
                        W.jsxs("tr", {
                          children: [
                            W.jsx("td", { children: W.jsx("b", { children: s.name }) }),
                            ...heatOutcomes.map(o => {
                              let cell = s.outcomesById[o.id];
                              let st = cell?.status || "unassessed";
                              return W.jsx("td", {
                                children: W.jsx("span", {
                                  className: "p5HeatCell p5Heat-" + st,
                                  children: cell?.masteryPct == null ? "—" : p5FmtPct(cell.masteryPct)
                                })
                              }, o.id);
                            }),
                            W.jsx("td", {
                              children: W.jsx("span", {
                                className: "p5HeatCell p5Heat-" + s.status,
                                children: s.masteryPct == null ? "—" : p5FmtPct(s.masteryPct)
                              })
                            })
                          ]
                        }, s.name)
                      )
                    })
                  ]
                })
              })
        ]
      }),

      // Visualization Row 3: Question Accuracy Distribution + Support Needed + Most Missed + Misconceptions
      W.jsxs("section", {
        className: "p5Card",
        children: [
          W.jsxs("div", {
            className: "p5Grid2",
            children: [
              W.jsxs("div", {
                className: "p5AnsCell",
                children: [
                  W.jsx("b", { children: G("Soru Bazlı Başarı Dağılımı|Question-Level Accuracy Distribution") }),
                  ca.questionList.length
                    ? W.jsx(P5QuestionDistSvg, { questionList: ca.questionList })
                    : W.jsx("p", { style: { marginTop: "8px" }, children: G("Sınıftan gerçek kısa test yanıtları geldikçe soru dağılımı burada oluşur.|Question accuracy distribution will populate as learners answer quizzes.") })
                ]
              }),
              W.jsxs("div", {
                className: "p5AnsCell warnBox",
                children: [
                  W.jsx("b", { children: G("Destek İhtiyacı Bulunan Öğrenciler|Students Needing Support") }),
                  ca.supportNeeded.length
                    ? W.jsx("ul", {
                        className: "p5List",
                        children: ca.supportNeeded.map(s =>
                          W.jsxs("li", { children: [W.jsx("b", { children: s.name + ": " }), s.supportReasons.map(r => G(r)).join(" · ")] }, s.name)
                        )
                      })
                    : W.jsx("p", { style: { marginTop: "6px" }, children: G("Gerçek değerlendirme kayıtlarına göre acil destek uyarısı tetikleyen öğrenci yok.|No students currently meet support-alert criteria based on recorded data.") })
                ]
              })
            ]
          }),
          W.jsxs("div", {
            className: "p5Grid2",
            style: { marginTop: "12px" },
            children: [
              W.jsxs("div", {
                className: "p5AnsCell",
                children: [
                  W.jsx("b", { children: G("En Çok Yanlış Yapılan Sorular|Most Frequently Missed Questions") }),
                  ca.mostMissedQuestions.length
                    ? W.jsx("ul", {
                        className: "p5List",
                        children: ca.mostMissedQuestions.slice(0, 6).map(mq =>
                          W.jsxs("li", {
                            children: [
                              W.jsx("span", { className: "p5OutcomeId", style: { marginRight: "5px" }, children: mq.outcomeId }),
                              G(mq.stem).slice(0, 88),
                              " — ",
                              W.jsx("b", { children: mq.everWrong + " " + G("hata|miss") })
                            ]
                          }, mq.key)
                        )
                      })
                    : W.jsx("p", { style: { marginTop: "6px" }, children: G("Henüz yanlış cevaplanmış soru kaydı bulunmuyor.|No missed questions recorded yet.") })
                ]
              }),
              W.jsxs("div", {
                className: "p5AnsCell",
                children: [
                  W.jsx("b", { children: G("Tespit Edilen İlgili Kavram Yanılgıları|Linked Classroom Misconceptions") }),
                  ca.activeMisconceptions.length
                    ? W.jsx("ul", {
                        className: "p5List",
                        children: ca.activeMisconceptions.map(m =>
                          W.jsxs("li", {
                            children: [
                              W.jsx("b", { children: G(hz[m.labIdx]) + ": " }),
                              "“", G(m.belief), "” → ", G(m.fix)
                            ]
                          }, m.labIdx)
                        )
                      })
                    : W.jsx("p", { style: { marginTop: "6px" }, children: G("Sınıf testlerinde hata yoğunlaşan konulara ait kavram yanılgıları burada otomatik önerilir.|Relevant misconceptions surface automatically when quiz errors cluster in a lab.") })
                ]
              })
            ]
          })
        ]
      })
    ]
  });
}

// ---------------------------------------------------------------------------
// 33.9 — Individual Student Reports Hub ("Öğrenci Raporları")
// ---------------------------------------------------------------------------
function P5StudentReportsView({ rows, groupKey, openPerson, openClassicPrint, openP5Print }) {
  let mode = p5ModeTag(xu);
  let [search, setSearch] = x.useState("");
  let ca = p5ComputeClassAnalytics(rows, groupKey, {}, mode);
  let filtered = ca.students.filter(s => !search.trim() || s.name.toLowerCase().includes(search.trim().toLowerCase()));

  return W.jsxs("section", {
    className: "p5Card",
    children: [
      W.jsxs("div", {
        className: "p5HeadRow",
        children: [
          W.jsxs("div", {
            children: [
              W.jsx("div", { className: "p5Eyebrow", children: G("Bireysel Öğrenci Gelişim ve Rubrik Raporları|Individual Student Mastery & Rubric Reports") }),
              W.jsxs("h2", { children: [groupKey, " · ", G("Öğrenci Raporları|Student Reports")] })
            ]
          }),
          W.jsx("input", {
            type: "search",
            className: "p5Search",
            style: { maxWidth: "260px" },
            value: search,
            onChange: ev => setSearch(ev.target.value),
            placeholder: G("Öğrenci ara...|Search student...")
          })
        ]
      }),
      !filtered.length
        ? W.jsx("div", { className: "p5Empty", children: W.jsx("p", { children: G("Bu filtreyle eşleşen öğrenci kaydı yok.|No matching student records.") }) })
        : W.jsx("div", {
            className: "p5TableWrap",
            children: W.jsxs("table", {
              className: "p5Table",
              children: [
                W.jsx("thead", {
                  children: W.jsxs("tr", {
                    children: [
                      W.jsx("th", { children: G("Öğrenci|Student") }),
                      W.jsx("th", { children: G("İlerleme|Progress") }),
                      W.jsx("th", { children: G("Ölçülen Başarı|Mastery") }),
                      W.jsx("th", { children: G("İlk → Son|First → Last") }),
                      W.jsx("th", { children: G("Rubrik|Rubric") }),
                      W.jsx("th", { children: G("Rapor & İnceleme|Reports & Actions") })
                    ]
                  })
                }),
                W.jsx("tbody", {
                  children: filtered.map(s => {
                    let userObj = U.users[s.name];
                    return W.jsxs("tr", {
                      children: [
                        W.jsxs("td", {
                          children: [
                            W.jsx("b", { children: s.name }),
                            s.needsSupport && W.jsx("span", { className: "p5Chip warn", style: { marginLeft: "6px" }, children: G("Destek|Support") })
                          ]
                        }),
                        W.jsxs("td", { children: [p5FmtPct(s.completionPct), " (", s.coreDone, "/48)"] }),
                        W.jsx("td", { children: s.masteryPct == null ? G("Ölçülmedi|Unassessed") : p5FmtPct(s.masteryPct) + " (" + s.qCorrect + "/" + s.qAnswered + ")" }),
                        W.jsx("td", { children: s.deltaPp == null ? "—" : (s.deltaPp >= 0 ? "+" : "") + s.deltaPp + " " + G("yp|pp") }),
                        W.jsx("td", { children: s.rubricAvgPct == null ? "—" : p5FmtPct(s.rubricAvgPct) }),
                        W.jsx("td", {
                          children: W.jsxs("div", {
                            className: "p5Actions",
                            children: [
                              W.jsxs("button", {
                                type: "button",
                                className: "p5Btn primary",
                                onClick: () =>
                                  openP5Print({
                                    title: "Öğrenci Raporu · " + s.name + "|Student Report · " + s.name,
                                    docName: "Kodera-OgrenciRaporu-" + ed(s.name),
                                    pages: p5BuildStudentReportPrintPages(s.name, userObj, groupKey, mode)
                                  }),
                                children: [W.jsx(wa, {}), G("A4 Rapor|A4 Report")]
                              }),
                              W.jsx("button", { type: "button", className: "p5Btn soft", onClick: () => openPerson(s.name), children: G("Detay|Inspect") }),
                              W.jsx("button", { type: "button", className: "p5Btn", onClick: () => openClassicPrint({ type: "report", lab: -1, p: userObj, name: s.name }), children: G("Klasik|Classic") }),
                              W.jsx("button", { type: "button", className: "p5Btn", onClick: () => SR([[s.name, userObj]], s.name, !0), children: "CSV" })
                            ]
                          })
                        })
                      ]
                    }, s.name);
                  })
                })
              ]
            })
          })
    ]
  });
}
