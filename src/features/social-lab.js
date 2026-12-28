/*
 * Kodera AI Lab — Lab 09 (Sosyal Medya Algoritması / Social Media Algorithm)
 * Pure helper utilities + enhanced views (`vp`, `yp`, `Sp`, `Cp`, `wp`, `Tp`, `em`, `rm`, `im`, `om`).
 * Preserves existing clip catalog (`gl`), scoring engine (`Cl`, `wl`, `Tl`, `El`, `eu`, `tu`, `nu`, `ru`, `au`, `ou`),
 * task IDs, events (`feedAction`, `feedWatch`, `feedBubble`, `feedApply`, `feedAB`, `feedTrail`), XP and offline support.
 */

// === SOCIAL_HELPERS_START ===
function socFeedGuideStep(trail, likedNow, savedNow) {
  let list = Array.isArray(trail) ? trail : [];
  let hasLike = list.some(item => item.like);
  let hasSave = list.some(item => item.save);
  let hasSkip = list.some(item => item.skip);
  let uniq = new Set(list.map(item => item.id)).size;

  let active = 0;
  let target = "like";
  if (!hasLike) {
    if (likedNow) {
      active = 1;
      target = "next";
    } else {
      active = 0;
      target = "like";
    }
  } else if (!hasSave) {
    if (savedNow) {
      active = 3;
      target = "next";
    } else {
      active = 2;
      target = "save";
    }
  } else if (!hasSkip || uniq < 3) {
    active = 4;
    target = "skip";
  } else {
    active = 5;
    target = null;
  }

  let steps = [
    { key: "like", label: "Beğen|Like", done: hasLike || (active === 1 && !!likedNow), current: active === 0 },
    { key: "next-like", label: "Sonraki klip|Next clip", done: hasLike, current: active === 1 },
    { key: "save", label: "Kaydet|Save", done: hasSave || (active === 3 && !!savedNow), current: active === 2 },
    { key: "next-save", label: "Sonraki klip|Next clip", done: hasSave, current: active === 3 },
    { key: "skip", label: "Geç|Skip", done: hasSkip && uniq >= 3, current: active === 4 }
  ];

  return { active, target, steps, hasLike, hasSave, hasSkip, uniq, complete: active === 5 };
}

function socLastDecisionImpact(trail) {
  if (!Array.isArray(trail) || !trail.length) return null;
  let last = trail[trail.length - 1];
  let clip = gl[last.id];
  if (!clip) return null;
  let prev = Tl(trail.slice(0, -1)).scores;
  let next = Tl(trail).scores;
  let before = Math.round(prev[clip.topic]);
  let after = Math.round(next[clip.topic]);
  return { clip, topic: clip.topic, before, after, delta: after - before, action: last };
}

function socRankingDiff(beforeRows, afterRows) {
  let b = Array.isArray(beforeRows) ? beforeRows : [];
  let a = Array.isArray(afterRows) ? afterRows : [];
  let beforeIndex = new Map(b.map((row, idx) => [row.id, idx]));
  let afterIndex = new Map(a.map((row, idx) => [row.id, idx]));
  let removedIds = new Set();
  let addedIds = new Set();
  let movedIds = new Set();

  for (let row of b) {
    if (!afterIndex.has(row.id)) removedIds.add(row.id);
    else if (afterIndex.get(row.id) !== beforeIndex.get(row.id)) movedIds.add(row.id);
  }
  for (let row of a) {
    if (!beforeIndex.has(row.id)) addedIds.add(row.id);
  }

  let movedPositions = 0;
  let len = Math.max(b.length, a.length);
  for (let idx = 0; idx < len; idx++) {
    if (b[idx]?.id !== a[idx]?.id) movedPositions++;
  }

  let orderChanged = b.length !== a.length || movedPositions > 0;
  return {
    orderChanged,
    movedPositions,
    replacedCount: removedIds.size,
    reorderedCount: movedIds.size,
    removedIds,
    addedIds,
    movedIds,
    beforeIndex,
    afterIndex
  };
}

function socTopShareText(rows, metrics, lang = U.settings.lang) {
  let list = Array.isArray(rows) ? rows : [];
  let m = metrics || nu(list);
  let total = list.length;
  let topicIdx = m.leader >= 0 ? m.leader : 0;
  let count = m.mix[topicIdx] || 0;
  let topicName = G(fl[topicIdx], lang);
  if (lang === 1) {
    return count + " of " + total + " videos about " + topicName.toLowerCase();
  }
  let suffixes = ["’ı", "’i", "’si", "’ü", "’ü", "’i", "’sı", "’si", "’i"];
  let suf = suffixes[count] || "’i";
  return total + " videodan " + count + suf + " " + topicName.toLocaleLowerCase("tr-TR") + " hakkında";
}

function socCompareVariety(varietyA, varietyB) {
  return varietyA === varietyB ? 2 : varietyA > varietyB ? 0 : 1;
}

function socCreateCommitGuard() {
  let committed = new Set();
  return function canCommit(turnKey) {
    if (committed.has(turnKey)) return false;
    committed.add(turnKey);
    return true;
  };
}

function socRuleUsesInterest(policy, own) {
  let rule = bl[policy] || own || yl;
  return !!(rule && Array.isArray(rule.weights) && rule.weights[0] > 0);
}

function socFeedComparison(log, policy = 0, own = yl, limit = 3) {
  let list = Array.isArray(log) ? log : [];
  let cap = Math.max(1, Number(limit) || 3);
  let usesInterest = socRuleUsesInterest(policy, own);
  let invalid = {
    valid: false,
    limit: cap,
    usesInterest,
    orderChanged: null,
    movedPositions: 0,
    diff: null,
    before: [],
    after: [],
    beforeIds: [],
    afterIds: [],
    topic: -1,
    clipId: null,
    scoreBefore: null,
    scoreAfter: null,
    scoreDelta: 0,
    scoreChanged: false
  };
  if (!list.length) return invalid;
  let last = list[list.length - 1];
  let clip = last && typeof last.id === "number" ? gl[last.id] : null;
  if (!clip) return invalid;

  let prevLog = list.slice(0, -1);
  let pool = eu(list);
  let before = El(prevLog, policy, own, cap, pool);
  let after = El(list, policy, own, cap, pool);
  if (!before.length || !after.length) {
    return { ...invalid, topic: clip.topic, clipId: clip.id };
  }

  let diff = socRankingDiff(before, after);
  let prevScores = Tl(prevLog).scores;
  let nextScores = Tl(list).scores;
  let scoreBefore = Math.round(prevScores[clip.topic]);
  let scoreAfter = Math.round(nextScores[clip.topic]);
  let scoreDelta = scoreAfter - scoreBefore;
  return {
    valid: true,
    limit: cap,
    usesInterest,
    orderChanged: diff.orderChanged,
    movedPositions: diff.movedPositions,
    diff,
    before,
    after,
    beforeIds: before.map(row => row.id),
    afterIds: after.map(row => row.id),
    topic: clip.topic,
    clipId: clip.id,
    scoreBefore,
    scoreAfter,
    scoreDelta,
    scoreChanged: scoreDelta !== 0
  };
}

