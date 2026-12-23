/*
 * Kodera AI Lab — Phase 5C & 5D Core Analytics, Student Store,
 * Outcome Mastery, Unified Notebook, Mistakes Review, Recommendations,
 * First-vs-Latest Trends, 10 Mastery Badges, and Portable Export/Import Engine
 *
 * Pure, deterministic logic with zero DOM coupling so it runs identically
 * in the browser and under Node automated tests.
 */

const P5_SLUGS = ["training", "city", "llm", "social", "rl", "brain", "galaxy", "sound", "diff", "detective", "fair", "swarm"];

function p5SafeText(val, maxLen = 600) {
  return String(val == null ? "" : val).replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F]/g, "").slice(0, maxLen);
}

function p5ModeTag(isSchool) {
  return isSchool ? "school" : "device";
}

function p5StudentStoreKey(who, mode) {
  return JSON.stringify([String(mode || "device"), String(who || "")]);
}

function p5EmptyStudentStore() {
  return {
    glossary: {},
    notes: {},
    portfolio: { selectedIds: [], reflection: "", goal: "" },
    badgesEarned: {}
  };
}

function p5ReadAllStudentStores() {
  try {
    let raw = JSON.parse(localStorage.getItem("kodera.p5.student.v1") || "{}");
    return raw && typeof raw === "object" ? raw : {};
  } catch {
    return {};
  }
}

function p5ReadStudentStore(who, mode) {
  let all = p5ReadAllStudentStores();
  let rec = all[p5StudentStoreKey(who, mode)];
  let base = p5EmptyStudentStore();
  if (!rec || typeof rec !== "object") return base;
  return {
    glossary: rec.glossary && typeof rec.glossary === "object" ? rec.glossary : {},
    notes: rec.notes && typeof rec.notes === "object" ? rec.notes : {},
    portfolio: {
      selectedIds: Array.isArray(rec.portfolio?.selectedIds) ? rec.portfolio.selectedIds.map(String) : [],
      reflection: typeof rec.portfolio?.reflection === "string" ? rec.portfolio.reflection : "",
      goal: typeof rec.portfolio?.goal === "string" ? rec.portfolio.goal : ""
    },
    badgesEarned: rec.badgesEarned && typeof rec.badgesEarned === "object" ? rec.badgesEarned : {}
  };
}

function p5WriteStudentStore(who, mode, nextStore) {
  try {
    let all = p5ReadAllStudentStores();
    all[p5StudentStoreKey(who, mode)] = nextStore;
    localStorage.setItem("kodera.p5.student.v1", JSON.stringify(all));
    return { ok: !0 };
  } catch (err) {
    return { ok: !1, error: String(err?.message || "storage_error") };
  }
}

// Read Phase 3 Inquiry Trail records for a specific learner & lab slug
function p5ReadPhase3(who, mode, slug) {
  try {
    let key = "kodera.inquiry.v1:" + JSON.stringify([mode || "device", who || "", slug]);
    let raw = JSON.parse(localStorage.getItem(key) || "null");
    if (!raw || typeof raw !== "object") return { history: [], draft: null };
    let history = Array.isArray(raw.history) ? raw.history.filter(h => h && typeof h === "object") : [];
    return { history, draft: raw.d || null };
  } catch {
    return { history: [], draft: null };
  }
}

// Read & evaluate Phase 4 Lab Practice state for a specific learner & lab slug
function p5ReadPhase4(who, mode, slug) {
  try {
    let key = "kodera.practice.v1:" + JSON.stringify([mode || "device", who || "", slug]);
    let raw = localStorage.getItem(key);
    if (!raw) return { saved: !1, state: null, result: null, pass: !1 };
    let state = JSON.parse(raw);
    if (!state || typeof state !== "object") return { saved: !1, state: null, result: null, pass: !1 };
    let models = typeof koderaPracticeModels === "function" ? koderaPracticeModels(window) : null;
    let fn = models?.[slug];
    let result = null;
    if (typeof fn === "function") {
      try { result = fn(state); } catch { result = null; }
    }
    return { saved: !0, state, result, pass: !!result?.pass };
  } catch {
    return { saved: !1, state: null, result: null, pass: !1 };
  }
}

function p5LabCoreDone(lab) {
  if (!lab || !lab.marks) return 0;
  let n = 0;
  for (let i = 0; i < 4; i++) if (lab.marks[i]) n++;
  return n;
}

function p5LabExtraDone(lab) {
  if (!lab || !lab.marks) return 0;
  let n = 0;
  for (let i = 4; i < 6; i++) if (lab.marks[i]) n++;
  return n;
}

function p5LabXp(lab) {
  return p5LabCoreDone(lab) * 50 + p5LabExtraDone(lab) * 25;
}

// Keep task completion distinct from correctness. Round once at the displayed scope.
function k7Progress(core,extra,trails,practicals,answered,labs=1) {
  const score=(40*core/4+10*extra/2+15*trails+20*practicals+15*answered/12)/labs;
  return Math.min(100,Math.max(0,Math.round(score*10)/10));
}
function p5MasteryLevel(pct,answered,task,applied) {
  if(!answered||!Number.isFinite(pct))return "unassessed";
  if(answered<2)return "insufficient";
  if(pct>=90&&answered>=3&&task&&applied)return "advanced";
  if(pct>=70&&task)return "proficient";
  if(pct>=50)return "developing";
  return "beginning";
}

function p5LevelLabel(status) {
  return {
    insufficient: "Veri yetersiz|Insufficient evidence",
    unassessed: "Henüz değerlendirilmedi|Not yet assessed",
    beginning: "Başlangıç|Beginning",
    developing: "Gelişiyor|Developing",
    proficient: "Yeterli|Proficient",
    advanced: "İleri|Advanced"
  }[status] || "Henüz değerlendirilmedi|Not yet assessed";
}

function p5OutcomeText(labIdx, outcomeId) {
  let pack = window.__KODERA_P5_TEACHER__?.[labIdx];
  let found = pack?.lesson?.outcomes?.find(o => o.id === outcomeId);
  return found ? found.text : outcomeId + "|" + outcomeId;
}

