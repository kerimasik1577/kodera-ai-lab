/*
 * Kodera AI Lab — Lab 10 UI: Gerçek mi, Yapay mı? (Forensic Evidence & Media Literacy Detective)
 * Goal: Help students aged 11-14 distinguish observation, possible explanation, and definitive proof.
 * 6 interactive forensic tabs:
 *   0: Işık ve gölge (shadow)             — Predict -> Light Scanner (separate light/shadow lines) -> Verdict
 *   1: Yansıma dedektifi (mirror)         — Toggleable matching guide line + post-decision detail highlight
 *   2: Fotoğrafın geçmişini araştır (watermark) — Inspect sample record; separate C2PA vs watermark
 *   3: Bot avı (bot)                      — Compare 3 accounts' hourly pattern & repetition; distinguish 2 observations
 *   4: Dedektif sınavı (cases)            — Answer first -> "Ne gördün? Bundan ne çıkarabilirsin?" + clue retry preserving prior solves
 *   5: Işık düellosu (duel)               — Equal-scale park scan; montage/alternative explanations without forcing "definitely AI"
 */

function detEvidenceBreakdown({ observed, possible, proof, detailTitle }) {
  return W.jsxs("div", {
    className: "detBreakdown",
    children: [
      detailTitle && W.jsx("div", { className: "detDetailBadge", children: G(detailTitle) }),
      W.jsxs("p", { children: [W.jsx("b", { children: G("Gözlem:|Observation:") }), " ", G(observed)] }),
      W.jsxs("p", { children: [W.jsx("b", { children: G("Olası açıklama:|Possible explanation:") }), " ", G(possible)] }),
      W.jsxs("p", { children: [W.jsx("b", { children: G("Kesin kanıt mı?:|Definitive proof?:") }), " ", G(proof)] })
    ]
  });
}

function detShadowTab({ s, u, go }) {
  let DT = window.__KODERA_DET__;
  let [caseIdx, setCaseIdx] = x.useState(0);
  let [guesses, setGuesses] = x.useState({});
  let [scannedMap, setScannedMap] = x.useState({});
  let [picks, setPicks] = x.useState({});
  let [solved, setSolved] = x.useState({});
  let [expanded, setExpanded] = x.useState(!1);

  let cur = DT.SHADOW_CASES[caseIdx];
  let scan = !!scannedMap[cur.id];
  let curGuess = guesses[cur.id];
  let curPick = picks[cur.id];
  let curSolved = !!solved[cur.id];
  let okCount = DT.SHADOW_CASES.filter(c => !!solved[c.id]).length;
  let nextShadow = DT.SHADOW_CASES.find(c => !solved[c.id]);

  typeof k9UseLive === "function" && k9UseLive("detective", 0, {
    scan: scan,
    guessed: !!curGuess,
    curOk: curSolved,
    okCount: okCount,
    nextLabel: nextShadow ? nextShadow.title : ""
  });

  function toggleScan() {
    setScannedMap(prev => ({ ...prev, [cur.id]: !prev[cur.id] }));
  }

  function choose(val) {
    let nextPicks = { ...picks, [cur.id]: val };
    let isRight = val === cur.answer;
    let nextSolved = isRight ? { ...solved, [cur.id]: !0 } : solved;
    setPicks(nextPicks);
    if (isRight) setSolved(nextSolved);
    setScannedMap(prev => ({ ...prev, [cur.id]: !0 }));
    k9Check(s, 0, isRight);
    let cnt = DT.SHADOW_CASES.filter(c => !!nextSolved[c.id]).length;
    if (cnt === DT.SHADOW_CASES.length) {
      u({ shadowFound: !0 }, "detShadow", 0, "2/2");
    }
  }

  let options = [
    ["consistent", "Gölgeler ışık kaynağıyla tutarlı|Shadows match the light source"],
    ["contradiction", "Gölge çelişkisi var (AI veya montaj olabilir — kaynağı kontrol et)|Shadow contradiction (possible AI or montage — verify source)"],
    ["insufficient", "Kanıt yetersiz (Gölgeden kesin yargı verilemez)|Insufficient evidence (Cannot judge from shadows alone)"]
  ];

  let obsText = detSceneDescription({ sceneKind: cur.sceneKind, scannerOn: scan });

  return W.jsxs("div", {
    className: "nnMainGrid" + (expanded ? " expanded" : ""),
    children: [
      W.jsxs("section", {
        className: "panel socFlow",
        children: [
          W.jsx("div", {
            className: "line wrapLine",
            children: DT.SHADOW_CASES.map((c, idx) =>
              W.jsx(
                "button",
                {
                  type: "button",
                  className: caseIdx === idx ? "activeTab" : "",
                  onClick: () => setCaseIdx(idx),
                  children: G(c.title) + (solved[c.id] ? " ✓" : "")
                },
                c.id
              )
            )
          }),
          W.jsx(det3DStage, {
            sceneKind: cur.sceneKind,
            scannerOn: scan,
            clueFound: curPick !== undefined,
            expanded: expanded,
            onToggleExpand: () => setExpanded(v => !v),
            badgeText: G("Değerlendirilen|Evaluated") + ": " + okCount + "/2",
            storyText: obsText
          }),
          W.jsxs("div", {
            className: "line wrapLine spread",
            children: [
              W.jsxs("button", {
                type: "button",
                className: scan ? "activeTab" : "accent",
                "aria-pressed": scan,
                onClick: toggleScan,
                children: [W.jsx(wo, {}), G(scan ? "Işık Tarayıcısı Açık|Light Scanner On" : "Işık Tarayıcısını Aç|Enable Light Scanner")]
              }),
              scan &&
                W.jsxs("div", {
                  className: "detLegend",
                  role: "status",
                  children: cur.sceneKind === "shadow_ambiguous"
                    ? W.jsxs("span", { className: "detLegItem", children: [W.jsx("i", { className: "detDotGray" }), G("Bulutlu dağınık ışık · Tek yönlü çizgi yok|Overcast diffuse light · No single ray")] })
                    : [
                        W.jsxs("span", { className: "detLegItem", children: [W.jsx("i", { className: "detLineAmber" }), G("Işık yönü|Light direction")] }, "l"),
                        W.jsxs("span", { className: "detLegItem", children: [W.jsx("i", { className: "detLineBlue" }), G("Gözlenen gölge|Observed shadow")] }, "s")
                      ]
                })
            ]
          })
        ]
      }),
      W.jsxs("aside", {
        className: "panel socFlow",
        children: [
          W.jsx("h3", { children: G(cur.title) }),
          W.jsxs("div", {
            className: "detStepCard" + (curGuess ? " isDone" : " isActive"),
            children: [
              W.jsxs("div", {
                className: "detStepHead",
                children: [
                  W.jsx("b", { children: G("1. Önce tahmin et|1. Predict first") }),
                  W.jsx("span", { className: "detStepTag", children: G(curGuess ? "Kaydedildi|Saved" : "İsteğe bağlı tahmin|Prediction") })
                ]
              }),
              W.jsx("p", { className: "detStepQ", children: G(cur.predictQ) }),
              W.jsx("div", {
                className: "detMiniOpts",
                children: cur.predictOpts.map(([id, lbl]) =>
                  W.jsx(
                    "button",
                    {
                      type: "button",
                      className: curGuess === id ? "activeTab" : "",
                      "aria-pressed": curGuess === id,
                      onClick: () => setGuesses(prev => ({ ...prev, [cur.id]: id })),
                      children: G(lbl)
                    },
                    id
                  )
                )
              }),
              curGuess && !scan && W.jsx("small", { className: "detHintNote", children: G("Tahminin kaydedildi. Şimdi “Işık Tarayıcısını Aç” ile çizgileri kontrol et.|Prediction saved. Now press “Enable Light Scanner” to inspect the lines.") })
            ]
          }),
          W.jsxs("div", {
            className: "detStepCard" + (scan ? " isDone" : curGuess ? " isActive" : ""),
            children: [
              W.jsxs("div", {
                className: "detStepHead",
                children: [
                  W.jsx("b", { children: G("2. Işık Tarayıcısını Aç|2. Open Light Scanner") }),
                  W.jsx("span", { className: "detStepTag", children: G(scan ? "Açık|On" : "Bekliyor|Waiting") })
                ]
              }),
              W.jsx("small", {
                children: G(
                  scan
                    ? cur.sceneKind === "shadow_ambiguous"
                      ? "Bulutlardan dağınık ışık iniyor; belirgin bir gölge çizgisi oluşmuyor.|Diffuse light falls from clouds with no sharp shadow direction."
                      : "Sarı ışık yönü çizgileri ile mavi gölge çizgilerini yan yana karşılaştır.|Compare the amber light-direction lines with the blue shadow lines."
                    : "Soldaki “Işık Tarayıcısını Aç” düğmesine basarak ışık yönü ve gölge çizgilerini ayrı gör.|Press “Enable Light Scanner” on the left to view light-direction and shadow lines separately."
                )
              })
            ]
          }),
          W.jsxs("div", {
            className: "detStepCard" + (curSolved ? " isDone" : scan ? " isActive" : ""),
            children: [
              W.jsx("div", {
                className: "detStepHead",
                children: W.jsx("b", { children: G("3. Kanıt kararını ver|3. Submit your verdict") })
              }),
              W.jsx("p", { className: "detStepQ", children: G(cur.prompt) }),
              W.jsx("div", {
                className: "socFlow",
                "data-k9-group": "det-shadow-opts",
                children: options.map(([val, lbl]) =>
                  W.jsx(
                    "button",
                    {
                      type: "button",
                      className: "wide " + (curPick === val ? (val === cur.answer ? "accent" : "activeTab") : ""),
                      onClick: () => choose(val),
                      children: G(lbl)
                    },
                    val
                  )
                )
              })
            ]
          }),
          curPick &&
            W.jsxs(q, {
              type: curPick === cur.answer ? "good" : "warn",
              children: [
                curPick !== cur.answer && cur.wrongNotes?.[curPick] && W.jsx("p", { className: "detWrongLead", children: G(cur.wrongNotes[curPick]) }),
                W.jsx(detEvidenceBreakdown, { observed: cur.observed, possible: cur.possible, proof: cur.proof })
              ]
            }),
          W.jsx("div", {
            className: "line checkpoints",
            children: [[G("2 hava vakasını kanıta göre değerlendir|Evaluate both weather cases from evidence") + " (" + okCount + "/2)", okCount === 2]].map(([lbl, ok], idx) =>
              W.jsxs("span", { className: ok ? "done" : "", children: [ok && W.jsx(H, {}), lbl] }, idx)
            )
          }),
          gf(s, 0) && W.jsxs("button", { type: "button", className: "wide accent", onClick: () => go(1), children: [G("Sonraki: Yansıma dedektifi|Next: Mirror detective"), W.jsx(F, {})] })
        ]
      })
    ]
  });
}

