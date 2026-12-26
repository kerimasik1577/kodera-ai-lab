// All visible rates come from the same simulation as the award checks.
function fairPct(v) {
  return G("%" + v + "|" + v + "%");
}
function fairPoints(v) {
  return G(v + " yüzde puan|" + v + (v === 1 ? " percentage point" : " percentage points"));
}
function fairEquation(ev) {
  return Math.max(ev.rateA,ev.rateB) + " − " + Math.min(ev.rateA,ev.rateB) + " = " + fairPoints(ev.gap);
}

// Mount the existing interactive scene only when requested. This also keeps
// its camera and range controls out of the first keyboard pass.
function fairScale({ ev, expanded, setExpanded, ...props }) {
  const h = x.createElement;
  const [open, setOpen] = x.useState(false);
  return h("details", {className:"fairScale", onToggle:e=>{
    setOpen(e.currentTarget.open);
    if (!e.currentTarget.open) setExpanded?.(false);
  }},
    h("summary",null,G("Teraziyi incele|Explore the scale")),
    open && h(fair3DStage, {rateA:ev.rateA,rateB:ev.rateB,fair:ev.fair,expanded,
      onToggleExpand:setExpanded && (()=>setExpanded(v=>!v)),...props}));
}

function fairRates(ev, icons=false) {
  const h = x.createElement;
  return h("div",{className:"rlStatsRow fairRates"},
    ...[ev.rateA,ev.rateB].map((value,i)=>h("div",{className:"rlStatCard"},
      h("b",null,G(i?"Grup B kabul oranı|Group B acceptance":"Grup A kabul oranı|Group A acceptance")),
      h("strong",null,fairPct(value)),
      icons ? h("div",{className:"fairHundred","aria-hidden":true},
        ...Array.from({length:100},(_,n)=>h("i",{"data-filled":n<value})))
        : h("progress",{max:100,value,"aria-hidden":true}),
      icons && h("span",null,G("100’de "+value+"|"+value+" in 100")))));
}

function fairPractice({ev}) {
  const h=x.createElement;
  const [guess,setGuess]=x.useState("");
  const [checked,setChecked]=x.useState(false);
  return h("details",{className:"fairPractice"},
    h("summary",null,G("Farkı kendin hesapla|Calculate the gap yourself")),
    h("form",{onSubmit:e=>{e.preventDefault();setChecked(true)}},
      h("label",null,ev.rateA+" − "+ev.rateB+" = ",
        h("input",{type:"number",inputMode:"numeric",required:true,min:0,max:100,
          "aria-label":G("Kabul farkı (yüzde puan)|Acceptance gap (percentage points)"),
          value:guess,onChange:e=>{setGuess(e.target.value);setChecked(false)}})),
      h("button",{type:"submit"},G("Kontrol et|Check"))),
    h("div",{role:"status"},checked && (Number(guess)===ev.gap
      ? G("Doğru! |Correct! ")+fairEquation(ev)
      : G("Tekrar dene. A’nın kabul oranından B’nin kabul oranını çıkar.|Try again. Subtract B’s acceptance rate from A’s."))));
}

// The drawing is the same in both frames. Only the lighting differs.
function fairLighting(ev) {
  const h=x.createElement;
  return h("div",{className:"rlStatsRow"},
    ...[ev.rateA,ev.rateB].map((v,i)=>h("div",{className:"rlStatCard"},
      h("b",null,G(i?"Loş|Dim":"Aydınlık|Bright")),
      h("svg",{viewBox:"0 0 150 88","aria-hidden":true},
        h("rect",{width:150,height:88,rx:10,fill:"#f6e9cb"}),
        h("ellipse",{cx:75,cy:73,rx:42,ry:6,fill:"#c7bca9"}),
        h("path",{d:"M96 34h9a12 12 0 0 1 0 24H95",fill:"none",stroke:"#186777",strokeWidth:7}),
        h("path",{d:"M43 26h57l-4 37q-1 9-11 9H58q-10 0-11-9Z",fill:"#1a8598"}),
        h("ellipse",{cx:71.5,cy:26,rx:28,ry:6,fill:"#114253",stroke:"#63c8d7",strokeWidth:3}),
        h("path",{d:"M55 44q17 9 34 0",fill:"none",stroke:"#fff7ed",strokeWidth:4,strokeLinecap:"round"}),
        i===1 && h("rect",{width:150,height:88,rx:10,fill:"#09102d",opacity:.6})),
      h("strong",null,fairPct(v)))));
}