// ---------------------------------------------------------------------------
// 34.1 — Outcome-Based Progress vs. Mastery Analytics (Strictly Separated!)
// ---------------------------------------------------------------------------
function p5ComputeStudentAnalytics(user, who, mode = "device") {
  let oMap = window.__KODERA_P5_OUTCOME_MAP__ || {};
  let labsOut = [];
  let allOutcomes = [];
  let totalCore = 0, totalExtra = 0, totalP3Done = 0, totalP3Runs = 0, totalP4Pass = 0, totalP4Saved = 0;
  let totalQAns = 0, totalQCorrect = 0, totalQFirst = 0, totalXp = 0;

  for (let labIdx = 0; labIdx < 12; labIdx++) {
    let lab = user?.labs?.[labIdx] || { marks: {}, attempts: {}, rounds: [], journal: [], forecasts: {}, events: [] };
    let slug = P5_SLUGS[labIdx];
    let p3 = p5ReadPhase3(who, mode, slug);
    let p4 = p5ReadPhase4(who, mode, slug);
    let coreDone = p5LabCoreDone(lab);
    let extraDone = p5LabExtraDone(lab);
    let p3Runs = p3.history.length;
    let p3Done = p3Runs > 0 ? 1 : 0;
    let p4Pass = p4.pass ? 1 : 0;
    let p4Saved = p4.saved ? 1 : 0;
    let xp = p5LabXp(lab);

    let attempts = lab.attempts || {};
    let qAns = 0, qCor = 0, qFirst = 0;
    for (let qi = 0; qi < 12; qi++) {
      let a = attempts[qi];
      if (a && typeof a === "object" && a.last != null) {
        qAns++;
        if (a.last === 0) qCor++;
        if (a.first === 0) qFirst++;
      }
    }

    let completionPct = k7Progress(coreDone,extraDone,p3Done,p4Pass,qAns);
    let masteryPct = qAns > 0 ? Math.min(100, Math.max(0, Math.round((qCor / qAns) * 100))) : null;
    let status = p5MasteryLevel(masteryPct,qAns,coreDone+extraDone,p4Pass);

    let labOutcomes = (oMap[labIdx] || []).map(def => {
      let oqAns = 0, oqCor = 0, oqFirst = 0;
      for (let qi of def.qIdx) {
        let a = attempts[qi];
        if (a && typeof a === "object" && a.last != null) {
          oqAns++;
          if (a.last === 0) oqCor++;
          if (a.first === 0) oqFirst++;
        }
      }
      let mDone = def.marks.filter(mi => !!lab.marks?.[mi]).length;
      let mTotal = def.marks.length;
      let oMastery = oqAns > 0 ? Math.round((oqCor / oqAns) * 100) : null;
      let oStatus = p5MasteryLevel(oMastery,oqAns,mDone,p4Pass);
      let outObj = {
        id: def.id,
        labIdx,
        slug,
        text: p5OutcomeText(labIdx, def.id),
        qIdx: def.qIdx,
        qAnswered: oqAns,
        qTotal: def.qIdx.length,
        qCorrect: oqCor,
        qFirst: oqFirst,
        mDone,
        mTotal,
        p3Done: p3Done > 0,
        p4Pass: p4Pass > 0,
        hasActivity: oqAns > 0 || mDone > 0 || p3Done > 0 || p4Pass > 0,
        masteryPct: oMastery,
        status: oStatus
      };
      allOutcomes.push(outObj);
      return outObj;
    });

    labsOut.push({
      labIdx,
      slug,
      coreDone,
      extraDone,
      p3Runs,
      p3Done: p3Done > 0,
      p4Saved: p4Saved > 0,
      p4Pass: p4Pass > 0,
      qAnswered: qAns,
      qCorrect: qCor,
      qFirst,
      xp,
      completionPct,
      masteryPct,
      status,
      outcomes: labOutcomes
    });

    totalCore += coreDone;
    totalExtra += extraDone;
    totalP3Done += p3Done;
    totalP3Runs += p3Runs;
    totalP4Pass += p4Pass;
    totalP4Saved += p4Saved;
    totalQAns += qAns;
    totalQCorrect += qCor;
    totalQFirst += qFirst;
    totalXp += xp;
  }

  let completionPct = k7Progress(totalCore,totalExtra,totalP3Done,totalP4Pass,totalQAns,12);
  let masteryPct = totalQAns > 0 ? Math.min(100, Math.max(0, Math.round((totalQCorrect / totalQAns) * 100))) : null;
  let firstPct = totalQAns > 0 ? Math.min(100, Math.max(0, Math.round((totalQFirst / totalQAns) * 100))) : null;
  let strongOutcomes = allOutcomes.filter(o => o.status === "proficient" || o.status === "advanced");
  let growthOutcomes = allOutcomes.filter(o => o.status === "beginning" || o.status === "developing");
  let unassessedOutcomes = allOutcomes.filter(o => ["unassessed","insufficient"].includes(o.status));

  return {
    completionPct,
    masteryPct,
    firstPct,
    overallStatus: p5MasteryLevel(masteryPct,totalQAns,strongOutcomes.length,strongOutcomes.some(o=>o.status==="advanced")),
    totalCore,
    totalExtra,
    totalMissions: totalCore + totalExtra,
    totalP3Done,
    totalP3Runs,
    totalP4Pass,
    totalP4Saved,
    totalQAns,
    totalQCorrect,
    totalQFirst,
    totalXp,
    labs: labsOut,
    outcomes: allOutcomes,
    strongOutcomes,
    growthOutcomes,
    unassessedOutcomes
  };
}

// ---------------------------------------------------------------------------
// 34.3 — Unified Personal Experiment Notebook (Phase 3 + Phase 4 + Classic Journal)
// ---------------------------------------------------------------------------
function p5CollectNotebookEntries(user, who, mode = "device", store = null) {
  let st = store || p5ReadStudentStore(who, mode);
  let inv = typeof koderaInvestigations === "function" ? koderaInvestigations() : {};
  let entries = [];

  for (let labIdx = 0; labIdx < 12; labIdx++) {
    let lab = user?.labs?.[labIdx] || {};
    let slug = P5_SLUGS[labIdx];

    // 1. Phase 3 Inquiry Trail history
    let p3 = p5ReadPhase3(who, mode, slug);
    let trail = inv?.[slug];
    p3.history.forEach((h, hi) => {
      let id = "p3:" + slug + ":" + (h.at || hi);
      let maxV = trail ? Number(trail[5]) || 100 : Math.max(1, Number(h.ra) || 1, Number(h.rb) || 1);
      entries.push({
        id,
        source: "phase3",
        sourceLabel: "Aşama 3 · Deney Rotası|Phase 3 · Inquiry Trail",
        labIdx,
        slug,
        date: Number(h.at) || 0,
        question: trail ? trail[0] : "Kontrollü A/B deneyi|Controlled A/B experiment",
        variable: trail ? trail[1] : "Değişken|Variable",
        metric: trail ? trail[4] : "Sonuç|Result",
        prediction: p5SafeText(h.pred || "", 300),
        settingsSummary: "A = " + h.a + " · B = " + h.b,
        valA: Number(h.ra),
        valB: Number(h.rb),
        maxVal: maxV,
        explanation: p5SafeText(h.note || "", 400),
        hints: Number(h.hints) || 0,
        goalMet: !0,
        personalNote: st.notes?.[id] || ""
      });
    });

    // 2. Phase 4 Lab-Specific Practice
    let p4 = p5ReadPhase4(who, mode, slug);
    if (p4.saved && p4.state) {
      let id = "p4:" + slug;
      let pairs = Object.entries(p4.state)
        .filter(([, v]) => typeof v !== "object")
        .slice(0, 6)
        .map(([k, v]) => k + "=" + v)
        .join(", ");
      entries.push({
        id,
        source: "phase4",
        sourceLabel: "Aşama 4 · Laboratuvar Uygulaması|Phase 4 · Lab Practical",
        labIdx,
        slug,
        date: Number(lab.events?.at?.(-1)?.time) || 0,
        question: "Laboratuvara özgü uygulamalı görev|Lab-specific practical challenge",
        variable: "Uygulama ayarları|Practice controls",
        metric: "Hedef durumu|Goal status",
        prediction: "",
        settingsSummary: pairs || "Kayıtlı ayar|Saved state",
        valA: null,
        valB: null,
        maxVal: null,
        explanation: p4.pass
          ? "Uygulama hedef koşulları doğrulandı.|Practical target criteria verified."
          : "Deney kaydedildi; hedef koşul henüz tamamlanmadı.|Attempt saved; target condition not yet met.",
        hints: 0,
        goalMet: !!p4.pass,
        personalNote: st.notes?.[id] || ""
      });
    }

    // 3. Classic Lab Journal observations
    (lab.journal || []).forEach((j, ji) => {
      if (!j || !j.text) return;
      let id = "jr:" + labIdx + ":" + (j.time || ji);
      entries.push({
        id,
        source: "journal",
        sourceLabel: "Laboratuvar Günlüğü|Lab Journal",
        labIdx,
        slug,
        date: Number(j.time) || 0,
        question: lab.forecasts?.[j.k] ? "Tahmin: " + p5SafeText(lab.forecasts[j.k], 160) : "Laboratuvar gözlemi|Laboratory observation",
        variable: "",
        metric: "",
        prediction: p5SafeText(lab.forecasts?.[j.k] || "", 260),
        settingsSummary: "",
        valA: null,
        valB: null,
        maxVal: null,
        explanation: p5SafeText(j.text, 500),
        hints: 0,
        goalMet: !!lab.marks?.[j.k],
        personalNote: st.notes?.[id] || ""
      });
    });

    // 4. Classic Lab Conclusion / Reflection if written without a separate journal entry
    if (lab.reflect && String(lab.reflect).trim()) {
      let id = "ref:" + labIdx;
      entries.push({
        id,
        source: "journal",
        sourceLabel: "Laboratuvar Sonucu|Lab Conclusion",
        labIdx,
        slug,
        date: Number(lab.events?.at?.(-1)?.time) || 0,
        question: "Öğrenci sonuç yazısı|Student conclusion",
        variable: "",
        metric: "",
        prediction: "",
        settingsSummary: "",
        valA: null,
        valB: null,
        maxVal: null,
        explanation: p5SafeText(lab.reflect, 500),
        hints: 0,
        goalMet: p5LabCoreDone(lab) >= 4,
        personalNote: st.notes?.[id] || ""
      });
    }
  }

  entries.sort((a, b) => (b.date || 0) - (a.date || 0));
  return entries;
}

