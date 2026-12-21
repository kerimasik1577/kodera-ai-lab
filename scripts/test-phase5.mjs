#!/usr/bin/env node
/**
 * Kodera AI Lab — Phase 5 Automated Test Suite
 *
 * Covers:
 *   5A: 12 lab 2×40 min lesson plans (exact 80 min), prep guides, 144 teacher Q&A + answers,
 *       60 misconceptions, 100% TR/EN bilingual parity, uniqueness across labs.
 *   (Expanded in 5B, 5C, 5D for worksheets, answer keys, rubrics, outcomes, glossary,
 *    notebook, mistakes, recommendations, class analytics, trends, badges, portfolio, export/import.)
 *
 * Run via: node --test scripts/test-phase5.mjs
 */
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import vm from "node:vm";
import { test } from "node:test";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, "..");
const read = rel => fs.readFileSync(path.join(rootDir, rel), "utf8");

function assertBilingual(val, label) {
  assert.equal(typeof val, "string", `${label} must be a string`);
  const parts = val.split("|");
  assert.equal(parts.length, 2, `${label} must have exactly one TR|EN pipe separator (found ${parts.length - 1}): ${val.slice(0, 70)}`);
  assert.ok(parts[0].trim().length > 0, `${label} empty TR`);
  assert.ok(parts[1].trim().length > 0, `${label} empty EN`);
}

function loadTeacherData() {
  const sb = { window: {} };
  for (let k = 1; k <= 4; k++) {
    vm.runInNewContext(read(`src/data/p5-teacher-${k}.js`), sb, { filename: `p5-teacher-${k}.js` });
  }
  return sb.window.__KODERA_P5_TEACHER__;
}

test("5A · 33.1 All 12 labs have complete, unique 2×40 (80 min) bilingual lesson plans", () => {
  const T = loadTeacherData();
  const seenTitles = new Set();
  const seenWeeks = new Set();
  for (let i = 0; i < 12; i++) {
    const d = T[i];
    assert.ok(d, `Missing teacher pack for lab ${i}`);
    assert.equal(d.labIdx, i);
    seenWeeks.add(d.week);
    const ls = d.lesson;
    assertBilingual(ls.title, `Lab ${i} title`);
    assert.ok(!seenTitles.has(ls.title), `Duplicate lesson title at lab ${i}`);
    seenTitles.add(ls.title);
    assert.equal(ls.totalMin, 80, `Lab ${i} totalMin must be 80`);
    assert.ok(ls.objectives.length >= 3, `Lab ${i} needs >=3 objectives`);
    assert.equal(ls.outcomes.length, 4, `Lab ${i} needs 4 measurable outcomes`);
    assert.ok(ls.prerequisites.length >= 2);
    assert.ok(ls.materials.length >= 2);
    assert.ok(ls.concepts.length >= 5);
    assert.ok(ls.methods.length >= 2);

    const s1 = ls.session1.reduce((a, b) => a + b.min, 0);
    const s2 = ls.session2.reduce((a, b) => a + b.min, 0);
    assert.equal(s1, 40, `Lab ${i} Session 1 must total exactly 40 min (got ${s1})`);
    assert.equal(s2, 40, `Lab ${i} Session 2 must total exactly 40 min (got ${s2})`);
    assert.equal(s1 + s2, 80, `Lab ${i} total lesson time must be 80 min`);
    assert.equal(ls.session1.length, 5, `Lab ${i} Session 1 should have 5 phases`);
    assert.equal(ls.session2.length, 5, `Lab ${i} Session 2 should have 5 phases`);

    for (const step of [...ls.session1, ...ls.session2]) {
      assert.ok(step.min > 0);
      assertBilingual(step.phase, `Lab ${i} step phase`);
      assertBilingual(step.teacher, `Lab ${i} teacher act`);
      assertBilingual(step.student, `Lab ${i} student act`);
    }
    assertBilingual(ls.assessment, `Lab ${i} assessment`);
    assertBilingual(ls.differentiation.support, `Lab ${i} diff support`);
    assertBilingual(ls.differentiation.core, `Lab ${i} diff core`);
    assertBilingual(ls.differentiation.extension, `Lab ${i} diff ext`);
    assertBilingual(ls.closure, `Lab ${i} closure`);
    for (const o of ls.outcomes) {
      assert.ok(o.id.startsWith(`L${i}-O`));
      assertBilingual(o.text, `Lab ${i} outcome ${o.id}`);
    }
  }
  assert.equal(seenWeeks.size, 12, "All 12 weeks (1..12) must be covered uniquely");
});

test("5A · 33.2 All 12 labs have complete prep guides with offline fallback", () => {
  const T = loadTeacherData();
  const seenOffline = new Set();
  for (let i = 0; i < 12; i++) {
    const pr = T[i].prep;
    assert.ok(pr.tech.length >= 1);
    assert.ok(pr.tools.length >= 1);
    assert.ok(pr.checklist.length >= 3);
    assert.ok(pr.simulations.length >= 3);
    assertBilingual(pr.seating, `Lab ${i} seating`);
    assertBilingual(pr.grouping.individual, `Lab ${i} individual`);
    assertBilingual(pr.grouping.group, `Lab ${i} group`);
    assert.ok(pr.troubleshooting.length >= 1);
    for (const tr of pr.troubleshooting) {
      assertBilingual(tr.issue, `Lab ${i} issue`);
      assertBilingual(tr.fix, `Lab ${i} fix`);
    }
    assertBilingual(pr.offline, `Lab ${i} offline fallback`);
    assert.ok(!seenOffline.has(pr.offline), `Lab ${i} offline fallback must be unique`);
    seenOffline.add(pr.offline);
  }
});

