// Kodera AI Lab — Lab 04: Otonom Şehir (Autonomous City)
// Pure rule helpers (replaces lE, uE, dE) + redesigned UI (replaces vI..EL)

// === CITY_ENGINE_START ===
var CITY_EPS = 1e-12;

function cityThresholdRelation(confidence, thresholdPct) {
  let thresh = Number(thresholdPct) / 100;
  let conf = Number(confidence);
  let diff = conf - thresh;
  if (diff < -CITY_EPS) return { rel: `below`, below: true, equal: false, above: false, diff, thresh };
  if (Math.abs(diff) <= CITY_EPS) return { rel: `equal`, below: false, equal: true, above: false, diff: 0, thresh };
  return { rel: `above`, below: false, equal: false, above: true, diff, thresh };
}

function cityBrakeRule(ev) {
  let y = ev.y;
  let b = ev.b;
  let confidence = Number(ev.confidence);
  let threshold = Number(ev.threshold);
  let tr = cityThresholdRelation(confidence, threshold);
  let unc = tr.below;
  let wrong = b !== y;
  let signStop = y === 0 || y === 2;
  let stop = unc || wrong || signStop;
  let rules = [];
  if (unc) {
    rules.push({
      id: `low_confidence`,
      kind: `warn`,
      badge: `Düşük güven|Low confidence`,
      title: `Düşük güven duruşu|Low-confidence stop`,
      detail: `Modelin güveni (${K(confidence, 1)}), karar için gereken en düşük güvenin (${K(threshold / 100)}) altında kaldı.|Confidence (${K(confidence, 1)}) fell below the minimum confidence to act (${K(threshold / 100)}).`
    });
  }
  if (wrong) {
    rules.push({
      id: `misclassification`,
      kind: `bad`,
      badge: `Yanlış sınıflandırma|Misclassification`,
      title: `Yanlış sınıflandırma freni|Misclassification safety brake`,
      detail: `Model gerçek levha (${G(hT[y])}) yerine ${G(hT[b])} tahmin etti; simülasyonun güvenlik freni aracı durdurdu.|The model predicted ${G(hT[b])} instead of ${G(hT[y])}; the simulator’s safety brake stopped the car.`
    });
  }
  if (signStop) {
    rules.push({
      id: `traffic_sign`,
      kind: `good`,
      badge: y === 0 ? `Dur kuralı|Stop rule` : `Yaya kuralı|Crossing rule`,
      title: y === 0 ? `Dur levhası kuralı|Stop sign rule` : `Yaya geçidi kuralı|Crossing rule`,
      detail: y === 0
        ? `Dur levhasında tam durulur ve geçiş izni beklenir.|At a stop sign, stop fully and wait for clearance.`
        : `Yaya geçidinde durulur ve yol açılınca ilerlenir.|At a crossing, stop and proceed when clear.`
    });
  }
  if (!stop) {
    rules.push({
      id: `proceed`,
      kind: `good`,
      badge: `Devam kuralı|Proceed rule`,
      title: y === 1 ? `Hız 30 kuralı|Speed 30 rule` : `Yol çalışması kuralı|Roadworks rule`,
      detail: y === 1
        ? `Doğru sınıflandırma ve yeterli güven var; araç 30 km/sa sınırı ile devam etti.|Correct classification and enough confidence; the car proceeded under the 30 km/h limit.`
        : `Doğru sınıflandırma ve yeterli güven var; araç yol çalışmasında yavaşlayarak devam etti.|Correct classification and enough confidence; the car slowed down for roadworks and proceeded.`
    });
  }
  let summary;
  if (!wrong && unc) {
    summary = `Model tabelayı DOĞRU sınıflandırdı (yanlış sınıflandırma yok), ancak güven puanı eşik altında kaldığı için araç düşük güven kuralıyla durdu.|The model classified the sign CORRECTLY (not a misclassification), but the car stopped under the low-confidence rule.`;
  } else if (wrong && unc) {
    summary = `Hem yanlış sınıflandırma hem düşük güven birlikte oluştu: tahmin yanlıştı ve güven puanı da eşik altında kaldı.|Both misclassification and low confidence occurred: the prediction was wrong and confidence was below the threshold.`;
  } else if (wrong && !unc) {
    summary = `Güven puanı eşiği karşıladı, fakat sınıflandırma yanlış olduğu için simülasyonun güvenlik freni aracı durdurdu.|Confidence met the threshold, but the simulator’s safety brake stopped the car because the classification was wrong.`;
  } else if (signStop) {
    summary = `Model tabelayı doğru tanıdı ve güven eşiği karşılandı; araç tabela kuralı gereği durdu.|The sign was recognised accurately with enough confidence; the car stopped for the traffic rule.`;
  } else {
    summary = `Model tabelayı doğru tanıdı, güven eşiği karşılandı ve bu tabela duruş gerektirmediği için araç devam etti.|The sign was recognised accurately with enough confidence; no stop rule applied, so the car proceeded.`;
  }
  return {
    rel: tr.rel,
    below: tr.below,
    equal: tr.equal,
    above: tr.above,
    unc,
    wrong,
    signStop,
    stop,
    action: stop ? `Dur / Yavaşla|Stop / Slow` : `Devam et|Proceed`,
    classificationText: wrong ? `Yanlış sınıflandırma|Misclassification` : `Doğru sınıflandırma|Correct classification`,
    confidenceText: tr.below
      ? `Eşiğin altında|Below threshold`
      : tr.equal
        ? `Eşiğe eşit|Equal to threshold`
        : `Eşiğin üstünde|Above threshold`,
    rules,
    summary
  };
}

function cityLowestWeathers(results) {
  if (!Array.isArray(results) || !results.length) return { minVal: 0, indices: [] };
  let vals = results.map((r) => typeof r === `number` ? r : (r.N ? r.correct / r.N : Number(r.acc ?? 0)));
  let minVal = Math.min(...vals);
  let indices = [];
  for (let i = 0; i < vals.length; i++) {
    if (Math.abs(vals[i] - minVal) <= 1e-9) indices.push(i);
  }
  return { minVal, indices };
}

function cityIsLowestWeather(results, pickIdx) {
  return cityLowestWeathers(results).indices.includes(pickIdx);
}

function cityResetDriveState(state, nextRoute) {
  let hadProgress = (state.distance || 0) > 0 || (Array.isArray(state.logs) && state.logs.length > 0);
  let nextRunId = hadProgress ? (state.runId || 0) + 1 : (state.runId || 0);
  return {
    route: nextRoute,
    runId: nextRunId,
    running: false,
    velocity: 0,
    waiting: false,
    light: `red`,
    distance: 0,
    logs: [],
    hold: false,
    limit: null,
    replay: 0,
    rideTime: 0,
    waitTime: 0,
    started: false,
    ...(hadProgress ? { changed: false } : {})
  };
}

function cityReplayVerdicts(state, eventIndex, rideIndex = -1) {
  if (rideIndex >= 0) return [];
  let ev = state?.logs?.[eventIndex];
  if (!ev) return [];
  if ((ev.runId ?? 0) !== (state.runId ?? 0)) return [];
  let verdicts = [];
  if (ev.y === 2 && !!ev.changed) verdicts.push(2);
  if ((state.distance || 0) >= 198 && state.logs.length === 8) verdicts.push(3);
  if (ev.threshold === 100 && (ev.wrong || ev.unc)) verdicts.push(5);
  return verdicts;
}

function cityFogDiffText(diff) {
  if (!diff) return ``;
  let d = diff.afterCorrect - diff.beforeCorrect;
  let signBefore = G(hT[diff.beforePred]);
  let signAfter = G(hT[diff.afterPred]);
  let cDelta = (diff.afterConf - diff.beforeConf) * 100;
  let cDeltaStr = (cDelta >= 0 ? `+` : ``) + cDelta.toFixed(1).replace(`.`, U.settings.lang ? `.` : `,`);
  let signPart = diff.beforePred !== diff.afterPred
    ? G(`Aynı tabelada tahmin ${signBefore} → ${signAfter} oldu (${cDeltaStr} puan güven farkı).|On the same sign, prediction changed from ${signBefore} to ${signAfter} (${cDeltaStr} pts confidence diff).`)
    : G(`Aynı tabelada tahmin ${signAfter} kaldı; güven farkı ${cDeltaStr} puan.|On the same sign, prediction stayed ${signAfter}; confidence difference ${cDeltaStr} pts.`);
  if (d > 0) {
    return G(`Sis testinde başarı +${d} doğru arttı (${diff.beforeCorrect}/${diff.total} → ${diff.afterCorrect}/${diff.total}).|Fog test accuracy rose by +${d} correct (${diff.beforeCorrect}/${diff.total} → ${diff.afterCorrect}/${diff.total}).`) + ` ` + signPart;
  }
  if (d === 0) {
    return G(`Sis testinde toplam başarı artmadı (${diff.beforeCorrect}/${diff.total} → ${diff.afterCorrect}/${diff.total}, fark: 0).|Fog test total accuracy did not increase (${diff.beforeCorrect}/${diff.total} → ${diff.afterCorrect}/${diff.total}, diff: 0).`) + ` ` + signPart;
  }
  return G(`Sis testinde toplam başarı ${Math.abs(d)} azaldı (${diff.beforeCorrect}/${diff.total} → ${diff.afterCorrect}/${diff.total}, fark: ${d}).|Fog test total accuracy dropped by ${Math.abs(d)} (${diff.beforeCorrect}/${diff.total} → ${diff.afterCorrect}/${diff.total}, diff: ${d}).`) + ` ` + signPart;
}

function lE(e, t) {
  let n = e.trials.filter((e2) => cityThresholdRelation(e2.confidence, t).below);
  let r = e.trials.filter((e2) => !cityThresholdRelation(e2.confidence, t).below);
  return {
    stops: n.length,
    wrongHigh: r.filter((e2) => e2.wrong).length,
    correctLow: n.filter((e2) => !e2.wrong).length,
    confident: r.length
  };
}

var uE = (e, t) => 100 + e * 11 + t;

function dE(e, t) {
  let n = bT[e.route][t];
  let r = tE(n, uE(e.route, t), e.weather, e.res);
  let i = e.fits.find((t2) => t2.id === e.mounted) || e.fits[0];
  let { p: a, b: o, confidence: c } = sE(i, r);
  let rule = cityBrakeRule({ y: n, b: o, confidence: c, threshold: e.threshold });
  return {
    index: t,
    runId: e.runId || 0,
    route: e.route,
    weather: e.weather,
    res: e.res,
    threshold: e.threshold,
    thresholdSeq: e.thresholdSeq || 0,
    changed: !!e.changed,
    model: i.id,
    modelPool: i.pool.slice(),
    modelNormalize: i.normalize || 0,
    modelNeighbors: i.neighbors || 1,
    p: a.slice(),
    y: n,
    b: o,
    confidence: c,
    rel: rule.rel,
    wrong: rule.wrong,
    unc: rule.unc,
    stop: rule.stop,
    speed: Math.min(e.limit || 60, e.speed),
    elapsed: e.rideTime || 0
  };
}

if (typeof window !== `undefined`) {
  window.__KODERA_CITY__ = {
    thresholdRelation: cityThresholdRelation,
    brakeRule: cityBrakeRule,
    lowestWeathers: cityLowestWeathers,
    isLowestWeather: cityIsLowestWeather,
    resetDriveState: cityResetDriveState,
    replayVerdicts: cityReplayVerdicts,
    fogDiffText: cityFogDiffText,
    evalThresholdTrials: lE,
    makeCheckpointLog: dE
  };
}
// === CITY_ENGINE_END ===