function fairBiasTab({ u }) {
  let FR = window.__KODERA_FAIR__;
  let [shareB, setShareB] = x.useState(12);
  let [expanded, setExpanded] = x.useState(!1);
  let ev = FR.evalHistoricalBias(shareB);
  typeof k9UseLive === "function" && k9UseLive("fair", 0, {
    shareB: shareB,
    gap: ev.gap,
    rateA: ev.rateA,
    rateB: ev.rateB,
    fair: ev.fair
  });

  function setShare(v) {
    setShareB(v);
    let r = FR.evalHistoricalBias(v);
    if (r.fair) u({ biasFixed: !0 }, "fairBias", 0, "gap " + r.gap + " pp");
  }

  const h=x.createElement;
  return W.jsxs("div", {
    className: "nnMainGrid" + (expanded ? " expanded" : ""),
    children: [
      h("section",{className:"panel socFlow"},
        h("h3",null,G("Kulübe kabul oranları|Club acceptance rates")),
        h("p",null,G("Her grup için 100 başvuruluk örnek gösterim. Kareler gerçek kişi sayısını göstermez.|Each group is illustrated using 100 applications. The squares are not real headcounts.")),
        fairRates(ev,true),
        h("small",null,G("Dolu kare kabulü, boş kare reddi gösterir.|Filled squares show acceptances. Empty squares show rejections.")),
        h("strong",{className:"fairEquation",role:"status"},fairEquation(ev)),
        h(fairPractice,{ev,key:shareB}),
        h(fairScale,{ev,expanded,setExpanded})),
      h("aside",{className:"panel socFlow"},
        h("h3",null,G("Eğitim verisi|Training data")),
        h(bd,{label:"Grup B’nin eğitimdeki payı|Group B’s training share",value:shareB,min:10,max:50,
          format:fairPct,set:setShare}),
        h("p",null,G("Bu pay, modelin gördüğü örneklerin ne kadarının B’den geldiğini gösterir.|This share tells us how many training examples came from B.")),
        h(q,{type:ev.fair?"good":"warn"},ev.fair
          ? G("Hedefe ulaştın. Yakın oranlar tek tek kararların adil olduğunu kanıtlamaz.|Goal met. Close rates cannot prove that each decision is fair.")
          : G("Fark 6 puandan fazla. Bu modelde B’nin payını artırınca ne oluyor?|The gap exceeds 6 points. What happens here if you raise B’s share?")))
    ]
  });
}