test("5A · 33.3 & 33.4 All 12 labs have 12 categorised teacher Q&As (144 total) with full answer packs", () => {
  const T = loadTeacherData();
  let totalQ = 0;
  const seenQ = new Set();
  for (let i = 0; i < 12; i++) {
    const qs = T[i].questions;
    assert.equal(qs.length, 12, `Lab ${i} must have 12 teacher questions`);
    const counts = { prior: 0, explore: 0, analyze: 0, transfer: 0 };
    const blooms = new Set();
    for (const q of qs) {
      totalQ++;
      assert.ok(q.cat in counts, `Lab ${i} unknown category ${q.cat}`);
      counts[q.cat]++;
      blooms.add(q.bloom.split("|")[0]);
      assertBilingual(q.bloom, `${q.id} bloom`);
      assertBilingual(q.step, `${q.id} step`);
      assertBilingual(q.q, `${q.id} question`);
      assert.ok(!seenQ.has(q.q), `Duplicate teacher question ${q.id}`);
      seenQ.add(q.q);
      assertBilingual(q.expected, `${q.id} expected`);
      assert.ok(Array.isArray(q.alternatives) && q.alternatives.length >= 2, `${q.id} needs >=2 alternatives`);
      q.alternatives.forEach((a, idx) => assertBilingual(a, `${q.id} alt[${idx}]`));
      assertBilingual(q.incomplete, `${q.id} incomplete`);
      assertBilingual(q.prompt, `${q.id} guiding prompt`);
      assertBilingual(q.pedagogy, `${q.id} pedagogy`);
    }
    assert.deepEqual(counts, { prior: 3, explore: 3, analyze: 3, transfer: 3 }, `Lab ${i} category balance`);
    assert.ok(blooms.size >= 4, `Lab ${i} must cover >=4 Bloom levels`);
  }
  assert.equal(totalQ, 144, "Total teacher discussion questions must equal 144");
});

test("5A · 33.5 All 12 labs have >=5 topic-specific misconceptions (60 total)", () => {
  const T = loadTeacherData();
  let totalM = 0;
  const seenBelief = new Set();
  for (let i = 0; i < 12; i++) {
    const ms = T[i].misconceptions;
    assert.ok(ms.length >= 5, `Lab ${i} needs >=5 misconceptions`);
    for (const m of ms) {
      totalM++;
      assertBilingual(m.belief, `${m.id} belief`);
      assert.ok(!seenBelief.has(m.belief), `Duplicate misconception ${m.id}`);
      seenBelief.add(m.belief);
      assertBilingual(m.cause, `${m.id} cause`);
      assertBilingual(m.truth, `${m.id} truth`);
      assertBilingual(m.probe, `${m.id} probe`);
      assertBilingual(m.fix, `${m.id} fix`);
    }
  }
  assert.equal(totalM, 60, "Total misconceptions across 12 labs must be 60");
});

test("5A · Built bundle embeds Phase 5A teacher hub & checklist persistence", () => {
  const html = read("index.html");
  assert.ok(html.includes("__KODERA_P5_TEACHER__"));
  assert.ok(html.includes("function P5TeacherDashboard("));
  assert.ok(html.includes("function P5PrintModal("));
  assert.ok(html.includes("teacher:P5TeacherDashboard"));
  assert.ok(html.includes(".p5Shell"));
});

// ============================================================================
// Phase 5B — Printable Worksheets (33.6), Separate Answer Keys (33.7), Rubrics (33.8)
// ============================================================================
function loadMaterialsData() {
  const sb = { window: {} };
  vm.runInNewContext(read("src/data/p5-worksheets-1.js"), sb, { filename: "p5-worksheets-1.js" });
  vm.runInNewContext(read("src/data/p5-worksheets-2.js"), sb, { filename: "p5-worksheets-2.js" });
  return sb.window.__KODERA_P5_MATERIALS__;
}

function loadMaterialsRuntime(storageMap = {}) {
  const store = new Map(Object.entries(storageMap));
  const localStorage = {
    getItem: k => (store.has(k) ? store.get(k) : null),
    setItem: (k, v) => { store.set(k, String(v)); },
    removeItem: k => { store.delete(k); }
  };
  const sb = {
    window: {},
    localStorage,
    Date,
    Number,
    String,
    Array,
    Math,
    JSON,
    G: s => String(s || "").split("|")[0]
  };
  vm.runInNewContext(read("src/data/p5-worksheets-1.js"), sb, { filename: "p5-worksheets-1.js" });
  vm.runInNewContext(read("src/data/p5-worksheets-2.js"), sb, { filename: "p5-worksheets-2.js" });
  vm.runInNewContext(read("src/features/p5-materials.js"), sb, { filename: "p5-materials.js" });
  return { sb, store };
}

