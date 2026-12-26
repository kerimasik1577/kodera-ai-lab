#!/usr/bin/env node
/**
 * Kodera AI Lab — Phase 12 Automated Test Suite (Visual & Interactive Lab Enhancements)
 *
 * Verifies:
 *   1. k12LabVisuals covers all 12 labs with 4 colour-blind-safe, shape-coded, bilingual legend entries
 *   2. k12AttachCamera: double-click reset (with opt-out), keyboard orbit/zoom/reset, Ctrl+Wheel zoom,
 *      plain wheel never hijacked, all listeners removed on detach
 *   3. All 8 Three.js scenes wire the shared camera helpers and keep Phase 6 cleanup markers
 *   4. K12StageBar renders for all 12 labs (TR & EN, 3D / 2D, colour-blind, paused / speed, wide toggle)
 *      and hides in Smart Board mode — without touching learner data or XP
 *   5. Upgraded K6Map 2D diagrams (nn, gal, snd, fair, diff, swarm, det) render in TR & EN, normal & CB palette
 */

import fs from "node:fs";
import vm from "node:vm";
import assert from "node:assert/strict";
import { webcrypto } from "node:crypto";

const read = f => fs.readFileSync(new URL("../" + f, import.meta.url), "utf8");

// ---------------------------------------------------------------------------
// Static source checks
// ---------------------------------------------------------------------------
const scenes = ["rl", "nn", "gal", "snd", "diff", "det", "fair", "swarm"];
for (const s of scenes) {
  const src = read(`src/features/${s}-3d-scene.js`);
  for (const marker of ["k6Flat()", "perf6.advance", "perf6.close", "cancelAnimationFrame"]) {
    assert.ok(src.includes(marker), `${s}: Phase 6 marker ${marker} preserved`);
  }
  assert.equal(src.split("k12AttachCamera(dom, camApi").length, 2, `${s}: camera helper attached once`);
  assert.ok(src.includes("detachCam();"), `${s}: camera helper detached on cleanup`);
  assert.ok(src.includes("camApiRef.current = null;"), `${s}: camera ref cleared on cleanup`);
  assert.equal(src.split("W.jsx(K12CamTools, { apiRef: camApiRef").length, 2, `${s}: K12CamTools mounted once`);
  assert.ok(src.includes("orbitDist / baseDist"), `${s}: preset views follow zoom`);
  if (["rl", "nn", "gal"].includes(s)) {
    assert.ok(src.includes("{ dblclick: false }"), `${s}: click-to-place scene must not reset on double-click`);
  }
}
console.log("OK · 8 Three.js scenes wire zoom / keyboard / reset helpers and keep Phase 6 cleanup markers");

const html = read("index.html");
assert.ok(html.includes(".k12bar{"), "phase12.css bundled");
assert.ok(html.includes("function K12StageBar("), "K12StageBar bundled");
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