function socFeedVerdictText(cmp, policy = 0, pending = false) {
  let valid = !!(cmp && (cmp.valid === true || cmp.compared === true) && typeof cmp.orderChanged === "boolean");
  if (!valid) {
    return G(
      "Geçerli bir önce/sonra karşılaştırması oluşmadığı için ilk üç önerideki değişim ölçülemedi.|No valid before/after comparison was available, so changes in the top three recommendations could not be measured."
    );
  }
  let topicName = typeof cmp.topic === "number" && fl[cmp.topic] ? G(fl[cmp.topic]) : G("Konu|Topic");
  let ruleName = G(_l[policy] || _l[0]);
  let hasScores = typeof cmp.scoreBefore === "number" && typeof cmp.scoreAfter === "number";
  let delta = typeof cmp.scoreDelta === "number" ? cmp.scoreDelta : (hasScores ? cmp.scoreAfter - cmp.scoreBefore : 0);
  let scoreChanged = typeof cmp.scoreChanged === "boolean" ? cmp.scoreChanged : delta !== 0;
  let scorePair = hasScores ? cmp.scoreBefore + " → " + cmp.scoreAfter : "";
  let scoreWithDelta = hasScores ? scorePair + ", " + sp(delta) : "";
  let moved = Math.max(1, Number(cmp.movedPositions) || 1);
  let posEn = moved === 1 ? "1 position" : moved + " positions";

  if (cmp.orderChanged) {
    if (scoreChanged) {
      return pending
        ? G(
            "Önizleme: " + topicName + " puanın değişir (" + scoreWithDelta + "). İlk üç öneride " + moved + " sıra değişir.|Preview: your " + topicName + " score would change (" + scoreWithDelta + "). " + posEn + " would change in the top three recommendations."
          )
        : G(
            "Puanın değişti (" + topicName + ": " + scoreWithDelta + "). İlk üç öneride " + moved + " sıra değişti.|Your score changed (" + topicName + ": " + scoreWithDelta + "). " + posEn + " changed in the top three recommendations."
          );
    }
    return pending
      ? G(
          "Önizleme: " + topicName + " puanı aynı kalır" + (scorePair ? " (" + scorePair + ")" : "") + ", ancak diğer sinyallerle ilk üç öneride " + moved + " sıra değişir.|Preview: " + topicName + " score stays the same" + (scorePair ? " (" + scorePair + ")" : "") + ", yet other signals would change " + posEn + " in the top three recommendations."
        )
      : G(
          topicName + " puanı aynı kaldı" + (scorePair ? " (" + scorePair + ")" : "") + ", ancak diğer sinyallerle ilk üç öneride " + moved + " sıra değişti.|" + topicName + " score stayed the same" + (scorePair ? " (" + scorePair + ")" : "") + ", yet other signals changed " + posEn + " in the top three recommendations."
        );
  }

  if (cmp.usesInterest === false) {
    if (scoreChanged) {
      return pending
        ? G(
            "Önizleme: " + topicName + " puanın değişir (" + scoreWithDelta + "), ancak etkin kural (“" + ruleName + "”) ilgi puanını kullanmadığı için ilk üç öneri aynı sırada kalır.|Preview: your " + topicName + " score would change (" + scoreWithDelta + "), yet the top three recommendations stay in the same order because the active rule (“" + ruleName + "”) does not use interest scores."
          )
        : G(
            "Puanın değişti (" + topicName + ": " + scoreWithDelta + "), ancak etkin kural (“" + ruleName + "”) ilgi puanını kullanmadığı için ilk üç öneri aynı sırada kaldı.|Your score changed (" + topicName + ": " + scoreWithDelta + "), yet the top three recommendations stayed in the same order because the active rule (“" + ruleName + "”) does not use interest scores."
          );
    }
    return pending
      ? G(
          "Önizleme: " + topicName + " puanı aynı kalır" + (scorePair ? " (" + scorePair + ")" : "") + ". Etkin kural (“" + ruleName + "”) ilgi puanını kullanmadığı için ilk üç öneri aynı sırada kalır.|Preview: " + topicName + " score stays the same" + (scorePair ? " (" + scorePair + ")" : "") + ". The top three recommendations stay in the same order because the active rule (“" + ruleName + "”) does not use interest scores."
        )
      : G(
          topicName + " puanı aynı kaldı" + (scorePair ? " (" + scorePair + ")" : "") + ". Etkin kural (“" + ruleName + "”) ilgi puanını kullanmadığı için ilk üç öneri aynı sırada kaldı.|" + topicName + " score stayed the same" + (scorePair ? " (" + scorePair + ")" : "") + ". The top three recommendations stayed in the same order because the active rule (“" + ruleName + "”) does not use interest scores."
        );
  }

  if (scoreChanged) {
    return pending
      ? G(
          "Önizleme: Puanın değişir (" + topicName + ": " + scoreWithDelta + "). İlk üç öneri aynı sırada kalır.|Preview: your score would change (" + topicName + ": " + scoreWithDelta + "). The top three recommendations would stay in the same order."
        )
      : G(
          "Puanın değişti (" + topicName + ": " + scoreWithDelta + "). İlk üç öneri aynı sırada kaldı.|Your score changed (" + topicName + ": " + scoreWithDelta + "). The top three recommendations stayed in the same order."
        );
  }
  return pending
    ? G(
        "Önizleme: " + topicName + " puanı aynı kalır" + (scorePair ? " (" + scorePair + ")" : "") + ". İlk üç öneri aynı sırada kalır.|Preview: " + topicName + " score stays the same" + (scorePair ? " (" + scorePair + ")" : "") + ". The top three recommendations stay in the same order."
      )
    : G(
        topicName + " puanı aynı kaldı" + (scorePair ? " (" + scorePair + ")" : "") + ". İlk üç öneri aynı sırada kaldı.|" + topicName + " score stayed the same" + (scorePair ? " (" + scorePair + ")" : "") + ". The top three recommendations stayed in the same order."
      );
}

function socMatchById(listA, listB) {
  let indexA = new Map(listA.map((row, idx) => [row.id, idx + 1]));
  let indexB = new Map(listB.map((row, idx) => [row.id, idx + 1]));
  let sharedIds = [];
  let seen = new Set();
  for (let row of listA) {
    if (indexB.has(row.id) && !seen.has(row.id)) {
      seen.add(row.id);
      sharedIds.push(row.id);
    }
  }
  return { indexA, indexB, sharedIds, sharedSet: seen };
}
// === SOCIAL_HELPERS_END ===

// === SOCIAL_VP_YP_START ===
function vp({ r: e, n: t, on: n, marked: r = !1, meta: i, big: a = !1, showId: o = !1, badge: s = null }) {
  return W.jsxs("button", {
    type: "button",
    className: "rankItem " + (r ? "twin " : "") + (a ? "big" : ""),
    style: cp(e.topic),
    "data-clip-id": e.id,
    "data-shared": r ? "true" : "false",
    onClick: n,
    children: [
      W.jsx("b", { className: "rankN", children: t }),
      W.jsx(pp, { clip: e }),
      W.jsxs("span", {
        className: "rankName",
        children: [
          W.jsxs("b", {
            children: [
              o && W.jsx("span", { className: "socClipId", children: ap(e.id) }),
              G(e.title)
            ]
          }),
          W.jsx("small", { children: i || ap(e.id) + " · " + G(fl[e.topic]) })
        ]
      }),
      r
        ? W.jsxs("span", {
            className: "socSharedMark",
            "aria-label": G("İki listede de ortak klip|Shared clip in both lists"),
            children: [W.jsx(H, {}), W.jsx("span", { children: s || G("Ortak|Shared") })]
          })
        : W.jsx("span", { className: "rankScore", children: op(e.score) })
    ]
  });
}