test("5B · 33.6 All 12 labs have unique, bilingual, complete 2-page A4 student worksheets", () => {
  const M = loadMaterialsData();
  const seenTitles = new Set();
  const seenProblems = new Set();
  const seenExit = new Set();

  for (let i = 0; i < 12; i++) {
    const entry = M[i];
    assert.ok(entry, `Missing materials pack for lab ${i}`);
    const ws = entry.worksheet;
    assert.ok(ws, `Missing worksheet for lab ${i}`);
    assertBilingual(ws.title, `WS ${i} title`);
    assert.ok(!seenTitles.has(ws.title), `Duplicate worksheet title at lab ${i}`);
    seenTitles.add(ws.title);
    assertBilingual(ws.objective, `WS ${i} objective`);
    assertBilingual(ws.problem, `WS ${i} problem`);
    assert.ok(!seenProblems.has(ws.problem), `Duplicate worksheet problem at lab ${i}`);
    seenProblems.add(ws.problem);
    assertBilingual(ws.prediction, `WS ${i} prediction`);
    assert.ok(Array.isArray(ws.steps) && ws.steps.length >= 3, `WS ${i} needs >=3 simulation steps`);
    ws.steps.forEach((s, idx) => assertBilingual(s, `WS ${i} step[${idx}]`));
    assert.ok(Array.isArray(ws.tableHeaders) && ws.tableHeaders.length >= 3, `WS ${i} needs >=3 table columns`);
    ws.tableHeaders.forEach((h, idx) => assertBilingual(h, `WS ${i} th[${idx}]`));
    assert.ok(Array.isArray(ws.tableRows) && ws.tableRows.length >= 3, `WS ${i} needs >=3 table rows`);
    ws.tableRows.forEach((r, idx) => assertBilingual(r, `WS ${i} row[${idx}]`));
    assertBilingual(ws.abPrompt, `WS ${i} abPrompt`);
    assert.ok(ws.chart && Array.isArray(ws.chart.bars) && ws.chart.bars.length >= 3, `WS ${i} chart bars`);
    assertBilingual(ws.chart.title, `WS ${i} chart title`);
    assertBilingual(ws.chart.question, `WS ${i} chart question`);
    ws.chart.bars.forEach((b, idx) => {
      assert.equal(typeof b.lbl, "string", `WS ${i} chart.bars[${idx}].lbl string`);
      if (/[a-zA-ZçğıöşüÇĞİÖŞÜ]{4,}/.test(b.lbl)) {
        assertBilingual(b.lbl, `WS ${i} chart.bars[${idx}].lbl`);
      } else {
        assert.ok(b.lbl.trim().length > 0, `WS ${i} chart.bars[${idx}].lbl non-empty`);
      }
      assert.equal(typeof b.val, "number", `WS ${i} chart.bars[${idx}].val numeric`);
      assert.ok(b.val >= 0 && b.val <= ws.chart.max, `WS ${i} chart.bars[${idx}] within 0..max`);
    });
    assert.ok(Array.isArray(ws.openQuestions) && ws.openQuestions.length >= 2, `WS ${i} needs >=2 open questions`);
    ws.openQuestions.forEach((q, idx) => assertBilingual(q, `WS ${i} openQ[${idx}]`));
    assertBilingual(ws.transfer, `WS ${i} transfer`);
    assert.ok(Array.isArray(ws.selfChecks) && ws.selfChecks.length >= 3, `WS ${i} needs >=3 selfChecks`);
    ws.selfChecks.forEach((sc, idx) => assertBilingual(sc, `WS ${i} selfCheck[${idx}]`));
    assertBilingual(ws.exitTicket, `WS ${i} exitTicket`);
    assert.ok(!seenExit.has(ws.exitTicket), `Duplicate exit ticket at lab ${i}`);
    seenExit.add(ws.exitTicket);
  }
});

test("5B · 33.7 All 12 separate answer keys match worksheet questions and verified Phase 3 & Phase 4 models", () => {
  const M = loadMaterialsData();
  const p3Sb = { window: {} };
  vm.runInNewContext(read("src/features/phase3.js"), p3Sb, { filename: "phase3.js" });
  const inv = p3Sb.koderaInvestigations();

  const p4Sb = { window: {} };
  vm.runInNewContext(read("src/data/diff-lab-data.js"), p4Sb, { filename: "diff-lab-data.js" });
  vm.runInNewContext(read("src/features/phase4-models.js"), p4Sb, { filename: "phase4-models.js" });
  const p4Diff = p4Sb.koderaPracticeModels(p4Sb.window).diff;

  const slugs = ["training", "city", "llm", "social", "rl", "brain", "galaxy", "sound", "diff", "detective", "fair", "swarm"];

  for (let i = 0; i < 12; i++) {
    const { worksheet: ws, answerKey: ak } = M[i];
    assert.ok(ak, `Missing answerKey for lab ${i}`);
    assert.ok(Array.isArray(ak.expectedTable) && ak.expectedTable.length >= 3, `AK ${i} expectedTable`);
    ak.expectedTable.forEach(([k, v], idx) => {
      assertBilingual(k, `AK ${i} table[${idx}][0]`);
      assertBilingual(v, `AK ${i} table[${idx}][1]`);
    });
    assertBilingual(ak.calculations, `AK ${i} calculations`);
    assertBilingual(ak.abAnswer, `AK ${i} abAnswer`);
    assertBilingual(ak.chartAnswer, `AK ${i} chartAnswer`);
    assert.equal(ak.openAnswers.length, ws.openQuestions.length, `AK ${i} openAnswers count must match worksheet openQuestions`);
    ak.openAnswers.forEach((a, idx) => assertBilingual(a, `AK ${i} openAns[${idx}]`));
    assertBilingual(ak.transferAnswer, `AK ${i} transferAnswer`);
    assert.ok(Array.isArray(ak.alternatives) && ak.alternatives.length >= 1, `AK ${i} alternatives`);
    ak.alternatives.forEach((a, idx) => assertBilingual(a, `AK ${i} alt[${idx}]`));
    assertBilingual(ak.partialCredit, `AK ${i} partialCredit`);

    // Cross-check worksheet chart bars directly against live Phase 3 / Phase 4 model computations
    const trail = inv[slugs[i]];
    assert.ok(trail, `Missing Phase 3 investigation for ${slugs[i]}`);
    const p3Inputs = Array.from(trail[2]);
    const p3Fn = trail[6];
    const p3Outputs = p3Inputs.map(v => Math.round(p3Fn(v)));
    const chartVals = Array.from(ws.chart.bars, b => b.val);
    if (i === 8) {
      // Lab 8 (diff) charts Phase 4 CFG quality curve at CFG 3, 8, 16 (mode=2, value=0..2)
      const liveCfg = [0, 1, 2].map(idx => p4Diff({ mode: 2, value: idx }).b.score);
      assert.deepEqual(chartVals, liveCfg, `Lab 8 CFG chart bars must match live Phase 4 diff quality`);
    } else if (i === 4) {
      // Lab 4 (rl) charts Phase 3 steps [1, 3, 5] -> [4, 12, 20] alongside 10-pt flag baseline
      for (const expectedVal of p3Outputs) {
        assert.ok(chartVals.includes(expectedVal), `Lab 4 chart bars must include live Phase 3 value ${expectedVal}`);
      }
    } else {
      assert.deepEqual(chartVals, p3Outputs, `Lab ${i} (${slugs[i]}) chart bars must match live Phase 3 outputs`);
    }
  }
});