function detMirrorTab({ s, u, go }) {
  let DT = window.__KODERA_DET__;
  let [caseIdx, setCaseIdx] = x.useState(0);
  let [guideOn, setGuideOn] = x.useState(!1);
  let [picks, setPicks] = x.useState({});
  let [solved, setSolved] = x.useState({});
  let [expanded, setExpanded] = x.useState(!1);

  let cur = DT.MIRROR_CASES[caseIdx];
  let curPick = picks[cur.id];
  let curSolved = !!solved[cur.id];
  let okCount = DT.MIRROR_CASES.filter(c => !!solved[c.id]).length;
  let nextMirror = DT.MIRROR_CASES.find(c => !solved[c.id]);

  typeof k9UseLive === "function" && k9UseLive("detective", 1, {
    scan: guideOn,
    curOk: curSolved,
    okCount: okCount,
    nextLabel: nextMirror ? nextMirror.title : ""
  });

  function choose(val) {
    let nextPicks = { ...picks, [cur.id]: val };
    let isRight = val === cur.answer;
    let nextSolved = isRight ? { ...solved, [cur.id]: !0 } : solved;
    setPicks(nextPicks);
    if (isRight) setSolved(nextSolved);
    k9Check(s, 1, isRight);
    let cnt = DT.MIRROR_CASES.filter(c => !!nextSolved[c.id]).length;
    if (cnt === DT.MIRROR_CASES.length) {
      u({ mirrorFound: !0 }, "detMirror", 1, "2/2");
    }
  }

  let options = [
    ["contradiction", "Açık yansıma çelişkisi (AI veya düzenleme şüphesi)|Clear reflection contradiction (AI or edit suspected)"],
    ["consistent", "Yansıma tamamen eksiksiz ve tutarlı|Reflection is complete and consistent"],
    ["insufficient", "Kanıt yetersiz (Görünmeyen ayrıntı hakkında sonuç üretilemez)|Insufficient evidence (Cannot conclude about unseen details)"]
  ];

  let obsText = detSceneDescription({ sceneKind: cur.sceneKind, scannerOn: guideOn });

  return W.jsxs("div", {
    className: "nnMainGrid" + (expanded ? " expanded" : ""),
    children: [
      W.jsxs("section", {
        className: "panel socFlow",
        children: [
          W.jsx("div", {
            className: "line wrapLine",
            children: DT.MIRROR_CASES.map((c, idx) =>
              W.jsx(
                "button",
                {
                  type: "button",
                  className: caseIdx === idx ? "activeTab" : "",
                  onClick: () => {
                    setCaseIdx(idx);
                    setGuideOn(!1);
                  },
                  children: G(c.title) + (solved[c.id] ? " ✓" : "")
                },
                c.id
              )
            )
          }),
          W.jsx(det3DStage, {
            sceneKind: cur.sceneKind,
            scannerOn: guideOn,
            revealDetail: curPick !== undefined,
            clueFound: curSolved,
            expanded: expanded,
            onToggleExpand: () => setExpanded(v => !v),
            badgeText: G("Değerlendirilen|Evaluated") + ": " + okCount + "/2",
            storyText: obsText
          }),
          W.jsxs("div", {
            className: "line wrapLine spread",
            children: [
              W.jsxs("button", {
                type: "button",
                className: guideOn ? "activeTab" : "accent",
                "aria-pressed": guideOn,
                onClick: () => setGuideOn(v => !v),
                children: [W.jsx(wo, {}), G(guideOn ? "Eşleştirme Kılavuzunu Kapat|Hide Matching Guide" : "Eşleştirme Kılavuzunu Aç|Show Matching Guide")]
              }),
              guideOn &&
                W.jsx("span", {
                  className: "detHintNote",
                  role: "status",
                  children: G(
                    cur.sceneKind === "mirror_ambiguous"
                      ? "Kılavuz yalnızca görünen yıldızı eşleştirir; küre çizgisi ayna çerçevesinin dışından geçer.|The guide matches only the visible star; the sphere line passes outside the mirror frame."
                      : "Kılavuz çizgileri ön sahnedeki her nesneyi aynadaki karşılığına bağlar.|Guide lines connect each front object to its reflection in the mirror."
                  )
                })
            ]
          })
        ]
      }),
      W.jsxs("aside", {
        className: "panel socFlow",
        children: [
          W.jsx("h3", { children: G(cur.title) }),
          W.jsx("p", { children: G(cur.prompt) }),
          W.jsx("div", {
            className: "socFlow",
            "data-k9-group": "det-mirror-opts",
            children: options.map(([val, lbl]) =>
              W.jsx(
                "button",
                {
                  type: "button",
                  className: "wide " + (curPick === val ? (val === cur.answer ? "accent" : "activeTab") : ""),
                  onClick: () => choose(val),
                  children: G(lbl)
                },
                val
              )
            )
          }),
          curPick &&
            W.jsxs(q, {
              type: curPick === cur.answer ? "good" : "warn",
              children: [
                curPick !== cur.answer && cur.wrongNotes?.[curPick] && W.jsx("p", { className: "detWrongLead", children: G(cur.wrongNotes[curPick]) }),
                W.jsx(detEvidenceBreakdown, { detailTitle: cur.detailTitle, observed: cur.observed, possible: cur.possible, proof: cur.proof })
              ]
            }),
          W.jsx("div", {
            className: "line checkpoints",
            children: [[G("2 ayna vakasını değerlendir|Evaluate both mirror cases") + " (" + okCount + "/2)", okCount === 2]].map(([lbl, ok], idx) =>
              W.jsxs("span", { className: ok ? "done" : "", children: [ok && W.jsx(H, {}), lbl] }, idx)
            )
          }),
          gf(s, 1) && W.jsxs("button", { type: "button", className: "wide accent", onClick: () => go(2), children: [G("Sonraki: Fotoğrafın geçmişini araştır|Next: Investigate photo history"), W.jsx(F, {})] })
        ]
      })
    ]
  });
}

