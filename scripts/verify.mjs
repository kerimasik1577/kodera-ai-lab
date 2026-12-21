#!/usr/bin/env node
/**
 * Kodera AI Lab — Build Verification Script
 * Verifies the generated index.html contains all 5 labs, Reels video integration, patches, and valid JS.
 */

import fs from "node:fs";
import path from "node:path";
import vm from "node:vm";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, "..");
const html = fs.readFileSync(path.join(rootDir, "index.html"), "utf8");

const checks = [
  ["Reels catalog initialized", html.includes("__KODERA_REELS_CATALOG__")],
  ["Real HTML5 video element in Reels", html.includes('className: "reelsVideo"')],
  ["9:16 Reels viewport CSS", html.includes("aspect-ratio: 9 / 16")],
  ["Local video file input", html.includes('accept: "video/mp4,video/webm')],
  ["Lab 5 RL engine initialized", html.includes("__KODERA_RL__")],
  ["Lab 5 Three.js 3D WebGL Arena", html.includes("function rl3DBoard(") && html.includes("new mT({ antialias")],
  ["Lab 5 3D WebP cover & badge embedded", !html.includes("__KODERA_RL_COVER_WEBP__") && !html.includes("__KODERA_RL_BADGE_WEBP__")],
  ["Lab 6 Neural Net engine initialized", html.includes("__KODERA_NN__")],
  ["Lab 6 Three.js 3D Neural Brain & Surface", html.includes("function nn3DStage(") && html.includes("function nnScene(")],
  ["Lab 6 3D WebP cover & badge embedded", !html.includes("__KODERA_NN_COVER_WEBP__") && !html.includes("__KODERA_NN_BADGE_WEBP__")],
  ["Lab 7 Galaxy engine initialized", html.includes("__KODERA_GAL__")],
  ["Lab 7 Three.js 3D Galaxy & Radar", html.includes("function gal3DStage(") && html.includes("function galScene(")],
  ["Lab 7 3D WebP cover & badge embedded", !html.includes("__KODERA_GAL_COVER_WEBP__") && !html.includes("__KODERA_GAL_BADGE_WEBP__")],
  ["All 7 lab routes registered", html.includes("ff=[`training`,`city`,`llm`,`social`,`rl`,`brain`,`galaxy`]")],
  ["Labs 5-7 wired to router", html.includes("k=[hI,EL,xP,sm,rlScene,nnScene,galScene][_]")],
  ["Teacher Panel 7-lab columns (Ajan + Beyin + Galaksi)", html.includes("`Sosyal|Social`,`Ajan|Arena`,`Beyin|Brain`,`Galaksi|Galaxy`")],
  ["Lab 5-7 themes (.tone4/.tone5/.tone6) CSS", (html.includes(".tone4 {") || html.includes(".tone4{")) && (html.includes(".tone5 {") || html.includes(".tone5{")) && (html.includes(".tone6 {") || html.includes(".tone6{"))],
  ["3D label collision stacking fix", html.includes("for(let k=0;k<4&&e.some(([px,py,pw])")],
  ["Mission pill disambiguated aria-label", html.includes("G(`Görev|Mission`)+` `+(t+1)+` · `+G(e)")]
];

let failed = 0;
for (const [label, ok] of checks) {
  console.log((ok ? "  ✓ " : "  ✗ ") + label);
  if (!ok) failed++;
}

const sStart = html.indexOf("<script>\n") + "<script>\n".length;
const sEnd = html.indexOf("\n</script>");
if (sStart < 10 || sEnd <= sStart) {
  console.error("  ✗ Could not locate <script> block in index.html");
  process.exit(1);
}
new vm.Script(html.slice(sStart, sEnd), { filename: "index.html:verify" });
console.log("  ✓ V8 syntax check passed");

if (failed > 0) {
  console.error(`Verification failed (${failed} checks failed).`);
  process.exit(1);
}
console.log("✓ All verification checks passed.");