// ---------------------------------------------------------------------------
// 34.4 — Wrong Answers Review ("Yanlışlarım") & Safe Zero-Extra-XP Retry
// ---------------------------------------------------------------------------
function p5FindOutcomeForQuestion(labIdx, qi) {
  let list = window.__KODERA_P5_OUTCOME_MAP__?.[labIdx] || [];
  let hit = list.find(o => o.qIdx.includes(qi));
  return hit ? { id: hit.id, text: p5OutcomeText(labIdx, hit.id) } : { id: "L" + labIdx + "-O1", text: "" };
}

function p5CollectMistakes(user) {
  let qb = typeof uF !== "undefined" ? uF : window.__KODERA_QB__ || [];
  let list = [];
  for (let labIdx = 0; labIdx < 12; labIdx++) {
    let lab = user?.labs?.[labIdx];
    if (!lab || !lab.attempts) continue;
    let bank = qb[labIdx] || [];
    for (let qi = 0; qi < bank.length; qi++) {
      let a = lab.attempts[qi];
      if (!a || typeof a !== "object") continue;
      let hadWrong = a.last !== 0 || a.first !== 0 || (Number(a.wrongN) || 0) > 0;
      if (!hadWrong) continue;
      let q = bank[qi];
      if (!q) continue;
      let wrongChoiceIdx = a.last !== 0 ? a.last : (a.lastWrong != null && a.lastWrong !== 0 ? a.lastWrong : (a.first !== 0 ? a.first : 1));
      if (wrongChoiceIdx !== 1 && wrongChoiceIdx !== 2) wrongChoiceIdx = 1;
      let wrongCount = Number(a.wrongN) > 0 ? Number(a.wrongN) : (a.last !== 0 ? Math.max(1, Number(a.n) || 1) : 1);
      let outcome = p5FindOutcomeForQuestion(labIdx, qi);
      let opts = [q[1], q[2], q[3]];
      let choiceFeedback = wrongChoiceIdx === 1 && q[5] ? q[5] : wrongChoiceIdx === 2 && q[6] ? q[6] : q[4];
      list.push({
        key: labIdx + ":" + qi,
        labIdx,
        qi,
        outcomeId: outcome.id,
        outcomeText: outcome.text,
        stem: q[0],
        options: opts,
        correctText: opts[0],
        wrongChoiceIdx,
        wrongText: opts[wrongChoiceIdx],
        feedback: choiceFeedback,
        correctFeedback: q[4],
        wrongCount,
        attempts: Number(a.n) || 1,
        lastTs: Number(a.ts) || 0,
        resolved: a.last === 0
      });
    }
  }
  // Pending mistakes first, then highest wrongCount, then newest
  list.sort((a, b) => Number(a.resolved) - Number(b.resolved) || b.wrongCount - a.wrongCount || b.lastTs - a.lastTs);
  return list;
}

// Updates ONLY attempts & answers — strictly ZERO changes to lab.marks or XP!
function p5RecordMistakeRetry(user, labIdx, qi, pickedOptionIdx) {
  let lab = user?.labs?.[labIdx];
  if (!lab) return null;
  if (!lab.attempts || typeof lab.attempts !== "object") lab.attempts = {};
  if (!lab.answers || typeof lab.answers !== "object") lab.answers = {};
  let prev = lab.attempts[qi];
  let now = Date.now();
  let prevWrongN = Number(prev?.wrongN) || (prev && (prev.first !== 0 || prev.last !== 0) ? 1 : 0);
  let next = {
    last: pickedOptionIdx,
    first: prev?.first ?? pickedOptionIdx,
    firstTs: prev?.firstTs ?? prev?.ts ?? now,
    n: (Number(prev?.n) || 0) + 1,
    ts: now,
    wrongN: prevWrongN + (pickedOptionIdx !== 0 ? 1 : 0),
    lastWrong: pickedOptionIdx !== 0 ? pickedOptionIdx : (prev?.lastWrong ?? (prev?.first !== 0 ? prev?.first : void 0)),
    lastWrongTs: pickedOptionIdx !== 0 ? now : (prev?.lastWrongTs ?? prev?.ts)
  };
  lab.attempts[qi] = next;
  lab.answers[qi] = pickedOptionIdx;
  return next;
}

// Deterministic option shuffle matching Kodera's hF(labIdx, qi, attemptN)
function p5ShuffleOptionIndices(labIdx, qi, attemptN = 0) {
  if (typeof hF === "function") return hF(labIdx, qi, attemptN);
  let r = ([2, 0, 1, 1, 0, 2, 0, 1, 2, 2, 1, 0][qi % 12] + labIdx + attemptN) % 3;
  let arr = (qi + labIdx + attemptN) % 2 ? [1, 2] : [2, 1];
  arr.splice(r, 0, 0);
  return arr;
}