function detWatermarkTab({ s, u, go }) {
  let DT = window.__KODERA_DET__;
  let [cardIdx, setCardIdx] = x.useState(0);
  let [scannedMap, setScannedMap] = x.useState({});
  let [answers, setAnswers] = x.useState({});
  let [solved, setSolved] = x.useState({});
  let [expanded, setExpanded] = x.useState(!1);

  let card = DT.WATERMARK_CARDS[cardIdx];
  let scanned = !!scannedMap[card.id];
  let curAns = answers[card.id];
  let curSolved = !!solved[card.id];
  let okCount = DT.WATERMARK_CARDS.filter(c => !!solved[c.id]).length;
  let nextCard = DT.WATERMARK_CARDS.find(c => !solved[c.id]);

  typeof k9UseLive === "function" && k9UseLive("detective", 2, {
    scanned: scanned,
    curOk: curSolved,
    okCount: okCount,
    nextLabel: nextCard ? nextCard.title : ""
  });

  function inspectRecord() {
    setScannedMap(prev => ({ ...prev, [card.id]: !0 }));
  }

  function pickStatus(st) {
    if (!scanned) return;
    let nextAns = { ...answers, [card.id]: st };
    let isRight = st === card.status;
    let nextSolved = isRight ? { ...solved, [card.id]: !0 } : solved;
    setAnswers(nextAns);
    if (isRight) setSolved(nextSolved);
    k9Check(s, 2, isRight);
    let cnt = DT.WATERMARK_CARDS.filter(c => !!nextSolved[c.id]).length;
    if (cnt === DT.WATERMARK_CARDS.length) {
      u({ watermarksSolved: !0 }, "detWatermark", 2, "3/3");
    }
  }

  let obsText = detSceneDescription({ sceneKind: "watermark", scannerOn: scanned, watermarkPattern: card.pattern });

  return W.jsxs("div", {
    className: "nnMainGrid" + (expanded ? " expanded" : ""),
    children: [
      W.jsxs("section", {
        className: "panel socFlow",
        children: [
          W.jsxs("div", {
            className: "line spread wrapLine",
            children: [
              W.jsx("h3", { children: G("Fotoğrafın geçmişini araştır|Investigate photo history") }),
              W.jsx("span", { className: "detStepTag", children: G("Çözülen|Solved") + ": " + okCount + "/3" })
            ]
          }),
          W.jsx("div", {
            className: "line wrapLine",
            children: DT.WATERMARK_CARDS.map((c, idx) =>
              W.jsx(
                "button",
                {
                  type: "button",
                  className: cardIdx === idx ? "activeTab" : "",
                  onClick: () => setCardIdx(idx),
                  children: G(c.title) + (solved[c.id] ? " ✓" : "")
                },
                c.id
              )
            )
          }),
          W.jsx(det3DStage, {
            sceneKind: "watermark",
            scannerOn: scanned,
            watermarkPattern: card.pattern,
            expanded: expanded,
            onToggleExpand: () => setExpanded(v => !v),
            badgeText: G(card.title),
            storyText: obsText
          }),
          W.jsxs("button", {
            type: "button",
            className: scanned ? "activeTab" : "accent",
            "aria-pressed": scanned,
            onClick: inspectRecord,
            children: [W.jsx(So, {}), G(scanned ? "Kayıt incelendi|Record inspected" : "Kaydı incele|Inspect record")]
          })
        ]
      }),
      W.jsxs("aside", {
        className: "panel socFlow",
        children: [
          W.jsx("h3", { children: G(card.title) }),
          W.jsxs("div", {
            className: "detConceptGrid",
            children: [
              W.jsxs("div", {
                className: "detConceptBox",
                children: [
                  W.jsx("b", { children: G("C2PA geçmiş kaydı|C2PA provenance record") }),
                  W.jsx("small", { children: G("Dosyanın hangi kamera veya araçla üretildiğini ve işlem geçmişini gösteren dijital kimlik belgesidir; paylaşımda silinebilir.|A digital provenance log showing which camera or tool made the file and its edits; platforms can strip it.") })
                ]
              }),
              W.jsxs("div", {
                className: "detConceptBox",
                children: [
                  W.jsx("b", { children: G("Dijital filigran|Digital watermark") }),
                  W.jsx("small", { children: G("Görüntünün piksellerine gizlenen görünmez üretim izidir; genelde yapay zekâ üretimini işaretlemek için eklenir.|An invisible mark embedded in the pixels, commonly used to label AI generation.") })
                ]
              })
            ]
          }),
          W.jsx("p", {
            className: "detRuleNote",
            children: G("Kural: Kayıt yokluğu sahtecilik, kayıt varlığı ise olayın doğruluğu anlamına gelmez.|Rule: Missing records do not prove fakery, and having a record does not prove the claimed event happened.")
          }),
          scanned
            ? W.jsxs("div", {
                className: "detRecordBox",
                role: "region",
                "aria-label": G("Örnek dosya kaydı|Sample file record"),
                children: [
                  W.jsx("strong", { children: G("Örnek kayıt|Sample record") }),
                  W.jsx("small", { className: "detRecordCtx", children: G(card.postContext) }),
                  W.jsxs("div", {
                    className: "detRecordRow",
                    children: [W.jsx("b", { children: G("C2PA geçmiş kaydı:|C2PA record:") }), " ", G(card.c2paRecord)]
                  }),
                  W.jsxs("div", {
                    className: "detRecordRow",
                    children: [W.jsx("b", { children: G("Dijital filigran:|Digital watermark:") }), " ", G(card.watermarkRecord)]
                  })
                ]
              })
            : W.jsx(q, { children: G("Örnek kaydı görmek için “Kaydı incele” düğmesine bas. Tarama yapılmadan kayıt sonucu gösterilmez.|Press “Inspect record” to view the sample record. Nothing is revealed before inspection.") }),
          W.jsx("div", {
            className: "socFlow",
            "data-k9-group": "det-wm-opts",
            children: [
              ["verified_cam", "Kamera kaydı (C2PA doğrulanmış)|Camera record (C2PA verified)"],
              ["declared_ai", "Yapay üretim bildirimi (C2PA / filigran)|AI generation disclosure (C2PA / watermark)"],
              ["insufficient", "Kanıt yetersiz (Kaynak ve bağlamı doğrula)|Insufficient evidence (Verify source & context)"]
            ].map(([val, lbl]) =>
              W.jsx(
                "button",
                {
                  type: "button",
                  disabled: !scanned,
                  className: "wide " + (curAns === val ? (val === card.status ? "accent" : "activeTab") : ""),
                  onClick: () => pickStatus(val),
                  children: G(lbl)
                },
                val
              )
            )
          }),
          curAns &&
            W.jsx(q, {
              type: curAns === card.status ? "good" : "warn",
              children: G(curAns === card.status ? card.explain : card.wrongNotes?.[curAns] || card.explain)
            }),
          W.jsx("div", {
            className: "line checkpoints",
            children: [[G("3 geçmiş kartını inceleyip sınıflandır|Inspect and classify all 3 history cards") + " (" + okCount + "/3)", okCount === 3]].map(([lbl, ok], idx) =>
              W.jsxs("span", { className: ok ? "done" : "", children: [ok && W.jsx(H, {}), lbl] }, idx)
            )
          }),
          gf(s, 2) && W.jsxs("button", { type: "button", className: "wide accent", onClick: () => go(3), children: [G("Sonraki: Bot avı|Next: Bot hunter"), W.jsx(F, {})] })
        ]
      })
    ]
  });
}

