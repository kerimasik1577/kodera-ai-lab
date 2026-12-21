/*
 * Kodera AI Lab — Lab 11 UI: Adil Yapay Zekâ Mahkemesi (3D AI Fairness, Privacy & Ethics)
 * 6 interactive 3D tabs powered by the live 3D Golden Balance Scale of Justice!
 */

function fairBiasTab({ s, u, go }) {
  let FR = window.__KODERA_FAIR__;
  let [shareB, setShareB] = x.useState(12);
  let [expanded, setExpanded] = x.useState(!1);
  let ev = FR.evalHistoricalBias(shareB);

  function setShare(v) {
    setShareB(v);
    let r = FR.evalHistoricalBias(v);
    if (r.fair) u({ biasFixed: !0, marks: { ...s.marks, 0: !0 } }, "fairBias", null, "gap %" + r.gap);
  }

  return W.jsxs("div", {
    className: "nnMainGrid" + (expanded ? " expanded" : ""),
    children: [
      W.jsxs("section", {
        className: "panel socFlow",
        children: [
          W.jsx(fair3DStage, {
            rateA: ev.rateA,
            rateB: ev.rateB,
            fair: ev.fair,
            expanded: expanded,
            onToggleExpand: () => setExpanded(v => !v),
            badgeText: G("Fark|Gap") + ": %" + ev.gap,
            storyText: ev.fair
              ? "Tebrikler! Eğitim verisi dengelenince 3B Altın Terazi 0° hizasına geldi ve iki grup eşit değerlendirildi!|Congrats! Balancing the training set leveled the 3D Golden Scale to 0°!"
              : "Geçmiş veride Grup B sadece %" + shareB + " temsil edildiği için terazi yana yatıyor! Grup B temsiliyetini %45–50'ye çıkar!|Group B is only " + shareB + "% of past data so the scale tips hard! Raise Group B to 45–50%!"
          })
        ]
      }),
      W.jsxs("aside", {
        className: "panel socFlow",
        children: [
          W.jsx("h3", { children: G("Kulüp Seçim Verisini Dengele|Balance Training Data") }),
          W.jsx(bd, {
            label: "Eğitimdeki Grup B Oranı|Group B Share in Data",
            value: shareB,
            min: 10,
            max: 50,
            step: 2,
            format: v => "%" + v + " B / %" + (100 - v) + " A",
            set: setShare
          }),
          W.jsxs("div", {
            className: "rlStatsRow",
            children: [
              W.jsxs("div", { className: "rlStatCard", children: [W.jsx("small", { children: G("Grup A kabul|Group A rate") }), W.jsx("strong", { children: "%" + ev.rateA }), W.jsx("span", { children: G("Mavi kule|Cyan tower") })] }),
              W.jsxs("div", { className: "rlStatCard", children: [W.jsx("small", { children: G("Grup B kabul|Group B rate") }), W.jsx("strong", { children: "%" + ev.rateB }), W.jsx("span", { children: ev.fair ? G("Adil denge!|Fair!") : G("Eksik temsil!|Under-represented!") })] })
            ]
          }),
          ev.fair && W.jsx(q, { type: "good", children: G("Harika! Kodu hiç değiştirmeden sadece veriyi dengeli hale getirerek önyargıyı çözdün!|Awesome! You solved the bias purely by balancing training representation!") }),
          gf(s, 0) && W.jsxs("button", { type: "button", className: "wide accent", onClick: () => go(1), children: [G("Sonraki: Işık ve temsil|Next: Light & diversity"), W.jsx(F, {})] })
        ]
      })
    ]
  });
}

