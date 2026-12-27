/*
 * Kodera AI Lab — Lab 8 UI: Ses Dalgası & Müzik AI (3D Audio AI & Markov Composer)
 * 6 kid-friendly interactive tabs:
 *   0: Ses dağı (wave)                         — Bass Drum, Piano, Flute across low/mid/high frequency distribution
 *   1: Komut tanı (command)                    — Separate trained marks + 6 unseen clip expected/recognized table (5/6)
 *   2: Gürültü filtresi (denoise)              — Reduce rumble/hiss, before/after playback, 1–12 band alignment
 *   3: AI besteci (compose)                    — 6-note counter, separate student/AI sequences, Markov next-note example
 *   4: Ses klonu (clone)                       — Breath & rhythm clues, uncertainty note, known-source caveat
 *   5: Gürültü komutu değiştirir mi? (duel)    — Side-by-side 6-clip quiet vs noisy matching with changed commands marked
 */

function sndRegionLabel(region) {
  if (region === "low") return "Kalın|Low";
  if (region === "mid") return "Orta|Mid";
  return "İnce|High";
}

function sndCmdLabel(SND, id) {
  let hit = SND.COMMANDS.find(c => c.id === id);
  return hit ? hit.label : id;
}

function sndWaveTab({ s, u, go }) {
  let SND = window.__KODERA_SND__;
  let [instIdx, setInstIdx] = x.useState(0);
  let [playedSet, setPlayedSet] = x.useState(() => new Set());
  let [obsPick, setObsPick] = x.useState(null);
  let [pulse, setPulse] = x.useState(1);
  let [expanded, setExpanded] = x.useState(!1);
  let [showDetails, setShowDetails] = x.useState(!1);

  let primaryInsts = SND.INSTRUMENTS.slice(0, 3);
  let extraInst = SND.INSTRUMENTS[3];
  let inst = SND.INSTRUMENTS[instIdx] || primaryInsts[0];
  let spec = SND.makeBandSpectrum(inst.centerBand, inst.harmonic, 0, 0, 11, pulse);
  let regions = SND.getRegionEnergies(spec);
  let nextInst = primaryInsts.find((_, idx) => !playedSet.has(idx));
  typeof k9UseLive === "function" && k9UseLive("sound", 0, {
    playedCount: playedSet.size,
    nextInst: nextInst ? nextInst.name : ""
  });

  function playInst(idx) {
    let it = SND.INSTRUMENTS[idx];
    if (!it) return;
    setInstIdx(idx);
    setPulse(p => p + 1);
    SND.playTone(it.freq, 0.34, it.wave);
    let next = new Set(playedSet);
    next.add(idx);
    setPlayedSet(next);
    u({ played: Math.max(s.played || 0, next.size) }, "sndWave", null, it.id);
  }

  function answerObs(idx) {
    setObsPick(idx);
    let ok = idx === 0;
    k9Check(
      s,
      0,
      ok,
      ok
        ? ""
        : "Flüt çaldığında kalın, orta ve ince bölgelere bak: en yüksek sütun hangi bölgede?|Check the low, mid and high regions when Flute plays: which region has the tallest bar?"
    );
    if (ok) u({ played: Math.max(s.played || 0, playedSet.size), waveChecked: !0 }, "sndWaveCheck", 0, "high-right");
  }

  let obsChoices = [
    "İnce (tiz) bölge — sağ taraf|High (treble) region — right side",
    "Orta bölge — merkez|Mid region — center",
    "Kalın (pes) bölge — sol taraf|Low (bass) region — left side"
  ];

  let regionItems = [
    { id: "low", label: "Kalın|Low", val: regions.low },
    { id: "mid", label: "Orta|Mid", val: regions.mid },
    { id: "high", label: "İnce|High", val: regions.high }
  ];

  return W.jsxs("div", {
    className: "nnMainGrid" + (expanded ? " expanded" : ""),
    children: [
      W.jsxs("section", {
        className: "panel socFlow",
        children: [
          W.jsx(snd3DStage, {
            spectrum: spec,
            pulseId: pulse,
            hideBands: !showDetails,
            showHz: showDetails,
            expanded: expanded,
            onToggleExpand: () => setExpanded(v => !v),
            badgeText: G("Frekans dağılımı|Frequency distribution") + " · " + G(inst.name) + " (" + G(sndRegionLabel(regions.peakRegion)) + ")",
            storyText: inst.desc
          }),
          W.jsx("div", {
            className: "sndZoneBar",
            role: "group",
            "aria-label": G("Frekans dağılımı bölgeleri|Frequency distribution regions"),
            children: regionItems.map(z =>
              W.jsxs(
                "div",
                {
                  className: "sndZoneCell" + (regions.peakRegion === z.id ? " isPeak" : ""),
                  "data-zone": z.id,
                  children: [
                    W.jsx("span", { children: G(z.label) }),
                    W.jsx("strong", { children: regions.peakRegion === z.id ? G("En yüksek sütun|Tallest bar") : "%" + z.val })
                  ]
                },
                z.id
              )
            )
          }),
          W.jsx("div", {
            className: "line wrapLine",
            children: primaryInsts.map((it, idx) =>
              W.jsxs(
                "button",
                {
                  type: "button",
                  className: instIdx === idx ? "accent" : "",
                  onClick: () => playInst(idx),
                  children: [W.jsx(hn, {}), G(it.name), playedSet.has(idx) ? " ✓" : ""]
                },
                it.id
              )
            )
          })
        ]
      }),
      W.jsxs("aside", {
        className: "panel socFlow",
        children: [
          W.jsx("h3", { children: G("Frekans dağılımında üç bölge|Three regions in the frequency distribution") }),
          W.jsx("p", {
            children: G(
              "Tek anlık sütun grafiğine frekans dağılımı denir. Önce Bas Davul, Piyano ve Flüt çalıp en yüksek sütunun kalın, orta ve ince bölgelerden hangisinde yükseldiğine bak!|A single-instant bar chart is called a frequency distribution. Play Bass Drum, Piano and Flute to see whether the tallest bar rises in the low, mid or high region!"
            )
          }),
          W.jsxs("div", {
            className: "rlStatsRow",
            children: [
              W.jsxs("div", {
                className: "rlStatCard",
                children: [
                  W.jsx("small", { children: G("En yüksek sütun|Tallest bar") }),
                  W.jsx("strong", { children: G(sndRegionLabel(regions.peakRegion)) }),
                  W.jsx("span", { children: G(inst.name) })
                ]
              }),
              W.jsxs("div", {
                className: "rlStatCard",
                children: [
                  W.jsx("small", { children: G("Denenen sesler|Sounds tried") }),
                  W.jsx("strong", { children: Math.min(3, playedSet.size) + " / 3" }),
                  W.jsx("span", { children: playedSet.size >= 3 ? G("Soruyu yanıtla|Answer check") : G("Bas Davul, Piyano, Flüt|Bass Drum, Piano, Flute") })
                ]
              })
            ]
          }),
          W.jsxs("details", {
            className: "sndDetails",
            onToggle: e => setShowDetails(!!e.currentTarget.open),
            children: [
              W.jsx("summary", { children: G("Ayrıntılar: 12 bant, Hz ve ek ses|Details: 12 bands, Hz & extra sound") }),
              W.jsxs("div", {
                className: "sndDetailsBody",
                children: [
                  W.jsxs("div", {
                    className: "sndDetailMeta",
                    children: [
                      W.jsx("span", { children: G("Frekans|Frequency") + ": " + inst.freq + " Hz" }),
                      W.jsx("span", { children: G("Tepe bant|Peak band") + ": " + G("Bant|Band") + " " + regions.peakBand + " / 12" })
                    ]
                  }),
                  W.jsx("div", {
                    className: "sndBandMiniGrid",
                    children: spec.map((v, i) =>
                      W.jsxs(
                        "span",
                        {
                          className: "sndBandChip" + (i === regions.peakIdx ? " isPeak" : ""),
                          children: [i + 1, ": %", Math.round(v * 100)]
                        },
                        i
                      )
                    )
                  }),
                  extraInst &&
                    W.jsxs("button", {
                      type: "button",
                      className: instIdx === 3 ? "accent" : "",
                      onClick: () => playInst(3),
                      children: [W.jsx(hn, {}), G(extraInst.name), " (", extraInst.freq, " Hz)"]
                    })
                ]
              })
            ]
          }),
          (playedSet.size >= 3 || gf(s, 0)) &&
            W.jsxs("div", {
              className: "socFlow",
              "data-k9-group": "snd-wave-obs",
              children: [
                W.jsx("b", {
                  children: G(
                    "Gözlem kontrolü: Flüt çaldığında en yüksek sütun hangi bölgede?|Observation check: When Flute plays, which region has the tallest bar?"
                  )
                }),
                obsChoices.map((c, idx) =>
                  W.jsx(
                    "button",
                    {
                      type: "button",
                      className: obsPick === idx ? (idx === 0 ? "accent" : "activeTab") : "",
                      onClick: () => answerObs(idx),
                      children: G(c)
                    },
                    idx
                  )
                ),
                obsPick !== null &&
                  W.jsx(q, {
                    type: obsPick === 0 ? "good" : "warn",
                    children: G(
                      obsPick === 0
                        ? "Doğru gözlem! Bas Davul kalın (sol), Piyano orta, Flüt ince (sağ) bölgede en yüksek sütunu oluşturur.|Great observation! Bass Drum peaks in low (left), Piano in mid, and Flute in high (right)."
                        : "Bas Davul, Piyano ve Flüt düğmelerine sırayla basıp en yüksek sütunun hangi bölgeye kaydığına tekrar bak.|Replay Bass Drum, Piano and Flute and watch which region holds the tallest bar."
                    )
                  })
              ]
            }),
          gf(s, 0) &&
            W.jsxs("button", {
              type: "button",
              className: "wide accent",
              onClick: () => go(1),
              children: [G("Sonraki: Komut tanı|Next: Voice commands"), W.jsx(F, {})]
            })
        ]
      })
    ]
  });
}