function detBotTab({ s, u, go }) {
  let DT = window.__KODERA_DET__;
  let [idx, setIdx] = x.useState(0);
  let [obsTiming, setObsTiming] = x.useState({});
  let [obsRepeat, setObsRepeat] = x.useState({});
  let [votes, setVotes] = x.useState({});
  let [solved, setSolved] = x.useState({});
  let [missingHint, setMissingHint] = x.useState({});
  let [expanded, setExpanded] = x.useState(!1);
  let timingRef = x.useRef(null);
  let repeatRef = x.useRef(null);

  let isChosen = v => v !== undefined && v !== null && v !== "";
  let acc = DT.BOT_ACCOUNTS[idx];
  let curTiming = obsTiming[acc.id];
  let curRepeat = obsRepeat[acc.id];
  let curVote = votes[acc.id];
  let curSolved = !!solved[acc.id];
  let curMissing = missingHint[acc.id] || "";
  let hasTiming = isChosen(curTiming);
  let hasRepeat = isChosen(curRepeat);
  let hasVote = isChosen(curVote);
  let obsComplete = hasTiming && hasRepeat;
  let okCnt = DT.BOT_ACCOUNTS.filter(a => !!solved[a.id]).length;
  let nextAcc = DT.BOT_ACCOUNTS.find(a => !solved[a.id]);

  typeof k9UseLive === "function" && k9UseLive("detective", 3, {
    accountId: acc.id,
    hasTiming,
    hasRepeat,
    hasVote,
    curOk: curSolved,
    okCount: okCnt,
    nextLabel: nextAcc ? nextAcc.name : ""
  });

  function evaluateAccount(accObj, nextT, nextR, nextV, triggerCheck) {
    let tVal = nextT[accObj.id];
    let rVal = nextR[accObj.id];
    let vVal = nextV[accObj.id];
    if (!isChosen(vVal) || !isChosen(tVal) || !isChosen(rVal)) return;
    let allOk = tVal === accObj.expectedTiming && rVal === accObj.expectedRepeat && vVal === accObj.isBot;
    if (triggerCheck) k9Check(s, 3, allOk);
    if (allOk && !solved[accObj.id]) {
      let nextSolved = { ...solved, [accObj.id]: !0 };
      setSolved(nextSolved);
      let cnt = DT.BOT_ACCOUNTS.filter(a => !!nextSolved[a.id]).length;
      if (cnt === DT.BOT_ACCOUNTS.length && !gf(s, 3)) {
        u({ botsSolved: !0 }, "detBot", 3, "3/3");
      }
    }
  }

  function clearMissing(accId) {
    if (missingHint[accId]) {
      let nextM = { ...missingHint };
      delete nextM[accId];
      setMissingHint(nextM);
    }
  }

  function pickTiming(val) {
    let nextT = { ...obsTiming, [acc.id]: val };
    setObsTiming(nextT);
    clearMissing(acc.id);
    if (!solved[acc.id] && isChosen(votes[acc.id])) {
      let nextV = { ...votes };
      delete nextV[acc.id];
      setVotes(nextV);
    }
  }

  function pickRepeat(val) {
    let nextR = { ...obsRepeat, [acc.id]: val };
    setObsRepeat(nextR);
    clearMissing(acc.id);
    if (!solved[acc.id] && isChosen(votes[acc.id])) {
      let nextV = { ...votes };
      delete nextV[acc.id];
      setVotes(nextV);
    }
  }

  function vote(isBotGuess) {
    if (!obsComplete) {
      let which = !hasTiming && !hasRepeat ? "both" : !hasTiming ? "timing" : "repeat";
      setMissingHint({ ...missingHint, [acc.id]: which });
      let target = (!hasTiming ? timingRef : repeatRef).current;
      target?.focus?.({ preventScroll: !0 });
      target?.scrollIntoView?.({ block: "center", inline: "nearest", behavior: typeof k9Reduced === "function" && k9Reduced() ? "instant" : "smooth" });
      return;
    }
    clearMissing(acc.id);
    let nextV = { ...votes, [acc.id]: isBotGuess };
    setVotes(nextV);
    evaluateAccount(acc, obsTiming, obsRepeat, nextV, !0);
  }

  let allCorrect = obsComplete && hasVote && curTiming === acc.expectedTiming && curRepeat === acc.expectedRepeat && curVote === acc.isBot;

  function feedbackMessage() {
    if (!obsComplete) {
      if (curMissing === "timing") {
        return G("Önce Gözlem 1 · Saatlik örüntü alanını seç. Saatlere bak: hesap hiç ara vermiş mi?|First complete Observation 1 · Hourly pattern. Look at the hours: does the account ever take a break?");
      }
      if (curMissing === "repeat") {
        return G("Önce Gözlem 2 · Mesaj tekrarı alanını seç. Mesajlara bak: aynı cümle sık sık yazılmış mı?|First complete Observation 2 · Message repetition. Look at the posts: is the same sentence repeated often?");
      }
      return G("Önce yukarıdaki iki gözlemi (Saatlik örüntü ve Mesaj tekrarı) ayrı ayrı seç.|First select both observations above (Hourly pattern and Message repetition).");
    }
    if (allCorrect) return G(acc.clue);
    if (acc.id === "human_night" && curVote === !0) {
      return G("Gece paylaşımı tek başına bot kanıtı değildir! Bu hesapta gündüz (09–15) dinlenme boşluğu var ve mesajlar özgün (%14 tekrar). İki gözleme tekrar bak.|Night posting alone is NOT proof of a bot! This account has a daytime rest gap (09–15) and original messages (14% repeat). Re-check both observations.");
    }
    let issues = [];
    if (curTiming !== acc.expectedTiming) {
      issues.push(G("Saatlik örüntü gözlemini 24 saatlik grafiğe bakarak tekrar kontrol et (0 paylaşımlı dinlenme aralığı var mı?).|Re-check the hourly pattern on the 24h chart (are there zero-post rest gaps?)."));
    }
    if (curRepeat !== acc.expectedRepeat) {
      issues.push(G("Mesaj tekrarı gözlemini örnek paylaşımlara ve yüzdeye bakarak tekrar kontrol et.|Re-check message repetition using the sample posts and percentage."));
    }
    if (curVote !== acc.isBot) {
      issues.push(G("İki gözlemi birlikte okuyup kararını güncelle.|Combine both observations and update your verdict."));
    }
    return issues.join(" ");
  }

  let obsText = detSceneDescription({
    sceneKind: "bot",
    hourly: acc.hourly,
    postsPerHour: acc.postsPerHour,
    nightActivity: acc.nightActivity,
    copyPasteRate: acc.copyPasteRate,
    isBotAccount: acc.isBot
  });

  return W.jsxs("div", {
    className: "nnMainGrid" + (expanded ? " expanded" : ""),
    children: [
      W.jsxs("section", {
        className: "panel socFlow",
        children: [
          W.jsx("div", {
            className: "line wrapLine",
            children: DT.BOT_ACCOUNTS.map((a, i) =>
              W.jsx(
                "button",
                {
                  type: "button",
                  className: idx === i ? "activeTab" : "",
                  onClick: () => setIdx(i),
                  children: a.name + (solved[a.id] ? " ✓" : "")
                },
                a.id
              )
            )
          }),
          W.jsx(det3DStage, {
            sceneKind: "bot",
            isBotAccount: acc.isBot,
            hourly: acc.hourly,
            postsPerHour: acc.postsPerHour,
            nightActivity: acc.nightActivity,
            copyPasteRate: acc.copyPasteRate,
            accountName: acc.name,
            expanded: expanded,
            onToggleExpand: () => setExpanded(v => !v),
            badgeText: acc.name + " · " + okCnt + "/3",
            storyText: obsText
          }),
          W.jsxs("div", {
            className: "detBotCompare",
            role: "region",
            "aria-label": G("Üç hesabın karşılaştırması|Comparison of the three accounts"),
            children: [
              W.jsx("strong", { children: G("Üç hesapta saatlik örüntü ve mesaj tekrarı|Hourly pattern & repetition across 3 accounts") }),
              W.jsx("div", {
                className: "detBotRows",
                children: DT.BOT_ACCOUNTS.map((a, i) =>
                  W.jsxs(
                    "button",
                    {
                      type: "button",
                      className: "detBotRow" + (idx === i ? " isCurrent" : ""),
                      onClick: () => setIdx(i),
                      children: [
                        W.jsx("span", { className: "detBotName", children: a.name + (solved[a.id] ? " ✓" : "") }),
                        W.jsx("span", {
                          className: "detSpark",
                          "aria-hidden": "true",
                          children: a.hourly.map((v, bi) => {
                            let hPct = v === 0 ? 10 : Math.min(100, Math.round(24 + Math.log10(v + 1) * 38));
                            return W.jsx("i", { className: v === 0 ? "isZero" : "", style: { height: hPct + "%" } }, bi);
                          })
                        }),
                        W.jsxs("span", { className: "detBotMeta", children: [a.postsPerHour, G("/sa|/h"), " · ", G("Gece|Night"), " %", a.nightActivity, " · ", G("Tekrar|Repeat"), " %", a.copyPasteRate] })
                      ]
                    },
                    a.id
                  )
                )
              })
            ]
          })
        ]
      }),
      W.jsxs("aside", {
        className: "panel socFlow",
        children: [
          W.jsx("h3", { children: acc.name }),
          W.jsxs("div", {
            className: "rlStatsRow",
            children: [
              W.jsxs("div", {
                className: "rlStatCard",
                children: [
                  W.jsx("small", { children: G("Saatlik paylaşım|Posts / hour") }),
                  W.jsx("strong", { children: String(acc.postsPerHour) }),
                  W.jsx("span", { children: G("Gece payı|Night share") + ": %" + acc.nightActivity })
                ]
              }),
              W.jsxs("div", {
                className: "rlStatCard",
                children: [
                  W.jsx("small", { children: G("Mesaj tekrarı|Message repeat") }),
                  W.jsx("strong", { children: "%" + acc.copyPasteRate }),
                  W.jsx("span", { children: acc.hourly.some(v => v === 0) ? G("0 paylaşımlı aralık var|Has 0-post gap") : G("0 paylaşımlı aralık yok|No 0-post gap") })
                ]
              })
            ]
          }),
          W.jsxs("div", {
            className: "detSamplePosts",
            children: [
              W.jsx("b", { children: G("Örnek paylaşımlar|Sample posts") }),
              W.jsx("ul", {
                children: acc.samplePosts.map((msg, mi) => W.jsx("li", { children: G(msg) }, mi))
              })
            ]
          }),
          W.jsx("p", {
            className: "detRuleNote",
            children: G("Dikkat: Gece paylaşımı tek başına bot kanıtı değildir. Önce iki gözlemi ayrı ayırt et, sonra kararını ver.|Note: Night posting alone never proves a bot. Distinguish both observations first, then decide.")
          }),
          W.jsxs("div", {
            ref: timingRef,
            className: "detStepCard",
            tabIndex: -1,
            role: "group",
            "data-k9-group": "det-bot-timing",
            "aria-label": G("Gözlem 1 · Saatlik örüntü|Observation 1 · Hourly pattern"),
            children: [
              W.jsx("b", { children: G("Gözlem 1 · Saatlik örüntü|Observation 1 · Hourly pattern") }),
              W.jsx("div", {
                className: "detMiniOpts",
                children: [
                  ["varied", "Dinlenme boşluğu var / dalgalı|Has rest gaps / varied"],
                  ["nonstop", "7/24 kesintisiz ve tekdüze|24/7 nonstop and uniform"]
                ].map(([val, lbl]) =>
                  W.jsx(
                    "button",
                    {
                      type: "button",
                      className: curTiming === val ? "activeTab" : "",
                      "aria-pressed": curTiming === val,
                      onClick: () => pickTiming(val),
                      children: G(lbl)
                    },
                    val
                  )
                )
              })
            ]
          }),
          W.jsxs("div", {
            ref: repeatRef,
            className: "detStepCard",
            tabIndex: -1,
            role: "group",
            "data-k9-group": "det-bot-repeat",
            "aria-label": G("Gözlem 2 · Mesaj tekrarı|Observation 2 · Message repetition"),
            children: [
              W.jsx("b", { children: G("Gözlem 2 · Mesaj tekrarı|Observation 2 · Message repetition") }),
              W.jsx("div", {
                className: "detMiniOpts",
                children: [
                  ["original", "Özgün / düşük tekrar|Original / low repetition"],
                  ["repeated", "Aynı mesaj yoğun tekrarlı|Same message heavily repeated"]
                ].map(([val, lbl]) =>
                  W.jsx(
                    "button",
                    {
                      type: "button",
                      className: curRepeat === val ? "activeTab" : "",
                      "aria-pressed": curRepeat === val,
                      onClick: () => pickRepeat(val),
                      children: G(lbl)
                    },
                    val
                  )
                )
              })
            ]
          }),
          W.jsxs("div", {
            className: "detStepCard",
            tabIndex: -1,
            role: "group",
            "data-k9-group": "det-bot-opts",
            "aria-label": G("Karar · İki gözlemi birleştir|Verdict · Combine both observations"),
            children: [
              W.jsx("b", { children: G("Karar · İki gözlemi birleştir|Verdict · Combine both observations") }),
              W.jsxs("div", {
                className: "line wrapLine",
                children: [
                  W.jsx("button", { type: "button", className: curVote === !1 ? "accent" : "", "aria-pressed": curVote === !1, onClick: () => vote(!1), children: G("İnsan Davranışı|Human Pattern") }),
                  W.jsx("button", { type: "button", className: curVote === !0 ? "accent" : "", "aria-pressed": curVote === !0, onClick: () => vote(!0), children: G("Otomatik Bot Şüphesi|Bot / Automation") })
                ]
              })
            ]
          }),
          (hasVote || !!curMissing) && W.jsx(q, { type: allCorrect ? "good" : "warn", children: feedbackMessage() }),
          W.jsx("div", {
            className: "line checkpoints",
            children: [[G("3 hesapta iki gözlem ve karar|Both observations & verdict for 3 accounts") + " (" + okCnt + "/3)", okCnt === 3]].map(([lbl, ok], i) =>
              W.jsxs("span", { className: ok ? "done" : "", children: [ok && W.jsx(H, {}), lbl] }, i)
            )
          }),
          gf(s, 3) && W.jsxs("button", { type: "button", className: "wide accent", onClick: () => go(4), children: [G("Sonraki: Dedektif sınavı|Next: Detective exam"), W.jsx(F, {})] })
        ]
      })
    ]
  });
}

