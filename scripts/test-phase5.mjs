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
  const idx = val.indexOf("|");
  assert.ok(idx > 0 && idx < val.length - 1, `${label} missing TR|EN separator: ${val.slice(0, 60)}`);
  assert.ok(val.slice(0, idx).trim().length > 0, `${label} empty TR`);
  assert.ok(val.slice(idx + 1).trim().length > 0, `${label} empty EN`);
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