// === CITY_UI_START ===
var vI = [nc, Ti, nn, Tt],
  yI = [`Takip|Follow`, `Sürücü|Driver`, `Tepeden|Top`, `Sensör|Sensor`, `Yörünge|Orbit`],
  bI = [`Sürüş|Drive`, `Eğitim seti|Training set`, `Hava testi|Weather test`, `Karar kaydı|Decision log`, `Rapor|Report`],
  xI = [`#e73c54`, `#5576cc`, `#028bc9`, `#ed8c27`],
  SI = [
    `Tam dur. Geçiş iznini bekle.|Stop fully and wait for clearance.`,
    `Hızı 30 km/sa ile sınırla.|Respect the 30 km/h speed limit.`,
    `Yaya geçidinde dur, izin verilince ilerle.|Stop at the crossing and proceed when clear.`,
    `Yol çalışmasında yavaşla.|Slow down for the work zone.`
  ],
  CI = { red: `Kırmızı|Red`, amber: `Sarı|Amber`, green: `Yeşil|Green` },
  CITY_SIM_NOTE = `Eğitim simülasyonudur; gerçek araç veya sürüş talimatı değildir.|Educational simulation only; not real driving advice or vehicle instructions.`,
  wI = (e) => 11 + 24 * e,
  TI = (e) => e.fits.find((t) => t.id === e.mounted) || e.fits[0],
  EI = (e) => e.pool.map((e2) => G(gT[e2])).join(` + `),
  eL = (e) => [0, 1, 2, 3].map((t) => e.filter((e2) => e2.label === t).length),
  tL = (e) => e.toFixed(1).replace(`.`, U.settings.lang ? `.` : `,`),
  nL = (e) => e.pool.length > 0 && eL(aE(e)).every((t) => t >= (e.neighbors || 1)),
  rL = () => G(`km/sa|km/h`),
  iL = (e) => e.wrong ? `bad` : e.unc ? `warn` : `good`,
  aL = (e) => G(
    e.wrong && e.unc
      ? `Yanlış + düşük güven|Wrong + low conf.`
      : e.wrong
        ? `Yanlış sınıflandırma|Misclassification`
        : e.unc
          ? `Düşük güven|Low confidence`
          : e.y === 0
            ? `Dur levhası|Stop sign`
            : e.y === 2
              ? `Yaya geçidi|Crossing`
              : `Doğru tahmin|Correct prediction`
  ),
  oL = (e) => G(cityBrakeRule(e).summary);

function CityThresholdBar({ confidence, threshold, compact = false }) {
  let tr = cityThresholdRelation(confidence, threshold);
  let confPct = Math.max(0, Math.min(100, Number(confidence) * 100));
  let threshPct = Math.max(0, Math.min(100, Number(threshold)));
  let relLabel = tr.below
    ? G(`Eşiğin altında|Below threshold`)
    : tr.equal
      ? G(`Eşiğe eşit|Equal to threshold`)
      : G(`Eşiğin üstünde|Above threshold`);
  let relOp = tr.below ? `<` : tr.equal ? `=` : `>`;
  return W.jsxs(`div`, {
    className: `cityThreshScale ` + (compact ? `isCompact ` : ``) + `rel-` + tr.rel,
    "data-rel": tr.rel,
    children: [
      W.jsxs(`div`, {
        className: `cityThreshHead`,
        children: [
          W.jsxs(`span`, {
            className: `cityThreshStat`,
            children: [G(`Tahmin güveni|Prediction confidence`), `: `, W.jsx(`b`, { children: K(confidence, 1) })]
          }),
          W.jsxs(`span`, {
            className: `cityThreshBadge ` + (tr.below ? `warn` : `good`),
            children: [K(confidence, 1), ` `, relOp, ` `, K(threshold / 100), ` · `, relLabel]
          }),
          W.jsxs(`span`, {
            className: `cityThreshStat`,
            children: [G(`En düşük güven|Min. confidence`), `: `, W.jsx(`b`, { children: K(threshold / 100) })]
          })
        ]
      }),
      W.jsxs(`div`, {
        className: `cityThreshTrack`,
        role: `img`,
        "aria-label": G(`Tahmin güveni|Prediction confidence`) + ` ` + K(confidence, 1) + `, ` + G(`Karar için gereken en düşük güven|Minimum confidence to act`) + ` ` + K(threshold / 100) + ` (` + relLabel + `)`,
        children: [
          W.jsx(`div`, { className: `cityThreshFill`, style: { width: confPct + `%` } }),
          W.jsx(`span`, {
            className: `cityThreshLine`,
            style: { left: threshPct + `%` },
            title: G(`Karar için gereken en düşük güven|Minimum confidence to act`) + `: ` + K(threshold / 100)
          }),
          W.jsx(`span`, {
            className: `cityThreshDot`,
            style: { left: confPct + `%` },
            title: G(`Tahmin güveni|Prediction confidence`) + `: ` + K(confidence, 1)
          })
        ]
      }),
      !compact && W.jsxs(`div`, {
        className: `cityThreshAxis`,
        children: [W.jsx(`span`, { children: `0%` }), W.jsx(`span`, { children: `50%` }), W.jsx(`span`, { children: `100%` })]
      })
    ]
  });
}

function CityWhyCard({ ev, thresholdOverride = null, compact = false }) {
  let activeThreshold = thresholdOverride == null ? ev.threshold : thresholdOverride;
  let rule = cityBrakeRule({ ...ev, threshold: activeThreshold });
  let isSim = thresholdOverride != null && thresholdOverride !== ev.threshold;
  return W.jsxs(`div`, {
    className: `cityWhyCard ` + (compact ? `isCompact ` : ``) + (rule.stop ? `isStop` : `isGo`),
    children: [
      W.jsxs(`div`, {
        className: `line spread cityWhyTop`,
        children: [
          W.jsxs(`h4`, {
            children: [W.jsx(ss, {}), ` `, G(`Araç neden böyle davrandı?|Why did the car act this way?`)]
          }),
          W.jsx(`span`, {
            className: `tag ` + (rule.wrong ? `bad` : rule.unc ? `warn` : `good`),
            children: G(rule.action)
          })
        ]
      }),
      W.jsxs(`div`, {
        className: `citySepGrid`,
        children: [
          W.jsxs(`div`, {
            className: `citySepBox ` + (rule.wrong ? `isBad` : `isGood`),
            children: [
              W.jsx(`small`, { children: G(`1. Tabela tanıma (Model)|1. Sign recognition (Model)`) }),
              W.jsx(`b`, { children: G(rule.classificationText) }),
              W.jsxs(`span`, { children: [G(`Gerçek|True`), `: `, G(hT[ev.y]), ` · `, G(`Tahmin|Predicted`), `: `, G(hT[ev.b])] })
            ]
          }),
          W.jsxs(`div`, {
            className: `citySepBox ` + (rule.unc ? `isWarn` : `isGood`),
            children: [
              W.jsx(`small`, { children: G(`2. Güven ve sürüş kuralı|2. Confidence & driving rule`) }),
              W.jsx(`b`, { children: G(rule.confidenceText) + ` · ` + G(rule.action) }),
              W.jsxs(`span`, { children: [K(ev.confidence, 1), ` `, rule.below ? `<` : rule.equal ? `=` : `>`, ` `, K(activeThreshold / 100), isSim ? ` (` + G(`deneme|what-if`) + `)` : ``] })
            ]
          })
        ]
      }),
      W.jsx(`p`, { className: `cityWhySummary`, children: G(rule.summary) }),
      W.jsx(`ul`, {
        className: `cityRuleList`,
        children: rule.rules.map((r) => W.jsxs(`li`, {
          className: `rule-` + r.kind,
          children: [
            W.jsx(`span`, { className: `tag ` + r.kind, children: G(r.badge) }),
            W.jsxs(`div`, {
              children: [W.jsx(`b`, { children: G(r.title) }), W.jsx(`small`, { children: G(r.detail) })]
            })
          ]
        }, r.id))
      }),
      W.jsxs(`p`, {
        className: `citySimNote`,
        children: [W.jsx(Te, {}), ` `, G(CITY_SIM_NOTE)]
      })
    ]
  });
}

function sL({ s: e, u: t }) {
  return W.jsx(yd, {
    label: `Hava durumu|Weather`,
    list: gT,
    value: e.weather,
    set: (e2) => t({ weather: e2 }, `weather`, null, e2 + ``),
    icons: vI,
    className: `weatherTabs`,
    compact: true
  });
}

function cL({ y: e, size: t = 41 }) {
  return W.jsx(`img`, { draggable: false, src: ET(e), alt: G(hT[e]), className: `signIcon`, width: t, height: t });
}

function lL() {
  return W.jsxs(Cd, {
    label: `Model nasıl çalışıyor?|How does it work?`,
    children: [
      W.jsx(q, {
        icon: Te,
        children: `Şehirdeki kamera benzetimi, levhayı önceden kırpılmış bir görüntü olarak verir. Model yalnızca levhayı sınıflandırır; durma veya devam etme kararını ayrı sürüş kuralları verir.|The simulated camera supplies a pre-cropped sign image. The model only classifies the sign; separate driving rules decide whether to stop or proceed.`
      }),
      [
        `Görüntü 10 × 10 renkli piksele küçültülür. Her pikselin kırmızı, yeşil ve mavi değerleriyle 300 sayı elde edilir.|Resize the crop to 10 × 10 colour pixels. Red, green and blue produce 300 numbers.`,
        `Her sınıfın en yakın bir veya üç eğitim örneğiyle ortalama kare farkı hesaplanır. En küçük fark sınıfı belirler.|Compute the average squared difference for the nearest one or three examples in each class. The smallest difference wins.`,
        `Farklardan bir güven puanı üretilir. Bu puan, gerçek dünyadaki doğruluk olasılığı olarak ölçülmemiştir.|Differences are converted to a confidence score. It has not been calibrated as a real-world probability.`,
        `Karar için gereken en düşük güvenin altında kalan tahminlerde araç durur. Simülasyon, gerçek etiketi bildiği için yanlış sınıflandırmalarda da güvenlik frenini devreye sokar. Eğitim simülasyonudur; gerçek sürüş talimatı değildir.|The car stops below the minimum confidence. Because the simulator knows the reference label, it also applies a safety brake on misclassifications. Educational simulation only; not real driving instructions.`
      ].map((e, t) => W.jsxs(`div`, { className: `stepRow`, children: [W.jsx(`b`, { children: t + 1 }), W.jsx(`p`, { children: G(e) })] }, t))
    ]
  });
}

function uL({ s: e, u: t }) {
  return W.jsxs(`div`, {
    className: `cityThresholdWrap`,
    children: [
      W.jsx(bd, {
        label: `Karar için gereken en düşük güven|Minimum confidence to act`,
        min: 25,
        max: 100,
        value: e.threshold,
        format: (e2) => K(e2 / 100),
        set: (e2) => {
          if (e2 === e.threshold) return;
          t({ threshold: e2, changed: true, thresholdSeq: (e.thresholdSeq || 0) + 1 });
        }
      }),
      W.jsx(`small`, {
        className: `cityThresholdHint`,
        children: G(`Güven bu çizginin altındaysa araç inceleme için durur.|If confidence falls below this line, the car stops to review.`)
      })
    ]
  });
}

function CityFogCompareCard({ s: e, m: i }) {
  let fogRef = e.proof?.fogRef;
  let beforeModel = x.useMemo(() => {
    if (fogRef?.model) {
      let found = e.fits.find((f) => f.id === fogRef.model);
      if (found) return found;
    }
    return e.fits.find((f) => !f.pool.includes(3)) || (i && !i.pool.includes(3) ? i : null);
  }, [e.fits, fogRef?.model, i]);

  let afterModel = x.useMemo(() => {
    if (fogRef?.model) {
      let found = e.fits.find((f) => f.pool.includes(3) && f.id > fogRef.model);
      if (found) return found;
    }
    return i && i.pool.includes(3) ? i : e.fits.find((f) => f.pool.includes(3)) || null;
  }, [e.fits, fogRef?.model, i]);

  let signY = fogRef?.y ?? bT[e.route][0];
  let signId = fogRef?.id ?? uE(e.route, 0);
  let signRes = fogRef?.res ?? e.res;
  let hasFogPool = e.pool.includes(3);

  let comparison = x.useMemo(() => {
    let crop = tE(signY, signId, 3, signRes);
    let bPred = beforeModel ? sE(beforeModel, crop) : null;
    let aPred = afterModel ? sE(afterModel, crop) : null;
    let bTest = beforeModel ? cE(beforeModel, 3, signRes) : null;
    let aTest = afterModel ? cE(afterModel, 3, signRes) : null;
    let diff = bPred && aPred && bTest && aTest ? {
      beforeId: beforeModel.id,
      afterId: afterModel.id,
      beforePred: bPred.b,
      afterPred: aPred.b,
      beforeConf: bPred.confidence,
      afterConf: aPred.confidence,
      beforeWrong: bPred.wrong,
      afterWrong: aPred.wrong,
      beforeCorrect: bTest.correct,
      afterCorrect: aTest.correct,
      total: bTest.N
    } : null;
    return { crop, bPred, aPred, bTest, aTest, diff };
  }, [signY, signId, signRes, beforeModel?.id, afterModel?.id]);

  if (e.weather !== 3 && !fogRef) return null;
  let { crop, bPred, aPred, bTest, aTest, diff } = comparison;
  let needsRetrain = hasFogPool && (!i || !i.pool.includes(3));

  return W.jsxs(`div`, {
    className: `cityFogCard`,
    children: [
      W.jsxs(`div`, {
        className: `line spread`,
        children: [
          W.jsx(`b`, { children: G(`Sis deneyi · Aynı tabela|Fog test · Same sign`) }),
          W.jsx(`span`, { className: `tag`, children: G(hT[signY]) })
        ]
      }),
      W.jsxs(`div`, {
        className: `cityFogCols`,
        children: [
          W.jsxs(`div`, {
            className: `cityFogCol`,
            children: [
              W.jsx(`small`, { children: G(`Sis örneği öncesi|Before fog examples`) }),
              W.jsx(`img`, { src: crop.img, alt: G(`Sisli tabela|Foggy sign`), width: 48, height: 48 }),
              bPred ? W.jsxs(W.Fragment, {
                children: [
                  W.jsxs(`b`, { className: bPred.wrong ? `isBadTxt` : `isGoodTxt`, children: [`V`, beforeModel.id, ` · `, G(hT[bPred.b])] }),
                  W.jsxs(`small`, { children: [G(`Güven|Conf.`), ` `, K(bPred.confidence, 1)] }),
                  W.jsxs(`small`, { children: [G(`Sis testi|Fog test`), `: `, bTest.correct, `/`, bTest.N] })
                ]
              }) : W.jsx(`small`, { children: G(`Önce sissiz modeli eğit.|Train a no-fog model first.`) })
            ]
          }),
          W.jsxs(`div`, {
            className: `cityFogCol`,
            children: [
              W.jsx(`small`, { children: G(`Sis örneği sonrası|After fog examples`) }),
              W.jsx(`img`, { src: crop.img, alt: G(`Sisli tabela|Foggy sign`), width: 48, height: 48 }),
              aPred ? W.jsxs(W.Fragment, {
                children: [
                  W.jsxs(`b`, { className: aPred.wrong ? `isBadTxt` : `isGoodTxt`, children: [`V`, afterModel.id, ` · `, G(hT[aPred.b])] }),
                  W.jsxs(`small`, { children: [G(`Güven|Conf.`), ` `, K(aPred.confidence, 1)] }),
                  W.jsxs(`small`, { children: [G(`Sis testi|Fog test`), `: `, aTest.correct, `/`, aTest.N] })
                ]
              }) : W.jsx(`small`, {
                className: needsRetrain ? `pending` : ``,
                children: G(needsRetrain
                  ? `Sis eklendi. Yeni örneklerin çalışması için yeniden eğit ve yükle.|Fog added. Retrain and deploy so the new examples take effect.`
                  : `“Bu havayı ekle”ye basıp yeniden eğitince burada görünür.|Add fog and retrain to compare here.`)
              })
            ]
          })
        ]
      }),
      diff && W.jsx(`p`, { className: `cityFogDiff`, children: cityFogDiffText(diff) })
    ]
  });
}