function sndCommandTab({ s, u, go }) {
  let SND = window.__KODERA_SND__;
  let [trained, setTrained] = x.useState(() => ["basla"]);
  let [noisePct, setNoisePct] = x.useState(12);
  let [activeTestIdx, setActiveTestIdx] = x.useState(0);
  let [batch, setBatch] = x.useState(null);
  let [pulse, setPulse] = x.useState(1);
  let [expanded, setExpanded] = x.useState(!1);

  let activeItem = batch && batch.items[activeTestIdx];
  let missingCmd = SND.COMMANDS.find(c => trained.indexOf(c.id) === -1);
  typeof k9UseLive === "function" && k9UseLive("sound", 1, {
    trainedCount: trained.length,
    missingLabel: missingCmd ? missingCmd.label : "",
    tested: !!batch,
    testAcc: batch ? batch.testAcc : null,
    correct: batch ? batch.correct : null,
    total: batch ? batch.total : 6,
    noisePct: noisePct
  });
  let liveSpec = activeItem
    ? activeItem.spec
    : SND.applyAcousticNoise(SND.TEST_UTTERANCES[activeTestIdx].pattern, noisePct / 100, activeTestIdx + 11);

  function trainCmd(id, freq) {
    SND.playTone(freq, 0.25, "triangle");
    setPulse(p => p + 1);
    if (trained.indexOf(id) === -1) {
      setTrained(prev => [...prev, id]);
      setBatch(null);
    }
  }

  function runUnseenBatch(nextNoisePct) {
    let np = nextNoisePct !== undefined ? nextNoisePct : noisePct;
    let evalRes = SND.evaluateCommandBatch(SND.TEST_UTTERANCES, trained, np / 100);
    setBatch(evalRes);
    setPulse(p => p + 1);
    SND.playTone(SND.TEST_UTTERANCES[activeTestIdx].freq, 0.24, "sine");
    let solved = trained.length >= 3 && evalRes.correct >= 5 && evalRes.testAcc >= 80;
    if (nextNoisePct === undefined)
      k9Check(
        s,
        1,
        solved,
        trained.length < 3
          ? "Üç komutu da öğretmeden test yaptın. Eksik komut düğmelerine bak.|Some commands are still missing. Train all three before testing."
          : "",
        trained.length < 3 ? "@.k8controls button.wide:not(.activeTab)" : "@input[type=range]"
      );
    u({ cmdAcc: Math.max(s.cmdAcc || 0, evalRes.testAcc) }, "sndCmd", solved ? 1 : null, evalRes.correct + "/6 (%" + evalRes.testAcc + ")");
  }

  function inspectClip(idx) {
    setActiveTestIdx(idx);
    setPulse(p => p + 1);
    SND.playTone(SND.TEST_UTTERANCES[idx].freq, 0.24, "sine");
  }

  return W.jsxs("div", {
    className: "nnMainGrid" + (expanded ? " expanded" : ""),
    children: [
      W.jsxs("section", {
        className: "panel socFlow",
        children: [
          W.jsx(snd3DStage, {
            spectrum: liveSpec,
            pulseId: pulse,
            expanded: expanded,
            onToggleExpand: () => setExpanded(v => !v),
            badgeText: batch
              ? G("Test|Test") + ": " + batch.correct + "/" + batch.total + " (%" + batch.testAcc + ")"
              : G("Öğretilen|Trained") + ": " + trained.length + "/3",
            storyText:
              trained.length < 3
                ? "Önce Başla, Dur ve Zıpla komutlarının üçünde de 'Öğretildi' işaretini gör!|First make sure Start, Stop and Jump all show 'Trained'!"
                : !batch
                ? "Üç komut da öğretildi! Şimdi '6 Yeni Test Kaydını Sına' düğmesine basıp beklenen ve tanınan komutları eşleştir.|All 3 commands are trained! Now click 'Evaluate 6 Unseen Clips' to match expected vs recognized commands."
                : "Test sonucu " + batch.correct + "/" + batch.total + " (%" + batch.testAcc + ") · Hedef en az 5/6! Alttaki eşleştirme tablosunda her kaydı incele.|Test result " + batch.correct + "/" + batch.total + " (" + batch.testAcc + "%) · Goal is at least 5/6! Check every clip in the match table below."
          }),
          W.jsxs("div", {
            className: "line wrapLine",
            children: [
              W.jsx("b", { children: G("Test kaydını incele:|Inspect test clip:") }),
              SND.TEST_UTTERANCES.map((ut, idx) => {
                let it = batch && batch.items[idx];
                return W.jsxs(
                  "button",
                  {
                    type: "button",
                    className: activeTestIdx === idx ? "activeTab" : "",
                    onClick: () => inspectClip(idx),
                    children: [W.jsx(tl, {}), "#" + (idx + 1) + (it ? (it.ok ? " ✓" : " ✗") : "")]
                  },
                  ut.id
                );
              })
            ]
          })
        ]
      }),
      W.jsxs("aside", {
        className: "panel socFlow",
        children: [
          W.jsx("h3", { children: G("1. Asistana 3 komutu öğret|1. Teach 3 commands") }),
          W.jsx("div", {
            className: "sndTrainStrip",
            "aria-label": G("Öğretilen komutlar|Trained commands"),
            children: SND.COMMANDS.map(c => {
              let has = trained.indexOf(c.id) !== -1;
              return W.jsxs(
                "span",
                {
                  className: "sndStatusPill " + (has ? "isTrained" : "isPending"),
                  "data-cmd": c.id,
                  "data-trained": has ? "true" : "false",
                  children: [G(c.label), " · ", has ? G("Öğretildi ✓|Trained ✓") : G("Öğretilmedi|Not trained")]
                },
                c.id
              );
            })
          }),
          W.jsx("div", {
            className: "socFlow",
            children: SND.COMMANDS.map(c => {
              let has = trained.indexOf(c.id) !== -1;
              return W.jsxs(
                "button",
                {
                  type: "button",
                  className: "wide sndCmdBtn " + (has ? "activeTab" : ""),
                  onClick: () => trainCmd(c.id, c.freq),
                  children: [
                    W.jsxs("span", { className: "sndCmdBtnMain", children: [has ? W.jsx(H, {}) : W.jsx(Sa, {}), G(c.label) + " · " + G(c.hint)] }),
                    W.jsx("small", { className: "sndCmdTag " + (has ? "ok" : ""), children: has ? G("Öğretildi|Trained") : G("Öğret|Teach") })
                  ]
                },
                c.id
              );
            })
          }),
          W.jsx(bd, {
            label: "Ortam gürültüsü (Test)|Background noise (Test)",
            value: noisePct,
            min: 0,
            max: 65,
            step: 5,
            format: v => "%" + v,
            set: v => {
              setNoisePct(v);
              if (batch) runUnseenBatch(v);
            }
          }),
          W.jsxs("button", {
            type: "button",
            className: "accent wide",
            onClick: () => runUnseenBatch(),
            children: [W.jsx(ba, {}), G("6 Yeni Test Kaydını Sına|Evaluate 6 Unseen Clips")]
          }),
          W.jsx("small", {
            children: G("Gizlilik: Mikrofon gerekmez, kişisel ses kaydı toplanmaz; tüm testler tarayıcı içi sentetik seslerle çalışır.|Privacy: No microphone or personal voice recording needed; all tests run on synthetic in-browser tones.")
          }),
          batch &&
            W.jsxs("div", {
              className: "socFlow",
              children: [
                W.jsxs("div", {
                  className: "rlStatsRow",
                  children: [
                    W.jsxs("div", {
                      className: "rlStatCard",
                      children: [
                        W.jsx("small", { children: G("Test doğruluğu|Test accuracy") }),
                        W.jsx("strong", { children: batch.correct + "/" + batch.total + " (%" + batch.testAcc + ")" }),
                        W.jsx("span", { children: batch.correct >= 5 && trained.length >= 3 ? G("Hedef 5/6 tamam!|5/6 target met!") : G("Hedef: en az 5/6|Goal: at least 5/6") })
                      ]
                    }),
                    W.jsxs("div", {
                      className: "rlStatCard",
                      children: [
                        W.jsx("small", { children: G("Ortalama güven puanı|Avg confidence") }),
                        W.jsx("strong", { children: "%" + batch.avgConf }),
                        W.jsx("span", { children: G("Güven ≠ Test doğruluğu|Confidence ≠ Accuracy") })
                      ]
                    })
                  ]
                }),
                W.jsxs("div", {
                  className: "sndMatchTable",
                  role: "table",
                  "aria-label": G("Beklenen ve tanınan komut eşleştirmesi|Expected vs recognized command matching"),
                  children: [
                    W.jsxs("div", {
                      className: "sndMatchRow sndMatchHead",
                      role: "row",
                      children: [
                        W.jsx("span", { role: "columnheader", children: G("Kayıt|Clip") }),
                        W.jsx("span", { role: "columnheader", children: G("Beklenen|Expected") }),
                        W.jsx("span", { role: "columnheader", children: G("Tanınan|Recognized") }),
                        W.jsx("span", { role: "columnheader", children: G("Sonuç|Match") })
                      ]
                    }),
                    batch.items.map((it, idx) =>
                      W.jsxs(
                        "button",
                        {
                          type: "button",
                          role: "row",
                          className: "sndMatchRow " + (activeTestIdx === idx ? "isSelected " : "") + (it.ok ? "isOk" : "isMiss"),
                          onClick: () => inspectClip(idx),
                          children: [
                            W.jsx("span", { role: "cell", children: "#" + (idx + 1) }),
                            W.jsx("span", { role: "cell", children: G(sndCmdLabel(SND, it.expected)) }),
                            W.jsx("span", { role: "cell", children: G(sndCmdLabel(SND, it.predicted)) + " (%" + it.conf + ")" }),
                            W.jsx("strong", { role: "cell", children: it.ok ? "✓" : "✗" })
                          ]
                        },
                        it.id
                      )
                    )
                  ]
                }),
                W.jsx(q, {
                  type: trained.length >= 3 && batch.correct >= 5 ? "good" : "warn",
                  children:
                    trained.length < 3
                      ? G("Tüm 3 komutu öğretmeden bazı yeni kayıtlar tanınamaz! Eksik komutları yukarıdan öğret.|Teach all 3 commands above so unseen clips for every class can be recognized.")
                      : batch.correct >= 5
                      ? G("Harika! 6 yeni kaydın " + batch.correct + " tanesi doğru eşleşti (%" + batch.testAcc + "). Gürültüyü artırıp beklenen ve tanınan komutların nasıl ayrıştığını da incele.|Great! " + batch.correct + "/6 unseen clips matched (" + batch.testAcc + "%). Try raising noise to watch expected vs recognized split.")
                      : G("Yüksek ortam gürültüsü (%" + noisePct + ") doğru sayısını " + batch.correct + "/6'ya düşürdü! 5/6 için gürültüyü azaltıp tekrar sına.|High background noise (" + noisePct + "%) dropped matches to " + batch.correct + "/6! Lower noise and retest for 5/6.")
                })
              ]
            }),
          gf(s, 1) &&
            W.jsxs("button", {
              type: "button",
              className: "wide accent",
              onClick: () => go(2),
              children: [G("Sonraki: Gürültü filtresi|Next: Noise filter"), W.jsx(F, {})]
            })
        ]
      })
    ]
  });
}

