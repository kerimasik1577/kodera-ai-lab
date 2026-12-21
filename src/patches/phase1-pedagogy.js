/**
 * Kodera AI Lab — Phase 1 Pedagogical, Assessment & Scoring Core Patches
 *
 * Applied AFTER ACADEMY12_PATCHES:
 *   1. Wires the upgraded 144-question bilingual Question Bank (window.__KODERA_QB__[0..11])
 *      with balanced option lengths & misconception-driven distractors into `uF`.
 *   2. Adds choice-specific distractor feedback inside the Quiz Modal (`gF`) while preserving
 *      `hF()` deterministic option shuffling and existing `localStorage` attempt schema.
 *   3. Hardens `vf()` XP calculation and `u()` mission-mark updater against NaN, negative values,
 *      duplicate XP awards, or overwriting valid completion timestamps.
 *   4. Strengthens scientific accuracy & concept separation in Labs 1–4 (Model Atölyesi,
 *      Otonom Şehir, Dil Modelinin İçinde, Sosyal Medya Algoritması).
 */

export const PHASE1_PEDAGOGY_PATCHES = [
  {
    name: "p1-quiz-bank-v2-wire",
    target:
      "window.__KODERA_GAL__.GAL_QUIZZES,window.__KODERA_SND__.SND_QUIZZES,window.__KODERA_DIFF__.DIFF_QUIZZES,window.__KODERA_DET__.DET_QUIZZES,window.__KODERA_FAIR__.FAIR_QUIZZES,window.__KODERA_SWARM__.SWARM_QUIZZES],dF=",
    replacement:
      "window.__KODERA_GAL__.GAL_QUIZZES,window.__KODERA_SND__.SND_QUIZZES,window.__KODERA_DIFF__.DIFF_QUIZZES,window.__KODERA_DET__.DET_QUIZZES,window.__KODERA_FAIR__.FAIR_QUIZZES,window.__KODERA_SWARM__.SWARM_QUIZZES].map((e,t)=>window.__KODERA_QB__?.[t]||e),dF="
  },
  {
    name: "p1-quiz-choice-specific-feedback",
    target:
      "W.jsxs(q,{icon:v===0?H:li,type:v===0?`good`:`warn`,children:[W.jsx(`b`,{children:G(v===0?`Doğru!|Correct!`:`Bir daha düşün.|Think again.`)}),` `,G(_[4])]})",
    replacement:
      "W.jsxs(q,{icon:v===0?H:li,type:v===0?`good`:`warn`,children:[W.jsx(`b`,{children:G(v===0?`Doğru!|Correct!`:`Bir daha düşün.|Think again.`)}),` `,G(v===0?_[4]:v===1&&_[5]?_[5]:v===2&&_[6]?_[6]:_[4])]})"
  },
  {
    name: "p1-scoring-xp-hardening",
    target:
      "gf=(e,t)=>!!e.marks?.[t],_f=(e,t=4)=>Array.from({length:t},(t,n)=>+gf(e,n)).reduce((e,t)=>e+t,0),vf=e=>_f(e)*50+(_f(e,6)-_f(e))*25,",
    replacement:
      "gf=(e,t)=>!!e?.marks?.[t],_f=(e,t=4)=>Math.max(0,Math.min(t,Array.from({length:t},(t,n)=>+gf(e,n)).reduce((e,t)=>e+t,0))),vf=e=>{let c=_f(e,4),a=_f(e,6);return Math.max(0,c*50+Math.max(0,a-c)*25)},"
  },
  {
    name: "p1-updater-timestamp-and-dedupe-guard",
    target:
      "u:function(e={},t=null,n=null,r=null){if(b){if(Object.assign(b,e),t&&ud(b,t,r),n!=null)for(let e of Array.isArray(n)?n:[n])typeof e!=`number`||gf(b,e)||(b.marks[e]=Date.now(),ud(b,`mission`,e+``),_d(2),T(G(hf[_][e][0])+`  +`+(e<4?50:25)+` XP`,e));w()}}",
    replacement:
      "u:function(e={},t=null,n=null,r=null){if(b){if(e&&e.marks){let pm=b.marks||{},nm={...pm};for(let k of Object.keys(e.marks)){if(e.marks[k]&&!pm[k])nm[k]=typeof e.marks[k]===`number`?e.marks[k]:Date.now()}e={...e,marks:nm}}if(Object.assign(b,e),t&&ud(b,t,r),n!=null)for(let e of Array.isArray(n)?n:[n])typeof e!=`number`||e<0||e>5||gf(b,e)||(b.marks[e]=Date.now(),ud(b,`mission`,e+``),_d(2),T(G(hf[_][e][0])+`  +`+(e<4?50:25)+` XP`,e));w()}}"
  },
  {
    name: "p1-lab1-accuracy-vs-confidence-note",
    target:
      "W.jsxs(`small`,{children:[G(`Sınıfa göre yakalama oranı|Recall per class`),` · `,G(Ek[v.source])]})",
    replacement:
      "W.jsxs(`small`,{children:[G(`Sınıfa göre yakalama oranı (görmediği test) · Tek nesne güveni ≠ genel doğruluk|Per-class recall (unseen test) · Single-item confidence ≠ overall accuracy`),` · `,G(Ek[v.source])]})"
  },
  {
    name: "p1-lab2-prediction-vs-brake-separation",
    target:
      "W.jsxs(`div`,{children:[W.jsx(`small`,{children:G(`Tahmin|Prediction`)}),W.jsxs(`h4`,{children:[G(hT[t.b]),` · `,K(t.confidence,1)]})]})]}),W.jsx(q,{type:t.wrong||t.unc?`warn`:`good`,icon:ss,children:oL(t)})",
    replacement:
      "W.jsxs(`div`,{children:[W.jsx(`small`,{children:G(`Model tahmini|Model prediction`)}),W.jsxs(`h4`,{children:[G(hT[t.b]),` · `,K(t.confidence,1)]})]}),W.jsxs(`div`,{children:[W.jsx(`small`,{children:G(`Fren kararı|Brake decision`)}),W.jsx(`h4`,{children:G(t.stop?`Dur / Yavaşla|Stop / Slow`:`Devam et|Proceed`)})]})]}),W.jsx(q,{type:t.wrong||t.unc?`warn`:`good`,icon:ss,children:oL(t)})"
  },
  {
    name: "p1-lab3-llm-scientific-disclaimer",
    target:
      "` `+G(`Kurgusal okul arşivi · 20 kaynak belgesi|Fictional school archive · 20 sources`)",
    replacement:
      "` `+G(`Kurgusal okul arşivi · 20 belge · Yüksek olasılık ≠ doğruluk; RAG hataları azaltır ama sıfırlamaz|Fictional archive · 20 sources · High probability ≠ truth; RAG reduces but never eliminates all errors`)"
  },
  {
    name: "p1-lab4-social-educational-disclaimer",
    target:
      "Ders için tasarlanmış kurgusal akış. Gerçek hesap bağlantısı veya dışarıya paylaşım yok.|Fictional classroom feed. No linked accounts or external sharing.",
    replacement:
      "Öğretici öneri simülasyonu (gerçek platformların gizli algoritması değildir). İzleme süresi tek başına kesin niyet göstermez.|Educational ranking simulator (not a real platform’s secret algorithm). Watch time alone is an ambiguous signal."
  }
];
