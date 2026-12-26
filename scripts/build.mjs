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

import {compileAcademy,wireAcademy} from './academy.mjs';
import {wire6} from "./phase6-build.mjs";
import {wire7} from "./phase7-build.mjs";
import {wireLanguage} from "./llm-build.mjs";
import {wireSocial} from "./social-build.mjs";
import {wire8} from "./phase8-build.mjs";
import {wire9} from "./phase9-build.mjs";
import {wire10} from "./phase10-build.mjs";
import {wire11} from "./phase11-build.mjs";
import {wireTraining} from "./training-build.mjs";
import {wire12} from "./phase12-build.mjs";
import fs from "node:fs";
import path from "node:path";
import vm from "node:vm";
import { fileURLToPath } from "node:url";
import { BUGFIX_PATCHES } from "../src/patches/bugfixes.js";
import { RL_LAB_PATCHES } from "../src/patches/rl-lab-integration.js";
import { NN_LAB_PATCHES } from "../src/patches/nn-lab-integration.js";
import { GAL_LAB_PATCHES } from "../src/patches/gal-lab-integration.js";
import { ACADEMY12_PATCHES } from "../src/patches/academy12-integration.js";
import { PHASE1_PEDAGOGY_PATCHES } from "../src/patches/phase1-pedagogy.js";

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

function loadLabDataWithArt(prefix, upper) {
  const coverUri = readDataUri(`src/assets/${prefix}-cover.webp`, "image/webp");
  const badgeUri = readDataUri(`src/assets/${prefix}-badge.webp`, "image/webp");
  return readFile(`src/data/${prefix}-lab-data.js`)
    .replace(`__KODERA_${upper}_COVER_WEBP__`, () => coverUri)
    .replace(`__KODERA_${upper}_BADGE_WEBP__`, () => badgeUri);
}

