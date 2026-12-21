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
  let [playedSet, setPlayedSet] = x.useState(() => new Set([0]));
  let [pulse, setPulse] = x.useState(1);
  let [expanded, setExpanded] = x.useState(!1);

  let inst = SND.INSTRUMENTS[instIdx];
  let spec = SND.makeBandSpectrum(inst.centerBand, inst.harmonic, 0, 0, 11, pulse);

  function playInst(idx) {
    let it = SND.INSTRUMENTS[idx];
    setInstIdx(idx);
    setPulse(p => p + 1);
    SND.playTone(it.freq, 0.34, it.wave);
    let next = new Set(playedSet);
    next.add(idx);
    setPlayedSet(next);
    let patch = { played: Math.max(s.played || 0, next.size) };
    if (next.size >= 3) patch.marks = { ...s.marks, 0: !0 };
    u(patch, "sndWave", null, it.id);
  }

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
              "Mikrofon havadaki titreşimleri 12 farklı frekans bandına (spektrogram) böler. Sol sütunlar kalın (pes) sesleri, sağ sütunlar ince (tiz) sesleri gösterir!|A microphone splits air vibrations into 12 frequency bands. Left columns show deep bass; right columns show high pitches!"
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
                  W.jsx("span", { children: playedSet.size >= 3 ? G("Görev tamam!|Mission done!") : G("En az 3 çal|Play at least 3") })
                ]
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
  let [testIdx, setTestIdx] = x.useState(0);
  let [result, setResult] = x.useState(null);
  let [pulse, setPulse] = x.useState(1);
  let [expanded, setExpanded] = x.useState(!1);

  let activeCmd = SND.COMMANDS[testIdx];
  let liveSpec = activeCmd.pattern;

  function trainCmd(id, freq) {
    SND.playTone(freq, 0.25, "triangle");
    setPulse(p => p + 1);
    if (trained.indexOf(id) === -1) {
      setTrained(prev => [...prev, id]);
    }
  }

  function runTest(idx) {
    let cmd = SND.COMMANDS[idx];
    setTestIdx(idx);
    setPulse(p => p + 1);
    SND.playTone(cmd.freq, 0.28, "sine");
    let res = SND.classifyCommand(cmd.pattern, trained, 0.05);
    let ok = res.bestId === cmd.id;
    setResult({ expected: cmd.id, res: res, ok: ok });
    if (trained.length >= 3 && ok) {
      u({ cmdAcc: res.bestConf, marks: { ...s.marks, 1: !0 } }, "sndCmd", null, cmd.id + " %" + res.bestConf);
    }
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
            badgeText: G("Öğretilen|Trained") + ": " + trained.length + "/3",
            storyText:
              trained.length < 3
                ? "Önce sağ panelden 3 komutun hepsini ('Başla!', 'Dur!', 'Zıpla!') sesli asistana öğret!|First teach all 3 commands ('Start!', 'Stop!', 'Jump!') on the right panel!"
                : "Harika! Şimdi aşağıdan bir test komutu söylet ve 3B frekans parmak izinin nasıl eşleştiğini gör!|Great! Now test a command below and watch its 3D frequency fingerprint match!"
          }),
          W.jsxs("div", {
            className: "line wrapLine",
            children: [
              W.jsx("b", { children: G("Komut sına:|Test command:") }),
              SND.COMMANDS.map((c, idx) =>
                W.jsxs(
                  "button",
                  {
                    type: "button",
                    className: testIdx === idx && result ? "accent" : "",
                    onClick: () => runTest(idx),
                    children: [W.jsx(tl, {}), G(c.label)]
                  },
                  c.id
                )
              )
            ]
          })
        ]
      }),
      W.jsxs("aside", {
        className: "panel socFlow",
        children: [
          W.jsx("h3", { children: G("1. Asistana 3 komutu öğret|1. Teach 3 commands") }),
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
          result &&
            W.jsxs("div", {
              className: "socFlow",
              children: [
                W.jsx(q, {
                  type: result.ok ? "good" : "warn",
                  children: result.ok
                    ? G("Doğru tanıdı! Asistan 3B parmak izini %", "Recognised! Confidence: ") + result.res.bestConf + G(" güvenle eşleştirdi.|% match.")
                    : G("Karıştırdı! Önce 3 komutu da yukarıdan öğretip tekrar dene.|Confused! Teach all 3 commands above first and retry.")
                }),
                W.jsx("div", {
                  className: "nnDeltaList",
                  children: result.res.scores.map(sc =>
                    W.jsxs("div", { className: "nnDeltaRow", children: [W.jsx("span", { children: G(sc.label) }), W.jsx("b", { className: "pos", children: "%" + sc.conf })] }, sc.id)
                  )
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

  function updateFilter(lo, hi) {
    let nLo = Math.min(lo, hi);
    let nHi = Math.max(lo, hi);
    setLowCut(nLo);
    setHighCut(nHi);
    setPulse(p => p + 1);
    let ev = SND.evaluateDenoise(nLo, nHi);
    if (ev.solved) {
      u({ clarity: ev.clarity, marks: { ...s.marks, 2: !0 } }, "sndDenoise", null, "%" + ev.clarity);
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

  function addNote(note) {
    setActiveNote(note);
    setPulse(p => p + 1);
    SND.playTone(note.freq, 0.24, "triangle");
    setUserNotes(prev => [...prev.slice(-15), note.id]);
  }

  function runCompose() {
    if (userNotes.length < 6) return;
    let matrix = SND.trainMarkov(userNotes);
    let created = SND.composeMarkov(matrix, userNotes[0], 8, 50 + userNotes.length * 13);
    setAiMelody(created);
    // Play first 4 notes gently spaced for audio delight
    created.forEach((id, idx) => {
      let nObj = SND.NOTES.find(n => n.id === id) || SND.NOTES[0];
      setTimeout(() => {
        setActiveNote(nObj);
        setPulse(p => p + 1);
        SND.playTone(nObj.freq, 0.22, "triangle");
      }, idx * 240);
    });
    u({ composed: (s.composed || 0) + 1, marks: { ...s.marks, 3: !0 } }, "sndCompose", null, created.join("-"));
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
              ? "AI Besteci senin nota geçiş olasılıklarını (Markov Zinciri) öğrenip yepyeni bir 8 notalık melodi üretti!|The AI Composer learned your note probabilities (Markov Chain) and composed a brand-new 8-note tune!"
              : "Aşağıdaki piyano notalarına basarak en az 6 notalık örnek ver, sonra 'AI Bestelesin!'e tıkla!|Click at least 6 piano notes below to teach your style, then press 'Let AI Compose!'!"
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
                disabled: userNotes.length < 6,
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
              W.jsx("small", { children: G("Senin eğitim notaların (" + userNotes.length + "/6+)|Your training notes (" + userNotes.length + "/6+)") }),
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

  function vote(isCloneGuess) {
    let next = { ...verdicts, [cur.id]: isCloneGuess };
    setVerdicts(next);
    setPulse(p => p + 1);
    SND.playTone(cur.isClone ? 210 : 340, 0.25, cur.isClone ? "sawtooth" : "triangle");
    let okCnt = SND.VOICE_CLONE_CASES.filter(c => next[c.id] === c.isClone).length;
    if (okCnt === SND.VOICE_CLONE_CASES.length) {
      u({ clonesSolved: !0, marks: { ...s.marks, 4: !0 } }, "sndClone", null, "3/3");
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
  let [ran, setRan] = x.useState(!1);
  let [ans, setAns] = x.useState(-1);
  let [pulse, setPulse] = x.useState(1);

  let cleanSpec = SND.makeBandSpectrum(4.5, 0.45, 0.05, 0, 11, 1);
  let noisySpec = SND.makeBandSpectrum(4.5, 0.45, 0.92, 0, 11, 2);

  function runDuel() {
    setRan(!0);
    setPulse(p => p + 1);
    SND.playTone(370, 0.25, "triangle");
    u({ duelDone: !0 }, "sndDuel", null, "quiet vs noisy");
  }

  return W.jsxs("div", {
    className: "socFlow",
    children: [
      W.jsxs("div", {
        className: "panel line spread wrapLine",
        children: [
          W.jsx("b", { children: G("Aynı 'Dur!' komutu, iki farklı ortam!|Same 'Stop!' command, two environments!") }),
          W.jsxs("button", { type: "button", className: "accent", onClick: runDuel, children: [W.jsx(ba, {}), G("İki ortamı 3B karşılaştır|Compare both in 3D")] })
        ]
      }),
      W.jsxs("div", {
        className: "two",
        children: [
          W.jsxs("section", {
            className: "panel socFlow",
            children: [
              W.jsxs("div", { className: "line spread", children: [W.jsx("h3", { children: G("A · Temiz Oda|A · Quiet Room") }), W.jsx("span", { className: "tag good", children: ran ? "%96 " + G("güven|conf") : G("Hazır|Ready") })] }),
              W.jsx(snd3DStage, { spectrum: cleanSpec, pulseId: pulse, compact: !0, badgeText: G("Temiz|Quiet") + (ran ? " · %96" : "") })
            ]
          }),
          W.jsxs("section", {
            className: "panel socFlow",
            children: [
              W.jsxs("div", { className: "line spread", children: [W.jsx("h3", { children: G("B · Gürültülü Sınıf|B · Noisy Class") }), W.jsx("span", { className: "tag warn", children: ran ? "%44 " + G("güven|conf") : G("Hazır|Ready") })] }),
              W.jsx(snd3DStage, { spectrum: noisySpec, pulseId: pulse, compact: !0, badgeText: G("Gürültülü|Noisy") + (ran ? " · %44" : "") })
            ]
          })
        ]
      }),
      ran &&
        W.jsxs("section", {
          className: "panel socFlow",
          children: [
            W.jsx("h3", { children: G("Karşılaştırma sorusu|Comparison question") }),
            W.jsx("p", { children: G("Gürültülü sınıfta sesli asistanın güven puanı neden %96'dan %44'e düştü?|Why did the assistant’s confidence drop from 96% to 44% in the noisy classroom?") }),
            W.jsx("div", {
              className: "line wrapLine",
              children: [
                "Sınıfın duvar rengi değiştiği için|Because the wall colour changed",
                "Arka plan uğultusu ve cızırtısı komutun 3B frekans şeklini gizlediği için|Because background rumble & hiss masked the command’s 3D frequency shape",
                "Mikrofonun kablosu uzadığı için|Because the cable got longer"
              ].map((lbl, idx) =>
                W.jsx(
                  "button",
                  {
                    type: "button",
                    className: ans === idx ? (idx === 1 ? "accent" : "activeTab") : "",
                    onClick: () => {
                      setAns(idx);
                      if (idx === 1) u({ duelDone: !0, marks: { ...s.marks, 5: !0 } }, "sndDuel", null, "correct");
                    },
                    children: G(lbl)
                  },
                  idx
                )
              )
            }),
            ans >= 0 && W.jsx(q, { type: ans === 1 ? "good" : "warn", children: ans === 1 ? G("Doğru! Arka plan gürültüsü diğer frekans sütunlarını da yükseltip komutu bulanıklaştırır.|Correct! Background noise lifts outer columns and blurs the command shape.") : G("İki 3B dağın sol ve sağ uçlarına bak: B'de gürültü sütunları komutu bastırıyor.|Look at the outer columns of B: noise towers mask the command.") })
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
