#!/usr/bin/env node
/**
 * Kodera AI Lab — Modular Single-File Build Script
 *
 * Assembles:
 *   - src/template.html
 *   - src/styles/base.css + src/styles/enhancements.css
 *   - src/data/reels-catalog.js + src/data/rl-lab-data.js
 *   - src/core/app-base.js (patched with src/features/social-reels.js,
 *     src/features/rl-lab.js, src/patches/bugfixes.js, src/patches/rl-lab-integration.js)
 * into the GitHub Pages single-file bundle: index.html
 */

import fs from "node:fs";
import path from "node:path";
import vm from "node:vm";
import { fileURLToPath } from "node:url";
import { BUGFIX_PATCHES } from "../src/patches/bugfixes.js";
import { RL_LAB_PATCHES } from "../src/patches/rl-lab-integration.js";
import { NN_LAB_PATCHES } from "../src/patches/nn-lab-integration.js";
import { GAL_LAB_PATCHES } from "../src/patches/gal-lab-integration.js";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, "..");

function readFile(relPath) {
  return fs.readFileSync(path.join(rootDir, relPath), "utf8");
}

function replaceExactRange(source, startMarker, endMarker, replacement, label) {
  const startIdx = source.indexOf(startMarker);
  if (startIdx === -1) {
    throw new Error(`[build] Missing start marker for ${label}: ${startMarker}`);
  }
  const secondStart = source.indexOf(startMarker, startIdx + 1);
  if (secondStart !== -1) {
    throw new Error(`[build] Ambiguous start marker for ${label} (found multiple)`);
  }
  const endIdx = source.indexOf(endMarker, startIdx);
  if (endIdx === -1) {
    throw new Error(`[build] Missing end marker for ${label}: ${endMarker}`);
  }
  return source.slice(0, startIdx) + replacement + source.slice(endIdx);
}

function insertBeforeExact(source, marker, insertion, label) {
  const idx = source.indexOf(marker);
  if (idx === -1) {
    throw new Error(`[build] Missing marker for ${label}: ${marker}`);
  }
  if (source.indexOf(marker, idx + 1) !== -1) {
    throw new Error(`[build] Ambiguous marker for ${label}`);
  }
  return source.slice(0, idx) + insertion + source.slice(idx);
}

function applyExactPatch(source, patch) {
  const first = source.indexOf(patch.target);
  if (first === -1) {
    throw new Error(`[build] Patch target not found: ${patch.name}`);
  }
  if (source.indexOf(patch.target, first + 1) !== -1) {
    throw new Error(`[build] Patch target is not unique: ${patch.name}`);
  }
  return source.slice(0, first) + patch.replacement + source.slice(first + patch.target.length);
}

function readDataUri(relPath, mime) {
  const buf = fs.readFileSync(path.join(rootDir, relPath));
  return `data:${mime};base64,${buf.toString("base64")}`;
}

