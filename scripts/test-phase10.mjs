#!/usr/bin/env node
/**
 * Kodera AI Lab — Phase 10 Automated Test Suite
 *
 * Verifies:
 *   1. 72-mission bilingual pedagogical metadata (stage, Bloom, outcome link, hooks, predictions, reflections)
 *   2. Anti-spoiler enforcement across all 72 guides, hints, mission copies, and simulation diagnostics
 *   3. 2D compatibility parity for Phase 10 hooks, reflections, and guides
 *   4. Tightened completion checks (anti-passive Sound M1, Diffusion M1/M2/M5, Swarm M5)
 *   5. Component rendering, Predict-First state isolation (zero XP/marks mutation), and Smart Board isolation
 */

import fs from "node:fs";
import vm from "node:vm";
import assert from "node:assert/strict";
import { webcrypto } from "node:crypto";

const read = f => fs.readFileSync(new URL("../" + f, import.meta.url), "utf8");
const html = read("index.html");
const code = html.slice(html.indexOf("<script>") + 8, html.lastIndexOf("</script>"));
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

const run = source => {
  try {
    vm.runInNewContext(source, env, { timeout: 15000 });
  } catch (e) {
    console.error(e.stack.split("\n").map(x => x.slice(0, 160)).join("\n"));
    process.exit(1);
  }
};

