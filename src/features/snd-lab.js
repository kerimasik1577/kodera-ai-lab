/*
 * Kodera AI Lab — Lab 8 UI: Ses Dalgası & Müzik AI (3D Audio AI & Markov Composer)
 * 6 kid-friendly interactive 3D WebGL tabs:
 *   0: Ses dağı (wave)          — Play Bass/Piano/Flute/Bird + live 3D Spectrogram Mountain
 *   1: Komut tanı (command)     — Train 3 voice commands ("Başla!", "Dur!", "Zıpla!") & test
 *   2: Gürültü filtresi (denoise) — 3D Band-Pass Frequency Filter slider (reach 90%+ clarity)
 *   3: AI besteci (compose)     — Click musical notes -> train Markov Chain -> compose new tune!
 *   4: Ses klonu (clone)        — Real human vs AI voice-clone scam acoustic detector
 *   5: Akort düellosu (duel)    — Side-by-side 3D Quiet Room vs Noisy Classroom comparison
 */

function sndWaveTab({ s, u, go }) {
  let SND = window.__KODERA_SND__;
  let [instIdx, setInstIdx] = x.useState(0);
  let [playedSet, setPlayedSet] = x.useState(() => new Set());
  let [obsPick, setObsPick] = x.useState(null);
  let [pulse, setPulse] = x.useState(1);
  let [expanded, setExpanded] = x.useState(!1);

  let inst = SND.INSTRUMENTS[instIdx];
  let spec = SND.makeBandSpectrum(inst.centerBand, inst.harmonic, 0, 0, 11, pulse);
  let nextInst = SND.INSTRUMENTS.find((_, idx) => !playedSet.has(idx));
  typeof k9UseLive === "function" && k9UseLive("sound", 0, {
    playedCount: playedSet.size,
    nextInst: nextInst ? nextInst.name : ""
  });

  function playInst(idx) {
    let it = SND.INSTRUMENTS[idx];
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
    k9Check(s, 0, ok, ok ? "" : "Bas Davul’da soldaki, Flüt veya Kuş sesinde sağdaki sütunlara bak: hangi sesler sağ tarafı yükseltti?|Compare Bass Drum on the left with Flute or Bird on the right: which pitches lift the right-side bars?");
    if (ok) u({ played: Math.max(s.played || 0, playedSet.size), waveChecked: !0 }, "sndWaveCheck", 0, "high-right");
  }

  let obsChoices = [
    "İnce (tiz) sesler — ör. Flüt veya Kuş|High-pitched sounds — e.g. Flute or Bird",
    "Kalın (pes) sesler — ör. Bas Davul|Low-pitched sounds — e.g. Bass Drum",
    "Tüm enstrümanlar hep aynı sütunu yükseltti|Every instrument lifted the exact same bar"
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
            expanded: expanded,
            onToggleExpand: () => setExpanded(v => !v),
            badgeText: G(inst.name) + " · " + inst.freq + " Hz",
            storyText: inst.desc
          }),
          W.jsx("div", {
            className: "line wrapLine",
            children: SND.INSTRUMENTS.map((it, idx) =>
              W.jsxs(
                "button",
                {
                  type: "button",
                  className: instIdx === idx ? "accent" : "",
                  onClick: () => playInst(idx),
                  children: [W.jsx(hn, {}), G(it.name)]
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
          W.jsx("h3", { children: G("Ses nasıl 3B sayıya dönüşür?|How sound becomes 3D numbers") }),
          W.jsx("p", {
            children: G(
              "Mikrofon havadaki titreşimleri 12 farklı frekans bandına (spektrogram) böler. Farklı enstrümanları çalıp hangi tarafın yükseldiğini karşılaştır!|A microphone splits air vibrations into 12 frequency bands. Play different instruments and compare which side rises!"
            )
          }),
          W.jsxs("div", {
            className: "rlStatsRow",
            children: [
              W.jsxs("div", {
                className: "rlStatCard",
                children: [
                  W.jsx("small", { children: G("Aktif frekans|Active pitch") }),
                  W.jsx("strong", { children: inst.freq + " Hz" }),
                  W.jsx("span", { children: inst.freq < 220 ? G("Kalın (Pes)|Low pitch") : inst.freq > 480 ? G("İnce (Tiz)|High pitch") : G("Orta ton|Mid tone") })
                ]
              }),
              W.jsxs("div", {
                className: "rlStatCard",
                children: [
                  W.jsx("small", { children: G("Denenen sesler|Sounds explored") }),
                  W.jsx("strong", { children: playedSet.size + " / 4" }),
                  W.jsx("span", { children: playedSet.size >= 3 ? G("Gözlemini doğrula|Verify observation") : G("En az 3 çal|Play at least 3") })
                ]
              })
            ]
          }),
          (playedSet.size >= 3 || gf(s, 0)) &&
            W.jsxs("div", {
              className: "socFlow",
              "data-k9-group": "snd-wave-obs",
              children: [
                W.jsx("b", { children: G("Gözlem kontrolü: Grafiğin SAĞ tarafındaki çubukları hangi sesler daha çok yükseltti?|Observation check: Which sounds lifted the RIGHT-side bars most?") }),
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
                        ? "Doğru gözlem! Sol bantlar kalın (pes), sağ bantlar ince (tiz) frekansları gösterir.|Great observation! Left bands show low bass frequencies and right bands show high treble frequencies."
                        : "Bas Davul ile Flüt veya Kuş sesini peş peşe çalıp sütunların sağa mı sola mı kaydığına tekrar bak.|Play Bass Drum and Flute or Bird back to back and notice which side lifts."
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
    let solved = trained.length >= 3 && evalRes.testAcc >= 80;
    if(nextNoisePct===undefined)k9Check(s,1,solved,
      trained.length<3?'Üç komutu da öğretmeden test yaptın. Eksik komut düğmelerine bak.|Some commands are still missing. Train all three before testing.':'',
      trained.length<3?'@.k8controls button.wide:not(.activeTab)':'@input[type=range]');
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
                ? "Önce sağ panelden 3 komutu da öğret! Eğitim örnekleri ile test kayıtları birbirinden farklıdır.|First train all 3 commands on the right! Training prototypes and test clips are kept strictly separate."
                : !batch
                ? "3 komut hazır! Şimdi '6 Yeni Test Kaydını Sına' düğmesine basıp modelin eğitimde görmediği seslerde kaç doğru yaptığını ölç!|All 3 commands trained! Click 'Evaluate 6 Unseen Clips' to measure accuracy on recordings never seen in training!"
                : "Test doğruluğu %" + batch.testAcc + " (" + batch.correct + "/" + batch.total + ") · Ortalama güven %" + batch.avgConf + "! Gürültüyü artırınca test doğruluğu nasıl değişiyor incele.|Test accuracy " + batch.testAcc + "% (" + batch.correct + "/" + batch.total + ") · Avg confidence " + batch.avgConf + "%! Try sliding background noise to watch accuracy respond."
          }),
          W.jsxs("div", {
            className: "line wrapLine",
            children: [
              W.jsx("b", { children: G("Yeni test kaydını dinle:|Inspect unseen clip:") }),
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
          W.jsx("h3", { children: G("1. Asistana 3 komutu öğret (Eğitim)|1. Train 3 commands (Training)") }),
          W.jsx("div", {
            className: "socFlow",
            children: SND.COMMANDS.map(c => {
              let has = trained.indexOf(c.id) !== -1;
              return W.jsxs(
                "button",
                {
                  type: "button",
                  className: "wide " + (has ? "activeTab" : ""),
                  onClick: () => trainCmd(c.id, c.freq),
                  children: [has ? W.jsx(H, {}) : W.jsx(Sa, {}), G(c.label) + " · " + G(c.hint)]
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
            children: G("Gizlilik: Mikrofon gerekmez, kişisel ses kaydı toplanmaz; tüm testler tarayıcı içi sentetik ses varyasyonlarıyla çalışır.|Privacy: No microphone or personal voice recording needed; all tests run on synthetic in-browser variations.")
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
                        W.jsx("span", { children: batch.testAcc >= 80 && trained.length >= 3 ? G("Hedef %80+ tamam!|80%+ target met!") : G("Hedef: %80+ (3 komut)|Goal: 80%+ (3 cmds)") })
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
                W.jsx(q, {
                  type: trained.length >= 3 && batch.testAcc >= 80 ? "good" : "warn",
                  children:
                    trained.length < 3
                      ? G("Tüm 3 komutu öğretmeden bazı yeni kayıtlar tanınamaz! Eksik komutları yukarıdan öğret.|Teach all 3 commands above so unseen clips for every class can be recognized.")
                      : batch.testAcc >= 80
                      ? G("Harika! Eğitimde görmediği 6 farklı varyasyonda %" + batch.testAcc + " doğruluk aldın! Şimdi gürültüyü artırıp güven ve doğruluğun nasıl ayrıştığını da dene.|Great! Scored " + batch.testAcc + "% on 6 unseen variations! Try raising noise to watch confidence vs accuracy shift.")
                      : G("Yüksek ortam gürültüsü (%" + noisePct + ") test doğruluğunu %" + batch.testAcc + "'e düşürdü! Daha temiz bir ortamla tekrar dene.|High background noise (" + noisePct + "%) lowered unseen accuracy to " + batch.testAcc + "%! Lower noise and retest.")
                }),
                activeItem &&
                  W.jsx("div", {
                    className: "nnDeltaList",
                    children: [
                      W.jsxs("small", { children: [G(activeItem.label), " → ", G(SND.COMMANDS.find(c => c.id === activeItem.predicted)?.label || activeItem.predicted), " (%", activeItem.conf, ")"] }),
                      ...activeItem.scores.map(sc =>
                        W.jsxs("div", { className: "nnDeltaRow", children: [W.jsx("span", { children: G(sc.label) }), W.jsx("b", { className: "pos", children: "%" + sc.conf })] }, sc.id)
                      )
                    ]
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
  let [pulse, setPulse] = x.useState(1);
  let [expanded, setExpanded] = x.useState(!1);

  let evalD = SND.evaluateDenoise(lowCut, highCut);
  let spec = SND.makeBandSpectrum(5.5, 0.45, 0.85, lowCut, highCut, pulse);
  typeof k9UseLive === "function" && k9UseLive("sound", 2, {
    lowCut: lowCut,
    highCut: highCut,
    clarity: evalD.clarity,
    solved: evalD.solved
  });

  function updateFilter(lo, hi) {
    let nLo = Math.min(lo, hi);
    let nHi = Math.max(lo, hi);
    setLowCut(nLo);
    setHighCut(nHi);
    setPulse(p => p + 1);
    let ev = SND.evaluateDenoise(nLo, nHi);
    if (ev.solved) {
      u({ clarity: ev.clarity }, "sndDenoise", 2, "%" + ev.clarity);
    }
  }

  return W.jsxs("div", {
    className: "nnMainGrid" + (expanded ? " expanded" : ""),
    children: [
      W.jsxs("section", {
        className: "panel socFlow",
        children: [
          W.jsx(snd3DStage, {
            spectrum: spec,
            lowCut: lowCut,
            highCut: highCut,
            showFilter: !0,
            pulseId: pulse,
            expanded: expanded,
            onToggleExpand: () => setExpanded(v => !v),
            badgeText: G("Netlik|Clarity") + ": %" + evalD.clarity,
            storyText: evalD.solved
              ? "Tertemiz! Yeşil 3B filtre perdeleri sol uğultuyu ve sağ cızırtıyı kesip ortadaki melodiyi kurtardı!|Crystal clear! The green 3D filter curtains sliced off rumble & hiss while preserving the melody!"
              : "En soldaki (0–2) rüzgâr uğultusu ve en sağdaki (9–11) cızırtı! Yeşil 3B filtre perdelerini ortaya yaklaştır!|Bands 0–2 are wind rumble and 9–11 are static hiss! Bring the green 3D filter curtains inward!"
          })
        ]
      }),
      W.jsxs("aside", {
        className: "panel socFlow",
        children: [
          W.jsx("h3", { children: G("3B Gürültü Filtresi (Band-Pass)|3D Noise Filter") }),
          W.jsx(bd, {
            label: "Sol Kesim (Uğultuyu kes)|Low Cut (Cut rumble)",
            value: lowCut,
            min: 0,
            max: 7,
            step: 1,
            format: v => G("Bant|Band") + " " + v,
            set: v => updateFilter(v, highCut)
          }),
          W.jsx(bd, {
            label: "Sağ Kesim (Cızırtıyı kes)|High Cut (Cut hiss)",
            value: highCut,
            min: 4,
            max: 11,
            step: 1,
            format: v => G("Bant|Band") + " " + v,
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
                  W.jsx("span", { children: G("Orta bantlar 3–8|Mid bands 3–8") })
                ]
              }),
              W.jsxs("div", {
                className: "rlStatCard",
                children: [
                  W.jsx("small", { children: G("Ses netliği|Audio clarity") }),
                  W.jsx("strong", { children: "%" + evalD.clarity }),
                  W.jsx("span", { children: evalD.solved ? G("Hedef %90+ tamam!|90%+ solved!") : G("Hedef: %90+|Goal: 90%+") })
                ]
              })
            ]
          }),
          evalD.solved &&
            W.jsx(q, {
              type: "good",
              children: G("Harika! Gürültü engelleyici kulaklıkların mantığını 3B olarak uyguladın!|Awesome! You applied the principle behind noise-cancelling headphones in 3D!")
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
  let [pulse, setPulse] = x.useState(1);
  let [expanded, setExpanded] = x.useState(!1);

  let spec = SND.makeBandSpectrum(activeNote.band, 0.5, 0, 0, 11, pulse);
  let distinctCount = new Set(userNotes).size;
  let canCompose = userNotes.length >= 6 && distinctCount >= 2;
  typeof k9UseLive === "function" && k9UseLive("sound", 3, {
    noteCount: userNotes.length,
    distinctCount: distinctCount,
    canCompose: canCompose,
    composed: aiMelody.length > 0
  });

  function addNote(note) {
    setActiveNote(note);
    setPulse(p => p + 1);
    SND.playTone(note.freq, 0.24, "triangle");
    setUserNotes(prev => [...prev.slice(-15), note.id]);
  }

  function runCompose() {
    if (!canCompose) return;
    let matrix = SND.trainMarkov(userNotes);
    let created = SND.composeMarkov(matrix, userNotes[0], 8, 50 + userNotes.length * 13);
    setAiMelody(created);
    created.forEach((id, idx) => {
      let nObj = SND.NOTES.find(n => n.id === id) || SND.NOTES[0];
      setTimeout(() => {
        setActiveNote(nObj);
        setPulse(p => p + 1);
        SND.playTone(nObj.freq, 0.22, "triangle");
      }, idx * 240);
    });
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
      topPairs.push({ label: fn + " → " + tn, pct: Math.round((row[toId] / tot) * 100), cnt: row[toId] });
    });
  });
  topPairs.sort((a, b) => b.cnt - a.cnt);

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
            badgeText: G("Nota|Note") + ": " + activeNote.name + " · " + userNotes.length + " " + G("örnek|notes"),
            storyText: aiMelody.length
              ? "AI Besteci senin nota geçiş olasılıklarını (Markov Zinciri) öğrenip 8 notalık melodi üretti! (Duygu değil istatistiksel geçiş olasılıkları kullanılır.)|The AI Composer learned your note transition probabilities (Markov Chain) and generated an 8-note tune!"
              : "En az 2 farklı notadan toplam 6+ notalık örnek gir, sonra 'AI Bestelesin!'e tıkla!|Click at least 6 notes (using 2+ distinct notes) to teach transitions, then press 'Let AI Compose!'!"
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
                children: [W.jsx(ys, {}), G("AI Bestelesin! (Markov)|Let AI Compose!")]
              }),
              W.jsx("button", {
                type: "button",
                onClick: () => { setUserNotes([]); setAiMelody([]); },
                children: G("Temizle|Clear")
              })
            ]
          })
        ]
      }),
      W.jsxs("aside", {
        className: "panel socFlow",
        children: [
          W.jsx("h3", { children: G("AI Bestecinin Öğrendiği Geçişler|Learned Note Transitions") }),
          W.jsxs("div", {
            className: "nnFormulaBox",
            children: [
              W.jsx("small", { children: G("Senin eğitim notaların (" + userNotes.length + "/6+, " + distinctCount + " farklı)|Your training notes (" + userNotes.length + "/6+, " + distinctCount + " unique)") }),
              W.jsx("code", { children: userNotes.map(id => SND.NOTES.find(n => n.id === id)?.name || id).join(" · ") || "—" })
            ]
          }),
          topPairs.length > 0 &&
            W.jsx("div", {
              className: "nnDeltaList",
              children: topPairs.slice(0, 4).map((p, idx) =>
                W.jsxs("div", { className: "nnDeltaRow", children: [W.jsx("span", { children: p.label }), W.jsx("b", { className: "pos", children: "%" + p.pct })] }, idx)
              )
            }),
          aiMelody.length > 0 &&
            W.jsx(q, {
              type: "good",
              children: G("AI'nın yeni bestesi: |AI’s new melody: ") + aiMelody.map(id => SND.NOTES.find(n => n.id === id)?.name || id).join(" – ")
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
    k9Check(s,4,isCloneGuess===cur.isClone);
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
                  onClick: () => { setCaseIdx(idx); setPulse(p => p + 1); },
                  children: G(c.title)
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
            storyText: verdicts[cur.id] !== undefined ? cur.clue : "3B ses dağına, nefes boşluğuna ve ton canlılığına bak: Bu ses gerçek insan mı, AI ses klonu mu?|Check the 3D spectrum, breath pauses and pitch warmth: Real human or AI Voice Clone?"
          })
        ]
      }),
      W.jsxs("aside", {
        className: "panel socFlow",
        children: [
          W.jsx("h3", { children: G(cur.title) }),
          W.jsxs("div", {
            className: "rlStatsRow",
            children: [
              W.jsxs("div", { className: "rlStatCard", children: [W.jsx("small", { children: G("Ton canlılığı|Pitch life") }), W.jsx("strong", { children: "%" + cur.pitchVar }), W.jsx("span", { children: cur.pitchVar > 50 ? G("Doğal iniş-çıkış|Natural flow") : G("Mekanik düz!|Too flat!") })] }),
              W.jsxs("div", { className: "rlStatCard", children: [W.jsx("small", { children: G("Nefes boşluğu|Breath gaps") }), W.jsx("strong", { children: "%" + cur.breathGap }), W.jsx("span", { children: cur.breathGap > 50 ? G("Doğal nefes|Natural breath") : G("Nefessiz!|No breath!") })] })
            ]
          }),
          W.jsxs("div", {
            className: "line wrapLine",
            "data-k9-group": "snd-clone-vote",
            children: [
              W.jsx("button", { type: "button", className: verdicts[cur.id] === !1 ? "accent" : "", onClick: () => vote(!1), children: G("Gerçek İnsan Sesi|Real Human Voice") }),
              W.jsx("button", { type: "button", className: verdicts[cur.id] === !0 ? "accent" : "", onClick: () => vote(!0), children: G("AI Ses Klonu (Sahte!)|AI Voice Clone (Fake!)") })
            ]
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
  let [ans, setAns] = x.useState(-1);
  let [pulse, setPulse] = x.useState(1);
  typeof k9UseLive === "function" && k9UseLive("sound", 5, {
    ran: !!duelRes,
    quietAcc: duelRes ? duelRes.quiet.testAcc : null,
    noisyAcc: duelRes ? duelRes.noisy.testAcc : null
  });

  let cleanSpec = duelRes ? duelRes.quiet.items[2].spec : SND.TEST_UTTERANCES[2].pattern;
  let noisySpec = duelRes ? duelRes.noisy.items[2].spec : SND.applyAcousticNoise(SND.TEST_UTTERANCES[2].pattern, 0.58, 13);

  function runDuel() {
    let allIds = ["basla", "dur", "zipla"];
    let quiet = SND.evaluateCommandBatch(SND.TEST_UTTERANCES, allIds, 0.06);
    let noisy = SND.evaluateCommandBatch(SND.TEST_UTTERANCES, allIds, 0.58);
    setDuelRes({ quiet: quiet, noisy: noisy });
    setPulse(p => p + 1);
    SND.playTone(370, 0.25, "triangle");
    u({ duelDone: !0 }, "sndDuel", null, "quiet %" + quiet.testAcc + " vs noisy %" + noisy.testAcc);
  }

  return W.jsxs("div", {
    className: "socFlow",
    children: [
      W.jsxs("div", {
        className: "panel line spread wrapLine",
        children: [
          W.jsx("b", { children: G("Aynı 6 test kaydı, iki farklı ortamda canlı hesaplanır!|Same 6 unseen clips, computed live in two environments!") }),
          W.jsxs("button", { type: "button", className: "accent", onClick: runDuel, children: [W.jsx(ba, {}), G("İki ortamı 3B karşılaştır|Compare both in 3D")] })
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
                  W.jsx("h3", { children: G("A · Temiz Oda (%6 gürültü)|A · Quiet Room (6% noise)") }),
                  W.jsx("span", { className: "tag good", children: duelRes ? G("Doğruluk|Acc") + " %" + duelRes.quiet.testAcc + " · " + G("Güven|Conf") + " %" + duelRes.quiet.avgConf : G("Hazır|Ready") })
                ]
              }),
              W.jsx(snd3DStage, { spectrum: cleanSpec, pulseId: pulse, compact: !0, badgeText: G("Temiz|Quiet") + (duelRes ? " · " + duelRes.quiet.correct + "/6 (%" + duelRes.quiet.testAcc + ")" : "") })
            ]
          }),
          W.jsxs("section", {
            className: "panel socFlow",
            children: [
              W.jsxs("div", {
                className: "line spread",
                children: [
                  W.jsx("h3", { children: G("B · Gürültülü Sınıf (%58 gürültü)|B · Noisy Class (58% noise)") }),
                  W.jsx("span", { className: "tag warn", children: duelRes ? G("Doğruluk|Acc") + " %" + duelRes.noisy.testAcc + " · " + G("Güven|Conf") + " %" + duelRes.noisy.avgConf : G("Hazır|Ready") })
                ]
              }),
              W.jsx(snd3DStage, { spectrum: noisySpec, pulseId: pulse, compact: !0, badgeText: G("Gürültülü|Noisy") + (duelRes ? " · " + duelRes.noisy.correct + "/6 (%" + duelRes.noisy.testAcc + ")" : "") })
            ]
          })
        ]
      }),
      duelRes &&
        W.jsxs("section", {
          className: "panel socFlow",
          children: [
            W.jsx("h3", { children: G("Karşılaştırma sorusu|Comparison question") }),
            W.jsx("p", {
              children: G(
                "Gürültülü sınıfta test doğruluğu %" +
                  duelRes.quiet.testAcc +
                  "'ten %" +
                  duelRes.noisy.testAcc +
                  "'e, güven ise %" +
                  duelRes.quiet.avgConf +
                  "'ten %" +
                  duelRes.noisy.avgConf +
                  "'e neden düştü?|Why did unseen accuracy drop from " +
                  duelRes.quiet.testAcc +
                  "% to " +
                  duelRes.noisy.testAcc +
                  "% and confidence from " +
                  duelRes.quiet.avgConf +
                  "% to " +
                  duelRes.noisy.avgConf +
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
                      k9Check(s,5,idx===1);
                      if (idx === 1) u({ duelDone: !0 }, "sndDuel", 5, "correct");
                    },
                    children: G(lbl)
                  },
                  idx
                )
              )
            }),
            ans >= 0 && W.jsx(q, { type: ans === 1 ? "good" : "warn", children: ans === 1 ? G("Doğru! Arka plan gürültüsü diğer frekans sütunlarını da yükseltip komutun akustik parmak izini bulanıklaştırır.|Correct! Background noise lifts extra frequency columns and blurs the acoustic fingerprint.") : G("İki 3B dağın sütunlarına tekrar bak: B’de gürültü enerjisi dış ve orta bantlara dolup komut şeklini değiştiriyor.|Compare both 3D spectra again: noise energy in B floods extra bands and distorts the command shape.") })
          ]
        })
    ]
  });
}

function sndScene({ s: e, u: t, k: n, go: r, openJournal: i }) {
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
          return W.jsxs("button", { type: "button", "aria-pressed": idx === n, onClick: () => r(idx), children: [W.jsx(Icon, {}), G(lbl), gf(e, idx) && W.jsx(H, { className: "markOk" })] }, idx);
        })
      }),
      W.jsx(Tab, { s: e, u: t, go: r }, n),
      W.jsxs("div", {
        className: "line panel socialFooter",
        children: [
          W.jsx("span", { className: "socLogo", children: W.jsx(hn, {}) }),
          W.jsx("small", { className: "growFlex", children: G("Gerçek Web Audio sentezi, 12 bantlı 3B spektrogram ve Markov bestecisi çevrim dışı çalışır.|Real Web Audio synthesis, 12-band 3D spectrogram and Markov composer run offline.") }),
          W.jsxs("button", { type: "button", onClick: i, children: [W.jsx(z, {}), G("Gözlem yaz|Record an observation")] }),
          gf(e, n) && n < 5 && W.jsxs("button", { type: "button", className: "accent", onClick: () => r(n + 1), children: [G(af[7][n + 1]), W.jsx(F, {})] })
        ]
      })
    ]
  });
}
