#!/usr/bin/env node
/**
 * Kodera AI Lab — Modular Single-File Build Script
 *
 * Assembles:
 *   - src/template.html
 *   - src/styles/base.css + src/styles/enhancements.css
 *   - src/data/reels-catalog.js
 *   - src/core/app-base.js (patched with src/features/social-reels.js + src/patches/bugfixes.js)
 * into the GitHub Pages single-file bundle: index.html
 */

import fs from "node:fs";
import path from "node:path";
import vm from "node:vm";
import { fileURLToPath } from "node:url";
import { BUGFIX_PATCHES } from "../src/patches/bugfixes.js";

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

function main() {
  const templateHtml = readFile("src/template.html");
  const baseCss = readFile("src/styles/base.css");
  const enhancementsCss = readFile("src/styles/enhancements.css");
  const catalogJs = readFile("src/data/reels-catalog.js");
  const socialReelsJs = readFile("src/features/social-reels.js");
  let appJs = readFile("src/core/app-base.js");

  // 1. Split social-reels.js into mp() and bp() functions cleanly
  const bpHeader = "\nfunction bp({";
  const bpSplitIdx = socialReelsJs.indexOf(bpHeader);
  const mpHeader = "function mp({";
  const mpStartIdx = socialReelsJs.indexOf(mpHeader);
  if (mpStartIdx === -1 || bpSplitIdx === -1) {
    throw new Error("[build] src/features/social-reels.js must define function mp({ and function bp({");
  }
  const newMpJs = socialReelsJs.slice(mpStartIdx, bpSplitIdx).trim();
  const newBpJs = socialReelsJs.slice(bpSplitIdx + 1).trim();

  // 2. Replace original mp() and bp() inside app-base.js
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

  // 3. Apply verified bugfix patches
  for (const patch of BUGFIX_PATCHES) {
    appJs = applyExactPatch(appJs, patch);
    console.log(`  ✓ Applied patch: ${patch.name}`);
  }

  // 4. Combine catalog + patched app bundle
  const finalJs = catalogJs.trim() + "\n" + appJs;

  // 5. Verify JavaScript syntax via V8 Script parser (catches any syntax error before writing!)
  new vm.Script(finalJs, { filename: "index.html:script" });
  console.log("  ✓ JavaScript syntax verified by V8 parser");

  // 6. Combine CSS
  const finalCss = baseCss + "\n" + enhancementsCss;

  // 7. Assemble single-file index.html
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