function dL({ s: e, u: t, fit: n, open: r, m: i, toggle: a, reset: o, map: s }) {
  let c = e.weather;
  let l = !i || iE(i) !== iE(e);
  let u = e.pool.includes(c);
  return W.jsxs(`aside`, {
    className: `panel roadControls`,
    children: [
      W.jsxs(`div`, {
        className: `line spread`,
        children: [
          W.jsx(`h3`, { children: G(`Tabela okuma|Sign reader`) }),
          W.jsx(`span`, { className: `tag ` + (i ? `good` : ``), children: i ? `V` + i.id : G(`Model yok|No model`) })
        ]
      }),
      W.jsx(`div`, {
        className: `visionStrip`,
        children: hT.map((t2, n2) => W.jsxs(`button`, {
          onClick: () => r(`sample`, n2),
          title: G(t2),
          children: [
            W.jsx(`img`, { src: tE(n2, 100 + n2, c, e.res).img, alt: G(t2) }),
            W.jsx(`small`, { children: G(t2) })
          ]
        }, n2))
      }),
      W.jsx(sL, { s: e, u: t }),
      W.jsxs(`div`, {
        className: `line spread trainingNum`,
        children: [
          W.jsxs(`span`, { children: [W.jsx(ln, {}), ` `, aE(e).length, ` `, G(`örnek|examples`)] }),
          W.jsxs(`button`, {
            className: `textAction`,
            disabled: u,
            onClick: () => t({ pool: [...e.pool, c] }, `addWeather`, null, c + ``),
            children: [u ? W.jsx(H, {}) : W.jsx(Sa, {}), G(u ? `Havuzda|In set` : `Bu havayı ekle|Add this weather`)]
          })
        ]
      }),
      l && i && W.jsxs(`div`, {
        className: `cityRetrainAlert`,
        role: `status`,
        children: [
          W.jsx(`b`, { children: G(`Yeniden eğitim gerekiyor|Retraining required`) }),
          W.jsx(`span`, {
            children: G(
              `Eğitim seti değişti, ancak araç hâlâ V${i.id} sürümünü kullanıyor. Yeni örneklerin etkili olması için modeli yeniden eğitip yükle.|The training set changed, but the car still runs V${i.id}. Retrain and deploy so the new examples take effect.`
            )
          })
        ]
      }),
      W.jsxs(`button`, {
        className: `accent full deployBtn` + (l && i ? ` pulseRetrain` : ``),
        disabled: !nL(e),
        onClick: n,
        children: [
          W.jsx(bc, {}),
          G(i ? (l ? `Yeniden eğit ve yükle|Retrain and deploy` : `Modeli yeniden eğit|Retrain model`) : `Eğit ve araca yükle|Train and deploy`)
        ]
      }),
      i && W.jsxs(`div`, {
        className: `loadedPanel`,
        children: [
          W.jsxs(`small`, { children: [`V`, i.id, ` · `, EI(i)] }),
          W.jsxs(`b`, { children: [K(i.score), ` `, W.jsxs(`span`, { children: [G(gT[i.trainWeather]), ` · `, Math.round(i.score * 40), `/40`] })] })
        ]
      }),
      W.jsx(CityFogCompareCard, { s: e, m: i }),
      W.jsx(uL, { s: e, u: t }),
      W.jsxs(`details`, {
        className: `cityAdvanced`,
        children: [
          W.jsx(`summary`, { children: G(`Gelişmiş ayarlar · Hız, rotalar, otomatik devam|Advanced · Speed, routes, auto resume`) }),
          W.jsxs(`div`, {
            className: `cityAdvBody`,
            children: [
              W.jsx(wd, {
                text: `Diğer rotalar|Other routes`,
                children: W.jsx(`select`, {
                  "aria-label": G(`Rota|Route`),
                  value: e.route,
                  onChange: (e2) => o(+e2.target.value),
                  children: yT.map((e2, t2) => W.jsxs(`option`, { value: t2, children: [G(`Rota|Route`), ` `, t2 + 1, ` · `, G(e2)] }, t2))
                })
              }),
              W.jsx(bd, { label: `Hedef hız|Target speed`, min: 10, max: 60, value: e.speed, unit: ` ` + rL(), set: (e2) => t({ speed: e2 }) }),
              W.jsxs(`div`, {
                className: `line cityAdvToggles`,
                children: [
                  W.jsxs(`button`, {
                    className: e.slow ? `chosen` : ``,
                    "aria-pressed": !!e.slow,
                    onClick: () => t({ slow: !e.slow }),
                    children: [W.jsx(cc, {}), G(`Yavaş çekim|Slow motion`)]
                  }),
                  W.jsxs(`button`, {
                    className: e.auto ? `chosen` : ``,
                    "aria-pressed": !!e.auto,
                    onClick: () => t({ auto: !e.auto, hold: false }),
                    children: [W.jsx(ba, {}), G(`Otomatik devam|Auto resume`)]
                  })
                ]
              }),
              W.jsxs(`button`, {
                className: `textAction`,
                onClick: () => r(`settings`),
                children: [W.jsx(hs, {}), G(`Trafik ve görüntü|Traffic and graphics`)]
              })
            ]
          })
        ]
      }),
      W.jsx(`div`, { className: `line spread ctrlFoot`, children: W.jsx(lL, {}) })
    ]
  });
}

function fL({ s: e, u: t, close: n, map: r }) {
  return W.jsxs(Sd, {
    title: `Trafik ve görüntü|Traffic and graphics`,
    close: n,
    kind: `tone1`,
    children: [
      W.jsx(bd, { label: `Trafik yoğunluğu|Traffic density`, min: 0, max: 8, value: e.trafficCount, set: (e2) => t({ trafficCount: e2 }) }),
      W.jsx(wd, {
        text: `Yaya sayısı|Pedestrians`,
        children: W.jsx(yd, { label: `Yaya sayısı|Pedestrians`, list: [`Az|Few`, `Orta|Medium`, `Çok|Many`], value: e.density ?? 2, set: (e2) => t({ density: e2 }) })
      }),
      W.jsx(bd, { label: `Kamera kırpımı|Camera crop`, value: e.res, min: 10, max: 96, step: 2, set: (e2) => t({ res: e2 }), unit: ` px` }),
      W.jsx(`small`, { children: G(`Bu, levha kırpımının çözünürlüğüdür. Modelin girişi her zaman 10 × 10 pikseldir.|Crop resolution changes. The model always receives 10 × 10 pixels.`) }),
      W.jsx(wd, {
        text: `Grafik kalitesi|Graphic quality`,
        children: W.jsx(yd, { label: `Grafik kalitesi|Graphic quality`, list: [`Düşük|Low`, `Orta|Medium`, `Yüksek|High`], value: e.quality, set: (e2) => t({ quality: e2 }) })
      }),
      r && !e.map && W.jsx(q, {
        type: `plain`,
        icon: hi,
        children: `Bu tarayıcıda 3B grafikler açılamadı. Sürüş ve tüm görevler 2B haritada çalışır.|3D graphics could not start in this browser. Driving and all missions work in the 2D map.`
      }),
      W.jsxs(`label`, {
        className: `checkOpt`,
        children: [W.jsx(`input`, { type: `checkbox`, checked: !!e.map, onChange: (e2) => t({ map: e2.target.checked, cam: 0 }) }), G(`Hafif 2B şehir görünümü|Lightweight 2D map`)]
      }),
      W.jsxs(`label`, {
        className: `checkOpt`,
        children: [W.jsx(`input`, { type: `checkbox`, checked: !!e.annotations || e.cam === 3, onChange: (n2) => t({ annotations: n2.target.checked, cam: e.cam === 3 && !n2.target.checked ? 0 : e.cam }) }), G(`Simülatörün mesafe etiketleri|Simulator distance labels`)]
      }),
      W.jsxs(`label`, {
        className: `checkOpt`,
        children: [W.jsx(`input`, { type: `checkbox`, checked: !!e.auto, onChange: (e2) => t({ auto: e2.target.checked }) }), G(`Duruşlardan sonra otomatik devam|Auto resume after stops`)]
      }),
      W.jsx(q, {
        type: `plain`,
        children: G(`Takip kamerasını sürükle. Çift tıklama kamerayı ortalar. Araç her kontrol noktasında yavaşlar. Otomatik devam açıkken güvenlik duruşları üç saniyedir.|Drag to orbit. Double-click to recenter. The vehicle slows down at each checkpoint. Auto resume uses a three-second safety pause.`)
      }),
      W.jsx(`button`, { className: `full accent`, onClick: n, children: G(`Uygula|Done`) })
    ]
  });
}

function pL({ s: e, replay: t, compact: n = false }) {
  let r = e.logs.length;
  return W.jsxs(`div`, {
    className: `routeTimelineWrap`,
    children: [
      W.jsxs(`div`, {
        className: `line spread routeTimelineMeta`,
        children: [
          W.jsxs(`small`, { children: [G(`198 m rota · 8 kontrol noktası|198 m route · 8 checkpoints`), ` · `, r, `/8`] }),
          W.jsxs(`small`, { children: [Math.min(198, Math.floor(e.distance)), ` / 198 m`] })
        ]
      }),
      W.jsxs(`div`, {
        className: `routeTimeline ` + (n ? `compact` : ``),
        children: [
          W.jsxs(`div`, {
            className: `roadPath`,
            children: [
              W.jsx(`i`, { style: { width: Math.min(100, e.distance / 198 * 100) + `%` } }),
              W.jsx(`span`, { style: { left: Math.min(100, e.distance / 198 * 100) + `%` } })
            ]
          }),
          bT[e.route].map((n2, i) => {
            let a = e.logs[i];
            let o = !a && i === r;
            return W.jsxs(`button`, {
              disabled: !a,
              title: _T[i] + ` · ` + wI(i) + ` m`,
              "aria-label": G(`Kontrol noktası|Checkpoint`) + ` ` + (i + 1) + ` (` + wI(i) + ` m)` + (a ? ` · ` + aL(a) : ``),
              className: `pin ` + (a ? iL(a) : o ? `coming` : ``) + (a && e.replay === i ? ` reviewed` : ``),
              onClick: () => t(i),
              children: [
                W.jsx(`span`, { children: a ? (a.wrong ? W.jsx(sl, {}) : a.unc ? `?` : W.jsx(H, {})) : i + 1 }),
                W.jsxs(`small`, { children: [wI(i), ` m`] })
              ]
            }, i);
          }),
          W.jsxs(`div`, {
            className: `routeFinish` + (e.distance >= 198 ? ` done` : ``),
            children: [W.jsx(ir, {}), W.jsx(`small`, { children: `198 m` })]
          })
        ]
      })
    ]
  });
}