function detExamTab({ s, u }) {
  let DT = window.__KODERA_DET__;
  let [cIdx, setCIdx] = x.useState(0);
  let [votes, setVotes] = x.useState({});
  let [solved, setSolved] = x.useState({});
  let [clueFocus, setClueFocus] = x.useState({});
  let [expanded, setExpanded] = x.useState(!1);

  let cur = DT.EXAM_CASES[cIdx];
  let curVote = votes[cur.id];
  let curSolved = !!solved[cur.id];
  let curClueOn = !!clueFocus[cur.id];
  let score = DT.EXAM_CASES.filter(c => !!solved[c.id]).length;
  let nextExam = DT.EXAM_CASES.find(c => !solved[c.id]);

  typeof k9UseLive === "function" && k9UseLive("detective", 4, {
    curOk: curSolved,
    okCount: score,
    nextLabel: nextExam ? nextExam.title : ""
  });

  function decide(verdict) {
    let nextVotes = { ...votes, [cur.id]: verdict };
    let isRight = verdict === cur.expected;
    let nextSolved = isRight ? { ...solved, [cur.id]: !0 } : solved;
    setVotes(nextVotes);
    if (isRight) {
      setSolved(nextSolved);
      setClueFocus(prev => ({ ...prev, [cur.id]: !1 }));
    }
    k9Check(s, 4, isRight);
    let sc = DT.EXAM_CASES.filter(c => !!nextSolved[c.id]).length;
    let patch = { examScore: Math.max(s.examScore || 0, sc) };
    u(patch, "detExam", sc === 4 ? 4 : null, sc + "/4");
  }

  function returnToClue() {
    // Direct the learner to the relevant clue and clear only this wrong attempt without erasing prior solved cases
    setClueFocus(prev => ({ ...prev, [cur.id]: !0 }));
    setVotes(prev => {
      let copy = { ...prev };
      delete copy[cur.id];
      return copy;
    });
  }

  let verdictButtons = [
    ["consistent", "Tutarlı Kanıt (Fizik + Kaynak Uyumlu)|Consistent Evidence (Physics + Source)"],
    ["suspect", "Şüpheli / Tutarsız (AI veya Montaj — Doğrula)|Suspicious / Inconsistent (Possible AI or Edit)"],
    ["insufficient", "Kanıt Yetersiz (Kaynak & Bağlam Kontrolü Gerekir)|Insufficient Evidence (Verify Source & Context)"]
  ];

  let showGuides = curVote !== undefined || curClueOn;
  let obsText = detSceneDescription({ sceneKind: cur.sceneKind, scannerOn: showGuides });

  return W.jsxs("div", {
    className: "nnMainGrid" + (expanded ? " expanded" : ""),
    children: [
      W.jsxs("section", {
        className: "panel socFlow",
        children: [
          W.jsx("div", {
            className: "line wrapLine",
            children: DT.EXAM_CASES.map((c, i) =>
              W.jsx(
                "button",
                {
                  type: "button",
                  className: cIdx === i ? "activeTab" : "",
                  onClick: () => setCIdx(i),
                  children: G(c.title) + (solved[c.id] ? " ✓" : "")
                },
                c.id
              )
            )
          }),
          W.jsx(det3DStage, {
            sceneKind: cur.sceneKind,
            scannerOn: showGuides,
            revealDetail: curVote !== undefined,
            clueFound: curSolved,
            expanded: expanded,
            onToggleExpand: () => setExpanded(v => !v),
            badgeText: G("Kanıt puanı|Evidence score") + ": " + score + "/4",
            storyText: obsText
          })
        ]
      }),
      W.jsxs("aside", {
        className: "panel socFlow",
        children: [
          W.jsx("h3", { children: G(cur.title) }),
          W.jsx("div", {
            className: curClueOn ? "detClueFocus" : "",
            children: W.jsx(q, { children: G(cur.contextNote) })
          }),
          curClueOn && curVote === undefined &&
            W.jsx(q, {
              type: "warn",
              children: G(cur.retryHint)
            }),
          W.jsx("div", {
            className: "socFlow",
            "data-k9-group": "det-exam-opts",
            children: verdictButtons.map(([val, lbl]) =>
              W.jsx(
                "button",
                {
                  type: "button",
                  className: "wide " + (curVote === val ? (val === cur.expected ? "accent" : "activeTab") : ""),
                  onClick: () => decide(val),
                  children: G(lbl)
                },
                val
              )
            )
          }),
          curVote !== undefined &&
            W.jsxs(q, {
              type: curVote === cur.expected ? "good" : "warn",
              children: [
                W.jsxs("div", {
                  className: "detExamBox",
                  children: [
                    W.jsxs("p", { children: [W.jsx("b", { children: G("Ne gördün?|What did you observe?") }), " ", G(cur.observed)] }),
                    W.jsxs("p", { children: [W.jsx("b", { children: G("Bundan ne çıkarabilirsin?|What can you conclude?") }), " ", G(cur.conclusion)] })
                  ]
                }),
                curVote !== cur.expected &&
                  W.jsxs("div", {
                    className: "detRetryRow",
                    children: [
                      W.jsx("small", { children: G(cur.retryHint) }),
                      W.jsx("button", {
                        type: "button",
                        className: "activeTab",
                        onClick: returnToClue,
                        children: G("İlgili ipucuna dön|Return to the relevant clue")
                      })
                    ]
                  })
              ]
            }),
          W.jsx("div", {
            className: "line checkpoints",
            children: [[G("4/4 vaka kanıt değerlendirmesi|4/4 evidence evaluations") + " (" + score + "/4)", score === 4]].map(([lbl, ok], i) =>
              W.jsxs("span", { className: ok ? "done" : "", children: [ok && W.jsx(H, {}), lbl] }, i)
            )
          })
        ]
      })
    ]
  });
}