function fairVisionTab({ u }) {
  let FR = window.__KODERA_FAIR__;
  let [dimSamples, setDimSamples] = x.useState(8);
  let [expanded, setExpanded] = x.useState(!1);
  let ev = FR.evalLightingFairness(dimSamples);
  typeof k9UseLive === "function" && k9UseLive("fair", 1, {
    dimSamples: dimSamples,
    gap: ev.gap,
    rateA: ev.rateA,
    rateB: ev.rateB,
    fair: ev.fair
  });

  function setDim(v) {
    setDimSamples(v);
    let r = FR.evalLightingFairness(v);
    if (r.fair) u({ lightFixed: !0 }, "fairVision", 1, "gap " + r.gap + " pp");
  }

  const h=x.createElement;
  return W.jsxs("div", {
    className: "nnMainGrid" + (expanded ? " expanded" : ""),
    children: [
      h("section",{className:"panel socFlow"},
        h("h3",null,G("Aynı kupa, iki ışık|Same mug, two light levels")),
        h("p",null,G("Resimler ışık koşullarını gösteriyor. Oranlar modelin o ışıkta nesne tanıma başarısıdır.|The drawings show the lighting. The rates show how often the model recognises objects in that light.")),
        fairLighting(ev),
        h("div",{className:"fairEquation",role:"status"},
          h("div",null,G("Başlangıç (8 örnek) · |Start (8 examples) · ")+fairEquation(FR.evalLightingFairness(8))),
          h("b",null,G("Şimdi · |Now · ")+fairEquation(ev))),
        h(fairScale,{ev,expanded,setExpanded,labelA:"Aydınlık|Bright",labelB:"Loş|Dim",measure:"Tanıma başarısı|Recognition rate"})),
      h("aside",{className:"panel socFlow"},
        h(bd,{label:"Loş eğitim örneği sayısı|Dim training examples",value:dimSamples,
          min:5,max:50,step:1,set:setDim}),
        h("p",null,G("Aydınlık örnekler sabit. Sadece loş örnek sayısını değiştir.|Bright examples stay fixed. Change only the number of dim examples.")),
        h(q,{type:ev.fair?"good":"warn"},ev.fair
          ? G("Fark en fazla 5 puan. Bu model loş ışıkta daha başarılı oldu. Başka bir modelde yeniden ölçmek gerekir.|Gap at most 5 points. This model improved in dim light. Test other models separately.")
          : G("Fark 5 puandan fazla. Loş örnekleri artırmayı dene.|The gap exceeds 5 points. Try adding dim examples.")))
    ]
  });
}

function fairProxyTab({ u }) {
  let FR = window.__KODERA_FAIR__;
  let [feats, setFeats] = x.useState(() => ({ grade: !0, project: !0, neighbourhood: !0, busMinutes: !0 }));
  let [expanded, setExpanded] = x.useState(!1);
  let ev = FR.evalProxyBias(feats);
  typeof k9UseLive === "function" && k9UseLive("fair", 2, {
    gap: ev.gap,
    ...feats,
    hasMerit: ev.hasMerit,
    fair: ev.fair,
    rateA: ev.rateA,
    rateB: ev.rateB
  });

  function toggleFeat(k) {
    let next = { ...feats, [k]: !feats[k] };
    setFeats(next);
    let r = FR.evalProxyBias(next);
    if (r.fair) u({ proxyFixed: !0 }, "fairProxy", 2, "gap " + r.gap + " pp");
  }

  const h=x.createElement;
  return W.jsxs("div", {
    className: "nnMainGrid" + (expanded ? " expanded" : ""),
    children: [
      h("section",{className:"panel socFlow"},
        h("h3",null,G("Kulüp hangi bilgilere bakıyor?|What does the club consider?")),
        fairRates(ev),
        h("strong",{className:"fairEquation"},fairEquation(ev)),
        h("p",null,G("Aynı mahalledeki öğrenciler aynı servise binebilir. Mahalle silinse de yol süresi benzer bir ipucu verebilir.|Students in one neighbourhood may share a bus. Even without the neighbourhood, travel time can give a similar clue.")),
        h(fairScale,{ev,expanded,setExpanded})),
      h("aside",{className:"panel socFlow"},
        h("h3",null,G("Sütunları tek tek dene|Try one column at a time")),
        ...[["neighbourhood","Mahalle|Neighbourhood"],["busMinutes","Servis süresi|Bus time"],
          ["grade","Ders başarısı|Course score"],["project","Proje başarısı|Project score"]].map(([k,label])=>
          h("label",{className:"rlToggle"},
            h("input",{type:"checkbox","data-fair":k,checked:!!feats[k],onChange:()=>toggleFeat(k)}),
            G(label),h("small",{"aria-hidden":true},G(feats[k]?"Açık|On":"Kapalı|Off")))),
        h("div",{role:"status"},h("b",null,G("Fark · |Gap · ")+fairPoints(ev.gap)),
          h(q,{type:ev.fair?"good":"warn"},!ev.hasMerit
            ? G("Düşük fark yetmez. Hem ders hem proje başarısını aç.|A small gap is not enough. Turn both scores on.")
            : ev.fair ? G("İki başarı ölçütü de açık. Bu örnekte iki gizli ipucunu da kaldırdın.|Both scores are on. You removed both hidden clues in this example.")
            : G("Fark 5 puandan fazla. Mahalle ve yol bilgilerini kontrol et.|The gap exceeds 5 points. Check neighbourhood and travel clues."))))
    ]
  });
}