function CityStopFlowCard({ s: e, ev, toggle, replay }) {
  if (!ev) return null;
  let crop = tE(ev.y, uE(ev.route, ev.index), ev.weather, ev.res);
  let rule = cityBrakeRule(ev);
  return W.jsxs(`div`, {
    className: `cityStopFlow`,
    "data-stop-index": ev.index,
    children: [
      W.jsxs(`div`, {
        className: `line spread cityFlowHeader`,
        children: [
          W.jsxs(`div`, {
            className: `line`,
            children: [
              W.jsxs(`span`, { className: `tag ` + iL(ev), children: [`#`, ev.index + 1, ` · `, wI(ev.index), ` m`] }),
              W.jsx(`b`, { children: G(`Duruş akışı: Kamera → Tahmin → Güven → Karar|Stop flow: Camera → Prediction → Confidence → Decision`) })
            ]
          }),
          W.jsxs(`div`, {
            className: `line cityFlowActions`,
            children: [
              W.jsxs(`button`, {
                className: `primary cityResumeBtn`,
                onClick: toggle,
                children: [W.jsx(ba, {}), G(`Devam et|Resume`)]
              }),
              W.jsxs(`button`, {
                className: `textAction`,
                onClick: () => replay(ev.index),
                children: [G(`Kararı incele|Inspect decision`), W.jsx(dt, {})]
              })
            ]
          })
        ]
      }),
      W.jsxs(`div`, {
        className: `cityFlowSteps`,
        children: [
          W.jsxs(`div`, {
            className: `cityFlowStep`,
            children: [
              W.jsx(`small`, { className: `cityFlowLabel`, children: G(`1. Kamera karesi|1. Camera frame`) }),
              W.jsxs(`div`, {
                className: `cityFlowThumbRow`,
                children: [
                  W.jsx(`img`, { src: crop.img, alt: G(`Kamera karesi|Camera frame`), className: `cityFlowCrop` }),
                  W.jsx(`img`, { src: crop.tiny, alt: `10 × 10`, className: `pixels cityFlowTiny` })
                ]
              }),
              W.jsxs(`small`, { children: [_T[ev.index], ` · `, G(gT[ev.weather]), ` · `, G(`Gerçek|True`), `: `, G(hT[ev.y])] })
            ]
          }),
          W.jsx(`div`, { className: `cityFlowArrow`, "aria-hidden": `true`, children: `→` }),
          W.jsxs(`div`, {
            className: `cityFlowStep`,
            children: [
              W.jsx(`small`, { className: `cityFlowLabel`, children: G(`2. Tahmin (Model)|2. Prediction (Model)`) }),
              W.jsxs(`div`, {
                className: `line`,
                children: [
                  W.jsx(cL, { y: ev.b, size: 38 }),
                  W.jsxs(`div`, {
                    children: [
                      W.jsx(`b`, { children: G(hT[ev.b]) }),
                      W.jsxs(`small`, { children: [`V`, ev.model, ` · `, G(rule.classificationText)] })
                    ]
                  })
                ]
              })
            ]
          }),
          W.jsx(`div`, { className: `cityFlowArrow`, "aria-hidden": `true`, children: `→` }),
          W.jsxs(`div`, {
            className: `cityFlowStep cityFlowStepConf`,
            children: [
              W.jsx(`small`, { className: `cityFlowLabel`, children: G(`3. Güven ve eşik|3. Confidence & threshold`) }),
              W.jsx(CityThresholdBar, { confidence: ev.confidence, threshold: ev.threshold, compact: true })
            ]
          }),
          W.jsx(`div`, { className: `cityFlowArrow`, "aria-hidden": `true`, children: `→` }),
          W.jsxs(`div`, {
            className: `cityFlowStep ` + (rule.stop ? `isStopStep` : `isGoStep`),
            children: [
              W.jsx(`small`, { className: `cityFlowLabel`, children: G(`4. Sürüş kararı (Kural)|4. Driving decision (Rule)`) }),
              W.jsx(`b`, { children: G(rule.action) }),
              W.jsx(`small`, { children: G(rule.rules[0]?.title || rule.summary) })
            ]
          })
        ]
      })
    ]
  });
}

function mL({ s: e, u: t, m: n, toggle: r, reset: i, open: a, onMove: o, wide: s, W: c, active: l, map: u, setMap: d, fit: f, replay: p, changePanel: m, paused: h }) {
  let g = e.light || `red`;
  let _ = e.distance;
  let v = (e.running && e.velocity) || 0;
  let y = _ >= 198;
  let b = e.logs.length;
  iD(_);
  let x2 = Math.max(0, (b < 8 ? wI(b) : 198) - _);
  let S = e.logs.at(-1);
  let C = S && S.stop && Math.abs(_ - wI(S.index)) < 0.01 && !e.running;
  let w = !!e.auto && !!e.hold;
  let T = y
    ? G(`Rota tamamlandı|Route complete`)
    : e.running
      ? (e.waiting ? G(`Yeşil ışık bekleniyor|Waiting for green`) : G(`Otonom sürüş|Self-driving`))
      : G(w ? `Güvenlik duruşu|Safety stop` : _ > 0 ? `Duraklatıldı|Paused` : n ? `Sürüşe hazır|Ready to drive` : `Eğitim bekleniyor|Awaiting model`);
  let showStopFlow = !y && !e.running && b > 0 && S && (C || b === 1);
  let driveBtnClass = `primary driveGo` + (y ? ` isReportHighlight` : (!e.running && !w && _ > 0 ? ` isResumeHighlight` : ``));

  return W.jsxs(`section`, {
    className: `roadStage ` + (s ? `wideDrive` : ``),
    hidden: !l,
    children: [
      W.jsxs(`div`, {
        className: `world`,
        children: [
          W.jsx(_I, { s: e, t: G, onMode: d, onMove: o, suspended: h || !l }),
          W.jsxs(`div`, {
            className: `speedPod hud`,
            children: [
              W.jsx(`span`, {
                className: `trafficCircle`,
                title: G(CI[g]),
                "aria-label": G(CI[g]),
                children: [`red`, `amber`, `green`].map((e2) => W.jsx(`i`, { className: g === e2 ? e2 : `` }, e2))
              }),
              W.jsx(`b`, { children: Math.round(v * 3.6) }),
              W.jsx(`small`, { children: rL() }),
              W.jsx(`em`, {}),
              Math.floor(_),
              ` / 198 m`
            ]
          }),
          W.jsxs(`div`, {
            className: `roadBtns`,
            children: [
              !u && W.jsx(vd, {
                icon: bo,
                onClick: () => t(e.cam === 3 ? { cam: 0, annotations: false } : { annotations: !e.annotations }),
                active: !!e.annotations || e.cam === 3,
                label: `Mesafe etiketleri|Distance labels`
              }),
              W.jsx(vd, { icon: rs, label: `Trafik ve görüntü|Traffic and graphics`, onClick: () => a(`settings`) }),
              W.jsx(vd, { icon: s ? xi : _i, label: s ? `Daralt|Collapse` : `Genişlet|Expand`, onClick: () => c(!s) })
            ]
          }),
          (e.cam === 3 || e.annotations) && !u && e.cam !== 2 && W.jsxs(`span`, {
            className: `hud sensorLabel`,
            children: [W.jsx(So, {}), G(`Simülasyon etiketleri|Simulation labels`)]
          }),
          W.jsx(`div`, {
            className: `driveNotice hud ` + (C ? `atStop` : y ? `atFinish` : ``),
            children: y
              ? W.jsxs(W.Fragment, {
                  children: [
                    W.jsx(gc, {}),
                    T,
                    W.jsxs(`button`, { className: `cityNoticePrimary`, onClick: () => m(4), children: [G(`Rapor|Report`), ` `, W.jsx(F, {})] })
                  ]
                })
              : e.waiting && e.running
                ? W.jsxs(W.Fragment, { children: [W.jsx(cc, {}), T] })
                : C
                  ? W.jsxs(W.Fragment, {
                      children: [
                        W.jsx(cL, { y: S.y, size: 26 }),
                        W.jsx(`b`, { children: aL(S) }),
                        ` · `,
                        K(S.confidence),
                        W.jsx(`button`, { className: `cityNoticePrimary`, onClick: r, children: G(`Devam et|Resume`) }),
                        W.jsx(`button`, { onClick: () => p(b - 1), children: G(`İncele|Review`) })
                      ]
                    })
                  : W.jsxs(W.Fragment, {
                      children: [W.jsx(`span`, { className: `liveLamp` }), T, e.running && b < 8 ? ` · ` + Math.ceil(x2) + ` m` : null]
                    })
          }),
          e.cam === 0 && !e.running && _ === 0 && !u && W.jsxs(`span`, { className: `orbitTip hud`, children: [W.jsx(lo, {}), G(`Sürükle|Drag`)] }),
          e.slow && W.jsx(`span`, { className: `hud slowTag`, children: `0,5×` })
        ]
      }),
      W.jsxs(`div`, {
        className: `underRoad`,
        children: [
          W.jsxs(`div`, {
            className: `line roadAction`,
            children: [
              W.jsxs(`button`, {
                className: driveBtnClass,
                onClick: r,
                children: [
                  y ? W.jsx(Tn, {}) : (e.running || w ? W.jsx(ga, {}) : W.jsx(ba, {})),
                  y
                    ? G(`Raporu aç|Open report`)
                    : e.running || w
                      ? G(`Duraklat|Pause`)
                      : _ > 0
                        ? G(`Devam et|Resume`)
                        : G(nL(e) ? `Sürüşü başlat|Start drive` : `Örnek ekle|Add samples`)
                ]
              }),
              W.jsx(vd, { icon: mo, label: `Başa dön|Restart`, onClick: () => i(e.route) }),
              W.jsxs(`span`, {
                className: `tag cityRouteBadge`,
                title: G(`Diğer rotalar Gelişmiş ayarlarda|Other routes are in Advanced controls`),
                children: [G(`Rota|Route`), ` `, e.route + 1, ` · `, G(yT[e.route])]
              }),
              s && !n && W.jsx(`button`, { className: `accent`, disabled: !nL(e), onClick: f, children: G(`Eğit ve araca yükle|Train and deploy`) }),
              u
                ? W.jsxs(`button`, { onClick: () => a(`settings`), children: [W.jsx(hi, {}), G(`2B görünüm|2D map`)] })
                : W.jsx(yd, { label: `Kamera|Camera`, compact: true, list: yI, value: e.cam, set: (e2) => t({ cam: e2 }) })
            ]
          }),
          W.jsx(pL, { s: e, replay: p, compact: s }),
          showStopFlow && W.jsx(CityStopFlowCard, { s: e, ev: S, toggle: r, replay: p }),
          y && W.jsxs(`div`, {
            className: `cityFinishBanner`,
            children: [
              W.jsxs(`div`, {
                children: [
                  W.jsx(`b`, { children: G(`198 m tamamlandı · 8/8 kontrol noktası kaydedildi|198 m finished · 8/8 checkpoints recorded`) }),
                  W.jsx(`small`, { children: G(`Raporu açıp bir olayın kamera karesini ve uygulanan kuralı incele.|Open the report to inspect a checkpoint’s camera frame and applied rule.`) })
                ]
              }),
              W.jsxs(`div`, {
                className: `line`,
                children: [
                  W.jsxs(`button`, { className: `primary`, onClick: () => m(4), children: [W.jsx(Tn, {}), G(`Raporu aç|Open report`)] }),
                  W.jsxs(`button`, { onClick: () => i(e.route), children: [W.jsx(mo, {}), G(`Tekrar sür|Drive again`)] })
                ]
              })
            ]
          }),
          s && W.jsx(sL, { s: e, u: t })
        ]
      })
    ]
  });
}

function hL({ s: e, i: t }) {
  let n = TI(e);
  let r = tE(t, 100 + t, e.weather, e.res);
  let i = n ? sE(n, r, true) : null;
  return W.jsxs(W.Fragment, {
    children: [
      W.jsxs(`div`, { className: `line spread`, children: [W.jsx(`h3`, { children: G(hT[t]) }), W.jsx(`span`, { className: `tag`, children: G(gT[e.weather]) })] }),
      W.jsx(gL, { a: r, f: n, result: i }),
      W.jsx(q, { type: `plain`, children: G(`Bu görüntü mevcut hava ayarına göre üretilir. Karar kaydındaki her görüntü, karşılaşılan gerçek simülasyon örneğidir.|Generated with your weather setting. Decision logs use the individual sample encountered at each checkpoint.`) })
    ]
  });
}