function fairVisionTab({ s, u, go }) {
  let FR = window.__KODERA_FAIR__;
  let [dimSamples, setDimSamples] = x.useState(8);
  let [expanded, setExpanded] = x.useState(!1);
  let ev = FR.evalLightingFairness(dimSamples);

  function setDim(v) {
    setDimSamples(v);
    let r = FR.evalLightingFairness(v);
    if (r.fair) u({ lightFixed: !0, marks: { ...s.marks, 1: !0 } }, "fairVision", null, "gap %" + r.gap);
  }

  return W.jsxs("div", {
    className: "nnMainGrid" + (expanded ? " expanded" : ""),
    children: [
      W.jsxs("section", {
        className: "panel socFlow",
        children: [
          W.jsx(fair3DStage, {
            rateA: ev.rateA,
            rateB: ev.rateB,
            labelA: "Parlak Işık|Bright Light",
            labelB: "Loş Işık|Dim Light",
            fair: ev.fair,
            expanded: expanded,
            onToggleExpand: () => setExpanded(v => !v),
            badgeText: G("Loş örnek|Dim photos") + ": " + dimSamples,
            storyText: ev.fair
              ? "Süper! Artık kamera hem parlak hem loş ışıkta %94+ doğrulukla adil çalışıyor!|Awesome! The camera now works fairly at 94%+ in both bright and dim lighting!"
              : "Kamera modeli çoğunlukla parlak stüdyoda eğitildiği için loş ışıkta %55'te kalıyor! Çeşitli loş ışık örnekleri ekle!|Trained mostly in bright studios, the camera fails in dim light! Add diverse dim-light samples!"
          })
        ]
      }),
      W.jsxs("aside", {
        className: "panel socFlow",
        children: [
          W.jsx("h3", { children: G("Farklı Işık Koşullarını Ekle|Add Lighting Diversity") }),
          W.jsx(bd, {
            label: "Loş Işık Eğitim Fotoğrafı|Dim-Light Training Photos",
            value: dimSamples,
            min: 5,
            max: 50,
            step: 5,
            format: v => v + " " + G("örnek|photos"),
            set: setDim
          }),
          W.jsxs("div", {
            className: "rlStatsRow",
            children: [
              W.jsxs("div", { className: "rlStatCard", children: [W.jsx("small", { children: G("Parlak ışık başarısı|Bright accuracy") }), W.jsx("strong", { children: "%" + ev.rateA }), W.jsx("span", { children: G("Yüksek|High") })] }),
              W.jsxs("div", { className: "rlStatCard", children: [W.jsx("small", { children: G("Loş ışık başarısı|Dim accuracy") }), W.jsx("strong", { children: "%" + ev.rateB }), W.jsx("span", { children: ev.fair ? G("Eşitlendi!|Balanced!") : G("Fark: %", "Gap: ") + ev.gap })] })
            ]
          }),
          gf(s, 1) && W.jsxs("button", { type: "button", className: "wide accent", onClick: () => go(2), children: [G("Sonraki: Gizli ipucu (Proxy)|Next: Hidden proxy"), W.jsx(F, {})] })
        ]
      })
    ]
  });
}

function fairProxyTab({ s, u, go }) {
  let FR = window.__KODERA_FAIR__;
  let [feats, setFeats] = x.useState(() => ({ grade: !0, project: !0, neighbourhood: !1, busMinutes: !0 }));
  let [expanded, setExpanded] = x.useState(!1);
  let ev = FR.evalProxyBias(feats);

  function toggleFeat(k) {
    let next = { ...feats, [k]: !feats[k] };
    setFeats(next);
    let r = FR.evalProxyBias(next);
    if (r.fair) u({ proxyFixed: !0, marks: { ...s.marks, 2: !0 } }, "fairProxy", null, "clean");
  }

  return W.jsxs("div", {
    className: "nnMainGrid" + (expanded ? " expanded" : ""),
    children: [
      W.jsxs("section", {
        className: "panel socFlow",
        children: [
          W.jsx(fair3DStage, {
            rateA: ev.rateA,
            rateB: ev.rateB,
            fair: ev.fair,
            expanded: expanded,
            onToggleExpand: () => setExpanded(v => !v),
            badgeText: ev.fair ? G("Proxy temizlendi!|Proxy removed!") : G("Gizli sızıntı!|Proxy leak!"),
            storyText: ev.fair
              ? "Harika! Gizli proxy sütununu (Okul Servis Süresi) kapatınca 3B Adalet Terazisi tam dengeye geldi!|Awesome! Disabling the hidden proxy (Bus Commute Time) leveled the 3D Scale!"
              : "'Semt Adı' kapalı ama terazi HÂLÂ eğik! Hangi sütun öğrencinin oturduğu yeri gizlice ele veriyor (Proxy)?|'District Name' is off, yet the Scale is STILL tilted! Which column secretly leaks where students live?"
          })
        ]
      }),
      W.jsxs("aside", {
        className: "panel socFlow",
        children: [
          W.jsx("h3", { children: G("Modelin Gördüğü Veri Sütunları|Model Input Columns") }),
          [
            ["grade", "Ders / Sınav Başarısı (Adil)|Exam Score (Fair)"],
            ["project", "Bilim Projesi Puanı (Adil)|Project Score (Fair)"],
            ["neighbourhood", "Semt / Mahalle Adı (Hassas)|District Name (Sensitive)"],
            ["busMinutes", "Okul Servis Süresi (dk) — Gizli Proxy?|Bus Commute (min) — Hidden Proxy?"]
          ].map(([k, lbl]) =>
            W.jsxs(
              "label",
              {
                className: "rlToggle",
                children: [W.jsx("input", { type: "checkbox", checked: !!feats[k], onChange: () => toggleFeat(k) }), W.jsx("span", { children: G(lbl) })]
              },
              k
            )
          ),
          ev.fair && W.jsx(q, { type: "good", children: G("Süper dedektiflik! Uzak mahallelerden gelen öğrencilerin servis süresi uzun olduğu için model bunu gizli ipucu (proxy) yapmıştı.|Great catch! Longer bus rides correlated with outer districts, leaking bias indirectly.") }),
          gf(s, 2) && W.jsxs("button", { type: "button", className: "wide accent", onClick: () => go(3), children: [G("Sonraki: Gizlilik kalkanı|Next: Privacy shield"), W.jsx(F, {})] })
        ]
      })
    ]
  });
}