function yp({ rows: e, log: t, policy: n, own: r, pending: i, currentId = null }) {
  let cmp = socFeedComparison(t, n, r, 3);
  if (!cmp.valid) {
    return W.jsxs("div", {
      className: "changeStrip",
      "data-order-changed": "missing",
      "data-compare-mode": i ? "preview" : "saved",
      "data-compare-limit": "3",
      children: [
        W.jsx("b", { children: G(i ? "Önizleme|Preview" : "Son kaydedilen karar|Last saved decision") }),
        W.jsx("small", {
          className: "socOrderVerdict isSame",
          children: socFeedVerdictText(cmp, n, !!i)
        })
      ]
    });
  }

  let verdict = socFeedVerdictText(cmp, n, !!i);
  let showPlayingNote = !i && currentId != null && cmp.after[0]?.id === currentId;

  return W.jsxs("div", {
    className: "changeStrip",
    "data-order-changed": cmp.orderChanged ? "true" : "false",
    "data-compare-mode": i ? "preview" : "saved",
    "data-compare-limit": String(cmp.limit),
    "data-uses-interest": cmp.usesInterest ? "true" : "false",
    children: [
      W.jsxs("div", {
        className: "line spread",
        children: [
          W.jsx("b", {
            children: G(i ? "Sonraki klip ile onaylarsan|If confirmed with Next clip" : "Son kaydedilen karar|Last saved decision")
          }),
          W.jsx("span", {
            className: "socCompareMode" + (i ? " isPreview" : " isSaved"),
            children: G(i ? "Önizleme|Preview" : "Kaydedildi|Saved")
          })
        ]
      }),
      W.jsxs("div", {
        className: "socScoreDelta",
        children: [
          W.jsx(fp, { k: cmp.topic }),
          W.jsx("span", { className: "socClipId", children: ap(cmp.clipId) }),
          W.jsxs("b", {
            children: [cmp.scoreBefore, " → ", cmp.scoreAfter, " (", sp(cmp.scoreDelta), ")"]
          })
        ]
      }),
      W.jsxs("div", {
        className: "socTop3Compare",
        "aria-label": G("İlk üç öneri karşılaştırması|Top three recommendations comparison"),
        children: [
          W.jsx("small", { className: "socTop3Head", children: G("İlk üç öneri (aynı aday havuzu)|Top three recommendations (same pool)") }),
          [cmp.before, cmp.after].map((list, sideIdx) =>
            W.jsxs(
              "div",
              {
                className: "socTop3Row",
                "data-side": sideIdx ? "after" : "before",
                children: [
                  W.jsx("small", { children: G(sideIdx ? "Sonra|After" : "Önce|Before") }),
                  W.jsx("div", {
                    className: "socTop3Chips",
                    children: list.map((item, pos) => {
                      let posChanged = sideIdx === 1 && cmp.before[pos]?.id !== item.id;
                      return W.jsxs(
                        "span",
                        {
                          className: "socTop3Chip" + (posChanged ? " isMoved" : "") + (item.topic === cmp.topic ? " isTopic" : ""),
                          style: cp(item.topic),
                          "data-clip-id": item.id,
                          title: "#" + (pos + 1) + " · " + ap(item.id) + " · " + G(item.title) + " (" + G(fl[item.topic]) + ")",
                          children: [
                            W.jsx("i", { "aria-hidden": "true" }),
                            W.jsx("em", { children: pos + 1 + "." }),
                            W.jsx("b", { children: ap(item.id) }),
                            W.jsx("span", { children: G(fl[item.topic]) }),
                            posChanged && W.jsx("u", { "aria-hidden": "true", children: "↕" })
                          ]
                        },
                        sideIdx + "-" + pos + "-" + item.id
                      );
                    })
                  })
                ]
              },
              sideIdx
            )
          )
        ]
      }),
      showPlayingNote &&
        W.jsx("small", {
          className: "socTop3Note",
          children: G("1. öneri şu an ekranda, 2. ve 3. öneri Sıradaki listesinde.|Pick 1 is now playing; picks 2 and 3 are Up next.")
        }),
      W.jsx("small", {
        className: "socOrderVerdict" + (cmp.orderChanged ? " isChanged" : " isSame"),
        children: verdict
      })
    ]
  });
}
// === SOCIAL_VP_YP_END ===

// === SOCIAL_SP_TO_TP_START ===
function Sp({ rows: e }) {
  return W.jsx("div", {
    className: "tinyQueue socLabeledQueue",
    children: e.map(item =>
      W.jsxs(
        "span",
        {
          style: cp(item.topic),
          title: ap(item.id) + " · " + G(item.title) + " · " + G(fl[item.topic]),
          children: [
            W.jsx(pp, { clip: item }),
            W.jsxs("span", {
              className: "tinyTopic",
              children: [W.jsx("i", { "aria-hidden": "true" }), G(fl[item.topic])]
            })
          ]
        },
        item.id
      )
    )
  });
}

function Cp({ s: e, u: t }) {
  let [n, r] = x.useState(0);
  let [i, a] = x.useState([20, 90]);
  let [o, s] = x.useState(!1);
  let [c, l] = x.useState(!1);
  let [u, d] = x.useState(-1);
  let [f, p] = x.useState(!1);
  let m = gl[n];

  function g() {
    p(!1);
    d(-1);
  }

  let _ = i.map(pct => {
    let rec = { id: n, watched: pct / 100, like: o, save: c };
    return { score: Tl([rec]).scores[n], parts: Cl(rec), rows: tu([rec], 0) };
  });
  let h = _[0].score === _[1].score ? 2 : _[0].score > _[1].score ? 0 : 1;
  let scoreDiff = Math.abs(_[0].score - _[1].score);
  let higherViewer = _[0].score === _[1].score ? null : _[0].score > _[1].score ? "A" : "B";

  return W.jsx("div", {
    className: "socFlow",
    children: W.jsxs("section", {
      className: "panel socFlow",
      children: [
        W.jsxs("div", {
          className: "line spread",
          children: [W.jsx("h2", { children: G("Aynı klip, yalnız izleme süresi farklı|Same clip, only watch time differs") }), W.jsx(hp, {})]
        }),
        W.jsx(xp, {
          k: n,
          set: val => {
            r(val);
            g();
          }
        }),
        W.jsxs("div", {
          className: "line experimentControl",
          children: [
            W.jsx(pp, { clip: m }),
            W.jsxs("div", {
              className: "growFlex",
              children: [
                W.jsxs("b", { children: [G(m.title), " · ", m.seconds, " s"] }),
                W.jsx("small", {
                  children: G(
                    "İki sanal izleyici de 40 puanla başlar ve aynı klibi görür. Yalnızca izleme süresini değiştir. Bu deney kişisel akışını değiştirmez.|Both virtual viewers start at 40 points on the same clip. Change only watch time. Your personal feed is unaffected."
                  )
                })
              ]
            })
          ]
        }),
        W.jsx("div", {
          className: "two",
          children: _.map((viewer, idx) =>
            W.jsxs(
              "div",
              {
                className: "socTrial socFlow " + (idx ? "violetTrial" : ""),
                children: [
                  W.jsxs("div", {
                    className: "line spread",
                    children: [
                      W.jsxs("h3", { children: [idx ? "B" : "A", " · ", G("İzleyici|Viewer")] }),
                      W.jsxs("b", { children: [op((i[idx] * m.seconds) / 100), " s"] })
                    ]
                  }),
                  W.jsx(bd, {
                    label: idx ? "B · İzlenen oran|B · Watched" : "A · İzlenen oran|A · Watched",
                    value: i[idx],
                    min: 0,
                    max: 100,
                    step: 5,
                    set: val => {
                      a(i.map((cur, pos) => (pos === idx ? val : cur)));
                      g();
                    },
                    format: val => K(val / 100)
                  }),
                  f
                    ? W.jsxs(W.Fragment, {
                        children: [
                          W.jsxs("div", {
                            className: "bigScore",
                            children: [W.jsx("span", { children: G("İlgi puanı|Interest score") }), W.jsx("b", { children: viewer.score })]
                          }),
                          W.jsxs("small", { children: ["40 ", sp(viewer.parts.watched), " ", o ? "+18 " : "", c ? "+24 " : "", "→ ", viewer.score, " / 100"] }),
                          W.jsx(Sp, { rows: viewer.rows }),
                          W.jsxs("small", { children: [G("İlk öneri|Top pick"), " · ", G(viewer.rows[0].title)] })
                        ]
                      })
                    : W.jsx("small", { children: G("Önce tahmin et. Sonucu ve puan farkını görmek için deneyi çalıştır.|Predict first. Run the experiment to reveal the scores and difference.") })
                ]
              },
              idx
            )
          )
        }),
        W.jsxs("details", {
          className: "socAdvanced",
          children: [
            W.jsx("summary", { children: G("İsteğe bağlı ortak işaretler (iki izleyiciye de uygulanır)|Optional shared signals (applied to both viewers)") }),
            W.jsxs("div", {
              className: "line",
              children: [
                W.jsxs("button", {
                  type: "button",
                  className: o ? "chosen" : "",
                  "aria-pressed": o,
                  onClick: () => {
                    s(!o);
                    g();
                  },
                  children: [W.jsx(wr, {}), G("Beğeni|Like")]
                }),
                W.jsxs("button", {
                  type: "button",
                  className: c ? "chosen" : "",
                  "aria-pressed": c,
                  onClick: () => {
                    l(!c);
                    g();
                  },
                  children: [W.jsx(pe, {}), G("Kayıt|Save")]
                })
              ]
            })
          ]
        }),
        W.jsx("h3", { children: G("Hangi izleyicinin konuya ilgisi daha yüksek çıkar?|Who will have the higher estimated interest?") }),
        W.jsxs("div", {
          className: "line",
          children: [
            ["A", "B", "Eşit|Equal"].map((lbl, idx) =>
              W.jsx(
                "button",
                {
                  type: "button",
                  className: u === idx ? "chosen" : "",
                  onClick: () => {
                    d(idx);
                    p(!1);
                  },
                  children: G(lbl)
                },
                idx
              )
            ),
            W.jsxs("button", {
              type: "button",
              className: "accent push",
              disabled: u === -1 || i[0] === i[1],
              onClick: function () {
                p(!0);
                t({ watchTrial: { times: i, k: n, like: o, save: c, results: _.map(v => v.score), diff: scoreDiff } }, "feedWatch", u === h ? 1 : null, i.join(" / "));
              },
              children: [W.jsx(or, {}), G("Deneyi çalıştır|Run experiment")]
            })
          ]
        }),
        i[0] === i[1] && W.jsx("small", { children: G("Farklı iki izleme süresi ayarla.|Set two different watch times.") }),
        f &&
          W.jsxs("div", {
            className: "socDiffBar",
            role: "status",
            children: [
              W.jsx("strong", {
                children:
                  scoreDiff === 0
                    ? G("Puan farkı: 0 puan (A ve B eşit)|Score difference: 0 points (A and B equal)")
                    : G(
                        "Puan farkı: " + scoreDiff + " puan (" + higherViewer + " +" + scoreDiff + " daha yüksek)|Score difference: " + scoreDiff + " points (" + higherViewer + " +" + scoreDiff + " higher)"
                      )
              }),
              W.jsxs("small", {
                children: ["A: ", _[0].score, " (", sp(_[0].parts.watched), ") · B: ", _[1].score, " (", sp(_[1].parts.watched), ")"]
              })
            ]
          }),
        f &&
          W.jsxs(q, {
            type: h === u ? "good" : "warn",
            children: [
              W.jsx("b", { children: G(u === h ? "Tahminin doğru. |Correct prediction. " : "Puan farkına bak ve yeniden dene. |Check the score difference and try again. ") }),
              G(
                "Uzun izleme kesin beğeni değildir. Örneğin izleyici videoyu açık bırakıp ekrandan uzaklaşmış, anlamadığı bir yere takılmış ya da şaşırdığı için izlemiş olabilir.|Watching longer does not prove liking. For example, the viewer may have walked away while it played, paused to figure something out, or stayed out of surprise."
              )
            ]
          })
      ]
    })
  });
}

