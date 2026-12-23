// Phase 11 — Assessment & Evaluation Engine
// Provides Bloom cognitive profiling across all 144 questions, exact outcome-to-mission
// remediation mapping, diagnostic round generators, optional confidence calibration,
// learner-isolated formative self-assessment exit tickets, and distractor-level
// misconception analytics for students and teachers.

const k11Skills = [
  {
    id: 'concept',
    label: 'Temel kavram|Core concept',
    bloom: 'Anla|Understand',
    indices: [0, 1],
    tip: 'Kavram Sözlüğündeki temel tanımları ve günlük hayat örneklerini gözden geçir.|Review core definitions and everyday examples in your Concept Glossary.'
  },
  {
    id: 'cause',
    label: 'Neden–sonuç|Cause & effect',
    bloom: 'Anla|Understand',
    indices: [2, 3, 4],
    tip: 'Deneylerde tek bir ayarı değiştirip sonucun neden değiştiğini gözlemle.|Change one setting at a time in the lab and observe why the outcome shifts.'
  },
  {
    id: 'interpret',
    label: 'Deney yorumlama|Experiment analysis',
    bloom: 'Analiz Et|Analyze',
    indices: [5, 6, 7],
    tip: 'Genel puan yerine grup bazlı tablolara, grafiklere ve fark değerlerine dikkatle bak.|Inspect subgroup tables, charts and gaps carefully instead of a single overall score.'
  },
  {
    id: 'scenario',
    label: 'Günlük hayat|Everyday scenario',
    bloom: 'Uygula|Apply',
    indices: [8, 9],
    tip: 'Laboratuvarda gördüğün yapay zekâ ilkesini gerçek okul veya günlük yaşam örneğiyle eşleştir.|Connect the AI principle you tested in the lab to real school or daily life cases.'
  },
  {
    id: 'error',
    label: 'Hata bulma|Error spotting',
    bloom: 'Değerlendir|Evaluate',
    indices: [10],
    tip: '“Her zaman”, “kesin doğru” veya “%100” gibi aşırı iddialarda kanıtın sınırını sorgula.|Question extreme claims like “always”, “guaranteed” or “100%” and check evidence limits.'
  },
  {
    id: 'transfer',
    label: 'Yeni duruma aktarım|Transfer',
    bloom: 'Yarat / Uygula|Transfer',
    indices: [11],
    tip: 'Öğrendiğin adımları hiç görmediğin yeni bir probleme tasarım planı olarak uygula.|Apply the workflow you learned as a design plan for a brand-new problem.'
  }
];

const k11SkillById = Object.fromEntries(k11Skills.map(s => [s.id, s]));

const k11Modes = [
  'Temel kavramlar|Key concepts',
  'Yeni durumlar|New situations',
  'Yanlışlarım|Review mistakes',
  'Kazanım taraması|Outcome scan',
  'Tam değerlendirme|Full lab check',
  'Kazanım odağı|Outcome focus'
];

const k11ConfLevels = [
  { id: 1, label: 'Tahmin ediyorum|Guessing', short: 'Tahmin|Guess' },
  { id: 2, label: 'Emin gibiyim|Pretty sure', short: 'Orta|Fairly sure' },
  { id: 3, label: 'Çok eminim|Very sure', short: 'Çok emin|Very sure' }
];

const k11SelfItems = [
  { id: 'explain', text: 'Bu laboratuvardaki ana fikri arkadaşıma kendi cümlelerimle anlatabilirim.|I can explain this lab’s main idea to a friend in my own words.' },
  { id: 'evidence', text: 'Bir ayarı değiştirdiğimde sonucun neden değiştiğini deney kanıtıyla gösterebilirim.|I can show with experiment evidence why changing a setting changed the result.' },
  { id: 'limits', text: 'Bu yapay zekâ sisteminin nerede hata yapabileceğini veya sınırını fark edebilirim.|I can spot where this AI system might make mistakes or hit its limits.' }
];

const k11SelfLevels = [
  { id: 1, label: 'Yardımla yaparım|With help' },
  { id: 2, label: 'Çoğunlukla yaparım|Mostly on my own' },
  { id: 3, label: 'Arkadaşıma öğretebilirim|I can teach it' }
];