function gL({ a: e, f: t, result: n }) {
  let r = n?.sorted.slice(0, 3);
  return W.jsxs(`div`, {
    className: `pipeline`,
    children: [
      W.jsxs(`div`, {
        className: `line center spaced`,
        children: [
          W.jsxs(`div`, { children: [W.jsx(`img`, { src: e.img, alt: G(`Kamera kırpımı|Crop`) }), W.jsxs(`small`, { children: [e.res, ` × `, e.res, ` px`] })] }),
          W.jsx(F, {}),
          W.jsxs(`div`, { children: [W.jsx(`img`, { className: `pixels`, src: e.tiny, alt: `10 × 10` }), W.jsx(`small`, { children: `10 × 10 px` })] }),
          n && W.jsxs(W.Fragment, {
            children: [
              W.jsx(F, {}),
              W.jsxs(`div`, { children: [W.jsx(cL, { y: n.b, size: 73 }), W.jsxs(`small`, { children: [`V`, t.id, ` · `, K(n.confidence)] })] })
            ]
          })
        ]
      }),
      n && W.jsxs(W.Fragment, {
        children: [
          W.jsx(xd, { list: hT, palette: xI, p: n.p, hl: n.b }),
          W.jsx(`h4`, { children: G(`En yakın üç örnek|Three closest examples`) }),
          W.jsx(`div`, {
            className: `three nearCells`,
            children: r.map(({ a: e2, d: t2 }, n2) => W.jsxs(`div`, {
              children: [
                W.jsx(`img`, { src: e2.img, alt: G(hT[e2.label]) }),
                W.jsx(`b`, { children: G(hT[e2.label]) }),
                W.jsx(`small`, { children: G(gT[e2.w]) }),
                W.jsxs(`small`, { children: [G(`Fark|Gap`), ` · `, t2.toFixed(3)] })
              ]
            }, n2))
          }),
          W.jsx(`small`, {
            children: G(t.neighbors === 3
              ? `Her sınıfın en yakın üç örneğinin ortalama farkı kullanılır. Burada tüm sınıflar içindeki en yakın üç görüntü var.|Uses the mean gap of the closest three in each class. Shown here are the closest three across all classes.`
              : `Fark ne kadar küçükse örnek o kadar benzer. En yakın görüntünün etiketi tahmini belirler.|Smaller gaps mean more similarity. The label on the closest image determines the prediction.`)
          })
        ]
      })
    ]
  });
}

function _L({ s: e, u: t, m: n, fit: r, open: i }) {
  let a = e.weather;
  let o = aE(e);
  let s = eL(o);
  let c = e.pool.includes(a);
  let l = !n || iE(e) !== iE(n);
  let [u, d] = x.useState(null);
  let [f, p] = x.useState(false);
  let m = e.corrections || {};
  let h = Object.keys(m).filter((e2) => Math.floor(e2 / 16) === a && m[e2] !== e2 % 4).length;

  function g(e2, n2) {
    let r2 = { ...m };
    e2 % 4 === n2 ? delete r2[e2] : (r2[e2] = n2);
    t({ corrections: r2 }, `relabelSign`, null, e2 + `→` + n2);
    d(null);
  }

  return W.jsxs(`div`, {
    className: `cityGrid`,
    children: [
      W.jsxs(`section`, {
        className: `panel signShelf`,
        children: [
          W.jsxs(`div`, { className: `line spread gapBottom`, children: [W.jsx(`h3`, { children: G(`Levha koleksiyonu|Sign collection`) }), W.jsx(lL, {})] }),
          W.jsx(sL, { s: e, u: t }),
          W.jsxs(`div`, {
            className: `line spread gapTop`,
            children: [
              W.jsx(`p`, { children: G(`Bir görüntü seç. Etiketini değiştir veya eğitimden çıkar.|Select an image. Relabel it or remove it from training.`) }),
              W.jsxs(`button`, { className: `textAction ` + (f ? `isOn` : ``), onClick: () => p(!f), children: [W.jsx(vL, {}), G(`Etiket kontrolü|Check labels`)] })
            ]
          }),
          W.jsx(`div`, {
            className: `imageBatch`,
            children: Array.from({ length: 16 }, (e2, t2) => {
              let n2 = tE(t2 % 4, 700 + t2, a);
              let r2 = a * 16 + t2;
              let i2 = m[r2] ?? t2 % 4;
              return W.jsxs(`button`, {
                className: (i2 === -1 ? `excluded ` : ``) + (f && i2 !== n2.y ? `mismatch` : ``),
                onClick: () => d(r2),
                children: [
                  W.jsx(`img`, { src: n2.img, alt: `#` + (t2 + 1) }),
                  W.jsx(`span`, { children: G(i2 === -1 ? `Dışarıda|Excluded` : hT[i2]) }),
                  f && i2 !== n2.y && W.jsx(mc, {})
                ]
              }, t2);
            })
          }),
          W.jsxs(`div`, {
            className: `line spread`,
            children: [
              W.jsxs(`button`, {
                onClick: function () {
                  t({ pool: c ? e.pool.filter((e2) => e2 !== a) : [...e.pool, a] }, `weatherPool`, null, a + ``);
                },
                className: c ? `` : `accent`,
                children: [c ? W.jsx(sl, {}) : W.jsx(Sa, {}), G(c ? `Havuzdan çıkar|Remove weather` : `Bu havayı ekle|Add this weather`)]
              }),
              W.jsxs(`button`, {
                disabled: !h,
                className: `textAction`,
                onClick: () => t({ corrections: Object.fromEntries(Object.entries(m).filter(([e2]) => Math.floor(e2 / 16) !== a)) }, `resetLabels`),
                children: [W.jsx(mo, {}), G(`Etiketleri düzelt|Restore labels`)]
              })
            ]
          })
        ]
      }),
      W.jsxs(`aside`, {
        className: `panel signOptions`,
        children: [
          W.jsxs(`div`, { className: `line spread`, children: [W.jsx(`h3`, { children: G(`Eğitim havuzu|Training pool`) }), W.jsxs(`span`, { className: `tag`, children: [o.length, ` `, G(`görsel|images`)] })] }),
          W.jsx(`div`, {
            className: `line gapTop gapBottom`,
            children: gT.map((n2, r2) => {
              let i2 = vI[r2];
              return W.jsxs(`button`, {
                "aria-pressed": e.pool.includes(r2),
                className: `smallSky ` + (e.pool.includes(r2) ? `chosen` : ``),
                title: G(n2),
                "aria-label": G(`Havuz|Pool`) + ` · ` + G(n2),
                onClick: () => t({ pool: e.pool.includes(r2) ? e.pool.filter((e2) => e2 !== r2) : [...e.pool, r2] }, `toggleWeather`),
                children: [W.jsx(i2, {}), G(n2), e.pool.includes(r2) ? W.jsx(H, {}) : W.jsx(Sa, {})]
              }, r2);
            })
          }),
          W.jsx(xd, { list: hT, p: s.map((e2) => e2 / Math.max(...s, 1)), palette: xI, fn: (e2) => Math.round(e2 * Math.max(...s, 1)) }),
          W.jsx(wd, {
            text: `Parlaklığı dengele|Normalise brightness`,
            children: W.jsx(yd, { label: `Parlaklık|Brightness`, compact: true, list: [`Ham görüntü|Original`, `Dengelenmiş|Normalised`], value: e.normalize || 0, set: (e2) => t({ normalize: e2 }, `normalize`) })
          }),
          W.jsx(`small`, { children: G(`Dengeleme, renk değerlerini ortalama parlaklık ve dağılıma göre ölçekler. Gece ve sis sonuçlarını incele.|Normalisation rescales pixel values by their mean and spread. Compare night and fog results.`) }),
          W.jsx(wd, {
            text: `Her sınıftan en yakın|Nearest per class`,
            children: W.jsx(yd, { label: `Komşu sayısı|Neighbours`, compact: true, list: [`1 örnek|1 example`, `3 örnek|3 examples`], value: +(e.neighbors === 3), set: (e2) => t({ neighbors: e2 ? 3 : 1 }, `neighbors`) })
          }),
          !nL(e) && W.jsxs(q, { type: `warn`, children: [G(`Her levha türü için gereken en az örnek sayısı|Minimum examples per sign class`), ` · `, e.neighbors || 1] }),
          l && n && W.jsx(`small`, { className: `pending`, children: G(`Eğitim havuzu değişti; araca geçmesi için yeniden eğit ve yükle.|Training pool changed; retrain and deploy to update the car.`) }),
          W.jsxs(`button`, {
            className: `accent full gapTop deployBtn`,
            disabled: !nL(e),
            onClick: r,
            children: [W.jsx(bc, {}), G(l && n ? `Yeniden eğit ve yükle|Retrain and deploy` : `Eğit ve araca yükle|Train and deploy`)]
          }),
          n && !l && W.jsxs(`small`, { className: `positive`, children: [`V`, n.id, ` · `, G(`Araçta yüklü|Deployed`)] })
        ]
      }),
      u != null && W.jsxs(Sd, {
        title: `#` + (u % 16 + 1) + ` · ` + G(gT[a]),
        close: () => d(null),
        kind: `tone1`,
        children: [
          W.jsx(`img`, { className: `singleSign`, alt: G(`Tabela örneği|Sign example`), src: tE(u % 4, 700 + u % 16, a).img }),
          W.jsx(`div`, {
            className: `two signChoice`,
            children: hT.map((e2, t2) => W.jsxs(`button`, {
              className: (m[u] ?? u % 4) === t2 ? `chosen` : ``,
              onClick: () => g(u, t2),
              children: [W.jsx(cL, { y: t2, size: 32 }), G(e2)]
            }, t2))
          }),
          f && W.jsxs(q, { children: [G(`Referans etiket|Reference label`), ` · `, G(hT[u % 4])] }),
          W.jsxs(`button`, { className: `error full gapTop`, onClick: () => g(u, -1), children: [W.jsx(uc, {}), G(`Bu örneği dışarıda bırak|Exclude sample`)] })
        ]
      })
    ]
  });
}

var vL = bo;