// ---------------------------------------------------------------------------
// 34.5 — Explainable, Rule-Based Task Recommendations (Max 3, Empty-Data Safe)
// ---------------------------------------------------------------------------
function p5BuildRecommendations(user, who, mode = "device", store = null) {
  let st = store || p5ReadStudentStore(who, mode);
  let analytics = p5ComputeStudentAnalytics(user, who, mode);
  let mistakes = p5CollectMistakes(user);
  let pendingMistakes = mistakes.filter(m => !m.resolved);
  let glossary = window.__KODERA_P5_GLOSSARY__ || [];
  let reviewConcepts = glossary.filter(c => st.glossary?.[c.id]?.status === "review");
  let notebook = p5CollectNotebookEntries(user, who, mode, st);
  let highHintTrials = notebook.filter(e => e.source === "phase3" && e.hints >= 2);

  // Guard: If no real performance data exists yet, DO NOT assume learning gaps!
  let hasEnoughData =
    analytics.totalQAns > 0 ||
    analytics.totalMissions > 0 ||
    analytics.totalP3Runs > 0 ||
    analytics.totalP4Saved > 0 ||
    reviewConcepts.length > 0;

  if (!hasEnoughData) {
    return { hasEnoughData: !1, items: [] };
  }

  let candidates = [];

  // Rule 1 (Priority 100): Pending mistakes — especially repeated mistakes
  if (pendingMistakes.length > 0) {
    let top = pendingMistakes[0];
    let sameLabCount = pendingMistakes.filter(m => m.labIdx === top.labIdx).length;
    candidates.push({
      priority: 100 + Math.min(20, top.wrongCount * 5),
      id: "rec-mistakes-" + top.labIdx,
      actionType: "mistakes",
      labIdx: top.labIdx,
      outcomeId: top.outcomeId,
      outcomeText: top.outcomeText,
      title: "Yanlışlarım Tekrar Testi · " + sameLabCount + " soru|Mistakes Retry Quiz · " + sameLabCount + " question(s)",
      reason:
        "Bu laboratuvarda düzeltilmeyi bekleyen " + sameLabCount + " yanlış cevap var (en sık tekrar: " + top.wrongCount + " kez).|" +
        sameLabCount + " unresolved mistake(s) remain in this lab (highest repeat: " + top.wrongCount + "x).",
      durationMin: Math.max(5, sameLabCount * 2),
      difficulty: top.wrongCount >= 2 ? "Orta|Intermediate" : "Başlangıç|Starter"
    });
  }

  // Rule 2 (Priority 90): Low assessed outcomes (< 70%)
  for (let out of analytics.growthOutcomes) {
    candidates.push({
      priority: 90 - (out.masteryPct || 0) * 0.3,
      id: "rec-outcome-" + out.id,
      actionType: "lab",
      labIdx: out.labIdx,
      outcomeId: out.id,
      outcomeText: out.text,
      title: "Kazanımı Güçlendir · " + out.id + "|Strengthen Outcome · " + out.id,
      reason:
        "Bu kazanımda ölçülen başarı %" + out.masteryPct + " (" + out.qCorrect + "/" + out.qAnswered + " doğru). Simülasyonu tekrar inceleyip kısa testi yenile.|" +
        "Measured mastery is " + out.masteryPct + "% (" + out.qCorrect + "/" + out.qAnswered + " correct). Re-test the simulation and refresh the quick check.",
      durationMin: 10,
      difficulty: out.masteryPct < 50 ? "Başlangıç|Starter" : "Orta|Intermediate"
    });
  }

  // Rule 3 (Priority 80): Saved but unpassed Phase 4 practicals
  for (let lb of analytics.labs) {
    if (lb.p4Saved && !lb.p4Pass) {
      let o0 = lb.outcomes[0];
      candidates.push({
        priority: 82,
        id: "rec-p4-" + lb.labIdx,
        actionType: "lab",
        labIdx: lb.labIdx,
        outcomeId: o0?.id || "L" + lb.labIdx + "-O1",
        outcomeText: o0?.text || "",
        title: koderaPracticeSpecs()[lb.slug][0],
        reason:
          "Bu laboratuvarda uygulama kaydın var ancak hedef koşulu henüz geçmedi. Ayarları karşılaştırıp tekrar dene.|" +
          "You saved a practical attempt in this lab, but the target condition is not passed yet. Compare settings and retry.",
        durationMin: 12,
        difficulty: "Orta|Intermediate"
      });
    }
  }

  // Rule 4 (Priority 72): High hint usage on Phase 3 trails
  for (let tr of highHintTrials) {
    let o0 = analytics.labs[tr.labIdx]?.outcomes?.[1] || analytics.labs[tr.labIdx]?.outcomes?.[0];
    candidates.push({
      priority: 72,
      id: "rec-hints-" + tr.labIdx,
      actionType: "lab",
      labIdx: tr.labIdx,
      outcomeId: o0?.id || "L" + tr.labIdx + "-O2",
      outcomeText: o0?.text || "",
      title: "Deney Rotasını İpucusuz Tekrarla|Re-run Inquiry Trail Independently",
      reason:
        "Son A/B deneyinde " + tr.hints + " ipucu kullandın. Aynı deneyi ipucu açmadan tekrar yürütmek kavramı pekiştirir.|" +
        "You used " + tr.hints + " hints on your last A/B trial. Repeating it without hints will solidify the concept.",
      durationMin: 8,
      difficulty: "Orta|Intermediate"
    });
  }

  // Rule 5 (Priority 65): Glossary concepts flagged for review
  if (reviewConcepts.length > 0) {
    let first = reviewConcepts[0];
    let o0 = analytics.labs[first.labIdx]?.outcomes?.[0];
    candidates.push({
      priority: 66,
      id: "rec-glossary",
      actionType: "glossary",
      labIdx: first.labIdx,
      outcomeId: o0?.id || "L" + first.labIdx + "-O1",
      outcomeText: o0?.text || "",
      title: "Kavram Kartlarıyla Tekrar · " + reviewConcepts.length + " kavram|Review Flashcards · " + reviewConcepts.length + " term(s)",
      reason:
        "Sözlükte 'Tekrar etmem gerek' olarak işaretlediğin " + reviewConcepts.length + " kavram bekliyor (" + first.tr + ").|" +
        reviewConcepts.length + " glossary term(s) are marked for review (starting with " + first.en + ").",
      durationMin: 6,
      difficulty: "Başlangıç|Starter"
    });
  }

  // Rule 6 (Priority 55): Started labs with unfinished Phase 3 trail or core missions
  for (let lb of analytics.labs) {
    let started = lb.coreDone > 0 || lb.qAnswered > 0 || lb.p3Runs > 0 || lb.p4Saved;
    if (started && !lb.p3Done) {
      let o0 = lb.outcomes[0];
      candidates.push({
        priority: 56,
        id: "rec-p3-" + lb.labIdx,
        actionType: "lab",
        labIdx: lb.labIdx,
        outcomeId: o0?.id || "L" + lb.labIdx + "-O1",
        outcomeText: o0?.text || "",
        title: "Kontrollü A/B Deneyini Tamamla|Complete Controlled A/B Trail",
        reason:
          "Bu laboratuvarda çalışmaya başladın ancak Aşama 3 kontrollü A/B deney rotası henüz tamamlanmadı.|" +
          "You started this lab, and its Phase 3 controlled A/B inquiry trail is still open.",
        durationMin: 10,
        difficulty: "Başlangıç|Starter"
      });
    } else if (started && lb.coreDone < 4) {
      let o0 = lb.outcomes[Math.min(3, lb.coreDone)];
      candidates.push({
        priority: 52,
        id: "rec-mission-" + lb.labIdx,
        actionType: "lab",
        labIdx: lb.labIdx,
        outcomeId: o0?.id || "L" + lb.labIdx + "-O1",
        outcomeText: o0?.text || "",
        title: "Kalan Ana Görevleri Tamamla (" + lb.coreDone + "/4)|Finish Core Missions (" + lb.coreDone + "/4)",
        reason:
          "Bu laboratuvarda 4 ana görevden " + lb.coreDone + " tanesi tamamlandı; kalan " + (4 - lb.coreDone) + " görevle konuyu pekiştir.|" +
          lb.coreDone + " of 4 core missions are complete in this lab; finish the remaining " + (4 - lb.coreDone) + ".",
        durationMin: 10,
        difficulty: "Orta|Intermediate"
      });
    }
  }

  candidates.sort((a, b) => b.priority - a.priority);
  let picked = [];
  let seenKeys = new Set();
  for (let item of candidates) {
    let dedupeKey = item.actionType + ":" + item.labIdx;
    if (seenKeys.has(dedupeKey)) continue;
    seenKeys.add(dedupeKey);
    picked.push(item);
    if (picked.length >= 3) break;
  }

  return { hasEnoughData: !0, items: picked };
}

// ---------------------------------------------------------------------------
// 34.6 — First vs. Latest Comparable Assessments Engine (Phase 5D)
// ---------------------------------------------------------------------------
function p5ComputeFirstVsLatest(user) {
  let perLab = [];
  let perOutcome = [];
  let comparableQ = 0, singleAttemptQ = 0, firstRight = 0, latestRight = 0, totalAttempts = 0;
  let timeline = [];
  let oMap = window.__KODERA_P5_OUTCOME_MAP__ || {};

  for (let labIdx = 0; labIdx < 12; labIdx++) {
    let lab = user?.labs?.[labIdx] || {};
    let attempts = lab.attempts || {};
    let rounds = Array.isArray(lab.rounds) ? lab.rounds : [];
    let lComp = 0, lSingle = 0, lFirst = 0, lLast = 0, lAttSum = 0;

    for (let qi = 0; qi < 12; qi++) {
      let a = attempts[qi];
      if (!a || typeof a !== "object" || a.last == null) continue;
      let n = Number(a.n) || 1;
      totalAttempts += n;
      lAttSum += n;
      if (n >= 2) {
        comparableQ++;
        lComp++;
        if (a.first === 0) { firstRight++; lFirst++; }
        if (a.last === 0) { latestRight++; lLast++; }
      } else {
        singleAttemptQ++;
        lSingle++;
      }
      if (a.ts) timeline.push({ ts: Number(a.ts), labIdx, ok: a.last === 0 ? 1 : 0 });
    }

    // Round scores for highest score tracking (comparable rounds of same size or percentage)
    let roundPcts = rounds.filter(r => r && r.n > 0).map(r => ({
      pct: Math.round((r.ok / r.n) * 100),
      ts: Number(r.time) || 0,
      n: r.n
    }));
    let labFirstPct = lComp > 0 ? Math.round((lFirst / lComp) * 100) : null;
    let labLatestPct = lComp > 0 ? Math.round((lLast / lComp) * 100) : null;
    let labHighestPct = roundPcts.length
      ? Math.max(...roundPcts.map(r => r.pct), labLatestPct ?? 0, labFirstPct ?? 0)
      : (labLatestPct != null ? Math.max(labFirstPct, labLatestPct) : null);

    perLab.push({
      labIdx,
      comparableCount: lComp,
      singleAttemptCount: lSingle,
      canCompare: lComp > 0,
      firstPct: labFirstPct,
      latestPct: labLatestPct,
      highestPct: labHighestPct,
      deltaPp: lComp > 0 ? labLatestPct - labFirstPct : null,
      attempts: lAttSum,
      roundsCount: rounds.length
    });

    for (let def of (oMap[labIdx] || [])) {
      let oc = 0, ofr = 0, olr = 0;
      for (let qi of def.qIdx) {
        let a = attempts[qi];
        if (a && (Number(a.n) || 1) >= 2) {
          oc++;
          if (a.first === 0) ofr++;
          if (a.last === 0) olr++;
        }
      }
      if (oc > 0) {
        let fp = Math.round((ofr / oc) * 100);
        let lp = Math.round((olr / oc) * 100);
        perOutcome.push({
          id: def.id,
          labIdx,
          text: p5OutcomeText(labIdx, def.id),
          comparableCount: oc,
          firstPct: fp,
          latestPct: lp,
          deltaPp: lp - fp
        });
      }
    }
  }

  let canCompare = comparableQ > 0;
  let firstPct = canCompare ? Math.round((firstRight / comparableQ) * 100) : null;
  let latestPct = canCompare ? Math.round((latestRight / comparableQ) * 100) : null;
  let highestPct = canCompare ? Math.max(firstPct, latestPct, ...perLab.map(l => l.highestPct ?? 0)) : null;
  let deltaPp = canCompare ? latestPct - firstPct : null;

  timeline.sort((a, b) => a.ts - b.ts);
  // Group timeline by calendar day for clean progression line chart
  let byDay = new Map();
  for (let ev of timeline) {
    let dayKey = new Date(ev.ts).toISOString().slice(0, 10);
    let cur = byDay.get(dayKey) || { date: dayKey, ok: 0, n: 0 };
    cur.ok += ev.ok;
    cur.n += 1;
    byDay.set(dayKey, cur);
  }
  let series = Array.from(byDay.values()).map(d => ({
    date: d.date,
    n: d.n,
    pct: Math.round((d.ok / d.n) * 100)
  }));

  return {
    canCompare,
    comparableCount: comparableQ,
    singleAttemptCount: singleAttemptQ,
    totalAttempts,
    firstPct,
    latestPct,
    highestPct,
    deltaPp,
    perLab,
    perOutcome,
    series
  };
}

