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
  let [scan, setScan] = x.useState(!1);
  let [pick, setPick] = x.useState(-1);
  let [expanded, setExpanded] = x.useState(!1);

  function choose(idx) {
    setPick(idx);
    if (idx === 1) {
      setScan(!0);
      u({ shadowFound: !0, marks: { ...s.marks, 0: !0 } }, "detShadow", null, "found");
    }
  }

  return W.jsxs("div", {
    className: "nnMainGrid" + (expanded ? " expanded" : ""),
    children: [
      W.jsxs("section", {
        className: "panel socFlow",
        children: [
          W.jsx(det3DStage, {
            sceneKind: "shadow_fake",
            scannerOn: scan,
            clueFound: pick === 1,
            expanded: expanded,
            onToggleExpand: () => setExpanded(v => !v),
            badgeText: pick === 1 ? G("Hata yakalandı!|Glitch caught!") : G("Vaka: Güneşli Park|Case: Sunlit Park"),
            storyText:
              pick === 1
                ? "Bravo Dedektif! Güneş sol üstteyken ağacın gölgesi sağa düşüyor ama robotun gölgesi imkânsız biçimde güneşe (sola) uzanıyor!|Bravo Detective! The sun is top-left so the tree shadow goes right, yet the robot’s shadow impossibly points left toward the sun!"
                : "3B parkı incele ve 'Işık Tarayıcısını Aç'a bas: Bu sahnede fizik kurallarına aykırı olan şey ne?|Inspect the 3D park and enable Light Scanner: What breaks the laws of physics here?"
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
          W.jsx("h3", { children: G("Sahte ipucunu yakala!|Catch the AI flaw!") }),
          W.jsx("p", { children: G("Güneş sol üstte parlıyor. Hangi nesnenin gölgesi fizik kurallarına aykırı?|The sun shines from top-left. Which object’s shadow breaks physics?") }),
          W.jsx("div", {
            className: "socFlow",
            children: [
              "Ağacın gölgesi yanlış yönde|The tree’s shadow is wrong",
              "Robotun gölgesi güneşe doğru (ters) düşüyor!|The robot’s shadow points toward the sun!",
              "Her şey tamamen normal|Everything looks totally normal"
            ].map((lbl, idx) =>
              W.jsx("button", { type: "button", className: "wide " + (pick === idx ? (idx === 1 ? "accent" : "activeTab") : ""), onClick: () => choose(idx), children: G(lbl) }, idx)
            )
          }),
          pick >= 0 && W.jsx(q, { type: pick === 1 ? "good" : "warn", children: pick === 1 ? G("Kesinlikle! Tek bir güneş altında tüm gölgeler aynı yöne (güneşin tersine) uzanmalıdır.|Exactly! Under one sun, every shadow must point away from the light.") : G("Sarı güneş ışınlarını takip et: Ağacın gölgesi sağda, peki robotun gölgesi ne tarafta?|Follow the yellow sun rays: the tree shadow goes right — which side is the robot’s shadow on?") }),
          gf(s, 0) && W.jsxs("button", { type: "button", className: "wide accent", onClick: () => go(1), children: [G("Sonraki: Yansıma dedektifi|Next: Mirror detective"), W.jsx(F, {})] })
        ]
      })
    ]
  });
}

function detMirrorTab({ s, u, go }) {
  let [scan, setScan] = x.useState(!1);
  let [pick, setPick] = x.useState(-1);
  let [expanded, setExpanded] = x.useState(!1);

  function choose(idx) {
    setPick(idx);
    if (idx === 0) {
      setScan(!0);
      u({ mirrorFound: !0, marks: { ...s.marks, 1: !0 } }, "detMirror", null, "found");
    }
  }

  return W.jsxs("div", {
    className: "nnMainGrid" + (expanded ? " expanded" : ""),
    children: [
      W.jsxs("section", {
        className: "panel socFlow",
        children: [
          W.jsx(det3DStage, {
            sceneKind: "mirror_fake",
            scannerOn: scan,
            clueFound: pick === 0,
            expanded: expanded,
            onToggleExpand: () => setExpanded(v => !v),
            badgeText: pick === 0 ? G("Yansıma hatası bulundu!|Reflection flaw caught!") : G("Vaka: Ayna Odası|Case: Mirror Room"),
            storyText:
              pick === 0
                ? "Süper gözlem! Öndeki küre Mavi iken aynanın içindeki yansıması Mercan Kırmızı — yapay zekâ ayna tutarlılığını unuttu!|Sharp eye! The real sphere is Cyan, yet its reflection is Coral Red — classic AI mirror glitch!"
                : "3B Ayna Odasını sürükleyip döndür! Öndeki nesneler ile aynadaki yansımaları arasında hangi imkânsız fark var?|Orbit the 3D Mirror Room! What impossible mismatch sits between the real objects and the reflection?"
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
          W.jsx("h3", { children: G("Aynadaki hatayı bul!|Spot the mirror mistake!") }),
          W.jsx("div", {
            className: "socFlow",
            children: [
              "Mavi top aynada Mercan Kırmızı yansıyor!|The Cyan sphere reflects as Coral Red!",
              "Altın yıldız aynada yok|The golden star is missing",
              "Ayna kusursuz ve gerçek|The mirror looks completely real"
            ].map((lbl, idx) =>
              W.jsx("button", { type: "button", className: "wide " + (pick === idx ? (idx === 0 ? "accent" : "activeTab") : ""), onClick: () => choose(idx), children: G(lbl) }, idx)
            )
          }),
          pick >= 0 && W.jsx(q, { type: pick === 0 ? "good" : "warn", children: pick === 0 ? G("Doğru! Üretken modeller 3B fizik hesaplamadığı için aynalarda renk veya şekil kaydırabilir.|Correct! Pixel-based AI often drops 3D reflection consistency.") : G("Sol taraftaki kürenin rengini aynanın önü ve arkasıyla karşılaştır!|Compare the left sphere’s colour in front vs behind the glass!") }),
          gf(s, 1) && W.jsxs("button", { type: "button", className: "wide accent", onClick: () => go(2), children: [G("Sonraki: Dijital filigran|Next: Watermark"), W.jsx(F, {})] })
        ]
      })
    ]
  });
}

function detWatermarkTab({ s, u, go }) {
  let DT = window.__KODERA_DET__;
  let [cardIdx, setCardIdx] = x.useState(0);
  let [scanned, setScanned] = x.useState(!1);
  let [answers, setAnswers] = x.useState({});
  let [expanded, setExpanded] = x.useState(!1);

  let card = DT.WATERMARK_CARDS[cardIdx];
  let okCount = DT.WATERMARK_CARDS.filter(c => answers[c.id] === c.status).length;

  function pickStatus(st) {
    let next = { ...answers, [card.id]: st };
    setAnswers(next);
    setScanned(!0);
    let cnt = DT.WATERMARK_CARDS.filter(c => next[c.id] === c.status).length;
    if (cnt === DT.WATERMARK_CARDS.length) {
      u({ watermarksSolved: !0, marks: { ...s.marks, 2: !0 } }, "detWatermark", null, "3/3");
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
              W.jsx("button", { type: "button", className: cardIdx === idx ? "activeTab" : "", onClick: () => { setCardIdx(idx); setScanned(!1); }, children: G(c.title) }, c.id)
            )
          }),
          W.jsx(det3DStage, {
            sceneKind: "watermark",
            scannerOn: scanned,
            watermarkPattern: card.pattern,
            expanded: expanded,
            onToggleExpand: () => setExpanded(v => !v),
            badgeText: G("Çözülen|Solved") + ": " + okCount + "/3",
            storyText: scanned ? card.signature : "Gözle bakınca her 3 fotoğraf da normal duruyor! 'C2PA / Filigran Tara'ya basıp görünmez dijital imzayı ortaya çıkar!|All 3 cards look normal by eye! Press 'Scan C2PA / Watermark' to reveal the hidden digital signature!"
          }),
          W.jsxs("button", {
            type: "button",
            className: scanned ? "activeTab" : "accent",
            onClick: () => setScanned(!0),
            children: [W.jsx(So, {}), G("C2PA / Görünmez Filigran Tara|Scan C2PA / Watermark")]
          })
        ]
      }),
      W.jsxs("aside", {
        className: "panel socFlow",
        children: [
          W.jsx("h3", { children: G(card.title) }),
          scanned && W.jsx(q, { children: G(card.signature) }),
          W.jsx("div", {
            className: "socFlow",
            children: [
              ["real", "Gerçek Fotoğraf (Kamera İmzalı)|Real Photo (Camera Signed)"],
              ["ai", "AI Üretimi (Filigranlı)|AI Generated (Watermarked)"],
              ["suspect", "Şüpheli / Manipüle (İmza Silinmiş!)|Suspicious (Metadata Stripped!)"]
            ].map(([val, lbl]) =>
              W.jsx("button", { type: "button", className: "wide " + (answers[card.id] === val ? "accent" : ""), onClick: () => pickStatus(val), children: G(lbl) }, val)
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

  function vote(isBotGuess) {
    let next = { ...votes, [acc.id]: isBotGuess };
    setVotes(next);
    let cnt = DT.BOT_ACCOUNTS.filter(a => next[a.id] === a.isBot).length;
    if (cnt === DT.BOT_ACCOUNTS.length) {
      u({ botsSolved: !0, marks: { ...s.marks, 3: !0 } }, "detBot", null, "3/3");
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
              W.jsx("button", { type: "button", className: idx === i ? "activeTab" : "", onClick: () => setIdx(i), children: a.name }, a.id)
            )
          }),
          W.jsx(det3DStage, {
            sceneKind: "bot",
            isBotAccount: acc.isBot,
            expanded: expanded,
            onToggleExpand: () => setExpanded(v => !v),
            badgeText: acc.name + " · " + okCnt + "/3",
            storyText: votes[acc.id] !== undefined ? acc.clue : "3B sosyal ağ akışına bak: Sinyaller doğal ve sakin mi, yoksa tüm düğümler aynı anda spam mı ateşliyor?|Watch the 3D network hub: calm natural activity, or synchronized 24/7 spam pulses?"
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
              W.jsxs("div", { className: "rlStatCard", children: [W.jsx("small", { children: G("Saatlik paylaşım|Posts / hour") }), W.jsx("strong", { children: String(acc.postsPerHour) }), W.jsx("span", { children: acc.postsPerHour > 20 ? G("İnsan üstü hız!|Superhuman!") : G("Normal hız|Normal pace") })] }),
              W.jsxs("div", { className: "rlStatCard", children: [W.jsx("small", { children: G("Kopyala-yapıştır|Copy-paste") }), W.jsx("strong", { children: "%" + acc.copyPasteRate }), W.jsx("span", { children: G("Gece aktifliği|Night active") + ": %" + acc.nightActivity })] })
            ]
          }),
          W.jsxs("div", {
            className: "line wrapLine",
            children: [
              W.jsx("button", { type: "button", className: votes[acc.id] === !1 ? "accent" : "", onClick: () => vote(!1), children: G("Gerçek İnsan Hesabı|Real Human") }),
              W.jsx("button", { type: "button", className: votes[acc.id] === !0 ? "accent" : "", onClick: () => vote(!0), children: G("Otomatik Bot Ağı!|Bot Network!") })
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
  let score = DT.EXAM_CASES.filter(c => votes[c.id] === c.isFake).length;

  function decide(fakeGuess) {
    let next = { ...votes, [cur.id]: fakeGuess };
    setVotes(next);
    let sc = DT.EXAM_CASES.filter(c => next[c.id] === c.isFake).length;
    let patch = { examScore: Math.max(s.examScore || 0, sc) };
    if (sc === 4) patch.marks = { ...s.marks, 4: !0 };
    u(patch, "detExam", null, sc + "/4");
  }

  return W.jsxs("div", {
    className: "nnMainGrid" + (expanded ? " expanded" : ""),
    children: [
      W.jsxs("section", {
        className: "panel socFlow",
        children: [
          W.jsx("div", {
            className: "line wrapLine",
            children: DT.EXAM_CASES.map((c, i) =>
              W.jsx("button", { type: "button", className: cIdx === i ? "activeTab" : "", onClick: () => setCIdx(i), children: G(c.title) }, c.id)
            )
          }),
          W.jsx(det3DStage, {
            sceneKind: cur.sceneKind,
            scannerOn: votes[cur.id] !== undefined,
            expanded: expanded,
            onToggleExpand: () => setExpanded(v => !v),
            badgeText: G("Sınav skoru|Score") + ": " + score + "/4",
            storyText: votes[cur.id] !== undefined ? cur.clue : "3B sahneyi döndür, güneş/gölge veya ayna yansımasını dikkatle kontrol et ve kararını ver!|Orbit the 3D scene, check light/mirror physics and submit your verdict!"
          })
        ]
      }),
      W.jsxs("aside", {
        className: "panel socFlow",
        children: [
          W.jsx("h3", { children: G(cur.title) }),
          W.jsxs("div", {
            className: "line wrapLine",
            children: [
              W.jsx("button", { type: "button", className: votes[cur.id] === !1 ? "accent" : "", onClick: () => decide(!1), children: G("Gerçek Sahne|Real Scene") }),
              W.jsx("button", { type: "button", className: votes[cur.id] === !0 ? "accent" : "", onClick: () => decide(!0), children: G("Yapay Zekâ Hatası!|AI Fake!") })
            ]
          }),
          votes[cur.id] !== undefined && W.jsx(q, { type: votes[cur.id] === cur.isFake ? "good" : "warn", children: G(cur.clue) }),
          W.jsx("div", {
            className: "line checkpoints",
            children: [[G("4/4 vaka çöz|Solve 4/4 cases") + " (" + score + "/4)", score === 4]].map(([lbl, ok], i) =>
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

  return W.jsxs("div", {
    className: "socFlow",
    children: [
      W.jsxs("div", {
        className: "panel line spread wrapLine",
        children: [
          W.jsx("b", { children: G("Gerçek Fizik vs Yapay Zekâ Gölge Hatası!|Real Physics vs AI Shadow Glitch!") }),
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
              W.jsxs("div", { className: "line spread", children: [W.jsx("h3", { children: G("A · Gerçek Fizik|A · Real Physics") }), W.jsx("span", { className: "tag good", children: G("Tutarlı gölge|Consistent") })] }),
              W.jsx(det3DStage, { sceneKind: "shadow_real", scannerOn: scan, compact: !0, badgeText: G("Gerçek|Real") })
            ]
          }),
          W.jsxs("section", {
            className: "panel socFlow",
            children: [
              W.jsxs("div", { className: "line spread", children: [W.jsx("h3", { children: G("B · Yapay Hata|B · AI Glitch") }), W.jsx("span", { className: "tag warn", children: G("Ters gölge!|Reverse!") })] }),
              W.jsx(det3DStage, { sceneKind: "shadow_fake", scannerOn: scan, compact: !0, badgeText: G("Yapay Hata|AI Glitch") })
            ]
          })
        ]
      }),
      scan &&
        W.jsxs("section", {
          className: "panel socFlow",
          children: [
            W.jsx("h3", { children: G("Dedektif sorusu|Detective question") }),
            W.jsx("p", { children: G("Gelecekte yapay zekâ gölgeleri de kusursuz çizmeye başlarsa sahte haber/görselleri nasıl ayırt edeceğiz?|When AI eventually renders perfect shadows too, how will we verify fake media?") }),
            W.jsx("div", {
              className: "line wrapLine",
              children: [
                "Güvenilir kaynak kontrolü, C2PA dijital imzaları ve çapraz doğrulama ile|With trusted source checks, C2PA cryptographic signatures and cross-verification",
                "Sadece en çok beğeni alan paylaşıma inanarak|By trusting whichever post gets the most likes",
                "Yalnızca resmin renk parlaklığına bakarak|Only by checking image brightness"
              ].map((lbl, idx) =>
                W.jsx(
                  "button",
                  {
                    type: "button",
                    className: ans === idx ? (idx === 0 ? "accent" : "activeTab") : "",
                    onClick: () => {
                      setAns(idx);
                      if (idx === 0) u({ duelDone: !0, marks: { ...s.marks, 5: !0 } }, "detDuel", null, "correct");
                    },
                    children: G(lbl)
                  },
                  idx
                )
              )
            }),
            ans >= 0 && W.jsx(q, { type: ans === 0 ? "good" : "warn", children: ans === 0 ? G("Doğru! Dijital kimlik (C2PA) ve kaynak doğrulaması en kalıcı dijital kalkandır!|Correct! C2PA provenance and trusted source verification are the lasting shield!") : G("Beğeni sayısı veya parlaklık doğruluğu kanıtlamaz — kaynak ve dijital imza gerekir.|Likes or brightness never prove truth — verify source and digital credentials.") })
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
          W.jsx("small", { className: "growFlex", children: G("3B ışık/gölge fiziği, yansıma testi, C2PA filigran tarayıcısı ve bot dedektifi çevrim dışı çalışır.|3D shadow/mirror forensics, C2PA watermark scanner and bot detector run offline.") }),
          W.jsxs("button", { type: "button", onClick: i, children: [W.jsx(z, {}), G("Gözlem yaz|Record an observation")] }),
          gf(e, n) && n < 5 && W.jsxs("button", { type: "button", className: "accent", onClick: () => r(n + 1), children: [G(af[9][n + 1]), W.jsx(F, {})] })
        ]
      })
    ]
  });
}