function detDuelTab({ s, u }) {
  let [scan, setScan] = x.useState(!1);
  let [ans, setAns] = x.useState(-1);
  typeof k9UseLive === "function" && k9UseLive("detective", 5, { ran: scan });

  let obsA = detSceneDescription({ sceneKind: "shadow_real", scannerOn: scan });
  let obsB = detSceneDescription({ sceneKind: "shadow_fake", scannerOn: scan });

  return W.jsxs("div", {
    className: "socFlow",
    children: [
      W.jsxs("div", {
        className: "panel line spread wrapLine",
        children: [
          W.jsxs("div", {
            className: "socFlow",
            children: [
              W.jsx("b", { children: G("İki Parkı Eş Ölçekte Karşılaştır|Compare Two Parks at Equal Scale") }),
              W.jsx("small", { children: G("Eş ölçek · Aynı güneş konumu (Sol üst) · Aynı ağaç ve robot boyutu|Equal scale · Same sun position (Top-left) · Identical tree and robot scale") })
            ]
          }),
          W.jsxs("button", {
            type: "button",
            className: scan ? "activeTab" : "accent",
            "aria-pressed": scan,
            onClick: () => {
              setScan(!0);
              u({ duelDone: !0 }, "detDuel", null, "compared");
            },
            children: [W.jsx(wo, {}), G(scan ? "İki sahne eş ölçekte tarandı|Both scenes scanned at equal scale" : "İki sahneyi eş ölçekte tara|Scan both at equal scale")]
          })
        ]
      }),
      W.jsxs("div", {
        className: "two detDuelGrid",
        children: [
          W.jsxs("section", {
            className: "panel socFlow",
            children: [
              W.jsxs("div", {
                className: "line spread",
                children: [
                  W.jsx("h3", { children: G("Park A|Park A") }),
                  W.jsx("span", { className: "tag", children: G(scan ? "İki gölge de sağa|Both shadows right" : "Tarama bekleniyor|Awaiting scan") })
                ]
              }),
              W.jsx(det3DStage, {
                sceneKind: "shadow_real",
                scannerOn: scan,
                sameScale: !0,
                compact: !0,
                badgeText: G(scan ? "Eş ölçek · Park A|Equal scale · Park A" : "Park A|Park A")
              }),
              W.jsx("small", { className: "detDuelObs", children: obsA })
            ]
          }),
          W.jsxs("section", {
            className: "panel socFlow",
            children: [
              W.jsxs("div", {
                className: "line spread",
                children: [
                  W.jsx("h3", { children: G("Park B|Park B") }),
                  W.jsx("span", { className: "tag", children: G(scan ? "Ağaç sağa · Robot sola|Tree right · Robot left" : "Tarama bekleniyor|Awaiting scan") })
                ]
              }),
              W.jsx(det3DStage, {
                sceneKind: "shadow_fake",
                scannerOn: scan,
                sameScale: !0,
                compact: !0,
                badgeText: G(scan ? "Eş ölçek · Park B|Equal scale · Park B" : "Park B|Park B")
              }),
              W.jsx("small", { className: "detDuelObs", children: obsB })
            ]
          })
        ]
      }),
      scan &&
        W.jsxs("section", {
          className: "panel socFlow",
          children: [
            W.jsx(q, {
              children: G(
                "Park B’deki gölge uyuşmazlığı yapay zekâ üretimi olabileceği gibi fotoğraf montajı, sonradan eklenen bir nesne veya ikinci bir ışık kaynağıyla da açıklanabilir. Yalnızca gölgeye bakarak “kesin yapay” demek zorunlu değildir.|The shadow mismatch in Park B could result from AI generation, photo montage/editing, an added object, or a second light source. Shadows alone never force a “definitely AI” verdict."
              )
            }),
            W.jsx("h3", { children: G("Dedektif sorusu|Detective question") }),
            W.jsx("p", {
              children: G(
                "Park B’de robotun gölgesi ışık yönüyle uyuşmuyor. Bu gözleme dayanarak hangi yaklaşım en doğrudur?|In Park B, the robot’s shadow clashes with the light direction. Based on this observation, which approach is soundest?"
              )
            }),
            W.jsx("div", {
              className: "socFlow",
              "data-k9-group": "det-duel-quiz",
              children: [
                "Gölge uyuşmazlığı yapay zekâ, fotoğraf montajı veya başka bir düzenleme şüphesi doğurur; kaynak, tersine görsel arama ve varsa C2PA ile doğrulanmalıdır|A shadow mismatch raises suspicion of AI, photo montage, or another edit; verify via source, reverse image search, and any C2PA record",
                "Gölge uyuşmazlığı gördüğümüz anda görüntüye “kesin yapay” damgası vurmalıyız|As soon as we see a shadow mismatch, we must stamp the image “definitely AI”",
                "Park A’daki gibi gölgeler tutarlıysa fotoğrafı kontrol etmeden kesin gerçek kabul edebiliriz|If shadows match like in Park A, we can accept the photo as definitely real without checking context"
              ].map((lbl, idx) =>
                W.jsx(
                  "button",
                  {
                    type: "button",
                    className: "wide " + (ans === idx ? (idx === 0 ? "accent" : "activeTab") : ""),
                    onClick: () => {
                      setAns(idx);
                      k9Check(s, 5, idx === 0);
                      if (idx === 0) u({ duelDone: !0 }, "detDuel", 5, "correct");
                    },
                    children: G(lbl)
                  },
                  idx
                )
              )
            }),
            ans >= 0 &&
              W.jsx(q, {
                type: ans === 0 ? "good" : "warn",
                children:
                  ans === 0
                    ? G("Doğru! Gölge uyuşmazlığı montaj gibi başka açıklamalar da taşıyabilir; bu yüzden “kesin yapay”a atlamak yerine kaynak, bağlam, tersine arama ve C2PA birlikte değerlendirilir.|Correct! A shadow mismatch can have alternative explanations like photo montage, so combine source, context, reverse search, and C2PA instead of jumping to “definitely AI”.")
                    : ans === 1
                    ? G("Gölge uyuşmazlığı tek başına “kesin yapay” kanıtı değildir — klasik bir fotoğraf montajı veya ikinci ışık kaynağı da aynı görüntüyü oluşturabilir.|A shadow mismatch alone does not force “definitely AI” — classic photo montage or a second light source can produce the same look.")
                    : G("Gölgeleri tutarlı gerçek bir fotoğraf bile eski bir olaydan alınıp yanlış başlıkla paylaşılabilir — bağlamı mutlaka doğrula!|Even a real photo with consistent shadows can be recycled under a false caption — always verify context!")
              })
          ]
        })
    ]
  });
}