function fairPrivacyTab({ s, u }) {
  let FR = window.__KODERA_FAIR__;
  let [choices, setChoices] = x.useState({});
  let [expanded, setExpanded] = x.useState(!1);

  const {okCount, total, scorePct} = FR.evalPrivacy(choices);
  typeof k9UseLive === "function" && k9UseLive("fair", 3, { okCount: okCount });

  function pick(id, action) {
    let next = { ...choices, [id]: action };
    setChoices(next);
    const card=FR.PRIVACY_CARDS.find(c=>c.id===id);
    k9Check(s,3,action===(card.isPrivate?'block':'allow'),card.why);
    if (FR.evalPrivacy(next).solved) {
      u({ privacySolved: !0 }, "fairPrivacy", 3, "6/6");
    }
  }

  const h=x.createElement;
  return W.jsxs("div", {
    className: "nnMainGrid" + (expanded ? " expanded" : ""),
    children: [
      h("section",{className:"panel socFlow"},
        h("h3",null,G("Bu iş için gerekli mi?|Is it needed for this task?")),
        h("p",null,G("Yalnızca kartları seç. Gerçek kişisel bilgi paylaşma.|Only choose buttons. Never share real personal details.")),
        ...FR.PRIVACY_CARDS.map((c,i)=>{
          const choice=choices[c.id],right=choice===(c.isPrivate?"block":"allow");
          return h("fieldset",{className:"fairPrivacy","data-fair":c.id},
            h("legend",null,(i+1)+". "+G(c.label)),
            h("div",null,G("Amaç · |Purpose · ")+G(c.purpose)),
            h("div",{className:"rlStatsRow","data-k9-group":right ? undefined : "fair-privacy-pending"},
              ...["block","allow"].map(action=>h("button",{type:"button","aria-pressed":choice===action,
                className:choice===action ? right?"accent":"activeTab" : "",onClick:()=>pick(c.id,action)},
                G(action==="block"?"Engelle|Block":"İzin ver|Allow")))),
            h("div",{role:"status"},choice && h(q,{type:right?"good":"warn"},
              h("b",null,G(right?"Doğru. |Correct. ":"Tekrar dene. |Try again. ")),G(c.why))));
        })),
      h("aside",{className:"panel socFlow"},
        h("strong",{role:"status"},okCount+"/"+total+G(" doğru| correct")),
        total>0 && h("progress",{value:okCount,max:total,"aria-label":G("Doğru kartlar|Correct cards")}),
        h("p",null,G("Aynı bilgi başka bir amaç için gereksiz olabilir.|The same data may be unnecessary for another purpose.")),
        total>0 && h(fairScale,{ev:{rateA:scorePct,rateB:100,fair:okCount===total},expanded,setExpanded,
          labelA:"Doğru|Correct",labelB:"Hedef|Goal",measure:"Kartlar|Cards"}))
    ]
  });
}