function k11SkillForIndex(qi) {
  const n = Number(qi);
  if (n <= 1) return k11SkillById.concept;
  if (n <= 4) return k11SkillById.cause;
  if (n <= 7) return k11SkillById.interpret;
  if (n <= 9) return k11SkillById.scenario;
  if (n === 10) return k11SkillById.error;
  return k11SkillById.transfer;
}

function k11OutcomeList(labIdx) {
  const seed = typeof k11OutcomeTable !== 'undefined' ? k11OutcomeTable[labIdx] : null;
  const live = window.__KODERA_P5_OUTCOME_MAP__?.[labIdx];
  if (Array.isArray(live) && live.length) {
    return live.map(o => {
      const liveText = window.__KODERA_P5_TEACHER__?.[labIdx]?.lesson?.outcomes?.find(x => x.id === o.id)?.text;
      const seedText = seed?.find(x => x.id === o.id)?.text;
      return { ...o, text: liveText || seedText || (o.id + '|' + o.id) };
    });
  }
  return Array.isArray(seed) ? seed : [];
}

// Resolve exact outcome & linked mission for any of the 144 questions (fixes arbitrary qi % 6).
function k11QuestionMeta(labIdx, qi) {
  const skill = k11SkillForIndex(qi);
  const oList = k11OutcomeList(labIdx);
  const hit = oList.find(o => Array.isArray(o.qIdx) && o.qIdx.includes(Number(qi))) || oList[0] || null;
  const outcomeId = hit ? hit.id : 'L' + labIdx + '-O1';
  const outcomeText = hit?.text || (outcomeId + '|' + outcomeId);
  const marks = hit && Array.isArray(hit.marks) && hit.marks.length ? hit.marks : [Number(qi) % 6];
  const missionIdx = marks[0];
  const missionTitle = (typeof hf !== 'undefined' && hf[labIdx]?.[missionIdx]?.[0]) || '';
  return {
    labIdx,
    qi: Number(qi),
    skill: skill.id,
    skillLabel: skill.label,
    bloom: skill.bloom,
    outcomeId,
    outcomeText,
    marks,
    missionIdx,
    missionTitle
  };
}

// Pick 1 representative question per outcome (4 items total), favoring unanswered -> missed -> least tried.
function k11BuildDiagnosticItems(labIdx, labState) {
  const oList = k11OutcomeList(labIdx);
  const attempts = labState?.attempts || {};
  if (!oList.length) return [0, 3, 6, 9];
  const picks = [];
  for (const o of oList) {
    const pool = (o.qIdx || []).slice();
    if (!pool.length) continue;
    pool.sort((a, b) => {
      const aa = attempts[a], bb = attempts[b];
      const rank = rec => (!rec || rec.last == null) ? 0 : (rec.last !== 0 ? 1 : 2 + (rec.n || 1));
      const d = rank(aa) - rank(bb);
      return d !== 0 ? d : a - b;
    });
    picks.push(pool[0]);
  }
  return picks;
}

function k11BuildOutcomeItems(labIdx, outcomeId) {
  const oList = k11OutcomeList(labIdx);
  const hit = oList.find(o => o.id === outcomeId);
  return hit && Array.isArray(hit.qIdx) ? hit.qIdx.slice() : [];
}

// Interleave all 12 items across the 4 outcomes so even partial progress samples every outcome.
function k11BuildFullCheckItems(labIdx) {
  const oList = k11OutcomeList(labIdx);
  if (oList.length !== 4) return Array.from({ length: 12 }, (_, i) => i);
  const out = [];
  const maxLen = Math.max(...oList.map(o => (o.qIdx || []).length));
  for (let k = 0; k < maxLen; k++) {
    for (const o of oList) {
      if (o.qIdx?.[k] != null && !out.includes(o.qIdx[k])) out.push(o.qIdx[k]);
    }
  }
  for (let i = 0; i < 12; i++) if (!out.includes(i)) out.push(i);
  return out;
}