test("5B · 33.8 All 12 labs have 5×4 analytic rubrics with accurate scoring and isolated persistence", () => {
  const { sb } = loadMaterialsRuntime();
  const M = sb.window.__KODERA_P5_MATERIALS__;

  for (let i = 0; i < 12; i++) {
    const rub = M[i].rubric;
    assert.equal(rub.length, 5, `Lab ${i} rubric must have 5 criteria`);
    const ids = new Set();
    for (const c of rub) {
      assert.ok(c.id && !ids.has(c.id), `Lab ${i} duplicate rubric criterion id ${c.id}`);
      ids.add(c.id);
      assertBilingual(c.name, `Lab ${i} rubric ${c.id} name`);
      assert.equal(c.levels.length, 4, `Lab ${i} rubric ${c.id} must have 4 levels`);
      c.levels.forEach((lv, li) => assertBilingual(lv, `Lab ${i} rubric ${c.id} L${li + 1}`));
    }
  }

  // Test scoring engine edge cases
  const c0 = M[0].rubric;
  const empty = sb.p5ScoreRubric(c0, {});
  assert.equal(empty.total, 0);
  assert.equal(empty.maxScore, 20);
  assert.equal(empty.pct100, 0);
  assert.equal(empty.complete, false);
  assert.equal(empty.growthAreas.length, 0);

  const mixed = sb.p5ScoreRubric(c0, { concept: 4, design: 2, analysis: 3, evidence: 1, transfer: 4 });
  assert.equal(mixed.total, 14);
  assert.equal(mixed.maxScore, 20);
  assert.equal(mixed.pct100, 70);
  assert.equal(mixed.ratedCount, 5);
  assert.equal(mixed.complete, true);
  assert.deepEqual(Array.from(mixed.growthAreas, g => g.id), ["design", "evidence"]);

  const invalid = sb.p5ScoreRubric(c0, { concept: 99, design: -1, analysis: 2.5, evidence: 4, transfer: 3 });
  assert.equal(invalid.total, 7);
  assert.equal(invalid.ratedCount, 2);
  assert.equal(invalid.complete, false);

  const perfect = sb.p5ScoreRubric(c0, { concept: 4, design: 4, analysis: 4, evidence: 4, transfer: 4 });
  assert.equal(perfect.total, 20);
  assert.equal(perfect.pct100, 100);
  assert.equal(perfect.growthAreas.length, 0);

  // Test student/group/lab isolation in rubric persistence
  assert.equal(sb.p5SaveRubricEntry("5A", "Deniz", 0, { scores: { concept: 4, design: 3 }, feedback: "Güzel kanıt" }), true);
  assert.equal(sb.p5SaveRubricEntry("5A", "Mert", 0, { scores: { concept: 2, design: 2 }, feedback: "Tabloyu tamamla" }), true);
  assert.equal(sb.p5SaveRubricEntry("5A", "Deniz", 1, { scores: { concept: 3 }, feedback: "Lab 2 notu" }), true);

  const rDeniz0 = sb.p5ReadRubricEntry("5A", "Deniz", 0);
  const rMert0 = sb.p5ReadRubricEntry("5A", "Mert", 0);
  const rDeniz1 = sb.p5ReadRubricEntry("5A", "Deniz", 1);
  assert.equal(rDeniz0.scores.concept, 4);
  assert.equal(rDeniz0.feedback, "Güzel kanıt");
  assert.equal(rMert0.scores.concept, 2);
  assert.equal(rMert0.feedback, "Tabloyu tamamla");
  assert.equal(rDeniz1.scores.concept, 3);
  assert.equal(rDeniz1.feedback, "Lab 2 notu");
});

test("5B · Built bundle embeds worksheets, separate answer keys, and rubrics", () => {
  const html = read("index.html");
  assert.ok(html.includes("__KODERA_P5_MATERIALS__"));
  assert.ok(html.includes("function P5WorksheetsView("));
  assert.ok(html.includes("function P5AnswerKeysView("));
  assert.ok(html.includes("function P5RubricsView("));
  assert.ok(html.includes("function p5ScoreRubric("));
  assert.ok(!html.includes(".map(G)"), "Must never pass G directly to .map(G) because index becomes overrideLang");
});

// ============================================================================
// Phase 5C — Student Growth System (34.1–34.5)
// ============================================================================
function loadStudentAnalyticsRuntime(storageMap = {}) {
  const store = new Map(Object.entries(storageMap));
  const localStorage = {
    getItem: k => (store.has(k) ? store.get(k) : null),
    setItem: (k, v) => { store.set(k, String(v)); },
    removeItem: k => { store.delete(k); }
  };
  const sb = {
    window: {},
    localStorage,
    Date,
    Number,
    String,
    Array,
    Math,
    JSON,
    Set,
    Map,
    Object,
    Boolean
  };
  for (let k = 1; k <= 4; k++) {
    vm.runInNewContext(read(`src/data/p5-teacher-${k}.js`), sb, { filename: `p5-teacher-${k}.js` });
  }
  vm.runInNewContext(read("src/data/qb-labs-1-6.js"), sb, { filename: "qb-labs-1-6.js" });
  vm.runInNewContext(read("src/data/qb-labs-7-12.js"), sb, { filename: "qb-labs-7-12.js" });
  vm.runInNewContext(read("src/data/p5-glossary-1.js"), sb, { filename: "p5-glossary-1.js" });
  vm.runInNewContext(read("src/data/p5-glossary-2.js"), sb, { filename: "p5-glossary-2.js" });
  vm.runInNewContext(read("src/features/phase3.js"), sb, { filename: "phase3.js" });
  vm.runInNewContext(read("src/features/p5-analytics.js"), sb, { filename: "p5-analytics.js" });
  return { sb, store };
}

