/**
 * Kodera AI Lab — Lab 5 (Oyun Zekâsı Arenası / Reinforcement Learning) Core Integration Patches
 *
 * Wires Lab 5 (index 4, slug `rl`) seamlessly into:
 *   - Routes & sub-tabs (`ff`, `rf`, `af`, `of`, `sf`, `pf`, `vF`, main router `k`)
 *   - Curriculum, quizzes & teacher lesson guide (`hf`, `oF`, `uF`, `wf`, `Cf`, `CR`)
 *   - Storage initialization & backward-compatible migration (`_u`, `vu`, `Tu`)
 *   - Home, Progress, Badges, Certificates & Teacher Panel (`ep`, `eB`, `uR`, `dR`, `vR`, `yR`, `bR`, `xR`, `rosterP`)
 */

export const RL_LAB_PATCHES = [
  {
    name: "rl-rf-routes",
    target: "[``,`signals`,`bubble`,`build`,`compare`,`history`,`feed`]],af=[",
    replacement:
      "[``,`signals`,`bubble`,`build`,`compare`,`history`,`feed`],[``,`explore`,`hack`,`builder`,`duel`,`policy`,`arena`]],af=["
  },
  {
    name: "rl-af-mode-names",
    target: "`A/B testi|A/B test`,`Dijital izler|Footprints`]],of=[",
    replacement:
      "`A/B testi|A/B test`,`Dijital izler|Footprints`],[`İlk labirent|First maze`,`Keşif oranı|Explore rate`,`Ödül tuzağı|Reward trap`,`Haritam|My map`,`Ajan düellosu|Agent duel`,`Q-Tablosu|Q-Table`]],of=["
  },
  {
    name: "rl-of-quick-links",
    target: "of=[`training/photo`,`city/town`,`llm/mini`,`social/feed`],sf=[",
    replacement:
      "of=[`training/photo`,`city/town`,`llm/mini`,`social/feed`,`rl/arena`],sf=["
  },
  {
    name: "rl-sf-card-descriptions",
    target:
      "Watch clips, find out why your recommendations change and build your own feed.`],cf={",
    replacement:
      "Watch clips, find out why your recommendations change and build your own feed.`,`Ödül ve ceza ile öğrenen bir robotu eğit, keşif oranını sına ve kendi parkurunu tasarla.|Train a robot with rewards and penalties, test exploration and design your own arena.`],cf={"
  },
  {
    name: "rl-ff-slugs",
    target: "ff=[`training`,`city`,`llm`,`social`],pf=[",
    replacement: "ff=[`training`,`city`,`llm`,`social`,`rl`],pf=["
  },
  {
    name: "rl-pf-metadata",
    target: "`Akış tasarımcısı|Feed designer`]],mf=[",
    replacement:
      "`Akış tasarımcısı|Feed designer`],[`Oyun Zekâsı Arenası|Game AI Arena`,`Pekiştirmeli öğrenme|Reinforcement learning`,`Bir ajana deneme-yanılma ile ödülleri toplayıp hedefe ulaşmayı öğret.|Teach an agent to reach the goal through trial, error and rewards.`,`5–8`,`Ajan tasarımcısı|Agent designer`]],mf=["
  },
  {
    name: "rl-hf-missions",
    target: "]],lf],gf=(e,t)=>",
    replacement: "]],lf,window.__KODERA_RL__.RL_MISSIONS],gf=(e,t)=>"
  },
  {
    name: "rl-teacher-guide-oF",
    target: "},uf],sF=[",
    replacement: "},uf,window.__KODERA_RL__.RL_TEACHER_GUIDE],sF=["
  },
  {
    name: "rl-quiz-bank-uF",
    target: "]],df],dF=",
    replacement: "]],df,window.__KODERA_RL__.RL_QUIZZES],dF="
  },
  {
    name: "rl-cover-and-icon",
    target: "],wf=[_e,et,yi,fa];",
    replacement: ",window.__KODERA_RL__.RL_COVER_SVG],wf=[_e,et,yi,fa,mr];"
  },
  {
    name: "rl-badge-art-CR",
    target: "];function wR({p:e,i:t,onClick:n})",
    replacement:
      "];CR.splice(4,0,window.__KODERA_RL__.RL_BADGE_SVG);function wR({p:e,i:t,onClick:n})"
  },
  {
    name: "rl-user-init",
    target: "xl()][e])}var vu=(e=`7A`)=>({group:e,labs:[0,1,2,3].map(_u)})",
    replacement:
      "xl(),window.__KODERA_RL__.rlInitState()][e])}var vu=(e=`7A`)=>({group:e,labs:[0,1,2,3,4].map(_u)})"
  },
  {
    name: "rl-storage-migration",
    target:
      "if(e?.version===3&&[3,4].includes(e.users?.[e.who]?.labs?.length)&&e.groups?.[e.users[e.who].group]){Object.assign(U,e),U.settings={...bu().settings,...U.settings,present:!1};for(let e of Object.values(U.users)){if(e.labs.length===3){let t=t=>e.labs.every(e=>t.every(t=>e.marks?.[t]));e.legacyAwards=[t([4,5]),e.labs.every(e=>Object.values(e.attempts||{}).filter(e=>e.last===0).length===12),t([0,1,2,3])]}e.labs=[0,1,2,3].map(t=>({..._u(t),...e.labs[t],running:!1,hold:!1,paused:!1,playing:!1,sorting:!1,training:!1,velocity:0,waiting:!1}))}}",
    replacement:
      "if(e?.version===3&&[3,4,5].includes(e.users?.[e.who]?.labs?.length)&&e.groups?.[e.users[e.who].group]){Object.assign(U,e),U.settings={...bu().settings,...U.settings,present:!1};for(let e of Object.values(U.users)){if(e.labs.length===3){let t=t=>e.labs.every(e=>t.every(t=>e.marks?.[t]));e.legacyAwards=[t([4,5]),e.labs.every(e=>Object.values(e.attempts||{}).filter(e=>e.last===0).length===12),t([0,1,2,3])]}e.labs=[0,1,2,3,4].map(t=>({..._u(t),...e.labs[t],running:!1,hold:!1,paused:!1,playing:!1,sorting:!1,training:!1,velocity:0,waiting:!1}))}}"
  },
  {
    name: "rl-main-router",
    target: "k=[hI,EL,xP,sm][_]|",
    replacement: "k=[hI,EL,xP,sm,rlScene][_]|"
  },
  {
    name: "rl-lab-wrapper-subtabs",
    target:
      "c=t===3?0:Math.max(0,rf[t].indexOf(o)),[l,u]=x.useState(null),[d,f]=x.useState(i.level===0),p=t===3&&o?o===`feed`?0:rf[3].indexOf(o):n.mission;x.useLayoutEffect(()=>{t===3&&p>=0&&p!==n.mission&&r({mission:p})},[o]);let m=p,h=hf[t];wf[t];let g=()=>u(null);function _(e){let a=bf(n,t,e);t===3&&s(`social/`+(rf[3][e]||`feed`)),r(a,`selectMission`,null,e+``),f(i.level===0),g()}",
    replacement:
      "c=t>=3?0:Math.max(0,rf[t].indexOf(o)),[l,u]=x.useState(null),[d,f]=x.useState(i.level===0),p=t===3&&o?o===`feed`?0:rf[3].indexOf(o):t===4&&o?o===`arena`?0:rf[4].indexOf(o):n.mission;x.useLayoutEffect(()=>{t>=3&&p>=0&&p!==n.mission&&r({mission:p})},[o]);let m=p,h=hf[t];wf[t];let g=()=>u(null);function _(e){let a=bf(n,t,e);t===3&&s(`social/`+(rf[3][e]||`feed`)),t===4&&s(`rl/`+(rf[4][e]||`arena`)),r(a,`selectMission`,null,e+``),f(i.level===0),g()}"
  },
  {
    name: "rl-lab-wrapper-hide-iF",
    target: "t!==3&&W.jsx(iF,{mode:c}),",
    replacement: "t<3&&W.jsx(iF,{mode:c}),"
  },
  {
    name: "rl-home-total-20",
    target: "W.jsxs(`small`,{children:[i,`/16 `,G(`ana görev|core missions`)]})",
    replacement: "W.jsxs(`small`,{children:[i,`/20 `,G(`ana görev|core missions`)]})"
  },
  {
    name: "rl-home-quick-label",
    target: "G(t===3?`Sosyal akış|Social feed`:af[t][1])",
    replacement:
      "G(t===3?`Sosyal akış|Social feed`:t===4?`Oyun Zekâsı|RL Arena`:af[t][1])"
  },
  {
    name: "rl-home-intro-copy",
    target:
      "Robot eğit, şehirde sürüşe çık, metin üret veya kendi sosyal medya akışını tasarla.|Train a robot, drive in the city, generate text or design your own social feed.",
    replacement:
      "Robot eğit, şehirde sürüşe çık, metin üret, sosyal akışını kur veya oyun yapay zekânı ödüllerle eğit.|Train a robot, drive in 3D, build text, shape a feed or train an RL game agent."
  },
  {
    name: "rl-progress-8-badges",
    target: "[fR(e),`/7 `,G(`rozet|badges`)]",
    replacement: "[fR(e),`/8 `,G(`rozet|badges`)]"
  },
  {
    name: "rl-progress-20-h2",
    target: "m===16?`Keşif kupası senin!|The trophy is yours!`",
    replacement: "m===20?`Keşif kupası senin!|The trophy is yours!`"
  },
  {
    name: "rl-progress-20-summary",
    target:
      "[m,`/16 `,G(`ana görev|core missions`),` · `,nR(e),`/8 `,G(`ek deney|extras`)]",
    replacement:
      "[m,`/20 `,G(`ana görev|core missions`),` · `,nR(e),`/10 `,G(`ek deney|extras`)]"
  },
  {
    name: "rl-badges-uR-dR",
    target:
      "`Sosyal medya laboratuvarında dört ana görevi tamamla.|Complete four core social media missions.`,`Dört laboratuvarda sekiz ek deneyi tamamla.|Complete eight extra experiments across the labs.`,`48 sorunun hepsini doğru yanıtla. Yanlışlarını yeniden çözebilirsin.|Answer all 48 questions correctly. You can retry missed questions.`,`16 ana görevin hepsini tamamla.|Complete all 16 core missions.`],dR=e=>[...e.labs.map(e=>[_f(e),4]),[nR(e),8],[iR(e).last,48],[tR(e),16]].map((t,n)=>e.legacyAwards?.[n-4]&&t[0]<t[1]?[[6,36,12][n-4],[6,36,12][n-4]]:t)",
    replacement:
      "`Sosyal medya laboratuvarında dört ana görevi tamamla.|Complete four core social media missions.`,`Oyun Zekâsı Arenası’nda dört ana görevi tamamla.|Complete four core Game AI Arena missions.`,`Beş laboratuvarda on ek deneyi tamamla.|Complete ten extra experiments across the labs.`,`60 sorunun hepsini doğru yanıtla. Yanlışlarını yeniden çözebilirsin.|Answer all 60 questions correctly. You can retry missed questions.`,`20 ana görevin hepsini tamamla.|Complete all 20 core missions.`],dR=e=>[...e.labs.map(e=>[_f(e),4]),[nR(e),10],[iR(e).last,60],[tR(e),20]].map((t,n)=>e.legacyAwards?.[n-5]&&t[0]<t[1]?[[6,36,12][n-5],[6,36,12][n-5]]:t)"
  },
  {
    name: "rl-certificate-descriptions",
    target:
      "`Dört laboratuvardaki sekiz ek deneyi tamamladı.|Completed all eight extra experiments across four labs.`,`Dört laboratuvardaki 48 sorunun her birini doğru yanıtladı.|Answered all 48 questions across four labs correctly.`,`Dört laboratuvarda 16 ana görevi tamamladı.|Completed all 16 main missions across four labs.`]",
    replacement:
      "`Pekiştirmeli öğrenme ajanı eğitti, ödül tuzağını çözdü ve kendi parkurunu tasarladı.|Trained an RL agent, solved reward hacking and built a custom arena.`,`Beş laboratuvardaki on ek deneyi tamamladı.|Completed all ten extra experiments across five labs.`,`Beş laboratuvardaki 60 sorunun her birini doğru yanıtladı.|Answered all 60 questions across five labs correctly.`,`Beş laboratuvarda 20 ana görevi tamamladı.|Completed all 20 main missions across five labs.`]"
  },
  {
    name: "rl-printable-roster-L5",
    target:
      "[`Takma ad|Nickname`,`Görev|Assigned`,`L1`,`L2`,`L3`,`L4`,`XP`,`İlk|First`,`Son|Latest`,`Süre|Time`]",
    replacement:
      "[`Takma ad|Nickname`,`Görev|Assigned`,`L1`,`L2`,`L3`,`L4`,`L5`,`XP`,`İlk|First`,`Son|Latest`,`Süre|Time`]"
  },
  {
    name: "rl-printable-roster-tip",
    target: "L1–L4 her laboratuvarın dört ana görevini gösterir.",
    replacement: "L1–L5 her laboratuvarın dört ana görevini gösterir."
  },
  {
    name: "rl-vR-metrics",
    target:
      "if(t===3){let t=nu(tu(e.trail,e.policy,e.own));return[[`Karar|Decisions`,e.trail.length],[`İlk 8 konu|Topics in top 8`,t.variety+`/8`],[`En büyük pay|Largest share`,K(t.share)],[`Kural sınaması|Rule tests`,e.tests]]}",
    replacement:
      "if(t===3){let t=nu(tu(e.trail,e.policy,e.own));return[[`Karar|Decisions`,e.trail.length],[`İlk 8 konu|Topics in top 8`,t.variety+`/8`],[`En büyük pay|Largest share`,K(t.share)],[`Kural sınaması|Rule tests`,e.tests]]}if(t===4){return[[`Eğitim turu|Episodes`,e.episodes||0],[`Hedef başarısı|Goal rate`,(e.goalRate||0)+`%`],[`En iyi adım|Best steps`,e.bestSteps||`—`],[`Ödül tuzağı|Reward trap`,e.hackFixed?G(`Çözüldü|Fixed`):`—`]]}"
  },
  {
    name: "rl-bR-event-labels",
    target: "var bR={feedAction:`Klip kararı|Clip choice`,",
    replacement:
      "var bR={rlTrain:`Ajan eğitildi|Agent trained`,rlRollout:`Öğrenilen yol izlendi|Learned path played`,rlExplore:`Keşif deneyi|Exploration trial`,rlHack:`Ödül tuzağı testi|Reward trap test`,rlCustom:`Özel parkur sınandı|Custom arena tested`,rlDuel:`Ajan düellosu|Agent duel`,rlPolicy:`Q-Tablosu incelendi|Q-Table inspected`,feedAction:`Klip kararı|Clip choice`,"
  },
  {
    name: "rl-xR-event-details",
    target: "[`feedWatch`,`feedBubble`,`feedApply`,`feedBuild`,`feedAB`,",
    replacement:
      "[`rlTrain`,`rlRollout`,`rlExplore`,`rlHack`,`rlCustom`,`feedWatch`,`feedBubble`,`feedApply`,`feedBuild`,`feedAB`,"
  }
];