function yL({ s: e, u: t, m: n, changePanel: r, fit: i }) {
  let [a, o] = x.useState(e.weather);
  let [s, c] = x.useState(null);
  let [l, u] = x.useState(null);
  let [d, f] = x.useState(false);
  let [p, m] = x.useState(null);
  let h = e.bench;
  let g = n && h && h.id === n.id && (h.res == null || h.res === e.res);

  x.useEffect(() => {
    if (g && (!p || p._id !== n.id || p._res !== e.res)) {
      let calc = [0, 1, 2, 3].map((e2) => cE(n, e2, h.res ?? e.res));
      calc._id = n.id;
      calc._res = e.res;
      m(calc);
    }
  }, [g, n?.id, e.res]);

  let _ = g ? p : null;
  let lowest = _ ? cityLowestWeathers(_) : { minVal: 0, indices: [] };
  let tiedNames = lowest.indices.map((idx) => G(gT[idx])).join(`, `);
  let b = _?.[a];
  let S = b?.trials[s];
  let C = S && tE(S.y, S.id, a, e.res);

  return n ? W.jsxs(`div`, {
    className: `weatherLab`,
    children: [
      W.jsxs(`div`, {
        className: `panel`,
        children: [
          W.jsxs(`div`, {
            className: `line spread`,
            children: [
              W.jsxs(`div`, {
                children: [
                  W.jsx(`h3`, { children: G(`Tek model, dört hava|One model, four conditions`) }),
                  W.jsxs(`p`, {
                    children: [
                      W.jsxs(`span`, { className: `tag good`, children: [`V`, n.id] }),
                      ` `,
                      EI(n),
                      ` · `,
                      n.normalize ? G(`Dengelenmiş|Normalised`) : G(`Ham görüntü|Original`),
                      ` · `,
                      e.res,
                      ` px`
                    ]
                  })
                ]
              }),
              W.jsxs(`button`, {
                className: `accent`,
                disabled: d,
                onClick: () => {
                  f(true);
                  u(null);
                  c(null);
                  setTimeout(() => {
                    let r2 = [0, 1, 2, 3].map((t2) => cE(n, t2, e.res));
                    r2._id = n.id;
                    r2._res = e.res;
                    let i2 = {
                      id: n.id,
                      res: e.res,
                      total: r2[0].N,
                      corrects: r2.map((e2) => e2.correct),
                      scores: r2.map((e2) => e2.acc)
                    };
                    m(r2);
                    t({ bench: i2 }, `benchmark`, null, `V` + n.id);
                    f(false);
                    _d(1);
                  }, 60);
                },
                children: [W.jsx(it, {}), G(`Dört havayı test et|Test four conditions`)]
              })
            ]
          }),
          _ ? W.jsxs(W.Fragment, {
            children: [
              W.jsxs(`div`, {
                className: `cityBenchVersionBar`,
                children: [
                  W.jsxs(`span`, { className: `tag good`, children: [G(`Aynı model sürümü|Same model version`), ` · V`, n.id] }),
                  W.jsx(`small`, { children: G(`Her hava koşulu aynı 40 test tabelasıyla sınandı (doğru / toplam).|Each weather was tested on 40 held-out signs (correct / total).`) })
                ]
              }),
              W.jsx(`div`, {
                className: `four weatherCards`,
                children: _.map((t2, n2) => {
                  let r2 = vI[n2];
                  let i2 = lE(t2, e.threshold);
                  return W.jsxs(`button`, {
                    className: n2 === a ? `chosen` : ``,
                    onClick: () => { o(n2); c(null); },
                    children: [
                      W.jsxs(`div`, { className: `line spread`, children: [W.jsxs(`span`, { className: `line`, children: [W.jsx(r2, {}), W.jsx(`b`, { children: G(gT[n2]) })] }), W.jsxs(`small`, { className: `cityCardVer`, children: [`V`, n.id] })] }),
                      W.jsxs(`strong`, { className: `cityFraction`, children: [t2.correct, `/`, t2.N] }),
                      W.jsx(`small`, { className: `cityCardPct`, children: K(t2.acc, 1) }),
                      W.jsx(`div`, { className: `track`, children: W.jsx(`i`, { style: { width: t2.acc * 100 + `%` } }) }),
                      W.jsxs(`small`, { children: [G(`Eşik altı|Below threshold`), ` · `, i2.stops] }),
                      W.jsxs(`small`, { children: [G(`Eşik üstü hata|Errors ≥ threshold`), ` · `, i2.wrongHigh] })
                    ]
                  }, n2);
                })
              }),
              W.jsxs(`div`, {
                className: `line weatherPick`,
                children: [
                  W.jsx(`h4`, { children: G(`Doğruluğun en düşük olduğu hava hangisi?|Which condition has the lowest accuracy?`) }),
                  gT.map((e2, n2) => W.jsx(`button`, {
                    className: l === n2 ? (cityIsLowestWeather(_, n2) ? `good` : `bad`) : ``,
                    onClick: () => {
                      u(n2);
                      let ok = cityIsLowestWeather(_, n2);
                      t({ testedWeather: { ...h, guess: n2, ok, tiedLowest: lowest.indices.slice() } }, `difficultWeather`, ok ? 4 : null, n2 + ``);
                      _d(ok ? 1 : 3);
                    },
                    children: G(e2)
                  }, e2))
                ]
              }),
              l != null && W.jsx(q, {
                type: cityIsLowestWeather(_, l) ? `good` : `warn`,
                children: cityIsLowestWeather(_, l)
                  ? (lowest.indices.length > 1
                      ? G(`Doğru! En düşük değer (${_[l].correct}/${_[l].N}) birden çok havada eşit: ${tiedNames}. Eşit en düşük yanıtların hepsi geçerlidir.|Correct! Multiple conditions tied for the lowest score (${_[l].correct}/${_[l].N}): ${tiedNames}. All tied lowest answers are accepted.`)
                      : G(`Doğru! V${n.id} sürümünde en düşük sonuç ${G(gT[l])} (${_[l].correct}/${_[l].N}).|Correct! On V${n.id}, the lowest score is ${G(gT[l])} (${_[l].correct}/${_[l].N}).`))
                  : G(`Doğru/toplam sayılarını karşılaştır. Eşik altında kalan bir tahmin yine de doğru olabilir.|Compare the correct/total counts. A prediction under the threshold can still be correct.`)
              })
            ]
          }) : W.jsxs(`div`, {
            className: `emptyState`,
            children: [
              W.jsx(`div`, {
                className: `four skySamples`,
                children: vI.map((t2, n2) => W.jsxs(`div`, {
                  className: `box`,
                  children: [W.jsx(`img`, { src: tE(0, 319, n2, e.res).img, alt: G(gT[n2]) }), W.jsxs(`b`, { children: [W.jsx(t2, {}), ` `, G(gT[n2])] })]
                }, n2))
              }),
              W.jsx(`p`, { children: G(`Aynı 40 yeni levhayı dört hava koşulunda sınayacaksın. Her türden 10 levha var. Önce hangi koşulun zor olacağını tahmin et.|Try the same 40 new signs in four conditions, with ten of each type. Predict which condition will be hardest.`) })
            ]
          })
        ]
      }),
      _ && W.jsxs(`div`, {
        className: `cityGrid gapTop`,
        children: [
          W.jsxs(`section`, {
            className: `panel`,
            children: [
              W.jsxs(`div`, { className: `line spread`, children: [W.jsxs(`h3`, { children: [G(gT[a]), ` · `, G(`Kamera örnekleri|Camera samples`)] }), W.jsx(`small`, { children: G(`Bir örneği aç|Select one`) })] }),
              W.jsx(`div`, {
                className: `weatherTrials`,
                children: b.trials.map((t2, n2) => {
                  let below = cityThresholdRelation(t2.confidence, e.threshold).below;
                  return W.jsxs(`button`, {
                    "aria-label": `#` + (n2 + 1) + ` · ` + G(hT[t2.y]),
                    title: G(hT[t2.y]) + ` → ` + G(hT[t2.b]),
                    className: t2.wrong ? `bad` : below ? `warn` : `good`,
                    onClick: () => c(n2),
                    children: [
                      W.jsx(`img`, { src: tE(t2.y, t2.id, a, e.res).img, alt: `` }),
                      t2.wrong ? W.jsx(sl, {}) : below ? `?` : W.jsx(H, {})
                    ]
                  }, n2);
                })
              }),
              W.jsxs(`div`, {
                className: `line trialKey`,
                children: [
                  W.jsxs(`span`, { children: [W.jsx(H, {}), G(`Doğru|Correct`)] }),
                  W.jsxs(`span`, { children: [W.jsx(sl, {}), G(`Yanlış sınıflandırma|Misclassification`)] }),
                  W.jsxs(`span`, { children: [`? `, G(`Doğru ama düşük güven|Correct, low confidence`)] })
                ]
              })
            ]
          }),
          W.jsxs(`aside`, {
            className: `panel`,
            children: [
              W.jsx(`h3`, { children: G(`Eşiğin etkisi|Effect of the threshold`) }),
              W.jsx(uL, { s: e, u: t }),
              W.jsx(`p`, { children: G(`Burada eşik değişince sınıflandırma aynı kalır. İnceleme için kaç kez durulacağı değişir.|Changing this threshold keeps the classifications identical and only changes how often the car stops to review.`) }),
              W.jsxs(`div`, {
                className: `two gapTop gapBottom`,
                children: [
                  W.jsx(Td, { num: lE(b, e.threshold).correctLow, label: `Doğru ama düşük güven|Correct, low confidence` }),
                  W.jsx(Td, { num: lE(b, e.threshold).wrongHigh, label: `Eşiği geçen yanlış|Misclassifications ≥ threshold` })
                ]
              }),
              W.jsx(q, { type: `plain`, children: G(CITY_SIM_NOTE) })
            ]
          })
        ]
      }),
      s != null && S && W.jsxs(Sd, {
        title: G(gT[a]) + ` · #` + (s + 1),
        close: () => c(null),
        kind: `tone1`,
        children: [
          W.jsxs(q, { type: S.wrong ? `warn` : `good`, children: [G(`Gerçek|True`), ` · `, G(hT[S.y]), ` → `, G(hT[S.b]), ` · `, K(S.confidence, 1)] }),
          W.jsx(CityThresholdBar, { confidence: S.confidence, threshold: e.threshold }),
          W.jsx(gL, { a: C, f: n, result: sE(n, C, true) })
        ]
      })
    ]
  }) : W.jsx(bL, { fit: i, s: e, changePanel: r });
}

function bL({ s: e, fit: t, changePanel: n }) {
  return W.jsxs(`div`, {
    className: `emptyState panel`,
    children: [
      W.jsx(Tf, { size: 120 }),
      W.jsx(`h3`, { children: G(`Önce eğitip araca yükle|Train and deploy first`) }),
      W.jsx(`p`, { children: G(`Örnekleri seçip modeli hazırla. Ardından dört hava koşulunda test edebilirsin.|Select training examples. Then test the model in four weather conditions.`) }),
      W.jsx(`button`, { className: `accent deployBtn`, disabled: !nL(e), onClick: t, children: G(`Eğit ve araca yükle|Train and deploy`) }),
      W.jsx(`button`, { onClick: () => n(1), children: G(`Eğitim seti|Training set`) })
    ]
  });
}

function xL({ s: e, ev: t, modal: n = false }) {
  let r = e.fits.find((e2) => e2.id === t.model) || (t.modelPool ? { id: t.model, pool: t.modelPool, normalize: t.modelNormalize || 0, neighbors: t.modelNeighbors || 1 } : null);
  let i = tE(t.y, uE(t.route, t.index), t.weather, t.res);
  let a = r && sE(r, i, true);
  let [o, s] = x.useState(t.threshold);
  x.useEffect(() => { s(t.threshold); }, [t.runId, t.index, t.model, t.threshold, t.weather]);
  let rule = cityBrakeRule(t);
  let simRule = cityBrakeRule({ ...t, threshold: o });

  return W.jsxs(`div`, {
    className: `eventEntry ` + (n ? `isModal` : ``),
    children: [
      W.jsxs(`div`, {
        className: `line spread`,
        children: [
          W.jsxs(`h3`, { children: [_T[t.index], ` · `, wI(t.index), ` m`] }),
          W.jsx(`span`, { className: `tag ` + iL(t), children: aL(t) })
        ]
      }),
      t.y === 2 && t.changed && W.jsxs(`div`, {
        className: `cityPedHighlightBanner`,
        children: [W.jsx(H, {}), ` `, G(`Eşik değişikliğinden sonraki yaya olayı|Pedestrian event recorded after threshold change`)]
      }),
      W.jsxs(`div`, {
        className: `line entryFacts`,
        children: [
          W.jsxs(`small`, { children: [G(`Kayıt anındaki sürüm|Recorded version`), `: V`, t.model, ` · `, G(gT[t.weather]), ` · `, t.res, ` px`] }),
          W.jsxs(`small`, { children: [G(`Kayıt anındaki eşik|Recorded threshold`), `: `, K(t.threshold / 100)] }),
          W.jsxs(`small`, { children: [G(`Hız hedefi|Target`), ` · `, t.speed, ` `, rL()] })
        ]
      }),
      W.jsxs(`div`, {
        className: `line decisionTop`,
        children: [
          W.jsxs(`div`, {
            className: `cityCamSnapshot`,
            children: [
              W.jsx(`img`, { src: i.img, alt: G(`Kamera karesi|Camera frame`), width: 58, height: 58 }),
              W.jsxs(`div`, { children: [W.jsx(`small`, { children: G(`Kamera · Gerçek|Camera · True`) }), W.jsx(`h4`, { children: G(hT[t.y]) })] })
            ]
          }),
          W.jsx(F, {}),
          W.jsxs(`div`, {
            className: `cityCamSnapshot`,
            children: [
              W.jsx(cL, { y: t.b, size: 50 }),
              W.jsxs(`div`, {
                children: [
                  W.jsx(`small`, { children: G(`Model tahmini|Model prediction`) }),
                  W.jsxs(`h4`, { children: [G(hT[t.b]), ` · `, K(t.confidence, 1)] })
                ]
              })
            ]
          }),
          W.jsxs(`div`, {
            className: `cityBrakePill ` + (rule.stop ? `isStop` : `isGo`),
            children: [
              W.jsx(`small`, { children: G(`Fren kararı|Brake decision`) }),
              W.jsx(`h4`, { children: G(rule.action) })
            ]
          })
        ]
      }),
      W.jsx(CityThresholdBar, { confidence: t.confidence, threshold: t.threshold }),
      W.jsx(CityWhyCard, { ev: t }),
      W.jsxs(`div`, {
        className: `whatIf`,
        children: [
          W.jsx(bd, {
            label: `Karar için gereken en düşük güven farklı olsaydı?|What if the minimum confidence changed?`,
            min: 25,
            max: 100,
            value: o,
            format: (e2) => K(e2 / 100),
            set: s
          }),
          o !== t.threshold && W.jsx(CityThresholdBar, { confidence: t.confidence, threshold: o, compact: true }),
          W.jsxs(`small`, {
            children: [
              G(simRule.summary),
              ` `,
              G(`(Bu deneme kayıtlı V${t.model} / ${K(t.threshold / 100)} kaydını değiştirmez.)|(This preview does not change the saved V${t.model} / ${K(t.threshold / 100)} record.)`)
            ]
          })
        ]
      }),
      a ? W.jsx(gL, { a: i, f: r, result: a }) : W.jsxs(W.Fragment, {
        children: [W.jsx(`img`, { src: i.img, alt: G(`Kamera örneği|Camera sample`) }), W.jsx(xd, { list: hT, p: t.p, palette: xI })]
      }),
      W.jsx(lL, {})
    ]
  });
}

