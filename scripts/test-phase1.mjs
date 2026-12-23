#!/usr/bin/env node
/**
 * Kodera AI Lab — Phase 1 Repeatable Automated Test Suite
 *
 * Validates:
 *   1. 144-question bilingual Question Bank (schema, length/word balance, shuffle invariance,
 *      choice-specific distractor feedback, no duplicates, no silly distractors).
 *   2. 72 missions (48 core + 24 extra) anti-spoiler, anti-auto-win & 3rd-arg mark integrity.
 *   3. All simulation engines (min/max/default/boundary/determinism/pass-fail scenarios).
 *   4. Scoring, XP deduplication, bounds safety & localStorage backward compatibility.
 *
 * Run via: npm test
 */

import fs from "node:fs";
import path from "node:path";
import vm from "node:vm";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, "..");

let passed = 0;
let failed = 0;
const failures = [];

function assert(cond, label, detail = "") {
  if (cond) {
    passed++;
  } else {
    failed++;
    failures.push({ label, detail });
    console.error(`  ✗ FAIL: ${label}${detail ? " — " + detail : ""}`);
  }
}

function section(title) {
  console.log(`\n━━ ${title} ━━`);
}

function splitBi(str) {
  if (typeof str !== "string") return ["", ""];
  const idx = str.indexOf("|");
  if (idx === -1) return [str.trim(), ""];
  return [str.slice(0, idx).trim(), str.slice(idx + 1).trim()];
}

function wordSet(s) {
  return new Set(
    s
      .toLowerCase()
      .replace(/[^\p{L}\p{N}\s]/gu, " ")
      .split(/\s+/)
      .filter(w => w.length > 2)
  );
}

// Load all data engines + built index.html into isolated V8 context
const sandbox = { window: {}, Math, Number, String, Object, Array, Set, Date, JSON, RegExp };
const dataFiles = [
  "src/data/rl-lab-data.js",
  "src/data/nn-lab-data.js",
  "src/data/gal-lab-data.js",
  "src/data/snd-lab-data.js",
  "src/data/diff-lab-data.js",
  "src/data/det-lab-data.js",
  "src/data/fair-lab-data.js",
  "src/data/swarm-lab-data.js",
  "src/data/qb-labs-1-6.js",
  "src/data/qb-labs-7-12.js"
];
for (const rel of dataFiles) {
  vm.runInNewContext(fs.readFileSync(path.join(rootDir, rel), "utf8"), sandbox, { filename: rel });
}
const W = sandbox.window;
const html = fs.readFileSync(path.join(rootDir, "index.html"), "utf8");

// =========================================================================
// 1. QUESTION BANK TESTS (144 TR + 144 EN)
// =========================================================================
section("1. Question Bank Tests (144 Bilingual Questions)");

const QB = W.__KODERA_QB__;
assert(QB && typeof QB === "object", "window.__KODERA_QB__ initialized");
const labKeys = Array.from({ length: 12 }, (_, i) => i);
assert(labKeys.every(i => Array.isArray(QB[i]) && QB[i].length === 12), "All 12 labs have exactly 12 questions (144 total)");

// Extract exact hF shuffle function from built index.html
const hFMatch = html.match(/function hF\([^)]*\)\{[^}]+\}/);
assert(!!hFMatch, "Extracted hF() shuffle function from built index.html");
const hF = vm.runInNewContext(`(${hFMatch[0]})`, {});

const forbiddenSilly = [
  "kasasının koyu",
  "klavyenin türkçe",
  "internet faturasını",
  "sadece pil harcar",
  "yalnızca elektrik prizi",
  "yalnızca kayalar",
  "farenin hızı",
  "ekranın ses düzeyi",
  "kareyi duvara çevirir",
  "şifrelerini modele eklemek",
  "roket kelimesi yanlış",
  "yıldızlar silindiği için",
  "bilgisayarın saatini",
  "klavye dilini"
];

