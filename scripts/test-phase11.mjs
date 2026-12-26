#!/usr/bin/env node
/**
 * Kodera AI Lab — Phase 11 Automated Test Suite
 *
 * Verifies:
 *   1. All 144 questions map cleanly to Bloom skills, exact Phase 5 outcomes, and true linked missions
 *   2. Diagnostic 4-outcome scan, outcome-focused 3-item check, and interleaved 12-item full check
 *   3. Confidence calibration quadrants, choice-specific distractor feedback, and round summaries
 *   4. Empty-safe Bloom profiles, calibration stats, learner-isolated exit tickets, and class distractor radar
 *   5. End-to-end interactive K11Quiz flow, remediation jump, k6Validate schema safety, and Student/Teacher cards (TR & EN)
 */

import fs from "node:fs";
import vm from "node:vm";
import assert from "node:assert/strict";
import { webcrypto } from "node:crypto";

const read = f => fs.readFileSync(new URL("../" + f, import.meta.url), "utf8");
const html = read("index.html");
const code = html.slice(html.indexOf("<script>") + 8, html.lastIndexOf("</script>"));
// Use a fresh page and storage for each launch. The cold start must not
// initialize a second Three.js instance or prefill the teaching dashboard.
function createRun() {
  const memory = new Map();

  const env = {
    console, crypto: webcrypto, URL, URLSearchParams, TextEncoder, TextDecoder,
    setTimeout, clearTimeout, setInterval, clearInterval, performance,
    location: { hash: "", search: "", href: "https://example.org/" },
    navigator: { userAgent: "test", language: "tr-TR" },
    HTMLElement: class {}, MutationObserver: class { observe() {} }, addEventListener() {},
    document: {
      querySelectorAll: () => [],
      addEventListener() {},
      documentElement: {},
      createElement: () => ({
        style: {}, setAttribute() {}, toDataURL: () => "",
        getContext: () => new Proxy(
          { getImageData: () => ({ data: new Uint8Array(400) }), createLinearGradient: () => ({ addColorStop() {} }) },
          { get: (obj, k) => obj[k] ?? (() => {}) }
        )
      })
    },
    localStorage: {
      getItem: k => memory.get(k) ?? null,
      setItem: (k, v) => memory.set(k, String(v)),
      removeItem: k => memory.delete(k)
    },
    assert
  };
  env.window = env;
  env.self = env;

  return source => {
    try {
      vm.runInNewContext(source, env, { timeout: 15000 });
    } catch (e) {
      console.error(e.stack.split("\n").map(x => x.slice(0, 160)).join("\n"));
      process.exit(1);
    }
  };
}

// Regression test: Phase 11 outcomes, 4-outcome mini-map & diagnostic scan MUST work on cold start
// BEFORE deferred samples/learning.js or samples/teaching.js is loaded!
const coldStart = createRun();
coldStart(code.slice(0, code.lastIndexOf("var cB=pm.createRoot")) + `
{
  assert.equal(window.__KODERA_P5_OUTCOME_MAP__, undefined, "Cold start has no deferred pack yet");
  for (let lab = 0; lab < 12; lab++) {
    const oList = k11OutcomeList(lab);
    assert.equal(oList.length, 4, "Cold-start 4 outcomes available for lab " + lab);
    const diag = k11BuildDiagnosticItems(lab, { attempts: {} });
    assert.equal(diag.length, 4);
    assert.equal(new Set(diag.map(qi => k11QuestionMeta(lab, qi).outcomeId)).size, 4, "Cold-start scan covers 4 distinct outcomes in lab " + lab);
    for (const o of oList) {
      assert.equal(o.text.split("|").length, 2, "Cold-start bilingual outcome text " + o.id);
      assert.ok(G(o.text, 0).length >= 15 && G(o.text, 1).length >= 15);
    }
  }
  console.log("OK · Cold-start regression check: all 48 outcomes & 4-outcome diagnostic scans work before deferred pack loads");
}
})();`);