function SL({ s: e, logs: t, choose: n, selected: r, brief: i = false }) {
  let curRun = e?.runId ?? 0;
  return W.jsx(`div`, {
    className: `logList ` + (i ? `brief` : ``),
    children: t.map((e2, t2) => {
      let isPedChanged = e2.y === 2 && !!e2.changed;
      let isSafety100 = (e2.runId ?? 0) === curRun && e2.threshold === 100 && (e2.wrong || e2.unc);
      return W.jsxs(`button`, {
        className: (t2 === r ? `chosen ` : ``) + (isPedChanged ? `logPedChanged ` : ``) + (isSafety100 ? `logSafety100` : ``),
        "data-ped-changed": isPedChanged ? `true` : undefined,
        "data-safety-100": isSafety100 ? `true` : undefined,
        onClick: () => n(t2),
        children: [
          W.jsx(`span`, { className: `logNo ` + iL(e2), children: t2 + 1 }),
          W.jsx(cL, { y: e2.y, size: 42 }),
          W.jsxs(`div`, {
            className: `logMeta`,
            children: [
              W.jsxs(`b`, { children: [G(hT[e2.y]), ` → `, G(hT[e2.b])] }),
              W.jsxs(`small`, { children: [_T[e2.index ?? t2], ` · `, G(gT[e2.weather]), ` · V`, e2.model, ` · `, G(`Eşik|Min`), ` `, K(e2.threshold / 100)] }),
              W.jsxs(`div`, {
                className: `logBadges`,
                children: [
                  isPedChanged && W.jsx(`span`, { className: `logBadge ped`, children: G(`Eşik sonrası yaya|Crossing after change`) }),
                  e2.wrong && W.jsx(`span`, { className: `logBadge bad`, children: G(`Yanlış sınıflandırma|Misclassification`) }),
                  e2.unc && W.jsx(`span`, { className: `logBadge warn`, children: G(e2.wrong ? `Düşük güven|Low confidence` : `Doğru · Düşük güven|Correct · Low conf.`) })
                ]
              })
            ]
          }),
          W.jsx(`span`, { className: `push` }),
          W.jsx(`b`, { children: K(e2.confidence) }),
          W.jsx(dt, {})
        ]
      }, t2);
    })
  });
}

function CL({ logs: e }) {
  let t = e.filter((e2) => !e2.wrong).length;
  return W.jsxs(`div`, {
    className: `four driveStats`,
    children: [
      W.jsx(Td, { num: e.length ? t + `/` + e.length : `—`, label: `Doğru sınıflandırma|Correct` }),
      W.jsx(Td, { num: e.length - t, label: `Yanlış sınıflandırma|Misclassified` }),
      W.jsx(Td, { num: e.filter((e2) => e2.unc).length, label: `Düşük güven|Low confidence` }),
      W.jsx(Td, { num: e.filter((e2) => e2.stop).length, label: `Karar duruşu|Decision stops` })
    ]
  });
}

function wL({ s: e, u: t, replay: n, changePanel: r }) {
  let sel = Math.min(e.replay || 0, Math.max(0, e.logs.length - 1));
  let ev = e.logs[sel];
  return e.logs.length ? W.jsxs(`div`, {
    className: `logGrid`,
    children: [
      W.jsxs(`div`, {
        className: `panel`,
        children: [
          W.jsxs(`div`, {
            className: `line spread gapBottom`,
            children: [
              W.jsxs(`h3`, { children: [G(`Kararlar|Decisions`), ` · `, e.logs.length, `/8`] }),
              W.jsxs(`button`, { className: `textAction`, onClick: () => r(0), children: [W.jsx(et, {}), G(`Sürüşe dön|Back to drive`)] })
            ]
          }),
          W.jsx(CL, { logs: e.logs }),
          W.jsx(SL, { s: e, logs: e.logs, selected: sel, choose: (e2) => n(e2, false) })
        ]
      }),
      W.jsx(`div`, { className: `panel`, children: W.jsx(xL, { s: e, ev }, `${ev.runId || 0}-${ev.index}-${ev.model}-${ev.threshold}`) })
    ]
  }) : W.jsxs(`div`, {
    className: `panel emptyState`,
    children: [
      W.jsx(Tf, { size: 132 }),
      W.jsx(`h3`, { children: G(`İlk tabelayı görmeyi bekliyoruz|Waiting for the first sign`) }),
      W.jsx(`p`, { children: G(`Araca model yükle ve sürüşü başlat. İlk karar 11. metrede kaydedilir.|Load a model and start driving. The first decision is at 11 metres.`) }),
      W.jsx(`button`, { className: `accent`, onClick: () => r(0), children: G(`Sürüşe dön|Back to drive`) })
    ]
  });
}

function TL({ s: e, replay: t, changePanel: n, reset: r }) {
  let [i, a] = x.useState(-1);
  let [sel, setSel] = x.useState(0);
  let o = i < 0 ? e : (e.rides[i] || e);
  let s = o.logs || [];
  let c = (o.distance || 0) >= 198;
  let l = s.length > 0;
  let safeSel = Math.min(sel, Math.max(0, s.length - 1));
  let activeEv = l ? s[safeSel] : null;
  let activeCrop = activeEv ? tE(activeEv.y, uE(activeEv.route, activeEv.index), activeEv.weather, activeEv.res) : null;

  x.useEffect(() => {
    setSel(0);
  }, [i, e.runId]);

  return W.jsxs(`div`, {
    className: `tripReport`,
    children: [
      W.jsxs(`div`, {
        className: `panel`,
        children: [
          W.jsxs(`div`, {
            className: `line spread`,
            children: [
              W.jsxs(`div`, {
                children: [
                  W.jsx(`h3`, { children: G(`Sürüş raporu|Drive report`) }),
                  W.jsxs(`p`, { children: [G(`Rota|Route`), ` `, o.route + 1, ` · `, G(yT[o.route]), ` · `, Math.floor(o.distance), `/198 m · `, s.length, `/8`] })
                ]
              }),
              W.jsxs(`select`, {
                "aria-label": G(`Sürüş seç|Choose drive`),
                value: i,
                onChange: (e2) => a(+e2.target.value),
                children: [
                  W.jsx(`option`, { value: -1, children: G(`Şu anki rota|Current route`) }),
                  e.rides.map((e2, t2) => W.jsxs(`option`, { value: t2, children: [md(e2.ts), ` · `, G(yT[e2.route])] }, e2.ts))
                ]
              }),
              W.jsxs(`button`, {
                disabled: !l,
                onClick: function () {
                  cd(
                    [[G(`Rota|Route`), G(`Metre|Metre`), G(`Sürüm|Version`), G(`Hava|Weather`), G(`Çözünürlük|Resolution`), G(`Gerçek|True`), G(`Tahmin|Prediction`), G(`Puan|Score`), G(`En düşük güven|Min confidence`), G(`Düşük güven|Low confidence`), G(`Duruş|Stop`)],
                    ...s.map((e2) => [e2.route + 1, wI(e2.index), `V` + e2.model, G(gT[e2.weather]), e2.res, G(hT[e2.y]), G(hT[e2.b]), K(e2.confidence, 2), K(e2.threshold / 100), +e2.unc, +e2.stop])],
                    `Kodera-` + ed(U.who) + `-` + (o.route + 1)
                  );
                },
                children: [W.jsx(pn, {}), `CSV`]
              })
            ]
          }),
          W.jsx(`div`, { className: `gapTop`, children: W.jsx(CL, { logs: s }) }),
          l ? W.jsxs(`div`, {
            className: `reportGrid`,
            children: [
              W.jsxs(`section`, {
                children: [
                  W.jsxs(`div`, {
                    className: `line spread`,
                    children: [W.jsx(`h4`, { children: G(`8 kontrol noktasından birini seç|Select one of the checkpoints`) }), W.jsx(`small`, { children: G(`Güven|Conf.`) })]
                  }),
                  W.jsx(SL, {
                    s: e,
                    logs: s,
                    selected: safeSel,
                    choose: (e2) => {
                      setSel(e2);
                      t(e2, false, i);
                    },
                    brief: true
                  })
                ]
              }),
              W.jsxs(`aside`, {
                className: `cityReportLinkCard`,
                children: [
                  W.jsxs(`div`, {
                    className: `two gapBottom`,
                    children: [
                      W.jsx(Td, { num: tL(o.rideTime || 0) + ` ` + G(`sn|s`), label: `Hareket ve bekleme|Drive and wait` }),
                      W.jsx(Td, { num: tL(o.waitTime || 0) + ` ` + G(`sn|s`), label: `Işıkta bekleme|Light wait` })
                    ]
                  }),
                  activeEv && activeCrop && W.jsxs(`div`, {
                    className: `cityLinkedEvent`,
                    children: [
                      W.jsxs(`div`, {
                        className: `line spread`,
                        children: [
                          W.jsxs(`b`, { children: [G(`Seçilen olay|Selected event`), ` #`, activeEv.index + 1, ` · `, _T[activeEv.index], ` (`, wI(activeEv.index), ` m)`] }),
                          W.jsxs(`span`, { className: `tag`, children: [`V`, activeEv.model, ` · `, K(activeEv.threshold / 100)] })
                        ]
                      }),
                      W.jsxs(`div`, {
                        className: `cityLinkedCamRow`,
                        children: [
                          W.jsx(`img`, { src: activeCrop.img, alt: G(`Seçilen olayın kamera karesi|Selected event camera frame`), className: `cityLinkedCrop` }),
                          W.jsxs(`div`, {
                            className: `cityLinkedFacts`,
                            children: [
                              W.jsxs(`small`, { children: [G(`Kamera karesi · Gerçek|Camera frame · True`), `: `, W.jsx(`b`, { children: G(hT[activeEv.y]) })] }),
                              W.jsxs(`small`, { children: [G(`Model tahmini|Model prediction`), `: `, W.jsx(`b`, { children: G(hT[activeEv.b]) }), ` (`, K(activeEv.confidence, 1), `)`] }),
                              W.jsxs(`small`, { children: [G(`Hava|Weather`), `: `, G(gT[activeEv.weather]), ` · `, activeEv.res, ` px`] })
                            ]
                          })
                        ]
                      }),
                      W.jsx(CityThresholdBar, { confidence: activeEv.confidence, threshold: activeEv.threshold, compact: true }),
                      W.jsx(CityWhyCard, { ev: activeEv, compact: true }),
                      W.jsxs(`button`, {
                        className: `textAction gapTop`,
                        onClick: () => t(safeSel, true, i),
                        children: [G(`Tam incelemeyi aç|Open full breakdown`), W.jsx(dt, {})]
                      })
                    ]
                  }),
                  W.jsx(q, {
                    icon: c ? gc : ir,
                    type: c ? `good` : `plain`,
                    children: G(c
                      ? `Rota tamamlandı. Soldan bir olay seçtiğinde kamera karesi ve uygulanan kural burada bağlanır.|Route complete. Pick any event on the left to link its camera frame and applied rule here.`
                      : `Sürüş devam ediyor. Rapor yeni tabelalarda güncellenir.|Drive in progress. The report updates at each sign.`)
                  }),
                  W.jsx(`div`, {
                    className: `line gapTop`,
                    children: W.jsxs(`button`, {
                      className: `accent`,
                      onClick: () => {
                        c && i < 0 && r(e.route);
                        n(0);
                      },
                      children: [W.jsx(F, {}), G(c && i < 0 ? `Tekrar sür|Drive again` : `Sürüşe dön|Back to drive`)]
                    })
                  })
                ]
              })
            ]
          }) : W.jsxs(`div`, {
            className: `emptyState`,
            children: [
              W.jsx(Tf, { size: 118 }),
              W.jsx(`h3`, { children: G(`Henüz bir sürüş yok|No drive yet`) }),
              W.jsx(`button`, { className: `accent`, onClick: () => n(0), children: G(`Sürüşe geç|Open drive`) })
            ]
          })
        ]
      }),
      e.fits.length > 0 && W.jsxs(`section`, {
        className: `panel gapTop`,
        children: [
          W.jsx(`h3`, { children: G(`Model geçmişi|Model history`) }),
          W.jsx(`div`, {
            className: `fitTable`,
            children: e.fits.slice(0, 6).map((e2) => W.jsxs(`div`, {
              children: [
                W.jsxs(`span`, { className: `tag`, children: [`V`, e2.id] }),
                W.jsx(`b`, { children: EI(e2) }),
                W.jsxs(`small`, { children: [e2.normalize ? G(`Dengelenmiş|Normalised`) : G(`Ham|Original`), ` · k=`, e2.neighbors, ` · `, e2.res, `px`] }),
                W.jsx(`span`, { className: `push` }),
                W.jsxs(`b`, { children: [G(gT[e2.trainWeather]), ` · `, Math.round(e2.score * 40), `/40 (`, K(e2.score, 1), `)`] })
              ]
            }, e2.id))
          }),
          W.jsx(`small`, { children: G(`Bu sonuçlar her sürümün eğitim anında seçili olan hava için 40 ayrı test örneğinden ölçüldü. Farklı hava sonuçlarını doğrudan kıyaslarken dikkat et.|Each result uses 40 held-out examples in the selected weather at training time. Compare versions under matching conditions.`) })
        ]
      })
    ]
  });
}