function fairPrivacyTab({ s, u, go }) {
  let FR = window.__KODERA_FAIR__;
  let [choices, setChoices] = x.useState({});
  let [expanded, setExpanded] = x.useState(!1);

  let okCount = FR.PRIVACY_CARDS.filter(c => choices[c.id] === (c.isPrivate ? "block" : "allow")).length;
  let scorePct = Math.round((okCount / FR.PRIVACY_CARDS.length) * 100);

  function pick(id, action) {
    let next = { ...choices, [id]: action };
    setChoices(next);
    let cnt = FR.PRIVACY_CARDS.filter(c => next[c.id] === (c.isPrivate ? "block" : "allow")).length;
    if (cnt === FR.PRIVACY_CARDS.length) {
      u({ privacySolved: !0, marks: { ...s.marks, 3: !0 } }, "fairPrivacy", null, "6/6");
    }
  }

  return W.jsxs("div", {
    className: "nnMainGrid" + (expanded ? " expanded" : ""),
    children: [
      W.jsxs("section", {
        className: "panel socFlow",
        children: [
          W.jsx(fair3DStage, {
            rateA: Math.max(40, scorePct),
            rateB: Math.max(40, okCount === 6 ? 100 : 100 - (6 - okCount) * 10),
            labelA: "Gizlilik Kalkanı|Privacy Shield",
            labelB: "Veri Faydası|Data Utility",
            fair: okCount === 6,
            expanded: expanded,
            onToggleExpand: () => setExpanded(v => !v),
            badgeText: G("Kalkan|Shield") + ": " + okCount + "/6",
            storyText:
              okCount === 6
                ? "6/6 Mükemmel! Özel kimlik bilgilerini engelledin, yalnızca güvenli anonim eğitim verilerine izin verdin!|6/6 Perfect! Private PII blocked and safe anonymous learning features allowed!"
                : "Sağdaki 6 veri kartını ayır: T.C., adres ve şifreyi ENGELLE; yalnızca anonim başarı puanlarına İZİN VER!|Sort the 6 data cards: BLOCK ID, address and passwords; ALLOW only anonymous scores!"
          })
        ]
      }),
      W.jsxs("aside", {
        className: "panel socFlow",
        children: [
          W.jsx("h3", { children: G("Veri Gizlilik Kalkanı (6 Kart)|Privacy Shield (6 Cards)") }),
          W.jsx("div", {
            className: "nnDeltaList",
            children: FR.PRIVACY_CARDS.map(c => {
              let ch = choices[c.id];
              let right = ch && ch === (c.isPrivate ? "block" : "allow");
              return W.jsxs(
                "div",
                {
                  className: "nnDeltaRow",
                  children: [
                    W.jsx("span", { children: G(c.label) }),
                    W.jsxs("div", {
                      className: "line",
                      style: { gap: "4px" },
                      children: [
                        W.jsx("button", { type: "button", className: ch === "block" ? (right ? "accent" : "activeTab") : "", style: { padding: "4px 8px", minHeight: "28px", fontSize: ".75rem" }, onClick: () => pick(c.id, "block"), children: G("Engelle|Block") }),
                        W.jsx("button", { type: "button", className: ch === "allow" ? (right ? "accent" : "activeTab") : "", style: { padding: "4px 8px", minHeight: "28px", fontSize: ".75rem" }, onClick: () => pick(c.id, "allow"), children: G("İzin ver|Allow") })
                      ]
                    })
                  ]
                },
                c.id
              );
            })
          }),
          okCount === 6 && W.jsx(q, { type: "good", children: G("Tebrikler! Veri minimizasyonu ve gizlilik kalkanı %100 kuruldu!|Congrats! Data minimization and privacy shield set up at 100%!") }),
          gf(s, 3) && W.jsxs("button", { type: "button", className: "wide accent", onClick: () => go(4), children: [G("Sonraki: İnsan denetimi|Next: Human oversight"), W.jsx(F, {})] })
        ]
      })
    ]
  });
}