function k11CalibClassify(conf, correct) {
  const c = Number(conf);
  if (c !== 1 && c !== 2 && c !== 3) return null;
  if (correct && c >= 2) {
    return {
      kind: 'solid',
      tone: 'good',
      label: 'Sağlam bilgi|Solid mastery',
      note: 'Hem emin oldun hem doğru yanıtladın — bilgin güvenle oturmuş!|Confident and correct — your understanding is well calibrated!'
    };
  }
  if (correct && c === 1) {
    return {
      kind: 'lucky',
      tone: 'info',
      label: 'Tereddütlü doğru|Tentative correct',
      note: 'Doğru bildin ama tereddüt ettin; açıklamayı okuyup neden doğru olduğunu pekiştir.|You got it right while unsure — read the explanation to lock in why it works.'
    };
  }
  if (!correct && c === 3) {
    return {
      kind: 'overconf',
      tone: 'warn',
      label: 'Aşırı güvenli yanılgı|Overconfident misconception',
      note: 'Çok emindin ama yanıldın! Tıpkı yapay zekâ modelleri gibi yüksek güven her zaman doğruluk demek değildir — açıklamaya dikkatle bak.|You felt very sure yet missed! Just like AI models, high confidence never guarantees accuracy — read the explanation closely.'
    };
  }
  return {
    kind: 'aware',
    tone: 'info',
    label: 'Farkında olunan eksik|Aware gap',
    note: 'Emin olmadığını fark etmen çok değerli bir öğrenme becerisidir; ilgili görevi tekrar inceleyebilirsin.|Spotting your own uncertainty is a great learning habit — revisit the linked mission to strengthen it.'
  };
}

function k11ChoiceFeedback(qTuple, pick) {
  if (!Array.isArray(qTuple)) return '';
  if (pick === 0) return qTuple[4] || '';
  if (pick === 1 && qTuple[5]) return qTuple[5];
  if (pick === 2 && qTuple[6]) return qTuple[6];
  return qTuple[4] || '';
}

function k11SummarizeRound(labIdx, round) {
  if (!round || !Array.isArray(round.items)) {
    return { outcomes: [], calib: { rated: 0, solid: 0, lucky: 0, overconf: 0, aware: 0 }, nextMission: null };
  }
  const byOutcome = new Map();
  const calib = { rated: 0, solid: 0, lucky: 0, overconf: 0, aware: 0 };
  for (let i = 0; i < round.items.length; i++) {
    const qi = round.items[i];
    const pick = round.picks?.[i];
    const conf = round.confs?.[i];
    const meta = k11QuestionMeta(labIdx, qi);
    if (!byOutcome.has(meta.outcomeId)) {
      byOutcome.set(meta.outcomeId, {
        id: meta.outcomeId,
        text: meta.outcomeText,
        missionIdx: meta.missionIdx,
        missionTitle: meta.missionTitle,
        total: 0,
        correct: 0
      });
    }
    const row = byOutcome.get(meta.outcomeId);
    row.total++;
    const isRight = pick === 0;
    if (isRight) row.correct++;
    const cal = k11CalibClassify(conf, isRight);
    if (cal) {
      calib.rated++;
      calib[cal.kind]++;
    }
  }
  const outcomes = Array.from(byOutcome.values()).map(o => ({
    ...o,
    pct: o.total ? Math.round((o.correct / o.total) * 100) : 0
  }));
  const weakest = outcomes.filter(o => o.correct < o.total).sort((a, b) => a.pct - b.pct)[0] || null;
  return {
    outcomes,
    calib,
    nextMission: weakest ? { missionIdx: weakest.missionIdx, missionTitle: weakest.missionTitle, outcomeId: weakest.id } : null
  };
}

// Compute real per-Bloom-skill accuracy for a student (strictly null when unassessed).
function k11ComputeBloomProfile(user, labFilter = 'all') {
  const buckets = Object.fromEntries(k11Skills.map(s => [s.id, { ...s, answered: 0, correct: 0, firstCorrect: 0 }]));
  for (let labIdx = 0; labIdx < 12; labIdx++) {
    if (labFilter !== 'all' && Number(labFilter) !== labIdx) continue;
    const attempts = user?.labs?.[labIdx]?.attempts || {};
    for (let qi = 0; qi < 12; qi++) {
      const a = attempts[qi];
      if (!a || typeof a !== 'object' || a.last == null) continue;
      const sk = k11SkillForIndex(qi);
      const b = buckets[sk.id];
      b.answered++;
      if (a.last === 0) b.correct++;
      if (a.first === 0) b.firstCorrect++;
    }
  }
  const items = k11Skills.map(s => {
    const b = buckets[s.id];
    const pct = b.answered > 0 ? Math.round((b.correct / b.answered) * 100) : null;
    const firstPct = b.answered > 0 ? Math.round((b.firstCorrect / b.answered) * 100) : null;
    return {
      ...b,
      pct,
      firstPct,
      status: b.answered === 0 ? 'unassessed' : pct >= 80 ? 'strong' : pct >= 60 ? 'developing' : 'focus'
    };
  });
  const assessed = items.filter(x => x.answered > 0);
  const strongest = assessed.filter(x => x.pct >= 75).sort((a, b) => b.pct - a.pct)[0] || null;
  const weakest = assessed.filter(x => x.pct < 75).sort((a, b) => a.pct - b.pct)[0] || null;
  return { items, assessedCount: assessed.length, strongest, weakest };
}