function EL({ s: e, u: t, level: n, go: r }) {
  let { notify: i, cfg: a } = pd();
  let [o, s] = x.useState(null);
  let [c, l] = x.useState(false);
  let [u, d] = x.useState(!!e.map);
  let [f, p] = x.useState(null);
  let m = e.panel || 0;
  let h = e.distance >= 198;
  let g = TI(e);

  function _(e2, t2) {
    p(t2);
    s(e2);
  }
  let v = () => { s(null); p(null); };

  function y() {
    if (!nL(e)) return;
    let r2 = { pool: e.pool.slice().sort(), normalize: e.normalize || 0, neighbors: e.neighbors || 1, corrections: { ...e.corrections } };
    let a2 = cE(r2, e.weather, e.res);
    let o2 = (e.versionNo || 0) + 1;
    let s2 = { ...r2, id: o2, score: a2.acc, correct: a2.correct, total: a2.N, trainWeather: e.weather, res: e.res, ts: Date.now() };
    let c2 = { ...(e.proof || {}) };
    if (c2.fogSample && s2.pool.includes(3) && o2 > c2.fogSample) {
      c2.fogDeployed = o2;
      let bm = e.fits.find((f2) => f2.id === c2.fogSample);
      if (bm) {
        let signY = c2.fogRef?.y ?? bT[e.route][0];
        let signId = c2.fogRef?.id ?? uE(e.route, 0);
        let signRes = c2.fogRef?.res ?? e.res;
        let crop = tE(signY, signId, 3, signRes);
        let bSign = sE(bm, crop);
        let aSign = sE(s2, crop);
        let bFog = cE(bm, 3, signRes);
        let aFog = cE(s2, 3, signRes);
        c2.fogDiff = {
          beforeId: bm.id,
          afterId: o2,
          beforeCorrect: bFog.correct,
          afterCorrect: aFog.correct,
          total: bFog.N,
          beforePred: bSign.b,
          afterPred: aSign.b,
          beforeConf: bSign.confidence,
          afterConf: aSign.confidence
        };
      }
    } else if (!s2.pool.includes(3)) {
      c2.fogDeployed = null;
    }
    // Preserve fit snapshots referenced by current logs/rides so old records never lose model metadata
    let usedIds = new Set([...(e.logs || []).map((x2) => x2.model), ...(e.rides || []).flatMap((rd) => (rd.logs || []).map((x2) => x2.model))]);
    let nextFits = [s2, ...e.fits].filter((fitObj, idx) => idx < 18 || usedIds.has(fitObj.id));
    t({
      running: false,
      hold: false,
      versionNo: o2,
      mounted: o2,
      fits: nextFits,
      trained: s2.pool,
      score: s2.score,
      trainedWeather: s2.trainWeather,
      proof: c2
    }, `fitSigns`, null, `V` + o2 + ` ` + a2.correct + `/40`);
    _d(1);
    i(`V` + o2 + ` · ` + G(`Araca yüklendi|Deployed`) + ` · ` + a2.correct + `/40`);
  }

  function b() {
    if (h) {
      T(4);
      return;
    }
    if (!g) {
      if (!nL(e)) {
        T(1);
        i(G(`Her levha türünden yeterli örnek ekle.|Add enough samples of each sign type.`));
        return;
      }
      y();
    }
    let n2 = !e.running && !e.hold;
    t({ running: n2, hold: false, waiting: false }, n2 ? `drive` : `pauseDrive`);
    _d(0);
  }

  function S(n2) {
    e._cache && Object.assign(e._cache, oD());
    t(cityResetDriveState(e, n2), `resetRoute`, null, n2 + ``);
    v();
  }

  function C(t2) {
    e.distance > 0 && e.distance < 198 ? _(`restart`, t2) : S(t2);
  }

  function w(n2, r2 = true, i2 = -1) {
    let a2 = i2 < 0 ? e : e.rides[i2];
    let o2 = a2?.logs?.[n2];
    if (!o2) return;
    let s2 = cityReplayVerdicts(e, n2, i2);
    t({ replay: i2 < 0 ? n2 : e.replay, running: false, waiting: false, hold: false }, `replay`, s2, o2.route + `-` + n2);
    r2 && _(`review`, o2);
  }

  function T(n2) {
    n2 !== 0 && (e.running = false, e.hold = false, l(false));
    t({ panel: n2 });
  }

  x.useEffect(() => {
    let e2 = (e3) => {
      e3.defaultPrevented || document.querySelector(`dialog[open]`) || e3.target.closest?.(`textarea,input,button,select,a,[contenteditable]`) || (
        e3.key === `Escape` && l(false),
        m === 0 && (
          e3.code === `Space` && (e3.preventDefault(), b()),
          [`1`, `2`, `3`, `4`, `5`].includes(e3.key) && !u && t({ cam: e3.key - 1 })
        )
      );
    };
    window.addEventListener(`keydown`, e2);
    return () => window.removeEventListener(`keydown`, e2);
  });

  x.useEffect(() => {
    m && e.running && t({ running: false, hold: false });
  }, [m]);

  x.useEffect(() => {
    if (!e.hold || !e.auto || o || m !== 0) return;
    let n2 = setTimeout(() => {
      e.hold && e.auto && t({ running: true, hold: false });
    }, e.slow ? 5200 : 3e3);
    return () => clearTimeout(n2);
  }, [e.hold, e.auto, o, m, e.slow]);

  x.useEffect(() => () => {
    e.running = false;
    e.hold = false;
    e.waiting = false;
    e.velocity = 0;
  }, []);

  let E = e.logs[e.replay || 0];

  return W.jsxs(`div`, {
    className: `driveRoot` + (h ? ` isFinished` : ``),
    children: [
      W.jsx(yd, {
        label: `Şehir deneyleri|City experiments`,
        value: m,
        set: T,
        list: bI,
        icons: [et, ln, an, fo, Tn],
        className: `workflow` + (h ? ` highlightReport` : ``)
      }),
      W.jsxs(`div`,{className:`cityGrid ` + (c ? `expanded` : ``), hidden: m !== 0, children: [
        W.jsx(mL, {
          s: e,
          u: t,
          m: g,
          toggle: b,
          reset: C,
          open: _,
          onMove: function (n2, r2, i2, a2, o2) {
            if (!o2) {
              t({ distance: n2, velocity: r2, light: i2, waiting: a2 });
              return;
            }
            let s2 = e.logs.length;
            if (s2 < 8) {
              let r3 = dE(e, s2);
              let a3 = [...e.logs, r3];
              let o3 = [0];
              let c2 = { ...(e.proof || {}) };
              if (e.weather === 3) {
                if (TI(e).pool.includes(3)) {
                  if (c2.fogDeployed === r3.model && c2.fogSample < r3.model) o3.push(1);
                } else {
                  c2.fogSample = r3.model;
                  c2.fogRef = {
                    y: r3.y,
                    id: uE(r3.route, r3.index),
                    res: r3.res,
                    route: r3.route,
                    index: r3.index,
                    model: r3.model
                  };
                }
              }
              t({
                logs: a3,
                distance: n2,
                velocity: 0,
                light: i2,
                waiting: false,
                running: !r3.stop,
                hold: r3.stop && !!e.auto,
                limit: vT[r3.y],
                replay: s2,
                proof: c2
              }, `roadSign`, o3, s2 + 1 + ` ` + r3.y + `→` + r3.b);
              _d(r3.wrong || r3.unc ? 3 : 0);
            } else {
              t({
                running: false,
                distance: 198,
                velocity: 0,
                hold: false,
                waiting: false,
                rides: [{
                  ts: Date.now(),
                  runId: e.runId || 0,
                  route: e.route,
                  distance: 198,
                  rideTime: e.rideTime,
                  waitTime: e.waitTime,
                  logs: e.logs.map((e2) => ({ ...e2, p: e2.p.slice() }))
                }, ...e.rides].slice(0, 8)
              }, `driveComplete`);
              _d(4);
            }
          },
          wide: c,
          W: l,
          map: u,
          setMap: d,
          active: m === 0,
          fit: y,
          replay: w,
          changePanel: T,
          paused: o != null
        }),
        m === 0 && !c && W.jsx(dL, { s: e, u: t, fit: y, open: _, m: g, toggle: b, reset: C, map: u })
      ]}),
      m === 0 && !c && W.jsx(`div`, {
        className: `cityTools panel`,
        children: W.jsxs(`div`, {
          className: `line spread`,
          children: [
            W.jsxs(`div`, {
              className: `line`,
              children: [W.jsx(pi, {}), _T[iD(e.distance)], W.jsxs(`small`, { children: [e.logs.length, `/8 `, G(`kontrol noktası|checkpoints`)] })]
            }),
            E ? W.jsxs(`button`, {
              className: `textAction`,
              "aria-label": G(`Kararı incele|Inspect decision`),
              onClick: () => w(e.replay || 0),
              children: [W.jsx(cL, { y: E.y, size: 28 }), G(`Kararı incele|Inspect decision`), W.jsx(dt, {})]
            }) : W.jsxs(`small`, { children: [G(`İlk tabela|First sign`), ` · 11 m`] }),
            W.jsx(`small`, { className: `cityToolsSimNote`, children: G(`Eğitim simülasyonudur|Educational simulation`) })
          ]
        })
      }),
      m === 1 && W.jsx(_L, { s: e, u: t, m: g, fit: y, open: _ }),
      m === 2 && W.jsx(yL, { s: e, u: t, m: g, changePanel: T, fit: y }),
      m === 3 && W.jsx(wL, { s: e, u: t, replay: w, changePanel: T }),
      m === 4 && W.jsx(TL, { s: e, replay: w, changePanel: T, reset: C }),
      m !== 0 && W.jsx(`div`, {
        className: `line gapTop`,
        children: W.jsxs(`button`, { className: `textAction`, onClick: () => T(0), children: [W.jsx(N, {}), G(`Sürüşe dön|Back to drive`)] })
      }),
      o === `review` && f && W.jsxs(Sd, {
        title: G(`Karar kaydı|Decision log`) + ` · ` + (f.index + 1),
        kind: `tone1`,
        size: `wide`,
        close: v,
        children: [
          W.jsx(xL, { s: e, ev: f, modal: true }, `m-${f.runId || 0}-${f.index}-${f.model}-${f.threshold}`),
          W.jsx(`button`, { className: `full gapTop`, onClick: v, children: G(`Kapat|Close`) })
        ]
      }),
      o === `settings` && W.jsx(fL, { s: e, u: t, close: v, map: u }),
      o === `sample` && W.jsx(Sd, { title: `Kamera simülasyonu|Camera simulation`, close: v, kind: `tone1`, children: W.jsx(hL, { s: e, i: f }) }),
      o === `restart` && W.jsxs(Sd, {
        title: `Sürüşü baştan başlat?|Restart the drive?`,
        close: v,
        children: [
          W.jsx(q, { type: `warn`, children: `Devam eden rotanın olayları temizlenir. Tamamlanan sürüşler raporda kalır.|Current checkpoints will be cleared. Completed drives remain in the report.` }),
          W.jsxs(`div`, {
            className: `line`,
            children: [
              W.jsx(`button`, { onClick: v, children: G(`Vazgeç|Cancel`) }),
              W.jsx(`button`, { className: `accent`, onClick: () => S(f), children: G(`Başa dön|Restart`) })
            ]
          })
        ]
      })
    ]
  });
}
// === CITY_UI_END ===
