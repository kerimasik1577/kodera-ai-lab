/*
 * Kodera AI Lab — Lab 10 UI: Gerçek mi, Yapay mı? (3D Deepfake & Safety Detective)
 * 6 interactive 3D forensic tabs:
 *   0: Işık ve gölge (shadow)       — 3D Sunlit Park + Light Ray Scanner to catch reverse shadow!
 *   1: Yansıma dedektifi (mirror)   — 3D Mirror Room to catch AI color reflection mismatch!
 *   2: Dijital filigran (watermark) — C2PA / Invisible Watermark 3D holographic card scanner
 *   3: Bot avı (bot)                — 3D Social Hub comparing real human vs synchronized 24/7 bots
 *   4: Dedektif sınavı (cases)      — 4 rapid-fire 3D forensic cases (Real vs AI Fake)
 *   5: Işık düellosu (duel)         — Side-by-side 3D Real Physics vs AI Glitch park comparison
 */

function detShadowTab({ s, u, go }) {
  let DT = window.__KODERA_DET__;
  let [caseIdx, setCaseIdx] = x.useState(0);
  let [scan, setScan] = x.useState(!1);
  let [picks, setPicks] = x.useState({});
  let [expanded, setExpanded] = x.useState(!1);

  let cur = DT.SHADOW_CASES[caseIdx];
  let curPick = picks[cur.id];
  let okCount = DT.SHADOW_CASES.filter(c => picks[c.id] === c.answer).length;
  let nextShadow = DT.SHADOW_CASES.find(c => picks[c.id] !== c.answer);
  typeof k9UseLive === "function" && k9UseLive("detective", 0, {
    scan: scan,
    curOk: curPick === cur.answer,
    okCount: okCount,
    nextLabel: nextShadow ? nextShadow.title : ""
  });

  function choose(val) {
    let next = { ...picks, [cur.id]: val };
    setPicks(next);
    setScan(!0);
    k9Check(s,0,val===cur.answer);
    let cnt = DT.SHADOW_CASES.filter(c => next[c.id] === c.answer).length;
    if (cnt === DT.SHADOW_CASES.length) {
      u({ shadowFound: !0 }, "detShadow", 0, "2/2");
    }
  }

  let options = [
    ["consistent", "Gölgeler ışık kaynağıyla tutarlı|Shadows match the light source"],
    ["contradiction", "Gölge çelişkisi var (AI veya montaj olabilir — kaynağı kontrol et)|Shadow contradiction (possible AI or edit — verify source)"],
    ["insufficient", "Kanıt yetersiz (Gölgeden kesin yargı verilemez)|Insufficient evidence (Cannot judge from shadows alone)"]
  ];

  return W.jsxs("div", {
    className: "nnMainGrid" + (expanded ? " expanded" : ""),
    children: [
      W.jsxs("section", {
        className: "panel socFlow",
        children: [
          W.jsx("div", {
            className: "line wrapLine",
            children: DT.SHADOW_CASES.map((c, idx) =>
              W.jsx("button", { type: "button", className: caseIdx === idx ? "activeTab" : "", onClick: () => { setCaseIdx(idx); setScan(!1); }, children: G(c.title) + (picks[c.id] === c.answer ? " ✓" : "") }, c.id)
            )
          }),
          W.jsx(det3DStage, {
            sceneKind: cur.sceneKind,
            scannerOn: scan,
            clueFound: curPick === cur.answer,
            expanded: expanded,
            onToggleExpand: () => setExpanded(v => !v),
            badgeText: G("Değerlendirilen|Evaluated") + ": " + okCount + "/2",
            storyText: curPick ? cur.clue : "3B parkı döndür, ışık kaynağını ve gölgeleri incele. Unutma: Her sahnede kesin görsel kanıt bulunmayabilir!|Orbit the 3D park and inspect light and shadows. Remember: Not every scene provides decisive visual proof!"
          }),
          W.jsxs("button", {
            type: "button",
            className: scan ? "activeTab" : "accent",
            onClick: () => setScan(v => !v),
            children: [W.jsx(wo, {}), G(scan ? "Işık Tarayıcısı Açık|Light Scanner On" : "Işık Tarayıcısını Aç|Enable Light Scanner")]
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
            "data-k9-group": "det-shadow-opts",
            children: options.map(([val, lbl]) =>
              W.jsx("button", { type: "button", className: "wide " + (curPick === val ? (val === cur.answer ? "accent" : "activeTab") : ""), onClick: () => choose(val), children: G(lbl) }, val)
            )
          }),
          curPick && W.jsx(q, { type: curPick === cur.answer ? "good" : "warn", children: G(cur.clue) }),
          W.jsx("div", {
            className: "line checkpoints",
            children: [[G("2 vakayı kanıta göre değerlendir|Evaluate both cases from evidence") + " (" + okCount + "/2)", okCount === 2]].map(([lbl, ok], idx) =>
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
  let [scan, setScan] = x.useState(!1);
  let [picks, setPicks] = x.useState({});
  let [expanded, setExpanded] = x.useState(!1);

  let cur = DT.MIRROR_CASES[caseIdx];
  let curPick = picks[cur.id];
  let okCount = DT.MIRROR_CASES.filter(c => picks[c.id] === c.answer).length;
  let nextMirror = DT.MIRROR_CASES.find(c => picks[c.id] !== c.answer);
  typeof k9UseLive === "function" && k9UseLive("detective", 1, {
    scan: scan,
    curOk: curPick === cur.answer,
    okCount: okCount,
    nextLabel: nextMirror ? nextMirror.title : ""
  });

  function choose(val) {
    let next = { ...picks, [cur.id]: val };
    setPicks(next);
    setScan(!0);
    k9Check(s,1,val===cur.answer);
    let cnt = DT.MIRROR_CASES.filter(c => next[c.id] === c.answer).length;
    if (cnt === DT.MIRROR_CASES.length) {
      u({ mirrorFound: !0 }, "detMirror", 1, "2/2");
    }
  }

  let options = [
    ["contradiction", "Açık yansıma çelişkisi (AI veya düzenleme şüphesi)|Clear reflection contradiction (AI or edit suspected)"],
    ["consistent", "Yansıma tamamen eksiksiz ve tutarlı|Reflection is complete and consistent"],
    ["insufficient", "Kanıt yetersiz (Ayna açısı/buğu nedeniyle karar verilemez)|Insufficient evidence (Angle/frost prevents a firm verdict)"]
  ];

  return W.jsxs("div", {
    className: "nnMainGrid" + (expanded ? " expanded" : ""),
    children: [
      W.jsxs("section", {
        className: "panel socFlow",
        children: [
          W.jsx("div", {
            className: "line wrapLine",
            children: DT.MIRROR_CASES.map((c, idx) =>
              W.jsx("button", { type: "button", className: caseIdx === idx ? "activeTab" : "", onClick: () => { setCaseIdx(idx); setScan(!1); }, children: G(c.title) + (picks[c.id] === c.answer ? " ✓" : "") }, c.id)
            )
          }),
          W.jsx(det3DStage, {
            sceneKind: cur.sceneKind,
            scannerOn: scan,
            clueFound: curPick === cur.answer,
            expanded: expanded,
            onToggleExpand: () => setExpanded(v => !v),
            badgeText: G("Değerlendirilen|Evaluated") + ": " + okCount + "/2",
            storyText: curPick ? cur.clue : "3B Ayna Odasını döndür! Her iki vakada da kanıtın yeterli olup olmadığını dikkatle kontrol et.|Orbit the 3D Mirror Room! Check whether visual evidence is decisive in each case."
          }),
          W.jsxs("button", {
            type: "button",
            className: scan ? "activeTab" : "accent",
            onClick: () => setScan(v => !v),
            children: [W.jsx(wo, {}), G(scan ? "Yansıma Tarayıcısı Açık|Mirror Scanner On" : "Yansıma Tarayıcısını Aç|Enable Mirror Scanner")]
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
              W.jsx("button", { type: "button", className: "wide " + (curPick === val ? (val === cur.answer ? "accent" : "activeTab") : ""), onClick: () => choose(val), children: G(lbl) }, val)
            )
          }),
          curPick && W.jsx(q, { type: curPick === cur.answer ? "good" : "warn", children: G(cur.clue) }),
          W.jsx("div", {
            className: "line checkpoints",
            children: [[G("2 ayna vakasını değerlendir|Evaluate both mirror cases") + " (" + okCount + "/2)", okCount === 2]].map(([lbl, ok], idx) =>
              W.jsxs("span", { className: ok ? "done" : "", children: [ok && W.jsx(H, {}), lbl] }, idx)
            )
          }),
          gf(s, 1) && W.jsxs("button", { type: "button", className: "wide accent", onClick: () => go(2), children: [G("Sonraki: Dijital filigran|Next: Watermark"), W.jsx(F, {})] })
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
  let [expanded, setExpanded] = x.useState(!1);

  let card = DT.WATERMARK_CARDS[cardIdx];
  let scanned = !!scannedMap[card.id];
  let okCount = DT.WATERMARK_CARDS.filter(c => answers[c.id] === c.status).length;
  let nextCard = DT.WATERMARK_CARDS.find(c => answers[c.id] !== c.status);
  typeof k9UseLive === "function" && k9UseLive("detective", 2, {
    scanned: scanned,
    curOk: answers[card.id] === card.status,
    okCount: okCount,
    nextLabel: nextCard ? nextCard.title : ""
  });

  function scanCard() {
    setScannedMap(prev => ({ ...prev, [card.id]: !0 }));
  }

  function pickStatus(st) {
    let next = { ...answers, [card.id]: st };
    setAnswers(next);
    setScannedMap(prev => ({ ...prev, [card.id]: !0 }));
    k9Check(s,2,st===card.status);
    let cnt = DT.WATERMARK_CARDS.filter(c => next[c.id] === c.status).length;
    if (cnt === DT.WATERMARK_CARDS.length) {
      u({ watermarksSolved: !0 }, "detWatermark", 2, "3/3");
    }
  }

  return W.jsxs("div", {
    className: "nnMainGrid" + (expanded ? " expanded" : ""),
    children: [
      W.jsxs("section", {
        className: "panel socFlow",
        children: [
          W.jsx("div", {
            className: "line wrapLine",
            children: DT.WATERMARK_CARDS.map((c, idx) =>
              W.jsx("button", { type: "button", className: cardIdx === idx ? "activeTab" : "", onClick: () => setCardIdx(idx), children: G(c.title) + (answers[c.id] === c.status ? " ✓" : "") }, c.id)
            )
          }),
          W.jsx(det3DStage, {
            sceneKind: "watermark",
            scannerOn: scanned,
            watermarkPattern: card.pattern,
            expanded: expanded,
            onToggleExpand: () => setExpanded(v => !v),
            badgeText: G("Çözülen|Solved") + ": " + okCount + "/3",
            storyText: scanned ? card.signature : "'C2PA / Filigran Tara'ya bas! Unutma: C2PA kaydının olmaması fotoğrafın sahte olduğunu tek başına kanıtlamaz.|Press 'Scan C2PA / Watermark'! Remember: Missing C2PA never proves a photo is fake on its own."
          }),
          W.jsxs("button", {
            type: "button",
            className: scanned ? "activeTab" : "accent",
            onClick: scanCard,
            children: [W.jsx(So, {}), G("C2PA / Görünmez Filigran Tara|Scan C2PA / Watermark")]
          })
        ]
      }),
      W.jsxs("aside", {
        className: "panel socFlow",
        children: [
          W.jsx("h3", { children: G(card.title) }),
          W.jsx("p", {
            children: G(
              "C2PA dijital imzaları uyumlu cihazların üretim geçmişini kaydeder; ancak birçok platform meta veriyi siler ve gerçek eski fotoğraflar yanlış bağlamda paylaşılabilir.|C2PA records provenance from compatible tools, yet platforms often strip metadata and real old photos can be shared out of context."
            )
          }),
          scanned && W.jsx(q, { children: G(card.signature) }),
          W.jsx("div", {
            className: "socFlow",
            "data-k9-group": "det-wm-opts",
            children: [
              ["verified_cam", "Doğrulanmış Kamera C2PA Kaydı|Verified Camera C2PA Record"],
              ["declared_ai", "AI Üretimi Bildirimi (Filigran / C2PA)|Declared AI Generation (Watermark / C2PA)"],
              ["insufficient", "Kanıt Yetersiz (C2PA yok — Kaynak & Bağlamı Doğrula!)|Insufficient Evidence (No C2PA — Verify Source & Context!)"]
            ].map(([val, lbl]) =>
              W.jsx("button", { type: "button", className: "wide " + (answers[card.id] === val ? (val === card.status ? "accent" : "activeTab") : ""), onClick: () => pickStatus(val), children: G(lbl) }, val)
            )
          }),
          answers[card.id] && W.jsx(q, { type: answers[card.id] === card.status ? "good" : "warn", children: G(card.explain) }),
          gf(s, 2) && W.jsxs("button", { type: "button", className: "wide accent", onClick: () => go(3), children: [G("Sonraki: Bot avı|Next: Bot hunter"), W.jsx(F, {})] })
        ]
      })
    ]
  });
}

function detBotTab({ s, u, go }) {
  let DT = window.__KODERA_DET__;
  let [idx, setIdx] = x.useState(0);
  let [votes, setVotes] = x.useState({});
  let [expanded, setExpanded] = x.useState(!1);

  let acc = DT.BOT_ACCOUNTS[idx];
  let okCnt = DT.BOT_ACCOUNTS.filter(a => votes[a.id] === a.isBot).length;
  let nextAcc = DT.BOT_ACCOUNTS.find(a => votes[a.id] !== a.isBot);
  typeof k9UseLive === "function" && k9UseLive("detective", 3, {
    curOk: votes[acc.id] === acc.isBot,
    okCount: okCnt,
    nextLabel: nextAcc ? nextAcc.name : ""
  });

  function vote(isBotGuess) {
    let next = { ...votes, [acc.id]: isBotGuess };
    setVotes(next);
    k9Check(s,3,isBotGuess===acc.isBot);
    let cnt = DT.BOT_ACCOUNTS.filter(a => next[a.id] === a.isBot).length;
    if (cnt === DT.BOT_ACCOUNTS.length) {
      u({ botsSolved: !0 }, "detBot", 3, "3/3");
    }
  }

  return W.jsxs("div", {
    className: "nnMainGrid" + (expanded ? " expanded" : ""),
    children: [
      W.jsxs("section", {
        className: "panel socFlow",
        children: [
          W.jsx("div", {
            className: "line wrapLine",
            children: DT.BOT_ACCOUNTS.map((a, i) =>
              W.jsx("button", { type: "button", className: idx === i ? "activeTab" : "", onClick: () => setIdx(i), children: a.name + (votes[a.id] === a.isBot ? " ✓" : "") }, a.id)
            )
          }),
          W.jsx(det3DStage, {
            sceneKind: "bot",
            isBotAccount: acc.isBot,
            expanded: expanded,
            onToggleExpand: () => setExpanded(v => !v),
            badgeText: acc.name + " · " + okCnt + "/3",
            storyText: votes[acc.id] !== undefined ? acc.clue : "3B sosyal ağ akışına ve saatlik metriklere bak: davranış kanıtları insan mı yoksa otomatik bot ağı mı gösteriyor?|Check the 3D network flow and hourly metrics: do behavioural clues point to a human or a bot network?"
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
              W.jsxs("div", { className: "rlStatCard", children: [W.jsx("small", { children: G("Saatlik paylaşım|Posts / hour") }), W.jsx("strong", { children: String(acc.postsPerHour) }), W.jsx("span", { children: acc.postsPerHour > 20 ? G("Çok yüksek hız|Very high rate") : G("Normal hız|Normal pace") })] }),
              W.jsxs("div", { className: "rlStatCard", children: [W.jsx("small", { children: G("Kopyala-yapıştır|Copy-paste") }), W.jsx("strong", { children: "%" + acc.copyPasteRate }), W.jsx("span", { children: G("Gece aktifliği|Night active") + ": %" + acc.nightActivity })] })
            ]
          }),
          W.jsxs("div", {
            className: "line wrapLine",
            "data-k9-group": "det-bot-opts",
            children: [
              W.jsx("button", { type: "button", className: votes[acc.id] === !1 ? "accent" : "", onClick: () => vote(!1), children: G("İnsan Davranışı|Human Pattern") }),
              W.jsx("button", { type: "button", className: votes[acc.id] === !0 ? "accent" : "", onClick: () => vote(!0), children: G("Otomatik Bot Ağı|Bot Network") })
            ]
          }),
          votes[acc.id] !== undefined && W.jsx(q, { type: votes[acc.id] === acc.isBot ? "good" : "warn", children: G(acc.clue) }),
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
  let [expanded, setExpanded] = x.useState(!1);

  let cur = DT.EXAM_CASES[cIdx];
  let score = DT.EXAM_CASES.filter(c => votes[c.id] === c.expected).length;
  let nextExam = DT.EXAM_CASES.find(c => votes[c.id] !== c.expected);
  typeof k9UseLive === "function" && k9UseLive("detective", 4, {
    curOk: votes[cur.id] === cur.expected,
    okCount: score,
    nextLabel: nextExam ? nextExam.title : ""
  });

  function decide(verdict) {
    let next = { ...votes, [cur.id]: verdict };
    setVotes(next);
    k9Check(s,4,verdict===cur.expected);
    let sc = DT.EXAM_CASES.filter(c => next[c.id] === c.expected).length;
    let patch = { examScore: Math.max(s.examScore || 0, sc) };
    u(patch, "detExam", sc === 4 ? 4 : null, sc + "/4");
  }

  let verdictButtons = [
    ["consistent", "Tutarlı Kanıt (Fizik + Kaynak Uyumlu)|Consistent Evidence (Physics + Source)"],
    ["suspect", "Şüpheli / Tutarsız (AI veya Montaj — Doğrula)|Suspicious / Inconsistent (Possible AI or Edit)"],
    ["insufficient", "Kanıt Yetersiz (Kaynak & Bağlam Kontrolü Gerekir)|Insufficient Evidence (Verify Source & Context)"]
  ];

  return W.jsxs("div", {
    className: "nnMainGrid" + (expanded ? " expanded" : ""),
    children: [
      W.jsxs("section", {
        className: "panel socFlow",
        children: [
          W.jsx("div", {
            className: "line wrapLine",
            children: DT.EXAM_CASES.map((c, i) =>
              W.jsx("button", { type: "button", className: cIdx === i ? "activeTab" : "", onClick: () => setCIdx(i), children: G(c.title) + (votes[c.id] === c.expected ? " ✓" : "") }, c.id)
            )
          }),
          W.jsx(det3DStage, {
            sceneKind: cur.sceneKind,
            scannerOn: votes[cur.id] !== undefined,
            expanded: expanded,
            onToggleExpand: () => setExpanded(v => !v),
            badgeText: G("Kanıt puanı|Evidence score") + ": " + score + "/4",
            storyText: votes[cur.id] !== undefined ? cur.clue : "3B sahneyi döndür, bağlam notunu oku ve eldeki kanıtların hangi kararı desteklediğini seç!|Orbit the 3D scene, read the context note and pick the verdict supported by the evidence!"
          })
        ]
      }),
      W.jsxs("aside", {
        className: "panel socFlow",
        children: [
          W.jsx("h3", { children: G(cur.title) }),
          W.jsx(q, { children: G(cur.contextNote) }),
          W.jsx("div", {
            className: "socFlow",
            "data-k9-group": "det-exam-opts",
            children: verdictButtons.map(([val, lbl]) =>
              W.jsx("button", { type: "button", className: "wide " + (votes[cur.id] === val ? (val === cur.expected ? "accent" : "activeTab") : ""), onClick: () => decide(val), children: G(lbl) }, val)
            )
          }),
          votes[cur.id] !== undefined && W.jsx(q, { type: votes[cur.id] === cur.expected ? "good" : "warn", children: G(cur.clue) }),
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

  return W.jsxs("div", {
    className: "socFlow",
    children: [
      W.jsxs("div", {
        className: "panel line spread wrapLine",
        children: [
          W.jsx("b", { children: G("Tutarlı Fizik vs Gölge Çelişkisi Karşılaştırması|Consistent Physics vs Shadow Contradiction") }),
          W.jsxs("button", {
            type: "button",
            className: "accent",
            onClick: () => { setScan(!0); u({ duelDone: !0 }, "detDuel", null, "compared"); },
            children: [W.jsx(wo, {}), G("İki sahneyi 3B tara|Scan both in 3D")]
          })
        ]
      }),
      W.jsxs("div", {
        className: "two",
        children: [
          W.jsxs("section", {
            className: "panel socFlow",
            children: [
              W.jsxs("div", { className: "line spread", children: [W.jsx("h3", { children: G("A · Tutarlı Fizik|A · Consistent Physics") }), W.jsx("span", { className: "tag good", children: G("Aynı yönlü gölge|Aligned shadows") })] }),
              W.jsx(det3DStage, { sceneKind: "shadow_real", scannerOn: scan, compact: !0, badgeText: G("Tutarlı|Consistent") })
            ]
          }),
          W.jsxs("section", {
            className: "panel socFlow",
            children: [
              W.jsxs("div", { className: "line spread", children: [W.jsx("h3", { children: G("B · Gölge Çelişkisi|B · Shadow Contradiction") }), W.jsx("span", { className: "tag warn", children: G("Ters yönlü gölge|Opposing shadow") })] }),
              W.jsx(det3DStage, { sceneKind: "shadow_fake", scannerOn: scan, compact: !0, badgeText: G("Çelişkili|Inconsistent") })
            ]
          })
        ]
      }),
      scan &&
        W.jsxs("section", {
          className: "panel socFlow",
          children: [
            W.jsx("h3", { children: G("Dedektif sorusu|Detective question") }),
            W.jsx("p", { children: G("Görsel hatalar azaldığında ve eski gerçek fotoğraflar yanlış başlıkla paylaşıldığında en güvenilir doğrulama yolu nedir?|When visual clues disappear or real photos are recycled with false captions, what is the most reliable verification approach?") }),
            W.jsx("div", {
              className: "line wrapLine",
              "data-k9-group": "det-duel-quiz",
              children: [
                "Güvenilir kaynak kontrolü, tersine görsel arama ve varsa C2PA kaydıyla çapraz doğrulama|Cross-checking trusted sources, reverse image search and any available C2PA records",
                "Meta verisi (C2PA/EXIF) olmayan her görüntüyü doğrudan yapay zekâ ilan etmek|Declaring every image without C2PA/EXIF metadata to be AI-generated",
                "Gölgeleri düzgün görünen her fotoğrafı kontrol etmeden gerçek kabul etmek|Accepting any photo with consistent shadows as real without checking context"
              ].map((lbl, idx) =>
                W.jsx(
                  "button",
                  {
                    type: "button",
                    className: ans === idx ? (idx === 0 ? "accent" : "activeTab") : "",
                    onClick: () => {
                      setAns(idx);
                      k9Check(s,5,idx===0);
                      if (idx === 0) u({ duelDone: !0 }, "detDuel", 5, "correct");
                    },
                    children: G(lbl)
                  },
                  idx
                )
              )
            }),
            ans >= 0 && W.jsx(q, { type: ans === 0 ? "good" : "warn", children: ans === 0 ? G("Doğru! Kaynak, bağlam, tersine görsel arama ve C2PA kayıtları birlikte en güçlü savunmayı oluşturur.|Correct! Source, context, reverse search and C2PA together form the strongest defence.") : ans === 1 ? G("Birçok sosyal medya platformu meta veriyi otomatik siler; C2PA olmaması tek başına sahtelik kanıtı değildir.|Many platforms strip metadata automatically; missing C2PA never proves fakeness alone.") : G("Gerçek bir fotoğraf bile eski bir olaydan alınıp yanlış başlıkla paylaşılabilir — bağlamı mutlaka doğrula!|Even a real photo with accurate shadows can be shared under a false caption — always check context!") })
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
          W.jsx("small", { className: "growFlex", children: G("3B ışık/gölge ve yansıma incelemesi, C2PA kapsamı ve bağlam doğrulama deneyleri çevrim dışı çalışır.|3D light/mirror evidence checks, C2PA scope and context verification run offline.") }),
          W.jsxs("button", { type: "button", onClick: i, children: [W.jsx(z, {}), G("Gözlem yaz|Record an observation")] }),
          gf(e, n) && n < 5 && W.jsxs("button", { type: "button", className: "accent", onClick: () => r(n + 1), children: [G(af[9][n + 1]), W.jsx(F, {})] })
        ]
      })
    ]
  });
}