// Compute student metacognitive confidence calibration from attempts that recorded conf (1..3).
function k11ComputeCalibration(user, labFilter = 'all') {
  const stats = { rated: 0, solid: 0, lucky: 0, overconf: 0, aware: 0, calibratedPct: null, overconfPct: null };
  for (let labIdx = 0; labIdx < 12; labIdx++) {
    if (labFilter !== 'all' && Number(labFilter) !== labIdx) continue;
    const attempts = user?.labs?.[labIdx]?.attempts || {};
    for (let qi = 0; qi < 12; qi++) {
      const a = attempts[qi];
      if (!a || typeof a !== 'object' || a.last == null) continue;
      const conf = a.lastConf ?? a.conf;
      const cal = k11CalibClassify(conf, a.last === 0);
      if (!cal) continue;
      stats.rated++;
      stats[cal.kind]++;
    }
  }
  if (stats.rated > 0) {
    // Well-calibrated = solid mastery OR aware of own gap (neither blind guessing nor overconfident error)
    stats.calibratedPct = Math.round(((stats.solid + stats.aware) / stats.rated) * 100);
    stats.overconfPct = Math.round((stats.overconf / stats.rated) * 100);
  }
  return stats;
}

// Learner-isolated formative self-assessment exit-ticket storage (does not alter XP or core saves).
const k11SelfKey = 'kodera.p11.selfcheck.v1';

function k11ReadAllSelfChecks() {
  try {
    const raw = JSON.parse(localStorage.getItem(k11SelfKey) || '{}');
    return raw && typeof raw === 'object' ? raw : {};
  } catch {
    return {};
  }
}

function k11SelfStoreSlot(who, mode) {
  return JSON.stringify([String(mode || 'device'), String(who || '')]);
}

function k11ReadSelfCheck(who, mode, labIdx) {
  const all = k11ReadAllSelfChecks();
  const userMap = all[k11SelfStoreSlot(who, mode)];
  const rec = userMap && typeof userMap === 'object' ? userMap[String(labIdx)] : null;
  if (!rec || typeof rec !== 'object') return { explain: 0, evidence: 0, limits: 0, ts: 0 };
  const clamp = v => (v === 1 || v === 2 || v === 3 ? v : 0);
  return {
    explain: clamp(Number(rec.explain)),
    evidence: clamp(Number(rec.evidence)),
    limits: clamp(Number(rec.limits)),
    ts: Number(rec.ts) || 0
  };
}

function k11WriteSelfCheck(who, mode, labIdx, patch) {
  try {
    const all = k11ReadAllSelfChecks();
    const slot = k11SelfStoreSlot(who, mode);
    const userMap = all[slot] && typeof all[slot] === 'object' ? { ...all[slot] } : {};
    const prev = k11ReadSelfCheck(who, mode, labIdx);
    const next = {
      explain: patch.explain != null ? patch.explain : prev.explain,
      evidence: patch.evidence != null ? patch.evidence : prev.evidence,
      limits: patch.limits != null ? patch.limits : prev.limits,
      ts: Date.now()
    };
    userMap[String(labIdx)] = next;
    all[slot] = userMap;
    localStorage.setItem(k11SelfKey, JSON.stringify(all));
    return { ok: true, value: next };
  } catch (err) {
    return { ok: false, error: String(err?.message || 'storage_error') };
  }
}

