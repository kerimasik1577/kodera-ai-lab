/**
 * Kodera AI Lab — Lab 6 (Yapay Beyin Stüdyosu / 3D Neural Network Studio) Core Integration Patches
 *
 * Applied AFTER RL_LAB_PATCHES so Lab 5 & Lab 6 compose cleanly:
 *   - Routes & sub-tabs (`rf`, `af`, `of`, `sf`, `ff`, `pf`, `vF`, main router `k`)
 *   - Curriculum, quizzes & teacher lesson guide (`hf`, `oF`, `uF`, `wf`, `Cf`, `CR`)
 *   - Storage initialization & backward-compatible migration (`_u`, `vu`, `Tu`: [3,4,5,6] labs)
 *   - Home (24 core missions), Progress (9 badges, 12 extras, 72 quiz questions), Certificate (`dz`)
 *   - Teacher Panel (`learnerLine` 6th lab column `Beyin|Brain`, `L1–L6` printable roster, `vR`, `bR`, `xR`)
 */

export const NN_LAB_PATCHES = [
  {
    name: "nn-rf-routes",
    target: "[``,`explore`,`hack`,`builder`,`duel`,`policy`,`arena`]],af=[",
    replacement:
      "[``,`explore`,`hack`,`builder`,`duel`,`policy`,`arena`],[``,`layers`,`backprop`,`overfit`,`sandbox`,`duel`,`studio`]],af=["
  },
  {
    name: "nn-af-mode-names",
    target: "`Ajan düellosu|Agent duel`,`Q-Tablosu|Q-Table`]],of=[",
    replacement:
      "`Ajan düellosu|Agent duel`,`Q-Tablosu|Q-Table`],[`İlk nöron|First neuron`,`Gizli katman|Hidden layer`,`Geri yayılım|Backprop`,`Aşırı öğrenme|Overfitting`,`Kendi verim|My data`,`Ağ düellosu|Net duel`]],of=["
  },
  {
    name: "nn-of-quick-links",
    target: "of=[`training/photo`,`city/town`,`llm/mini`,`social/feed`,`rl/arena`],sf=[",
    replacement:
      "of=[`training/photo`,`city/town`,`llm/mini`,`social/feed`,`rl/arena`,`brain/studio`],sf=["
  },
  {
    name: "nn-sf-card-descriptions",
    target:
      "Train a robot with rewards and penalties, test exploration and design your own arena.`],cf={",
    replacement:
      "Train a robot with rewards and penalties, test exploration and design your own arena.`,`3B sinir ağında nöronları, geri yayılım dalgalarını ve bükülen karar yüzeyini canlı keşfet.|Explore 3D neurons, backpropagation waves and a bending 3D decision landscape live.`],cf={"
  },
  {
    name: "nn-ff-slugs",
    target: "ff=[`training`,`city`,`llm`,`social`,`rl`],pf=[",
    replacement: "ff=[`training`,`city`,`llm`,`social`,`rl`,`brain`],pf=["
  },
  {
    name: "nn-pf-metadata",
    target: "`Ajan tasarımcısı|Agent designer`]],mf=[",
    replacement:
      "`Ajan tasarımcısı|Agent designer`],[`Yapay Beyin Stüdyosu|Neural Brain Studio`,`Derin öğrenme|Deep learning`,`3B sinir ağı kur, geri yayılımı canlı izle ve karar yüzeyini bükerek karmaşık desenleri çöz.|Build a 3D neural net, watch backpropagation live and bend decision surfaces to solve complex patterns.`,`5–8`,`Sinir ağı mimarı|Neural architect`]],mf=["
  },
  {
    name: "nn-hf-missions",
    target: "]],lf,window.__KODERA_RL__.RL_MISSIONS],gf=(e,t)=>",
    replacement:
      "]],lf,window.__KODERA_RL__.RL_MISSIONS,window.__KODERA_NN__.NN_MISSIONS],gf=(e,t)=>"
  },
  {
    name: "nn-teacher-guide-oF",
    target: "},uf,window.__KODERA_RL__.RL_TEACHER_GUIDE],sF=[",
    replacement:
      "},uf,window.__KODERA_RL__.RL_TEACHER_GUIDE,window.__KODERA_NN__.NN_TEACHER_GUIDE],sF=["
  },
  {
    name: "nn-quiz-bank-uF",
    target: "]],df,window.__KODERA_RL__.RL_QUIZZES],dF=",
    replacement:
      "]],df,window.__KODERA_RL__.RL_QUIZZES,window.__KODERA_NN__.NN_QUIZZES],dF="
  },
  {
    name: "nn-cover-and-icon",
    target: ",window.__KODERA_RL__.RL_COVER_SVG],wf=[_e,et,yi,fa,mr];",
    replacement:
      ",window.__KODERA_RL__.RL_COVER_SVG,window.__KODERA_NN__.NN_COVER_SVG],wf=[_e,et,yi,fa,mr,B];"
  },
  {
    name: "nn-badge-art-CR",
    target: "CR.splice(4,0,window.__KODERA_RL__.RL_BADGE_SVG);",
    replacement:
      "CR.splice(4,0,window.__KODERA_RL__.RL_BADGE_SVG,window.__KODERA_NN__.NN_BADGE_SVG);"
  },
  {
    name: "nn-user-init",
    target: "xl(),window.__KODERA_RL__.rlInitState()][e])}var vu=(e=`7A`)=>({group:e,labs:[0,1,2,3,4].map(_u)})",
    replacement:
      "xl(),window.__KODERA_RL__.rlInitState(),window.__KODERA_NN__.nnInitState()][e])}var vu=(e=`7A`)=>({group:e,labs:[0,1,2,3,4,5].map(_u)})"
  },
  {
    name: "nn-storage-migration",
    target:
      "if(e?.version===3&&[3,4,5].includes(e.users?.[e.who]?.labs?.length)&&e.groups?.[e.users[e.who].group]){Object.assign(U,e),U.settings={...bu().settings,...U.settings,present:!1};for(let e of Object.values(U.users)){if(e.labs.length===3){let t=t=>e.labs.every(e=>t.every(t=>e.marks?.[t]));e.legacyAwards=[t([4,5]),e.labs.every(e=>Object.values(e.attempts||{}).filter(e=>e.last===0).length===12),t([0,1,2,3])]}e.labs=[0,1,2,3,4].map(t=>({..._u(t),...e.labs[t],running:!1,hold:!1,paused:!1,playing:!1,sorting:!1,training:!1,velocity:0,waiting:!1}))}}",
    replacement:
      "if(e?.version===3&&[3,4,5,6].includes(e.users?.[e.who]?.labs?.length)&&e.groups?.[e.users[e.who].group]){Object.assign(U,e),U.settings={...bu().settings,...U.settings,present:!1};for(let e of Object.values(U.users)){if(e.labs.length===3){let t=t=>e.labs.every(e=>t.every(t=>e.marks?.[t]));e.legacyAwards=[t([4,5]),e.labs.every(e=>Object.values(e.attempts||{}).filter(e=>e.last===0).length===12),t([0,1,2,3])]}e.labs=[0,1,2,3,4,5].map(t=>({..._u(t),...e.labs[t],running:!1,hold:!1,paused:!1,playing:!1,sorting:!1,training:!1,velocity:0,waiting:!1}))}}"
  },
  {
    name: "nn-main-router",
    target: "k=[hI,EL,xP,sm,rlScene][_]|",
    replacement: "k=[hI,EL,xP,sm,rlScene,nnScene][_]|"
  },
  {
    name: "nn-lab-wrapper-subtabs",
    target:
      "p=t===3&&o?o===`feed`?0:rf[3].indexOf(o):t===4&&o?o===`arena`?0:rf[4].indexOf(o):n.mission;x.useLayoutEffect(()=>{t>=3&&p>=0&&p!==n.mission&&r({mission:p})},[o]);let m=p,h=hf[t];wf[t];let g=()=>u(null);function _(e){let a=bf(n,t,e);t===3&&s(`social/`+(rf[3][e]||`feed`)),t===4&&s(`rl/`+(rf[4][e]||`arena`)),r(a,`selectMission`,null,e+``),f(i.level===0),g()}",
    replacement:
      "p=t===3&&o?o===`feed`?0:rf[3].indexOf(o):t===4&&o?o===`arena`?0:rf[4].indexOf(o):t===5&&o?o===`studio`?0:rf[5].indexOf(o):n.mission;x.useLayoutEffect(()=>{t>=3&&p>=0&&p!==n.mission&&r({mission:p})},[o]);let m=p,h=hf[t];wf[t];let g=()=>u(null);function _(e){let a=bf(n,t,e);t===3&&s(`social/`+(rf[3][e]||`feed`)),t===4&&s(`rl/`+(rf[4][e]||`arena`)),t===5&&s(`brain/`+(rf[5][e]||`studio`)),r(a,`selectMission`,null,e+``),f(i.level===0),g()}"
  },
  {
    name: "nn-home-total-24",
    target: "W.jsxs(`small`,{children:[i,`/20 `,G(`ana görev|core missions`)]})",
    replacement: "W.jsxs(`small`,{children:[i,`/24 `,G(`ana görev|core missions`)]})"
  },
  {
    name: "nn-home-quick-label",
    target: "G(t===3?`Sosyal akış|Social feed`:t===4?`Oyun Zekâsı|RL Arena`:af[t][1])",
    replacement:
      "G(t===3?`Sosyal akış|Social feed`:t===4?`Oyun Zekâsı|RL Arena`:t===5?`Yapay Beyin|Neural 3D`:af[t][1])"
  },
  {
    name: "nn-home-intro-copy",
    target:
      "Robot eğit, şehirde sürüşe çık, metin üret, sosyal akışını kur veya oyun yapay zekânı ödüllerle eğit.|Train a robot, drive in 3D, build text, shape a feed or train an RL game agent.",
    replacement:
      "Robot eğit, 3B şehirde sür, metin üret, sosyal akış kur, oyun ajanı yetiştir veya 3B yapay beyin tasarla.|Train a robot, drive in 3D, build text, shape a feed, train an RL agent or craft a 3D neural brain."
  },
  {
    name: "nn-progress-9-badges",
    target: "[fR(e),`/8 `,G(`rozet|badges`)]",
    replacement: "[fR(e),`/9 `,G(`rozet|badges`)]"
  },
  {
    name: "nn-certificate-9-badges",
    target: "fR(t),`/7 `,G(`rozet|badges`)",
    replacement: "fR(t),`/9 `,G(`rozet|badges`)"
  },
  {
    name: "nn-certificate-legacy-offset",
    target: "t.legacyAwards?.[n-4]&&dR(t)[n][1]===[6,36,12][n-4]",
    replacement: "t.legacyAwards?.[n-6]&&dR(t)[n][1]===[6,36,12][n-6]"
  },
  {
    name: "nn-progress-24-h2",
    target: "m===20?`Keşif kupası senin!|The trophy is yours!`",
    replacement: "m===24?`Keşif kupası senin!|The trophy is yours!`"
  },
  {
    name: "nn-progress-24-summary",
    target:
      "[m,`/20 `,G(`ana görev|core missions`),` · `,nR(e),`/10 `,G(`ek deney|extras`)]",
    replacement:
      "[m,`/24 `,G(`ana görev|core missions`),` · `,nR(e),`/12 `,G(`ek deney|extras`)]"
  },
  {
    name: "nn-badges-uR-dR",
    target:
      "`Oyun Zekâsı Arenası’nda dört ana görevi tamamla.|Complete four core Game AI Arena missions.`,`Beş laboratuvarda on ek deneyi tamamla.|Complete ten extra experiments across the labs.`,`60 sorunun hepsini doğru yanıtla. Yanlışlarını yeniden çözebilirsin.|Answer all 60 questions correctly. You can retry missed questions.`,`20 ana görevin hepsini tamamla.|Complete all 20 core missions.`],dR=e=>[...e.labs.map(e=>[_f(e),4]),[nR(e),10],[iR(e).last,60],[tR(e),20]].map((t,n)=>e.legacyAwards?.[n-5]&&t[0]<t[1]?[[6,36,12][n-5],[6,36,12][n-5]]:t)",
    replacement:
      "`Oyun Zekâsı Arenası’nda dört ana görevi tamamla.|Complete four core Game AI Arena missions.`,`Yapay Beyin Stüdyosu’nda dört ana görevi tamamla.|Complete four core Neural Brain Studio missions.`,`Altı laboratuvarda on iki ek deneyi tamamla.|Complete twelve extra experiments across the labs.`,`72 sorunun hepsini doğru yanıtla. Yanlışlarını yeniden çözebilirsin.|Answer all 72 questions correctly. You can retry missed questions.`,`24 ana görevin hepsini tamamla.|Complete all 24 core missions.`],dR=e=>[...e.labs.map(e=>[_f(e),4]),[nR(e),12],[iR(e).last,72],[tR(e),24]].map((t,n)=>e.legacyAwards?.[n-6]&&t[0]<t[1]?[[6,36,12][n-6],[6,36,12][n-6]]:t)"
  },
  {
    name: "nn-certificate-descriptions",
    target:
      "`Beş laboratuvardaki on ek deneyi tamamladı.|Completed all ten extra experiments across five labs.`,`Beş laboratuvardaki 60 sorunun her birini doğru yanıtladı.|Answered all 60 questions across five labs correctly.`,`Beş laboratuvarda 20 ana görevi tamamladı.|Completed all 20 main missions across five labs.`]",
    replacement:
      "`3B yapay sinir ağı kurdu, geri yayılım dalgalarını inceledi ve aşırı öğrenme tuzağını çözdü.|Built a 3D neural network, explored backpropagation waves and solved the overfitting trap.`,`Altı laboratuvardaki on iki ek deneyi tamamladı.|Completed all twelve extra experiments across six labs.`,`Altı laboratuvardaki 72 sorunun her birini doğru yanıtladı.|Answered all 72 questions across six labs correctly.`,`Altı laboratuvarda 24 ana görevi tamamladı.|Completed all 24 main missions across six labs.`]"
  },
  {
    name: "nn-teacher-roster-header",
    target:
      "[`Takma ad|Nickname`,`Görev|Assigned`,`Model|Model`,`Şehir|City`,`Dil|Language`,`Sosyal|Social`,`Ajan|Arena`,`İlk → Son|First → Last`,`XP`,`Son etkinlik|Last event`]",
    replacement:
      "[`Takma ad|Nickname`,`Görev|Assigned`,`Model|Model`,`Şehir|City`,`Dil|Language`,`Sosyal|Social`,`Ajan|Arena`,`Beyin|Brain`,`İlk → Son|First → Last`,`XP`,`Son etkinlik|Last event`]"
  },
  {
    name: "nn-printable-roster-L6",
    target:
      "[`Takma ad|Nickname`,`Görev|Assigned`,`L1`,`L2`,`L3`,`L4`,`L5`,`XP`,`İlk|First`,`Son|Latest`,`Süre|Time`]",
    replacement:
      "[`Takma ad|Nickname`,`Görev|Assigned`,`L1`,`L2`,`L3`,`L4`,`L5`,`L6`,`XP`,`İlk|First`,`Son|Latest`,`Süre|Time`]"
  },
  {
    name: "nn-printable-roster-tip",
    target: "L1–L5 her laboratuvarın dört ana görevini gösterir.",
    replacement: "L1–L6 her laboratuvarın dört ana görevini gösterir."
  },
  {
    name: "nn-vR-metrics",
    target:
      "if(t===4){return[[`Eğitim turu|Episodes`,e.episodes||0],[`Hedef başarısı|Goal rate`,(e.goalRate||0)+`%`],[`En iyi adım|Best steps`,e.bestSteps||`—`],[`Ödül tuzağı|Reward trap`,e.hackFixed?G(`Çözüldü|Fixed`):`—`]]}",
    replacement:
      "if(t===4){return[[`Eğitim turu|Episodes`,e.episodes||0],[`Hedef başarısı|Goal rate`,(e.goalRate||0)+`%`],[`En iyi adım|Best steps`,e.bestSteps||`—`],[`Ödül tuzağı|Reward trap`,e.hackFixed?G(`Çözüldü|Fixed`):`—`]]}if(t===5){return[[`Eğitim adımı|Epochs`,e.epochs||0],[`En iyi doğruluk|Best accuracy`,(e.bestAcc||0)+`%`],[`Geri yayılım|Backprop`,e.backpropSteps||0],[`Aşırı öğrenme|Overfit fix`,e.overfitFixed?G(`Çözüldü|Fixed`):`—`]]}"
  },
  {
    name: "nn-bR-event-labels",
    target: "var bR={rlTrain:`Ajan eğitildi|Agent trained`,",
    replacement:
      "var bR={nnFirst:`İlk nöron ayarlandı|First neuron tuned`,nnTrain:`Sinir ağı eğitildi|Neural net trained`,nnLayers:`Gizli katman deneyi|Hidden layer test`,nnBackprop:`Geri yayılım adımı|Backprop step`,nnOverfit:`Aşırı öğrenme sınavı|Overfitting exam`,nnCustom:`Özel veri ağı|Custom neural net`,nnDuel:`Ağ düellosu|Network duel`,rlTrain:`Ajan eğitildi|Agent trained`,"
  },
  {
    name: "nn-progress-quiz-72",
    target: "W.jsxs(`strong`,{className:`push`,children:[p.n,`/48`]})",
    replacement: "W.jsxs(`strong`,{className:`push`,children:[p.n,`/72`]})"
  },
  {
    name: "nn-xR-event-details",
    target: "[`rlTrain`,`rlRollout`,`rlExplore`,`rlHack`,`rlCustom`,",
    replacement:
      "[`nnFirst`,`nnTrain`,`nnLayers`,`nnBackprop`,`nnOverfit`,`nnCustom`,`nnDuel`,`rlTrain`,`rlRollout`,`rlExplore`,`rlHack`,`rlCustom`,"
  }
];