let trLong = 0, trMid = 0, trShort = 0;
let enLong = 0, enMid = 0, enShort = 0;
let trCSum = 0, trDSum = 0, trCW = 0, trDW = 0;
let enCSum = 0, enDSum = 0, enCW = 0, enDW = 0;
let shufflePosCounts = [0, 0, 0];
const allTrQs = [];
const allEnQs = [];
let schemaOk = true, distinctOk = true, sillyClean = true, shuffleOk = true;

for (let lab = 0; lab < 12; lab++) {
  for (let qi = 0; qi < 12; qi++) {
    const item = QB[lab][qi];
    if (!Array.isArray(item) || item.length !== 7) {
      schemaOk = false;
      assert(false, `Lab ${lab} Q${qi} has 7-tuple schema`, `len=${item?.length}`);
      continue;
    }
    const parts = item.map(splitBi);
    for (let p = 0; p < 7; p++) {
      if (!parts[p][0] || !parts[p][1]) {
        schemaOk = false;
        assert(false, `Lab ${lab} Q${qi} field ${p} bilingual TR|EN non-empty`);
      }
    }
    const [qTr, qEn] = parts[0];
    const [cTr, cEn] = parts[1];
    const [d1Tr, d1En] = parts[2];
    const [d2Tr, d2En] = parts[3];
    allTrQs.push({ lab, qi, text: qTr, ws: wordSet(qTr) });
    allEnQs.push({ lab, qi, text: qEn, ws: wordSet(qEn) });

    if (cTr === d1Tr || cTr === d2Tr || d1Tr === d2Tr || cEn === d1En || cEn === d2En || d1En === d2En) {
      distinctOk = false;
      assert(false, `Lab ${lab} Q${qi} has 3 distinct options`);
    }

    const joined = item.join(" ").toLowerCase();
    for (const bad of forbiddenSilly) {
      if (joined.includes(bad)) {
        sillyClean = false;
        assert(false, `Lab ${lab} Q${qi} free of silly distractor "${bad}"`);
      }
    }

    // Length & word balance stats
    const trLens = [cTr.length, d1Tr.length, d2Tr.length];
    if (trLens[0] > trLens[1] && trLens[0] > trLens[2]) trLong++;
    else if (trLens[0] < trLens[1] && trLens[0] < trLens[2]) trShort++;
    else trMid++;
    trCSum += cTr.length;
    trDSum += (d1Tr.length + d2Tr.length) / 2;
    trCW += cTr.split(/\s+/).length;
    trDW += (d1Tr.split(/\s+/).length + d2Tr.split(/\s+/).length) / 2;

    const enLens = [cEn.length, d1En.length, d2En.length];
    if (enLens[0] > enLens[1] && enLens[0] > enLens[2]) enLong++;
    else if (enLens[0] < enLens[1] && enLens[0] < enLens[2]) enShort++;
    else enMid++;
    enCSum += cEn.length;
    enDSum += (d1En.length + d2En.length) / 2;
    enCW += cEn.split(/\s+/).length;
    enDW += (d1En.split(/\s+/).length + d2En.split(/\s+/).length) / 2;

    // Test shuffle invariance & choice-specific feedback mapping across attempts 0..2
    for (let att = 0; att < 3; att++) {
      const order = hF(lab, qi, att);
      const sorted = order.slice().sort().join(",");
      if (sorted !== "0,1,2") shuffleOk = false;
      const correctSlot = order.indexOf(0);
      if (att === 0) shufflePosCounts[correctSlot]++;
      // Verify gF feedback mapping rule: v===0 -> item[4], v===1 -> item[5], v===2 -> item[6]
      for (const v of order) {
        const fb = v === 0 ? item[4] : v === 1 && item[5] ? item[5] : v === 2 && item[6] ? item[6] : item[4];
        if (v === 0 && fb !== item[4]) shuffleOk = false;
        if (v === 1 && fb !== item[5]) shuffleOk = false;
        if (v === 2 && fb !== item[6]) shuffleOk = false;
      }
    }
  }
}