function wp({ rows: e }) {
  let t = nu(e);
  return W.jsxs("div", {
    className: "socMixWrap",
    children: [
      W.jsx("div", {
        className: "mixBar",
        "aria-label": G("Konuların dağılımı|Topic mix"),
        children: t.mix.map((count, idx) =>
          count
            ? W.jsx("i", { title: G(fl[idx]) + " " + count, style: { background: pl[idx], flex: count }, children: count }, idx)
            : null
        )
      }),
      W.jsx("div", {
        className: "socTopicLegend",
        children: t.mix.map((count, idx) =>
          count
            ? W.jsxs(
                "span",
                {
                  className: "socLegendChip",
                  style: cp(idx),
                  children: [W.jsx("i", { "aria-hidden": "true" }), G(fl[idx]), " ", W.jsx("b", { children: count })]
                },
                idx
              )
            : null
        )
      })
    ]
  });
}

function Tp({ z: e, name: t, k: n, kind: r, previous: i }) {
  let { rows: a, metrics: o } = e;
  return W.jsxs("div", {
    className: "socFlow bubbleSide " + (r ? "second" : ""),
    children: [
      W.jsxs("div", {
        className: "line spread",
        children: [W.jsx("h3", { children: t }), W.jsxs("span", { className: "tag", children: [o.variety, "/8 ", G("farklı konu|distinct topics")] })]
      }),
      W.jsxs("div", {
        className: "watchTrace",
        children: [
          i
            ? W.jsxs(W.Fragment, {
                children: [
                  W.jsx(pp, { clip: gl[i.id] }),
                  W.jsxs("div", {
                    children: [W.jsx("b", { children: G(gl[i.id].title) }), W.jsx("small", { children: dp(i) })]
                  })
                ]
              })
            : W.jsx("div", { children: G("İlk seçimden önce|Before the first choice") }),
          W.jsxs("span", { children: [G(fl[n]), " · ", Math.round(e.interest)] })
        ]
      }),
      W.jsx("div", {
        className: "bubbleDiagram",
        children: W.jsxs("svg", {
          role: "img",
          viewBox: "0 0 384 202",
          "aria-label": t + ", " + o.variety + G(" farklı konu| distinct topics"),
          children: [
            W.jsx("defs", {
              children: W.jsxs("linearGradient", {
                id: "cloud" + r,
                x1: "0",
                y1: "0",
                x2: "1",
                y2: "1",
                children: [W.jsx("stop", { stopColor: r ? "#1d6d84" : "#5b285d" }), W.jsx("stop", { offset: "1", stopColor: "#0b1a36" })]
              })
            }),
            W.jsx("rect", { width: "384", height: "202", rx: "16", fill: "url(#cloud" + r + ")" }),
            [37, 63, 86].map(rad => W.jsx("circle", { cx: "192", cy: "101", r: rad, stroke: "#fff3", fill: "none", strokeDasharray: "3 5" }, rad)),
            a.map((item, idx) => {
              let ang = (2 * Math.PI * idx) / 8 + 0.39;
              return W.jsx(
                "g",
                {
                  children: W.jsx("path", {
                    d: "M192,101L" + (192 + 138 * Math.cos(ang)) + "," + (101 + 73 * Math.sin(ang)),
                    fill: "none",
                    stroke: pl[item.topic],
                    strokeWidth: item.topic === n ? 3 : 1.4,
                    strokeOpacity: ".85"
                  })
                },
                idx
              );
            }),
            W.jsx("circle", { cx: "192", cy: "101", r: "36", fill: "#0f1537", stroke: pl[n], strokeWidth: "4" }),
            W.jsxs("text", { x: "192", y: "102", textAnchor: "middle", fontSize: "19", fill: "white", fontWeight: "800", children: [o.mix[n], "/8"] }),
            W.jsx("text", { x: "192", y: "116", textAnchor: "middle", fontSize: "10", fill: "#dcf6ff", children: G(fl[n]) }),
            a.map((item, idx) => {
              let ang = (2 * Math.PI * idx) / 8 + 0.39;
              let Icon = np[item.topic];
              return W.jsxs(
                "g",
                {
                  transform: "translate(" + (192 + 138 * Math.cos(ang)) + " " + (101 + 73 * Math.sin(ang)) + ")",
                  children: [
                    W.jsx("title", { children: G(item.title) + " · " + G(fl[item.topic]) }),
                    W.jsx("circle", { r: "22", fill: pl[item.topic], stroke: "#ffffff96", strokeWidth: "1.5" }),
                    W.jsx(Icon, { x: "-11", y: "-11", width: "22", height: "22", color: "white" })
                  ]
                },
                idx
              );
            })
          ]
        })
      }),
      W.jsx(Sp, { rows: a }),
      W.jsx(wp, { rows: a }),
      W.jsx("small", { className: "socShareLine", children: socTopShareText(a, o) })
    ]
  });
}
// === SOCIAL_SP_TO_TP_END ===

