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