// ---------------------------------------------------------------------------
// 34.7 — 10 Real-Learning Mastery Badges Evaluator (Anti-Gaming)
// ---------------------------------------------------------------------------
function p5EvaluateMasteryBadges(user, who, mode = "device", store = null) {
  let st = store || p5ReadStudentStore(who, mode);
  let defs = window.__KODERA_P5_MASTERY_BADGES__ || [];
  let an = p5ComputeStudentAnalytics(user, who, mode);
  let mistakes = p5CollectMistakes(user);
  let resolvedMistakes = mistakes.filter(m => m.resolved).length;
  let fl = p5ComputeFirstVsLatest(user);
  let nb = p5CollectNotebookEntries(user, who, mode, st);
  let learnedGlossary = Object.values(st.glossary || {}).filter(v => v && v.status === "learned").length;

  function metricFor(id) {
    let L = an.labs;
    if (id === "mb-data-detective") {
      let ok0 = (L[0].masteryPct ?? 0) >= 75 && L[0].coreDone >= 1;
      let ok10 = (L[10].masteryPct ?? 0) >= 75 && L[10].coreDone >= 1;
      let cur = (ok0 ? 1 : 0) + (ok10 ? 1 : 0);
      return { cur, target: 2, earned: ok0 && ok10 };
    }
    if (id === "mb-exp-designer") {
      return { cur: an.totalP3Done, target: 4, earned: an.totalP3Done >= 4 };
    }
    if (id === "mb-bug-hunter") {
      return { cur: resolvedMistakes, target: 3, earned: resolvedMistakes >= 3 };
    }
    if (id === "mb-algo-expert") {
      let idxs = [3, 4, 5, 6];
      let hits = idxs.filter(i => L[i].p4Pass || ((L[i].masteryPct ?? 0) >= 75 && L[i].qAnswered >= 6)).length;
      return { cur: hits, target: 3, earned: hits >= 3 };
    }
    if (id === "mb-source-checker") {
      let qSum = L[2].qCorrect + L[9].qCorrect;
      let pract = (L[2].p4Pass || L[9].p4Pass) ? 1 : 0;
      let earned = qSum >= 16 && pract >= 1;
      return { cur: Math.min(16, qSum) + pract, target: 17, earned };
    }
    if (id === "mb-ethics-pro") {
      let mis = L[9].coreDone + L[9].extraDone + L[10].coreDone + L[10].extraDone;
      let qOk = (L[9].masteryPct ?? 0) >= 70 && L[9].qAnswered >= 6 && (L[10].masteryPct ?? 0) >= 70 && L[10].qAnswered >= 6;
      return { cur: Math.min(6, mis) + (qOk ? 1 : 0), target: 7, earned: mis >= 6 && qOk };
    }
    if (id === "mb-sci-thinker") {
      let eCur = Math.min(5, nb.length);
      let gCur = Math.min(16, learnedGlossary);
      return { cur: eCur + gCur, target: 21, earned: nb.length >= 5 && learnedGlossary >= 16 };
    }
    if (id === "mb-problem-solver") {
      return { cur: an.totalP4Pass, target: 4, earned: an.totalP4Pass >= 4 };
    }
    if (id === "mb-growth-champ") {
      let earned = fl.canCompare && fl.comparableCount >= 5 && (fl.deltaPp ?? 0) >= 15;
      let cur = fl.canCompare ? Math.max(0, Math.min(15, fl.deltaPp || 0)) : 0;
      return { cur, target: 15, earned };
    }
    if (id === "mb-researcher") {
      let oHit = Math.min(24, an.strongOutcomes.length);
      let tHit = Math.min(6, an.totalP3Done);
      let mHit = Math.min(24, an.totalMissions);
      let earned = an.strongOutcomes.length >= 24 && an.totalP3Done >= 6 && an.totalMissions >= 24;
      return { cur: oHit + tHit + mHit, target: 54, earned };
    }
    return { cur: 0, target: 1, earned: !1 };
  }

  let updatedEarned = { ...(st.badgesEarned || {}) };
  let changed = !1;
  let now = Date.now();
  let list = defs.map(def => {
    let m = metricFor(def.id);
    if (m.earned && !updatedEarned[def.id]) {
      updatedEarned[def.id] = now;
      changed = !0;
    }
    let pct = Math.min(100, Math.max(0, Math.round((m.cur / Math.max(1, m.target)) * 100)));
    return {
      ...def,
      cur: m.cur,
      target: m.target,
      pct,
      earned: m.earned,
      earnedAt: m.earned ? updatedEarned[def.id] || now : 0
    };
  });

  if (changed && who) {
    p5WriteStudentStore(who, mode, { ...st, badgesEarned: updatedEarned });
  }
  return list;
}

// ---------------------------------------------------------------------------
// 33.9 — Portable Student Export & Teacher Validated Bulk Import (GitHub Pages Safe)
// ---------------------------------------------------------------------------
// Local display names stay stable so v1 notebooks, rubrics and backups still resolve.
// Identity comparisons always include the destination class. Never move an existing
// student from another class just because the supplied nickname matches.
function k7Id(){
  return Array.from(crypto.getRandomValues(new Uint8Array(16)),b=>b.toString(16).padStart(2,"0")).join("");
}
function k7Identities(state){
  for(const group of Object.values(state.groups))group.classId ||= k7Id();
  for(const user of Object.values(state.users))user.studentId ||= k7Id();
}
function k7PacketName(state,packet,group,check){
  const legacy=!packet.studentId;
  const match=Object.keys(state.users).find(name=>{
    const u=state.users[name];
    return u.group===group && (legacy
      ? u.legacyOrigin===JSON.stringify([check.group,check.name])
      : u.studentId===packet.studentId);
  });
  if(match)return match;
  let alias=check.name;
  for(let i=2;Object.hasOwn(state.users,alias);i++){
    const suffix=" "+i;
    alias=check.name.slice(0,24-suffix.length)+suffix;
  }
  return alias;
}
function k7Timestamp(value){
  const time=typeof value==="string"?Date.parse(value):value;
  return Number.isSafeInteger(time)&&time>0?time:0;
}
function k7PracticeData(value){
  const {_savedAt,...state}=value||{};
  return state;
}
function k7ApplyWrites(entries){
  const undo=[];
  try {
    for(const [key,value] of entries){
      const old=localStorage.getItem(key);
      if(value===old)continue;
      localStorage.setItem(key,value);
      undo.push([key,old]);
    }
  } catch(err) {
    for(const [key,old] of undo.reverse())old===null?localStorage.removeItem(key):localStorage.setItem(key,old);
    throw err;
  }
}
function p5ExportStudentPacket(who, user, mode = "device") {
  user.studentId ||= k7Id();
  const group=U.groups?.[user.group];
  if(group)group.classId ||= k7Id();
  let phase3 = {};
  let phase4 = {};
  for (let slug of P5_SLUGS) {
    let p3Raw = null;
    try { p3Raw = JSON.parse(localStorage.getItem("kodera.inquiry.v1:" + JSON.stringify([mode, who, slug])) || "null"); } catch {}
    if (p3Raw) phase3[slug] = p3Raw;
    let p4Raw = null;
    try { p4Raw = JSON.parse(localStorage.getItem("kodera.practice.v1:" + JSON.stringify([mode, who, slug])) || "null"); } catch {}
    if (p4Raw) phase4[slug] = p4Raw;
  }
  return {
    schema: "kodera.student.export.v2",
    studentId:user.studentId, classId:group?.classId||null,
    exportedAt: new Date().toISOString(),
    studentName: p5SafeText(who, 60),
    groupName: p5SafeText(user?.group || "5A", 40),
    userData: JSON.parse(JSON.stringify(user || {})),
    phase3,
    phase4,
    p5Student: p5ReadStudentStore(who, mode)
  };
}