// === SOCIAL_EM_START ===
function em({ s: e, u: t }) {
  let [n, r] = x.useState(0);
  let [i, a] = x.useState(0);
  let [o, s] = x.useState(!1);
  let [stopAt, setStopAt] = x.useState(6);
  let [c, l] = x.useState(-1);
  let [u, d] = x.useState(!1);
  k9UseLive("social", 2, { step: i, playing: o, topic: n });
  let f = x.useMemo(() => [0, 3].map(pol => au(n, 12, pol)), [n]);
  let p = u ? [...f].reverse() : f;

  x.useEffect(() => {
    if (!o) return;
    if (i >= stopAt || i >= 12) {
      s(!1);
      return;
    }
    let timer = setTimeout(() => {
      document.querySelector("dialog[open]") || document.hidden ? s(!1) : a(cur => cur + 1);
    }, 420);
    return () => clearTimeout(timer);
  }, [o, i, stopAt]);

  let m = p.map(series => series[i].metrics.variety);
  let h = socCompareVariety(m[0], m[1]);
  let r6Counts = p.map(series => series[6].metrics.variety);

  const question = G("Hangi akışta daha çok farklı konu var?|Which feed has more distinct topics?");
  function choose(choice) {
    s(false);
    l(choice);
    t({ bubbleData: { n: m, k: n, step: i } }, "feedBubble", h === choice ? 2 : null, m.join(" / "));
  }

  function togglePlayRounds() {
    if (o) {
      s(!1);
      return;
    }
    l(-1);
    if (i >= 12) {
      a(0);
      setStopAt(6);
      s(!0);
    } else if (i < 6) {
      setStopAt(6);
      s(!0);
    } else {
      setStopAt(12);
      s(!0);
    }
  }

  return W.jsxs(`div`,{className:`panel socFlow`,children:[W.jsxs(`div`,{className:`line spread`,children:[W.jsx(`h2`,{children:G(`Bir filtre balonu nasıl oluşur?|How does a filter bubble form?`)}),W.jsxs(Cd,{label:`Ölçümler|Metrics`,children:[W.jsx(`p`,{children:G(`Her kolda aynı sanal izleyici davranışı kullanılır. İlk seçtiği videonun %56’sını izler. Sonra ilk öneride sevdiği konunun %64’ünü izler ve her dört turda bir beğenir. Diğer konuları %25’te geçer. Son klip bir tur dinlenir.|Both virtual viewers use one policy. They watch 56% of the seed clip. Next, they watch 64% of a favourite top pick, liking it every fourth turn, or skip other topics at 25%. The last clip rests for one turn.`)}),W.jsx(`p`,{children:G(`Çeşitlilik, ilk sekiz karttaki farklı konu sayısı ve dağılımla incelenir. Bu sanal deney kişisel akışını değiştirmez.|Variety is examined through distinct topics in the top eight cards. This virtual experiment does not change your personal feed.`)})]})]}),W.jsx(`p`,{children:G(`Sanal izleyicinin sevdiği konuyu seç. İlk turda iki izleyici de seçtiğin konuda aynı klibi açar. Sonraki turlarda ilk öneriye tepki verirler. Bu sanal deney kişisel akışını değiştirmez.|Choose the virtual viewer’s favourite topic. Both start with the same clip in that topic, then react to the first recommendation. Your personal feed is unaffected.`)}),W.jsx(xp,{k:n,set:val=>{s(!1),a(0),setStopAt(6),r(val),l(-1),d(!!(val%2))}}),W.jsx(`div`,{className:`two`,children:p.map((series,idx)=>W.jsx(Tp,{z:series[i],previous:i?series[i-1].act:null,k:n,kind:idx,name:(idx?`B`:`A`)+` · `+G(_l[(+u^idx)*3])},idx))}),W.jsxs(`div`,{className:`line bubbleControls`,children:[W.jsxs(`button`,{type:`button`,className:`accent`,onClick:togglePlayRounds,children:[o?W.jsx(ga,{}):W.jsx(ba,{}),G(o?`Duraklat|Pause`:`Turları oynat|Play rounds`)]}),W.jsxs(`button`,{type:`button`,disabled:i===12,onClick:()=>{s(!1),a(i+1),l(-1)},children:[G(`Bir tur|One round`),W.jsx(dt,{})]}),W.jsx(`button`,{type:`button`,"aria-label":G(`Sıfırla|Reset`),onClick:()=>{s(!1),a(0),setStopAt(6),l(-1)},children:W.jsx(mo,{})}),W.jsx(bd,{label:`Tur|Round`,value:i,min:0,max:12,set:val=>{a(val),s(!1),l(-1)},format:val=>val+`/12`})]}),i>=6&&W.jsxs(`div`,{className:`socRound6Box`,role:`status`,children:[W.jsx(`b`,{children:G(i+`. tur · İlk 8 karttaki farklı konu sayısı|Round `+i+` · Distinct topics in top 8 cards`)}),W.jsx(`div`,{className:`two`,children:[0,1].map(idx=>W.jsxs(`div`,{className:`socRoundSide`,children:[W.jsx(`small`,{children:(idx?`B`:`A`)+` · `+G(_l[(+u^idx)*3])}),W.jsxs(`strong`,{children:[m[idx],`/8 `,G(`farklı konu|distinct topics`)]}),i>6&&W.jsxs(`small`,{children:[G(`6. turda|At round 6`),`: `,r6Counts[idx],`/8`]})]},idx))})]}),
    W.jsx("div", { className: "rounds", children: p.map((series, idx) => {
      const feed = idx ? "B" : "A";
      return W.jsxs("div", { children: [
        W.jsx("b", { children: feed }),
        series.map((entry, step) => {
          const count = entry.metrics.variety;
          return W.jsxs("button", {
            type: "button",
            "aria-label": feed + " " + G("Tur|Round") + " " + step +
              (step <= i ? ", " + count + G(" farklı konu| distinct topics") : ""),
            "aria-current": step === i ? "step" : undefined,
            disabled: step > i,
            onClick: () => { a(step); s(false); l(-1); },
            style: { "--ht": count * 11 + "%" },
            children: [W.jsx("i", {}), step <= i ? count : "·"]
          }, step);
        })
      ] }, idx);
    }) }),
    W.jsx("small", { children: G("Her sütun o turdaki ilk 8 kartta kaç farklı konu olduğunu gösterir.|Each column shows the number of distinct topics in the first 8 cards that round.") }),
    W.jsxs("div", {
      className: "line", role: "group", "data-k9-group": "social-bubble", tabIndex: -1, "aria-label": question,
      children: [
        W.jsx("b", { children: question }),
        ["A", "B", "Eşit|Equal"].map((lbl, idx) => W.jsx("button", {
          type: "button", disabled: i < 6, "aria-pressed": c === idx,
          onClick: () => choose(idx), className: c === idx ? "chosen" : "", children: G(lbl)
        }, idx)),
        i < 6 && W.jsx("small", { children: G("6. turda açılır.|Unlocks at round 6.") })
      ]
    }),
    c >= 0 && W.jsx(q, { type: c === h ? "good" : "warn", children: G(
      c !== h ? "Her akışta aynı konuyu bir kez say. A ve B’yi tekrar karşılaştır.|Count each topic once per feed. Compare A and B again." :
      h === 2 ? "Doğru. İki akışta da " + m[0] + " farklı konu var.|Correct. Both feeds have " + m[0] + " distinct topics." :
      "Doğru. Tekrarlanan seçimler benzer içerikleri öne taşıyabilir. Keşif kuralı başka konulara da yer açıyor.|Correct. Repeated choices can favour similar content. The discovery rule makes room for other topics."
    ) }),
    c === h && W.jsx(Ep, { series: f[0], step: i, own: e.own })
  ]});
}
// === SOCIAL_EM_END ===