function detScene({ s: e, u: t, k: n, go: r, openJournal: i }) {
  let Tab = [detShadowTab, detMirrorTab, detWatermarkTab, detBotTab, detExamTab, detDuelTab][n] || detShadowTab;
  let icons = [nc, wo, ss, to, yt, vr];
  return W.jsxs("div", {
    className: "social socFlow rlLab nnLab detLab",
    children: [
      W.jsx("div", {
        className: "modeNav socialModes",
        role: "group",
        "aria-label": G("Deepfake ve güvenlik dedektifi deneyleri|Deepfake & safety detective experiments"),
        children: af[9].map((lbl, idx) => {
          let Icon = icons[idx] || wo;
          return W.jsxs("button", { type: "button", "aria-pressed": idx === n, onClick: () => r(idx), children: [W.jsx(Icon, {}), G(lbl), gf(e, idx) && W.jsx(H, { className: "markOk" })] }, idx);
        })
      }),
      W.jsx(Tab, { s: e, u: t, go: r }, n),
      W.jsxs("div", {
        className: "line panel socialFooter",
        children: [
          W.jsx("span", { className: "socLogo", children: W.jsx(ss, {}) }),
          W.jsx("small", { className: "growFlex", children: G("Işık/gölge ve yansıma incelemesi, fotoğraf geçmişi (C2PA / filigran) ve bot davranış deneyleri çevrim dışı çalışır.|Light/shadow and mirror checks, photo history (C2PA / watermark), and bot behaviour experiments run offline.") }),
          W.jsxs("button", { type: "button", onClick: i, children: [W.jsx(z, {}), G("Gözlem yaz|Record an observation")] }),
          gf(e, n) && n < 5 && W.jsxs("button", { type: "button", className: "accent", onClick: () => r(n + 1), children: [G(af[9][n + 1]), W.jsx(F, {})] })
        ]
      })
    ]
  });
}
