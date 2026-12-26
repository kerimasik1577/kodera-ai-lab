/*
 * Kodera AI Lab — Lab 11 UI: Adil Yapay Zekâ Mahkemesi (3D AI Fairness, Privacy & Ethics)
 * 6 interactive 3D tabs powered by the live 3D Golden Balance Scale of Justice!
 */

function fairBiasTab({ s, u, go }) {
  let FR = window.__KODERA_FAIR__;
  let [shareB, setShareB] = x.useState(12);
  let [expanded, setExpanded] = x.useState(!1);
  let ev = FR.evalHistoricalBias(shareB);
  typeof k9UseLive === "function" && k9UseLive("fair", 0, {
    shareB: shareB,
    gap: ev.gap,
    rateA: ev.rateA,
    rateB: ev.rateB,
    fair: ev.fair
  });

  function setShare(v) {
    setShareB(v);
    let r = FR.evalHistoricalBias(v);
    if (r.fair) u({ biasFixed: !0 }, "fairBias", 0, "gap " + r.gap + " pp");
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
            badgeText: G("Fark|Gap") + ": " + ev.gap + " " + G("yp|pp"),
            storyText: ev.fair
              ? "Temsil dengesi sağlandı (fark " + ev.gap + " yüzde puanı)! Unutma: Tek bir sayısal ölçütü eşitlemek bütün önyargıları otomatik bitirmez — gizli proxy sütunlar ve insan denetimi de incelenmelidir.|Representation balanced (gap " + ev.gap + " percentage points)! Remember: improving one metric alone never guarantees zero bias — proxies and human oversight matter too."
              : "Geçmiş veride Grup B sadece %" + shareB + " temsil edildiği için kabul farkı " + ev.gap + " yüzde puanı (yp)! Farkı ≤ 6 yp'ye indirene dek temsili kademeli artır!|Group B is only " + shareB + "% of past data, creating a " + ev.gap + " pp acceptance gap! Raise Group B gradually until the gap reaches ≤ 6 pp!"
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
            step: 1,
            format: v => "%" + v + " B / %" + (100 - v) + " A",
            set: setShare
          }),
          W.jsxs("div", {
            className: "rlStatsRow",
            children: [
              W.jsxs("div", { className: "rlStatCard", children: [W.jsx("small", { children: G("Grup A kabul oranı|Group A rate") }), W.jsx("strong", { children: "%" + ev.rateA }), W.jsx("span", { children: G("Mavi kule|Cyan tower") })] }),
              W.jsxs("div", { className: "rlStatCard", children: [W.jsx("small", { children: G("Grup B kabul oranı|Group B rate") }), W.jsx("strong", { children: "%" + ev.rateB }), W.jsx("span", { children: G("Fark|Gap") + ": " + ev.gap + " " + G("yp|pp") + (ev.fair ? " ✓" : "") })] })
            ]
          }),
          ev.fair && W.jsx(q, { type: "good", children: G("Temsil açığı ≤ 6 yüzde puanına (yp) indi! Ancak veri oranını eşitlemek tek başına tüm adalet sorunlarını çözmez; sıradaki sekmelerde dolaylı (proxy) değişkenleri ve insan denetimini incele.|The acceptance gap dropped to ≤ 6 percentage points (pp)! Still, equalizing one ratio never eliminates all bias alone — audit indirect proxy columns and human review next.") }),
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
  typeof k9UseLive === "function" && k9UseLive("fair", 1, {
    dimSamples: dimSamples,
    gap: ev.gap,
    rateA: ev.rateA,
    rateB: ev.rateB,
    fair: ev.fair
  });

  function setDim(v) {
    setDimSamples(v);
    let r = FR.evalLightingFairness(v);
    if (r.fair) u({ lightFixed: !0 }, "fairVision", 1, "gap " + r.gap + " pp");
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
            badgeText: G("Fark|Gap") + ": " + ev.gap + " " + G("yp|pp"),
            storyText: ev.fair
              ? "Harika! Loş ışık örnekleri eklenince iki ortam arasındaki fark " + ev.gap + " yüzde puanına (yp) düştü.|Great! Adding dim-light training examples narrowed the gap to " + ev.gap + " percentage points (pp)."
              : "Kamera modeli çoğunlukla parlak ortamda eğitildiği için loş ışıkta %" + ev.rateB + "'de kalıyor (fark " + ev.gap + " yp)! Çeşitli loş ışık örnekleri ekle!|Trained mostly in bright rooms, the camera scores " + ev.rateB + "% in dim light (" + ev.gap + " pp gap)! Add diverse dim-light samples!"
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
              W.jsxs("div", { className: "rlStatCard", children: [W.jsx("small", { children: G("Parlak ışık doğruluğu|Bright accuracy") }), W.jsx("strong", { children: "%" + ev.rateA }), W.jsx("span", { children: G("Yüksek|High") })] }),
              W.jsxs("div", { className: "rlStatCard", children: [W.jsx("small", { children: G("Loş ışık doğruluğu|Dim accuracy") }), W.jsx("strong", { children: "%" + ev.rateB }), W.jsx("span", { children: ev.fair ? G("Fark ≤ 5 yp ✓|Gap ≤ 5 pp ✓") : G("Fark|Gap") + ": " + ev.gap + " " + G("yp|pp") })] })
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
  typeof k9UseLive === "function" && k9UseLive("fair", 2, {
    gap: ev.gap,
    hasMerit: ev.hasMerit,
    fair: ev.fair,
    rateA: ev.rateA,
    rateB: ev.rateB
  });

  function toggleFeat(k) {
    let next = { ...feats, [k]: !feats[k] };
    setFeats(next);
    let r = FR.evalProxyBias(next);
    if (r.fair) u({ proxyFixed: !0 }, "fairProxy", 2, "gap " + r.gap + " pp");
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
            badgeText: G("Fark|Gap") + ": " + ev.gap + " " + G("yp|pp"),
            storyText: ev.fair
              ? "Tebrikler! Dolaylı önyargı taşıyan 'Okul Servis Süresi (dk)' sütununu çıkarıp başarı ölçütlerini koruyunca fark " + ev.gap + " yüzde puanına indi!|Well spotted! Removing the indirect proxy ('Bus Commute') while keeping merit metrics dropped the gap to " + ev.gap + " pp!"
              : !ev.hasMerit
              ? "Başarı ölçütlerini kapattığın için model artık rastgele tahmin yapıyor! Adil model ilgili başarı sütunlarını korumalıdır.|With merit features disabled, the model guesses randomly! Keep relevant merit columns enabled."
              : "'Semt Adı' kapalı ama kabul oranları arasında hâlâ " + ev.gap + " yüzde puanı (yp) fark var! Sütunları deneyerek dolaylı önyargı (proxy) sızdıran değişkeni bul.|'District Name' is off, yet a " + ev.gap + " pp gap remains! Test the columns to identify which variable leaks bias indirectly."
          })
        ]
      }),
      W.jsxs("aside", {
        className: "panel socFlow",
        children: [
          W.jsx("h3", { children: G("Modelin Gördüğü Veri Sütunları|Model Input Columns") }),
          [
            ["grade", "Ders / Sınav Başarısı|Exam Score"],
            ["project", "Bilim Projesi Puanı|Science Project Score"],
            ["neighbourhood", "Semt / Mahalle Adı|District Name"],
            ["busMinutes", "Okul Servis Süresi (dk)|School Bus Commute (min)"]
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
          W.jsxs("div", {
            className: "rlStatsRow",
            children: [
              W.jsxs("div", { className: "rlStatCard", children: [W.jsx("small", { children: G("Grup A kabul|Group A rate") }), W.jsx("strong", { children: "%" + ev.rateA }), W.jsx("span", { children: G("Kabul oranı|Acceptance") })] }),
              W.jsxs("div", { className: "rlStatCard", children: [W.jsx("small", { children: G("Grup B kabul|Group B rate") }), W.jsx("strong", { children: "%" + ev.rateB }), W.jsx("span", { children: G("Fark|Gap") + ": " + ev.gap + " " + G("yp|pp") })] })
            ]
          }),
          ev.fair && W.jsx(q, { type: "good", children: G("Doğru tespit! Uzak mahallelerle güçlü ilişkisi olan servis süresi dolaylı bir proxy değişkendi. Başarı ölçütlerini koruyarak farkı " + ev.gap + " yp'ye indirdin.|Great audit! Bus commute correlated strongly with outer districts as a proxy variable. Keeping merit features cut the gap to " + ev.gap + " pp.") }),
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
  typeof k9UseLive === "function" && k9UseLive("fair", 3, { okCount: okCount });

  function pick(id, action) {
    let next = { ...choices, [id]: action };
    setChoices(next);
    const card=FR.PRIVACY_CARDS.find(c=>c.id===id);
    k9Check(s,3,action===(card.isPrivate?'block':'allow'),card.isPrivate
      ?'Bu bilgi kişinin kimliğini açığa çıkarabilir. Alıştırma için gerçekten gerekli mi?|This could identify a person. Is it needed for the exercise?'
      :'Bu veri kimliği göstermeden öğrenmeyi ölçüyor. Hangi bilgiler başarıyı izlemeye yarar?|This measures learning anonymously. Which data help track performance?');
    let cnt = FR.PRIVACY_CARDS.filter(c => next[c.id] === (c.isPrivate ? "block" : "allow")).length;
    if (cnt === FR.PRIVACY_CARDS.length) {
      u({ privacySolved: !0 }, "fairPrivacy", 3, "6/6");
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
                ? "6/6 Doğru! Özel kimlik bilgilerini engelledin, yalnızca görev için gerekli anonim öğrenme verilerine izin verdin.|6/6 Correct! Private PII blocked and only task-relevant anonymous features allowed."
                : "Sağdaki 6 veri kartını ayır: kişisel kimlik bilgilerini ENGELLE, yalnızca anonim başarı verilerine İZİN VER!|Sort the 6 data cards: BLOCK personal identifiers, ALLOW only anonymous learning scores!"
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
                      "data-k9-group": right ? undefined : "fair-privacy-pending",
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
          okCount === 6 && W.jsx(q, { type: "good", children: G("Tebrikler! Veri minimizasyonu ve gizlilik kalkanı 6/6 tamamlandı.|Congrats! Data minimization and privacy shield completed 6/6.") }),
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
  typeof k9UseLive === "function" && k9UseLive("fair", 4, {
    band: band,
    autoError: ev.autoError,
    humanLoad: ev.humanLoad,
    solved: ev.solved
  });

  function changeBand(v) {
    setBand(v);
    let r = FR.evalHumanLoop(v);
    if (r.solved) u({ humanFixed: !0 }, "fairHuman", 4, "%" + v);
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
              ? "Dengeli insan denetimi kuruldu! Kararsız %" + band + "'lik sınır başvurular öğretmene yönlenince otomatik hata %" + ev.autoError + "'e indi — ayrıca her öğrencinin karar gerekçesini öğrenme ve itiraz hakkı korunmalıdır!|Balanced human review active! Routing " + band + "% borderline cases to a teacher dropped auto-errors to " + ev.autoError + "% — alongside transparent explanations and appeal rights!"
              : "Şu an %" + band + " insan denetimi var: otomatik hata %" + ev.autoError + ", öğretmen iş yükü %" + ev.humanLoad + ". Hatayı ≤ %10'a indirirken iş yükünü yönetilebilir tutan dengeyi bul!|Human review is " + band + "%: auto-errors are " + ev.autoError + "% and workload is " + ev.humanLoad + "%. Find the band that lowers errors to ≤ 10% while keeping workload manageable!"
          })
        ]
      }),
      W.jsxs("aside", {
        className: "panel socFlow",
        children: [
          W.jsx("h3", { children: G("İnsan Denetimi ve İtiraz Mekanizması|Human Oversight & Appeal") }),
          W.jsx("p", {
            children: G(
              "Kritik kararlarda yalnızca yapay zekâ puanına güvenilmez: belirsiz vakalar insan uzmana aktarılır ve etkilenen kişiye kararın gerekçesini sorup itiraz etme hakkı tanınır.|High-stakes systems should route uncertain cases to human reviewers and provide clear reasons plus a right to appeal."
            )
          }),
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
              W.jsxs("div", { className: "rlStatCard", children: [W.jsx("small", { children: G("Haksız otomatik hata|Unfair auto error") }), W.jsx("strong", { children: "%" + ev.autoError }), W.jsx("span", { children: ev.autoError <= 10 ? G("Düşük risk|Low risk") : G("Yüksek risk|High risk") })] }),
              W.jsxs("div", { className: "rlStatCard", children: [W.jsx("small", { children: G("Öğretmen iş yükü|Human workload") }), W.jsx("strong", { children: "%" + ev.humanLoad }), W.jsx("span", { children: band <= 35 ? G("Yönetilebilir|Manageable") : G("Aşırı yoğun|Overloaded") })] })
            ]
          }),
          ev.solved && W.jsx(q, { type: "good", children: G("İyi denge! Sınır vakalar insan denetimine giderken öğretmen iş yükü de yönetilebilir kaldı; şeffaf gerekçe ve itiraz yoluyla sistem hesap verebilir olur.|Good balance! Borderline cases get human review while workload stays sustainable, paired with transparent appeals.") })
        ]
      })
    ]
  });
}