// === SOCIAL_RM_IM_OM_START ===
function rm({ s: e, u: t, go: n }) {
  let [r, i] = x.useState(!1);
  let [a, o] = x.useState(() => e.design || e.own);
  let [s, c] = x.useState(0);
  let [l, u] = x.useState(!1);
  let [d, f] = x.useState(null);
  let [p, m] = x.useState(!1);

  let h = ou(a);
  let spaceM = h.metrics;
  let sportsM = nu(h.other);
  let g = s === 2 ? tu(e.trail, 4, a) : s ? h.other : h.rows;
  let _ = nu(g);
  let v = a.weights.slice(0, 4).some(Boolean);
  let y = h.ok.filter(Boolean).length;
  let allMet = l && y === 4;

  function b(nextRule) {
    o(nextRule);
    u(!1);
    m(!1);
    t({ design: nextRule });
  }

  let goalMeta = [
    {
      who: "Uzay & Spor|Space & Sports",
      detail:
        G("Uzay #1|Space #1") +
        ": " +
        G(fl[h.rows[0].topic]) +
        " · " +
        G("Spor #1|Sports #1") +
        ": " +
        G(fl[h.other[0].topic])
    },
    {
      who: "Uzay profili|Space profile",
      detail: spaceM.variety + "/8 " + G("farklı konu|distinct topics")
    },
    {
      who: "Uzay profili|Space profile",
      detail: socTopShareText(h.rows, spaceM)
    },
    {
      who: "Spor profili|Sports profile",
      detail: sportsM.variety + "/8 " + G("konu|topics") + " · " + socTopShareText(h.other, sportsM)
    }
  ];

  return W.jsxs(`div`,{className:`socSplit`,children:[
    W.jsxs("div", {
      className: "socFlow",
      children: [
        W.jsxs("div", {
          className: "panel socFlow",
          children: [
            W.jsxs("div", {
              className: "line spread",
              children: [W.jsx("h2", { children: G("Sıralama masası|Ranking desk") }), W.jsx(hp, {})]
            }),
            W.jsx("p", {
              children: G(
                "Önce tek bir konudan ilk sekize en fazla kaç kart gireceğini belirle. Kartlar anında yeniden sıralanır.|Start by setting the maximum cards per topic in the top eight. The list re-ranks immediately."
              )
            }),
            W.jsxs("div", {
              className: "socCapFocus",
              children: [
                W.jsx(bd, {
                  label: "Konu başına kart sınırı|Cards per topic",
                  value: a.cap,
                  min: 1,
                  max: 8,
                  set: val => b({ ...a, cap: val }),
                  format: val => val + " " + G("kart|cards")
                }),
                W.jsx("small", {
                  children: G(
                    "Sınırı düşürmek tek bir konunun tüm akışı kaplamasını önler.|Lowering this cap stops one topic from filling the entire feed."
                  )
                })
              ]
            }),
            W.jsxs("details", {
              className: "socAdvanced",
              children: [
                W.jsx("summary", { children: G("Gelişmiş ayarlar: ağırlıklar ve hazır kurallar|Advanced settings: weights and presets") }),
                W.jsxs("div", {
                  className: "socFlow",
                  children: [
                    W.jsxs("div", {
                      className: "line",
                      children: [
                        ["Başlangıç|Start", "Popüler|Popular", "Keşif|Discovery"].map((lbl, idx) =>
                          W.jsx("button", { type: "button", onClick: () => b(bl[[0, 1, 3][idx]]), children: G(lbl) }, idx)
                        ),
                        W.jsxs("button", {
                          type: "button",
                          className: "push",
                          onClick: () => i(!0),
                          children: [W.jsx(wc, {}), G("Kural kodu|Rule code")]
                        })
                      ]
                    }),
                    W.jsx("div", {
                      className: "weightMix",
                      children: a.weights.slice(0, 4).map((wVal, idx) =>
                        W.jsx("div", { style: { flex: wVal, background: pl[[0, 1, 3, 4][idx]] } }, idx)
                      )
                    }),
                    vl.map((lbl, idx) =>
                      W.jsxs(
                        "div",
                        {
                          className: "weightSlide",
                          style: cp([0, 1, 3, 4, 2][idx]),
                          children: [
                            W.jsx(bd, {
                              label: lbl,
                              value: a.weights[idx],
                              min: 0,
                              max: 100,
                              step: 1,
                              set: val => b({ ...a, weights: a.weights.map((cur, pos) => (pos === idx ? val : cur)) })
                            }),
                            W.jsx("small", {
                              children: G(
                                [
                                  "Önceki kararlara benzeyen konuları öne alır.|Favour topics suggested by earlier choices.",
                                  "Kurgusal topluluk puanına öncelik verir.|Use the fictional community score.",
                                  "Yeni kliplere öncelik verir.|Favour newer clips.",
                                  "Takip edilen kanallara öncelik verir.|Favour followed channels.",
                                  "Her tekrar için puan düşürür.|Deduct points per repeated topic."
                                ][idx]
                              )
                            })
                          ]
                        },
                        idx
                      )
                    )
                  ]
                })
              ]
            }),
            r && W.jsx(nm, { own: a, valid: v, update: b, close: () => i(!1) }),
            !v && W.jsx(q, { type: "warn", children: "İlk dört ölçütten en az birine ağırlık ver.|Give at least one of the first four factors a positive weight." })
          ]
        }),
        W.jsxs("div", {
          className: "panel socFlow",
          children: [
            W.jsxs("div", {
              className: "line spread",
              children: [
                W.jsx("h3", { children: G("İki profilde dene|Test on two profiles") }),
                W.jsxs("span", { className: "tag" + (allMet ? " socPassTag" : ""), children: [l ? y : "—", "/4"] })
              ]
            }),
            tm.map((goalLabel, idx) =>
              W.jsxs(
                "div",
                {
                  className: "ruleGoal socGoalRow" + (l ? (h.ok[idx] ? " isPass" : " isMiss") : ""),
                  "data-goal-state": l ? (h.ok[idx] ? "pass" : "miss") : "idle",
                  children: [
                    W.jsx("i", { className: l ? (h.ok[idx] ? "pass" : "miss") : "", children: l ? (h.ok[idx] ? "✓" : "×") : idx + 1 }),
                    W.jsxs("div", {
                      className: "socGoalBody",
                      children: [
                        W.jsxs("span", {
                          children: [
                            W.jsx("em", { className: "socProfileTag", children: G(goalMeta[idx].who) }),
                            " ",
                            G(goalLabel)
                          ]
                        }),
                        l &&
                          W.jsxs("small", {
                            children: [
                              W.jsx("b", { children: G(h.ok[idx] ? "Sağlandı|Met" : "Eksik|Not met") }),
                              " · ",
                              goalMeta[idx].detail
                            ]
                          })
                      ]
                    })
                  ]
                },
                idx
              )
            ),
            W.jsxs("div", {
              className: "line",
              children: [
                W.jsxs("button", {
                  type: "button",
                  className: (allMet ? "" : "accent ") + "growFlex",
                  disabled: !v,
                  onClick: function () {
                    u(!0);
                    t({ tests: e.tests + 1, lastTest: y }, "feedBuild", null, y + "/4");
                    _d(y === 4 ? 2 : 0);
                  },
                  children: [W.jsx(or, {}), G("Kuralları sına|Test rules")]
                }),
                W.jsxs("button", {
                  type: "button",
                  className: allMet ? "accent socApplyReady" : "",
                  "data-ready": allMet ? "true" : "false",
                  disabled: !l || !v,
                  onClick: function () {
                    m(!0);
                    t({ own: a, policy: 4, balance: y }, "feedApply", y === 4 ? 3 : null, y + "/4");
                  },
                  children: [W.jsx(H, {}), G("Akışıma uygula|Apply to feed")]
                })
              ]
            }),
            l &&
              W.jsx(q, {
                type: y === 4 ? "good" : "warn",
                children: G(
                  y === 4
                    ? "4/4 hedef sağlandı! Şimdi vurgulanan “Akışıma uygula” düğmesine bas.|4/4 goals met! Now press the highlighted “Apply to feed” button."
                    : "Eksik hedefler için konu başına kart sınırını düşürüp tekrar sına.|Lower the cards-per-topic cap for unmet goals and test again."
                )
              }),
            p && W.jsxs("button", { type: "button", onClick: () => n(0), children: [G("Kural etkin · Akışı aç|Rule active · Open feed"), W.jsx(F, {})] })
          ]
        })
      ]
    }),
    W.jsxs("div", {
      className: "panel socFlow",
      children: [
        W.jsxs("div", {
          className: "line spread",
          children: [W.jsx("h3", { children: G("Canlı önizleme|Live preview") }), W.jsx("span", { className: "liveScore", children: G("İlk sekiz|Top eight") })]
        }),
        W.jsx(yd, { label: "Deneme profili|Test profile", value: s, set: c, list: ["Uzay|Space", "Spor|Sports", "Ben|Me"] }),
        W.jsx("small", {
          children: G(
            s === 2
              ? "Akışındaki kararların salt okunur kopyası kullanılır. Kişisel geçmişin değişmez.|Uses a read-only copy of your feed history. Your personal history is unchanged."
              : "Sanal izleyici kendi konusundan dört klibi beğendi, birini kaydetti ve bir kanalı takip etti.|The virtual viewer liked four clips from the topic, saved one and followed one channel."
          )
        }),
        W.jsxs("div", {
          className: "socShareBanner",
          role: "status",
          children: [
            W.jsx("strong", { children: socTopShareText(g, _) }),
            W.jsxs("span", { children: [_.variety, "/8 ", G("farklı konu|distinct topics"), " · ", _.unique, " ", G("kanal|channels")] })
          ]
        }),
        W.jsx(wp, { rows: g }),
        W.jsx("div", {
          className: "socList",
          children: g.map((item, idx) => W.jsx(vp, { n: idx + 1, r: item, on: () => f(item) }, item.id))
        }),
        W.jsx("small", { children: G("Her karta dokunarak puan dökümünü açabilirsin.|Select any card for a breakdown of its score.") })
      ]
    }),
    d && W.jsx(gp, { row: d, policy: 4, own: a, close: () => f(null) })
  ]});
}