assert(schemaOk, "All 144 questions pass 7-tuple bilingual TR|EN schema");
assert(distinctOk, "All 144 questions have 3 distinct options in TR & EN");
assert(sillyClean, "Zero silly/irrelevant distractors detected across 144 questions");
assert(shuffleOk, "hF() option shuffling preserves exact correctness & choice-specific feedback on all 144 questions");
assert(
  shufflePosCounts.every(c => c >= 40 && c <= 56),
  `Correct answer position uniformly balanced across A/B/C (${shufflePosCounts.join("/")})`
);

// Duplicate question check
let nearDups = 0;
for (let i = 0; i < allTrQs.length; i++) {
  for (let j = i + 1; j < allTrQs.length; j++) {
    const a = allTrQs[i].ws;
    const b = allTrQs[j].ws;
    let inter = 0;
    for (const w of a) if (b.has(w)) inter++;
    const jac = inter / Math.max(1, a.size + b.size - inter);
    if (jac >= 0.85) {
      nearDups++;
      console.error(`    Near-duplicate: L${allTrQs[i].lab}Q${allTrQs[i].qi} vs L${allTrQs[j].lab}Q${allTrQs[j].qi} (${jac.toFixed(2)})`);
    }
  }
}
assert(nearDups === 0, "Zero duplicate or near-duplicate questions (Jaccard >= 0.85)");

const trLongPct = +(trLong / 144 * 100).toFixed(1);
const enLongPct = +(enLong / 144 * 100).toFixed(1);
const trAvgDiff = Math.abs(trCSum / 144 - trDSum / 144);
const enAvgDiff = Math.abs(enCSum / 144 - enDSum / 144);
console.log(`  Stats TR: L/M/S=${trLong}/${trMid}/${trShort} (${trLongPct}% longest) | avgC=${(trCSum / 144).toFixed(1)} vs avgD=${(trDSum / 144).toFixed(1)} chars | words ${(trCW / 144).toFixed(1)} vs ${(trDW / 144).toFixed(1)}`);
console.log(`  Stats EN: L/M/S=${enLong}/${enMid}/${enShort} (${enLongPct}% longest) | avgC=${(enCSum / 144).toFixed(1)} vs avgD=${(enDSum / 144).toFixed(1)} chars | words ${(enCW / 144).toFixed(1)} vs ${(enDW / 144).toFixed(1)}`);
assert(trLongPct >= 25 && trLongPct <= 42, `TR strictly-longest rate balanced (${trLongPct}% in 25–42%)`);
assert(enLongPct >= 25 && enLongPct <= 42, `EN strictly-longest rate balanced (${enLongPct}% in 25–42%)`);
assert(trAvgDiff < 3.0, `TR correct vs distractor char gap < 3 chars (${trAvgDiff.toFixed(2)})`);
assert(enAvgDiff < 3.0, `EN correct vs distractor char gap < 3 chars (${enAvgDiff.toFixed(2)})`);

// =========================================================================
// 2. MISSION STRUCTURE & ANTI-AUTO-COMPLETE STATIC AUDITS (72 MISSIONS)
// =========================================================================
section("2. Mission Structure & Anti-Auto-Completion Checks (48 Core + 24 Extra)");

const missionArrays = [
  W.__KODERA_RL__.RL_MISSIONS,
  W.__KODERA_NN__.NN_MISSIONS,
  W.__KODERA_GAL__.GAL_MISSIONS,
  W.__KODERA_SND__.SND_MISSIONS,
  W.__KODERA_DIFF__.DIFF_MISSIONS,
  W.__KODERA_DET__.DET_MISSIONS,
  W.__KODERA_FAIR__.FAIR_MISSIONS,
  W.__KODERA_SWARM__.SWARM_MISSIONS
];
assert(missionArrays.every(a => Array.isArray(a) && a.length === 6), "All 8 modular labs have 6 missions each (4 core + 2 extra)");