function fairHumanTab({ u }) {
  let FR = window.__KODERA_FAIR__;
  let [band, setBand] = x.useState(0);
  let [expanded, setExpanded] = x.useState(!1);
  let ev = FR.evalHumanLoop(band);
  typeof k9UseLive === "function" && k9UseLive("fair", 4, {
    band: band,
    autoError: ev.autoError,
    humanLoad: ev.humanLoad,
    solved: ev.solved
  });

  function changeBand(v) {
    setBand(v);
    let r = FR.evalHumanLoop(v);
    if (r.solved) u({ humanFixed: !0 }, "fairHuman", 4, "%" + v);
  }

  const h=x.createElement;
  return W.jsxs("div", {
    className: "nnMainGrid" + (expanded ? " expanded" : ""),
    children: [
      h("section",{className:"panel socFlow"},
        h("h3",null,G("Bir insan kaç kararı kontrol etsin?|How many decisions should a person check?")),
        h("div",{className:"rlStatsRow",role:"status","aria-atomic":"true"},
          ...[["Haksız otomatik hata|Unfair automatic errors",ev.autoError,10],
            ["İnceleme yükü|Review workload",ev.humanLoad,49]].map(([label,value,limit])=>
            h("div",{className:"rlStatCard"},h("b",null,G(label)),h("strong",null,fairPct(value)),
              h("progress",{max:100,value,"aria-hidden":true}),
              h("span",null,G(value<=limit?"Sınır içinde|Within limit":"Sınır aşıldı|Over limit")+" · "+G("En fazla |At most ")+fairPct(limit))))),
        h("p",null,G("Bu modelde bir inceleme zaman alır. İncelenen kararların payı ile iş yükü bu yüzden farklıdır.|Reviewing a decision takes time in this model. The share of decisions checked and the workload are different measures.")),
        h(fairScale,{ev:{...ev,fair:ev.solved},expanded,setExpanded,labelA:"Otomatik hız|Auto speed",
          labelB:"Doğruluk|Accuracy",measure:"Model göstergeleri|Model indicators"})),
      h("aside",{className:"panel socFlow"},
        h(bd,{label:"İncelenen kararlar|Decisions reviewed",value:band,min:0,max:45,step:1,
          format:v=>G("100’de "+v+"|"+v+" in 100"),set:changeBand}),
        h("p",null,G("Alt ve üst sınırlar da geçerli.|Both endpoints count.")),
        h("div",{role:"status"},h(q,{type:ev.solved?"good":"warn"},ev.solved
          ? G("İki sınır da sağlandı. Yine de öğrenci hatalı bir karara itiraz edebilmeli.|Both limits met. Students still need a way to appeal mistakes.")
          : band<20 ? G("En az 20 kararı incelet. Hata oranını izle.|Have at least 20 decisions checked. Watch the error rate.")
          : G("İş yükü %49’u geçti. İncelemeyi azalt.|Workload exceeds 49%. Reduce the number reviewed."))))
    ]
  });
}