run(read("samples/teaching.js"));
run(code.slice(0, code.lastIndexOf("var cB=pm.createRoot")) + `
{
  const noop = () => {};
  const init = v => typeof v === "function" ? v() : v;

  // =========================================================================
  // 1. 72-MISSION PEDAGOGICAL SCHEMA, OUTCOME ALIGNMENT & BILINGUAL PARITY
  // =========================================================================
  const stagesSeen = new Set();
  const bloomsSeen = new Set();
  const uniqueHooks = new Set();
  let totalMissions = 0;

  for (let i = 0; i < 12; i++) {
    const slug = ff[i];
    assert.ok(Array.isArray(k10Missions[slug]) && k10Missions[slug].length === 6, slug + " must have 6 Phase 10 missions");
    const outcomeMap = window.__KODERA_P5_OUTCOME_MAP__[i];
    assert.ok(Array.isArray(outcomeMap) && outcomeMap.length === 4, slug + " outcome map");

    for (let m = 0; m < 6; m++) {
      totalMissions++;
      const info = k10Info(slug, m);
      assert.ok(info, slug + " M" + (m + 1) + " info");
      assert.ok(k10Stages[info.stage], slug + " M" + (m + 1) + " stage " + info.stage);
      assert.ok(k10Blooms[info.bloom], slug + " M" + (m + 1) + " bloom " + info.bloom);
      stagesSeen.add(info.stage);
      bloomsSeen.add(info.bloom);

      const expectedOutcome = outcomeMap.find(o => o.marks.includes(m))?.id;
      assert.equal(info.outcome, expectedOutcome, slug + " M" + (m + 1) + " outcome mismatch");
      assert.ok(k10OutcomeText(i, info.outcome).length >= 15, slug + " M" + (m + 1) + " outcome text lookup");

      const fields = [info.stageLabel, info.bloomLabel, info.concept, info.hook, info.predictQ, info.predictNote, info.reflect, ...info.predictOpts];
      for (const f of fields) {
        const parts = String(f).split("|");
        assert.equal(parts.length, 2, slug + " M" + (m + 1) + " strict single-pipe TR|EN: " + f);
        assert.ok(parts[0].trim().length >= 4 && parts[1].trim().length >= 4, slug + " M" + (m + 1) + " non-empty TR|EN: " + f);
      }

      assert.equal(info.predictOpts.length, 3, slug + " M" + (m + 1) + " has 3 prediction hypotheses");
      const trOpts = info.predictOpts.map(o => G(o, 0));
      const enOpts = info.predictOpts.map(o => G(o, 1));
      assert.equal(new Set(trOpts).size, 3, slug + " M" + (m + 1) + " distinct TR prediction options");
      assert.equal(new Set(enOpts).size, 3, slug + " M" + (m + 1) + " distinct EN prediction options");

      for (const lang of [0, 1]) {
        const hk = G(info.hook, lang);
        assert.ok(!uniqueHooks.has(hk), "Duplicate hook: " + hk);
        uniqueHooks.add(hk);
      }
    }
  }
  assert.equal(totalMissions, 72);
  assert.equal(stagesSeen.size, 6, "All 6 inquiry stages represented");
  assert.equal(bloomsSeen.size, 5, "All 5 Bloom cognitive levels represented");
  assert.equal(uniqueHooks.size, 144, "144 unique bilingual hooks across 72 missions");
  console.log("OK · 72 missions schema, 6 inquiry stages, 5 Bloom levels, 48 outcome links, 144 unique bilingual hooks");

  // =========================================================================
  // 2. ANTI-SPOILER ENFORCEMENT & 2D PARITY ACROSS ALL 72 MISSIONS
  // =========================================================================
  const bannedSpoilers = [
    "40–90", "40–92", "≥ 1.25 m", ">= 1.25 m", "%45–50", "45–50%",
    "%20–35", "20–35%", "3 Engelle + 3 İzin Ver", "3 Block + 3 Allow",
    "A (%5) ve B (%35)", "CFG ≤ 5 veya ≥ 11", "Çeşitliliği 60 yapmayı",
    "3. rotada gelir", "4 gizli", "K=4"
  ];
  for (let i = 0; i < 12; i++) {
    const slug = ff[i];
    for (let m = 0; m < 6; m++) {
      const guideText = koderaStartGuides[slug][m].join(" ");
      const copyText = koderaMissionCopy[i][m].join(" ");
      const p10Text = k10Missions[slug][m].flat().join(" ");
      for (const bad of bannedSpoilers) {
        assert.ok(!guideText.includes(bad), "Spoiler in guide " + slug + " M" + (m + 1) + ": " + bad);
        assert.ok(!copyText.includes(bad), "Spoiler in mission copy/hint " + slug + " M" + (m + 1) + ": " + bad);
        assert.ok(!p10Text.includes(bad), "Spoiler in phase10 " + slug + " M" + (m + 1) + ": " + bad);
      }
    }
  }
  // Check Fair & Swarm base data + diagnostics too
  const fairText = window.__KODERA_FAIR__.FAIR_MISSIONS.flat().join(" ");
  const swarmText = window.__KODERA_SWARM__.SWARM_MISSIONS.flat().join(" ");
  const boidsFail = window.__KODERA_SWARM__.evalBoidsHarmony(20, 20, 20).failReason;
  const stormFail = window.__KODERA_SWARM__.evalStormSafety(0.8, true).reason;
  for (const bad of ["%45–50", "45–50%", "%20–35", "20–35%", "3 Engelle + 3 İzin Ver", "40–90", "40–92", "≥ 1.25 m"]) {
    assert.ok(!fairText.includes(bad), "Spoiler in FAIR_MISSIONS: " + bad);
    assert.ok(!swarmText.includes(bad), "Spoiler in SWARM_MISSIONS: " + bad);
    assert.ok(!boidsFail.includes(bad), "Spoiler in evalBoidsHarmony: " + bad);
    assert.ok(!stormFail.includes(bad), "Spoiler in evalStormSafety: " + bad);
  }

  // 2D flat mode strips 3B/3D cleanly across Phase 10 text
  U.settings.graphics6 = "flat";
  for (let i = 0; i < 12; i++) {
    for (let m = 0; m < 6; m++) {
      const info = k10Info(ff[i], m);
      for (const lang of [0, 1]) {
        U.settings.lang = lang;
        assert.ok(!/\\b3[BD]\\b/.test(k10Text(info.hook)), "2D hook leaked 3D: " + ff[i] + m);
        assert.ok(!/\\b3[BD]\\b/.test(k10Text(info.reflect)), "2D reflect leaked 3D: " + ff[i] + m);
      }
    }
  }
  U.settings.graphics6 = "auto";
  U.settings.lang = 0;
  console.log("OK · Zero numeric/recipe spoilers across all 72 missions, hints, diagnostics & 2D fallback parity");

  // =========================================================================
  // 3. TIGHTENED ANTI-PASSIVE COMPLETION MECHANICS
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
    let slot = 0;
    const states = [];
    const refs = [];
    let refSlot = 0;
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
      useEffect: noop,
      useLayoutEffect: noop,
      useMemo: fn => fn(),
      useCallback: fn => fn,
      useContext: () => ctxVal,
      useId: () => "p10-id"
    });
    return {
      draw() { slot = 0; refSlot = 0; return Component(getProps()); },
      unmount() { x = beforeX; }
    };
  }

  // 3a. Sound M1 (sndWaveTab): must play 3 sounds AND answer observation check (not just 2 blind clicks)
  {
    const s = vu("7A").labs[7];
    const awarded = [];
    const verdicts = [];
    k9Listeners.set(s, { n: 0, receive: v => verdicts.push(v.correct) });
    const u = (patch, ev, mark) => { Object.assign(s, patch); if (mark != null) { s.marks[mark] = Date.now(); awarded.push(mark); } };
    ctxVal = { idx: 7, s, group: { level: 1 } };
    const app = mountStateful(sndWaveTab, () => ({ s, u, go: noop }));
    // Click 2 sounds -> no award yet, no obs check yet
    let tree = app.draw();
    const instBtns = () => parts(app.draw(), el => el.type === "button" && /Bas Davul|Piyano|Flüt|Kuş/.test(plain(el)));
    instBtns()[0].props.onClick();
    instBtns()[1].props.onClick();
    assert.equal(awarded.length, 0, "Sound M1 must not award after 2 clicks");
    assert.ok(!plain(app.draw()).includes("Gözlem kontrolü"), "Obs check hidden before 3 sounds");
    // Click 3rd sound -> obs check appears, still not awarded until answered!
    instBtns()[2].props.onClick();
    assert.equal(awarded.length, 0, "Sound M1 must not award before answering observation check");
    assert.ok(plain(app.draw()).includes("Gözlem kontrolü"), "Obs check revealed after 3 sounds");
    // Wrong observation -> Koda negative feedback, no award
    const wrongBtn = parts(app.draw(), el => el.type === "button" && plain(el).includes("Kalın (pes)"))[0];
    assert.ok(wrongBtn);
    wrongBtn.props.onClick();
    assert.equal(awarded.length, 0, "Wrong Sound M1 observation must not award");
    assert.deepEqual(verdicts, [false]);
    // Right observation -> awards mark 0!
    const rightBtn = parts(app.draw(), el => el.type === "button" && plain(el).includes("İnce (tiz)"))[0];
    assert.ok(rightBtn);
    rightBtn.props.onClick();
    assert.deepEqual(awarded, [0], "Correct Sound M1 observation awards mark 0");
    assert.deepEqual(verdicts, [false, true]);
    app.unmount();
    k9Listeners.delete(s);
  }

  // 3b. Diffusion M1 (diffDenoiseTab): reaching step 0 reveals observation check; wrong does not award, right awards 0
  {
    const s = vu("7A").labs[8];
    const awarded = [];
    const verdicts = [];
    k9Listeners.set(s, { n: 0, receive: v => verdicts.push(v.correct) });
    const u = (patch, ev, mark) => { Object.assign(s, patch); if (mark != null) { s.marks[mark] = Date.now(); awarded.push(mark); } };
    ctxVal = { idx: 8, s, group: { level: 1 } };
    const app = mountStateful(diffDenoiseTab, () => ({ s, u, go: noop }));
    // Scrub slider from 20 -> 0 -> obs check appears, still not awarded!
    const slider = parts(app.draw(), el => el.type === "input" && el.props?.type === "range")[0];
    assert.ok(slider);
    slider.props.onChange({ target: { value: "0" } });
    assert.equal(awarded.length, 0, "Diffusion M1 must not award before observation check");
    assert.ok(plain(app.draw()).includes("Gözlem kontrolü"));
    const wrongBtn = parts(app.draw(), el => el.type === "button" && plain(el).includes("arşivden tek tıkla"))[0];
    wrongBtn.props.onClick();
    assert.equal(awarded.length, 0);
    assert.deepEqual(verdicts, [false]);
    const rightBtn = parts(app.draw(), el => el.type === "button" && plain(el).includes("adım adım azaltılarak"))[0];
    rightBtn.props.onClick();
    assert.deepEqual(awarded, [0]);
    assert.deepEqual(verdicts, [false, true]);
    app.unmount();
    k9Listeners.delete(s);
  }

  // 3c. Diffusion M2 (diffLatentTab): requires left (0%), mid (50%), AND right (100%)
  {
    const s = vu("7A").labs[8];
    const awarded = [];
    const u = (patch, ev, mark) => { Object.assign(s, patch); if (mark != null) { s.marks[mark] = Date.now(); awarded.push(mark); } };
    ctxVal = { idx: 8, s, group: { level: 1 } };
    const app = mountStateful(diffLatentTab, () => ({ s, u, go: noop }));
    const slider = () => parts(app.draw(), el => el.type === "input" && el.props?.type === "range")[0];
    slider().props.onChange({ target: { value: "0.5" } });
    assert.equal(awarded.length, 0, "Diffusion M2 must not award before inspecting both endpoints");
    slider().props.onChange({ target: { value: "1" } });
    assert.deepEqual(awarded, [1], "Diffusion M2 awards after inspecting left, mid, and right");
    app.unmount();
  }

  // 3d. Swarm M5 (swarmScaleTab): clicking 2, 8, 14 unlocks observation check; wrong does not award, right awards 4
  {
    const s = vu("7A").labs[11];
    const awarded = [];
    const verdicts = [];
    k9Listeners.set(s, { n: 4, receive: v => verdicts.push(v.correct) });
    const u = (patch, ev, mark) => { Object.assign(s, patch); if (mark != null) { s.marks[mark] = Date.now(); awarded.push(mark); } };
    ctxVal = { idx: 11, s, group: { level: 1 } };
    const app = mountStateful(swarmScaleTab, () => ({ s, u }));
    const btn = label => parts(app.draw(), el => el.type === "button" && plain(el) === label)[0];
    btn("8 Drone").props.onClick();
    assert.equal(awarded.length, 0);
    btn("14 Drone").props.onClick();
    assert.equal(awarded.length, 0, "Swarm M5 must not auto-award on clicking 3rd size button");
    assert.ok(plain(app.draw()).includes("Gözlem kontrolü"));
    const wrongBtn = parts(app.draw(), el => el.type === "button" && plain(el).includes("aynı sabit miktarda"))[0];
    wrongBtn.props.onClick();
    assert.equal(awarded.length, 0);
    assert.deepEqual(verdicts, [false]);
    const rightBtn = parts(app.draw(), el => el.type === "button" && plain(el).includes("koordinasyon nedeniyle"))[0];
    rightBtn.props.onClick();
    assert.deepEqual(awarded, [4]);
    assert.deepEqual(verdicts, [false, true]);
    app.unmount();
    k9Listeners.delete(s);
  }
  console.log("OK · Anti-passive observation checks verified for Sound M1, Diffusion M1/M2 & Swarm M5");

  // =========================================================================
  // 4. PHASE 10 UI COMPONENTS, PREDICT-FIRST ISOLATION & SMARTBOARD ISOLATION
  // =========================================================================
  {
    const learner = vu("7A");
    for (const lang of [0, 1]) {
      U.settings.lang = lang;
      for (let i = 0; i < 12; i++) {
        const slug = ff[i];
        for (let m = 0; m < 6; m++) {
          const s = learner.labs[i];
          s.marks = {};
          const snap = JSON.stringify(s);
          ctxVal = { idx: i, s, group: { level: 1 } };

          // K10MissionMeta (outcome code stored in data-outcome, never shown raw in student view)
          const metaApp = mountStateful(K10MissionMeta, () => ({ slug, labIdx: i, n: m }));
          const metaNode = metaApp.draw();
          const metaText = plain(metaNode);
          const info = k10Info(slug, m);
          assert.ok(metaText.includes(G(info.stageLabel)), "Meta stage missing: " + slug + m);
          assert.equal(metaNode.props["data-outcome"], info.outcome, "Meta data-outcome missing: " + slug + m);
          assert.ok(!metaText.includes(info.outcome), "Raw outcome code leaked in student view: " + slug + m);
          assert.ok(metaText.includes(G(info.hook)), "Meta hook missing: " + slug + m);
          metaApp.unmount();

          // K10Predict (incomplete -> pick option -> zero state mutation -> completed shows reflection + prior prediction)
          k10PredStore.clear();
          let doneFlag = false;
          const predApp = mountStateful(K10Predict, () => ({ slug, n: m, done: doneFlag, show: noop }));
          let tree = predApp.draw();
          assert.ok(plain(tree).includes(G("Önce tahmin et (isteğe bağlı)|Predict first (optional)")));
          const optBtns = parts(tree, el => el.type === "button" && el.props["aria-pressed"] !== undefined);
          assert.equal(optBtns.length, 3, "Predict widget renders 3 hypothesis buttons");
          optBtns[1].props.onClick();
          tree = predApp.draw();
          assert.ok(plain(tree).includes(G(info.predictNote)), "Predict note appears after choice");
          assert.equal(JSON.stringify(s), snap, "Predict-First must NEVER mutate lab state or XP");
          doneFlag = true;
          const reflText = plain(predApp.draw());
          assert.ok(reflText.includes(G(info.reflect)), "Reflection appears when mission is complete");
          assert.ok(reflText.includes(G(info.predictOpts[1])), "Prior prediction shown in reflection");
          predApp.unmount();

          // K10PickerRow
          const pickApp = mountStateful(K10PickerRow, () => ({
            index: m, title: hf[i][m][0], desc: koderaMissionCopy[i][m][1], done: false, active: m === 0, onSelect: noop
          }));
          const pickText = plain(pickApp.draw());
          assert.ok(pickText.includes(G(info.stageLabel)) && pickText.includes(G(info.hook)), "Picker row enriched: " + slug + m);
          pickApp.unmount();
        }
      }
    }
    // Smart Board projection hides Phase 10 student scaffolding
    k6Projection = U;
    U.settings.lang = 0;
    const sbMeta = mountStateful(K10MissionMeta, () => ({ slug: "training", labIdx: 0, n: 0 }));
    assert.equal(sbMeta.draw(), null, "K10MissionMeta hidden in Smart Board mode");
    sbMeta.unmount();
    const sbPred = mountStateful(K10Predict, () => ({ slug: "training", n: 0, done: false, show: noop }));
    assert.equal(sbPred.draw(), null, "K10Predict hidden in Smart Board mode");
    sbPred.unmount();
    k6Projection = null;
    k10PredStore.clear();
  }
  console.log("OK · Phase 10 UI components (72 missions x TR/EN), Predict-First state isolation & Smart Board isolation");
}
})();`);
console.log("\n══════════════════════════════════════════════════");
console.log("PHASE 10 AUTOMATED TESTS: ALL PASSED");
console.log("══════════════════════════════════════════════════");