function sndDenoiseTab({ s, u, go }) {
  let SND = window.__KODERA_SND__;
  let [lowCut, setLowCut] = x.useState(0);
  let [highCut, setHighCut] = x.useState(11);
  let [compareMode, setCompareMode] = x.useState("filtered");
  let [pulse, setPulse] = x.useState(1);
  let [expanded, setExpanded] = x.useState(!1);

  let evalD = SND.getDenoiseStatus(lowCut, highCut);
  let rawSpec = SND.makeBandSpectrum(5.5, 0.45, 0.85, 0, 11, 1);
  let filteredSpec = SND.makeBandSpectrum(5.5, 0.45, 0.85, lowCut, highCut, 1);
  let showingRaw = compareMode === "raw";
  let spec = showingRaw ? rawSpec : filteredSpec;
  typeof k9UseLive === "function" && k9UseLive("sound", 2, {
    lowCut: evalD.lowCut,
    highCut: evalD.highCut,
    sigPct: evalD.sigPct,
    cleanPct: evalD.cleanPct,
    clarity: evalD.clarity,
    solved: evalD.solved
  });

  function updateFilter(lo, hi) {
    let nLo = Math.min(lo, hi);
    let nHi = Math.max(lo, hi);
    setLowCut(nLo);
    setHighCut(nHi);
    setCompareMode("filtered");
    setPulse(p => p + 1);
    let ev = SND.evaluateDenoise(nLo, nHi);
    if (ev.solved) {
      u({ clarity: ev.clarity }, "sndDenoise", 2, "%" + ev.clarity);
    }
  }

  function playSample(mode) {
    let raw = mode === "raw";
    setCompareMode(raw ? "raw" : "filtered");
    setPulse(p => p + 1);
    SND.playFilterSample(lowCut, highCut, raw);
  }

  let hasLostMelody = evalD.lostMelodyBands.length > 0;

  return W.jsxs("div", {
    className: "nnMainGrid" + (expanded ? " expanded" : ""),
    children: [
      W.jsxs("section", {
        className: "panel socFlow",
        children: [
          W.jsx(snd3DStage, {
            spectrum: spec,
            lowCut: showingRaw ? 0 : lowCut,
            highCut: showingRaw ? 11 : highCut,
            showFilter: !0,
            pulseId: pulse,
            expanded: expanded,
            onToggleExpand: () => setExpanded(v => !v),
            badgeText:
              (showingRaw ? G("Önce (Ham)|Before (Raw)") : G("Sonra (Filtreli)|After (Filtered)")) +
              " · " +
              G("Bant|Band") +
              " " +
              (showingRaw ? "1–12" : (lowCut + 1) + "–" + (highCut + 1)),
            storyText: showingRaw
              ? "Önce (Ham): 1–3. bantlarda uğultu ve 10–12. bantlarda cızırtı açık. 'Sonra (Filtreli)' ile aynı örneği karşılaştır!|Before (Raw): rumble on bands 1–3 and hiss on bands 10–12 are still present. Compare with 'After (Filtered)'!"
              : evalD.solved
              ? hasLostMelody
                ? "Hedefe ulaşıldı! Bant " + (lowCut + 1) + "–" + (highCut + 1) + " geçerken netlik %" + evalD.clarity + ", korunan melodi %" + evalD.sigPct + " (kaybolan: " + evalD.lostBandsTr + ").|Goal reached! Passing bands " + (lowCut + 1) + "–" + (highCut + 1) + " reached " + evalD.clarity + "% clarity and " + evalD.sigPct + "% melody kept (lost: " + evalD.lostBandsEn + ")."
                : "Tertemiz! Bant " + (lowCut + 1) + "–" + (highCut + 1) + " geçerken uğultu ve cızırtı azaldı, orta melodi korundu (Korunan melodi %" + evalD.sigPct + ", Netlik %" + evalD.clarity + ").|Crystal clear! Passing bands " + (lowCut + 1) + "–" + (highCut + 1) + " reduced rumble and hiss while keeping the melody (Melody kept " + evalD.sigPct + "%, Clarity " + evalD.clarity + "%)."
              : hasLostMelody
              ? "Bant " + (lowCut + 1) + "–" + (highCut + 1) + " geçiyor · Kaybolan melodi: " + evalD.lostBandsTr + " (Korunan melodi %" + evalD.sigPct + ", Netlik %" + evalD.clarity + ").|Passing bands " + (lowCut + 1) + "–" + (highCut + 1) + " · Lost melody: " + evalD.lostBandsEn + " (Melody kept " + evalD.sigPct + "%, Clarity " + evalD.clarity + "%)."
              : "1–3. bantlar uğultu, 10–12. bantlar cızırtı, 4–9. bantlar melodi! Korunan melodi %" + evalD.sigPct + ", Netlik %" + evalD.clarity + ".|Bands 1–3 are rumble, 10–12 are hiss, and 4–9 are melody! Melody kept " + evalD.sigPct + "%, Clarity " + evalD.clarity + "%."
          }),
          W.jsxs("div", {
            className: "sndBandStrip",
            "aria-label": G("Bant numaraları 1–12|Band numbers 1–12"),
            children: Array.from({ length: 12 }, (_, idx) => {
              let kept = showingRaw ? !0 : idx >= lowCut && idx <= highCut;
              let role = idx < 3 ? "rumble" : idx > 8 ? "hiss" : "melody";
              return W.jsx(
                "span",
                {
                  className: "sndBandCell " + role + (kept ? " isKept" : " isCut"),
                  title: G("Bant|Band") + " " + (idx + 1),
                  children: idx + 1
                },
                idx
              );
            })
          }),
          W.jsxs("div", {
            className: "line wrapLine",
            children: [
              W.jsxs("button", {
                type: "button",
                className: showingRaw ? "accent" : "",
                onClick: () => playSample("raw"),
                children: [W.jsx(hn, {}), G("Önce (Ham) dinle|Listen Before (Raw)")]
              }),
              W.jsxs("button", {
                type: "button",
                className: !showingRaw ? "accent" : "",
                onClick: () => playSample("filtered"),
                children: [W.jsx(hn, {}), G("Sonra (Filtreli) dinle|Listen After (Filtered)")]
              })
            ]
          })
        ]
      }),
      W.jsxs("aside", {
        className: "panel socFlow",
        children: [
          W.jsx("h3", { children: G("Gürültü Filtresi|Noise Filter") }),
          W.jsx("small", {
            children: G(
              "Geçirilen aralık: Bant " + (lowCut + 1) + "–" + (highCut + 1) + " · Melodi: Bant 4–9|Pass band: Band " + (lowCut + 1) + "–" + (highCut + 1) + " · Melody: Band 4–9"
            )
          }),
          W.jsx(bd, {
            label: "Uğultuyu azalt|Reduce rumble",
            value: lowCut,
            min: 0,
            max: 7,
            step: 1,
            format: v => G("Bant|Band") + " " + (v + 1),
            set: v => updateFilter(v, highCut)
          }),
          W.jsx(bd, {
            label: "Cızırtıyı azalt|Reduce hiss",
            value: highCut,
            min: 4,
            max: 11,
            step: 1,
            format: v => G("Bant|Band") + " " + (v + 1),
            set: v => updateFilter(lowCut, v)
          }),
          W.jsxs("div", {
            className: "rlStatsRow",
            children: [
              W.jsxs("div", {
                className: "rlStatCard",
                children: [
                  W.jsx("small", { children: G("Korunan melodi|Melody kept") }),
                  W.jsx("strong", { children: "%" + evalD.sigPct }),
                  W.jsx("div", { className: "sndMeter", children: W.jsx("i", { style: { width: evalD.sigPct + "%" } }) }),
                  W.jsx("span", {
                    children: hasLostMelody
                      ? G("Kaybolan: " + evalD.lostBandsTr + "|Lost: " + evalD.lostBandsEn)
                      : G("Orta bantlar 4–9 tam|Mid bands 4–9 intact")
                  })
                ]
              }),
              W.jsxs("div", {
                className: "rlStatCard",
                children: [
                  W.jsx("small", { children: G("Netlik|Clarity") }),
                  W.jsx("strong", { children: "%" + evalD.clarity }),
                  W.jsx("div", { className: "sndMeter isClarity", children: W.jsx("i", { style: { width: evalD.clarity + "%" } }) }),
                  W.jsx("span", { children: evalD.solved ? G("Hedef %90+ tamam!|90%+ solved!") : G("Temizlenen gürültü %|Noise cut ") + evalD.cleanPct + (U.settings.lang ? "%" : "") + " · " + G("Hedef %90+|Goal 90%+") })
                ]
              })
            ]
          }),
          !evalD.solved &&
            hasLostMelody &&
            W.jsx(q, {
              type: "warn",
              children: G(
                (evalD.lostMelodyBands.length === 1 ? "Kaybolan melodi bandı: " : "Kaybolan melodi bantları: ") +
                  evalD.lostBandsTr +
                  " · Korunan melodi %" +
                  evalD.sigPct +
                  ", Netlik %" +
                  evalD.clarity +
                  ".|" +
                  (evalD.lostMelodyBands.length === 1 ? "Lost melody band: " : "Lost melody bands: ") +
                  evalD.lostBandsEn +
                  " · Melody kept " +
                  evalD.sigPct +
                  "%, Clarity " +
                  evalD.clarity +
                  "%."
              )
            }),
          evalD.solved &&
            W.jsx(q, {
              type: "good",
              children: hasLostMelody
                ? G(
                    "Hedefe ulaşıldı! Korunan melodi %" +
                      evalD.sigPct +
                      ", Netlik %" +
                      evalD.clarity +
                      " (kaybolan: " +
                      evalD.lostBandsTr +
                      "). İstersen Önce/Sonra düğmeleriyle karşılaştırabilirsin.|Goal reached! Melody kept " +
                      evalD.sigPct +
                      "%, Clarity " +
                      evalD.clarity +
                      "% (lost: " +
                      evalD.lostBandsEn +
                      "). You can compare Before/After if you like."
                  )
                : G(
                    "Harika! Orta melodi bantları (4–9) korundu (Korunan melodi %" +
                      evalD.sigPct +
                      ", Netlik %" +
                      evalD.clarity +
                      "). İstersen Önce/Sonra düğmeleriyle karşılaştırabilirsin.|Awesome! Middle melody bands (4–9) stayed intact (Melody kept " +
                      evalD.sigPct +
                      "%, Clarity " +
                      evalD.clarity +
                      "%). You can compare Before/After if you like."
                  )
            }),
          gf(s, 2) &&
            W.jsxs("button", {
              type: "button",
              className: "wide accent",
              onClick: () => go(3),
              children: [G("Sonraki: AI besteci|Next: AI composer"), W.jsx(F, {})]
            })
        ]
      })
    ]
  });
}

