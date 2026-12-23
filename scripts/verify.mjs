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

const academyCode = html.split('/* academy:start */')[1]?.split('/* academy:end */')[0];
if (!academyCode) throw Error('Academy module missing from the release');
const academy = vm.runInNewContext(academyCode + '\nAcademy', {});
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
  ["Lab 8 Sound & Music AI engine + 3D stage", html.includes("__KODERA_SND__") && html.includes("function snd3DStage(") && html.includes("function sndScene(")],
  ["Lab 8 3D WebP cover & badge embedded", !html.includes("__KODERA_SND_COVER_WEBP__") && !html.includes("__KODERA_SND_BADGE_WEBP__")],
  ["Lab 9 Diffusion 3D engine + 3D stage", html.includes("__KODERA_DIFF__") && html.includes("function diff3DStage(") && html.includes("function diffScene(")],
  ["Lab 9 3D WebP cover & badge embedded", !html.includes("__KODERA_DIFF_COVER_WEBP__") && !html.includes("__KODERA_DIFF_BADGE_WEBP__")],
  ["Lab 10 Deepfake Detective engine + 3D stage", html.includes("__KODERA_DET__") && html.includes("function det3DStage(") && html.includes("function detScene(")],
  ["Lab 10 3D WebP cover & badge embedded", !html.includes("__KODERA_DET_COVER_WEBP__") && !html.includes("__KODERA_DET_BADGE_WEBP__")],
  ["Lab 11 Fair AI Courtroom engine + 3D stage", html.includes("__KODERA_FAIR__") && html.includes("function fair3DStage(") && html.includes("function fairScene(")],
  ["Lab 11 3D WebP cover & badge embedded", !html.includes("__KODERA_FAIR_COVER_WEBP__") && !html.includes("__KODERA_FAIR_BADGE_WEBP__")],
  ["Lab 12 Swarm & Finale engine + 3D stage", html.includes("__KODERA_SWARM__") && html.includes("function swarm3DStage(") && html.includes("function swarmScene(")],
  ["Lab 12 3D WebP cover & badge embedded", !html.includes("__KODERA_SWARM_COVER_WEBP__") && !html.includes("__KODERA_SWARM_BADGE_WEBP__")],
  ["All 12 lab routes registered", academy.slugs.join('/') === 'training/city/llm/social/rl/brain/galaxy/sound/diff/detective/fair/swarm'
    && academy.slugs.every(slug=>academy.paths.includes(slug)) && html.includes('iB=[...tB,...Academy.paths]')],
  ["All 12 labs wired to main router", html.includes('k=['+academy.labs.map(l=>l.scene).join(',')+'][_]')],
  ["Home Page 4-Unit × 3-Week curriculum layout", html.includes("Ünite 1 · Veri ve Öğrenme") && html.includes("Ünite 4 · Güvenlik, Etik & Büyük Final") && html.includes("`/48 `")],
  ["Progress 15 badges / 144 quizzes / 48 missions", html.includes("`/15 `") && html.includes("`/144`") && html.includes("`/24 `")],
  ["Teacher Panel 12-lab columns (Ses..Sürü)", html.includes("`Galaksi|Galaxy`,`Ses|Sound`,`Sanat|Diff`,`Dedektif|Detect`,`Adalet|Fair`,`Sürü|Swarm`")],
  ["Labs 5–12 themes (.tone4..tone11) CSS", [".tone4", ".tone5", ".tone6", ".tone7", ".tone8", ".tone9", ".tone10", ".tone11"].every(t => html.includes(t + " {") || html.includes(t + "{"))],
  ["3D label collision stacking fix", html.includes("for(let k=0;k<4&&e.some(([px,py,pw])")],
  ["Mission pill disambiguated aria-label", html.includes("G(`Görev|Mission`)+` `+(t+1)+` · `+G(e)")],
  ["Phase 1 144-question bilingual bank bundled", html.includes("__KODERA_QB__") && html.includes("window.__KODERA_QB__?.[t]||e")],
  ["Phase 1 choice-specific quiz feedback active", html.includes("v===1&&_[5]?_[5]:v===2&&_[6]?_[6]:_[4]")],
  ["Phase 1 scoring/XP deduplication guard active", html.includes("Academy.applyUpdate(") && html.includes("vf=Academy.xp")],
  ["Phase 1 Sound 6 unseen test clips active", html.includes("evaluateCommandBatch") && html.includes("TEST_UTTERANCES")],
  ["Phase 1 Detective insufficient-evidence scenes active", html.includes("shadow_ambiguous") && html.includes("mirror_ambiguous")],
  ["Phase 1 Swarm deterministic rescue physics active", html.includes("simulateRescueMission") && !html.includes("(step + 1) * 320")]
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