function p5ValidateStudentPacket(obj) {
  if (!obj || typeof obj !== "object") return { ok: !1, reason: "Geçersiz JSON nesnesi.|Invalid JSON object." };
  if (!["kodera.student.export.v1","kodera.student.export.v2"].includes(obj.schema)) return { ok: !1, reason: "Desteklenmeyen dosya şeması.|Unsupported file schema." };
  const invalid={ok:false,reason:"Kayıt biçimini kontrol et.|Check record format."};
  try{k6Safe(obj)}catch{return invalid}
  if ((obj.schema.endsWith(".v2")||obj.studentId)&&!/^[a-f0-9]{32}$/.test(obj.studentId||""))return invalid;
  let name = p5SafeText(obj.studentName, 60).trim();
  if (!name) return { ok: !1, reason: "Öğrenci adı eksik.|Missing student name." };
  let group = p5SafeText(obj.groupName || obj.userData?.group || "5A", 40).trim();
  if (!obj.userData || typeof obj.userData !== "object" || !Array.isArray(obj.userData.labs) || obj.userData.labs.length < 4) {
    return { ok: !1, reason: "Laboratuvar kayıt dizisi eksik veya bozuk.|Laboratory records array missing or corrupt." };
  }
  if(!Eu(name)||!Eu(group)||obj.userData.labs.length>12)return invalid;
  try{
    k6Validate({version:3,who:name,groups:{[group]:{}},users:{[name]:{group,labs:obj.userData.labs}}});
    for(const [slug,state] of Object.entries(obj.phase4||{})){
      const initial=koderaPracticeSpecs()[slug]?.[2];
      if(!initial||!k7ValidPractice(k7PracticeData(state),initial))return invalid;
    }
    for(const [slug,entry] of Object.entries(obj.phase3||{})){
      if(!P5_SLUGS.includes(slug)||!Array.isArray(entry?.history)||entry.history.some(v=>!k6Object(v)))return invalid;
    }
  }catch{return invalid}
  return { ok: !0, name, group };
}

function p5MergeStudentPacket(targetState, packet, mode = "device", targetGroupOverride = "") {
  let check = p5ValidateStudentPacket(packet);
  if (!check.ok) return { status: "error", reason: check.reason };


  let group = p5SafeText(targetGroupOverride || check.group || "5A", 40).trim() || "5A";
  if(!Eu(group))return {status:"error",reason:"Geçersiz sınıf|Invalid class"};
  const name=k7PacketName(targetState,packet,group,check);
  const stamp=k7Timestamp(packet.exportedAt);
  const incoming = packet.userData;
  let existing = targetState.users?.[name];

  const newer=!existing||stamp>=(existing.lastImportAt||0);
  const writes=new Map();

  let status = existing ? "updated" : "imported";
  let baseLabs = Array.from({ length: 12 }, (_, idx) => {
    let cur = existing?.labs?.[idx] || {};
    let inc = incoming.labs?.[idx] || {};
    let mergedMarks = { ...(cur.marks || {}) };
    for (let [mk, mv] of Object.entries(inc.marks || {})) {
      if (mv && (!mergedMarks[mk] || Number(mv) < Number(mergedMarks[mk]))) mergedMarks[mk] = mv;
    }
    let mergedAttempts = { ...(cur.attempts || {}) };
    for (let [qi, ia] of Object.entries(inc.attempts || {})) {
      if (!ia || typeof ia !== "object") continue;
      let ca = mergedAttempts[qi];
      if (!ca || (Number(ia.ts) || 0) >= (Number(ca.ts) || 0)) {
        mergedAttempts[qi] = {
          ...ia,
          first: ca?.first ?? ia.first,
          n: Math.max(Number(ca?.n) || 0, Number(ia.n) || 0)
        };
      }
    }
    const mergedAnswers={...cur.answers,...inc.answers};
    for(const [qi,attempt] of Object.entries(mergedAttempts))if(attempt?.last!=null)mergedAnswers[qi]=attempt.last;
    // Deduplicate journal entries by time + text
    let jSeen = new Set();
    let mergedJournal = [...(cur.journal || []), ...(inc.journal || [])].filter(j => {
      if (!j || !j.text) return !1;
      let sig = String(j.time || 0) + ":" + String(j.text).slice(0, 60);
      if (jSeen.has(sig)) return !1;
      jSeen.add(sig);
      return !0;
    });
    let rSeen = new Set();
    let mergedRounds = [...(cur.rounds || []), ...(inc.rounds || [])].filter(r => {
      if (!r || !r.n) return !1;
      let sig = String(r.time || 0) + ":" + r.ok + "/" + r.n;
      if (rSeen.has(sig)) return !1;
      rSeen.add(sig);
      return !0;
    });
    return {
      ..._u(idx), ...(newer?cur:inc), ...(newer?inc:cur),
      running:false,hold:false,playing:false,training:false,sorting:false,paused:false,waiting:false,velocity:0,
      marks: mergedMarks,
      ...(idx===11&&(cur.final13||inc.final13)?{final13:k13Merge((newer?cur:inc).final13,(newer?inc:cur).final13)}:{}),
      attempts: mergedAttempts,
      answers: mergedAnswers,
      journal: mergedJournal,
      rounds: mergedRounds,
      events: Array.isArray(cur.events) ? cur.events : (Array.isArray(inc.events) ? inc.events : []),
      forecasts: { ...(cur.forecasts || {}), ...(inc.forecasts || {}) },
      plusForecasts: { ...(cur.plusForecasts || {}), ...(inc.plusForecasts || {}) },
      logs: Array.isArray(cur.logs) ? cur.logs : (Array.isArray(inc.logs) ? inc.logs : []),
      rides: Array.isArray(cur.rides) ? cur.rides : (Array.isArray(inc.rides) ? inc.rides : []),
      caseLog: { ...(cur.caseLog || {}), ...(inc.caseLog || {}) },
      reflect: p5SafeText((newer?inc.reflect:cur.reflect) || cur.reflect || inc.reflect || "", 800),
      note: p5SafeText(cur.note || inc.note || "", 800),
      activeMs: Math.max(Number(cur.activeMs) || 0, Number(inc.activeMs) || 0)
    };
  });

  const nextUser={
    ...existing,group,labs:baseLabs,
    studentId:existing?.studentId||packet.studentId||k7Id(),
    lastImportAt:Math.max(existing?.lastImportAt||0,stamp)
  };
  if(!packet.studentId)nextUser.legacyOrigin=JSON.stringify([check.group,check.name]);
  const updates=[];
  for(const slug of P5_SLUGS){
    const key=JSON.stringify([mode,name,slug]);
    const trail=packet.phase3?.[slug];
    if(trail){
      const k="kodera.inquiry.v1:"+key, old=JSON.parse(localStorage.getItem(k)||"null");
      const history=[...new Map([...(old?.history||[]),...trail.history].map(h=>[h.at,h])).values()]
        .sort((a,b)=>b.at-a.at).slice(0,20);
      const latest=!old||(k7Timestamp(trail._savedAt)||stamp)>=(k7Timestamp(old._savedAt)||existing?.lastImportAt||0);
      writes.set(k,JSON.stringify({...latest?trail:old,history}));
    }
    const practice=packet.phase4?.[slug];
    if(practice){
      const k="kodera.practice.v1:"+key, old=JSON.parse(localStorage.getItem(k)||"null");
      const current=k7Timestamp(old?._savedAt), time=k7Timestamp(practice._savedAt)||stamp;
      const models=koderaPracticeModels(window);
      const win=d=>{try{return !!models[slug](d).pass}catch{return false}};
      const tie=time===current && win(practice)&&!win(old);
      if(!old||time>current||tie){
        const data=k7PracticeData(practice);
        if(JSON.stringify(data)!==JSON.stringify(k7PracticeData(old)))updates.push(slug);
        writes.set(k,JSON.stringify({...data,_savedAt:time}));
      }
    }
  }
  if(packet.p5Student){
    const k="kodera.p5.student.v1", all=JSON.parse(localStorage.getItem(k)||"{}");
    const profile=p5StudentStoreKey(name,mode), old=all[profile]||p5EmptyStudentStore(), inc=packet.p5Student;
    const [left,right]=newer?[old,inc]:[inc,old];
    all[profile]={glossary:{...left.glossary,...right.glossary},notes:{...left.notes,...right.notes},
      portfolio:right.portfolio?.reflection?right.portfolio:(left.portfolio||right.portfolio||old.portfolio),
      badgesEarned:{...left.badgesEarned,...right.badgesEarned}};
    writes.set(k,JSON.stringify(all));
  }
  const same=existing&&JSON.stringify(existing.labs)===JSON.stringify(baseLabs);
  if(same && [...writes].every(([k,v])=>localStorage.getItem(k)===v))status="duplicate";
  const groupRecord=targetState.groups[group]||{...yu(),classId:k7Id()};
  const nextState={...targetState,users:{...targetState.users,[name]:nextUser},groups:{...targetState.groups,[group]:groupRecord}};
  const persist=targetState===U&&!xu;
  if(persist){
    if(k6Save.blocked||localStorage.getItem(k6Main)!==k6Save.raw) throw Error("conflict");
    writes.set(k6Main,JSON.stringify(k6Validate(nextState)));
  }
  k7ApplyWrites(writes);
  if(persist)k6Save.raw=writes.get(k6Main);
  targetState.users[name]=nextUser;targetState.groups[group]=groupRecord;
  return {status,name,group,updates};
}

