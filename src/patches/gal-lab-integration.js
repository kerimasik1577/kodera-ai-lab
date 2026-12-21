/**
 * Kodera AI Lab — Lab 7 (Anlam Galaksisi / 3D Unsupervised Learning & Clustering) Core Integration Patches
 *
 * Applied AFTER NN_LAB_PATCHES to expand the platform cleanly from 6 -> 7 labs:
 *   - Routes & sub-tabs (`rf`, `af`, `of`, `sf`, `ff`, `pf`, `vF`, main router `k`)
 *   - Curriculum, quizzes & teacher lesson guide (`hf`, `oF`, `uF`, `wf`, `Cf`, `CR`)
 *   - Storage initialization & backward-compatible migration (`_u`, `vu`, `Tu`: [3,4,5,6,7] labs)
 *   - Home (28 core missions), Progress (10 badges, 14 extras, 84 quiz questions), Certificate (`dz`)
 *   - Teacher Panel (13-column roster with `Galaksi|Galaxy`, `L1–L7` printable roster, `vR`, `bR`, `xR`)
 */

export const GAL_LAB_PATCHES = [
  {
    name: "gal-rf-routes",
    target: "[``,`layers`,`backprop`,`overfit`,`sandbox`,`duel`,`studio`]],af=[",
    replacement:
      "[``,`layers`,`backprop`,`overfit`,`sandbox`,`duel`,`studio`],[``,`elbow`,`embed`,`anomaly`,`sandbox`,`duel`,`cluster`]],af=["
  },
  {
    name: "gal-af-mode-names",
    target: "`Kendi verim|My data`,`Ağ düellosu|Net duel`]],of=[",
    replacement:
      "`Kendi verim|My data`,`Ağ düellosu|Net duel`],[`Mıknatıs oyunu|Magnet game`,`Doğru K avı|Find right K`,`Anlam uzayı|Meaning space`,`Anomali radarı|Anomaly radar`,`Kendi galaksim|My galaxy`,`Başlangıç tuzağı|Start trap`]],of=["
  },
  {
    name: "gal-of-quick-links",
    target: "of=[`training/photo`,`city/town`,`llm/mini`,`social/feed`,`rl/arena`,`brain/studio`],sf=[",
    replacement:
      "of=[`training/photo`,`city/town`,`llm/mini`,`social/feed`,`rl/arena`,`brain/studio`,`galaxy/cluster`],sf=["
  },
  {
    name: "gal-sf-card-descriptions",
    target:
      "Explore 3D neurons, backpropagation waves and a bending 3D decision landscape live.`],cf={",
    replacement:
      "Explore 3D neurons, backpropagation waves and a bending 3D decision landscape live.`,`Etiketsiz yıldızları 3B mıknatıslarla grupla, kelime vektörlerini gez ve 3B radarla aykırıları yakala.|Group unlabeled stars with 3D magnets, explore word vectors and catch anomalies with a 3D radar.`],cf={"
  },
  {
    name: "gal-ff-slugs",
    target: "ff=[`training`,`city`,`llm`,`social`,`rl`,`brain`],pf=[",
    replacement: "ff=[`training`,`city`,`llm`,`social`,`rl`,`brain`,`galaxy`],pf=["
  },
  {
    name: "gal-pf-metadata",
    target: "`Sinir ağı mimarı|Neural architect`]],mf=[",
    replacement:
      "`Sinir ağı mimarı|Neural architect`],[`Anlam Galaksisi|Meaning Galaxy`,`Gözetimsiz öğrenme|Unsupervised learning`,`Etiket olmadan 3B yıldızları grupla, kelime yakınlıklarını keşfet ve aykırı verileri radarla yakala.|Group 3D stars without labels, explore word vectors and catch outliers with a 3D radar.`,`5–8`,`Galaksi kaşifi|Galaxy explorer`]],mf=["
  },
  {
    name: "gal-hf-missions",
    target: "window.__KODERA_RL__.RL_MISSIONS,window.__KODERA_NN__.NN_MISSIONS],gf=(e,t)=>",
    replacement:
      "window.__KODERA_RL__.RL_MISSIONS,window.__KODERA_NN__.NN_MISSIONS,window.__KODERA_GAL__.GAL_MISSIONS],gf=(e,t)=>"
  },
  {
    name: "gal-teacher-guide-oF",
    target: "window.__KODERA_RL__.RL_TEACHER_GUIDE,window.__KODERA_NN__.NN_TEACHER_GUIDE],sF=[",
    replacement:
      "window.__KODERA_RL__.RL_TEACHER_GUIDE,window.__KODERA_NN__.NN_TEACHER_GUIDE,window.__KODERA_GAL__.GAL_TEACHER_GUIDE],sF=["
  },
  {
    name: "gal-quiz-bank-uF",
    target: "window.__KODERA_RL__.RL_QUIZZES,window.__KODERA_NN__.NN_QUIZZES],dF=",
    replacement:
      "window.__KODERA_RL__.RL_QUIZZES,window.__KODERA_NN__.NN_QUIZZES,window.__KODERA_GAL__.GAL_QUIZZES],dF="
  },
  {
    name: "gal-cover-and-icon",
    target: ",window.__KODERA_RL__.RL_COVER_SVG,window.__KODERA_NN__.NN_COVER_SVG],wf=[_e,et,yi,fa,mr,B];",
    replacement:
      ",window.__KODERA_RL__.RL_COVER_SVG,window.__KODERA_NN__.NN_COVER_SVG,window.__KODERA_GAL__.GAL_COVER_SVG],wf=[_e,et,yi,fa,mr,B,ca];"
  },
  {
    name: "gal-badge-art-CR",
    target: "CR.splice(4,0,window.__KODERA_RL__.RL_BADGE_SVG,window.__KODERA_NN__.NN_BADGE_SVG);",
    replacement:
      "CR.splice(4,0,window.__KODERA_RL__.RL_BADGE_SVG,window.__KODERA_NN__.NN_BADGE_SVG,window.__KODERA_GAL__.GAL_BADGE_SVG);"
  },
  {
    name: "gal-user-init",
    target:
      "xl(),window.__KODERA_RL__.rlInitState(),window.__KODERA_NN__.nnInitState()][e])}var vu=(e=`7A`)=>({group:e,labs:[0,1,2,3,4,5].map(_u)})",
    replacement:
      "xl(),window.__KODERA_RL__.rlInitState(),window.__KODERA_NN__.nnInitState(),window.__KODERA_GAL__.galInitState()][e])}var vu=(e=`7A`)=>({group:e,labs:[0,1,2,3,4,5,6].map(_u)})"
  },
  {
    name: "gal-storage-migration",
    target:
      "if(e?.version===3&&[3,4,5,6].includes(e.users?.[e.who]?.labs?.length)&&e.groups?.[e.users[e.who].group]){Object.assign(U,e),U.settings={...bu().settings,...U.settings,present:!1};for(let e of Object.values(U.users)){if(e.labs.length===3){let t=t=>e.labs.every(e=>t.every(t=>e.marks?.[t]));e.legacyAwards=[t([4,5]),e.labs.every(e=>Object.values(e.attempts||{}).filter(e=>e.last===0).length===12),t([0,1,2,3])]}e.labs=[0,1,2,3,4,5].map(t=>({..._u(t),...e.labs[t],running:!1,hold:!1,paused:!1,playing:!1,sorting:!1,training:!1,velocity:0,waiting:!1}))}}",
    replacement:
      "if(e?.version===3&&[3,4,5,6,7].includes(e.users?.[e.who]?.labs?.length)&&e.groups?.[e.users[e.who].group]){Object.assign(U,e),U.settings={...bu().settings,...U.settings,present:!1};for(let e of Object.values(U.users)){if(e.labs.length===3){let t=t=>e.labs.every(e=>t.every(t=>e.marks?.[t]));e.legacyAwards=[t([4,5]),e.labs.every(e=>Object.values(e.attempts||{}).filter(e=>e.last===0).length===12),t([0,1,2,3])]}e.labs=[0,1,2,3,4,5,6].map(t=>({..._u(t),...e.labs[t],running:!1,hold:!1,paused:!1,playing:!1,sorting:!1,training:!1,velocity:0,waiting:!1}))}}"
  },
  {
    name: "gal-main-router",
    target: "k=[hI,EL,xP,sm,rlScene,nnScene][_]|",
    replacement: "k=[hI,EL,xP,sm,rlScene,nnScene,galScene][_]|"
  },
  {
    name: "gal-lab-wrapper-subtabs",
    target:
      "p=t===3&&o?o===`feed`?0:rf[3].indexOf(o):t===4&&o?o===`arena`?0:rf[4].indexOf(o):t===5&&o?o===`studio`?0:rf[5].indexOf(o):n.mission;x.useLayoutEffect(()=>{t>=3&&p>=0&&p!==n.mission&&r({mission:p})},[o]);let m=p,h=hf[t];wf[t];let g=()=>u(null);function _(e){let a=bf(n,t,e);t===3&&s(`social/`+(rf[3][e]||`feed`)),t===4&&s(`rl/`+(rf[4][e]||`arena`)),t===5&&s(`brain/`+(rf[5][e]||`studio`)),r(a,`selectMission`,null,e+``),f(i.level===0),g()}",
    replacement:
      "p=t===3&&o?o===`feed`?0:rf[3].indexOf(o):t===4&&o?o===`arena`?0:rf[4].indexOf(o):t===5&&o?o===`studio`?0:rf[5].indexOf(o):t===6&&o?o===`cluster`?0:rf[6].indexOf(o):n.mission;x.useLayoutEffect(()=>{t>=3&&p>=0&&p!==n.mission&&r({mission:p})},[o]);let m=p,h=hf[t];wf[t];let g=()=>u(null);function _(e){let a=bf(n,t,e);t===3&&s(`social/`+(rf[3][e]||`feed`)),t===4&&s(`rl/`+(rf[4][e]||`arena`)),t===5&&s(`brain/`+(rf[5][e]||`studio`)),t===6&&s(`galaxy/`+(rf[6][e]||`cluster`)),r(a,`selectMission`,null,e+``),f(i.level===0),g()}"
  },
  {
    name: "gal-home-total-28",
    target: "W.jsxs(`small`,{children:[i,`/24 `,G(`ana görev|core missions`)]})",
    replacement: "W.jsxs(`small`,{children:[i,`/28 `,G(`ana görev|core missions`)]})"
  },
  {
    name: "gal-home-quick-label",
    target: "G(t===3?`Sosyal akış|Social feed`:t===4?`Oyun Zekâsı|RL Arena`:t===5?`Yapay Beyin|Neural 3D`:af[t][1])",
    replacement:
      "G(t===3?`Sosyal akış|Social feed`:t===4?`Oyun Zekâsı|RL Arena`:t===5?`Yapay Beyin|Neural 3D`:t===6?`Anlam Galaksisi|3D Galaxy`:af[t][1])"
  },
  {
    name: "gal-progress-10-badges",
    target: "[fR(e),`/9 `,G(`rozet|badges`)]",
    replacement: "[fR(e),`/10 `,G(`rozet|badges`)]"
  },
  {
    name: "gal-certificate-10-badges",
    target: "fR(t),`/9 `,G(`rozet|badges`)",
    replacement: "fR(t),`/10 `,G(`rozet|badges`)"
  },
  {
    name: "gal-certificate-legacy-offset",
    target: "t.legacyAwards?.[n-6]&&dR(t)[n][1]===[6,36,12][n-6]",
    replacement: "t.legacyAwards?.[n-7]&&dR(t)[n][1]===[6,36,12][n-7]"
  },
  {
    name: "gal-progress-28-h2",
    target: "m===24?`Keşif kupası senin!|The trophy is yours!`",
    replacement: "m===28?`Keşif kupası senin!|The trophy is yours!`"
  },
  {
    name: "gal-progress-28-summary",
    target: "[m,`/24 `,G(`ana görev|core missions`),` · `,nR(e),`/12 `,G(`ek deney|extras`)]",
    replacement: "[m,`/28 `,G(`ana görev|core missions`),` · `,nR(e),`/14 `,G(`ek deney|extras`)]"
  },
  {
    name: "gal-progress-quiz-84",
    target: "W.jsxs(`strong`,{className:`push`,children:[p.n,`/72`]})",
    replacement: "W.jsxs(`strong`,{className:`push`,children:[p.n,`/84`]})"
  },
  {
    name: "gal-badges-uR-dR",
    target:
      "`Yapay Beyin Stüdyosu’nda dört ana görevi tamamla.|Complete four core Neural Brain Studio missions.`,`Altı laboratuvarda on iki ek deneyi tamamla.|Complete twelve extra experiments across the labs.`,`72 sorunun hepsini doğru yanıtla. Yanlışlarını yeniden çözebilirsin.|Answer all 72 questions correctly. You can retry missed questions.`,`24 ana görevin hepsini tamamla.|Complete all 24 core missions.`],dR=e=>[...e.labs.map(e=>[_f(e),4]),[nR(e),12],[iR(e).last,72],[tR(e),24]].map((t,n)=>e.legacyAwards?.[n-6]&&t[0]<t[1]?[[6,36,12][n-6],[6,36,12][n-6]]:t)",
    replacement:
      "`Yapay Beyin Stüdyosu’nda dört ana görevi tamamla.|Complete four core Neural Brain Studio missions.`,`Anlam Galaksisi’nde dört ana görevi tamamla.|Complete four core Meaning Galaxy missions.`,`Yedi laboratuvarda on dört ek deneyi tamamla.|Complete fourteen extra experiments across the labs.`,`84 sorunun hepsini doğru yanıtla. Yanlışlarını yeniden çözebilirsin.|Answer all 84 questions correctly. You can retry missed questions.`,`28 ana görevin hepsini tamamla.|Complete all 28 core missions.`],dR=e=>[...e.labs.map(e=>[_f(e),4]),[nR(e),14],[iR(e).last,84],[tR(e),28]].map((t,n)=>e.legacyAwards?.[n-7]&&t[0]<t[1]?[[6,36,12][n-7],[6,36,12][n-7]]:t)"
  },
  {
    name: "gal-certificate-descriptions",
    target:
      "`Altı laboratuvardaki on iki ek deneyi tamamladı.|Completed all twelve extra experiments across six labs.`,`Altı laboratuvardaki 72 sorunun her birini doğru yanıtladı.|Answered all 72 questions across six labs correctly.`,`Altı laboratuvarda 24 ana görevi tamamladı.|Completed all 24 main missions across six labs.`]",
    replacement:
      "`Etiketsiz 3B verileri K-Means ile grupladı, 3B anlam vektörlerini keşfetti ve anomali radarını ayarladı.|Clustered unlabeled 3D data with K-Means, explored 3D word vectors and tuned an anomaly radar.`,`Yedi laboratuvardaki on dört ek deneyi tamamladı.|Completed all fourteen extra experiments across seven labs.`,`Yedi laboratuvardaki 84 sorunun her birini doğru yanıtladı.|Answered all 84 questions across seven labs correctly.`,`Yedi laboratuvarda 28 ana görevi tamamladı.|Completed all 28 main missions across seven labs.`]"
  },
  {
    name: "gal-teacher-roster-header",
    target:
      "[`Takma ad|Nickname`,`Görev|Assigned`,`Model|Model`,`Şehir|City`,`Dil|Language`,`Sosyal|Social`,`Ajan|Arena`,`Beyin|Brain`,`İlk → Son|First → Last`,`XP`,`Son etkinlik|Last event`]",
    replacement:
      "[`Takma ad|Nickname`,`Görev|Assigned`,`Model|Model`,`Şehir|City`,`Dil|Language`,`Sosyal|Social`,`Ajan|Arena`,`Beyin|Brain`,`Galaksi|Galaxy`,`İlk → Son|First → Last`,`XP`,`Son etkinlik|Last event`]"
  },
  {
    name: "gal-printable-roster-L7",
    target:
      "[`Takma ad|Nickname`,`Görev|Assigned`,`L1`,`L2`,`L3`,`L4`,`L5`,`L6`,`XP`,`İlk|First`,`Son|Latest`,`Süre|Time`]",
    replacement:
      "[`Takma ad|Nickname`,`Görev|Assigned`,`L1`,`L2`,`L3`,`L4`,`L5`,`L6`,`L7`,`XP`,`İlk|First`,`Son|Latest`,`Süre|Time`]"
  },
  {
    name: "gal-printable-roster-tip",
    target: "L1–L6 her laboratuvarın dört ana görevini gösterir.",
    replacement: "L1–L7 her laboratuvarın dört ana görevini gösterir."
  },
  {
    name: "gal-vR-metrics",
    target:
      "if(t===5){return[[`Eğitim adımı|Epochs`,e.epochs||0],[`En iyi doğruluk|Best accuracy`,(e.bestAcc||0)+`%`],[`Geri yayılım|Backprop`,e.backpropSteps||0],[`Aşırı öğrenme|Overfit fix`,e.overfitFixed?G(`Çözüldü|Fixed`):`—`]]}",
    replacement:
      "if(t===5){return[[`Eğitim adımı|Epochs`,e.epochs||0],[`En iyi doğruluk|Best accuracy`,(e.bestAcc||0)+`%`],[`Geri yayılım|Backprop`,e.backpropSteps||0],[`Aşırı öğrenme|Overfit fix`,e.overfitFixed?G(`Çözüldü|Fixed`):`—`]]}if(t===6){return[[`Kümeleme adımı|Steps`,e.steps||0],[`Dirsek (K=4)|Elbow K=4`,e.elbowSolved?G(`Bulundu|Found`):`—`],[`Kelime oku|Analogies`,e.analogiesDone||0],[`Anomali radarı|Radar`,e.anomalyPerfect?G(`%100|100%`):`—`]]}"
  },
  {
    name: "gal-bR-event-labels",
    target: "var bR={nnFirst:`İlk nöron ayarlandı|First neuron tuned`,",
    replacement:
      "var bR={galStep:`Kümeleme adımı|K-Means step`,galAuto:`Otomatik kümeleme|Auto-clustered`,galElbow:`Dirsek grafiği (K)|Elbow K chosen`,galAnalogy:`3B kelime matematiği|3D word analogy`,galAnomaly:`Anomali radarı|Anomaly radar`,galCustom:`Özel galaksi|Custom galaxy`,galDuel:`Başlangıç düellosu|Start trap duel`,nnFirst:`İlk nöron ayarlandı|First neuron tuned`,"
  },
  {
    name: "gal-xR-event-details",
    target: "[`nnFirst`,`nnTrain`,`nnLayers`,`nnBackprop`,`nnOverfit`,`nnCustom`,`nnDuel`,",
    replacement:
      "[`galStep`,`galAuto`,`galElbow`,`galAnalogy`,`galAnomaly`,`galCustom`,`galDuel`,`nnFirst`,`nnTrain`,`nnLayers`,`nnBackprop`,`nnOverfit`,`nnCustom`,`nnDuel`,"
  }
];