function fairDuelTab({ s, u }) {
  let FR = window.__KODERA_FAIR__;
  let [ran, setRan] = x.useState(!1);
  let [ans, setAns] = x.useState(-1);

  let skewed = FR.evalHistoricalBias(18);
  let balanced = FR.evalHistoricalBias(48);
  typeof k9UseLive === "function" && k9UseLive("fair", 5, {
    ran: ran,
    answered: ans===0,
    skewedGap: skewed.gap,
    balancedGap: balanced.gap
  });

  const h=x.createElement;
  function choose(idx) {
    if (ans===0) return;
    setAns(idx);
    k9Check(s,5,idx===0,idx===0?"":"Aynı orana sahip iki grupta da yanlış ret olabilir.|Both groups can have wrongful rejections even at the same rate.");
    if (idx === 0) u({ duelDone: !0 }, "fairDuel", 5, "correct");
  }

  return W.jsxs("div", {
    className: "socFlow",
    children: [
      W.jsxs("div", {
        className: "panel line spread wrapLine",
        children: [
          h("b",null,G("İki sistemde de ölçek 0–100. Yalnızca eğitimdeki B payı değişiyor.|Both scales run from 0 to 100. Only B’s training share changes.")),
          h("button",{type:"button",className:"accent","data-fair":"compare","aria-expanded":ran,"aria-disabled":ran,
            onClick:()=>{if(!ran){setRan(true);u({duelDone:true},"fairDuel",null,"compared")}}},
            G(ran?"Karşılaştırıldı ✓|Compared ✓":"İki sistemi karşılaştır|Compare both systems"))
        ]
      }),
      h("section",{className:"panel socFlow"},
        h("h3",null,G("Kabul farkı · 0–100 yüzde puan|Acceptance gap · 0–100 percentage points")),
        ...[skewed,balanced].map((ev,i)=>h("div",{className:"rlStatCard"},
          h("b",null,G(i?"Yeni · Eğitimde B %48|New · 48% B in training":"Eski · Eğitimde B %18|Old · 18% B in training")),
          ran && h("div",{className:"fairCompare"},
            h("span",null,"A "+fairPct(ev.rateA)+" · B "+fairPct(ev.rateB)),
            h("strong",null,fairEquation(ev)),
            h("progress",{value:ev.gap,max:100,"aria-label":G(i?"Yeni fark|New gap":"Eski fark|Old gap")}),
            h(fairScale,{ev,compact:true})))),
        h("div",{role:"status"},ran && G("Fark "+skewed.gap+" puandan "+balanced.gap+" puana indi.|The gap fell from "+skewed.gap+" points to "+balanced.gap+" points."))),
      ran && h("section",{className:"panel socFlow"},
        h("h3",{id:"fair-question"},G(FR.FAIR_MISSIONS[5][2])),
        h("div",{className:"socFlow",role:"group","aria-labelledby":"fair-question","data-k9-group":"fair-duel-quiz"},
          ...["Hayır. Hak eden biri yine de reddedilmiş olabilir.|No. A qualified student might still be rejected.",
            "Evet. Küçük fark tüm kararların doğru olduğunu gösterir.|Yes. A small gap proves that every decision is correct.",
            "Evet. İki gruptan da öğrenci kabul edilmiş.|Yes. Students from both groups were accepted."].map((text,idx)=>
            h("button",{type:"button","aria-pressed":ans===idx,"aria-disabled":ans===0,className:ans===idx?(idx===0?"accent":"activeTab"):"",
              onClick:()=>choose(idx)},G(text)))),
        h("div",{role:"status"},ans>=0 && h(q,{type:ans===0?"good":"warn"},G(ans===0
          ? "Doğru. Aynı grupta bir yanlış kabul ve bir haksız ret oranı değiştirmez. İtiraz eden bir öğrencinin hangi bilgilerini kontrol ederdin?|Correct. A mistaken acceptance and a wrongful rejection in one group leave its rate unchanged. What would you check if a student appealed?"
          : "Tekrar dene. Kabul sayısı aynı kalsa da kabul edilen öğrenciler değişebilir. Bir kişinin hatalı reddedildiğini oranlardan görebilir misin?|Try again. The number accepted can stay the same even if different students get in. Can the rates reveal one wrongful rejection?"))))
    ]
  });
}

function fairScene({ s: e, u: t, k: n, go: r, openJournal: i }) {
  let Tab = [fairBiasTab, fairVisionTab, fairProxyTab, fairPrivacyTab, fairHumanTab, fairDuelTab][n] || fairBiasTab;
  let icons = [vo, nc, ts, ss, wc, vr];
  return W.jsxs("div", {
    className: "social socFlow rlLab nnLab fairLab",
    children: [
      W.jsx("div", {
        className: "modeNav socialModes",
        role: "group",
        "aria-label": G("Adil yapay zekâ ve etik deneyleri|AI fairness & ethics experiments"),
        children: af[10].map((lbl, idx) => {
          let Icon = icons[idx] || vo;
          return W.jsxs("button", { type: "button", "aria-pressed": idx === n, onClick: () => r(idx), children: [W.jsx(Icon, {}), G(lbl), gf(e, idx) && W.jsx(H, { className: "markOk" })] }, idx);
        })
      }),
      W.jsx(Tab, { s: e, u: t, go: r }, n),
      W.jsxs("div", {
        className: "line panel socialFooter",
        children: [
          W.jsx("span", { className: "socLogo", children: W.jsx(vo, {}) }),
          W.jsx("small", { className: "growFlex", children: G("Çevrim dışı simülasyon. Sonuçlar bu modele aittir.|Offline simulation. Results apply to this model.") }),
          W.jsxs("button", { type: "button", onClick: i, children: [W.jsx(z, {}), G("Gözlem yaz|Record an observation")] }),
          gf(e, n) && n < 5 && W.jsxs("button", { type: "button", className: "accent", onClick: () => r(n + 1), children: [G(n===3?"Ek deney · İnsan denetimi|Extra · Human review":window.__KODERA_FAIR__.FAIR_MISSIONS[n+1][0]), W.jsx(F, {})] })
        ]
      })
    ]
  });
}