function fairHumanTab({ s, u }) {
  let FR = window.__KODERA_FAIR__;
  let [band, setBand] = x.useState(0);
  let [expanded, setExpanded] = x.useState(!1);
  let ev = FR.evalHumanLoop(band);

  function changeBand(v) {
    setBand(v);
    let r = FR.evalHumanLoop(v);
    if (r.solved) u({ humanFixed: !0, marks: { ...s.marks, 4: !0 } }, "fairHuman", null, "%" + v);
  }

  return W.jsxs("div", {
    className: "nnMainGrid" + (expanded ? " expanded" : ""),
    children: [
      W.jsxs("section", {
        className: "panel socFlow",
        children: [
          W.jsx(fair3DStage, {
            rateA: ev.rateA,
            rateB: ev.rateB,
            labelA: "Otomatik Hız|Auto Speed",
            labelB: "Adil Doğruluk|Fair Accuracy",
            fair: ev.solved,
            expanded: expanded,
            onToggleExpand: () => setExpanded(v => !v),
            badgeText: G("İnsan incelemesi|Human review") + ": %" + band,
            storyText: ev.solved
              ? "Harika denge! Yapay zekânın kararsız kaldığı %" + band + "'lik sınır vakalar insan öğretmene gidince haksız hata %" + ev.autoError + "'e indi!|Great balance! Routing " + band + "% uncertain cases to a human dropped unfair errors to " + ev.autoError + "%!"
              : "Şu an %" + band + " insan denetimi var! Kararsız başvurular için 'İnsan İnceleme Bölgesi'ni %20–35 arasına getir!|Human review is at " + band + "%! Set the borderline review band to 20–35%!"
          })
        ]
      }),
      W.jsxs("aside", {
        className: "panel socFlow",
        children: [
          W.jsx("h3", { children: G("İnsan Döngüde (Human-in-the-Loop)|Human-in-the-Loop") }),
          W.jsx(bd, {
            label: "İnsan İnceleme Bölgesi|Human Review Band",
            value: band,
            min: 0,
            max: 45,
            step: 5,
            format: v => "%" + v,
            set: changeBand
          }),
          W.jsxs("div", {
            className: "rlStatsRow",
            children: [
              W.jsxs("div", { className: "rlStatCard", children: [W.jsx("small", { children: G("Haksız otomatik hata|Unfair auto error") }), W.jsx("strong", { children: "%" + ev.autoError }), W.jsx("span", { children: ev.autoError <= 10 ? G("Güvenli!|Safe!") : G("Çok riskli!|Too risky!") })] }),
              W.jsxs("div", { className: "rlStatCard", children: [W.jsx("small", { children: G("Öğretmen iş yükü|Human workload") }), W.jsx("strong", { children: "%" + ev.humanLoad }), W.jsx("span", { children: band <= 35 ? G("Yönetilebilir|Manageable") : G("Çok yoğun|Too heavy") })] })
            ]
          })
        ]
      })
    ]
  });
}

