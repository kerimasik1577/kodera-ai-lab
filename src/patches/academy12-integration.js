/**
 * Kodera AI Lab — 12-Week / 12-Lab Full Academy Integration Patches
 *
 * Applied AFTER GAL_LAB_PATCHES to expand the platform cleanly from 7 -> 12 labs
 * AND organize the Home Page into 4 Pedagogical Units × 3 Weeks (Hafta 01 → Hafta 12)
 * while preserving stable internal lab storage indices (0..11) for 100% backward compatibility:
 *   - Ünite 1 · Veri ve Öğrenme (Hafta 1–3):      [0] Model Atölyesi, [6] Anlam Galaksisi, [5] Yapay Beyin Stüdyosu
 *   - Ünite 2 · Duyular ve Hareket (Hafta 4–6):   [1] Otonom Şehir,   [7] Ses Dalgası & Müzik AI, [4] Oyun Zekâsı Arenası
 *   - Ünite 3 · Üretken AI ve Akışlar (Hafta 7–9):[2] Dil Modelinin İçinde, [8] Hayalden Görsele, [3] Sosyal Medya Algoritması
 *   - Ünite 4 · Güvenlik, Etik & Büyük Final (Hafta 10–12): [9] Gerçek mi, Yapay mı?, [10] Adil Yapay Zekâ Mahkemesi, [11] Akıllı Sistem Mucidi
 *
 * Totals across the complete 12-Lab Academy:
 *   - 48 core missions (12 × 4) · 24 extra experiments (12 × 2) · 144 quiz questions (12 × 12) · 15 badges (12 lab + 3 academy awards)
 */