function k11CountSelfChecks(who, mode) {
  let doneLabs = 0;
  let totalRated = 0;
  let sumScore = 0;
  for (let i = 0; i < 12; i++) {
    const r = k11ReadSelfCheck(who, mode, i);
    const vals = [r.explain, r.evidence, r.limits].filter(v => v >= 1 && v <= 3);
    if (vals.length === 3) doneLabs++;
    totalRated += vals.length;
    sumScore += vals.reduce((a, b) => a + b, 0);
  }
  return {
    doneLabs,
    totalRated,
    avgLevel: totalRated > 0 ? Math.round((sumScore / totalRated) * 10) / 10 : null
  };
}

// Class-level Bloom cognitive profile, distractor misconception radar, and calibration summary.
function k11ComputeClassAssessment(rows, filters = {}) {
  const fStudent = filters.student || 'all';
  const fLab = filters.lab != null && filters.lab !== 'all' ? Number(filters.lab) : 'all';
  const fRange = filters.range || 'all';
  const now = Date.now();
  const cutoff = fRange === '7d' ? now - 7 * 864e5 : fRange === '30d' ? now - 30 * 864e5 : fRange === '90d' ? now - 90 * 864e5 : 0;
  const qb = typeof uF !== 'undefined' ? uF : window.__KODERA_QB__ || [];

  const buckets = Object.fromEntries(k11Skills.map(s => [s.id, { ...s, answered: 0, correct: 0 }]));
  const distractorMap = new Map();
  const calib = { rated: 0, solid: 0, lucky: 0, overconf: 0, aware: 0 };

  const activeRows = (rows || []).filter(([name]) => fStudent === 'all' || name === fStudent);
  for (const [, user] of activeRows) {
    for (let labIdx = 0; labIdx < 12; labIdx++) {
      if (fLab !== 'all' && fLab !== labIdx) continue;
      const attempts = user?.labs?.[labIdx]?.attempts || {};
      for (let qi = 0; qi < 12; qi++) {
        const a = attempts[qi];
        if (!a || typeof a !== 'object' || a.last == null) continue;
        if (cutoff && Number(a.ts || 0) < cutoff) continue;

        const sk = k11SkillForIndex(qi);
        buckets[sk.id].answered++;
        if (a.last === 0) buckets[sk.id].correct++;

        const conf = a.lastConf ?? a.conf;
        const cal = k11CalibClassify(conf, a.last === 0);
        if (cal) {
          calib.rated++;
          calib[cal.kind]++;
        }

        // Capture specific wrong distractor picked (latest wrong or first wrong)
        const wrongPick = a.last !== 0 ? a.last : (a.lastWrong === 1 || a.lastWrong === 2 ? a.lastWrong : (a.first === 1 || a.first === 2 ? a.first : 0));
        if (wrongPick === 1 || wrongPick === 2) {
          const qObj = qb[labIdx]?.[qi];
          if (qObj) {
            const key = labIdx + ':' + qi + ':' + wrongPick;
            if (!distractorMap.has(key)) {
              const meta = k11QuestionMeta(labIdx, qi);
              distractorMap.set(key, {
                key,
                labIdx,
                qi,
                wrongPick,
                outcomeId: meta.outcomeId,
                skillLabel: meta.skillLabel,
                stem: qObj[0],
                wrongOption: qObj[1 + wrongPick] || '',
                explanation: k11ChoiceFeedback(qObj, wrongPick),
                count: 0,
                unresolved: 0
              });
            }
            const rec = distractorMap.get(key);
            rec.count++;
            if (a.last !== 0) rec.unresolved++;
          }
        }
      }
    }
  }

  const skills = k11Skills.map(s => {
    const b = buckets[s.id];
    const pct = b.answered > 0 ? Math.round((b.correct / b.answered) * 100) : null;
    return { ...b, pct };
  });
  const topDistractors = Array.from(distractorMap.values())
    .sort((a, b) => (b.unresolved - a.unresolved) || (b.count - a.count) || (a.labIdx - b.labIdx))
    .slice(0, 6);

  return {
    studentCount: activeRows.length,
    skills,
    topDistractors,
    calib: {
      ...calib,
      calibratedPct: calib.rated > 0 ? Math.round(((calib.solid + calib.aware) / calib.rated) * 100) : null,
      overconfPct: calib.rated > 0 ? Math.round((calib.overconf / calib.rated) * 100) : null
    }
  };
}