// ---------------------------------------------------------------------------
// 33.9 — Teacher Class Outcome Analytics Engine (Real Data Only, Filterable)
// ---------------------------------------------------------------------------
function p5ComputeClassAnalytics(rows, groupKey, filters = {}, mode = "device") {
  let fStudent = filters.student || "all";
  let fLab = filters.lab != null && filters.lab !== "all" ? Number(filters.lab) : "all";
  let fOutcome = filters.outcome || "all";
  let fRange = filters.range || "all"; // all | 7d | 30d | 90d
  let now = Date.now();
  let cutoff = fRange === "7d" ? now - 7 * 864e5 : fRange === "30d" ? now - 30 * 864e5 : fRange === "90d" ? now - 90 * 864e5 : 0;

  let filteredRows = (rows || []).filter(([name]) => fStudent === "all" || name === fStudent);
  let allRubrics = typeof p5ReadAllRubrics === "function" ? p5ReadAllRubrics() : {};
  let qb = typeof uF !== "undefined" ? uF : window.__KODERA_QB__ || [];
  let teacherPack = window.__KODERA_P5_TEACHER__ || {};

  // Build range-filtered user view for quiz attempts (so date filter really filters metrics!)
  function filterUserByRange(user) {
    if (!cutoff) return user;
    return {
      ...user,
      labs: (user.labs || []).map(lb => {
        let nextAtt = {};
        for (let [qi, a] of Object.entries(lb?.attempts || {})) {
          if (a && Number(a.ts || 0) >= cutoff) nextAtt[qi] = a;
        }
        return { ...lb, attempts: nextAtt };
      })
    };
  }

  let studentSummaries = [];
  let labAcc = Array.from({ length: 12 }, (_, labIdx) => ({
    labIdx,
    compSum: 0,
    compN: 0,
    mastSum: 0,
    mastN: 0,
    coreDoneSum: 0,
    p3PassCount: 0,
    p4PassCount: 0,
    unfinishedCore: 0,
    rubricPctSum: 0,
    rubricN: 0
  }));

  let outcomeAcc = {};
  let questionAcc = {}; // key "labIdx:qi" -> { labIdx, qi, right, wrong, total, wrongCountSum }
  let dayAcc = new Map();
  let rubricCriteriaGrowth = {};
  let rubricTotalCount = 0;
  let rubricPctTotal = 0;

  for (let [name, rawUser] of filteredRows) {
    let user = filterUserByRange(rawUser);
    let an = p5ComputeStudentAnalytics(user, name, mode);
    let fl = p5ComputeFirstVsLatest(user);
    let mistakes = p5CollectMistakes(user);
    let pendingMistakes = mistakes.filter(m => !m.resolved).length;

    // Collect student rubrics for this group
    let stRubricPcts = [];
    let stRubricGrowth = 0;
    for (let labIdx = 0; labIdx < 12; labIdx++) {
      let rk = JSON.stringify([String(groupKey || rawUser.group || ""), String(name), labIdx]);
      let rec = allRubrics[rk];
      if (rec && rec.scores && Object.keys(rec.scores).length > 0 && typeof p5ScoreRubric === "function") {
        let criteria = window.__KODERA_P5_MATERIALS__?.[labIdx]?.rubric || [];
        if (criteria.length) {
          let sc = p5ScoreRubric(criteria, rec.scores);
          if (sc.ratedCount > 0) {
            stRubricPcts.push(sc.pct100);
            stRubricGrowth += sc.growthAreas.length;
            labAcc[labIdx].rubricPctSum += sc.pct100;
            labAcc[labIdx].rubricN++;
            rubricTotalCount++;
            rubricPctTotal += sc.pct100;
            sc.growthAreas.forEach(g => {
              rubricCriteriaGrowth[g.id] = (rubricCriteriaGrowth[g.id] || 0) + 1;
            });
          }
        }
      }
    }
    let rubricAvgPct = stRubricPcts.length ? Math.round(stRubricPcts.reduce((a, b) => a + b, 0) / stRubricPcts.length) : null;

    // Aggregate labs
    for (let lb of an.labs) {
      let la = labAcc[lb.labIdx];
      la.compSum += lb.completionPct;
      la.compN++;
      la.coreDoneSum += lb.coreDone;
      if (lb.coreDone < 4) la.unfinishedCore++;
      if (lb.p3Done) la.p3PassCount++;
      if (lb.p4Pass) la.p4PassCount++;
      if (lb.masteryPct != null) {
        la.mastSum += lb.masteryPct;
        la.mastN++;
      }
    }

    // Aggregate outcomes
    for (let o of an.outcomes) {
      if (!outcomeAcc[o.id]) {
        outcomeAcc[o.id] = {
          id: o.id,
          labIdx: o.labIdx,
          text: o.text,
          assessedN: 0,
          mastSum: 0,
          counts: { insufficient: 0, unassessed: 0, beginning: 0, developing: 0, proficient: 0, advanced: 0 }
        };
      }
      let oa = outcomeAcc[o.id];
      oa.counts[o.status]++;
      if (o.masteryPct != null && o.status!=="insufficient") {
        oa.assessedN++;
        oa.mastSum += o.masteryPct;
      }
    }

    // Aggregate per-question accuracy & time series
    for (let labIdx = 0; labIdx < 12; labIdx++) {
      if (fLab !== "all" && labIdx !== fLab) continue;
      let att = user.labs?.[labIdx]?.attempts || {};
      for (let qi = 0; qi < 12; qi++) {
        let a = att[qi];
        if (!a || a.last == null) continue;
        let qk = labIdx + ":" + qi;
        if (!questionAcc[qk]) {
          let outcome = p5FindOutcomeForQuestion(labIdx, qi);
          questionAcc[qk] = {
            key: qk,
            labIdx,
            qi,
            outcomeId: outcome.id,
            stem: qb[labIdx]?.[qi]?.[0] || ("Soru " + (qi + 1) + "|Question " + (qi + 1)),
            right: 0,
            wrong: 0,
            total: 0,
            everWrong: 0
          };
        }
        let qa = questionAcc[qk];
        qa.total++;
        if (a.last === 0) qa.right++;
        else qa.wrong++;
        if (a.last !== 0 || a.first !== 0 || (Number(a.wrongN) || 0) > 0) qa.everWrong++;

        if (a.ts) {
          let dayKey = new Date(Number(a.ts)).toISOString().slice(0, 10);
          let cur = dayAcc.get(dayKey) || { date: dayKey, ok: 0, n: 0 };
          cur.ok += a.last === 0 ? 1 : 0;
          cur.n += 1;
          dayAcc.set(dayKey, cur);
        }
      }
    }

    let supportReasons = [];
    if (an.masteryPct != null && an.masteryPct < 60) {
      supportReasons.push("Ölçülen başarı %" + an.masteryPct + "|Assessed mastery " + an.masteryPct + "%");
    }
    if (pendingMistakes >= 3) {
      supportReasons.push(pendingMistakes + " bekleyen yanlış soru|" + pendingMistakes + " pending mistakes");
    }
    if (stRubricGrowth >= 2) {
      supportReasons.push(stRubricGrowth + " rubrik gelişim alanı|" + stRubricGrowth + " rubric growth areas");
    }

    studentSummaries.push({
      name,
      group: rawUser.group,
      completionPct: an.completionPct,
      masteryPct: an.masteryPct,
      status: an.overallStatus,
      xp: an.totalXp,
      coreDone: an.totalCore,
      extraDone: an.totalExtra,
      p3Done: an.totalP3Done,
      p4Pass: an.totalP4Pass,
      qAnswered: an.totalQAns,
      qCorrect: an.totalQCorrect,
      pendingMistakes,
      comparableCount: fl.comparableCount,
      firstPct: fl.firstPct,
      latestPct: fl.latestPct,
      deltaPp: fl.deltaPp,
      rubricAvgPct,
      needsSupport: supportReasons.length > 0,
      supportReasons,
      outcomesById: Object.fromEntries(an.outcomes.map(o => [o.id, o]))
    });
  }

  let studentCount = studentSummaries.length;
  let avgCompletionPct = studentCount ? Math.round(studentSummaries.reduce((a, s) => a + s.completionPct, 0) / studentCount) : 0;
  let assessedStudents = studentSummaries.filter(s => s.masteryPct != null);
  let avgMasteryPct = assessedStudents.length ? Math.round(assessedStudents.reduce((a, s) => a + s.masteryPct, 0) / assessedStudents.length) : null;
  let comparableStudents = studentSummaries.filter(s => s.deltaPp != null);
  let avgDeltaPp = comparableStudents.length ? Math.round(comparableStudents.reduce((a, s) => a + s.deltaPp, 0) / comparableStudents.length) : null;

  let labStats = labAcc.map(la => ({
    labIdx: la.labIdx,
    avgCompletionPct: la.compN ? Math.round(la.compSum / la.compN) : 0,
    avgMasteryPct: la.mastN ? Math.round(la.mastSum / la.mastN) : null,
    assessedCount: la.mastN,
    p3PassCount: la.p3PassCount,
    p4PassCount: la.p4PassCount,
    unfinishedCore: la.unfinishedCore,
    rubricAvgPct: la.rubricN ? Math.round(la.rubricPctSum / la.rubricN) : null,
    rubricCount: la.rubricN
  }));

  let outcomeStats = k7Order(Object.values(outcomeAcc))
    .filter(o => (fLab === "all" || o.labIdx === fLab) && (fOutcome === "all" || o.id === fOutcome))
    .map(o => {
      let avg = o.assessedN ? Math.round(o.mastSum / o.assessedN) : null;
      return {
        ...o,
        avgMasteryPct: avg,
        status: o.assessedN ? p5MasteryLevel(avg,3,
          o.counts.proficient+o.counts.advanced>=o.assessedN/2,
          o.counts.advanced===o.assessedN) : o.counts.insufficient?"insufficient":"unassessed"
      };
    });

  let strongClassOutcomes = outcomeStats.filter(o => ["proficient","advanced"].includes(o.status) && o.avgMasteryPct >= 75).sort((a, b) => b.avgMasteryPct - a.avgMasteryPct);
  let weakClassOutcomes = outcomeStats.filter(o => o.avgMasteryPct != null && o.avgMasteryPct < 65).sort((a, b) => a.avgMasteryPct - b.avgMasteryPct);

  let questionList = Object.values(questionAcc)
    .filter(q => fOutcome === "all" || q.outcomeId === fOutcome)
    .map(q => ({
      ...q,
      accuracyPct: q.total ? Math.round((q.right / q.total) * 100) : null,
      wrongRatePct: q.total ? Math.round((q.everWrong / q.total) * 100) : 0
    }));

  let mostMissedQuestions = questionList
    .filter(q => q.everWrong > 0)
    .sort((a, b) => b.everWrong - a.everWrong || (a.accuracyPct ?? 100) - (b.accuracyPct ?? 100))
    .slice(0, 10);

  // Link observed mistakes to topic misconceptions from Phase 5A (only for labs with real errors!)
  let activeMisconceptions = [];
  let seenLabMisc = new Set();
  for (let mq of mostMissedQuestions) {
    if (seenLabMisc.has(mq.labIdx)) continue;
    seenLabMisc.add(mq.labIdx);
    let mObj = teacherPack[mq.labIdx]?.misconceptions?.[0];
    if (mObj) {
      activeMisconceptions.push({
        labIdx: mq.labIdx,
        wrongCount: mq.everWrong,
        belief: mObj.belief,
        truth: mObj.truth,
        fix: mObj.fix
      });
    }
  }

  let timeSeries = Array.from(dayAcc.values())
    .sort((a, b) => a.date.localeCompare(b.date))
    .map(d => ({ date: d.date, n: d.n, pct: Math.round((d.ok / d.n) * 100) }));

  return {
    studentCount,
    assessedStudentCount: assessedStudents.length,
    avgCompletionPct,
    avgMasteryPct,
    avgDeltaPp,
    comparableStudentCount: comparableStudents.length,
    students: studentSummaries,
    supportNeeded: studentSummaries.filter(s => s.needsSupport),
    labStats,
    outcomeStats,
    strongClassOutcomes,
    weakClassOutcomes,
    questionList,
    mostMissedQuestions,
    activeMisconceptions,
    timeSeries,
    rubricSummary: {
      count: rubricTotalCount,
      avgPct: rubricTotalCount ? Math.round(rubricPctTotal / rubricTotalCount) : null,
      criteriaGrowth: rubricCriteriaGrowth
    }
  };
}

function p5BuildClassCsvRows(classAnalytics) {
  let header = [
    "Öğrenci",
    "Sınıf",
    "İlerleme (%)",
    "Ölçülen Başarı (%)",
    "XP",
    "Ana Görev (/48)",
    "Ek Deney (/24)",
    "Aşama 3 Rota (/12)",
    "Aşama 4 Uygulama (/12)",
    "İlk-Son Değişim (yp)",
    "Bekleyen Yanlış",
    "Rubrik Ort (%)",
    "Destek İhtiyacı"
  ];
  let rows = (classAnalytics.students || []).map(s => [
    s.name,
    s.group,
    s.completionPct,
    s.masteryPct == null ? "Ölçülmedi" : s.masteryPct,
    s.xp,
    s.coreDone,
    s.extraDone,
    s.p3Done,
    s.p4Pass,
    s.deltaPp == null ? "—" : (s.deltaPp >= 0 ? "+" : "") + s.deltaPp,
    s.pendingMistakes,
    s.rubricAvgPct == null ? "—" : s.rubricAvgPct,
    s.needsSupport ? "Evet" : "Hayır"
  ]);
  return [header, ...rows];
}

