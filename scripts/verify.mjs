#!/usr/bin/env node
/**
 * Kodera AI Lab — Build Verification Script
 * Verifies the generated index.html contains all expected modules, patches, and valid JS.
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
  ["Teacher panel Sosyal column header", html.includes("`Sosyal|Social`")],
  ["Teacher panel 10-column CSS fix", html.includes("minmax(136px, 1.42fr)")],
  ["3D label collision stacking fix", html.includes("for(let k=0;k<4&&e.some(([px,py,pw])")],
  ["Mission pill disambiguated aria-label", html.includes("G(`Görev|Mission`)+` `+(t+1)+` · `+G(e)")]
];

let failed = 0;
for (const [label, ok] of checks) {
  console.log((ok ? "  ✓ " : "  ✗ ") + label);
  if (!ok) failed++;
}

// Extract and syntax-check script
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