export const ACADEMY12_PATCHES = [
  {
    name: "a12-rf-routes",
    target: "[``,`elbow`,`embed`,`anomaly`,`sandbox`,`duel`,`cluster`]],af=[",
    replacement:
      "[``,`elbow`,`embed`,`anomaly`,`sandbox`,`duel`,`cluster`]," +
      "[``,`command`,`denoise`,`compose`,`clone`,`duel`,`wave`]," +
      "[``,`latent`,`cfg`,`seed`,`studio`,`duel`,`denoise`]," +
      "[``,`mirror`,`watermark`,`bot`,`cases`,`duel`,`shadow`]," +
      "[``,`vision`,`proxy`,`privacy`,`human`,`duel`,`bias`]," +
      "[``,`avoid`,`rescue`,`architect`,`scale`,`duel`,`boids`]],af=["
  },
  {
    name: "a12-af-mode-names",
    target: "`Kendi galaksim|My galaxy`,`Başlangıç tuzağı|Start trap`]],of=[",
    replacement:
      "`Kendi galaksim|My galaxy`,`Başlangıç tuzağı|Start trap`]," +
      "[`Ses dağı|Sound mountain`,`Komut tanı|Voice cmd`,`Gürültü filtresi|Denoise`,`AI Besteci|AI Composer`,`Ses klonu|Voice clone`,`Gürültü komutu değiştirir mi?|Does noise change the command?`]," +
      "[`Gürültüden şekle|Noise to shape`,`Kavram uzayı|Concept space`,`Tarife bağlılık|Prompt guidance`,`Başlangıç numarası|Starting number`,`Kendi görselimi oluşturuyorum|Create my own image`,`Adım düellosu|Step duel`]," +
      "[`Gölge avı|Shadow physics`,`Ayna testi|Mirror test`,`Fotoğrafın geçmişini araştır|Investigate photo history`,`Bot dedektifi|Bot swarm`,`Büyük sınav|Case exam`,`Dedektif düellosu|Forensic duel`]," +
      "[`Geçmiş önyargı|Historical bias`,`Işık adaleti|Lighting bias`,`Gizli ipucu|Proxy leak`,`Gizlilik kalkanı|Privacy shield`,`İnsan onayı|Human loop`,`Adalet düellosu|Fairness duel`]," +
      "[`Sürü kuralları|Boids rules`,`Fırtınadan kaç|Storm avoid`,`Ada kurtarma|Island rescue`,`12 hafta final|Capstone`,`Sürü ölçeği|Swarm scale`,`Final düellosu|Grand duel`]],of=["
  },
  {
    name: "a12-of-quick-links",
    target: "of=[`training/photo`,`city/town`,`llm/mini`,`social/feed`,`rl/arena`,`brain/studio`,`galaxy/cluster`],sf=[",
    replacement:
      "of=[`training/photo`,`city/town`,`llm/mini`,`social/feed`,`rl/arena`,`brain/studio`,`galaxy/cluster`,`sound/wave`,`diff/denoise`,`detective/shadow`,`fair/bias`,`swarm/boids`],sf=["
  },
  {
    name: "a12-sf-card-descriptions",
    target:
      "Group unlabeled stars with 3D magnets, explore word vectors and catch anomalies with a 3D radar.`],cf={",
    replacement:
      "Group unlabeled stars with 3D magnets, explore word vectors and catch anomalies with a 3D radar.`," +
      "`3B ses dalgalarını dinle, yapay zekâya komut öğret, gürültüyü filtrele ve AI ile melodi bestele.|Hear 3D sound waves, teach voice commands, filter noise and compose melodies with AI.`," +
      "`Saf 3B gürültü bulutundan adım adım şekiller çıkar, kavramları karıştır ve CFG ayarını keşfet.|Denoise 3D point clouds into shapes, blend latent concepts and tune prompt CFG live.`," +
      "`3B güneş gölgelerini, ayna yansımalarını, C2PA filigranını ve bot sürülerini inceleyip sahteleri yakala.|Inspect 3D shadow physics, mirrors, C2PA watermarks and bot swarms to spot fakes.`," +
      "`3B Adalet Terazisi’nde önyargılı veriyi düzelt, gizli ipuçlarını bul ve kişisel verileri kalkanla koru.|Fix biased datasets on a 3D Justice Scale, catch proxy leaks and guard private data.`," +
      "`3B Eko-Ada üzerinde 14 Koda kurtarma dronunu Boids kurallarıyla yönet ve 12 haftalık final sistemini kur!|Command 14 Koda drones over a 3D Eco-Island with Boids rules and build your 12-week capstone!`],cf={"
  },
  {
    name: "a12-ff-slugs",
    target: "ff=[`training`,`city`,`llm`,`social`,`rl`,`brain`,`galaxy`],pf=[",
    replacement:
      "ff=[`training`,`city`,`llm`,`social`,`rl`,`brain`,`galaxy`,`sound`,`diff`,`detective`,`fair`,`swarm`],pf=["
  },
  {
    name: "a12-pf-metadata",
    target: "`Galaksi kaşifi|Galaxy explorer`]],mf=[",
    replacement:
      "`Galaksi kaşifi|Galaxy explorer`]," +
      "[`Ses Dalgası & Müzik AI|Sound Wave & Music AI`,`Ses ve müzik zekâsı|Audio & music AI`,`3B spektrogramda ses dalgalarını gör, komut sınıflandır, gürültüyü sil ve Markov AI ile melodi üret.|See 3D spectrograms, classify voice commands, denoise audio and compose melodies with AI.`,`5–8`,`Ses mühendisi|Sound engineer`]," +
      "[`Hayalden Görsele|Prompt to Visual 3D`,`Difüzyon ve üretken sanat|Diffusion & generative art`,`Gürültüden 3B şekiller üreten difüzyon modelini yönet, latent uzayda kavram birleştir ve CFG gücünü test et.|Guide a 3D diffusion model from noise to shape, morph latent concepts and test CFG scale.`,`5–8`,`Hayal mimarı|Dream architect`]," +
      "[`Gerçek mi, Yapay mı?|Real or AI? Detective`,`Deepfake ve doğrulama|Deepfake & verification`,`3B ışık/gölge fiziği, ayna testi, C2PA filigran tarayıcısı ve bot sürüsü analiziyle yapay sahteciliği yakala.|Catch AI fakes using 3D shadow physics, mirror checks, C2PA watermarks and bot analysis.`,`5–8`,`Gerçeklik dedektifi|Truth detective`]," +
      "[`Adil Yapay Zekâ Mahkemesi|Fair AI Courtroom`,`Etik, adalet ve gizlilik|Ethics, fairness & privacy`,`3B Adalet Terazisi’nde veri önyargısını ve gizli proxy sızıntılarını düzelt, gizlilik kalkanıyla verileri koru.|Balance a 3D Justice Scale by fixing dataset & proxy bias and protecting private info.`,`5–8`,`Etik koruyucu|Ethics guardian`]," +
      "[`Akıllı Sistem Mucidi|Smart System Inventor`,`Sürü zekâsı & Büyük Final|Swarm AI & Grand Finale`,`3B Eko-Ada’da 14 kurtarma dronunu Boids kurallarıyla yönet ve 12 haftalık yapay zekâ akademisini tamamla!|Lead 14 rescue drones over a 3D Eco-Island using Boids rules and complete the 12-week academy!`,`5–8`,`Akademi mucidi|Academy inventor`]],mf=["
  },
  {
    name: "a12-hf-missions",
    target: "window.__KODERA_GAL__.GAL_MISSIONS],gf=(e,t)=>",
    replacement:
      "window.__KODERA_GAL__.GAL_MISSIONS,window.__KODERA_SND__.SND_MISSIONS,window.__KODERA_DIFF__.DIFF_MISSIONS,window.__KODERA_DET__.DET_MISSIONS,window.__KODERA_FAIR__.FAIR_MISSIONS,window.__KODERA_SWARM__.SWARM_MISSIONS],gf=(e,t)=>"
  },
  {
    name: "a12-teacher-guide-oF",
    target: "window.__KODERA_GAL__.GAL_TEACHER_GUIDE],sF=[",
    replacement:
      "window.__KODERA_GAL__.GAL_TEACHER_GUIDE,window.__KODERA_SND__.SND_TEACHER_GUIDE,window.__KODERA_DIFF__.DIFF_TEACHER_GUIDE,window.__KODERA_DET__.DET_TEACHER_GUIDE,window.__KODERA_FAIR__.FAIR_TEACHER_GUIDE,window.__KODERA_SWARM__.SWARM_TEACHER_GUIDE],sF=["
  },
  {
    name: "a12-quiz-bank-uF",
    target: "window.__KODERA_GAL__.GAL_QUIZZES],dF=",
    replacement:
      "window.__KODERA_GAL__.GAL_QUIZZES,window.__KODERA_SND__.SND_QUIZZES,window.__KODERA_DIFF__.DIFF_QUIZZES,window.__KODERA_DET__.DET_QUIZZES,window.__KODERA_FAIR__.FAIR_QUIZZES,window.__KODERA_SWARM__.SWARM_QUIZZES],dF="
  },
  {
    name: "a12-cover-and-icon",
    target: ",window.__KODERA_GAL__.GAL_COVER_SVG],wf=[_e,et,yi,fa,mr,B,ca];",
    replacement:
      ",window.__KODERA_GAL__.GAL_COVER_SVG,window.__KODERA_SND__.SND_COVER_SVG,window.__KODERA_DIFF__.DIFF_COVER_SVG,window.__KODERA_DET__.DET_COVER_SVG,window.__KODERA_FAIR__.FAIR_COVER_SVG,window.__KODERA_SWARM__.SWARM_COVER_SVG],wf=[_e,et,yi,fa,mr,B,ca,hn,ys,ss,vo,gc];"
  },
  {
    name: "a12-badge-art-CR",
    target: "CR.splice(4,0,window.__KODERA_RL__.RL_BADGE_SVG,window.__KODERA_NN__.NN_BADGE_SVG,window.__KODERA_GAL__.GAL_BADGE_SVG);",
    replacement:
      "CR.splice(4,0,window.__KODERA_RL__.RL_BADGE_SVG,window.__KODERA_NN__.NN_BADGE_SVG,window.__KODERA_GAL__.GAL_BADGE_SVG,window.__KODERA_SND__.SND_BADGE_SVG,window.__KODERA_DIFF__.DIFF_BADGE_SVG,window.__KODERA_DET__.DET_BADGE_SVG,window.__KODERA_FAIR__.FAIR_BADGE_SVG,window.__KODERA_SWARM__.SWARM_BADGE_SVG);"
  },
  {
    name: "a12-user-init",
    target:
      "window.__KODERA_GAL__.galInitState()][e])}var vu=(e=`7A`)=>({group:e,labs:[0,1,2,3,4,5,6].map(_u)})",
    replacement:
      "window.__KODERA_GAL__.galInitState(),window.__KODERA_SND__.sndInitState(),window.__KODERA_DIFF__.diffInitState(),window.__KODERA_DET__.detInitState(),window.__KODERA_FAIR__.fairInitState(),window.__KODERA_SWARM__.swarmInitState()][e])}var vu=(e=`7A`)=>({group:e,labs:[0,1,2,3,4,5,6,7,8,9,10,11].map(_u)})"
  },
  {
    name: "a12-storage-migration",
    target:
      "if(e?.version===3&&[3,4,5,6,7].includes(e.users?.[e.who]?.labs?.length)&&e.groups?.[e.users[e.who].group]){Object.assign(U,e),U.settings={...bu().settings,...U.settings,present:!1};for(let e of Object.values(U.users)){if(e.labs.length===3){let t=t=>e.labs.every(e=>t.every(t=>e.marks?.[t]));e.legacyAwards=[t([4,5]),e.labs.every(e=>Object.values(e.attempts||{}).filter(e=>e.last===0).length===12),t([0,1,2,3])]}e.labs=[0,1,2,3,4,5,6].map(t=>({..._u(t),...e.labs[t],running:!1,hold:!1,paused:!1,playing:!1,sorting:!1,training:!1,velocity:0,waiting:!1}))}}",
    replacement:
      "if(e?.version===3&&[3,4,5,6,7,8,9,10,11,12].includes(e.users?.[e.who]?.labs?.length)&&e.groups?.[e.users[e.who].group]){Object.assign(U,e),U.settings={...bu().settings,...U.settings,present:!1};for(let e of Object.values(U.users)){if(e.labs.length===3){let t=t=>e.labs.every(e=>t.every(t=>e.marks?.[t]));e.legacyAwards=[t([4,5]),e.labs.every(e=>Object.values(e.attempts||{}).filter(e=>e.last===0).length===12),t([0,1,2,3])]}e.labs=[0,1,2,3,4,5,6,7,8,9,10,11].map(t=>({..._u(t),...e.labs[t],running:!1,hold:!1,paused:!1,playing:!1,sorting:!1,training:!1,velocity:0,waiting:!1}))}}"
  },
  {
    name: "a12-main-router",
    target: "k=[hI,EL,xP,sm,rlScene,nnScene,galScene][_]|",
    replacement:
      "k=[hI,EL,xP,sm,rlScene,nnScene,galScene,sndScene,diffScene,detScene,fairScene,swarmScene][_]|"
  },
  {
    name: "a12-lab-wrapper-subtabs",
    target:
      "p=t===3&&o?o===`feed`?0:rf[3].indexOf(o):t===4&&o?o===`arena`?0:rf[4].indexOf(o):t===5&&o?o===`studio`?0:rf[5].indexOf(o):t===6&&o?o===`cluster`?0:rf[6].indexOf(o):n.mission;x.useLayoutEffect(()=>{t>=3&&p>=0&&p!==n.mission&&r({mission:p})},[o]);let m=p,h=hf[t];wf[t];let g=()=>u(null);function _(e){let a=bf(n,t,e);t===3&&s(`social/`+(rf[3][e]||`feed`)),t===4&&s(`rl/`+(rf[4][e]||`arena`)),t===5&&s(`brain/`+(rf[5][e]||`studio`)),t===6&&s(`galaxy/`+(rf[6][e]||`cluster`)),r(a,`selectMission`,null,e+``),f(i.level===0),g()}",
    replacement:
      "p=t===3&&o?o===`feed`?0:rf[3].indexOf(o):t===4&&o?o===`arena`?0:rf[4].indexOf(o):t===5&&o?o===`studio`?0:rf[5].indexOf(o):t===6&&o?o===`cluster`?0:rf[6].indexOf(o):t===7&&o?o===`wave`?0:rf[7].indexOf(o):t===8&&o?o===`denoise`?0:rf[8].indexOf(o):t===9&&o?o===`shadow`?0:rf[9].indexOf(o):t===10&&o?o===`bias`?0:rf[10].indexOf(o):t===11&&o?o===`boids`?0:rf[11].indexOf(o):n.mission;x.useLayoutEffect(()=>{t>=3&&p>=0&&p!==n.mission&&r({mission:p})},[o]);let m=p,h=hf[t];wf[t];let g=()=>u(null);function _(e){let a=bf(n,t,e);t===3&&s(`social/`+(rf[3][e]||`feed`)),t===4&&s(`rl/`+(rf[4][e]||`arena`)),t===5&&s(`brain/`+(rf[5][e]||`studio`)),t===6&&s(`galaxy/`+(rf[6][e]||`cluster`)),t===7&&s(`sound/`+(rf[7][e]||`wave`)),t===8&&s(`diff/`+(rf[8][e]||`denoise`)),t===9&&s(`detective/`+(rf[9][e]||`shadow`)),t===10&&s(`fair/`+(rf[10][e]||`bias`)),t===11&&s(`swarm/`+(rf[11][e]||`boids`)),r(a,`selectMission`,null,e+``),f(i.level===0),g()}"
  },
  {
    name: "a12-home-welcome-subtitle",
    target:
      "Robot eğit, 3B şehirde sür, metin üret, sosyal akış kur, oyun ajanı yetiştir veya 3B yapay beyin tasarla.|Train a robot, drive in 3D, build text, shape a feed, train an RL agent or craft a 3D neural brain.",
    replacement:
      "12 haftalık yapay zekâ akademisinde modeller eğit, 3B beyinler kur, ses ve görsel üret, deepfake avla ve robot sürünü yönet!|Train models, build 3D brains, create sound & visuals, spot deepfakes and command a robot swarm across our 12-week AI academy!"
  },
  {
    name: "a12-home-total-48",
    target: "W.jsxs(`small`,{children:[i,`/28 `,G(`ana görev|core missions`)]})",
    replacement: "W.jsxs(`small`,{children:[i,`/48 `,G(`ana görev|core missions`)]})"
  },
  {
    name: "a12-home-midtitle-12weeks",
    target: "W.jsx(`h2`,{children:G(`Laboratuvarlar|Laboratories`)})",
    replacement: "W.jsx(`h2`,{children:G(`12 Haftalık Yapay Zekâ Akademisi|12-Week AI Academy`)})"
  },
  {
    name: "a12-home-quick-modes-ordered",
    target:
      "W.jsx(`div`,{className:`quickModes`,children:of.map((e,t)=>W.jsxs(`a`,{className:`tone`+t,href:`#`+e,children:[W.jsx(`span`,{children:G(`Yeni|New`)}),G(t===3?`Sosyal akış|Social feed`:t===4?`Oyun Zekâsı|RL Arena`:t===5?`Yapay Beyin|Neural 3D`:t===6?`Anlam Galaksisi|3D Galaxy`:af[t][1]),W.jsx(F,{})]},t))})",
    replacement:
      "W.jsx(`div`,{className:`quickModes`,children:[0,6,5,1,7,4,2,8,3,9,10,11].map((t,wk)=>W.jsxs(`a`,{className:`tone`+t,href:`#`+of[t],children:[W.jsx(`span`,{children:`H`+(wk+1)}),G(t===3?`Sosyal akış|Social feed`:t===4?`Oyun Zekâsı|RL Arena`:t===5?`Yapay Beyin|Neural 3D`:t===6?`Anlam Galaksisi|3D Galaxy`:t===7?`Ses & Müzik|Sound 3D`:t===8?`Hayalden Görsele|Diffusion 3D`:t===9?`Deepfake Avı|Detective 3D`:t===10?`Adil AI|Fair AI 3D`:t===11?`Sürü Finali|Swarm 3D`:af[t][1]),W.jsx(F,{})]},t))})"
  },
  {
    name: "a12-home-4unit-12week-grid",
    target:
      "W.jsx(`div`,{className:`three fourLabs`,children:pf.map(([t,n,r,i],a)=>{let o=e.labs[a],s=_f(o),c=wf[a];return W.jsxs(`a`,{className:`labCard tone`+a,href:`#`+ff[a],children:[W.jsxs(`div`,{className:`cover`,children:[W.jsx(`img`,{src:Cf[a],alt:``,draggable:!1}),W.jsxs(`span`,{className:`labCode`,children:[`LAB 0`,a+1]}),s===4?W.jsx(`span`,{className:`cardAward`,children:W.jsx(re,{})}):null]}),W.jsxs(`section`,{children:[W.jsxs(`div`,{className:`line micro`,children:[W.jsx(c,{}),G(n),W.jsx(`span`,{className:`growFlex`}),W.jsx(xt,{}),`2 × 40 `,G(`dk|min`)]}),W.jsx(`h2`,{children:G(t)}),W.jsx(`p`,{children:G(sf[a])}),W.jsxs(`div`,{className:`line lastRow`,children:[W.jsxs(`div`,{children:[W.jsx(`div`,{className:`line segDots`,children:[0,1,2,3].map(e=>W.jsx(`i`,{className:gf(o,e)?`filled`:``},e))}),W.jsxs(`small`,{children:[s,`/4 `,G(`görev|missions`),` · `,G(i+`. sınıf|Grades `+i)]})]}),W.jsxs(`span`,{className:`cta`,children:[s===4?G(`Tekrar aç|Revisit`):o.events.length?G(`Devam et|Continue`):G(`Başla|Start`),W.jsx(F,{})]})]})]})]},t)})})",
    replacement:
      "W.jsx(`div`,{className:`unitStack`,children:[[`Ünite 1 · Veri ve Öğrenme|Unit 1 · Data & Learning`,`Hafta 1–3|Weeks 1–3`,[0,6,5]],[`Ünite 2 · Duyular ve Hareket|Unit 2 · Senses & Action`,`Hafta 4–6|Weeks 4–6`,[1,7,4]],[`Ünite 3 · Üretken AI ve Akışlar|Unit 3 · Generative AI & Feeds`,`Hafta 7–9|Weeks 7–9`,[2,8,3]],[`Ünite 4 · Güvenlik, Etik & Büyük Final|Unit 4 · Safety, Ethics & Finale`,`Hafta 10–12|Weeks 10–12`,[9,10,11]]].map(([uTitle,uRange,uLabs],uIdx)=>W.jsxs(`section`,{className:`unitSection unit`+uIdx,children:[W.jsxs(`div`,{className:`unitHead`,children:[W.jsx(`span`,{className:`unitBadge`,children:G(uRange)}),W.jsx(`h3`,{children:G(uTitle)}),W.jsxs(`small`,{className:`unitProgress`,children:[uLabs.reduce((acc,li)=>acc+_f(e.labs[li]),0),`/12 `,G(`görev|missions`) ]})]}),W.jsx(`div`,{className:`three fourLabs`,children:uLabs.map((a,pos)=>{let[t,n,r,i]=pf[a],o=e.labs[a],s=_f(o),c=wf[a],wk=uIdx*3+pos+1;return W.jsxs(`a`,{className:`labCard tone`+a,href:`#`+ff[a],children:[W.jsxs(`div`,{className:`cover`,children:[W.jsx(`img`,{src:Cf[a],alt:``,draggable:!1}),W.jsxs(`span`,{className:`labCode`,children:[G(`HAFTA|WEEK`),` `,wk<10?`0`+wk:wk]}),s===4?W.jsx(`span`,{className:`cardAward`,children:W.jsx(re,{})}):null]}),W.jsxs(`section`,{children:[W.jsxs(`div`,{className:`line micro`,children:[W.jsx(c,{}),G(n),W.jsx(`span`,{className:`growFlex`}),W.jsx(xt,{}),`2 × 40 `,G(`dk|min`)]}),W.jsx(`h2`,{children:G(t)}),W.jsx(`p`,{children:G(sf[a])}),W.jsxs(`div`,{className:`line lastRow`,children:[W.jsxs(`div`,{children:[W.jsx(`div`,{className:`line segDots`,children:[0,1,2,3].map(e=>W.jsx(`i`,{className:gf(o,e)?`filled`:``},e))}),W.jsxs(`small`,{children:[s,`/4 `,G(`görev|missions`),` · `,G(i+`. sınıf|Grades `+i)]})]}),W.jsxs(`span`,{className:`cta`,children:[s===4?G(`Tekrar aç|Revisit`):o.events.length?G(`Devam et|Continue`):G(`Başla|Start`),W.jsx(F,{})]})]})]})]},t)})})]},uIdx))})"
  },
  {
    name: "a12-progress-15-badges",
    target: "[fR(e),`/10 `,G(`rozet|badges`)]",
    replacement: "[fR(e),`/15 `,G(`rozet|badges`)]"
  },
  {
    name: "a12-certificate-15-badges",
    target: "fR(t),`/10 `,G(`rozet|badges`)",
    replacement: "fR(t),`/15 `,G(`rozet|badges`)"
  },
  {
    name: "a12-certificate-legacy-offset",
    target: "t.legacyAwards?.[n-7]&&dR(t)[n][1]===[6,36,12][n-7]",
    replacement: "t.legacyAwards?.[n-12]&&dR(t)[n][1]===[6,36,12][n-12]"
  },
  {
    name: "a12-progress-48-h2",
    target: "m===28?`Keşif kupası senin!|The trophy is yours!`",
    replacement: "m===48?`Keşif kupası senin!|The trophy is yours!`"
  },
  {
    name: "a12-progress-48-summary",
    target: "[m,`/28 `,G(`ana görev|core missions`),` · `,nR(e),`/14 `,G(`ek deney|extras`)]",
    replacement: "[m,`/48 `,G(`ana görev|core missions`),` · `,nR(e),`/24 `,G(`ek deney|extras`)]"
  },
  {
    name: "a12-progress-quiz-144",
    target: "W.jsxs(`strong`,{className:`push`,children:[p.n,`/84`]})",
    replacement: "W.jsxs(`strong`,{className:`push`,children:[p.n,`/144`]})"
  },
  {
    name: "a12-badges-uR-dR",
    target:
      "`Anlam Galaksisi’nde dört ana görevi tamamla.|Complete four core Meaning Galaxy missions.`,`Yedi laboratuvarda on dört ek deneyi tamamla.|Complete fourteen extra experiments across the labs.`,`84 sorunun hepsini doğru yanıtla. Yanlışlarını yeniden çözebilirsin.|Answer all 84 questions correctly. You can retry missed questions.`,`28 ana görevin hepsini tamamla.|Complete all 28 core missions.`],dR=e=>[...e.labs.map(e=>[_f(e),4]),[nR(e),14],[iR(e).last,84],[tR(e),28]].map((t,n)=>e.legacyAwards?.[n-7]&&t[0]<t[1]?[[6,36,12][n-7],[6,36,12][n-7]]:t)",
    replacement:
      "`Anlam Galaksisi’nde dört ana görevi tamamla.|Complete four core Meaning Galaxy missions.`," +
      "`Ses Dalgası & Müzik AI laboratuvarında dört ana görevi tamamla.|Complete four core Sound & Music AI missions.`," +
      "`Hayalden Görsele 3B Difüzyon laboratuvarında dört ana görevi tamamla.|Complete four core 3D Diffusion Art missions.`," +
      "`Gerçek mi, Yapay mı? Dedektif laboratuvarında dört ana görevi tamamla.|Complete four core Deepfake Detective missions.`," +
      "`Adil Yapay Zekâ Mahkemesi’nde dört ana görevi tamamla.|Complete four core Fair AI Courtroom missions.`," +
      "`Akıllı Sistem Mucidi final laboratuvarında dört ana görevi tamamla.|Complete four core Swarm & Capstone missions.`," +
      "`On iki laboratuvarda yirmi dört ek deneyi tamamla.|Complete twenty-four extra experiments across all twelve labs.`," +
      "`144 sorunun hepsini doğru yanıtla. Yanlışlarını yeniden çözebilirsin.|Answer all 144 questions correctly. You can retry missed questions.`," +
      "`48 ana görevin hepsini tamamla.|Complete all 48 core missions.`],dR=e=>[...e.labs.map(e=>[_f(e),4]),[nR(e),24],[iR(e).last,144],[tR(e),48]].map((t,n)=>e.legacyAwards?.[n-12]&&t[0]<t[1]?[[6,36,12][n-12],[6,36,12][n-12]]:t)"
  },
  {
    name: "a12-certificate-descriptions",
    target:
      "`Yedi laboratuvardaki on dört ek deneyi tamamladı.|Completed all fourteen extra experiments across seven labs.`,`Yedi laboratuvardaki 84 sorunun her birini doğru yanıtladı.|Answered all 84 questions across seven labs correctly.`,`Yedi laboratuvarda 28 ana görevi tamamladı.|Completed all 28 main missions across seven labs.`]",
    replacement:
      "`3B ses dalgalarını inceledi, ses komutu eğitti, gürültüyü filtreledi ve Markov AI ile melodi besteledi.|Explored 3D sound spectrograms, trained voice commands, denoised audio and composed AI melodies.`," +
      "`3B gürültüden şekiller üretti, latent kavramları birleştirdi ve CFG ayarını ustaca kullandı.|Denoised 3D point clouds into shapes, blended latent concepts and mastered CFG guidance.`," +
      "`3B gölge fiziği, ayna testi, C2PA filigran taraması ve bot analiziyle yapay sahteciliği çözdü.|Caught AI fakes using 3D shadow physics, mirror tests, C2PA watermarks and bot analysis.`," +
      "`3B Adalet Terazisi’nde veri önyargısını ve gizli proxy ipuçlarını düzeltti, kişisel verileri korudu.|Balanced a 3D Justice Scale by removing dataset & proxy bias and shielding private data.`," +
      "`3B Eko-Ada üzerinde 14 kurtarma dronunu sürü zekâsıyla yönetti ve 12 haftalık final sistemini kurdu.|Commanded 14 rescue drones with Boids swarm AI and designed a 12-week AI capstone system.`," +
      "`On iki laboratuvardaki yirmi dört ek deneyi tamamladı.|Completed all twenty-four extra experiments across twelve labs.`," +
      "`On iki laboratuvardaki 144 sorunun her birini doğru yanıtladı.|Answered all 144 questions across twelve labs correctly.`," +
      "`12 Haftalık Yapay Zekâ Akademisi’ndeki 48 ana görevi başarıyla tamamladı.|Completed all 48 core missions across the 12-Week AI Academy.`]"
  },
  {
    name: "a12-teacher-roster-header",
    target:
      "[`Takma ad|Nickname`,`Görev|Assigned`,`Model|Model`,`Şehir|City`,`Dil|Language`,`Sosyal|Social`,`Ajan|Arena`,`Beyin|Brain`,`Galaksi|Galaxy`,`İlk → Son|First → Last`,`XP`,`Son etkinlik|Last event`]",
    replacement:
      "[`Takma ad|Nickname`,`Görev|Assigned`,`Model|Model`,`Şehir|City`,`Dil|Language`,`Sosyal|Social`,`Ajan|Arena`,`Beyin|Brain`,`Galaksi|Galaxy`,`Ses|Sound`,`Sanat|Diff`,`Dedektif|Detect`,`Adalet|Fair`,`Sürü|Swarm`,`İlk → Son|First → Last`,`XP`,`Son etkinlik|Last event`]"
  },
  {
    name: "a12-printable-roster-L12",
    target:
      "[`Takma ad|Nickname`,`Görev|Assigned`,`L1`,`L2`,`L3`,`L4`,`L5`,`L6`,`L7`,`XP`,`İlk|First`,`Son|Latest`,`Süre|Time`]",
    replacement:
      "[`Takma ad|Nickname`,`Görev|Assigned`,`L1`,`L2`,`L3`,`L4`,`L5`,`L6`,`L7`,`L8`,`L9`,`L10`,`L11`,`L12`,`XP`,`İlk|First`,`Son|Latest`,`Süre|Time`]"
  },
  {
    name: "a12-printable-roster-tip-tr",
    target: "L1–L7 her laboratuvarın dört ana görevini gösterir.",
    replacement: "L1–L12 her laboratuvarın dört ana görevini gösterir."
  },
  {
    name: "a12-printable-roster-tip-en",
    target: "L1–L4 count core missions in each lab.",
    replacement: "L1–L12 count core missions in each lab."
  },
  {
    name: "a12-vR-metrics",
    target:
      "if(t===6){return[[`Kümeleme adımı|Steps`,e.steps||0],[`Dirsek (K=4)|Elbow K=4`,e.elbowSolved?G(`Bulundu|Found`):`—`],[`Kelime oku|Analogies`,e.analogiesDone||0],[`Anomali radarı|Radar`,e.anomalyPerfect?G(`%100|100%`):`—`]]}",
    replacement:
      "if(t===6){return[[`Kümeleme adımı|Steps`,e.steps||0],[`Dirsek (K=4)|Elbow K=4`,e.elbowSolved?G(`Bulundu|Found`):`—`],[`Kelime oku|Analogies`,e.analogiesDone||0],[`Anomali radarı|Radar`,e.anomalyPerfect?G(`%100|100%`):`—`]]}" +
      "if(t===7){return[[`Çalınan ses|Sounds`,e.played||0],[`Komut başarısı|Voice acc`,(e.cmdAcc||0)+`%`],[`Netlik skoru|Clarity`,(e.clarity||0)+`%`],[`AI beste|Composed`,e.composed||0]]}" +
      "if(t===8){return[[`3B arıtma|Denoised`,e.denoised?G(`Tamam|Done`):`—`],[`Kavram karışımı|Latent mix`,e.morphed?G(`Tamam|Done`):`—`],[`CFG ayarı|CFG tuned`,e.cfgSolved?G(`Tamam|Done`):`—`],[`Başlangıç numaraları|Starting numbers`,e.seedsTried||0]]}" +
      "if(t===9){return[[`Gölge fiziği|Shadow`,e.shadowFound?G(`Yakalandı|Caught`):`—`],[`Ayna testi|Mirror`,e.mirrorFound?G(`Yakalandı|Caught`):`—`],[`C2PA tarama|Watermark`,e.watermarksSolved?G(`Tamam|Done`):`—`],[`Sınav skoru|Exam`,(e.examScore||0)+`/4`]]}" +
      "if(t===10){return[[`Tarihsel adalet|Hist. bias`,e.biasFixed?G(`Dengeli|Balanced`):`—`],[`Işık adaleti|Lighting`,e.lightFixed?G(`Dengeli|Balanced`):`—`],[`Proxy sızıntısı|Proxy`,e.proxyFixed?G(`Önlendi|Fixed`):`—`],[`Gizlilik kalkanı|Privacy`,e.privacySolved?G(`Korundu|Safe`):`—`]]}" +
      "if(t===11){return[[`Sürü uyumu|Harmony`,(e.harmony||0)+`%`],[`Fırtına güvenliği|Storm safe`,e.stormSafe?G(`Güvenli|Safe`):`—`],[`Ada kurtarma|Rescue`,e.rescued?G(`4/4`):`—`],[`Final puanı|Capstone`,(e.capstoneScore||0)+`%`]]}"
  },
  {
    name: "a12-bR-event-labels",
    target: "var bR={galStep:`Kümeleme adımı|K-Means step`,",
    replacement:
      "var bR={" +
      "sndWave:`3B ses dalgası çalındı|3D sound wave played`,sndCmd:`Ses komutu test edildi|Voice command tested`,sndDenoise:`Gürültü filtrelendi|Noise filtered`,sndCompose:`AI melodi besteledi|AI melody composed`,sndClone:`Ses klonu incelendi|Voice clone checked`,sndDuel:`Ses düellosu|Audio duel`," +
      "diffDenoise:`3B difüzyon arıtıldı|3D diffusion denoised`,diffLatent:`Kavramlar karıştırıldı|Latent concepts mixed`,diffCfg:`CFG ayarı çözüldü|CFG scale solved`,diffSeed:`Başlangıç numarası seçildi|Starting number chosen`,diffArt:`Görsel üretildi|Image generated`,diffDuel:`Adım düellosu|Step duel`," +
      "detShadow:`Gölge hatası yakalandı|Shadow fake caught`,detMirror:`Ayna hatası yakalandı|Mirror fake caught`,detWatermark:`C2PA filigran tarandı|C2PA watermark scanned`,detBot:`Bot sürüsü yakalandı|Bot swarm caught`,detExam:`Dedektif sınavı|Detective exam`,detDuel:`Dedektif düellosu|Forensic duel`," +
      "fairBias:`Tarihsel önyargı düzeltildi|Historical bias fixed`,fairVision:`Işık adaleti sağlandı|Lighting fairness fixed`,fairProxy:`Gizli proxy engellendi|Proxy leak fixed`,fairPrivacy:`Gizlilik kalkanı kuruldu|Privacy shield passed`,fairHuman:`İnsan onayı ayarlandı|Human-in-the-loop tuned`,fairDuel:`Adalet düellosu|Fairness duel`," +
      "swarmBoids:`Sürü uyumu sağlandı|Swarm harmony tuned`,swarmAvoid:`Fırtınadan kaçış|Storm avoidance passed`,swarmRescue:`Eko-Ada kurtarıldı|Eco-Island rescued`,swarmCapstone:`12 haftalık final sistemi|12-week capstone built`,swarmScale:`Sürü ölçeği testi|Swarm scale tested`,swarmDuel:`Final düellosu|Grand finale duel`," +
      "galStep:`Kümeleme adımı|K-Means step`,"
  },
  {
    name: "a12-xR-event-details",
    target: "[`galStep`,`galAuto`,`galElbow`,`galAnalogy`,`galAnomaly`,`galCustom`,`galDuel`,",
    replacement:
      "[`sndWave`,`sndCmd`,`sndDenoise`,`sndCompose`,`sndClone`,`sndDuel`,`diffDenoise`,`diffLatent`,`diffCfg`,`diffSeed`,`diffArt`,`diffDuel`,`detShadow`,`detMirror`,`detWatermark`,`detBot`,`detExam`,`detDuel`,`fairBias`,`fairVision`,`fairProxy`,`fairPrivacy`,`fairHuman`,`fairDuel`,`swarmBoids`,`swarmAvoid`,`swarmRescue`,`swarmCapstone`,`swarmScale`,`swarmDuel`,`galStep`,`galAuto`,`galElbow`,`galAnalogy`,`galAnomaly`,`galCustom`,`galDuel`,"
  }
];