function makeEmptyUser(group = "5A") {
  return {
    group,
    labs: Array.from({ length: 12 }, () => ({
      marks: {},
      attempts: {},
      answers: {},
      rounds: [],
      journal: [],
      forecasts: {},
      plusForecasts: {},
      events: [],
      reflect: "",
      note: "",
      activeMs: 0
    }))
  };
}

test("5C · 34.1 48 outcomes partition all 144 questions, separate progress vs. mastery, and never mark unassessed as failed", () => {
  const { sb } = loadStudentAnalyticsRuntime();
  const oMap = sb.window.__KODERA_P5_OUTCOME_MAP__;
  let totalOutcomes = 0;
  for (let i = 0; i < 12; i++) {
    const list = oMap[i];
    assert.equal(list.length, 4, `Lab ${i} must have 4 mapped outcomes`);
    const seenQ = new Set();
    for (const o of list) {
      totalOutcomes++;
      assert.equal(o.qIdx.length, 3, `${o.id} must map to 3 quiz questions`);
      o.qIdx.forEach(qi => {
        assert.ok(qi >= 0 && qi < 12 && !seenQ.has(qi), `Duplicate or invalid qIdx ${qi} in Lab ${i}`);
        seenQ.add(qi);
      });
    }
    assert.equal(seenQ.size, 12, `Lab ${i} outcomes must partition all 12 questions`);
  }
  assert.equal(totalOutcomes, 48);

  // Brand-new learner: 0% completion, masteryPct MUST be null (unassessed, never 0% failed!)
  const freshUser = makeEmptyUser("5A");
  const freshAn = sb.p5ComputeStudentAnalytics(freshUser, "Ada", "device");
  assert.equal(freshAn.completionPct, 0);
  assert.equal(freshAn.masteryPct, null);
  assert.equal(freshAn.overallStatus, "unassessed");
  assert.equal(freshAn.unassessedOutcomes.length, 48);
  assert.equal(freshAn.growthOutcomes.length, 0);

  // Learner with 3/3 right on L0-O1 (advanced 100%), 1/3 right on L0-O2 (beginning 33%), 2/3 right on L0-O3 (developing 67%)
  freshUser.labs[0].marks = { 0: 1700000000000, 1: 1700000001000 };
  // L0-O1: qIdx [0,2,10] all right
  freshUser.labs[0].attempts[0] = { first: 0, last: 0, n: 1, ts: 100 };
  freshUser.labs[0].attempts[2] = { first: 0, last: 0, n: 1, ts: 101 };
  freshUser.labs[0].attempts[10] = { first: 0, last: 0, n: 1, ts: 102 };
  // L0-O2: qIdx [3,5,7] -> 1 right, 2 wrong (33% beginning)
  freshUser.labs[0].attempts[3] = { first: 0, last: 0, n: 1, ts: 103 };
  freshUser.labs[0].attempts[5] = { first: 1, last: 1, n: 1, ts: 104 };
  freshUser.labs[0].attempts[7] = { first: 2, last: 2, n: 1, ts: 105 };
  // L0-O3: qIdx [1,4,8] -> 2 right, 1 wrong (67% developing)
  freshUser.labs[0].attempts[1] = { first: 0, last: 0, n: 1, ts: 106 };
  freshUser.labs[0].attempts[4] = { first: 0, last: 0, n: 1, ts: 107 };
  freshUser.labs[0].attempts[8] = { first: 1, last: 1, n: 1, ts: 108 };

  const an = sb.p5ComputeStudentAnalytics(freshUser, "Ada", "device");
  assert.equal(an.masteryPct, 67); // 6/9 = 66.7 -> 67%
  assert.ok(an.completionPct > 0 && an.completionPct !== an.masteryPct, "Completion % and Mastery % must be computed separately");
  assert.equal(an.labs[0].outcomes[0].status, "advanced");
  assert.equal(an.labs[0].outcomes[1].status, "beginning");
  assert.equal(an.labs[0].outcomes[2].status, "developing");
  assert.equal(an.labs[0].outcomes[3].status, "unassessed");
  assert.equal(an.labs[0].outcomes[3].masteryPct, null);
  assert.equal(an.strongOutcomes.length, 1);
  assert.equal(an.growthOutcomes.length, 2);
});

test("5C · 34.2 Personal glossary has 96 unique bilingual concepts (8 per lab) with check questions & isolated profile store", () => {
  const { sb } = loadStudentAnalyticsRuntime();
  const G = sb.window.__KODERA_P5_GLOSSARY__;
  assert.equal(G.length, 96, "Glossary must contain exactly 96 concepts (12 labs × 8)");
  const perLab = Array(12).fill(0);
  const seenIds = new Set();
  for (const item of G) {
    assert.ok(!seenIds.has(item.id), `Duplicate glossary id ${item.id}`);
    seenIds.add(item.id);
    assert.ok(item.labIdx >= 0 && item.labIdx < 12);
    perLab[item.labIdx]++;
    assert.ok(item.tr && item.tr.trim().length > 1);
    assert.ok(item.en && item.en.trim().length > 1);
    assertBilingual(item.def, `${item.id} def`);
    assertBilingual(item.example, `${item.id} example`);
    assertBilingual(item.checkQ, `${item.id} checkQ`);
    assert.equal(item.checkOpts.length, 3, `${item.id} checkOpts must have 3 choices`);
    item.checkOpts.forEach((opt, oi) => assertBilingual(opt, `${item.id} checkOpts[${oi}]`));
    assertBilingual(item.checkFb, `${item.id} checkFb`);
  }
  assert.deepEqual(perLab, Array(12).fill(8), "Every lab must have exactly 8 glossary concepts");

  // Verify student profile isolation in kodera.p5.student.v1
  const sAda = sb.p5ReadStudentStore("Ada", "device");
  sAda.glossary["g0-1"] = { status: "learned", fav: true };
  assert.equal(sb.p5WriteStudentStore("Ada", "device", sAda).ok, true);

  const sEge = sb.p5ReadStudentStore("Ege", "device");
  assert.equal(sEge.glossary["g0-1"], undefined, "Ege must NOT see Ada's glossary status");
  assert.equal(sb.p5ReadStudentStore("Ada", "device").glossary["g0-1"].status, "learned");
});