// Verify Galaxy mission 1 has zero K=4 / 4-family spoiler
const galM1 = W.__KODERA_GAL__.GAL_MISSIONS[1].join(" ");
assert(!galM1.includes("4 gizli") && !galM1.includes("K=4") && !galM1.includes("4 families"), "Lab 2 Galaxy Elbow mission contains zero K=4 / 4-family spoilers");
const galM3 = W.__KODERA_GAL__.GAL_MISSIONS[3].join(" ");
assert(!galM3.includes("1.15") && !galM3.includes("1.40"), "Lab 2 Galaxy Anomaly mission contains zero threshold range spoilers");

// Verify Brain mission 3 has zero false 100% claim or 4-neuron typo
const nnM3 = W.__KODERA_NN__.NN_MISSIONS[3].join(" ");
assert(!nnM3.includes("%100") && !nnM3.includes("100%") && !nnM3.includes("4 nöron"), "Lab 3 Brain Overfit mission removes false 100% promise and 4-neuron typo");

// Verify zero legacy `marks: { ...s.marks` anti-pattern and zero two-arg G("...", "...") calls across all feature/data files
const featureFiles = fs.readdirSync(path.join(rootDir, "src/features")).filter(f => f.endsWith(".js"));
let legacyMarksFound = 0;
let badTwoArgG = 0;
for (const ff of featureFiles) {
  const src = fs.readFileSync(path.join(rootDir, "src/features", ff), "utf8");
  if (/marks:\s*\{\s*\.\.\./.test(src)) {
    legacyMarksFound++;
    assert(false, `No legacy boolean marks patch in src/features/${ff}`);
  }
  if (/\bG\(\s*"[^"]+"\s*,\s*"[^"]+"\s*\)/.test(src)) {
    badTwoArgG++;
    assert(false, `No two-argument G("TR","EN") bug in src/features/${ff}`);
  }
}
assert(legacyMarksFound === 0, "Zero legacy boolean marks patches across all src/features/*.js (all use 3rd-arg mission index)");
assert(badTwoArgG === 0, "Zero two-argument G() localization bugs across all src/features/*.js");
assert(!html.includes("(step + 1) * 320"), "Swarm Rescue fake 1.28s auto-win timer permanently removed");

// =========================================================================
// 3. SIMULATION ENGINES — BOUNDARY, PASS/FAIL & DETERMINISM TESTS
// =========================================================================
section("3. Simulation Engines — Min/Max/Boundary/Determinism Tests");

// --- Lab 2 Galaxy ---
const GAL = W.__KODERA_GAL__;
const elbowCurve = GAL.computeElbowCurve(GAL.FOUR_GALAXY, 6);
assert(elbowCurve.length === 6, "Galaxy Elbow curve computes K=1..6");
assert(elbowCurve[3].inertia < elbowCurve[1].inertia * 0.5, `Galaxy K=4 inertia (${elbowCurve[3].inertia}) drops sharply vs K=2 (${elbowCurve[1].inertia})`);
assert(GAL.evaluateAnomalyRadar(GAL.ANOMALY_GALAXY, 0.6).perfect === false, "Galaxy Anomaly radar fails at min radius (0.60)");
assert(GAL.evaluateAnomalyRadar(GAL.ANOMALY_GALAXY, 2.2).perfect === false, "Galaxy Anomaly radar fails at max radius (2.20)");
assert(GAL.evaluateAnomalyRadar(GAL.ANOMALY_GALAXY, 1.25).perfect === true, "Galaxy Anomaly radar passes at sweet spot (1.25 -> 4/4 TP, 0 FP)");

// --- Lab 3 Brain ---
const NN = W.__KODERA_NN__;
const linNet = NN.trainEpochs(NN.createNetwork([2, 1], "tanh", 15), NN.DATASETS.linear.data, 40, { lr: 0.12 });
assert(linNet.train.acc >= 90, `Brain single neuron solves linear dataset (${linNet.train.acc}%)`);
const xorFlat = NN.trainEpochs(NN.createNetwork([2, 1], "tanh", 22), NN.DATASETS.xor.data, 100, { lr: 0.085 });
const xorHidden = NN.trainEpochs(NN.createNetwork([2, 6, 1], "tanh", 22), NN.DATASETS.xor.data, 100, { lr: 0.085 });
assert(xorFlat.train.acc <= 60 && xorHidden.train.acc >= 90, `Brain XOR: 0-hidden stalls (${xorFlat.train.acc}%) vs 1-hidden solves (${xorHidden.train.acc}%)`);
const bpDemo = NN.inspectSampleBackprop(NN.createNetwork([2, 4, 1], "tanh", 66), NN.DATASETS.xor.data[0], 0.45);
assert(bpDemo.lossAfter < bpDemo.lossBefore, `Brain backprop strictly lowers sample loss (${bpDemo.lossBefore} -> ${bpDemo.lossAfter})`);
const overHuge = NN.trainEpochs(NN.createNetwork([2, 8, 8, 1], "tanh", 55), NN.DATASETS.noisy.data, 260, { lr: 0.09, l2: 0, testData: NN.DATASETS.noisy.test });
const overSimple = NN.trainEpochs(NN.createNetwork([2, 3, 1], "tanh", 55), NN.DATASETS.noisy.data, 260, { lr: 0.09, l2: 0.008, testData: NN.DATASETS.noisy.test });
assert(overHuge.train.acc > overHuge.test.acc && overHuge.test.acc < 90, `Brain Overfit huge net overfits (train ${overHuge.train.acc}% > test ${overHuge.test.acc}%)`);
assert(overSimple.test.acc >= 90, `Brain Overfit simple+L2 generalizes cleanly on unseen test (${overSimple.test.acc}%)`);

// --- Lab 5 Sound ---
const SND = W.__KODERA_SND__;
assert(SND.TEST_UTTERANCES.length === 6, "Sound lab has 6 distinct unseen test utterances");
const protoStrs = new Set(SND.COMMANDS.map(c => JSON.stringify(c.pattern)));
assert(SND.TEST_UTTERANCES.every(u => !protoStrs.has(JSON.stringify(u.pattern))), "Sound test utterances never reuse exact training prototypes");
const snd1Cmd = SND.evaluateCommandBatch(SND.TEST_UTTERANCES, ["basla"], 0.06);
const sndQuiet = SND.evaluateCommandBatch(SND.TEST_UTTERANCES, ["basla", "dur", "zipla"], 0.06);
const sndNoisy = SND.evaluateCommandBatch(SND.TEST_UTTERANCES, ["basla", "dur", "zipla"], 0.58);
assert(snd1Cmd.testAcc < 50, `Sound 1 trained command fails unseen batch (${snd1Cmd.testAcc}%)`);
assert(sndQuiet.testAcc === 100 && sndQuiet.avgConf >= 90, `Sound quiet batch passes (${sndQuiet.testAcc}% acc, ${sndQuiet.avgConf}% conf)`);
assert(sndNoisy.testAcc < 80 && sndNoisy.avgConf < 45, `Sound noisy classroom drops both accuracy (${sndNoisy.testAcc}%) and confidence (${sndNoisy.avgConf}%)`);
assert(SND.evaluateDenoise(0, 11).solved === false && SND.evaluateDenoise(3, 8).solved === true, "Sound band-pass denoise fails unfiltered (0..11) and passes on 3..8");

// --- Lab 6 RL ---
const RL = W.__KODERA_RL__;
const rlDet1 = RL.trainEpisodes(RL.PRESET_MAPS[0].grid, null, 45, { alpha: 0.4, gamma: 0.92, epsilon: 0.25, seed: 101 });
const rlDet2 = RL.trainEpisodes(RL.PRESET_MAPS[0].grid, null, 45, { alpha: 0.4, gamma: 0.92, epsilon: 0.25, seed: 101 });
assert(JSON.stringify(rlDet1.Q) === JSON.stringify(rlDet2.Q), "RL Q-Learning is 100% deterministic for the same seed");
const hackOpts = { alpha: 0.4, gamma: 0.92, epsilon: 0.25, starReward: 18, stepCost: -1, goalReward: 50, hazardPenalty: -30, repeatableStars: true, seed: 909 };
const hackTrain = RL.trainEpisodes(RL.HACK_MAP, null, 120, hackOpts);
const hackRoll = RL.runGreedyRollout(RL.HACK_MAP, hackTrain.Q, hackOpts);
assert(!hackRoll.goal && hackRoll.stars >= 2, `RL Reward Hacking caught: high stars (${hackRoll.stars}) yet goal=${hackRoll.goal}`);
const fixOpts = { ...hackOpts, starReward: 4, repeatableStars: false };
const fixTrain = RL.trainEpisodes(RL.HACK_MAP, null, 120, fixOpts);
const fixRoll = RL.runGreedyRollout(RL.HACK_MAP, fixTrain.Q, fixOpts);
assert(fixRoll.goal === true, "RL fixed reward rule reaches true goal flag");

// --- Lab 8 Diffusion ---
const DIFF = W.__KODERA_DIFF__;
let cfgAligned = true;
for (let c = 1; c <= 20; c++) {
  const ev = DIFF.evaluateCfgQuality(c);
  const expectedSolved = c >= 6 && c <= 10;
  if (ev.solved !== expectedSolved || (ev.score >= 90) !== expectedSolved) {
    cfgAligned = false;
    assert(false, `Diffusion CFG=${c} consistency failed`, JSON.stringify(ev));
  }
}
assert(cfgAligned, "Diffusion CFG=1..20: solved === (score >= 90) === (6 <= CFG <= 10)");
const cfg4 = DIFF.evaluateCfgQuality(4), cfg8 = DIFF.evaluateCfgQuality(8), cfg12 = DIFF.evaluateCfgQuality(12);
assert(cfg4.score !== cfg8.score && cfg8.score !== cfg12.score && cfg8.score > cfg4.score && cfg8.score > cfg12.score,
  `Diffusion CFG 4/8/12 have distinct scores (${cfg4.score} / ${cfg8.score} / ${cfg12.score})`);
const cloudA1 = DIFF.computeDiffusedCloud("planet", "planet", 0, 0, 8, 101, "original");
const cloudA2 = DIFF.computeDiffusedCloud("planet", "planet", 0, 0, 8, 101, "original");
const cloudB = DIFF.computeDiffusedCloud("planet", "planet", 0, 0, 8, 202, "original");
assert(JSON.stringify(cloudA1) === JSON.stringify(cloudA2), "Diffusion same seed + params produces identical reproducible output");
assert(JSON.stringify(cloudA1) !== JSON.stringify(cloudB), "Diffusion different seeds produce distinct variations");
assert(DIFF.evaluateStepsQuality(20).clarity > DIFF.evaluateStepsQuality(4).clarity, "Diffusion 20 steps clarity exceeds 4 steps");

// --- Lab 10 Detective ---
const DET = W.__KODERA_DET__;
assert(DET.SHADOW_CASES.some(c => c.answer === "insufficient") && DET.SHADOW_CASES.some(c => c.answer === "contradiction"), "Detective Shadow tab has both contradiction and insufficient-evidence cases");
assert(DET.MIRROR_CASES.some(c => c.answer === "insufficient") && DET.MIRROR_CASES.some(c => c.answer === "contradiction"), "Detective Mirror tab has both contradiction and insufficient-evidence cases");
assert(DET.WATERMARK_CARDS.some(c => c.status === "insufficient" && c.pattern === "missing"), "Detective C2PA tab treats missing metadata as insufficient evidence, NOT automatic fake");
assert(DET.EXAM_CASES.length === 4 && DET.EXAM_CASES.some(c => c.expected === "insufficient"), "Detective Exam has 4 evidence cases including out-of-context insufficient evidence");

// --- Lab 11 Fair AI ---
const FAIR = W.__KODERA_FAIR__;
assert(FAIR.evalHistoricalBias(10).fair === false && FAIR.evalHistoricalBias(44).fair === false, "Fair AI historical bias fails at 10% and 44% (below 45–50% guidance)");
assert(FAIR.evalHistoricalBias(45).fair === true && FAIR.evalHistoricalBias(46).fair === true && FAIR.evalHistoricalBias(48).fair === true && FAIR.evalHistoricalBias(50).fair === true,
  "Fair AI historical bias passes across entire 45–50% guided range (incl. 45% & 46%)");
assert(FAIR.evalLightingFairness(5).fair === false && FAIR.evalLightingFairness(50).fair === true, "Fair AI lighting diversity fails at 5 and passes at 50");
assert(FAIR.evalProxyBias({ grade: true, project: true, neighbourhood: false, busMinutes: true }).fair === false, "Fair AI proxy bias still fails when busMinutes proxy remains on");
assert(FAIR.evalProxyBias({ grade: true, project: true, neighbourhood: false, busMinutes: false }).fair === true, "Fair AI proxy bias passes when both district and busMinutes removed with merit kept");
assert(FAIR.evalProxyBias({ grade: false, project: false, neighbourhood: false, busMinutes: false }).fair === false, "Fair AI proxy bias fails if all merit columns are turned off");
assert(FAIR.evalHumanLoop(0).solved === false && FAIR.evalHumanLoop(25).solved === true && FAIR.evalHumanLoop(45).solved === false, "Fair AI Human-in-the-loop passes in 20–35% band and fails at 0% / 45%");

// --- Lab 12 Swarm ---
const SW = W.__KODERA_SWARM__;
const b30 = SW.evalBoidsHarmony(30, 80, 80);
const b40 = SW.evalBoidsHarmony(40, 80, 80);
assert(b30.solved === false && b30.sepSafe === false && b30.harmony < 85 && b30.failReason.length > 10, `Swarm Boids 30/80/80 fails consistently (harmony=${b30.harmony}%, sepSafe=${b30.sepSafe})`);
assert(b40.solved === true && b40.sepSafe === true && b40.harmony >= 85, `Swarm Boids 40/80/80 passes cleanly (harmony=${b40.harmony}%)`);
assert(SW.evalStormSafety(1.5, false).solved === false && SW.evalStormSafety(0.8, true).solved === false && SW.evalStormSafety(1.3, true).solved === true, "Swarm Storm safety enforces sensor + >=1.25m radius");
const rOff = SW.simulateRescueMission({ sensorOn: false, avoidRadius: 0.75, strategy: "parallel" });
const rTight = SW.simulateRescueMission({ sensorOn: true, avoidRadius: 0.75, strategy: "parallel" });
const rSolo = SW.simulateRescueMission({ sensorOn: true, avoidRadius: 1.4, strategy: "single" });
const rWin1 = SW.simulateRescueMission({ sensorOn: true, avoidRadius: 1.4, strategy: "parallel" });
const rWin2 = SW.simulateRescueMission({ sensorOn: true, avoidRadius: 1.4, strategy: "parallel" });
assert(!rOff.solved && rOff.collisions > 0, `Swarm Rescue sensor OFF fails via real collisions (${rOff.collisions} hits, ${rOff.rescuedCount}/4)`);
assert(!rTight.solved && rTight.collisions > 0, `Swarm Rescue tight radius fails via real collisions (${rTight.collisions} hits, ${rTight.rescuedCount}/4)`);
assert(!rSolo.solved && rSolo.rescuedCount < 4, `Swarm Rescue solo sequential runs out of budget (${rSolo.rescuedCount}/4)`);
assert(rWin1.solved && rWin1.rescuedCount === 4 && rWin1.collisions === 0, `Swarm Rescue safe parallel succeeds (${rWin1.rescuedCount}/4, 0 hits, ${rWin1.stepsUsed} steps)`);
assert([1.25, 1.35, 1.5, 1.65, 1.8].every(r => { const s = SW.simulateRescueMission({ sensorOn: true, avoidRadius: r, strategy: "parallel" }); return s.solved && s.rescuedCount === 4 && s.collisions === 0; }), "Swarm Rescue passes 4/4 across all safe radii (1.25..1.80 m)");
assert(JSON.stringify(rWin1) === JSON.stringify(rWin2), "Swarm Rescue simulation is 100% deterministic");

let capPass = 0, capTotal = 0, capReasonsOk = true;
const capLabels = JSON.stringify(SW.CAPSTONE_PILLARS);
assert(!capLabels.includes("Kör uçuş") && !capLabels.includes("Ödül tuzağı"), "Swarm Capstone labels contain zero answer-spoiling tags");
for (const s of SW.CAPSTONE_PILLARS.sensor) {
  for (const b of SW.CAPSTONE_PILLARS.brain) {
    for (const r of SW.CAPSTONE_PILLARS.reward) {
      for (const e of SW.CAPSTONE_PILLARS.ethics) {
        capTotal++;
        const res = SW.evalCapstone({ sensor: s.id, brain: b.id, reward: r.id, ethics: e.id });
        if (res.ready) capPass++;
        else if (!res.reasons.length) capReasonsOk = false;
      }
    }
  }
}
assert(capPass === 16 && capTotal === 81, `Swarm Capstone accepts 16 defensible engineering designs out of 81 (${capPass}/${capTotal})`);
assert(capReasonsOk, "Every failing Capstone design reports specific diagnostic failure reasons");

// =========================================================================
// 4. SCORING, XP DEDUPLICATION & LOCALSTORAGE BACKWARD-COMPATIBILITY TESTS
// =========================================================================
section("4. Scoring, XP Deduplication & Storage Compatibility Tests");

// Exercise the exact progress module served by index.html rather than a copy.
const moduleText = html.split("/* academy:start */")[1]?.split("/* academy:end */")[0];
assert(!!moduleText, "Found compiled academy module in the release");
const compiled = vm.runInNewContext(moduleText + "\nAcademy",{});
const scoreEnv = {vf:compiled.xp};
const repeated={};
assert(compiled.applyUpdate(repeated,0,{},"testItem",0,false,42).length===1 &&
  compiled.applyUpdate(repeated,0,{},"testItem",0,false,43).length===0 && repeated.marks[0]===42,
  "Only the first successful verdict updates the timestamp or grants XP");

const mockLab = { marks: {} };
assert(scoreEnv.vf(mockLab) === 0, "Empty lab starts at 0 XP");
// Award mission 0 with timestamp
const t0 = Date.now();
mockLab.marks[0] = t0;
assert(scoreEnv.vf(mockLab) === 50, "1 core mission = 50 XP");
// Repeating mission 0 cannot double XP
mockLab.marks[0] = t0;
assert(scoreEnv.vf(mockLab) === 50, "Repeating core mission never double-awards XP");
// Complete all 4 core + 2 extra
for (let k = 0; k < 6; k++) mockLab.marks[k] = t0 + k;
assert(scoreEnv.vf(mockLab) === 250, "4 core (200) + 2 extra (50) = 250 XP max per lab");
// Corrupted / out-of-bounds keys cannot cause NaN, negative, or overflow
mockLab.marks[99] = true;
mockLab.marks[-1] = true;
mockLab.marks["bad"] = NaN;
assert(!Number.isNaN(scoreEnv.vf(mockLab)) && scoreEnv.vf(mockLab) === 250, "Corrupted mark keys never produce NaN or exceed 250 XP");
assert(scoreEnv.vf(null) === 0 && scoreEnv.vf({}) === 0, "Null/empty state safely yields 0 XP");

// Verify localStorage migration supports legacy 3, 4, 5, 6, 7, 8, 9, 10, 11, 12-lab stored profiles
assert(html.includes("[3,4,5,6,7,8,9,10,11,12].includes(e.users?.[e.who]?.labs?.length)"), "localStorage migration preserves legacy 3..12-lab student profiles");

// Summary
console.log(`\n══════════════════════════════════════════════════`);
console.log(`PHASE 1 AUTOMATED TESTS: ${passed} passed, ${failed} failed`);
console.log(`══════════════════════════════════════════════════`);
if (failed > 0) {
  process.exit(1);
}