function main() {
  const templateHtml = readFile("src/template.html");
  const baseCss = readFile("src/styles/base.css");
  const enhancementsCss = readFile("src/styles/enhancements.css");
  const catalogJs = readFile("src/data/reels-catalog.js");
  const rlCoverUri = readDataUri("src/assets/rl-cover.webp", "image/webp");
  const rlBadgeUri = readDataUri("src/assets/rl-badge.webp", "image/webp");
  const rlDataJs = readFile("src/data/rl-lab-data.js")
    .replace("__KODERA_RL_COVER_WEBP__", () => rlCoverUri)
    .replace("__KODERA_RL_BADGE_WEBP__", () => rlBadgeUri);
  const nnCoverUri = readDataUri("src/assets/nn-cover.webp", "image/webp");
  const nnBadgeUri = readDataUri("src/assets/nn-badge.webp", "image/webp");
  const nnDataJs = readFile("src/data/nn-lab-data.js")
    .replace("__KODERA_NN_COVER_WEBP__", () => nnCoverUri)
    .replace("__KODERA_NN_BADGE_WEBP__", () => nnBadgeUri);
  const galCoverUri = readDataUri("src/assets/gal-cover.webp", "image/webp");
  const galBadgeUri = readDataUri("src/assets/gal-badge.webp", "image/webp");
  const galDataJs = readFile("src/data/gal-lab-data.js")
    .replace("__KODERA_GAL_COVER_WEBP__", () => galCoverUri)
    .replace("__KODERA_GAL_BADGE_WEBP__", () => galBadgeUri);
  const socialReelsJs = readFile("src/features/social-reels.js");
  const rl3DJs = readFile("src/features/rl-3d-scene.js");
  const rlLabJs = readFile("src/features/rl-lab.js");
  const nn3DJs = readFile("src/features/nn-3d-scene.js");
  const nnLabJs = readFile("src/features/nn-lab.js");
  const gal3DJs = readFile("src/features/gal-3d-scene.js");
  const galLabJs = readFile("src/features/gal-lab.js");
  let appJs = readFile("src/core/app-base.js");

  // 1. Replace original mp() and bp() in Lab 4 with Instagram Reels 9:16 video module
  const bpHeader = "\nfunction bp({";
  const bpSplitIdx = socialReelsJs.indexOf(bpHeader);
  const mpHeader = "function mp({";
  const mpStartIdx = socialReelsJs.indexOf(mpHeader);
  if (mpStartIdx === -1 || bpSplitIdx === -1) {
    throw new Error("[build] src/features/social-reels.js must define function mp({ and function bp({");
  }
  const newMpJs = socialReelsJs.slice(mpStartIdx, bpSplitIdx).trim();
  const newBpJs = socialReelsJs.slice(bpSplitIdx + 1).trim();

  appJs = replaceExactRange(
    appJs,
    "function mp({clip:e,onTime:t,expanded:n=!1}){",
    "function hp(){return W.jsx(Cd,{label:`Nasıl hesaplanıyor?|How is it scored?`",
    newMpJs + "\n",
    "social-reels mp()"
  );
  appJs = replaceExactRange(
    appJs,
    "function bp({s:e,u:t,go:n}){",
    "function xp({k:e,set:t}){return W.jsx(`div`,{className:`chooseTopics`",
    newBpJs + "\n",
    "social-reels bp()"
  );

  // 2. Inject Lab 5, Lab 6 & Lab 7 3D WebGL Scenes + UI AFTER Three.js is initialized (right before function vF)
  appJs = insertBeforeExact(
    appJs,
    "function vF({Scene:e}){",
    "\n" +
      rl3DJs.trim() +
      "\n" +
      rlLabJs.trim() +
      "\n" +
      nn3DJs.trim() +
      "\n" +
      nnLabJs.trim() +
      "\n" +
      gal3DJs.trim() +
      "\n" +
      galLabJs.trim() +
      "\n",
    "Lab 5 + Lab 6 + Lab 7 3D scenes & UI"
  );
  console.log("  ✓ Injected Lab 5 (RL), Lab 6 (Neural 3D) & Lab 7 (3D Galaxy) + WebP art");

  // 3. Apply verified bugfix patches
  for (const patch of BUGFIX_PATCHES) {
    appJs = applyExactPatch(appJs, patch);
    console.log(`  ✓ Applied bugfix: ${patch.name}`);
  }

  // 4. Apply Lab 5, Lab 6 & Lab 7 core integration patches
  for (const patch of RL_LAB_PATCHES) {
    appJs = applyExactPatch(appJs, patch);
  }
  console.log(`  ✓ Applied ${RL_LAB_PATCHES.length} Lab 5 integration patches`);
  for (const patch of NN_LAB_PATCHES) {
    appJs = applyExactPatch(appJs, patch);
  }
  console.log(`  ✓ Applied ${NN_LAB_PATCHES.length} Lab 6 integration patches`);
  for (const patch of GAL_LAB_PATCHES) {
    appJs = applyExactPatch(appJs, patch);
  }
  console.log(`  ✓ Applied ${GAL_LAB_PATCHES.length} Lab 7 integration patches`);

  // 5. Combine data modules + patched app bundle
  const finalJs =
    catalogJs.trim() + "\n" + rlDataJs.trim() + "\n" + nnDataJs.trim() + "\n" + galDataJs.trim() + "\n" + appJs;

  // 6. Verify JavaScript syntax via V8 Script parser
  new vm.Script(finalJs, { filename: "index.html:script" });
  console.log("  ✓ JavaScript syntax verified by V8 parser");

  // 7. Combine CSS
  const finalCss = baseCss + "\n" + enhancementsCss;

  // 8. Assemble single-file index.html
  if (!templateHtml.includes("/*__KODERA_CSS__*/") || !templateHtml.includes("/*__KODERA_JS__*/")) {
    throw new Error("[build] src/template.html missing CSS/JS injection markers");
  }
  const outputHtml = templateHtml
    .replace("/*__KODERA_CSS__*/", () => finalCss)
    .replace("/*__KODERA_JS__*/", () => finalJs);

  const outPath = path.join(rootDir, "index.html");
  fs.writeFileSync(outPath, outputHtml, "utf8");
  const sizeMb = (Buffer.byteLength(outputHtml, "utf8") / (1024 * 1024)).toFixed(2);
  console.log(`✓ Built index.html (${sizeMb} MB) successfully.`);
}

main();