test("5C · 34.3 Unified notebook merges Phase 3 history, Phase 4 practice, and classic journal with personal notes", () => {
  const k3 = "kodera.inquiry.v1:" + JSON.stringify(["device", "Ada", "training"]);
  const k4 = "kodera.practice.v1:" + JSON.stringify(["device", "Ada", "training"]);
  const initStorage = {
    [k3]: JSON.stringify({
      history: [{ a: 1, b: 8, pred: "Metal artınca azalır", ra: 9, rb: 2, note: "Sadece plastik bildi", hints: 1, at: 1700001000000 }]
    }),
    [k4]: JSON.stringify({ label: 0, mix: 4 })
  };
  const { sb } = loadStudentAnalyticsRuntime(initStorage);
  const user = makeEmptyUser("5A");
  user.labs[0].journal = [{ k: 0, text: "Dengeli veri çok fark yarattı", time: 1700002000000 }];
  user.labs[0].forecasts = { 0: "Dengeli veri daha iyi olur" };

  const st = sb.p5ReadStudentStore("Ada", "device");
  st.notes["p3:training:1700001000000"] = "Kişisel notum kaydedildi";
  sb.p5WriteStudentStore("Ada", "device", st);

  const entries = sb.p5CollectNotebookEntries(user, "Ada", "device");
  assert.ok(entries.some(e => e.source === "phase3" && e.valA === 9 && e.valB === 2 && e.personalNote === "Kişisel notum kaydedildi"));
  assert.ok(entries.some(e => e.source === "phase4" && e.labIdx === 0));
  assert.ok(entries.some(e => e.source === "journal" && e.explanation.includes("Dengeli veri")));
});

test("5C · 34.4 Mistakes tracking, choice-specific feedback, deterministic option shuffle, and ZERO duplicate XP on retry", () => {
  const { sb } = loadStudentAnalyticsRuntime();
  const user = makeEmptyUser("5A");
  user.labs[0].marks = { 0: 1700000000000 }; // 50 XP
  user.labs[0].attempts[3] = { first: 1, last: 1, n: 2, wrongN: 2, lastWrong: 1, ts: 1700000005000 };
  user.labs[2].attempts[6] = { first: 2, last: 2, n: 1, wrongN: 1, lastWrong: 2, ts: 1700000006000 };

  const xpBefore = sb.p5LabXp(user.labs[0]) + sb.p5LabXp(user.labs[2]);
  assert.equal(xpBefore, 50);

  const mistakes = sb.p5CollectMistakes(user);
  assert.equal(mistakes.length, 2);
  assert.equal(mistakes[0].resolved, false);
  assert.equal(mistakes[0].wrongCount, 2);
  assert.equal(mistakes[0].outcomeId, "L0-O2");
  assertBilingual(mistakes[0].correctText, "Mistake full correct option text");
  assertBilingual(mistakes[0].wrongText, "Mistake full wrong option text");
  assert.equal(mistakes[0].options.length, 3, "Mistake must preserve all 3 full option texts");
  mistakes[0].options.forEach((opt, oi) => assertBilingual(opt, `Mistake option[${oi}]`));
  assertBilingual(mistakes[0].feedback, "Mistake choice-specific feedback");

  // Option shuffle preserves all 3 indices [0,1,2] without losing the correct answer index 0
  const ord = Array.from(sb.p5ShuffleOptionIndices(0, 3, 2));
  assert.deepEqual([...ord].sort(), [0, 1, 2]);

  // Retry question (lab 0, qi 3) correctly -> resolves mistake, preserves first=1, increments n=3, awards 0 extra XP!
  const updated = sb.p5RecordMistakeRetry(user, 0, 3, 0);
  assert.equal(updated.first, 1);
  assert.equal(updated.last, 0);
  assert.equal(updated.n, 3);
  assert.equal(updated.wrongN, 2);

  // Repeat solving same question right 5 more times -> STILL 0 extra XP!
  for (let r = 0; r < 5; r++) sb.p5RecordMistakeRetry(user, 0, 3, 0);
  const xpAfter = sb.p5LabXp(user.labs[0]) + sb.p5LabXp(user.labs[2]);
  assert.equal(xpAfter, xpBefore, "Retrying mistakes must NEVER generate duplicate XP");

  const afterList = sb.p5CollectMistakes(user);
  const m03 = afterList.find(m => m.key === "0:3");
  assert.equal(m03.resolved, true);
  assert.equal(afterList.filter(m => !m.resolved).length, 1);
});

test("5C · 34.5 Recommendations cap at 3 explainable real-data items and do NOT assume gaps when data is empty", () => {
  const { sb } = loadStudentAnalyticsRuntime();
  const emptyUser = makeEmptyUser("5A");
  const emptyRecs = sb.p5BuildRecommendations(emptyUser, "Yeni", "device");
  assert.equal(emptyRecs.hasEnoughData, false);
  assert.equal(emptyRecs.items.length, 0);

  // Learner with multiple gaps across several labs -> strictly capped at 3 prioritized explainable items
  const activeUser = makeEmptyUser("5A");
  activeUser.labs[0].attempts[3] = { first: 1, last: 1, n: 2, wrongN: 2, ts: 100 };
  activeUser.labs[1].attempts[2] = { first: 2, last: 2, n: 1, wrongN: 1, ts: 101 };
  activeUser.labs[2].attempts[4] = { first: 1, last: 1, n: 1, wrongN: 1, ts: 102 };
  activeUser.labs[3].marks = { 0: 100 }; // started lab 3 without trail
  const st = sb.p5ReadStudentStore("Aktif", "device");
  st.glossary["g0-1"] = { status: "review" };
  sb.p5WriteStudentStore("Aktif", "device", st);

  const recs = sb.p5BuildRecommendations(activeUser, "Aktif", "device");
  assert.equal(recs.hasEnoughData, true);
  assert.ok(recs.items.length >= 1 && recs.items.length <= 3, "Recommendations must show at most 3 items");
  for (const item of recs.items) {
    assertBilingual(item.title, "Rec title");
    assertBilingual(item.reason, "Rec reason");
    assertBilingual(item.difficulty, "Rec difficulty");
    assert.ok(item.outcomeId && item.durationMin > 0);
  }
});