try {
  vm.runInNewContext(code.slice(0, code.lastIndexOf("var cB=pm.createRoot")) + `
{
  const noop = () => {};
  const init = v => typeof v === "function" ? v() : v;
  const pipeOk = (s, where) => {
    const p = String(s).split("|");
    assert.equal(p.length, 2, "Single-pipe TR|EN: " + where + " -> " + s);
    assert.ok(p[0].trim() && p[1].trim(), "Both languages filled: " + where);
  };
  const hex = /^#[0-9a-f]{6}$/i;

  // =========================================================================
  // 1. VISUAL LEGEND CATALOG
  // =========================================================================
  assert.deepEqual(Object.keys(k12LabVisuals).sort(), [...ff].sort(), "Legend catalog covers exactly the 12 labs");
  for (const slug of ff) {
    const spec = k12LabVisuals[slug];
    assert.equal(typeof spec.has3D, "boolean");
    pipeOk(spec.cue3D, slug + ".cue3D");
    pipeOk(spec.cue2D, slug + ".cue2D");
    assert.equal(spec.legend.length, 4, slug + ": 4 legend entries");
    assert.equal(new Set(spec.legend.map(l => l[0])).size, 4, slug + ": distinct shapes, never colour alone");
    for (const [sym, col, cb, label] of spec.legend) {
      assert.ok(sym && sym.length <= 2, slug + ": compact symbol");
      assert.match(col, hex); assert.match(cb, hex);
      pipeOk(label, slug + " legend");
    }
  }
  const with3D = ff.filter(s => k12LabVisuals[s].has3D).length;
  assert.equal(with3D, 8, "8 labs flagged as having a WebGL scene");
  console.log("OK · Visual legend catalog: 12 labs × 4 shape-coded, CB-safe, bilingual entries");

  // =========================================================================
  // 2. CAMERA HELPER
  // =========================================================================
  function fakeDom() {
    const map = new Map();
    return {
      tabIndex: -1, map,
      addEventListener(t, fn) { map.set(t, fn); },
      removeEventListener(t, fn) { if (map.get(t) === fn) map.delete(t); },
      fire(t, ev = {}) { let prevented = false; map.get(t)?.({ ...ev, preventDefault() { prevented = true; } }); return prevented; }
    };
  }
  const calls = [];
  const api = { zoom: k => calls.push(["zoom", k]), nudge: (a, b) => calls.push(["nudge", a, b]), reset: () => calls.push(["reset"]) };
  const dom = fakeDom();
  const detach = k12AttachCamera(dom, api);
  assert.equal(dom.tabIndex, 0, "Canvas becomes keyboard-focusable");
  assert.equal(dom.map.size, 3);
  dom.fire("dblclick");
  assert.deepEqual(calls.pop(), ["reset"]);
  assert.equal(dom.fire("wheel", { deltaY: 100 }), false, "Plain wheel keeps page scrolling");
  assert.equal(calls.length, 0);
  assert.equal(dom.fire("wheel", { deltaY: 100, ctrlKey: true }), true);
  assert.ok(calls.pop()[1] > 1, "Ctrl+wheel down zooms out");
  dom.fire("wheel", { deltaY: -100, metaKey: true });
  assert.ok(calls.pop()[1] < 1, "Cmd+wheel up zooms in");
  const keyMap = { ArrowLeft: ["nudge", -0.22, 0], ArrowRight: ["nudge", 0.22, 0], ArrowUp: ["nudge", 0, 0.14], ArrowDown: ["nudge", 0, -0.14], "0": ["reset"], r: ["reset"] };
  for (const [key, want] of Object.entries(keyMap)) {
    assert.equal(dom.fire("keydown", { key }), true, key + " handled");
    assert.deepEqual(calls.pop(), want, key);
  }
  dom.fire("keydown", { key: "+" }); assert.ok(calls.pop()[1] < 1, "+ zooms in");
  dom.fire("keydown", { key: "-" }); assert.ok(calls.pop()[1] > 1, "- zooms out");
  assert.equal(dom.fire("keydown", { key: "Tab" }), false, "Tab is never captured");
  assert.equal(calls.length, 0);
  detach();
  assert.equal(dom.map.size, 0, "All listeners removed on detach");
  const dom2 = fakeDom();
  k12AttachCamera(dom2, api, { dblclick: false });
  dom2.fire("dblclick");
  assert.equal(calls.length, 0, "Double-click reset opt-out for click-to-place scenes");
  assert.equal(typeof k12AttachCamera(null, api), "function", "Missing canvas is safe");
  console.log("OK · Camera helper: dblclick reset, keyboard orbit/zoom/reset, Ctrl+wheel, no scroll hijack, clean detach");

  // =========================================================================
  // 3. RENDER HARNESS
  // =========================================================================
  const beforeX = x;
  const plain = node => {
    if (node == null || typeof node === "boolean") return "";
    if (Array.isArray(node)) return node.map(plain).join(" ");
    if (typeof node !== "object") return String(node);
    if (typeof node.type === "function" && !node.type.prototype?.isReactComponent) return plain(node.type(node.props));
    return plain(node.props?.children);
  };
  const parts = (node, fn) => {
    if (!node || typeof node !== "object") return [];
    if (Array.isArray(node)) return node.flatMap(n => parts(n, fn));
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
      useRef: v => { const k = refSlot++; if (!(k in refs)) refs[k] = { current: v }; return refs[k]; },
      useEffect: noop, useLayoutEffect: noop, useMemo: fn => fn(), useCallback: fn => fn,
      useContext: () => ({}), useId: () => "p12-id"
    });
    return { draw() { slot = 0; refSlot = 0; return Component(getProps()); }, unmount() { x = beforeX; } };
  }

  // =========================================================================
  // 4. K12StageBar
  // =========================================================================
  const person = vu("7B");
  const snapshot = JSON.stringify(person);
  const saved = { lang: U.settings.lang, graphics6: U.settings.graphics6, palette6: U.settings.palette6 };
  for (const lang of [0, 1]) {
    U.settings.lang = lang;
    for (const slug of ff) {
      const spec = k12LabVisuals[slug];
      for (const flatMode of [false, true]) {
        for (const cb of [false, true]) {
          U.settings.graphics6 = flatMode ? "flat" : "auto";
          U.settings.palette6 = cb;
          let wide = false;
          const app = mountStateful(K12StageBar, () => ({ slug, wide, onToggleWide: () => { wide = !wide; } }));
          let tree = app.draw();
          const text = plain(tree);
          assert.ok(!text.includes("|"), "No pipe leak: " + slug + " " + lang);
          assert.ok(text.includes(G(flatMode ? spec.cue2D : spec.cue3D)), slug + ": mode-specific cue");
          for (const l of spec.legend) assert.ok(text.includes(G(l[3])), slug + ": legend label " + l[3]);
          const sw = parts(tree, el => String(el.props?.className || "").includes("k12swatch"));
          assert.equal(sw.length, 4);
          sw.forEach((el, i) => assert.equal(el.props.style.color, cb ? spec.legend[i][2] : spec.legend[i][1], "CB palette swaps colours"));
          if (spec.has3D) assert.ok(text.includes(flatMode ? G("2B Sahne|2D View") : G("3B Sahne|3D View")), slug + ": mode badge");
          else assert.ok(!text.includes(G("3B Sahne|3D View")) && !text.includes(G("2B Sahne|2D View")));
          assert.equal(text.includes(G("Yüksek ayrım|CB palette")), cb);
          const wideBtn = parts(tree, el => el.type === "button" && String(el.props.className).includes("k12wideBtn"))[0];
          assert.equal(wideBtn.props["aria-pressed"], false);
          wideBtn.props.onClick();
          tree = app.draw();
          const wideBtn2 = parts(tree, el => el.type === "button" && String(el.props.className).includes("k12wideBtn"))[0];
          assert.equal(wideBtn2.props["aria-pressed"], true, "Wide toggle reflects state");
          assert.ok(plain(wideBtn2).includes(G("← Standart görünüm|← Standard view")));
          const legBtn = parts(tree, el => el.type === "button" && String(el.props.className).includes("k12legToggle"))[0];
          legBtn.props.onClick();
          assert.equal(parts(app.draw(), el => String(el.props?.className || "").includes("k12swatch")).length, 0, "Legend collapses");
          app.unmount();
        }
      }
    }
    // Animation clock badges
    U.settings.graphics6 = "auto"; U.settings.palette6 = false;
    k6Time.rate = 0.5;
    let app = mountStateful(K12StageBar, () => ({ slug: "brain", wide: false, onToggleWide: noop }));
    assert.ok(plain(app.draw()).includes("0.5×"), "Speed badge");
    k6Time.paused = true;
    assert.ok(plain(app.draw()).includes(G("Duraklatıldı|Paused")), "Paused badge");
    k6Time.paused = false; k6Time.rate = 1;
    assert.ok(!plain(app.draw()).includes("×"), "No badge at normal speed");
    // Smart Board projection hides the student stage bar
    k6Projection = U;
    assert.equal(app.draw(), null, "Hidden in Smart Board mode");
    k6Projection = null;
    app.unmount();
    // Unknown slug is safe
    app = mountStateful(K12StageBar, () => ({ slug: "nope" }));
    assert.equal(app.draw(), null);
    app.unmount();
  }
  Object.assign(U.settings, saved);
  assert.equal(JSON.stringify(person), snapshot, "Stage bar never mutates learner data / XP");
  console.log("OK · K12StageBar: 12 labs × TR/EN × 3D/2D × CB palette, speed/paused badges, wide toggle, Smart Board hidden");

  // =========================================================================
  // 5. UPGRADED 2D DIAGRAMS (K6Map)
  // =========================================================================
  const net = window.__KODERA_NN__.createNetwork([2, 4, 1], "tanh", 7);
  const nnData = [{ x1: -0.6, x2: 0.4, y: 1 }, { x1: 0.5, x2: -0.3, y: 0 }, { x1: 0.2, x2: 0.7, y: 1 }];
  const galPoints = [
    {x:-1,y:1,z:1}, {x:1,y:1,z:-1,anomaly:true}, {x:1.6,y:1.4,z:1.4,anomaly:true}
  ];
  const cases = {
    nn: { kind: "nn", net, data: nnData, sampleIdx: 0, onPointClick: noop },
    gal: { kind: "gal", mode: "anomaly", anomalyRadius: 0.8, points: galPoints,
      centroids: [{ x: -1, y: 1, z: -1 }, { x: 1, y: 1, z: 1 }], assignments: [],
      anomalyFlags: [{flagged:true,nearest:0},{flagged:true,nearest:1},{flagged:false,nearest:1}] },
    snd: { kind: "snd", spectrum: [.2, .4, .6, .8, .5, .3, .7, .9, .4, .2, .1, .3], lowCut: 2, highCut: 8, showFilter: true },
    fair: { kind: "fair", rateA: 72, rateB: 41, labelA: "Grup A|Group A", labelB: "Grup B|Group B", fair: false },
    diff: { kind: "diff", orbs: [{ x: 0, y: 0, s: 0.2, c: 0xff8800 }], noiseStep: 5, conceptLabel: "Kedi", cfgVal: 7 },
    swarm: { kind: "swarm", droneCount: 6, showStorms: true, avoidStorms: true, avoidRadius: 1.4, rescuedMask: [1, 0, 1, 0], separation: 30 },
    det: { kind: "det", sceneKind: "shadow_fake", scannerOn: true }
  };
  const svgOf = tree => parts(tree, el => el.type === "svg")[0];
  const all = (tree, type) => parts(tree, el => el.type === type);
  for (const lang of [0, 1]) {
    U.settings.lang = lang;
    for (const cb of [false, true]) {
      U.settings.palette6 = cb;
      for (const [kind, props] of Object.entries(cases)) {
        const app = mountStateful(K6Map, () => props);
        const tree = app.draw();
        const svg = svgOf(tree);
        assert.ok(svg, kind + ": svg rendered");
        assert.equal(svg.props.viewBox, "0 0 360 210", kind + ": viewBox preserved");
        assert.ok(parts(tree, el => el.type === "figure" && el.props.className === "k6map").length === 1, kind + ": figure preserved");
        const text = plain(tree);
        assert.ok(!text.includes("|"), kind + ": no pipe leak (" + lang + ")");
        const rects = all(tree, "rect"), circles = all(tree, "circle"), lines = all(tree, "line");
        if (kind === "nn") assert.ok(rects.length >= 160, "nn: 16×10 decision-boundary heatmap");
        if (kind === "gal") {
          assert.ok(circles.some(c => c.props.strokeDasharray === "4 3" && c.props.fill === "#0a7568"), "gal: anomaly radar ring");
          assert.ok(text.includes("✚"), "gal: centroid");
          assert.equal(all(svg,"polygon").filter(e=>e.props["data-gal-mark"]==="false").length,1);
          assert.equal(rects.filter(e=>e.props["data-gal-mark"]==="miss").length,1);
          assert.equal(circles.filter(e=>e.props["data-gal-mark"]==="hit").length,1);
        }
        if (kind === "snd") {
          for (const z of ["Pes|Bass", "Orta|Mid", "Tiz|Treble"]) assert.ok(text.includes(G(z)), "snd zone " + z);
          assert.ok(rects.some(r => r.props.strokeDasharray === "4 3"), "snd: pass-band highlight");
        }
        if (kind === "fair") {
          const beam = lines.find(l => l.props.x1 === 92 && l.props.x2 === 268);
          assert.ok(beam && beam.props.y1 !== beam.props.y2, "fair: beam tilts with gap");
          assert.ok(beam.props.y2 < beam.props.y1, "fair: lower-rate side rises (lighter pan)");
          assert.ok(text.includes(G("Hedefe ulaşılmadı|Goal not met")) && text.includes("Δ31"), "fair: tilted badge + gap");
        }
        if (kind === "diff") assert.ok(text.includes(G("Netlik|Clarity") + " %75"), "diff: clarity bar");
        if (kind === "swarm") {
          assert.ok(all(tree, "ellipse").length === 1, "swarm: eco-island");
          assert.ok(circles.some(c => c.props.strokeDasharray === "4 3"), "swarm: storm avoidance ring");
          assert.equal(all(tree, "polygon").length >= 6, true, "swarm: directional drones");
        }
        if (kind === "det") assert.ok(lines.some(l => l.props.strokeDasharray === "4 3" && l.props.stroke === "#f59e0b"), "det: sun rays");
        app.unmount();
      }
    }
  }
  // Balanced scale + mirror scene
  U.settings.lang = 0; U.settings.palette6 = false;
  let app = mountStateful(K6Map, () => ({ kind: "fair", rateA: 60, rateB: 60, labelA: "A|A", labelB: "B|B", fair: true }));
  let tree = app.draw();
  const beam = all(tree, "line").find(l => l.props.x1 === 92);
  assert.equal(beam.props.y1, beam.props.y2, "fair: balanced beam is level");
  assert.ok(plain(tree).includes("Hedefe ulaşıldı") && !plain(tree).includes("Adil Denge"), "equal rates meet a target but do not guarantee fairness");
  app.unmount();
  app = mountStateful(K6Map, () => ({ kind: "det", sceneKind: "mirror_real", scannerOn: false }));
  tree = app.draw();
  assert.ok(all(tree, "line").some(l => l.props.strokeDasharray === "6 3"), "det: mirror axis");
  assert.ok(plain(tree).includes("Ayna"));
  app.unmount();
  Object.assign(U.settings, saved);
  console.log("OK · Upgraded 2D diagrams render for nn/gal/snd/fair/diff/swarm/det in TR & EN, normal & CB palette");
}
})();`, env, { timeout: 30000 });
} catch (e) {
  console.error(e.stack.split("\n").map(x => x.slice(0, 200)).join("\n"));
  process.exit(1);
}
console.log("✓ Phase 12 visual & interactive tests passed");