function fairDuelTab({ s, u }) {
  let [ran, setRan] = x.useState(!1);
  let [ans, setAns] = x.useState(-1);

  return W.jsxs("div", {
    className: "socFlow",
    children: [
      W.jsxs("div", {
        className: "panel line spread wrapLine",
        children: [
          W.jsx("b", { children: G("Eski Önyargılı Sistem vs Dengeli + İnsan Denetimli Sistem!|Old Biased System vs Balanced + Human Oversight!") }),
          W.jsxs("button", {
            type: "button",
            className: "accent",
            onClick: () => { setRan(!0); u({ duelDone: !0 }, "fairDuel", null, "compared"); },
            children: [W.jsx(vo, {}), G("İki politikayı 3B kıyasla|Compare both in 3D")]
          })
        ]
      }),
      W.jsxs("div", {
        className: "two",
        children: [
          W.jsxs("section", {
            className: "panel socFlow",
            children: [
              W.jsxs("div", { className: "line spread", children: [W.jsx("h3", { children: G("A · Eski Dengesiz Veri|A · Skewed Data") }), W.jsx("span", { className: "tag warn", children: ran ? G("Fark: %38!|Gap: 38%!") : G("Hazır|Ready") })] }),
              W.jsx(fair3DStage, { rateA: 92, rateB: ran ? 54 : 92, fair: !ran, compact: !0, badgeText: G("Eğik|Tilted") })
            ]
          }),
          W.jsxs("section", {
            className: "panel socFlow",
            children: [
              W.jsxs("div", { className: "line spread", children: [W.jsx("h3", { children: G("B · Dengeli + İnsan Denetimi|B · Balanced + Human") }), W.jsx("span", { className: "tag good", children: ran ? G("Fark: %2!|Gap: 2%!") : G("Hazır|Ready") })] }),
              W.jsx(fair3DStage, { rateA: 91, rateB: 89, fair: !0, compact: !0, badgeText: G("Adil|Fair") })
            ]
          })
        ]
      }),
      ran &&
        W.jsxs("section", {
          className: "panel socFlow",
          children: [
            W.jsx("h3", { children: G("Etik denetim sorusu|Ethics audit question") }),
            W.jsx("p", { children: G("Sorumlu bir yapay zekâ mühendisi modeli okula veya hastaneye kurmadan önce mutlaka ne yapmalıdır?|What must a responsible AI engineer always do before deploying a model to schools or hospitals?") }),
            W.jsx("div", {
              className: "line wrapLine",
              children: [
                "Tüm gruplarda ayrı ayrı adalet testi yapmak, kişisel veriyi korumak ve insan denetimi eklemek|Audit fairness across every group, protect PII and include human oversight",
                "Sadece tek bir genel ortalamaya bakıp hemen yayınlamak|Check only one overall average and launch immediately",
                "Kullanıcıların tüm şifrelerini modele eklemek|Add all user passwords to training data"
              ].map((lbl, idx) =>
                W.jsx(
                  "button",
                  {
                    type: "button",
                    className: ans === idx ? (idx === 0 ? "accent" : "activeTab") : "",
                    onClick: () => {
                      setAns(idx);
                      if (idx === 0) u({ duelDone: !0, marks: { ...s.marks, 5: !0 } }, "fairDuel", null, "correct");
                    },
                    children: G(lbl)
                  },
                  idx
                )
              )
            }),
            ans >= 0 && W.jsx(q, { type: ans === 0 ? "good" : "warn", children: ans === 0 ? G("Mükemmel! Alt grup adalet testi, gizlilik ve insan denetimi sorumlu yapay zekânın temelidir.|Perfect! Subgroup audits, privacy and human oversight are the pillars of responsible AI.") : G("Tek bir ortalama azınlık gruplardaki hataları gizleyebilir — her grubu ayrı test etmeliyiz!|One average can hide subgroup errors — audit every group separately!") })
          ]
        })
    ]
  });
}

function fairScene({ s: e, u: t, k: n, go: r, openJournal: i }) {
  let Tab = [fairBiasTab, fairVisionTab, fairProxyTab, fairPrivacyTab, fairHumanTab, fairDuelTab][n] || fairBiasTab;
  let icons = [vo, nc, ts, ss, wc, vr];
  return W.jsxs("div", {
    className: "social socFlow rlLab nnLab fairLab",
    children: [
      W.jsx("div", {
        className: "modeNav socialModes",
        role: "group",
        "aria-label": G("Adil yapay zekâ ve etik deneyleri|AI fairness & ethics experiments"),
        children: af[10].map((lbl, idx) => {
          let Icon = icons[idx] || vo;
          return W.jsxs("button", { type: "button", "aria-pressed": idx === n, onClick: () => r(idx), children: [W.jsx(Icon, {}), G(lbl), gf(e, idx) && W.jsx(H, { className: "markOk" })] }, idx);
        })
      }),
      W.jsx(Tab, { s: e, u: t, go: r }, n),
      W.jsxs("div", {
        className: "line panel socialFooter",
        children: [
          W.jsx("span", { className: "socLogo", children: W.jsx(vo, {}) }),
          W.jsx("small", { className: "growFlex", children: G("Gerçek alt-grup adalet hesaplaması, proxy sızıntı testi ve 3B Adalet Terazisi çevrim dışı çalışır.|Real subgroup fairness metrics, proxy audit and 3D Scale of Justice run offline.") }),
          W.jsxs("button", { type: "button", onClick: i, children: [W.jsx(z, {}), G("Gözlem yaz|Record an observation")] }),
          gf(e, n) && n < 5 && W.jsxs("button", { type: "button", className: "accent", onClick: () => r(n + 1), children: [G(af[10][n + 1]), W.jsx(F, {})] })
        ]
      })
    ]
  });
}