const run = createRun();
run(read("samples/teaching.js"));
run(code.slice(0, code.lastIndexOf("var cB=pm.createRoot")) + `
{
  const noop = () => {};
  const init = v => typeof v === "function" ? v() : v;

  // =========================================================================
  // 1. 144-QUESTION COGNITIVE TAXONOMY & EXACT OUTCOME-TO-MISSION MAPPING
  // =========================================================================
  const skillCounts = Object.fromEntries(k11Skills.map(s => [s.id, 0]));
  for (const s of k11Skills) {
    for (const field of [s.label, s.bloom, s.tip]) {
      const p = field.split("|");
      assert.equal(p.length, 2, "Single-pipe TR|EN in k11Skills: " + field);
      assert.ok(p[0].trim() && p[1].trim());
    }
  }
  for (const str of [...k11Modes, ...k11ConfLevels.map(c => c.label), ...k11SelfItems.map(i => i.text), ...k11SelfLevels.map(l => l.label)]) {
    const p = str.split("|");
    assert.equal(p.length, 2, "Single-pipe TR|EN: " + str);
    assert.ok(p[0].trim() && p[1].trim());
  }

  for (let lab = 0; lab < 12; lab++) {
    const oList = window.__KODERA_P5_OUTCOME_MAP__[lab];
    for (let qi = 0; qi < 12; qi++) {
      const meta = k11QuestionMeta(lab, qi);
      skillCounts[meta.skill]++;
      const oDef = oList.find(o => o.qIdx.includes(qi));
      assert.equal(meta.outcomeId, oDef.id, "Exact outcome match L" + lab + " Q" + qi);
      assert.ok(oDef.marks.includes(meta.missionIdx), "Mission belongs to outcome marks L" + lab + " Q" + qi);
      assert.ok(meta.missionTitle.split("|").length === 2, "Bilingual mission title");
      const qTuple = uF[lab][qi];
      assert.equal(k11ChoiceFeedback(qTuple, 0), qTuple[4]);
      assert.equal(k11ChoiceFeedback(qTuple, 1), qTuple[5]);
      assert.equal(k11ChoiceFeedback(qTuple, 2), qTuple[6]);
    }
  }
  assert.deepEqual(skillCounts, { concept: 24, cause: 36, interpret: 36, scenario: 24, error: 12, transfer: 12 });
  // Regression check: previously broken qi % 6 links now map to true outcome missions!
  assert.equal(k11QuestionMeta(0, 5).outcomeId, "L0-O2");
  assert.ok([1, 2].includes(k11QuestionMeta(0, 5).missionIdx), "Lab 0 Q5 links to imbalance mission (not M6)");
  assert.equal(k11QuestionMeta(0, 6).outcomeId, "L0-O4");
  assert.equal(k11QuestionMeta(0, 6).missionIdx, 5, "Lab 0 Q6 links to L0-O4 mission 5 (not M1)");
  console.log("OK · 144 questions mapped across 6 Bloom skills, 48 outcomes, choice feedback & true linked missions");

  // =========================================================================
  // 2. DIAGNOSTIC SCAN, OUTCOME FOCUS & FULL CHECK GENERATORS
  // =========================================================================
  for (let lab = 0; lab < 12; lab++) {
    const emptyLab = { attempts: {} };
    const diag = k11BuildDiagnosticItems(lab, emptyLab);
    assert.equal(diag.length, 4, "Diagnostic scan has 4 items");
    const diagOutcomes = new Set(diag.map(qi => k11QuestionMeta(lab, qi).outcomeId));
    assert.equal(diagOutcomes.size, 4, "Diagnostic scan covers all 4 distinct outcomes in lab " + lab);

    // Priority check: missed item prioritized over mastered item within same outcome
    const o0 = window.__KODERA_P5_OUTCOME_MAP__[lab][0];
    const seeded = {
      attempts: {
        [o0.qIdx[0]]: { first: 0, last: 0, n: 1 },
        [o0.qIdx[1]]: { first: 1, last: 1, n: 1 },
        [o0.qIdx[2]]: { first: 0, last: 0, n: 2 }
      }
    };
    const diagMissed = k11BuildDiagnosticItems(lab, seeded);
    assert.equal(diagMissed[0], o0.qIdx[1], "Diagnostic scan prioritizes missed item when all 3 are attempted");

    // Outcome focus returns exact 3 items for each outcome
    for (const o of window.__KODERA_P5_OUTCOME_MAP__[lab]) {
      assert.deepEqual(k11BuildOutcomeItems(lab, o.id), o.qIdx);
    }

    // Interleaved 12-item full check covers all 12 items and samples all 4 outcomes in first 4 items
    const full = k11BuildFullCheckItems(lab);
    assert.equal(full.length, 12);
    assert.equal(new Set(full).size, 12);
    assert.equal(new Set(full.slice(0, 4).map(qi => k11QuestionMeta(lab, qi).outcomeId)).size, 4);
  }
  console.log("OK · Diagnostic 4-outcome scan, 48 outcome-focus pools & interleaved 12-item full checks verified");

  // =========================================================================
  // 3. CONFIDENCE CALIBRATION, BLOOM PROFILE, EXIT TICKETS & CLASS RADAR
  // =========================================================================
  assert.equal(k11CalibClassify(0, true), null);
  assert.equal(k11CalibClassify(3, true).kind, "solid");
  assert.equal(k11CalibClassify(2, true).kind, "solid");
  assert.equal(k11CalibClassify(1, true).kind, "lucky");
  assert.equal(k11CalibClassify(3, false).kind, "overconf");
  assert.equal(k11CalibClassify(2, false).kind, "aware");
  assert.equal(k11CalibClassify(1, false).kind, "aware");

  // Empty student -> strictly null / unassessed (zero fake metrics!)
  const blank = vu("7A");
  const blankBloom = k11ComputeBloomProfile(blank);
  assert.equal(blankBloom.assessedCount, 0);
  assert.ok(blankBloom.items.every(it => it.pct === null && it.status === "unassessed"));
  const blankCal = k11ComputeCalibration(blank);
  assert.equal(blankCal.rated, 0);
  assert.equal(blankCal.calibratedPct, null);

  // Populated student with mixed attempts & confidences
  const stuA = vu("7A");
  stuA.labs[0].attempts[0] = { first: 0, last: 0, n: 1, ts: Date.now(), lastConf: 3 }; // concept: solid
  stuA.labs[0].attempts[1] = { first: 0, last: 0, n: 1, ts: Date.now(), lastConf: 1 }; // concept: lucky
  stuA.labs[0].attempts[5] = { first: 1, last: 1, n: 1, ts: Date.now(), lastConf: 3 }; // interpret: overconf
  stuA.labs[0].attempts[10] = { first: 2, last: 2, n: 1, ts: Date.now(), lastConf: 1 }; // error: aware
  const bloomA = k11ComputeBloomProfile(stuA);
  assert.equal(bloomA.items.find(x => x.id === "concept").pct, 100);
  assert.equal(bloomA.items.find(x => x.id === "interpret").pct, 0);
  assert.equal(bloomA.items.find(x => x.id === "error").pct, 0);
  assert.equal(bloomA.items.find(x => x.id === "transfer").pct, null);
  assert.equal(bloomA.strongest.id, "concept");
  assert.ok(["interpret", "error"].includes(bloomA.weakest.id));

  const calA = k11ComputeCalibration(stuA);
  assert.equal(calA.rated, 4);
  assert.equal(calA.solid, 1);
  assert.equal(calA.lucky, 1);
  assert.equal(calA.overconf, 1);
  assert.equal(calA.aware, 1);
  assert.equal(calA.calibratedPct, 50);
  assert.equal(calA.overconfPct, 25);

  // Learner-isolated Exit Ticket storage + zero XP impact
  const xpBefore = vf(stuA.labs[0]);
  assert.equal(k11WriteSelfCheck("Deniz", "device", 0, { explain: 3, evidence: 2, limits: 2 }).ok, true);
  assert.equal(k11WriteSelfCheck("Ece", "device", 0, { explain: 1 }).ok, true);
  assert.equal(k11ReadSelfCheck("Deniz", "device", 0).explain, 3);
  assert.equal(k11ReadSelfCheck("Ece", "device", 0).explain, 1);
  assert.equal(k11ReadSelfCheck("Deniz", "school", 0).explain, 0, "Mode isolation device vs school");
  assert.equal(k11CountSelfChecks("Deniz", "device").doneLabs, 1);
  assert.equal(k11CountSelfChecks("Ece", "device").doneLabs, 0);
  assert.equal(vf(stuA.labs[0]), xpBefore, "Exit tickets never alter XP");

  // Class distractor misconception radar
  const stuB = vu("7A");
  stuB.labs[0].attempts[5] = { first: 1, last: 1, n: 1, ts: Date.now(), lastConf: 3 };
  const cls = k11ComputeClassAssessment([["Deniz", stuA], ["Ece", stuB]]);
  assert.equal(cls.studentCount, 2);
  assert.equal(cls.topDistractors[0].key, "0:5:1", "Most frequent specific distractor ranked first");
  assert.equal(cls.topDistractors[0].count, 2);
  assert.equal(cls.topDistractors[0].unresolved, 2);
  assert.equal(cls.topDistractors[0].explanation, uF[0][5][5]);
  assert.equal(cls.calib.overconf, 2);
  console.log("OK · Confidence calibration, empty-safe Bloom profiles, isolated exit tickets & class distractor radar verified");

  // =========================================================================
  // 4. END-TO-END INTERACTIVE K11Quiz + STUDENT/TEACHER CARD SMOKE TESTS
  // =========================================================================
  const beforeX = x;
  let ctxVal;
  const plain = node => {
    if (node == null || typeof node === "boolean") return "";
    if (Array.isArray(node)) return node.map(plain).join(" ");
    if (typeof node !== "object") return String(node);
    if (node.type === fd.Provider) ctxVal = node.props.value;
    if (typeof node.type === "function" && !node.type.prototype?.isReactComponent) return plain(node.type(node.props));
    return plain(node.props?.children);
  };
  const parts = (node, fn) => {
    if (!node || typeof node !== "object") return [];
    if (Array.isArray(node)) return node.flatMap(n => parts(n, fn));
    if (node.type === fd.Provider) ctxVal = node.props.value;
    if (typeof node.type === "function" && !node.type.prototype?.isReactComponent) return parts(node.type(node.props), fn);
    return [...(fn(node) ? [node] : []), ...parts(node.props?.children, fn)];
  };

  function mountStateful(Component, getProps) {
    let slot = 0, refSlot = 0;
    const states = [], refs = [];
    x = Object.assign({}, beforeX, {
      useState: v => {
        const k = slot++;
        if (!(k in states)) states[k] = init(v);
        return [states[k], ch => { states[k] = typeof ch === "function" ? ch(states[k]) : ch; }];
      },
      useRef: v => {
        const k = refSlot++;
        if (!(k in refs)) refs[k] = { current: v };
        return refs[k];
      },
      useEffect: noop, useLayoutEffect: noop, useMemo: fn => fn(), useCallback: fn => fn,
      useContext: () => ctxVal, useId: () => "p11-id"
    });
    return {
      draw() { slot = 0; refSlot = 0; return Component(getProps()); },
      unmount() { x = beforeX; }
    };
  }

  for (const lang of [0, 1]) {
    U.settings.lang = lang;
    const person = vu("7A");
    const labState = person.labs[0];
    let jumpedMission = null, closed = false;
    const u = patch => Object.assign(labState, patch);
    ctxVal = { s: labState, u, idx: 0, level: 1, notify: noop };

    const app = mountStateful(K11Quiz, () => ({ close: () => { closed = true; }, select: m => { jumpedMission = m; } }));
    let tree = app.draw();
    assert.ok(plain(tree).includes(G(k11Modes[3])), "Launcher shows Outcome Scan");
    const oCards = parts(tree, el => el.type === "button" && el.props?.["data-outcome"]);
    assert.equal(oCards.length, 4, "Launcher shows 4 outcome cards");
    assert.deepEqual(oCards.map(el => el.props["data-outcome"]), ["L0-O1", "L0-O2", "L0-O3", "L0-O4"]);
    assert.ok(!/L\d+-O\d+/.test(plain(tree)), "Student quiz launcher hides raw outcome codes");

    // Start 4-question Diagnostic Scan
    const diagBtn = parts(tree, el => el.type === "button" && plain(el).includes(G(k11Modes[3])))[0];
    assert.ok(diagBtn);
    diagBtn.props.onClick();
    assert.equal(labState.round.items.length, 4);

    // Q1: click "Very sure" confidence, then pick a wrong distractor -> verify choice-specific feedback & overconfident alert
    tree = app.draw();
    const verySureBtn = parts(tree, el => el.type === "button" && plain(el) === G(k11ConfLevels[2].label))[0];
    assert.ok(verySureBtn);
    verySureBtn.props.onClick();
    tree = app.draw();
    const q1Idx = labState.round.items[0];
    const wrongText = G(uF[0][q1Idx][2]); // distractor 1
    const optBtn = parts(tree, el => el.type === "button" && plain(el).includes(wrongText))[0];
    assert.ok(optBtn);
    optBtn.props.onClick();

    tree = app.draw();
    const fbTxt = plain(tree);
    assert.ok(fbTxt.includes(G(uF[0][q1Idx][5])), "Choice-specific distractor feedback shown");
    assert.ok(fbTxt.includes(G("Aşırı güvenli yanılgı|Overconfident misconception")), "Overconfident calibration alert shown");

    // Advance & answer remaining 3 questions correctly
    for (let step = 0; step < 4; step++) {
      const nextBtn = parts(app.draw(), el => el.type === "button" && (plain(el).includes(G("Sonraki soru|Next question")) || plain(el).includes(G("Sonucu gör|See results"))))[0];
      assert.ok(nextBtn);
      nextBtn.props.onClick();
      if (step < 3) {
        const qi = labState.round.items[labState.round.at];
        const corText = G(uF[0][qi][1]);
        const cBtn = parts(app.draw(), el => el.type === "button" && plain(el).includes(corText))[0];
        assert.ok(cBtn);
        cBtn.props.onClick();
      }
    }

    // Diagnostic review screen: outcome breakdown, calibration pills, specific distractor reason, and clickable mission jump!
    tree = app.draw();
    const revTxt = plain(tree);
    assert.ok(revTxt.includes(G("Bu turdaki kazanım sonuçların|Outcome breakdown for this round")));
    assert.ok(revTxt.includes(G("Eminlik kalibrasyonu|Confidence calibration")));
    assert.ok(revTxt.includes(G(uF[0][q1Idx][5])), "Review accordion displays choice-specific misconception feedback");
    assert.equal(vf(labState), 0, "Quizzes never inflate mission XP");

    // Click remediation jump button -> jumps to exact linked mission & closes modal
    const jumpBtn = parts(tree, el => el.type === "button" && plain(el).includes(G("Görevi tekrarla|Revisit mission")))[0];
    assert.ok(jumpBtn);
    jumpBtn.props.onClick();
    assert.equal(jumpedMission, k11QuestionMeta(0, q1Idx).missionIdx);
    assert.equal(closed, true);
    app.unmount();

    // Schema safety check: attempts with lastConf & rounds with confs pass k6Validate!
    const snapshotU = JSON.parse(JSON.stringify(U));
    snapshotU.users[snapshotU.who].labs[0] = labState;
    assert.ok(k6Validate(snapshotU), "k6Validate accepts Phase 11 attempt/round fields");

    // Student & Teacher insight cards render cleanly with zero pipe leaks
    const stuCard = mountStateful(K11StudentAssessmentCard, () => ({ user: stuA, who: "Deniz", mode: "device", labFilter: "all" }));
    const stuTxt = plain(stuCard.draw());
    assert.ok(stuTxt.includes(G("Bloom Bilişsel Beceri Dağılımı|Bloom Cognitive Skill Breakdown")));
    assert.ok(!stuTxt.includes("|"), "No raw pipe leak in Student Assessment Card");
    stuCard.unmount();

    const teaCard = mountStateful(K11TeacherAssessmentCard, () => ({ rows: [["Deniz", stuA], ["Ece", stuB]], labFilter: "all", studentFilter: "all", rangeFilter: "all" }));
    const teaTxt = plain(teaCard.draw());
    assert.ok(teaTxt.includes(G("Sınıfın Bloom Beceri Profili ve Çeldirici Radarı|Class Bloom Skill Profile & Distractor Radar")));
    assert.ok(teaTxt.includes(G(uF[0][5][2])), "Teacher distractor radar surfaces exact wrong option");
    assert.ok(!teaTxt.includes("|"), "No raw pipe leak in Teacher Assessment Card");
    teaCard.unmount();
  }
  U.settings.lang = 0;
  console.log("OK · End-to-end K11Quiz (diagnostic scan, calibration, remediation jump), k6Validate & Student/Teacher cards verified (TR & EN)");
}
})();`);

console.log("\n══════════════════════════════════════════════════");
console.log("PHASE 11 AUTOMATED TESTS: ALL PASSED");
console.log("══════════════════════════════════════════════════");