function main() {
  const templateHtml = readFile("src/template.html");
  const baseCss = readFile("src/styles/base.css");
  const enhancementsCss = readFile("src/styles/enhancements.css");
  const catalogJs = readFile("src/data/reels-catalog.js");

  const academy = compileAcademy(rootDir);
  const labSpecs = academy.labs.filter(l => l.asset).map(({asset}) => [asset,asset.toUpperCase()]);
  const labDataChunks = labSpecs.map(([p, u]) => loadLabDataWithArt(p, u).trim());
  const labFeatureChunks = labSpecs.flatMap(([p]) => [
    readFile(`src/features/${p}-3d-scene.js`).trim(),
    readFile(`src/features/${p}-lab.js`).trim().replace(/\bG\(/g,"k7LabText(")
  ]);

  const socialReelsJs = readFile("src/features/social-reels.js");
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

  // 2. Inject Labs 5–12 Three.js 3D WebGL Scenes + UIs AFTER Three.js is initialized (right before function vF)
  appJs = insertBeforeExact(
    appJs,
    "function vF({Scene:e}){",
    "\n" + labFeatureChunks.join("\n") + "\n",
    "Labs 5–12 3D scenes & UIs"
  );
  console.log("  ✓ Injected Labs 5–12 Three.js 3D WebGL scenes, interactive labs & 3D WebP art");

  // 3. Apply verified bugfix patches
  for (const patch of BUGFIX_PATCHES) {
    appJs = applyExactPatch(appJs, patch);
    console.log(`  ✓ Applied bugfix: ${patch.name}`);
  }

  // 4. Apply Lab 5 -> Lab 6 -> Lab 7 -> Full 12-Lab / 4-Unit Academy patches
  for (const patch of RL_LAB_PATCHES) appJs = applyExactPatch(appJs, patch);
  console.log(`  ✓ Applied ${RL_LAB_PATCHES.length} Lab 5 integration patches`);
  for (const patch of NN_LAB_PATCHES) appJs = applyExactPatch(appJs, patch);
  console.log(`  ✓ Applied ${NN_LAB_PATCHES.length} Lab 6 integration patches`);
  for (const patch of GAL_LAB_PATCHES) appJs = applyExactPatch(appJs, patch);
  console.log(`  ✓ Applied ${GAL_LAB_PATCHES.length} Lab 7 integration patches`);
  for (const patch of ACADEMY12_PATCHES) appJs = applyExactPatch(appJs, patch);
  console.log(`  ✓ Applied ${ACADEMY12_PATCHES.length} 12-Week Academy integration patches`);
  for (const patch of PHASE1_PEDAGOGY_PATCHES) appJs = applyExactPatch(appJs, patch);
  console.log(`  ✓ Applied ${PHASE1_PEDAGOGY_PATCHES.length} Phase 1 pedagogical, assessment & scoring patches`);

  // Replace Lab 04 (Otonom Şehir / Autonomous City) rule engine & UI with modular city-lab.js
  const cityLabJs = readFile("src/features/city-lab.js");
  const cityEngStart = cityLabJs.indexOf("// === CITY_ENGINE_START ===");
  const cityEngEnd = cityLabJs.indexOf("// === CITY_ENGINE_END ===");
  const cityUiStart = cityLabJs.indexOf("// === CITY_UI_START ===");
  const cityUiEnd = cityLabJs.indexOf("// === CITY_UI_END ===");
  if (cityEngStart < 0 || cityEngEnd < 0 || cityUiStart < 0 || cityUiEnd < 0) {
    throw new Error("[build] src/features/city-lab.js missing ENGINE/UI section markers");
  }
  const cityEngineCode = cityLabJs.slice(cityEngStart, cityEngEnd).trim();
  const cityUiCode = cityLabJs.slice(cityUiStart, cityUiEnd).trim();
  appJs = replaceExactRange(appJs, "function lE(e,t){", "var fE=Math.PI,", cityEngineCode + "\n", "city-lab engine");
  appJs = replaceExactRange(appJs, "var vI=[nc,Ti,nn,Tt],", "var eR=", cityUiCode + "\n", "city-lab UI");
  console.log("  ✓ Integrated Lab 04 (Otonom Şehir) rule engine & UX module");

  // Phase 3 keeps the existing scene and journal, with a separate learner-scoped trail.
  appJs = insertBeforeExact(appJs, "function vF({Scene:e})", readFile("src/features/phase3.js")+"\n", "Inquiry trail");
  appJs = insertBeforeExact(appJs, "t<3&&W.jsx(iF,{mode:c})", "W.jsx(KoderaJourney,{lab:ff[t]},ff[t]+U.who),", "Lab trail mount");
  // Lab-specific practice, mounted alongside the inquiry trail without changing scores.
  const practice = ["phase4-models", "phase4"].map(n => readFile(`src/features/${n}.js`)).join("\n");
  appJs = insertBeforeExact(appJs, "function vF({Scene:e})", practice+"\n", "Practice models and controls");
  appJs = insertBeforeExact(appJs, "t<3&&W.jsx(iF,{mode:c})",
    "W.jsx(KoderaPractice,{lab:ff[t]},JSON.stringify([ff[t],U.who,xu])),", "Lab practice mount");

  // In vF, c is the workspace index for labs 1–3 and m is the current mission.
  appJs = insertBeforeExact(appJs, "function vF({Scene:e})", readFile("src/features/lab-start.js")+"\n", "Start guides");
  appJs = insertBeforeExact(appJs, "c?W.jsx(aF,{mode:c})",
    "c>0&&!k6Projection&&W.jsx(KoderaStart,{guide:rf[t][c],completed:n.extras?.[rf[t][c]],title:af[t][c]},rf[t][c]),", "Discovery start guide");
  appJs = applyExactPatch(appJs, {
    name: "Guided student mission text",
    target: "let m=p,h=hf[t];",
    replacement: "let m=p,h=k6Projection?hf[t]:koderaMissionCopy[t];"
  });
  appJs = applyExactPatch(appJs, {
    name: "Student mission guides",
    target: 'W.jsx(`span`,{children:G(h[m][1])})',
    replacement: '!k6Projection?W.jsx(KoderaStart,{guide:ff[t],mission:m,completed:gf(n,m),title:h[m][0]},ff[t]+m):W.jsx(`span`,{children:G(h[m][1])})'
  });

  // Phase 5 — Teacher Curriculum, Printable Materials, Student Growth & Learning Analytics
  const p5FeatureFiles = [
    "src/features/p5-print.js",
    "src/features/p5-analytics.js",
    "src/features/p5-materials.js",
    "src/features/p5-teacher-5d.js",
    "src/features/p5-teacher.js",
    "src/features/p5-student-5d.js",
    "src/features/p5-student.js"
  ].filter(f => fs.existsSync(path.join(rootDir, f)));
  const p5FeaturesCode = p5FeatureFiles.map(readFile).join("\n");
  appJs = insertBeforeExact(appJs, "function sB(){", "\n" + p5FeaturesCode + "\n", "Phase 5 features");
  appJs = applyExactPatch(appJs, {
    name: "p5-mount-teacher-and-student-dashboards",
    target: "{home:ep,progress:eB,teacher:Sz}[m]",
    replacement: "{home:ep,progress:P5StudentDashboard,teacher:P5TeacherDashboard}[m]"
  });
  appJs = applyExactPatch(appJs, {
    name: "p5-track-attempt-wrong-metadata",
    target: "let r=t.attempts[g],i=Date.now(),a={last:e,first:r?.first??e,n:(r?.n||0)+1,ts:i};",
    replacement: "let r=t.attempts[g],i=Date.now(),a={last:e,first:r?.first??e,firstTs:r?.firstTs??r?.ts??i,n:(r?.n||0)+1,ts:i,wrongN:(r?.wrongN||(r&&(r.first!==0||r.last!==0)?1:0))+(e!==0?1:0),lastWrong:e!==0?e:(r?.lastWrong??(r?.first!==0?r?.first:void 0)),lastWrongTs:e!==0?i:(r?.lastWrongTs??r?.ts)};"
  });
  console.log(`  ✓ Integrated Phase 5 modules (${p5FeatureFiles.length} feature files)`);

  // 5. Combine data modules (including upgraded 144-question bilingual bank + Phase 5 data) + patched app bundle
  const qbChunk1 = readFile("src/data/qb-labs-1-6.js").trim();
  const qbChunk2 = readFile("src/data/qb-labs-7-12.js").trim();
  const p5DataFiles = [
    "src/data/p5-teacher-1.js",
    "src/data/p5-teacher-2.js",
    "src/data/p5-teacher-3.js",
    "src/data/p5-teacher-4.js",
    "src/data/p5-worksheets-1.js",
    "src/data/p5-worksheets-2.js",
    "src/data/p5-glossary-1.js",
    "src/data/p5-glossary-2.js"
  ].filter(f => fs.existsSync(path.join(rootDir, f)));
  const p5DataChunks = p5DataFiles.map(f => readFile(f).trim());
  const offline = process.argv.includes("--offline");
  appJs=wire6(appJs,readFile,rootDir,offline);
  appJs=wire7(appJs,readFile);
  appJs=wireLanguage(appJs,readFile);
  appJs=wireSocial(appJs,readFile);
  appJs=wire8(appJs,readFile);
  appJs=wire9(appJs,readFile);
  appJs=wire10(appJs,readFile);
  const pack=p5DataChunks.join("\n");
  new vm.Script(pack);
  // The student release only needs learning outcomes, rubric headings and vocabulary.
  const {window:full}=vm.runInNewContext(pack+"\n;({window})",{window:{}});
  const k11OutcomeTable={};
  for(let i=0;i<12;i++){
    const oList=full.__KODERA_P5_OUTCOME_MAP__[i]||[];
    const tList=full.__KODERA_P5_TEACHER__[i]?.lesson?.outcomes||[];
    k11OutcomeTable[i]=oList.map(o=>({
      id:o.id,qIdx:o.qIdx,marks:o.marks,
      text:(tList.find(x=>x.id===o.id)||{}).text||(o.id+"|"+o.id)
    }));
  }
  appJs=wire11(appJs,readFile,k11OutcomeTable);
  appJs=wire12(appJs,readFile);
  appJs=wireTraining(appJs,readFile);
  const projects=['src/data/phase13.js','src/features/phase13-model.js','src/features/phase13-report.js','src/features/phase13.js'];
  appJs=insertBeforeExact(appJs,'function K8Goal({guide,mission})',projects.map(readFile).join("\n")+"\n",'Phase 13 projects');
  const slim={...full,
    __KODERA_P5_TEACHER__:Object.values(full.__KODERA_P5_TEACHER__).map(({week,labIdx,slug,lesson})=>
      ({week,labIdx,slug,lesson:{outcomes:lesson.outcomes}})),
    __KODERA_P5_MATERIALS__:Object.values(full.__KODERA_P5_MATERIALS__).map(({rubric})=>
      ({rubric:rubric.map(({id,name})=>({id,name}))}))
  };
  const learning="Object.assign(window,"+JSON.stringify(slim).replaceAll("<","\\u003c")+");";
  appJs=wireAcademy(appJs,academy);
  if(!offline){
    fs.writeFileSync(path.join(rootDir,"samples/teaching.js"),pack);
    fs.writeFileSync(path.join(rootDir,"samples/learning.js"),learning);
  }
  let finalJs =
    catalogJs.trim() +
    "\n" +
    labDataChunks.join("\n") +
    "\n" +
    qbChunk1 +
    "\n" +
    qbChunk2 +
    "\n" +
    (offline ? learning : "/*load-teaching-pack*/") +
    "\n" +
    appJs;

  if(!offline){
    let n=0;
    finalJs=finalJs.replace(/data:image\/webp;base64,([a-z0-9+/=]{10000,})/gi,(_,data)=>{
      const file="samples/art-"+(n++)+".webp";
      fs.writeFileSync(path.join(rootDir,file),Buffer.from(data,"base64"));
      return file;
    });
  }
  // 6. Verify JavaScript syntax via V8 Script parser
  new vm.Script(finalJs, { filename: "index.html:script" });
  console.log("  ✓ JavaScript syntax verified by V8 parser");

  // 7. Combine CSS
  const finalCss =
    baseCss +
    "\n" +
    enhancementsCss +
    "\n" +
    readFile("src/styles/phase4.css") +
    "\n" +
    readFile("src/styles/phase5.css")+"\n"+readFile("src/styles/phase6.css")+"\n"+
    readFile("src/styles/training.css")+"\n"+readFile("src/styles/social.css")+"\n"+readFile("src/styles/lab-start.css")+"\n"+readFile("src/styles/phase8.css")+"\n"+readFile("src/styles/phase9.css")+"\n"+readFile("src/styles/phase10.css")+"\n"+readFile("src/styles/phase11.css")+"\n"+readFile("src/styles/phase12.css")+"\n"+readFile("src/styles/phase13.css");

  // 8. Assemble single-file index.html
  if (!templateHtml.includes("/*__KODERA_CSS__*/") || !templateHtml.includes("/*__KODERA_JS__*/")) {
    throw new Error("[build] src/template.html missing CSS/JS injection markers");
  }
  const outputHtml = templateHtml
    .replace("/*__KODERA_CSS__*/", () => finalCss)
    .replace("/*__KODERA_JS__*/", () => finalJs);

  const outPath = path.join(rootDir, offline?"offline.html":"index.html");
  fs.writeFileSync(outPath, outputHtml, "utf8");
  const sizeMb = (Buffer.byteLength(outputHtml, "utf8") / (1024 * 1024)).toFixed(2);
  console.log(`✓ Built ${path.basename(outPath)} (${sizeMb} MB) successfully.`);
}

main();