function sndComposeTab({ s, u, go }) {
  let SND = window.__KODERA_SND__;
  let [userNotes, setUserNotes] = x.useState(() => ["do", "mi", "sol", "mi"]);
  let [aiMelody, setAiMelody] = x.useState([]);
  let [activeNote, setActiveNote] = x.useState(SND.NOTES[0]);
  let [playingIdx, setPlayingIdx] = x.useState(-1);
  let [pulse, setPulse] = x.useState(1);
  let [expanded, setExpanded] = x.useState(!1);

  x.useEffect(() => () => {
    SND.stopAudio();
  }, []);

  let spec = SND.makeBandSpectrum(activeNote.band, 0.5, 0, 0, 11, pulse);
  let distinctCount = new Set(userNotes).size;
  let canCompose = userNotes.length >= 6 && distinctCount >= 2;
  typeof k9UseLive === "function" && k9UseLive("sound", 3, {
    noteCount: userNotes.length,
    distinctCount: distinctCount,
    canCompose: canCompose,
    composed: aiMelody.length > 0
  });

  function playMelodyList(seq) {
    let steps = seq.map((id, idx) => {
      let nObj = SND.NOTES.find(n => n.id === id) || SND.NOTES[0];
      return {
        freq: nObj.freq,
        dur: 0.22,
        wave: "triangle",
        delayMs: idx * 240,
        onStep: () => {
          setPlayingIdx(idx);
          setActiveNote(nObj);
          setPulse(p => p + 1);
        }
      };
    });
    SND.playSequence(steps, () => setPlayingIdx(-1));
  }

  function addNote(note) {
    setPlayingIdx(-1);
    setActiveNote(note);
    setPulse(p => p + 1);
    SND.playTone(note.freq, 0.24, "triangle");
    setUserNotes(prev => [...prev.slice(-15), note.id]);
  }

  function runCompose() {
    if (!canCompose) return;
    let matrix = SND.trainMarkov(userNotes);
    let created = SND.composeMarkov(matrix, userNotes[userNotes.length - 1] || userNotes[0], 8, 50 + userNotes.length * 13);
    setAiMelody(created);
    playMelodyList(created);
    u({ composed: (s.composed || 0) + 1 }, "sndCompose", 3, created.join("-"));
  }

  let matrix = SND.trainMarkov(userNotes);
  let topPairs = [];
  Object.keys(matrix).forEach(fromId => {
    let row = matrix[fromId];
    let tot = Object.values(row).reduce((a, b) => a + b, 0);
    Object.keys(row).forEach(toId => {
      let fn = SND.NOTES.find(n => n.id === fromId)?.name || fromId;
      let tn = SND.NOTES.find(n => n.id === toId)?.name || toId;
      topPairs.push({ from: fn, to: tn, label: fn + " → " + tn, pct: Math.round((row[toId] / tot) * 100), cnt: row[toId], tot: tot });
    });
  });
  topPairs.sort((a, b) => b.cnt - a.cnt || b.pct - a.pct);
  let leadExample = topPairs[0];
  let filledSlots = Math.min(6, userNotes.length);

  return W.jsxs("div", {
    className: "nnMainGrid" + (expanded ? " expanded" : ""),
    children: [
      W.jsxs("section", {
        className: "panel socFlow",
        children: [
          W.jsx(snd3DStage, {
            spectrum: spec,
            pulseId: pulse,
            expanded: expanded,
            onToggleExpand: () => setExpanded(v => !v),
            badgeText: G("Nota|Note") + ": " + activeNote.name + " · " + filledSlots + "/6",
            storyText: aiMelody.length
              ? "AI Besteci önceki notadan sonra hangi notanın geldiğini sayıp 8 notalık yeni devam üretti.|The AI Composer counted which note followed each previous note to generate an 8-note continuation."
              : "6 nota sayacı dolana kadar (en az 2 farklı nota) notalara bas, sonra 'AI Bestelesin!'e tıkla!|Click notes until the 6-note counter is full (at least 2 distinct notes), then press 'Let AI Compose!'!"
          }),
          W.jsxs("div", {
            className: "sndNoteCounter",
            "aria-live": "polite",
            children: [
              W.jsxs("div", {
                className: "sndNoteCounterHead",
                children: [
                  W.jsx("b", { children: G("6 nota sayacı|6-note counter") + ": " + filledSlots + " / 6" + (userNotes.length > 6 ? " (+" + (userNotes.length - 6) + ")" : "") }),
                  W.jsx("span", {
                    children: canCompose
                      ? G("Hazır ✓|Ready ✓")
                      : userNotes.length >= 6
                      ? G("En az 2 farklı nota seç|Pick at least 2 distinct notes")
                      : G((6 - userNotes.length) + " nota daha ekle|Add " + (6 - userNotes.length) + " more note(s)")
                  })
                ]
              }),
              W.jsx("div", {
                className: "sndNoteSlots",
                children: Array.from({ length: 6 }, (_, idx) => {
                  let nId = userNotes[idx];
                  let nObj = nId ? SND.NOTES.find(n => n.id === nId) : null;
                  return W.jsx(
                    "span",
                    {
                      className: "sndNoteSlot" + (nObj ? " filled" : ""),
                      style: nObj ? { borderColor: nObj.color } : undefined,
                      children: nObj ? nObj.name : idx + 1
                    },
                    idx
                  );
                })
              })
            ]
          }),
          W.jsx("div", {
            className: "galChipList",
            children: SND.NOTES.map(n =>
              W.jsxs(
                "button",
                {
                  type: "button",
                  className: activeNote.id === n.id ? "activeTab" : "",
                  onClick: () => addNote(n),
                  children: [W.jsx("i", { className: "rlDot", style: { background: n.color } }), n.name]
                },
                n.id
              )
            )
          }),
          W.jsxs("div", {
            className: "line wrapLine",
            children: [
              W.jsxs("button", {
                type: "button",
                className: "accent",
                disabled: !canCompose,
                onClick: runCompose,
                children: [W.jsx(ys, {}), G("AI Bestelesin!|Let AI Compose!")]
              }),
              aiMelody.length > 0 &&
                W.jsxs("button", {
                  type: "button",
                  onClick: () => playMelodyList(aiMelody),
                  children: [W.jsx(hn, {}), G("Devamı tekrar çal|Replay continuation")]
                }),
              W.jsx("button", {
                type: "button",
                onClick: () => {
                  SND.stopAudio();
                  setPlayingIdx(-1);
                  setUserNotes([]);
                  setAiMelody([]);
                },
                children: G("Temizle|Clear")
              })
            ]
          })
        ]
      }),
      W.jsxs("aside", {
        className: "panel socFlow",
        children: [
          W.jsx("h3", { children: G("Önceki notadan sonra hangi nota gelmiş?|Which note came after the previous note?") }),
          W.jsx("p", {
            children: leadExample
              ? G(
                  "Örnek: Senin dizinde " +
                    leadExample.from +
                    " notasından sonra " +
                    leadExample.cnt +
                    " kez " +
                    leadExample.to +
                    " (%" +
                    leadExample.pct +
                    ") gelmiş. Markov yöntemi yeni devamı bu geçiş sıklıklarına göre seçer.|Example: In your sequence, " +
                    leadExample.to +
                    " followed " +
                    leadExample.from +
                    " " +
                    leadExample.cnt +
                    " time(s) (" +
                    leadExample.pct +
                    "%). A Markov model picks the continuation using these transition counts."
                )
              : G(
                  "En az iki nota girdiğinde, her notadan sonra hangi notanın geldiği burada sayılır.|Once you enter at least two notes, this table counts which note followed each previous note."
                )
          }),
          W.jsxs("div", {
            className: "sndSeqBox",
            children: [
              W.jsx("small", { children: G("Senin dizin (" + userNotes.length + " nota)|Your sequence (" + userNotes.length + " notes)") }),
              W.jsx("div", {
                className: "sndSeqChips",
                children: userNotes.length
                  ? userNotes.map((id, idx) => {
                      let nObj = SND.NOTES.find(n => n.id === id) || SND.NOTES[0];
                      return W.jsx("span", { className: "sndSeqChip", style: { borderColor: nObj.color }, children: nObj.name }, "u-" + idx);
                    })
                  : W.jsx("span", { className: "sndSeqEmpty", children: "—" })
              })
            ]
          }),
          W.jsxs("div", {
            className: "sndSeqBox isAi",
            children: [
              W.jsx("small", { children: G("Üretilen devam (AI · 8 nota)|Generated continuation (AI · 8 notes)") }),
              W.jsx("div", {
                className: "sndSeqChips",
                children: aiMelody.length
                  ? aiMelody.map((id, idx) => {
                      let nObj = SND.NOTES.find(n => n.id === id) || SND.NOTES[0];
                      return W.jsx(
                        "span",
                        {
                          className: "sndSeqChip isAi" + (playingIdx === idx ? " isPlaying" : ""),
                          style: { borderColor: nObj.color },
                          children: nObj.name
                        },
                        "a-" + idx
                      );
                    })
                  : W.jsx("span", { className: "sndSeqEmpty", children: G("6 nota girip 'AI Bestelesin!'e bas.|Enter 6 notes and press 'Let AI Compose!'.") })
              })
            ]
          }),
          topPairs.length > 0 &&
            W.jsx("div", {
              className: "nnDeltaList",
              children: topPairs.slice(0, 4).map((p, idx) =>
                W.jsxs(
                  "div",
                  {
                    className: "nnDeltaRow",
                    children: [W.jsx("span", { children: p.label + " (" + p.cnt + "/" + p.tot + ")" }), W.jsx("b", { className: "pos", children: "%" + p.pct })]
                  },
                  idx
                )
              )
            }),
          gf(s, 3) &&
            W.jsxs("button", {
              type: "button",
              className: "wide accent",
              onClick: () => go(4),
              children: [G("Sonraki: Ses klonu güvenliği|Next: Voice clone safety"), W.jsx(F, {})]
            })
        ]
      })
    ]
  });
}