function im({ s: e, u: t }) {
  let [n, r] = x.useState(1);
  let [i, a] = x.useState([0, 3]);
  let [o, s] = x.useState(-1);
  let [c, l] = x.useState(!1);
  let [u, d] = x.useState(null);

  let f = n === 0 ? e.trail : n === 3 ? [] : ru(n - 1);
  let p = i.map(pol => El(f, pol, e.own));
  let match = socMatchById(p[0], p[1]);
  let m = match.sharedIds;

  function h() {
    s(-1);
    l(!1);
  }

  return W.jsxs("div", {
    className: "panel socFlow",
    children: [
      W.jsxs("div", {
        className: "line spread",
        children: [W.jsx("h2", { children: G("İki sıralamayı karşılaştır|Compare two rankings") }), W.jsx(hp, {})]
      }),
      W.jsx(yd, {
        list: iu,
        label: "Profil|Profile",
        value: n,
        set: val => {
          r(val);
          h();
        }
      }),
      W.jsx("small", {
        children: G(
          "İki liste aynı 64 klibi sıralar. Aynı klibi sabit kimlik numarasıyla (#01–#64) eşleştir. İki farklı kural seçip ortak klip sayısını tahmin et.|Both lists rank the same 64 clips. Match the same clip by its fixed ID (#01–#64). Pick two different rules and predict the overlap."
        )
      }),
      W.jsx("div", {
        className: "two compareClips",
        children: p.map((rows, sideIdx) => {
          let stats = nu(rows);
          return W.jsxs(
            "div",
            {
              className: "socFlow",
              children: [
                W.jsxs("label", {
                  className: "line",
                  children: [
                    W.jsx("b", { className: "circleRank", children: sideIdx ? "B" : "A" }),
                    W.jsx("select", {
                      className: "growFlex",
                      "aria-label": G("Sıralama|Ranking") + " " + (sideIdx ? "B" : "A"),
                      value: i[sideIdx],
                      onChange: ev => {
                        a(i.map((cur, pos) => (sideIdx === pos ? +ev.target.value : cur)));
                        h();
                      },
                      children: _l.map((lbl, idx) => W.jsx("option", { value: idx, children: G(lbl) }, idx))
                    })
                  ]
                }),
                W.jsx(wp, { rows }),
                W.jsxs("div", {
                  className: "line spread",
                  children: [
                    W.jsxs("b", { children: [stats.variety, "/8 ", G("farklı konu|distinct topics")] }),
                    W.jsx("small", { children: socTopShareText(rows, stats) })
                  ]
                }),
                W.jsx("div", {
                  className: "socList",
                  children: rows.map((row, idx) => {
                    let isShared = c && match.sharedSet.has(row.id);
                    let otherRank = sideIdx === 0 ? match.indexB.get(row.id) : match.indexA.get(row.id);
                    let pairBadge = isShared ? (sideIdx === 0 ? "B #" + otherRank : "A #" + otherRank) : null;
                    return W.jsx(
                      vp,
                      {
                        n: idx + 1,
                        r: row,
                        showId: !0,
                        marked: isShared,
                        badge: pairBadge,
                        meta: ap(row.id) + " · " + G(fl[row.topic]) + (isShared ? " · " + G("Ortak|Shared") : ""),
                        on: () => d([row, i[sideIdx]])
                      },
                      row.id
                    );
                  })
                })
              ]
            },
            sideIdx
          );
        })
      }),
      W.jsx("h3", { children: G("İlk sekizde kaç ortak klip var?|How many clips are in both top eights?") }),
      W.jsxs("div", {
        className: "line",
        children: [
          Array.from({ length: 9 }, (_, val) =>
            W.jsx(
              "button",
              {
                type: "button",
                className: o === val ? "chosen" : "",
                onClick: () => {
                  s(val);
                  l(!1);
                },
                children: val
              },
              val
            )
          ),
          W.jsx("button", {
            type: "button",
            className: "accent push",
            disabled: o < 0 || i[0] === i[1],
            onClick: function () {
              l(!0);
              t({ pairResult: { pair: i, who: n, shared: m.length } }, "feedAB", o === m.length ? 4 : null, m.length + "/8");
            },
            children: G("Ortakları göster|Reveal overlap")
          })
        ]
      }),
      i[0] === i[1] && W.jsx("small", { children: G("İki farklı kural seç.|Choose two different rules.") }),
      c &&
        W.jsxs(q, {
          type: o === m.length ? "good" : "warn",
          children: [
            o === m.length ? G("Doğru! |Correct! ") : G("✓ simgeli ortak kartları tekrar say. |Count the ✓ marked shared cards again. "),
            G("Ortak klipler|Shared clips"),
            " · ",
            m.map(ap).join(" ") || G("Yok|None"),
            " (",
            m.length,
            "/8)"
          ]
        }),
      u && W.jsx(gp, { row: u[0], policy: u[1], own: e.own, close: () => d(null) })
    ]
  });
}

var am = [
  { id: 1, watched: 0.1, skip: !0 },
  { id: 0, watched: 1, like: !0 },
  { id: 2, watched: 0.32, skip: !0 },
  { id: 9, watched: 0.76, save: !0 },
  { id: 5, watched: 0.44, like: !0, save: !0 }
];