function fairDuelTab({ s, u }) {
  let FR = window.__KODERA_FAIR__;
  let [ran, setRan] = x.useState(!1);
  let [ans, setAns] = x.useState(-1);

  let skewed = FR.evalHistoricalBias(18);
  let balanced = FR.evalHistoricalBias(48);
  typeof k9UseLive === "function" && k9UseLive("fair", 5, {
    ran: ran,
    skewedGap: skewed.gap,
    balancedGap: balanced.gap
  });

  return W.jsxs("div", {
    className: "socFlow",
    children: [
      W.jsxs("div", {
        className: "panel line spread wrapLine",
        children: [
          W.jsx("b", { children: G("Eski Dengesiz Veri vs Dengeli + İnsan Denetimli Sistem|Skewed Data vs Balanced + Human Oversight") }),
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
              W.jsxs("div", { className: "line spread", children: [W.jsx("h3", { children: G("A · Eski Dengesiz Veri (%18 B)|A · Skewed Data (18% B)") }), W.jsx("span", { className: "tag warn", children: ran ? G("Fark|Gap") + ": " + skewed.gap + " " + G("yp|pp") : G("Hazır|Ready") })] }),
              W.jsx(fair3DStage, { rateA: skewed.rateA, rateB: ran ? skewed.rateB : skewed.rateA, fair: !ran, compact: !0, badgeText: G("Eğik|Tilted") })
            ]
          }),
          W.jsxs("section", {
            className: "panel socFlow",
            children: [
              W.jsxs("div", { className: "line spread", children: [W.jsx("h3", { children: G("B · Dengeli (%48 B) + İnsan Denetimi|B · Balanced (48% B) + Human") }), W.jsx("span", { className: "tag good", children: ran ? G("Fark|Gap") + ": " + balanced.gap + " " + G("yp|pp") : G("Hazır|Ready") })] }),
              W.jsx(fair3DStage, { rateA: balanced.rateA, rateB: balanced.rateB, fair: !0, compact: !0, badgeText: G("Dengeli|Balanced") })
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
              "data-k9-group": "fair-duel-quiz",
              children: [
                "Her grupta ayrı adalet testi yapmak, proxy değişkenleri denetlemek ve insan itiraz yolu eklemek|Audit subgroup fairness, check proxy variables and include human review and appeal paths",
                "Sadece tek bir genel doğruluk ortalamasına bakıp modeli hemen yayına almak|Check only one global accuracy average and launch the model immediately",
                "Hassas sütunu silip diğer sütunları hiç test etmeden önyargının bittiğini varsaymak|Delete one sensitive column and assume bias is gone without auditing other features"
              ].map((lbl, idx) =>
                W.jsx(
                  "button",
                  {
                    type: "button",
                    className: ans === idx ? (idx === 0 ? "accent" : "activeTab") : "",
                    onClick: () => {
                      setAns(idx);
                      k9Check(s,5,idx===0);
                      if (idx === 0) u({ duelDone: !0 }, "fairDuel", 5, "correct");
                    },
                    children: G(lbl)
                  },
                  idx
                )
              )
            }),
            ans >= 0 && W.jsx(q, { type: ans === 0 ? "good" : "warn", children: ans === 0 ? G("Doğru! Alt grup denetimi, proxy kontrolü, gizlilik ve insan itiraz mekanizması birlikte uygulanmalıdır.|Correct! Subgroup audits, proxy checks, privacy and human appeal mechanisms work together.") : ans === 1 ? G("Tek bir genel ortalama azınlık gruplardaki yüksek yüzde puanı farklarını gizleyebilir.|One global average can hide large percentage-point gaps on smaller groups.") : G("Hassas sütun silinse bile servis süresi gibi dolaylı (proxy) değişkenler önyargıyı sürdürebilir.|Even after deleting one sensitive column, proxy variables like bus time can keep leaking bias.") })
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
          W.jsx("small", { className: "growFlex", children: G("Alt-grup kabul oranı farkı (yp), proxy sızıntı testi ve insan denetimi simülasyonu çevrim dışı çalışır.|Subgroup gap (pp), proxy audit and human-oversight simulation run offline.") }),
          W.jsxs("button", { type: "button", onClick: i, children: [W.jsx(z, {}), G("Gözlem yaz|Record an observation")] }),
          gf(e, n) && n < 5 && W.jsxs("button", { type: "button", className: "accent", onClick: () => r(n + 1), children: [G(af[10][n + 1]), W.jsx(F, {})] })
        ]
      })
    ]
  });
}