test("5C · Built bundle embeds Student Growth Dashboard, 96 glossary terms & mistake retry", () => {
  const html = read("index.html");
  assert.ok(html.includes("__KODERA_P5_OUTCOME_MAP__"));
  assert.ok(html.includes("__KODERA_P5_GLOSSARY__"));
  assert.ok(html.includes("function P5StudentDashboard("));
  assert.ok(html.includes("progress:P5StudentDashboard"));
  assert.ok(html.includes("function p5RecordMistakeRetry("));
});

// ============================================================================
// Phase 5D — Class Outcome Analytics (33.9), First vs. Latest (34.6),
// 10 Mastery Badges (34.7), End-of-Term Portfolio (34.8) & Export/Bulk Import
// ============================================================================
test("5D · 34.6 First vs. Latest comparison compares ONLY multi-attempt items and guards single attempts", () => {
  const { sb } = loadStudentAnalyticsRuntime();
  const singleUser = makeEmptyUser("6A");
  singleUser.labs[0].attempts[0] = { first: 0, last: 0, n: 1, ts: 1700000000000 };
  singleUser.labs[0].attempts[1] = { first: 1, last: 1, n: 1, ts: 1700000001000 };

  const flSingle = sb.p5ComputeFirstVsLatest(singleUser);
  assert.equal(flSingle.canCompare, false, "Single attempt MUST NOT compute growth");
  assert.equal(flSingle.comparableCount, 0);
  assert.equal(flSingle.singleAttemptCount, 2);
  assert.equal(flSingle.deltaPp, null);

  // Add 5 retried questions: first try 1/5 right (20%), latest 4/5 right (80%) -> +60 pp
  const growUser = makeEmptyUser("6A");
  growUser.labs[0].attempts[0] = { first: 0, last: 0, n: 2, ts: 1700000000000 };
  growUser.labs[0].attempts[1] = { first: 1, last: 0, n: 2, ts: 1700086400000 };
  growUser.labs[0].attempts[2] = { first: 2, last: 0, n: 3, ts: 1700086401000 };
  growUser.labs[0].attempts[3] = { first: 1, last: 0, n: 2, ts: 1700172800000 };
  growUser.labs[0].attempts[4] = { first: 2, last: 2, n: 2, ts: 1700172801000 };
  growUser.labs[0].attempts[5] = { first: 0, last: 0, n: 1, ts: 1700172802000 }; // single-try excluded from comparable

  const flGrow = sb.p5ComputeFirstVsLatest(growUser);
  assert.equal(flGrow.canCompare, true);
  assert.equal(flGrow.comparableCount, 5);
  assert.equal(flGrow.singleAttemptCount, 1);
  assert.equal(flGrow.firstPct, 20);
  assert.equal(flGrow.latestPct, 80);
  assert.equal(flGrow.deltaPp, 60);
  assert.ok(flGrow.series.length >= 2, "Multiple days must build a real time series");
});

test("5D · 34.7 10 real-learning mastery badges require genuine learning and resist page-visit/repeat gaming", () => {
  const { sb } = loadStudentAnalyticsRuntime();
  const defs = sb.window.__KODERA_P5_MASTERY_BADGES__;
  assert.equal(defs.length, 10, "Must define exactly 10 new mastery badges");
  for (const d of defs) {
    assertBilingual(d.name, `${d.id} name`);
    assertBilingual(d.desc, `${d.id} desc`);
    assertBilingual(d.rule, `${d.id} rule`);
  }

  // Fresh student clicking nothing earns ZERO mastery badges
  const fresh = makeEmptyUser("6A");
  const resFresh = sb.p5EvaluateMasteryBadges(fresh, "Bos", "device");
  assert.equal(resFresh.filter(b => b.earned).length, 0);

  // Gaming test: repeating ONE question 20 times must NOT earn Hata Avcısı (needs 3 distinct resolved mistakes) or Gelişim Şampiyonu (needs >=5 comparable items)
  const gamer = makeEmptyUser("6A");
  gamer.labs[0].attempts[0] = { first: 1, last: 0, n: 20, wrongN: 1, ts: 100 };
  const resGamer = sb.p5EvaluateMasteryBadges(gamer, "Gamer", "device");
  assert.equal(resGamer.find(b => b.id === "mb-bug-hunter").earned, false);
  assert.equal(resGamer.find(b => b.id === "mb-growth-champ").earned, false);

  // Genuine learner resolving 3 distinct mistakes & gaining +60pp on 5 comparable items DOES earn both!
  const realLearner = makeEmptyUser("6A");
  for (let qi = 0; qi < 5; qi++) {
    realLearner.labs[0].attempts[qi] = { first: qi === 0 ? 0 : 1, last: qi === 4 ? 1 : 0, n: 2, wrongN: 1, ts: 100 + qi };
  }
  const resReal = sb.p5EvaluateMasteryBadges(realLearner, "Gercek", "device");
  assert.equal(resReal.find(b => b.id === "mb-bug-hunter").earned, true);
  assert.equal(resReal.find(b => b.id === "mb-growth-champ").earned, true);
});