function om({ s: e, u: t, go: n }) {
  let [r, i] = x.useState(!0);
  let [a, o] = x.useState(1);
  let [s, c] = x.useState(-1);
  let [l, u] = x.useState(!1);

  let d = r ? am : e.trail;
  let safeIdx = d.length ? (a >= 0 && a < d.length ? a : 0) : -1;
  let f = safeIdx >= 0 ? d[safeIdx] : null;
  let p = f ? d.filter((_, idx) => idx !== safeIdx) : d;
  let activePolicy = r && (e.policy === 1 || e.policy === 2) ? 0 : e.policy;
  let m = f ? [d, p].map(list => El(list, activePolicy, e.own)) : [[], []];
  let h = Tl(d);
  let g = Tl(p);
  let diff = f ? socRankingDiff(m[0], m[1]) : null;

  let v = idx => {
    o(idx);
    c(-1);
  };

  function pickDefaultPersonalIdx() {
    if (!e.trail.length) return -1;
    let base = El(e.trail, e.policy, e.own);
    for (let idx = 0; idx < e.trail.length; idx++) {
      let without = El(e.trail.filter((_, k) => k !== idx), e.policy, e.own);
      if (socRankingDiff(base, without).orderChanged) return idx;
    }
    return 0;
  }

  function renderFootprintList(rows, side) {
    return W.jsx("div", {
      className: "socFootprintGrid",
      children: rows.map((row, idx) => {
        let state = "same";
        let badge = null;
        if (side === 0) {
          if (diff.removedIds.has(row.id)) {
            state = "removed";
            badge = G("− Çıkar|− Drops");
          } else if (diff.movedIds.has(row.id)) {
            state = "moved";
            badge = "↕ #" + (idx + 1) + "→#" + (diff.afterIndex.get(row.id) + 1);
          }
        } else {
          if (diff.addedIds.has(row.id)) {
            state = "added";
            badge = G("+ Yeni|+ New");
          } else if (diff.movedIds.has(row.id)) {
            state = "moved";
            badge = "↕ #" + (diff.beforeIndex.get(row.id) + 1) + "→#" + (idx + 1);
          }
        }
        return W.jsxs(
          "div",
          {
            className: "socFootCard is-" + state,
            style: cp(row.topic),
            "data-clip-id": row.id,
            "data-diff": state,
            children: [
              W.jsxs("div", {
                className: "socFootTop",
                children: [
                  W.jsx("b", { className: "socFootRank", children: "#" + (idx + 1) }),
                  W.jsx("span", { className: "socClipId", children: ap(row.id) }),
                  badge && W.jsx("span", { className: "socDiffPill is-" + state, children: badge })
                ]
              }),
              W.jsx(pp, { clip: row }),
              W.jsx("b", { className: "socFootTitle", children: G(row.title) }),
              W.jsxs("span", {
                className: "tinyTopic",
                children: [W.jsx("i", { "aria-hidden": "true" }), G(fl[row.topic])]
              })
            ]
          },
          row.id
        );
      })
    });
  }

  return W.jsxs(`div`,{className:`socSplit`,children:[
    W.jsxs("section", {
      className: "panel socFlow",
      children: [
        W.jsx("h2", { children: G("Karar geçmişi|Decision history") }),
        W.jsx(yd, {
          list: ["Kendi geçmişim|My decisions", "Örnek geçmiş|Sample history"],
          value: +r,
          set: val => {
            i(!!val);
            v(val ? 1 : pickDefaultPersonalIdx());
          },
          label: "Geçmiş|History"
        }),
        W.jsx("p", {
          children: G(
            "Tek bir karar seç. Bu karar varken ve yokken oluşan iki öneri listesini yan yana karşılaştır; değişen kartlar işaretlenir.|Choose one decision. Compare the recommendations with and without that decision; changed cards are marked."
          )
        }),
        !d.length &&
          W.jsxs("button", {
            type: "button",
            className: "accent",
            onClick: () => n(0),
            children: [G("İlk klibini izle|Watch a clip"), W.jsx(F, {})]
          }),
        W.jsx("div", {
          className: "trailScroll historyList",
          children: d.map((item, idx) => {
            let clip = gl[item.id];
            return W.jsxs(
              "button",
              {
                type: "button",
                className: "rankItem " + (safeIdx === idx ? "chosen" : ""),
                onClick: () => v(idx),
                children: [
                  W.jsx("span", { className: "rankN", children: idx + 1 }),
                  W.jsx(pp, { clip }),
                  W.jsxs("span", {
                    className: "rankName",
                    children: [
                      W.jsx("b", { children: ap(clip.id) + " · " + G(clip.title) }),
                      W.jsx("small", { children: G(fl[clip.topic]) + " · " + dp(item) })
                    ]
                  }),
                  W.jsx("b", { children: sp(wl(item)) })
                ]
              },
              idx
            );
          })
        }),
        W.jsx(q, {
          icon: ss,
          children:
            "Gerçek platform verisi toplanmaz ve dışarıya hiçbir kayıt gönderilmez. Bu kurgusal simülasyondaki kararlar yalnızca bu tarayıcıda kalır.|No real platform data is collected or sent anywhere. Decisions in this fictional simulation stay only in this browser."
        }),
        !r &&
          d.length > 0 &&
          W.jsxs("button", {
            type: "button",
            className: "error",
            onClick: () => u(!0),
            children: [W.jsx(uc, {}), G("Akış geçmişini temizle|Clear feed history")]
          })
      ]
    }),
    W.jsxs("section", {
      className: "panel socFlow",
      children: [
        W.jsxs("div", {
          className: "line spread",
          children: [
            W.jsx("h3", { children: G("Tek bir kararın etkisi|Effect of one decision") }),
            W.jsx("span", { className: "tag", children: G(_l[activePolicy]) })
          ]
        }),
        f
          ? W.jsxs(W.Fragment, {
              children: [
                W.jsxs("div", {
                  className: "line wrapLine",
                  children: [
                    W.jsx(fp, { k: f.id % 8 }),
                    W.jsxs("b", { children: [Math.round(h.scores[f.id % 8]), " → ", Math.round(g.scores[f.id % 8])] }),
                    W.jsx("span", {
                      className: "push microTag",
                      children: diff.orderChanged
                        ? diff.replacedCount +
                          "/8 " +
                          G("kart değişti|replaced") +
                          (diff.reorderedCount > 0 ? " · " + diff.reorderedCount + " " + G("sıra kaydı|moved") : "")
                        : G("Sıralama değişmedi|Ranking unchanged")
                    })
                  ]
                }),
                W.jsxs("div", {
                  className: "socFootprintCompare",
                  children: [
                    W.jsxs("div", {
                      className: "socFlow",
                      children: [
                        W.jsx("b", { children: G("Bu karar varken|With this decision") }),
                        renderFootprintList(m[0], 0)
                      ]
                    }),
                    W.jsxs("div", {
                      className: "socFlow",
                      children: [
                        W.jsx("b", { children: G("Bu karar yokken|Without this decision") }),
                        renderFootprintList(m[1], 1)
                      ]
                    })
                  ]
                }),
                W.jsx(_p, { before: h.scores, after: g.scores }),
                W.jsx("h3", { children: G("İzleme süresi neyi kesin olarak gösterir?|What does watch time tell us for certain?") }),
                [
                  "Klibi sevdiğimi|That I liked the clip",
                  "Klibin ne kadarının oynatıldığını|How much of the clip played",
                  "Bu konuyu hep seçeceğimi|That I will always choose this topic"
                ].map((opt, idx) =>
                  W.jsx(
                    "button",
                    {
                      type: "button",
                      className: idx === s ? "chosen" : "",
                      onClick: () => {
                        c(idx);
                        t({}, "feedTrail", idx === 1 ? 5 : null);
                      },
                      children: G(opt)
                    },
                    idx
                  )
                ),
                s >= 0 &&
                  W.jsx(q, {
                    type: s === 1 ? "good" : "warn",
                    children:
                      s === 1
                        ? "Doğru. İzleme süresi yalnızca videonun ne kadar oynatıldığını gösterir; beğeni ya da niyeti kesin kanıtlamaz.|Correct. Watch time only shows how much played; it cannot prove liking or intent."
                        : "Sistemin gerçekten ölçebildiği veriyi düşün: niyeti değil, oynatılan süreyi ölçebilir.|Think about what the system can truly measure: playback duration, not intent."
                  })
              ]
            })
          : W.jsxs("div", {
              className: "emptySocial",
              children: [
                W.jsx(Tf, { size: 145 }),
                W.jsx("p", { children: G("Örnek geçmişten veya kendi geçmişinden bir karar satırı seç.|Select one decision row from sample or personal history.") })
              ]
            })
      ]
    }),
    l &&
      W.jsxs(Sd, {
        title: "Geçmiş silinsin mi?|Clear history?",
        close: () => u(!1),
        children: [
          W.jsx("p", {
            children: G(
              "Bu profilin sosyal medya akışındaki tercihleri silinir. Görevler, notlar ve test puanları korunur.|This clears this profile’s feed preferences. Mission progress, notes and quiz scores stay intact."
            )
          }),
          W.jsxs("div", {
            className: "line gapTop",
            children: [
              W.jsx("button", { type: "button", onClick: () => u(!1), children: G("Vazgeç|Cancel") }),
              W.jsx("button", {
                type: "button",
                className: "error",
                onClick: function () {
                  t({ trail: [], total: 0, events: e.events.filter(ev => ev.code !== "feedAction") });
                  i(!0);
                  v(1);
                  u(!1);
                },
                children: G("Geçmişi sil|Clear history")
              })
            ]
          })
        ]
      })
  ]});
}
// === SOCIAL_RM_IM_OM_END ===
