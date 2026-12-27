/*
 * Kodera AI Lab — Lab 8: Ses Dalgası & Müzik AI (3D Audio Processing, Spectrogram & Markov Composer)
 *
 * 100% offline in-browser audio intelligence:
 *   - Real Web Audio API synthesizer (safe silent fallback if audio context is unavailable)
 *   - Real 12-band frequency spectrum generator + interactive band-pass noise filter
 *   - Real 3-command acoustic template classifier ("Başla", "Dur", "Zıpla")
 *   - Real Markov Chain AI Music Composer learning note transition probabilities
 *   - Voice Clone vs Real Human acoustic signature detector
 *   - 6 missions, 12 bilingual quizzes, and Teacher Lesson Guide
 */
(function initKoderaSound() {
  var NOTES = [
    { id: "do", name: "Do", freq: 261.6, band: 2, color: "#06b6d4" },
    { id: "re", name: "Re", freq: 293.7, band: 3, color: "#3b82f6" },
    { id: "mi", name: "Mi", freq: 329.6, band: 4, color: "#8b5cf6" },
    { id: "fa", name: "Fa", freq: 349.2, band: 5, color: "#d946ef" },
    { id: "sol", name: "Sol", freq: 392.0, band: 7, color: "#ec4899" },
    { id: "la", name: "La", freq: 440.0, band: 8, color: "#f97316" },
    { id: "si", name: "Si", freq: 493.9, band: 9, color: "#eab308" },
    { id: "do2", name: "Do²", freq: 523.3, band: 10, color: "#10b981" }
  ];

  var INSTRUMENTS = [
    { id: "drum", name: "Bas Davul|Bass Drum", region: "low", freq: 115, centerBand: 1.2, harmonic: 0.25, wave: "sine", desc: "Bas Davul kalın ses üretir; frekans dağılımında en yüksek sütun KALIN (sol) bölgededir.|Bass Drum makes a low sound; the tallest bar sits in the LOW (left) region of the frequency distribution." },
    { id: "piano", name: "Piyano|Piano", region: "mid", freq: 294, centerBand: 5.2, harmonic: 0.32, wave: "triangle", desc: "Piyano orta tondadır; frekans dağılımında en yüksek sütun ORTA bölgede yükselir.|Piano sits in the middle pitch range; the tallest bar rises in the MID region." },
    { id: "flute", name: "Flüt|Flute", region: "high", freq: 523, centerBand: 8.8, harmonic: 0.24, wave: "sine", desc: "Flüt ince ses üretir; frekans dağılımında en yüksek sütun İNCE (sağ) bölgededir.|Flute makes a high sound; the tallest bar rises in the HIGH (right) region." },
    { id: "bird", name: "Kuş Cıvıltısı (Ek)|Bird Chirp (Extra)", region: "high", freq: 840, centerBand: 10.2, harmonic: 0.2, wave: "sine", desc: "Çok ince kuş cıvıltısı İNCE (sağ) bölgenin en sağ sütunlarını yükseltir.|A very high bird chirp lifts the rightmost bars in the HIGH region." }
  ];

  var COMMANDS = [
    { id: "basla", label: "Başla!|Start!", pattern: [0.85, 0.92, 0.68, 0.32, 0.18, 0.14, 0.12, 0.1, 0.08, 0.06, 0.05, 0.05], freq: 240, hint: "Kalın, güçlü başlangıç tonu|Deep, strong bass burst" },
    { id: "dur", label: "Dur!|Stop!", pattern: [0.14, 0.18, 0.36, 0.78, 0.95, 0.82, 0.35, 0.16, 0.12, 0.08, 0.06, 0.05], freq: 370, hint: "Net orta frekans vurgusu|Crisp mid-band peak" },
    { id: "zipla", label: "Zıpla!|Jump!", pattern: [0.06, 0.08, 0.1, 0.15, 0.22, 0.32, 0.58, 0.84, 0.96, 0.76, 0.42, 0.2], freq: 540, hint: "Yükselen tiz frekans sıçraması|Rising high-pitch spike" }
  ];

  var VOICE_CLONE_CASES = [
    {
      id: "real1",
      title: "Kayıt A · Öğretmen Duyurusu|Clip A · Teacher Announcement",
      isClone: false,
      pitchVar: 84,
      breathGap: 90,
      harmonicWarmth: 88,
      breathTag: "Doğal nefes|Natural breath",
      breathCue: "Cümle aralarında kısa nefes boşlukları (%90) görünüyor.|Short natural breath pauses (90%) appear between phrases.",
      rhythmTag: "Esnek ritim|Varied rhythm",
      rhythmCue: "Konuşma hızı ve vurgusu sözcüklere göre doğal biçimde değişiyor.|Pace and stress vary naturally across words.",
      rhythmBars: [0.68, 0.86, 0.42, 0.08, 0.78, 0.54, 0.92, 0.1, 0.64, 0.48],
      spectrum: [0.35, 0.62, 0.78, 0.85, 0.64, 0.52, 0.44, 0.38, 0.28, 0.22, 0.16, 0.12],
      clue: "Bu örnek kaydın bilinen kaynağı gerçek insan konuşmasıdır. Doğal nefes araları ve esnek ritim birlikte bu sonucu destekliyor; yine de tek bir ipucu kesin kanıt değildir.|This sample’s known source is a real human voice. Natural breath pauses and varied rhythm support that here, though a single clue is never definitive proof."
    },
    {
      id: "clone1",
      title: "Kayıt B · 'Acil Para Gönder' Araması|Clip B · 'Send Money Now' Call",
      isClone: true,
      pitchVar: 16,
      breathGap: 12,
      harmonicWarmth: 24,
      breathTag: "Nefes çok az|Minimal breath",
      breathCue: "Nefes boşluğu neredeyse yok (%12); sözcükler ara vermeden akıyor.|Almost no breath pauses (12%); words stream without natural breaks.",
      rhythmTag: "Mekanik ritim|Mechanical rhythm",
      rhythmCue: "Heceler neredeyse aynı aralıkla, tekdüze tempoda ilerliyor.|Syllables move in a flat, uniform tempo.",
      rhythmBars: [0.76, 0.78, 0.75, 0.77, 0.76, 0.79, 0.75, 0.77, 0.76, 0.78],
      spectrum: [0.12, 0.18, 0.86, 0.88, 0.87, 0.85, 0.14, 0.1, 0.68, 0.7, 0.08, 0.06],
      clue: "Bu örnek kaydın bilinen kaynağı yapay ses klonudur. Nefes boşluğunun çok az olması, mekanik ritim ve acil para baskısı birlikte şüphe uyandırır; gerçek hayatta telefonu kapatıp bilinen numaradan geri ara.|This sample’s known source is an AI voice clone. Scarce breath pauses, mechanical rhythm, and urgent money pressure raise red flags; in real life, hang up and call back on a known number."
    },
    {
      id: "clone2",
      title: "Kayıt C · Ünlü Sesiyle Sahte Ödül Mesajı|Clip C · Celebrity Fake Prize",
      isClone: true,
      pitchVar: 22,
      breathGap: 18,
      harmonicWarmth: 29,
      breathTag: "Zayıf nefes|Weak breath",
      breathCue: "Nefes geçişleri çok kısa (%18) ve aniden kesiliyor.|Breath transitions are brief (18%) and cut off abruptly.",
      rhythmTag: "Tekdüze ritim|Monotone rhythm",
      rhythmCue: "Aceleci ama sabit ritim; doğal vurgu iniş-çıkışı zayıf.|Rushed yet rigid cadence with weak natural stress shifts.",
      rhythmBars: [0.72, 0.74, 0.7, 0.68, 0.73, 0.71, 0.74, 0.69, 0.72, 0.73],
      spectrum: [0.15, 0.22, 0.76, 0.82, 0.84, 0.8, 0.22, 0.16, 0.64, 0.66, 0.1, 0.08],
      clue: "Bu örnek kaydın bilinen kaynağı yapay ses klonudur. Zayıf nefes araları, tekdüze ritim ve aceleci ödül teklifi şüpheli ipuçlarıdır; kesin karar için kaynağı her zaman ayrıca doğrula.|This sample’s known source is an AI voice clone. Weak breath pauses, monotone rhythm, and an urgent prize offer are warning clues; always verify the source independently."
    }
  ];

  var audioCtx = null;
  var activeNodes = [];
  var activeTimers = [];
  var playToken = 0;
  var labMuted = false;

  function isMuted() {
    return !!labMuted || !!(typeof window !== "undefined" && window.U && window.U.settings && window.U.settings.mute);
  }

  function setMuted(flag) {
    labMuted = !!flag;
    if (labMuted) stopAudio();
    return labMuted;
  }

  function getAudioState() {
    return {
      activeNodes: activeNodes.length,
      activeTimers: activeTimers.length,
      muted: isMuted(),
      playToken: playToken
    };
  }

  function ensureAudioCtx() {
    if (typeof window === "undefined") return null;
    var Ctx = window.AudioContext || window.webkitAudioContext;
    if (!Ctx) return null;
    if (!audioCtx) audioCtx = new Ctx();
    if (audioCtx.state === "suspended") {
      try { audioCtx.resume().catch(function () {}); } catch {}
    }
    return audioCtx;
  }

  function stopAudio(suspendCtx) {
    playToken += 1;
    while (activeTimers.length) {
      clearTimeout(activeTimers.pop());
    }
    while (activeNodes.length) {
      var entry = activeNodes.pop();
      try {
        if (entry.gain && entry.ctx) {
          var t = entry.ctx.currentTime;
          entry.gain.gain.cancelScheduledValues(t);
          entry.gain.gain.setValueAtTime(0.0001, t);
        }
      } catch {}
      try { entry.osc && entry.osc.stop(); } catch {}
      try { entry.osc && entry.osc.disconnect(); } catch {}
      try { entry.gain && entry.gain.disconnect(); } catch {}
    }
    if (suspendCtx && audioCtx && audioCtx.state === "running") {
      try { audioCtx.suspend().catch(function () {}); } catch {}
    }
  }

  function startOscillator(ctx, freq, startOffset, durSec, waveType, peakGain) {
    var osc = ctx.createOscillator();
    var gain = ctx.createGain();
    osc.type = waveType || "triangle";
    osc.frequency.value = freq || 330;
    var now = ctx.currentTime + (startOffset || 0);
    var dur = durSec || 0.26;
    var amp = peakGain || 0.14;
    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.linearRampToValueAtTime(amp, now + Math.min(0.02, dur * 0.25));
    gain.gain.exponentialRampToValueAtTime(0.0001, now + dur);
    osc.connect(gain);
    gain.connect(ctx.destination);
    var entry = { osc: osc, gain: gain, ctx: ctx };
    activeNodes.push(entry);
    osc.onended = function () {
      var idx = activeNodes.indexOf(entry);
      if (idx !== -1) activeNodes.splice(idx, 1);
      try { osc.disconnect(); } catch {}
      try { gain.disconnect(); } catch {}
    };
    osc.start(now);
    osc.stop(now + dur + 0.02);
    return entry;
  }

  function playTone(freq, durSec, waveType, opts) {
    var keep = opts && opts.keepExisting;
    if (!keep) stopAudio();
    if (isMuted()) return false;
    try {
      var ctx = ensureAudioCtx();
      if (!ctx) return false;
      startOscillator(ctx, freq, 0, durSec || 0.26, waveType || "triangle", (opts && opts.gain) || 0.14);
      return true;
    } catch {
      return false;
    }
  }

  function playSequence(steps, onDone) {
    stopAudio();
    var token = playToken;
    var list = Array.isArray(steps) ? steps : [];
    list.forEach(function (step, idx) {
      var id = setTimeout(function () {
        var pos = activeTimers.indexOf(id);
        if (pos !== -1) activeTimers.splice(pos, 1);
        if (token !== playToken) return;
        if (typeof step.onStep === "function") step.onStep(idx);
        if (!isMuted()) {
          try {
            var ctx = ensureAudioCtx();
            if (ctx) {
              while (activeNodes.length) {
                var prev = activeNodes.pop();
                try { prev.osc && prev.osc.stop(); } catch {}
                try { prev.osc && prev.osc.disconnect(); } catch {}
                try { prev.gain && prev.gain.disconnect(); } catch {}
              }
              startOscillator(ctx, step.freq, 0, step.dur || 0.22, step.wave || "triangle", 0.13);
            }
          } catch {}
        }
        if (idx === list.length - 1 && typeof onDone === "function") {
          var endId = setTimeout(function () {
            var ep = activeTimers.indexOf(endId);
            if (ep !== -1) activeTimers.splice(ep, 1);
            if (token === playToken) onDone();
          }, Math.round((step.dur || 0.22) * 1000) + 40);
          activeTimers.push(endId);
        }
      }, step.delayMs || 0);
      activeTimers.push(id);
    });
    return token;
  }

  function playFilterSample(lowCut, highCut, isRaw) {
    stopAudio();
    if (isMuted()) return false;
    try {
      var ctx = ensureAudioCtx();
      if (!ctx) return false;
      var lo = isRaw ? 0 : Math.max(0, Math.min(11, lowCut || 0));
      var hi = isRaw ? 11 : Math.max(lo, Math.min(11, highCut !== undefined ? highCut : 11));
      var rumblePassed = 0;
      for (var r = 0; r <= 2; r++) if (r >= lo && r <= hi) rumblePassed++;
      var hissPassed = 0;
      for (var h = 9; h <= 11; h++) if (h >= lo && h <= hi) hissPassed++;
      var melodyNotes = [
        { freq: 329.6, band: 4, offset: 0.0 },
        { freq: 392.0, band: 6, offset: 0.24 },
        { freq: 440.0, band: 7, offset: 0.48 }
      ];
      melodyNotes.forEach(function (n) {
        var inBand = n.band >= lo && n.band <= hi;
        startOscillator(ctx, n.freq, n.offset, 0.22, "triangle", inBand ? 0.13 : 0.015);
      });
      if (rumblePassed > 0) {
        var rAmp = 0.04 + (rumblePassed / 3) * 0.09;
        startOscillator(ctx, 88, 0, 0.72, "sawtooth", rAmp);
        startOscillator(ctx, 124, 0, 0.72, "sine", rAmp * 0.8);
      }
      if (hissPassed > 0) {
        var hAmp = 0.02 + (hissPassed / 3) * 0.065;
        startOscillator(ctx, 2680, 0, 0.72, "square", hAmp * 0.5);
        startOscillator(ctx, 3520, 0, 0.72, "sawtooth", hAmp * 0.45);
      }
      return true;
    } catch {
      return false;
    }
  }

  function getRegionEnergies(spectrum) {
    var vals = Array.isArray(spectrum) && spectrum.length === 12 ? spectrum : new Array(12).fill(0);
    var low = 0, mid = 0, high = 0;
    var peakIdx = 0, peakVal = -1;
    for (var i = 0; i < 12; i++) {
      var v = vals[i] || 0;
      if (i < 4) low += v;
      else if (i < 8) mid += v;
      else high += v;
      if (v > peakVal) {
        peakVal = v;
        peakIdx = i;
      }
    }
    var peakRegion = peakIdx < 4 ? "low" : peakIdx < 8 ? "mid" : "high";
    return {
      low: Math.round((low / 4) * 100),
      mid: Math.round((mid / 4) * 100),
      high: Math.round((high / 4) * 100),
      peakIdx: peakIdx,
      peakBand: peakIdx + 1,
      peakRegion: peakRegion
    };
  }

  function makeBandSpectrum(centerBand, harmonicStrength, noiseAmt, lowCut, highCut, seed) {
    var out = [];
    var lo = lowCut !== undefined ? lowCut : 0;
    var hi = highCut !== undefined ? highCut : 11;
    var n = noiseAmt || 0;
    for (var b = 0; b < 12; b++) {
      var dMain = b - centerBand;
      var val = Math.exp(-(dMain * dMain) / 2.2) * 0.94;
      var harmBand = Math.min(11, centerBand + 3.6);
      var dHarm = b - harmBand;
      val += Math.exp(-(dHarm * dHarm) / 1.8) * (harmonicStrength || 0.35);
      // Add deterministic edge rumble (bands 0-2) & static hiss (bands 9-11) when noisy
      if (n > 0) {
        var pseudo = Math.abs(Math.sin((b + 1) * 12.7 + (seed || 1) * 3.1));
        if (b <= 2 || b >= 9) val += n * (0.55 + pseudo * 0.45);
        else val += n * 0.18 * pseudo;
      }
      // Band-pass filter attenuates bands outside [lo, hi]
      if (b < lo || b > hi) val *= 0.08;
      out.push(+Math.min(1, Math.max(0.04, val)).toFixed(3));
    }
    return out;
  }

  function evaluateDenoise(lowCut, highCut) {
    // True melody lives cleanly in bands 3..8; noise is heavy in bands 0..2 (rumble) and 9..11 (hiss)
    var signalKept = 0;
    var noiseRemoved = 0;
    for (var b = 3; b <= 8; b++) {
      if (b >= lowCut && b <= highCut) signalKept++;
    }
    var noisyBands = [0, 1, 2, 9, 10, 11];
    for (var j = 0; j < noisyBands.length; j++) {
      var nb = noisyBands[j];
      if (nb < lowCut || nb > highCut) noiseRemoved++;
    }
    var sigPct = Math.round((signalKept / 6) * 100);
    var cleanPct = Math.round((noiseRemoved / 6) * 100);
    var clarity = Math.round(sigPct * 0.55 + cleanPct * 0.45);
    return { sigPct: sigPct, cleanPct: cleanPct, clarity: clarity, solved: clarity >= 90 };
  }

  function formatBandRanges(bands, lang) {
    if (!bands || !bands.length) return "";
    var runs = [];
    var start = bands[0];
    var prev = bands[0];
    for (var i = 1; i < bands.length; i++) {
      if (bands[i] === prev + 1) {
        prev = bands[i];
      } else {
        runs.push(start === prev ? String(start) : start + "–" + prev);
        start = bands[i];
        prev = bands[i];
      }
    }
    runs.push(start === prev ? String(start) : start + "–" + prev);
    var joined = runs.join(lang ? " and " : " ve ");
    if (lang) return (bands.length === 1 ? "band " : "bands ") + joined;
    return joined + (bands.length === 1 ? ". bant" : ". bantlar");
  }

  function getDenoiseStatus(lowCut, highCut) {
    var lo = Math.max(0, Math.min(11, lowCut !== undefined ? lowCut : 0));
    var hi = Math.max(lo, Math.min(11, highCut !== undefined ? highCut : 11));
    var ev = evaluateDenoise(lo, hi);
    var lostMelodyBands = [];
    for (var b = 3; b <= 8; b++) {
      if (b < lo || b > hi) lostMelodyBands.push(b + 1);
    }
    return {
      lowCut: lo,
      highCut: hi,
      sigPct: ev.sigPct,
      cleanPct: ev.cleanPct,
      clarity: ev.clarity,
      solved: ev.solved,
      cutLow: lo > 3,
      cutHigh: hi < 8,
      hasRumble: lo < 3,
      hasHiss: hi > 8,
      lostMelodyBands: lostMelodyBands,
      lostBandsTr: formatBandRanges(lostMelodyBands, 0),
      lostBandsEn: formatBandRanges(lostMelodyBands, 1)
    };
  }

  // 6 distinct unseen test utterances (2 acoustic variations per command — NEVER identical to training prototypes!)
  var TEST_UTTERANCES = [
    { id: "t_basla_1", expected: "basla", label: "Test 1 · Başla (Hızlı ton)|Test 1 · Start (Fast pitch)", freq: 228, pattern: [0.76, 0.96, 0.74, 0.38, 0.22, 0.16, 0.14, 0.11, 0.09, 0.07, 0.06, 0.05] },
    { id: "t_basla_2", expected: "basla", label: "Test 2 · Başla (Yumuşak)|Test 2 · Start (Soft tone)", freq: 256, pattern: [0.72, 0.84, 0.76, 0.44, 0.26, 0.18, 0.15, 0.12, 0.09, 0.08, 0.07, 0.06] },
    { id: "t_dur_1", expected: "dur", label: "Test 3 · Dur (Net orta)|Test 3 · Stop (Crisp mid)", freq: 358, pattern: [0.18, 0.24, 0.44, 0.84, 0.91, 0.74, 0.38, 0.20, 0.14, 0.09, 0.07, 0.05] },
    { id: "t_dur_2", expected: "dur", label: "Test 4 · Dur (Hafif tiz)|Test 4 · Stop (Brighter)", freq: 392, pattern: [0.12, 0.16, 0.30, 0.68, 0.88, 0.89, 0.48, 0.24, 0.16, 0.10, 0.08, 0.06] },
    { id: "t_zipla_1", expected: "zipla", label: "Test 5 · Zıpla (Yüksek)|Test 5 · Jump (High)", freq: 525, pattern: [0.08, 0.10, 0.14, 0.20, 0.28, 0.38, 0.64, 0.88, 0.92, 0.70, 0.38, 0.18] },
    { id: "t_zipla_2", expected: "zipla", label: "Test 6 · Zıpla (Parlak)|Test 6 · Jump (Bright)", freq: 565, pattern: [0.05, 0.07, 0.11, 0.14, 0.20, 0.28, 0.50, 0.76, 0.94, 0.84, 0.52, 0.26] }
  ];

  function applyAcousticNoise(pattern, noiseLevel, seed) {
    var n = Math.max(0, Math.min(1, noiseLevel || 0));
    if (n <= 0.001) return pattern.slice();
    var out = [];
    // Competing room-chatter / traffic spectral burst that masks commands at high ambient noise
    var burstCenter = ((Math.abs(seed || 1) * 5 + 3) % 9) + 1;
    var burstPower = n > 0.22 ? Math.pow((n - 0.22) / 0.78, 0.95) * 1.55 : 0;
    for (var b = 0; b < 12; b++) {
      var wave = Math.abs(Math.sin((b + 1) * 7.3 + (seed || 1) * 4.7));
      var dBurst = b - burstCenter;
      var burst = burstPower * Math.exp(-(dBurst * dBurst) / 4.2);
      var edgeNoise = (b <= 2 || b >= 9 ? 0.55 : 0.25) * n * (0.4 + 0.6 * wave);
      var damped = pattern[b] * (1 - n * 0.78) + edgeNoise + burst;
      out.push(+Math.min(1, Math.max(0.04, damped)).toFixed(3));
    }
    return out;
  }

  function classifyCommand(testSpec, trainedIds, noiseLevel) {
    var bestId = COMMANDS[0].id;
    var bestScore = -Infinity;
    var scores = [];
    for (var i = 0; i < COMMANDS.length; i++) {
      var cmd = COMMANDS[i];
      var isTrained = trainedIds.indexOf(cmd.id) !== -1;
      var distSq = 0;
      for (var b = 0; b < 12; b++) {
        var diff = testSpec[b] - (isTrained ? cmd.pattern[b] : 0.42);
        distSq += diff * diff;
      }
      var conf = isTrained ? Math.max(5, Math.min(99, Math.round(100 * Math.exp(-distSq * (0.85 + (noiseLevel || 0) * 0.65))))) : 18;
      scores.push({ id: cmd.id, label: cmd.label, conf: conf });
      if (conf > bestScore) {
        bestScore = conf;
        bestId = cmd.id;
      }
    }
    return { bestId: bestId, bestConf: bestScore, scores: scores };
  }

  function evaluateCommandBatch(utterances, trainedIds, noiseLevel) {
    var list = utterances && utterances.length ? utterances : TEST_UTTERANCES;
    var n = Math.max(0, Math.min(1, noiseLevel || 0));
    var correct = 0;
    var confSum = 0;
    var items = [];
    for (var i = 0; i < list.length; i++) {
      var utt = list[i];
      var noisySpec = applyAcousticNoise(utt.pattern, n, i + 11);
      var res = classifyCommand(noisySpec, trainedIds, n);
      var ok = res.bestId === utt.expected && trainedIds.indexOf(utt.expected) !== -1;
      if (ok) correct++;
      confSum += res.bestConf;
      items.push({ id: utt.id, label: utt.label, expected: utt.expected, predicted: res.bestId, conf: res.bestConf, ok: ok, spec: noisySpec, scores: res.scores });
    }
    var testAcc = list.length ? Math.round((correct / list.length) * 100) : 0;
    var avgConf = list.length ? Math.round(confSum / list.length) : 0;
    return { correct: correct, total: list.length, testAcc: testAcc, avgConf: avgConf, items: items };
  }

  function trainMarkov(noteIds) {
    var transitions = {};
    for (var i = 0; i < noteIds.length - 1; i++) {
      var a = noteIds[i];
      var b = noteIds[i + 1];
      if (!transitions[a]) transitions[a] = {};
      transitions[a][b] = (transitions[a][b] || 0) + 1;
    }
    return transitions;
  }

  function composeMarkov(transitions, seedNote, length, seed) {
    var seq = [seedNote || "do"];
    var t = (seed || 42) >>> 0;
    function nextR() {
      t = (Math.imul(t, 1664525) + 1013904223) >>> 0;
      return t / 4294967296;
    }
    for (var i = 1; i < (length || 8); i++) {
      var cur = seq[seq.length - 1];
      var opts = transitions[cur];
      if (opts && Object.keys(opts).length) {
        var keys = Object.keys(opts);
        var total = keys.reduce(function (acc, k) { return acc + opts[k]; }, 0);
        var pick = nextR() * total;
        var chosen = keys[0];
        for (var j = 0; j < keys.length; j++) {
          pick -= opts[keys[j]];
          if (pick <= 0) {
            chosen = keys[j];
            break;
          }
        }
        seq.push(chosen);
      } else {
        seq.push(NOTES[Math.floor(nextR() * NOTES.length)].id);
      }
    }
    return seq;
  }

  var SND_COVER_SVG = "__KODERA_SND_COVER_WEBP__";
  var SND_BADGE_SVG = "__KODERA_SND_BADGE_WEBP__";

  var SND_MISSIONS = [
    [
      "Ses dağı|Sound mountain",
      "Bas Davul, Piyano ve Flüt çalıp frekans dağılımında kalın, orta ve ince bölgelerin nasıl değiştiğini keşfet.|Play Bass Drum, Piano and Flute to see how low, mid and high regions shift on the frequency distribution.",
      "Bas Davul, Piyano ve Flüt için en yüksek sütun hangi bölgede yükseldi?|For Bass Drum, Piano and Flute, which region held the tallest bar?",
      "Bas Davul, Piyano ve Flüt düğmelerine tek tek basıp kalın, orta ve ince bölgeleri karşılaştır.|Tap Bass Drum, Piano and Flute and compare the low, mid and high regions."
    ],
    [
      "Komut tanı|Voice command",
      "Asistana 'Başla!', 'Dur!' ve 'Zıpla!' komutlarını öğret, sonra 6 yeni test kaydında beklenen ile tanınan komutu eşleştirip en az 5/6 doğruya ulaş.|Teach 'Start!', 'Stop!' and 'Jump!', then match expected vs recognized commands across 6 unseen clips to reach at least 5/6.",
      "Modelin tek bir kayıttaki güven puanı ile 6 yeni kayıttaki test doğruluğu neden aynı şey değildir?|Why is single-clip confidence not the same as overall accuracy across 6 unseen test clips?",
      "Önce 3 komutta da 'Öğretildi' işaretini gör, sonra '6 Yeni Test Kaydını Sına' ile beklenen ve tanınan komutları karşılaştır.|Ensure all 3 commands show 'Trained', then run 'Evaluate 6 Unseen Clips' and compare expected vs recognized."
    ],
    [
      "Gürültü filtresi|Noise filter",
      "Uğultu ve cızırtı arasına saklanmış melodiyi kurtar! 'Uğultuyu azalt' ve 'Cızırtıyı azalt' kaydırıcılarıyla netliği %90+ yap, aynı örneği önce/sonra dinle.|Rescue the melody from rumble and hiss! Use 'Reduce rumble' and 'Reduce hiss' to reach 90%+ clarity and compare before/after.",
      "Filtre penceresini aşırı daraltırsak gürültüyle birlikte neyi de kaybederiz?|If we narrow the filter window too much, what else do we accidentally erase besides noise?",
      "'Uğultuyu azalt' ve 'Cızırtıyı azalt' kaydırıcılarını orta bantları (4–9) koruyacak biçimde dengele.|Balance 'Reduce rumble' and 'Reduce hiss' so middle melody bands (4–9) stay intact."
    ],
    [
      "AI besteci|AI composer",
      "Notalara basarak 6 notalık kendi dizini gir, 'Önceki notadan sonra hangi nota gelmiş?' tablosuna bak ve AI besteciden yeni devam üret!|Enter 6 notes for your own sequence, inspect 'Which note came after the previous note?' and let the AI compose a continuation!",
      "AI besteci önceki notadan sonra hangi notayı seçeceğine nasıl karar verdi?|How did the AI composer choose which note follows the previous note?",
      "6 nota sayacı dolana kadar en az 2 farklı notaya bas, sonra 'AI Bestelesin!' düğmesine tıkla.|Fill the 6-note counter using at least 2 different notes, then click 'Let AI Compose!'."
    ],
    [
      "Ses klonu|Voice clone",
      "3 örnek kayıtta nefes ve ritim ipuçlarını incele; tek bir ipucunun kesin kanıt olmadığını akılda tutarak her örnek için karar ver!|Inspect breath and rhythm clues in 3 sample clips and decide while remembering a single clue is never definitive proof!",
      "Nefes ve ritim ipuçları neden tek başına kesin kanıt sayılmaz?|Why are breath and rhythm clues alone not definitive proof?",
      "Her 3 örnekte nefes ve ritim ipuçlarını inceleyip kararını ver; yanıtın bu örnek kaydın bilinen kaynağı için geçerli olduğunu unutma.|Check breath and rhythm clues in all 3 clips and remember the answer applies only to each sample’s known source."
    ],
    [
      "Gürültü komutu değiştirir mi?|Does noise change the command?",
      "Aynı 6 kaydı Sessiz Oda ile Gürültülü Sınıf ortamında yan yana eşleştir, hangi komutların değiştiğini incele ve soruyu yanıtla.|Match the same 6 clips side by side in a Quiet Room vs Noisy Classroom, inspect which commands changed, and answer the question.",
      "Arka plan gürültüsü aynı 6 kayıtta bazı komutların tanınmasını neden değiştirdi?|Why did background noise change the recognized command on some of the same 6 clips?",
      "'İki ortamı karşılaştır'a bas, değişen komutları incele ve alttaki soruyu yanıtla.|Click 'Compare both', inspect the changed commands, and answer the question below."
    ]
  ];

  var SND_QUIZZES = [
    [
      "Sesli asistanlar (Siri/Asistan) mikrofondan gelen sesi bilgisayarda nasıl işler?|How do voice assistants process microphone audio inside a computer?",
      "Ses dalgasını sayılara ve frekans bantlarına (spektrogram) dönüştürerek|By converting sound waves into numbers and frequency bands (spectrograms)",
      "Hava moleküllerini tek tek fotoğraflayarak|By taking photos of air molecules",
      "Sadece ekran rengine bakarak|Only by reading the screen colour",
      "Mikrofon titreşimleri sayısal örneklere ve frekans spektrumuna dönüştürülür.|Sound waves are sampled into numbers and analysed across frequency bands."
    ],
    [
      "3B spektrogram dağında kalın (pes) sesler ile ince (tiz) sesler nasıl ayrılır?|How are low-pitched and high-pitched sounds separated on a 3D spectrogram?",
      "Pes sesler düşük frekans (sol) bantlarda, tiz sesler yüksek frekans (sağ) bantlarda yükselir.|Low pitches peak on low-frequency (left) bands; high pitches peak on high-frequency (right) bands.",
      "İkisi de her zaman aynı tek sütunda görünür.|Both always appear on the exact same column.",
      "Pes sesler görünmezdir.|Low sounds are invisible.",
      "Frekans (Hz) arttıkça enerji grafiğin yüksek frekans tarafına kayar.|Higher frequency (Hz) shifts energy toward the high-frequency side."
    ],
    [
      "Bant geçiren (band-pass) gürültü filtresi ne işe yarar?|What does a band-pass noise filter do?",
      "Sadece istenen ses frekans aralığını geçirip çok pes uğultuyu ve çok tiz cızırtıyı bastırır.|It keeps the desired voice/music band while suppressing low rumble and high hiss.",
      "Bütün sesleri tamamen siler.|It erases all audio completely.",
      "Müziğin hızını 10 kat artırır.|It speeds music up 10x.",
      "İstenmeyen dış frekansları kesmek ses netliğini ciddi biçimde artırır.|Trimming out-of-band frequencies sharply improves clarity."
    ],
    [
      "Markov zinciriyle çalışan basit bir AI besteci sonraki notayı nasıl seçer?|How does a Markov chain AI composer choose the next note?",
      "Örnek melodide bu notadan sonra hangi notaların ne olasılıkla geldiğine bakarak|Using transition probabilities learned from which notes followed each note in the training melody",
      "Her zaman sadece tek bir nota çalarak|By playing only one note forever",
      "İnternetten hazır şarkı indirerek|By downloading a finished song",
      "Markov modeli geçiş olasılıklarını (ör. Do → Mi %60) öğrenip yeni diziler üretir.|A Markov model learns note-to-note transition probabilities to generate new sequences."
    ],
    [
      "Yapay zekâ ses klonlaması (voice cloning) hangi tehlikeye yol açabilir?|What risk can AI voice cloning create?",
      "Bir yakınının sesini taklit ederek acil para/şifre isteyen dolandırıcılık aramaları|Scam calls imitating a relative’s voice asking urgently for money or passwords",
      "Hoparlörün renginin değişmesi|Changing the speaker’s plastic colour",
      "Müzik notalarının silinmesi|Deleting musical notes",
      "Tanıdık bir ses acil para/bilgi istediğinde telefonu kapatıp doğrudan geri aramak en güvenli yoldur.|When a familiar voice urgently asks for money/codes, hang up and call back directly."
    ],
    [
      "Bir ses kaydında doğal nefes aralıklarının yokluğu ve dümdüz mekanik ton neye işaret edebilir?|What can missing breath pauses and an unnaturally flat pitch contour suggest?",
      "Kaydın yapay zekâ ile üretilmiş (sentetik / klon) bir ses olabileceğine|That the clip may be synthetic or AI voice-cloned",
      "Kaydın kesinlikle çok eski bir kaset olduğuna|That it is definitely an old cassette tape",
      "Mikrofonun kapalı olduğuna|That the microphone was off",
      "Sentetik seslerde doğal mikro-ton dalgalanmaları ve nefes geçişleri zayıf kalabilir.|Synthetic voices often show overly uniform pitch and missing natural breath cues."
    ],
    [
      "Sesli komut tanıyıcısı kalabalık ve gürültülü bir sınıfta neden daha çok hata yapar?|Why does a voice command model make more mistakes in a noisy classroom?",
      "Arka plan sesleri komutun frekans parmak izini maskeleyip bozduğu için|Because background noise masks and distorts the command’s frequency fingerprint",
      "Gürültü ekran parlaklığını kapattığı için|Because noise turns off the screen",
      "Bilgisayar sadece fısıltı duyabildiği için|Because computers only hear whispers",
      "Gürültü, modelin öğrendiği temiz frekans örüntüsünü gizler; bu yüzden filtreleme ve gürültülü veriyle eğitim gerekir.|Noise obscures learned acoustic patterns, requiring filtering or noise-augmented training."
    ],
    [
      "Sesin yüksekliğini (incelik-kalınlık / pitch) belirleyen fiziksel büyüklük hangisidir?|Which physical property determines a sound’s pitch (low vs high)?",
      "Frekans (Hertz / saniyedeki titreşim sayısı)|Frequency (Hertz / vibrations per second)",
      "Dosya adı uzunluğu|Filename length",
      "Ekran genişliği|Screen width",
      "Yüksek frekans ince (tiz), düşük frekans kalın (pes) ses üretir.|Higher frequency produces higher pitch; lower frequency produces deeper pitch."
    ],
    [
      "AI besteciye yalnızca 'Do' ve 'Re' notalarını öğretirsek yeni bestesinde ne olur?|If we only train the AI composer on 'Do' and 'Re', what will its new song contain?",
      "Sadece öğrendiği 'Do' ve 'Re' notaları arasında geçişler üretir.|It only produces transitions between the 'Do' and 'Re' notes it saw.",
      "Otomatik olarak keman konçertosu yazar.|It automatically writes a violin concerto.",
      "Hiç ses üretmez.|It makes no sound at all.",
      "Üretken modeller yalnızca eğitim verisinde gördükleri örüntüleri yeniden birleştirebilir.|Generative models recombine patterns present in their training examples."
    ],
    [
      "Gürültü filtresinde izin verilen aralığı çok fazla daraltırsak ne sorun çıkar?|What goes wrong if we make a noise filter’s passband much too narrow?",
      "Gürültü azalır ama asıl melodinin veya konuşmanın önemli kısmı da kesilir.|Noise drops, but important parts of the real voice or melody get cut off too.",
      "Ses kalitesi sonsuza çıkar.|Audio quality becomes infinite.",
      "Gürültü iki katına çıkar.|Noise doubles.",
      "İyi bir filtre, sinyal ile gürültü arasında dengeli bir kesim aralığı seçer.|A good filter balances removing noise while preserving the core signal band."
    ],
    [
      "Bir komut tanıyıcısına hiç 'Zıpla!' örneği öğretmeden 'Zıpla!' dersek ne olur?|If we never teach the recogniser 'Jump!' and then say 'Jump!', what happens?",
      "Model bilmediği bu sesi en çok benzettiği başka bir komuta yanlış eşler.|The model misclassifies it into whichever known command looks closest.",
      "Model otomatik sözlükten yeni sınıf icat eder.|The model invents a new class automatically.",
      "Hoparlör bozulur.|The speaker breaks.",
      "Sınıflandırıcılar yalnızca eğitimde gördükleri etiketler arasından seçim yapabilir.|Classifiers can only choose among the classes present during training."
    ],
    [
      "Gerçek dünyada ses yapay zekâsı hangi faydalı alanda kullanılır?|Which helpful real-world application relies on audio AI?",
      "İşitme engelliler için canlı alt yazı ve gürültü engelleyici kulaklıklar|Live captions for deaf/hard-of-hearing users and noise-cancelling headphones",
      "Yalnızca kâğıt katlama|Only paper folding",
      "Sadece duvar boyama|Only painting walls",
      "Konuşmadan metne dönüştürme ve gürültü bastırma erişilebilirliği çok güçlendirir.|Speech-to-text and denoising greatly improve everyday accessibility."
    ]
  ];

  var SND_TEACHER_GUIDE = {
    target:
      "Öğrenci, sesin frekans bantlarına (3B spektrogram) nasıl dönüştüğünü, gürültü filtrelemeyi, Markov müzik üretimini ve ses klonu güvenliğini deneyle açıklar.|Explain how audio converts to frequency bands (3D spectrogram), noise filtering, Markov music generation and voice-clone safety.",
    prep:
      "Ses açıksa Bas Davul ile Kuş Cıvıltısı farkını birlikte dinleyip 3B dağın soldan sağa kayışını gösterin.|Play Bass Drum vs Bird Chirp aloud (if sound is on) and point out peaks shifting left to right on the 3D mountain.",
    hook:
      "Bilgisayarın kulağı yok — peki 'Başla!' dediğimizi nasıl anlıyor ya da sahte bir ses klonunu nasıl fark edebiliriz?|Computers have no ears — how do they understand 'Start!' or spot a fake voice clone?",
    plan: [
      "Ses dağında Bas Davul, Piyano, Flüt ve Kuş çaldırıp pes→tiz eksenini 3B çubuklarda gösterin.|Play all 4 instruments and connect low→high pitch to left→right 3D columns.",
      "Komut tanıda 3 komutu öğretip test edin; öğretilmeyen komutun neden karıştığını tartışın.|Train and test all 3 voice commands; discuss why an untrained command gets confused.",
      "Gürültü filtresinde alt/üst kesim kaydırıcılarıyla melodiyi %90+ netliğe çıkarttırın.|Have students clean the noisy melody above 90% clarity with the band-pass sliders.",
      "AI bestecide öğrencilerin kendi 6+ notalık melodileriyle Markov geçişlerini üretmelerini sağlayın.|Let learners feed 6+ notes into the Markov AI composer and listen to its new tune.",
      "Ses klonunda 3 kaydı inceletip 'Acil para isteyen tanıdık ses' senaryosunda güvenli davranışı konuşun.|Inspect all 3 voice clips and discuss family safety rules against voice-clone scams.",
      "Gürültü komutu değiştirir mi? bölümünde aynı 6 kaydın temiz vs gürültülü sınıf sonuçlarını karşılaştırın.|Compare the same 6 clips in Quiet Room vs Noisy Classroom in 'Does noise change the command?'.",
      "Defter notu ve 12 soruluk kısa testle dersi kapatın.|Wrap up with journal notes and the 12-question quiz."
    ],
    variable: "Frekans bandı kesimi ve ortam gürültüsü düzeyi|Frequency filter cutoffs and background noise level",
    control: "Aynı sesli komut ve aynı 12 bantlı spektrogram|Same voice command and same 12-band spectrogram",
    rows: ["A · Temiz oda|A · Quiet room", "B · Gürültülü sınıf|B · Noisy classroom"],
    cols: ["Tanıma güveni|Confidence", "Gürültü düzeyi|Noise level", "Doğru karar|Correct match"],
    why: "Gürültü filtresinde hem çok dar hem çok geniş aralık neden başarısız oldu?|Why did both an overly narrow and overly wide filter fail?",
    challenge: "Kendi 8 notalık ritmini gir, AI'a yeni bir melodi bestelet ve Ses Klonu bölümünde 3/3 doğru karar ver.|Feed 8 notes to the AI composer and score 3/3 in the Voice Clone safety check.",
    exit: "Tanıdığın birinin sesiyle arayıp acil şifre/para isteyen bir aramada ne yapmalısın?|What should you do if a caller sounding like a relative urgently asks for a code or money?",
    answer:
      "Acele etmeden telefonu kapatıp o kişiyi kayıtlı kendi numarasından doğrudan geri arayarak doğrulamalıyım.|Stay calm, hang up and call the person back directly on their known number to verify.",
    pitfall:
      "AI besteci müziği 'hissetmez'; yalnızca gördüğü notaların birbiri ardına gelme olasılıklarını hesaplar.|The AI composer does not feel emotions; it only samples learned note transition probabilities.",
    lower: "Bas Davul (sol/pes) ve Kuş (sağ/tiz) renk sütunlarını 3B dağda parmakla gösterip eşleştirin.|Point out Bass Drum (left) vs Bird (right) on the 3D mountain.",
    upper: "Markov geçiş matrisindeki yüzdeler ile LLM'deki sonraki token olasılığı arasındaki benzerliği bağlayın.|Connect Markov note probabilities to next-token probabilities from Lab 3 (LLM)."
  };

  function sndInitState() {
    return {
      played: 0,
      cmdAcc: 0,
      clarity: 0,
      composed: 0,
      clonesSolved: false,
      duelDone: false
    };
  }

  window.__KODERA_SND__ = {
    NOTES: NOTES,
    INSTRUMENTS: INSTRUMENTS,
    COMMANDS: COMMANDS,
    TEST_UTTERANCES: TEST_UTTERANCES,
    VOICE_CLONE_CASES: VOICE_CLONE_CASES,
    playTone: playTone,
    stopAudio: stopAudio,
    playSequence: playSequence,
    playFilterSample: playFilterSample,
    isMuted: isMuted,
    setMuted: setMuted,
    getAudioState: getAudioState,
    getRegionEnergies: getRegionEnergies,
    makeBandSpectrum: makeBandSpectrum,
    applyAcousticNoise: applyAcousticNoise,
    evaluateDenoise: evaluateDenoise,
    getDenoiseStatus: getDenoiseStatus,
    classifyCommand: classifyCommand,
    evaluateCommandBatch: evaluateCommandBatch,
    trainMarkov: trainMarkov,
    composeMarkov: composeMarkov,
    SND_COVER_SVG: SND_COVER_SVG,
    SND_BADGE_SVG: SND_BADGE_SVG,
    SND_MISSIONS: SND_MISSIONS,
    SND_QUIZZES: SND_QUIZZES,
    SND_TEACHER_GUIDE: SND_TEACHER_GUIDE,
    sndInitState: sndInitState
  };
})();