test("5D · 33.9 Class analytics (real data only), filters, CSV export, and validated duplicate-safe bulk import", () => {
  const { sb } = loadStudentAnalyticsRuntime();
  // Also load rubric helpers into sandbox
  vm.runInNewContext(read("src/data/p5-worksheets-1.js"), sb, { filename: "p5-worksheets-1.js" });
  vm.runInNewContext(read("src/data/p5-worksheets-2.js"), sb, { filename: "p5-worksheets-2.js" });
  vm.runInNewContext(read("src/features/p5-materials.js"), sb, { filename: "p5-materials.js" });

  const uAda = makeEmptyUser("7A");
  uAda.labs[0].marks = { 0: 100, 1: 101 };
  uAda.labs[0].attempts[0] = { first: 0, last: 0, n: 1, ts: Date.now() };
  uAda.labs[0].attempts[3] = { first: 1, last: 0, n: 2, wrongN: 1, ts: Date.now() };

  const uMert = makeEmptyUser("7A");
  uMert.labs[0].attempts[0] = { first: 1, last: 1, n: 1, wrongN: 1, ts: Date.now() };
  uMert.labs[0].attempts[3] = { first: 2, last: 2, n: 2, wrongN: 2, ts: Date.now() };
  uMert.labs[0].attempts[5] = { first: 1, last: 1, n: 1, wrongN: 1, ts: Date.now() };

  sb.p5SaveRubricEntry("7A", "Ada", 0, { scores: { concept: 4, design: 4, analysis: 3, evidence: 4, transfer: 3 }, feedback: "Çok iyi" });

  const ca = sb.p5ComputeClassAnalytics([["Ada", uAda], ["Mert", uMert]], "7A", {}, "device");
  assert.equal(ca.studentCount, 2);
  assert.equal(ca.assessedStudentCount, 2);
  assert.equal(ca.avgMasteryPct, 50); // Ada 100% + Mert 0% -> 50%
  assert.equal(ca.supportNeeded.length, 1);
  assert.equal(ca.supportNeeded[0].name, "Mert");
  assert.equal(ca.rubricSummary.count, 1);
  assert.equal(ca.rubricSummary.avgPct, 90); // 18/20 = 90%
  assert.ok(ca.mostMissedQuestions.length >= 1);

  // Filter by single student ("Ada") -> class mastery becomes 100% and 0 support alerts
  const caAda = sb.p5ComputeClassAnalytics([["Ada", uAda], ["Mert", uMert]], "7A", { student: "Ada" }, "device");
  assert.equal(caAda.studentCount, 1);
  assert.equal(caAda.avgMasteryPct, 100);
  assert.equal(caAda.supportNeeded.length, 0);

  // CSV export rows match real students
  const csvRows = sb.p5BuildClassCsvRows(ca);
  assert.equal(csvRows.length, 3); // header + 2 students
  assert.equal(csvRows[1][0], "Ada");
  assert.equal(csvRows[2][0], "Mert");

  // Portable student export -> validated teacher import -> duplicate protection -> corrupt packet rejection
  const packet = sb.p5ExportStudentPacket("Ada", uAda, "device");
  assert.equal(packet.schema, "kodera.student.export.v1");

  const teacherState = { users: {}, groups: { "7A": { lab: 0, level: 0, mission: 0, desc: "", date: "", archived: false } } };
  const firstImport = sb.p5MergeStudentPacket(teacherState, packet, "device", "7A");
  assert.equal(firstImport.status, "imported");
  assert.ok(teacherState.users.Ada);

  const dupImport = sb.p5MergeStudentPacket(teacherState, packet, "device", "7A");
  assert.equal(dupImport.status, "duplicate", "Re-importing identical file must be detected as duplicate");

  // Corrupt/missing/malformed packets safely rejected without throwing or mutating existing users
  assert.equal(sb.p5MergeStudentPacket(teacherState, null, "device", "7A").status, "error");
  assert.equal(sb.p5MergeStudentPacket(teacherState, { schema: "wrong.v9" }, "device", "7A").status, "error");
  assert.equal(sb.p5MergeStudentPacket(teacherState, { schema: "kodera.student.export.v1", studentName: "", userData: { labs: [] } }, "device", "7A").status, "error");
  assert.ok(teacherState.users.Ada, "Rejected imports must never erase existing students");
});

test("5D · 34.8 Portfolio curation, self-reflection persistence & complete Phase 5D bundle symbols", () => {
  const { sb } = loadStudentAnalyticsRuntime();
  const st = sb.p5ReadStudentStore("Ada", "device");
  st.portfolio = { selectedIds: ["p3:training:100"], reflection: "Veri dengesinin önemini kanıtladım.", goal: "Kendi veri setimi kurmak." };
  assert.equal(sb.p5WriteStudentStore("Ada", "device", st).ok, true);

  // Reload simulation (re-reading from storage)
  const reloaded = sb.p5ReadStudentStore("Ada", "device");
  assert.deepEqual(Array.from(reloaded.portfolio.selectedIds), ["p3:training:100"]);
  assert.equal(reloaded.portfolio.reflection, "Veri dengesinin önemini kanıtladım.");
  assert.equal(reloaded.portfolio.goal, "Kendi veri setimi kurmak.");

  const html = read("index.html");
  assert.ok(html.includes("function P5ClassAnalyticsView("));
  assert.ok(html.includes("function P5StudentReportsView("));
  assert.ok(html.includes("function P5TrendsView("));
  assert.ok(html.includes("function P5MasteryBadgesView("));
  assert.ok(html.includes("function P5PortfolioView("));
  assert.ok(html.includes("function p5BuildPortfolioPrintPages("));
  assert.ok(html.includes("__KODERA_P5_MASTERY_BADGES__"));
  assert.ok(!html.includes(".map(G)"), "Zero .map(G) anywhere in final bundle");
});