function sndCloneTab({ s, u }) {
  let SND = window.__KODERA_SND__;
  let [caseIdx, setCaseIdx] = x.useState(0);
  let [verdicts, setVerdicts] = x.useState({});
  let [pulse, setPulse] = x.useState(1);
  let [expanded, setExpanded] = x.useState(!1);

  let cur = SND.VOICE_CLONE_CASES[caseIdx];
  let correctCount = SND.VOICE_CLONE_CASES.filter(c => verdicts[c.id] === c.isClone).length;
  let nextCloneCase = SND.VOICE_CLONE_CASES.find(c => verdicts[c.id] !== c.isClone);
  typeof k9UseLive === "function" && k9UseLive("sound", 4, {
    solvedCount: correctCount,
    curSolved: verdicts[cur.id] === cur.isClone,
    nextLabel: nextCloneCase ? nextCloneCase.title : ""
  });

  function vote(isCloneGuess) {
    let next = { ...verdicts, [cur.id]: isCloneGuess };
    setVerdicts(next);
    setPulse(p => p + 1);
    SND.playTone(cur.isClone ? 210 : 340, 0.25, cur.isClone ? "sawtooth" : "triangle");
    k9Check(s, 4, isCloneGuess === cur.isClone);
    let okCnt = SND.VOICE_CLONE_CASES.filter(c => next[c.id] === c.isClone).length;
    if (okCnt === SND.VOICE_CLONE_CASES.length) {
      u({ clonesSolved: !0 }, "sndClone", 4, "3/3");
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
            children: SND.VOICE_CLONE_CASES.map((c, idx) =>
              W.jsx(
                "button",
                {
                  type: "button",
                  className: caseIdx === idx ? "activeTab" : "",
                  onClick: () => {
                    setCaseIdx(idx);
                    setPulse(p => p + 1);
                  },
                  children: G(c.title) + (verdicts[c.id] === c.isClone ? " ✓" : "")
                },
                c.id
              )
            )
          }),
          W.jsx(snd3DStage, {
            spectrum: cur.spectrum,
            pulseId: pulse,
            expanded: expanded,
            onToggleExpand: () => setExpanded(v => !v),
            badgeText: G("Çözülen|Solved") + ": " + correctCount + "/3",
            storyText: verdicts[cur.id] !== undefined
              ? cur.clue
              : "Nefes boşlukları ve ritim ipuçlarına birlikte bak; tek bir ipucunun kesin kanıt olmadığını unutma.|Check both breath pauses and rhythm clues together; remember a single clue is never definitive proof."
          }),
          W.jsxs("div", {
            className: "sndRhythmBox",
            children: [
              W.jsxs("div", {
                className: "sndRhythmHead",
                children: [
                  W.jsx("small", { children: G("Nefes & ritim izi (görsel)|Breath & rhythm trace (visual)") }),
                  W.jsx("span", { children: G(cur.breathTag) + " · " + G(cur.rhythmTag) })
                ]
              }),
              W.jsx("div", {
                className: "sndRhythmBars",
                "aria-label": G("Nefes ve ritim çubukları|Breath and rhythm bars"),
                children: (cur.rhythmBars || []).map((v, i) =>
                  W.jsx(
                    "span",
                    {
                      className: "sndRhythmBar" + (v < 0.2 ? " isBreath" : ""),
                      style: { height: Math.max(10, Math.round(v * 100)) + "%" },
                      title: v < 0.2 ? G("Nefes boşluğu|Breath gap") : G("Konuşma vurgusu|Speech beat")
                    },
                    i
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
          W.jsx("h3", { children: G(cur.title) }),
          W.jsxs("div", {
            className: "sndClueList",
            children: [
              W.jsxs("div", {
                className: "sndClueCard",
                children: [
                  W.jsxs("div", {
                    className: "sndClueHead",
                    children: [
                      W.jsx("b", { children: G("Nefes ipucu|Breath clue") }),
                      W.jsx("span", { className: "sndClueBadge " + (cur.breathGap > 50 ? "ok" : "warn"), children: G(cur.breathTag) + " · %" + cur.breathGap })
                    ]
                  }),
                  W.jsx("small", { children: G(cur.breathCue) })
                ]
              }),
              W.jsxs("div", {
                className: "sndClueCard",
                children: [
                  W.jsxs("div", {
                    className: "sndClueHead",
                    children: [
                      W.jsx("b", { children: G("Ritim ipucu|Rhythm clue") }),
                      W.jsx("span", { className: "sndClueBadge " + (cur.pitchVar > 50 ? "ok" : "warn"), children: G(cur.rhythmTag) + " · %" + cur.pitchVar })
                    ]
                  }),
                  W.jsx("small", { children: G(cur.rhythmCue) })
                ]
              })
            ]
          }),
          W.jsx(q, {
            type: "warn",
            children: G(
              "Tek bir ipucu kesin kanıt değildir: Gerçek bir insan da heyecanlıyken az nefesli konuşabilir, gelişmiş bir yapay ses de nefes taklit edebilir. Şüpheli aramada telefonu kapatıp kişiyi bilinen numarasından geri ara.|A single clue is not definitive proof: A real person can speak rapidly when stressed, and modern AI voices can imitate breaths. For suspicious calls, hang up and call back on a known number."
            )
          }),
          W.jsxs("div", {
            className: "line wrapLine",
            "data-k9-group": "snd-clone-vote",
            children: [
              W.jsx("button", { type: "button", className: verdicts[cur.id] === !1 ? "accent" : "", onClick: () => vote(!1), children: G("Gerçek İnsan Sesi|Real Human Voice") }),
              W.jsx("button", { type: "button", className: verdicts[cur.id] === !0 ? "accent" : "", onClick: () => vote(!0), children: G("AI Ses Klonu (Sahte!)|AI Voice Clone (Fake!)") })
            ]
          }),
          W.jsx("small", {
            className: "sndSourceNote",
            children: G(
              "Not: Buradaki doğru yanıt yalnızca bu örnek kaydın bilinen kaynağı için geçerlidir.|Note: The answer key here applies only to this sample clip’s known source."
            )
          }),
          verdicts[cur.id] !== undefined &&
            W.jsx(q, {
              type: verdicts[cur.id] === cur.isClone ? "good" : "warn",
              children: G(cur.clue)
            })
        ]
      })
    ]
  });
}

function sndDuelTab({ s, u }) {
  let SND = window.__KODERA_SND__;
  let [duelRes, setDuelRes] = x.useState(null);
  let [selectedClip, setSelectedClip] = x.useState(0);
  let [ans, setAns] = x.useState(-1);
  let [pulse, setPulse] = x.useState(1);
  typeof k9UseLive === "function" && k9UseLive("sound", 5, {
    ran: !!duelRes,
    quietAcc: duelRes ? duelRes.quiet.testAcc : null,
    noisyAcc: duelRes ? duelRes.noisy.testAcc : null
  });

  let cleanSpec = duelRes
    ? duelRes.quiet.items[selectedClip].spec
    : SND.applyAcousticNoise(SND.TEST_UTTERANCES[selectedClip].pattern, 0.06, selectedClip + 11);
  let noisySpec = duelRes
    ? duelRes.noisy.items[selectedClip].spec
    : SND.applyAcousticNoise(SND.TEST_UTTERANCES[selectedClip].pattern, 0.58, selectedClip + 11);

  let changedCount = duelRes
    ? duelRes.quiet.items.filter((qi, idx) => qi.predicted !== duelRes.noisy.items[idx].predicted).length
    : 0;

  function runDuel() {
    let allIds = ["basla", "dur", "zipla"];
    let quiet = SND.evaluateCommandBatch(SND.TEST_UTTERANCES, allIds, 0.06);
    let noisy = SND.evaluateCommandBatch(SND.TEST_UTTERANCES, allIds, 0.58);
    let firstChanged = quiet.items.findIndex((qi, idx) => qi.predicted !== noisy.items[idx].predicted);
    setDuelRes({ quiet: quiet, noisy: noisy });
    if (firstChanged >= 0) setSelectedClip(firstChanged);
    setPulse(p => p + 1);
    SND.playTone(SND.TEST_UTTERANCES[firstChanged >= 0 ? firstChanged : 0].freq, 0.25, "triangle");
    u({ duelDone: !0 }, "sndDuel", null, "quiet %" + quiet.testAcc + " vs noisy %" + noisy.testAcc);
  }

  function pickClip(idx) {
    setSelectedClip(idx);
    setPulse(p => p + 1);
    SND.playTone(SND.TEST_UTTERANCES[idx].freq, 0.22, "sine");
  }

  return W.jsxs("div", {
    className: "socFlow",
    children: [
      W.jsxs("div", {
        className: "panel line spread wrapLine",
        children: [
          W.jsxs("div", {
            className: "sndDuelLead",
            children: [
              W.jsx("h3", { children: G("Gürültü komutu değiştirir mi?|Does noise change the command?") }),
              W.jsx("small", { children: G("Aynı 6 test kaydı sessiz ve gürültülü ortamda yan yana eşleştirilir.|The same 6 test clips are matched side by side in quiet and noisy rooms.") })
            ]
          }),
          W.jsxs("button", { type: "button", className: "accent", onClick: runDuel, children: [W.jsx(ba, {}), G("İki ortamı karşılaştır|Compare both")] })
        ]
      }),
      W.jsxs("div", {
        className: "two",
        children: [
          W.jsxs("section", {
            className: "panel socFlow",
            children: [
              W.jsxs("div", {
                className: "line spread",
                children: [
                  W.jsx("h3", { children: G("A · Sessiz Oda (%6 gürültü)|A · Quiet Room (6% noise)") }),
                  W.jsx("span", { className: "tag good", children: duelRes ? duelRes.quiet.correct + "/6 (%" + duelRes.quiet.testAcc + ")" : G("Hazır|Ready") })
                ]
              }),
              W.jsx(snd3DStage, {
                spectrum: cleanSpec,
                pulseId: pulse,
                compact: !0,
                badgeText:
                  "#" +
                  (selectedClip + 1) +
                  " · " +
                  (duelRes ? G(sndCmdLabel(SND, duelRes.quiet.items[selectedClip].predicted)) : G("Sessiz|Quiet"))
              })
            ]
          }),
          W.jsxs("section", {
            className: "panel socFlow",
            children: [
              W.jsxs("div", {
                className: "line spread",
                children: [
                  W.jsx("h3", { children: G("B · Gürültülü Sınıf (%58 gürültü)|B · Noisy Class (58% noise)") }),
                  W.jsx("span", { className: "tag warn", children: duelRes ? duelRes.noisy.correct + "/6 (%" + duelRes.noisy.testAcc + ")" : G("Hazır|Ready") })
                ]
              }),
              W.jsx(snd3DStage, {
                spectrum: noisySpec,
                pulseId: pulse,
                compact: !0,
                badgeText:
                  "#" +
                  (selectedClip + 1) +
                  " · " +
                  (duelRes ? G(sndCmdLabel(SND, duelRes.noisy.items[selectedClip].predicted)) : G("Gürültülü|Noisy"))
              })
            ]
          })
        ]
      }),
      duelRes &&
        W.jsxs("section", {
          className: "panel socFlow",
          children: [
            W.jsxs("div", {
              className: "line spread wrapLine",
              children: [
                W.jsx("h3", { children: G("Aynı 6 kaydın eşleştirmesi|Matching the same 6 clips") }),
                W.jsx("span", {
                  className: "tag warn",
                  children: G(changedCount + "/6 komut gürültüde değişti|" + changedCount + "/6 commands changed in noise")
                })
              ]
            }),
            W.jsxs("div", {
              className: "sndDuelTable",
              role: "table",
              "aria-label": G("Sessiz ve gürültülü 6 kayıt karşılaştırması|Quiet vs noisy 6-clip comparison"),
              children: [
                W.jsxs("div", {
                  className: "sndDuelRow sndMatchHead",
                  role: "row",
                  children: [
                    W.jsx("span", { role: "columnheader", children: G("Kayıt|Clip") }),
                    W.jsx("span", { role: "columnheader", children: G("Beklenen|Expected") }),
                    W.jsx("span", { role: "columnheader", children: G("Sessiz|Quiet") }),
                    W.jsx("span", { role: "columnheader", children: G("Gürültülü|Noisy") }),
                    W.jsx("span", { role: "columnheader", children: G("Durum|Status") })
                  ]
                }),
                duelRes.quiet.items.map((qi, idx) => {
                  let ni = duelRes.noisy.items[idx];
                  let changed = qi.predicted !== ni.predicted;
                  return W.jsxs(
                    "button",
                    {
                      type: "button",
                      role: "row",
                      className: "sndDuelRow " + (selectedClip === idx ? "isSelected " : "") + (changed ? "isChanged" : "isSame"),
                      "data-changed": changed ? "true" : "false",
                      onClick: () => pickClip(idx),
                      children: [
                        W.jsx("span", { role: "cell", children: "#" + (idx + 1) }),
                        W.jsx("span", { role: "cell", children: G(sndCmdLabel(SND, qi.expected)) }),
                        W.jsx("span", { role: "cell", children: G(sndCmdLabel(SND, qi.predicted)) + " (%" + qi.conf + ")" }),
                        W.jsx("span", { role: "cell", children: G(sndCmdLabel(SND, ni.predicted)) + " (%" + ni.conf + ")" }),
                        W.jsx("strong", { role: "cell", children: changed ? G("Değişti|Changed") : G("Aynı|Same") })
                      ]
                    },
                    qi.id
                  );
                })
              ]
            }),
            W.jsx("h3", { children: G("Karşılaştırma sorusu|Comparison question") }),
            W.jsx("p", {
              children: G(
                "Gürültülü sınıfta " +
                  changedCount +
                  "/6 komut değişip doğruluk %" +
                  duelRes.quiet.testAcc +
                  "'ten %" +
                  duelRes.noisy.testAcc +
                  "'e neden düştü?|Why did " +
                  changedCount +
                  "/6 commands change and accuracy drop from " +
                  duelRes.quiet.testAcc +
                  "% to " +
                  duelRes.noisy.testAcc +
                  "% in the noisy room?"
              )
            }),
            W.jsx("div", {
              className: "line wrapLine",
              "data-k9-group": "snd-duel-quiz",
              children: [
                "Gürültülü ortam eğitimdeki bütün komut şablonlarını sildiği için|Because noise erased all learned command prototypes",
                "Arka plan uğultusu ve cızırtı diğer frekansları doldurup komut desenini bozduğu için|Because background noise filled other bands and distorted the command pattern",
                "Yüksek ses ortamında modelin yalnızca bas komutları dinlediği için|Because high volume forced the model to listen only to bass"
              ].map((lbl, idx) =>
                W.jsx(
                  "button",
                  {
                    type: "button",
                    className: ans === idx ? (idx === 1 ? "accent" : "activeTab") : "",
                    onClick: () => {
                      setAns(idx);
                      k9Check(s, 5, idx === 1);
                      if (idx === 1) u({ duelDone: !0 }, "sndDuel", 5, "correct");
                    },
                    children: G(lbl)
                  },
                  idx
                )
              )
            }),
            ans >= 0 &&
              W.jsx(q, {
                type: ans === 1 ? "good" : "warn",
                children:
                  ans === 1
                    ? G(
                        "Doğru! Arka plan gürültüsü diğer frekans sütunlarını da yükseltip komutun frekans dağılımını bozar.|Correct! Background noise lifts extra frequency columns and distorts the command’s frequency distribution."
                      )
                    : G(
                        "Değişen satırlara tıklayıp iki grafiği yan yana karşılaştır: B’de gürültü enerjisi diğer bantlara dolup komut şeklini değiştiriyor.|Click a changed row to compare both charts side by side: noise energy in B floods extra bands and alters the command shape."
                      )
              })
          ]
        })
    ]
  });
}

function sndScene({ s: e, u: t, k: n, go: r, openJournal: i }) {
  let SND = window.__KODERA_SND__;
  let [muted, setMutedState] = x.useState(() => (SND && SND.isMuted ? SND.isMuted() : !1));

  x.useEffect(() => () => {
    window.__KODERA_SND__?.stopAudio?.(true);
  }, []);

  x.useEffect(() => () => {
    window.__KODERA_SND__?.stopAudio?.();
  }, [n]);

  function toggleMute() {
    let next = !muted;
    SND && SND.setMuted && SND.setMuted(next);
    setMutedState(next);
  }

  let Tab = [sndWaveTab, sndCommandTab, sndDenoiseTab, sndComposeTab, sndCloneTab, sndDuelTab][n] || sndWaveTab;
  let icons = [al, tl, hs, hn, ss, vr];
  return W.jsxs("div", {
    className: "social socFlow rlLab nnLab sndLab",
    children: [
      W.jsx("div", {
        className: "modeNav socialModes",
        role: "group",
        "aria-label": G("Ses yapay zekâsı deneyleri|Audio AI experiments"),
        children: af[7].map((lbl, idx) => {
          let Icon = icons[idx] || al;
          return W.jsxs(
            "button",
            {
              type: "button",
              "aria-pressed": idx === n,
              onClick: () => r(idx),
              children: [W.jsx(Icon, {}), G(lbl), gf(e, idx) && W.jsx(H, { className: "markOk" })]
            },
            idx
          );
        })
      }),
      W.jsxs("div", {
        className: "sndAudioBar",
        children: [
          W.jsxs("button", {
            type: "button",
            className: "sndMuteBtn" + (muted ? " isMuted" : ""),
            "aria-pressed": muted,
            onClick: toggleMute,
            children: [W.jsx(tl, {}), G(muted ? "Ses kapalı (Görsel mod)|Sound off (Visual mode)" : "Ses açık · Kapat|Sound on · Mute")]
          }),
          W.jsx("small", {
            children: G(
              muted
                ? "Ses kapalıyken tüm adımları frekans dağılımı ve görsel göstergelerle tamamlayabilirsin.|With sound off, you can complete every step using the frequency distribution and visual indicators."
                : "Sesleri hem dinleyerek hem frekans dağılımında görerek karşılaştır.|Compare sounds both by listening and by watching the frequency distribution."
            )
          })
        ]
      }),
      W.jsx(Tab, { s: e, u: t, go: r }, n),
      W.jsxs("div", {
        className: "line panel socialFooter",
        children: [
          W.jsx("span", { className: "socLogo", children: W.jsx(hn, {}) }),
          W.jsx("small", { className: "growFlex", children: G("Gerçek Web Audio sentezi, frekans dağılımı ve Markov bestecisi çevrim dışı çalışır.|Real Web Audio synthesis, frequency distribution and Markov composer run offline.") }),
          W.jsxs("button", { type: "button", onClick: i, children: [W.jsx(z, {}), G("Gözlem yaz|Record an observation")] }),
          gf(e, n) && n < 5 && W.jsxs("button", { type: "button", className: "accent", onClick: () => r(n + 1), children: [G(af[7][n + 1]), W.jsx(F, {})] })
        ]
      })
    ]
  });
}
