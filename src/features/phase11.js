// Phase 11 — Upgraded Formative Assessment Modal (K11Quiz),
// Student Bloom + Confidence Calibration Card (K11StudentAssessmentCard),
// and Teacher Class Bloom + Distractor Misconception Radar (K11TeacherAssessmentCard).

function K11Quiz({ close, select }) {
  const { s: t, u: n, idx: r, level: i, notify } = pd();
  const hEl = x.createElement;
  const [review, setReview] = x.useState(null);
  const [tick, setTick] = x.useState(0);
  const [confPick, setConfPick] = x.useState(0);
  const [selfOpen, setSelfOpen] = x.useState(false);
  const [selfState, setSelfState] = x.useState(() => k11ReadSelfCheck(U.who, p5ModeTag(xu), r));
  const [selfErr, setSelfErr] = x.useState('');

  const summary = fF(t);
  const bank = uF[r] || [];
  const wrongIds = Object.keys(t.attempts || {}).map(Number).filter(qi => t.attempts[qi]?.last !== 0);
  const headRef = x.useRef();
  const nextRef = x.useRef();
  const rounds = t.rounds || [];
  const round = t.round;
  const curQi = round?.items?.[round.at];
  const curItem = curQi != null ? bank[curQi] : null;
  const curPick = round?.picks?.[round.at];
  const curConf = round?.confs?.[round.at] || 0;
  const bump = () => setTick(v => v + 1);

  x.useEffect(() => {
    if (tick) {
      if (curPick != null) {
        nextRef.current?.focus({ preventScroll: true });
        nextRef.current?.scrollIntoView({ block: 'nearest' });
      } else {
        headRef.current?.focus({ preventScroll: true });
        const dlg = headRef.current?.closest?.('dialog');
        if (dlg) dlg.scrollTop = 0;
      }
    }
  }, [tick]);

  function startMode(modeCode, customItems = null, extraMeta = {}) {
    let items;
    if (Array.isArray(customItems) && customItems.length) {
      items = customItems.slice();
    } else if (modeCode === 2) {
      items = wrongIds.slice();
    } else if (modeCode === 3) {
      items = k11BuildDiagnosticItems(r, t);
    } else if (modeCode === 4) {
      items = k11BuildFullCheckItems(r);
    } else {
      items = dF(modeCode);
    }
    if (!items.length) return;
    setReview(null);
    setConfPick(0);
    n({
      round: {
        k: modeCode,
        items,
        picks: [],
        confs: [],
        at: 0,
        ns: items.map(qi => t.attempts?.[qi]?.n || 0),
        start: Date.now(),
        ...extraMeta
      }
    }, 'startQuiz', null, String(modeCode));
    bump();
  }

  function pickOption(optCode) {
    if (!round || round.picks[round.at] != null) return;
    const prev = t.attempts?.[curQi];
    const now = Date.now();
    const chosenConf = confPick || 0;
    const nextAttempt = {
      last: optCode,
      first: prev?.first ?? optCode,
      firstTs: prev?.firstTs ?? prev?.ts ?? now,
      n: (prev?.n || 0) + 1,
      ts: now,
      wrongN: (prev?.wrongN || (prev && (prev.first !== 0 || prev.last !== 0) ? 1 : 0)) + (optCode !== 0 ? 1 : 0),
      lastWrong: optCode !== 0 ? optCode : (prev?.lastWrong ?? (prev?.first !== 0 ? prev?.first : void 0)),
      lastWrongTs: optCode !== 0 ? now : (prev?.lastWrongTs ?? prev?.ts)
    };
    if (chosenConf) {
      nextAttempt.lastConf = chosenConf;
      if (prev?.firstConf == null) nextAttempt.firstConf = chosenConf;
    }
    _d(optCode === 0 ? 1 : 3);
    const nextRound = {
      ...round,
      picks: [...round.picks, optCode],
      confs: [...(round.confs || []), chosenConf]
    };
    n({
      round: nextRound,
      answers: { ...(t.answers || {}), [curQi]: optCode },
      attempts: { ...(t.attempts || {}), [curQi]: nextAttempt }
    }, 'quiz', null, curQi + ':' + optCode);
    bump();
  }

  function advanceQuestion() {
    if (!round) return;
    setConfPick(0);
    if (round.at + 1 === round.items.length) {
      const doneRound = {
        ...round,
        end: Date.now(),
        correct: round.picks.filter(v => v === 0).length
      };
      setReview(doneRound);
      n({ round: null, rounds: [doneRound, ...rounds].slice(0, 24) }, 'finishQuiz', null, doneRound.correct + '/' + doneRound.items.length);
      if (doneRound.correct === doneRound.items.length) _d(4);
    } else {
      n({ round: { ...round, at: round.at + 1 } });
    }
    bump();
  }

  function jumpToMission(missionIdx) {
    if (typeof select === 'function' && Number.isInteger(missionIdx) && missionIdx >= 0 && missionIdx <= 5) {
      select(missionIdx);
    }
    close();
  }

  function rateSelf(itemId, val) {
    const res = k11WriteSelfCheck(U.who, p5ModeTag(xu), r, { [itemId]: val });
    if (res.ok) {
      setSelfState(res.value);
      setSelfErr('');
      if ([res.value.explain, res.value.evidence, res.value.limits].every(v => v >= 1) && typeof notify === 'function') {
        notify(G('Çıkış bileti kaydedildi.|Exit ticket saved.'));
      }
    } else {
      setSelfErr(G('Tarayıcı depolama alanı dolu olduğu için kaydedilemedi.|Could not save because browser storage is full.'));
    }
  }

  const LabIcon = wf[r];
  const oMap = k11OutcomeList(r);
  const outcomeLabel = (oid, fallbackIdx = 0) => {
    const idx = oMap.findIndex(o => o.id === oid);
    const hit = idx >= 0 ? oMap[idx] : null;
    const mIdx = hit?.marks?.[0];
    const title = mIdx != null ? hf[r]?.[mIdx]?.[0] : '';
    return title ? G(title) : G('Konu |Topic ') + ((idx >= 0 ? idx : fallbackIdx) + 1);
  };
  const selfDoneCount = [selfState.explain, selfState.evidence, selfState.limits].filter(v => v >= 1).length;
  const curMeta = curQi != null ? k11QuestionMeta(r, curQi) : null;
  const curCalib = curPick != null ? k11CalibClassify(curConf, curPick === 0) : null;
  const modeLabel = code => k11Modes[code] || pF[code] || k11Modes[0];

  return hEl(Sd, { title: 'Kısa test|Quick check', kind: 'tone' + r + ' quizPanel k11quiz', close },
    hEl('div', { ref: headRef, tabIndex: -1, className: 'quizHeader' },
      hEl('span', null, hEl(LabIcon, {}), G(pf[r][0])),
      hEl('small', null, round ? G(modeLabel(round.k)) : G('Soru bankası|Question bank') + ' · 12')),

    // 1. LAUNCHER VIEW
    !round && !review && hEl(x.Fragment, null,
      hEl('div', { className: 'qHello' },
        hEl(Tf, { happy: summary.n !== 0, size: 84 }),
        hEl('div', null,
          hEl('h3', null, G(summary.n === 12 ? 'Neler değişti?|What changed?' : 'Bilgini tanılayıcı testle sına|Diagnostic knowledge check')),
          hEl('p', null, G('Her soru bir kazanım ve beceriyi ölçer. İstersen önce ne kadar emin olduğunu işaretle, yanıt sonrası açıklamayı incele.|Each item checks a specific outcome and skill. Optionally rate your confidence first, then read targeted feedback.')))),

      summary.n > 0 && hEl('div', { className: 'quizMeters' },
        hEl(Ed, { count: summary.last, max: summary.n, colour: 'var(--success)' }),
        hEl('div', null,
          hEl('b', null, G('Son yanıtlar|Latest answers'), ' · ', summary.last, '/', summary.n),
          hEl('small', null, G('İlk yanıtlar|First answers'), ' · ', summary.first, '/', summary.n)),
        hEl('div', { className: 'push' },
          hEl('b', null, summary.n, '/12'),
          hEl('small', null, G('Farklı soru|Unique items')))),

      // 4-Outcome Live Mini-Map (clickable to focus a single outcome!)
      oMap.length > 0 && hEl('div', { className: 'k11OutcomeBar', role: 'group', 'aria-label': G('Kazanım durumu|Outcome progress') },
        hEl('small', { className: 'k11BarCap' }, G('Kazanım odağı (çalışmak için tıkla)|Outcome focus (click to practise)')),
        hEl('div', { className: 'k11OutcomeGrid' },
          oMap.map((o, oIdx) => {
            const ans = o.qIdx.filter(qi => t.attempts?.[qi]?.last != null);
            const cor = ans.filter(qi => t.attempts[qi].last === 0).length;
            const tone = !ans.length ? 'muted' : cor === o.qIdx.length ? 'good' : cor >= Math.ceil(ans.length * 0.7) ? 'ok' : 'warn';
            return hEl('button', {
              key: o.id,
              type: 'button',
              className: 'k11OCard is-' + tone,
              'data-outcome': o.id,
              title: G(o.text),
              onClick: () => startMode(5, k11BuildOutcomeItems(r, o.id), { outcomeId: o.id })
            },
            hEl('b', null, outcomeLabel(o.id, oIdx)),
            hEl('span', null, ans.length ? (cor + '/' + o.qIdx.length + ' ' + G('doğru|right')) : G('Ölçülmedi|Unassessed')));
          }))),

      // Formative Diagnostic Scan (4 items — 1 per outcome)
      hEl('button', { type: 'button', className: 'qPick k11DiagBtn', onClick: () => startMode(3) },
        hEl('span', { className: 'qsNumber' }, 'D'),
        hEl('div', null,
          G(k11Modes[3]),
          hEl('small', null, G('4 soru · 4 kazanımın her birinden 1 tanılayıcı soru|4 questions · 1 diagnostic item per outcome'))),
        summary.n < 4 && hEl('span', { className: 'microTag' }, G('Hızlı tanı|Quick scan')),
        hEl(dt, {})),

      // Classic A, B, and Review Mistakes (fully preserved!)
      pF.map((label, code) => {
        const past = rounds.filter(rd => rd.k === code);
        const latest = past[0];
        if (code === 2 && !wrongIds.length) return null;
        return hEl('button', { key: label, type: 'button', className: 'qPick', onClick: () => startMode(code) },
          hEl('span', { className: 'qsNumber' }, code === 2 ? hEl(so, {}) : code ? 'B' : 'A'),
          hEl('div', null,
            G(label),
            hEl('small', null,
              code === 2 ? wrongIds.length : 6, ' ', G('soru|questions'),
              latest && code < 2 ? ' · ' + G('Son tur|Last round') + ' ' + latest.correct + '/' + latest.items.length : '')),
          !past.length && code === +(i === 2) && hEl('span', { className: 'microTag' }, G('Öneri|Suggested')),
          hEl(dt, {}));
      }),

      // Full 12-question balanced check
      hEl('button', { type: 'button', className: 'qPick', onClick: () => startMode(4) },
        hEl('span', { className: 'qsNumber' }, '12'),
        hEl('div', null,
          G(k11Modes[4]),
          hEl('small', null, G('12 soru · Tüm kazanımları ve beceri düzeylerini dengeli ölçer|12 questions · Balanced check across all outcomes and skills'))),
        hEl(dt, {})),

      // Optional Self-Assessment Exit Ticket
      hEl('details', { className: 'k11SelfBox', open: selfOpen, onToggle: ev => setSelfOpen(ev.currentTarget.open) },
        hEl('summary', null,
          G('Kendini değerlendir (Çıkış bileti)|Self-check exit ticket'),
          hEl('span', { className: 'k11SelfTag' }, selfDoneCount + '/3')),
        hEl('div', { className: 'k11SelfBody' },
          hEl('p', { className: 'k11SelfHint' }, G('Puanını etkilemez; hangi konuda kendini hazır hissettiğini takip etmene yardım eder.|Does not affect XP; helps you track how ready you feel on each skill.')),
          k11SelfItems.map(item =>
            hEl('div', { key: item.id, className: 'k11SelfRow' },
              hEl('span', null, G(item.text)),
              hEl('div', { className: 'k11SelfBtns', role: 'group', 'aria-label': G(item.text) },
                k11SelfLevels.map(lv =>
                  hEl('button', {
                    key: lv.id,
                    type: 'button',
                    'aria-pressed': selfState[item.id] === lv.id,
                    className: selfState[item.id] === lv.id ? 'isPicked' : '',
                    onClick: () => rateSelf(item.id, lv.id)
                  }, G(lv.label)))))),
          selfErr && hEl('p', { className: 'k11Err', role: 'alert' }, selfErr))),

      rounds.length > 0 && hEl(x.Fragment, null,
        hEl('h4', { className: 'gapTop' }, G('Geçmiş turlar|Previous rounds')),
        rounds.slice(0, 6).map((rd, idx) =>
          hEl('button', { key: idx, type: 'button', className: 'oldRound', onClick: () => { setReview(rd); bump(); } },
            hEl('small', null, md(rd.end)),
            hEl('span', null, G(modeLabel(rd.k)), rd.outcomeId ? ' · ' + outcomeLabel(rd.outcomeId) : ''),
            hEl('b', null, rd.correct, '/', rd.items.length),
            hEl(dt, {}))))),

    // 2. ACTIVE QUESTION VIEW
    round && curItem && hEl(x.Fragment, null,
      hEl('div', { className: 'line qSteps' },
        round.items.map((qi, idx) => {
          const pk = round.picks[idx];
          return hEl('i', { key: qi + '-' + idx, className: pk === 0 ? 'pass' : pk == null ? (idx === round.at ? 'presentQ' : '') : 'fail' });
        }),
        hEl('small', null, round.at + 1, '/', round.items.length)),

      curMeta && hEl('div', { className: 'k11QMeta' },
        hEl('span', { className: 'k11Chip k11Skill' }, G(curMeta.skillLabel)),
        hEl('span', { className: 'k11Chip k11Bloom' }, G(curMeta.bloom)),
        hEl('span', { className: 'k11Chip k11Out', 'data-outcome': curMeta.outcomeId, title: G(curMeta.outcomeText) }, outcomeLabel(curMeta.outcomeId))),

      hEl('div', { className: 'qText' },
        hEl('h3', null, G(curItem[0])),
        hEl(ef, { key: curQi, text: curItem[0] })),

      // Optional Confidence Calibration Strip (before answering)
      curPick == null && hEl('div', { className: 'k11ConfBar', role: 'group', 'aria-label': G('Eminlik düzeyi|Confidence level') },
        hEl('span', null, G('Ne kadar eminsin? (isteğe bağlı)|How sure are you? (optional)')),
        hEl('div', { className: 'k11ConfBtns' },
          k11ConfLevels.map(lv =>
            hEl('button', {
              key: lv.id,
              type: 'button',
              'aria-pressed': confPick === lv.id,
              className: confPick === lv.id ? 'isPicked' : '',
              onClick: () => setConfPick(prev => (prev === lv.id ? 0 : lv.id))
            }, G(lv.label))))),

      hEl('div', { className: 'qList' },
        hF(r, curQi, round.ns[round.at]).map((optCode, slotIdx) =>
          hEl('button', {
            key: curQi + '-' + optCode,
            type: 'button',
            className: 'qOption ' + (curPick == null ? '' : optCode === 0 ? 'rightQ' : optCode === curPick ? 'wrongQ' : ''),
            disabled: curPick != null,
            onClick: () => pickOption(optCode)
          },
          hEl('span', null, mF[slotIdx]),
          hEl('b', null, G(curItem[1 + optCode])),
          curPick != null && (optCode === 0 ? hEl(H, { 'aria-label': G('Doğru|Correct') }) : optCode === curPick ? hEl(sl, { 'aria-label': G('Yanlış|Incorrect') }) : null)))),

      hEl('div', { 'aria-live': 'polite' },
        curPick != null && hEl('div', { className: 'gapTop k11FbWrap' },
          hEl(q, { icon: curPick === 0 ? H : li, type: curPick === 0 ? 'good' : 'warn' },
            hEl('b', null, G(curPick === 0 ? 'Doğru!|Correct!' : 'Bir daha düşün.|Think again.')),
            ' ',
            G(k11ChoiceFeedback(curItem, curPick))),
          curCalib && hEl('div', { className: 'k11CalibNote is-' + curCalib.tone },
            hEl('b', null, G(curCalib.label), ': '),
            G(curCalib.note)),
          curPick !== 0 && curMeta && curMeta.missionTitle && typeof select === 'function' &&
            hEl('button', {
              type: 'button',
              className: 'k11JumpBtn',
              onClick: () => jumpToMission(curMeta.missionIdx)
            }, G('İlgili görevi aç|Open related mission'), ': ', G(Academy.missionLabel(curMeta.missionIdx)), ' · ', G(curMeta.missionTitle), ' ', hEl(F, {})))),

      hEl('div', { className: 'line gapTop' },
        hEl('button', { type: 'button', onClick: close }, G('Sonra devam et|Pause quiz')),
        hEl('button', {
          ref: nextRef,
          type: 'button',
          className: 'primary push',
          disabled: curPick == null,
          onClick: advanceQuestion
        }, G(round.at + 1 === round.items.length ? 'Sonucu gör|See results' : 'Sonraki soru|Next question'), ' ', hEl(F, {})))),

    // 3. DIAGNOSTIC REVIEW VIEW
    review && !round && (() => {
      const diag = k11SummarizeRound(r, review);
      return hEl(x.Fragment, null,
        hEl('div', { className: 'qHello' },
          hEl(Ed, { count: review.correct, max: review.items.length, width: 78, colour: 'var(--success)' }),
          hEl('div', null,
            hEl('h3', null, G(review.correct === review.items.length ? 'Tüm yanıtlar doğru!|All correct!' : 'Tanılayıcı değerlendirme özeti|Diagnostic review')),
            hEl('small', null, G(modeLabel(review.k)), review.outcomeId ? ' · ' + outcomeLabel(review.outcomeId) : '', ' · ', md(review.end)))),

        // Per-Outcome Diagnostic Breakdown
        diag.outcomes.length > 0 && hEl('div', { className: 'k11SumOutcomes' },
          hEl('strong', null, G('Bu turdaki kazanım sonuçların|Outcome breakdown for this round')),
          hEl('div', { className: 'k11SumGrid' },
            diag.outcomes.map((o, oIdx) =>
              hEl('div', { key: o.id, className: 'k11SumCard ' + (o.correct === o.total ? 'isGood' : 'isWarn'), 'data-outcome': o.id },
                hEl('div', { className: 'k11SumTop' },
                  hEl('b', null, outcomeLabel(o.id, oIdx)),
                  hEl('span', null, o.correct + '/' + o.total)),
                hEl('small', null, G(o.text)),
                o.correct < o.total && o.missionTitle && typeof select === 'function' &&
                  hEl('button', {
                    type: 'button',
                    className: 'k11MiniJump',
                    onClick: () => jumpToMission(o.missionIdx)
                  }, G('Görevi tekrarla|Revisit mission'), ': ', G(Academy.missionLabel(o.missionIdx)), ' · ', G(o.missionTitle)))))),

        // Optional Round Confidence Calibration Summary
        diag.calib.rated > 0 && hEl('div', { className: 'k11SumCalib' },
          hEl('strong', null, G('Eminlik kalibrasyonu|Confidence calibration'), ' (', diag.calib.rated, ' ', G('soru|items'), ')'),
          hEl('div', { className: 'k11CalibPills' },
            hEl('span', { className: 'k11Pill good' }, G('Sağlam|Solid'), ': ', diag.calib.solid),
            hEl('span', { className: 'k11Pill info' }, G('Tereddütlü doğru|Tentative'), ': ', diag.calib.lucky),
            hEl('span', { className: 'k11Pill warn' }, G('Aşırı güvenli hata|Overconfident'), ': ', diag.calib.overconf),
            hEl('span', { className: 'k11Pill muted' }, G('Farkında olunan eksik|Aware gap'), ': ', diag.calib.aware))),

        hEl('div', { className: 'line gapBottom' },
          hEl('button', { type: 'button', onClick: () => { setReview(null); bump(); } }, hEl(de, {}), G('Testler|Quizzes')),
          wrongIds.length > 0
            ? hEl('button', { type: 'button', className: 'primary push', onClick: () => startMode(2) }, hEl(mo, {}), G('Yanlışlarımı dene|Retry mistakes'), ' · ', wrongIds.length)
            : diag.nextMission && typeof select === 'function'
              ? hEl('button', { type: 'button', className: 'primary push', onClick: () => jumpToMission(diag.nextMission.missionIdx) }, G('İlgili göreve dön|Open mission'), ' ', hEl(F, {}))
              : hEl('button', { type: 'button', className: 'primary push', onClick: close }, G('Deneye dön|Back to lab'), hEl(F, {}))),

        // Per-Question Review with choice-specific misconception feedback AND exact outcome/mission link!
        review.items.map((qi, idx) => {
          const pk = review.picks[idx];
          const item = bank[qi];
          if (!item) return null;
          const meta = k11QuestionMeta(r, qi);
          const specificFb = pk !== 0 ? k11ChoiceFeedback(item, pk) : '';
          return hEl('details', { key: qi + '-' + idx, className: 'qReview', open: pk !== 0 },
            hEl('summary', null,
              pk === 0 ? hEl(H, { className: 'positive' }) : hEl(sl, { className: 'negative' }),
              hEl('span', null, G(item[0]))),
            hEl('div', { className: 'k11RevTags' },
              hEl('span', { className: 'k11Chip k11Skill' }, G(meta.skillLabel)),
              hEl('span', { className: 'k11Chip k11Out', 'data-outcome': meta.outcomeId }, outcomeLabel(meta.outcomeId))),
            pk !== 0 && hEl('p', { className: 'negative' }, G('Yanıtın|Your answer'), ' · ', G(item[pk + 1])),
            pk !== 0 && specificFb && specificFb !== item[4] &&
              hEl('p', { className: 'k11WhyWrong' }, hEl('b', null, G('Neden yanılttı?|Why this misled:'), ' '), G(specificFb)),
            hEl('p', { className: 'positive' }, hEl('b', null, G('Doğru yanıt|Correct answer'), ': ', G(item[1]))),
            hEl('p', null, G(item[4])),
            hEl('div', { className: 'k11RevFoot' },
              hEl('small', null, G('İlgili görev|Related mission'), ' · ', G(Academy.missionLabel(meta.missionIdx)), ' · ', G(meta.missionTitle || hf[r][meta.missionIdx]?.[0] || '')),
              typeof select === 'function' &&
                hEl('button', { type: 'button', className: 'k11MiniJump', onClick: () => jumpToMission(meta.missionIdx) }, G('Görevi aç|Open mission'))));
        }),
        hEl('button', { type: 'button', className: 'full gapTop', onClick: close }, G('Kapat|Close')));
    })());
}

// Mounted inside Student Growth Dashboard -> P5OutcomesView
function K11StudentAssessmentCard({ user: userProp, who: whoProp, mode: modeProp, labFilter = 'all' }) {
  const hEl = x.createElement;
  const who = whoProp || U.who;
  const mode = modeProp || p5ModeTag(xu);
  const user = userProp || U.users?.[who];
  if (!user) return null;

  const bloom = k11ComputeBloomProfile(user, labFilter);
  const calib = k11ComputeCalibration(user, labFilter);
  const selfSum = k11CountSelfChecks(who, mode);

  return hEl('section', { className: 'p5Card k11Card', 'aria-label': G('Bilişsel beceri ve kalibrasyon profili|Cognitive skill & calibration profile') },
    hEl('div', { className: 'p5HeadRow' },
      hEl('div', null,
        hEl('div', { className: 'p5Eyebrow' }, G('Aşama 11 · Ölçme ve Değerlendirme Profili|Phase 11 · Assessment & Cognitive Profile')),
        hEl('h3', null, G('Bloom Bilişsel Beceri Dağılımı|Bloom Cognitive Skill Breakdown')))),
    hEl('div', { className: 'k11BloomGrid' },
      bloom.items.map(sk =>
        hEl('div', { key: sk.id, className: 'k11SkillRow' },
          hEl('div', { className: 'k11SkillHead' },
            hEl('b', null, G(sk.label)),
            hEl('span', { className: 'k11Chip k11Bloom' }, G(sk.bloom)),
            hEl('strong', { className: 'k11SkillPct is-' + sk.status },
              sk.pct == null ? G('Ölçülmedi|Unassessed') : p5FmtPct(sk.pct))),
          hEl('div', { className: 'p5Bar' },
            hEl('i', { style: { width: (sk.pct ?? 0) + '%' } })),
          hEl('small', null,
            sk.answered > 0
              ? sk.correct + '/' + sk.answered + ' ' + G('doğru|correct')
              : G('Bu beceriden henüz soru çözülmedi.|No questions attempted in this skill yet.'))))),

    bloom.weakest && hEl('div', { className: 'p5AnsCell warnBox', style: { marginTop: '10px' } },
      hEl('b', null, G('Öncelikli Gelişim Becerin|Focus Skill'), ': ', G(bloom.weakest.label), ' (', p5FmtPct(bloom.weakest.pct), ')'),
      hEl('p', { style: { margin: '4px 0 0' } }, G(bloom.weakest.tip))),

    hEl('div', { className: 'p5Grid2', style: { marginTop: '12px' } },
      hEl('div', { className: 'p5AnsCell' },
        hEl('b', null, G('Eminlik Kalibrasyonu|Confidence Calibration')),
        calib.rated > 0
          ? hEl(x.Fragment, null,
              hEl('p', { style: { margin: '4px 0 6px' } },
                G('Kalibrasyon uyumu|Calibration match'), ': ', hEl('b', null, p5FmtPct(calib.calibratedPct)),
                ' · ', calib.rated, ' ', G('işaretli soru|rated items')),
              hEl('div', { className: 'k11CalibPills' },
                hEl('span', { className: 'k11Pill good' }, G('Sağlam|Solid'), ': ', calib.solid),
                hEl('span', { className: 'k11Pill info' }, G('Tereddütlü|Tentative'), ': ', calib.lucky),
                hEl('span', { className: 'k11Pill warn' }, G('Aşırı güvenli hata|Overconfident'), ': ', calib.overconf),
                hEl('span', { className: 'k11Pill muted' }, G('Farkında eksik|Aware gap'), ': ', calib.aware)))
          : hEl('p', { style: { margin: '4px 0 0' } }, G('Kısa testlerde isteğe bağlı “Ne kadar eminsin?” seçeneğini kullandığında öz-güven kalibrasyonun burada oluşur.|Use the optional “How sure are you?” selector in quick checks to track confidence calibration here.'))),
      hEl('div', { className: 'p5AnsCell' },
        hEl('b', null, G('Öz-Değerlendirme Çıkış Biletleri|Self-Check Exit Tickets')),
        hEl('p', { style: { margin: '4px 0 0' } },
          selfSum.doneLabs > 0
            ? selfSum.doneLabs + '/12 ' + G('laboratuvar tamamlandı|labs completed') + ' · ' + G('Ortalama hazır bulunuşluk|Avg readiness') + ': ' + selfSum.avgLevel + '/3'
            : G('Her laboratuvardaki Kısa Test penceresinden 3 maddelik çıkış biletini doldurabilirsin.|Complete the 3-item self-check exit ticket inside any lab’s Quick Check dialog.')))));
}

// Mounted inside Teacher Dashboard -> P5ClassAnalyticsView
function K11TeacherAssessmentCard({ rows, labFilter = 'all', studentFilter = 'all', rangeFilter = 'all' }) {
  const hEl = x.createElement;
  const ta = k11ComputeClassAssessment(rows, { lab: labFilter, student: studentFilter, range: rangeFilter });

  return hEl('section', { className: 'p5Card k11Card', 'aria-label': G('Sınıf Bilişsel Beceri ve Çeldirici Analizi|Class Cognitive & Misconception Analysis') },
    hEl('div', { className: 'p5HeadRow' },
      hEl('div', null,
        hEl('div', { className: 'p5Eyebrow' }, G('Aşama 11 · Gelişmiş Ölçme Analitiği|Phase 11 · Diagnostic Assessment Analytics')),
        hEl('h3', null, G('Sınıfın Bloom Beceri Profili ve Çeldirici Radarı|Class Bloom Skill Profile & Distractor Radar')))),

    hEl('div', { className: 'k11BloomGrid' },
      ta.skills.map(sk =>
        hEl('div', { key: sk.id, className: 'k11SkillRow' },
          hEl('div', { className: 'k11SkillHead' },
            hEl('b', null, G(sk.label)),
            hEl('span', { className: 'k11Chip k11Bloom' }, G(sk.bloom)),
            hEl('strong', null, sk.pct == null ? G('Veri yok|No data') : p5FmtPct(sk.pct))),
          hEl('div', { className: 'p5Bar' },
            hEl('i', { style: { width: (sk.pct ?? 0) + '%' } })),
          hEl('small', null, sk.answered > 0 ? sk.correct + '/' + sk.answered + ' ' + G('yanıt|answers') : G('Henüz yanıt yok|No answers yet'))))),

    hEl('div', { className: 'p5Grid2', style: { marginTop: '12px' } },
      hEl('div', { className: 'p5AnsCell' },
        hEl('b', null, G('En Sık Seçilen Çeldiriciler (Kavram Yanılgısı Radarı)|Most Selected Distractors (Misconception Radar)')),
        ta.topDistractors.length > 0
          ? hEl('ul', { className: 'p5List k11DistList' },
              ta.topDistractors.map(d =>
                hEl('li', { key: d.key },
                  hEl('div', null,
                    hEl('span', { className: 'p5OutcomeId', style: { marginRight: '5px' } }, d.outcomeId),
                    hEl('b', null, '“', G(d.wrongOption), '”'),
                    ' · ', d.count, ' ', G('seçim|picks'),
                    d.unresolved > 0 ? ' (' + d.unresolved + ' ' + G('aktif|active') + ')' : ''),
                  hEl('small', null, G(d.explanation)))))
          : hEl('p', { style: { margin: '6px 0 0' } }, G('Öğrenciler kısa testlerde yanlış çeldiriciler seçtikçe hangi kavram yanılgısının öne çıktığı burada listelenir.|When students pick distractors in quick checks, the most frequent misconceptions appear here.'))),
      hEl('div', { className: 'p5AnsCell' },
        hEl('b', null, G('Sınıf Eminlik Kalibrasyonu|Class Confidence Calibration')),
        ta.calib.rated > 0
          ? hEl(x.Fragment, null,
              hEl('p', { style: { margin: '6px 0' } },
                G('Kalibrasyon uyumu|Calibration match'), ': ', hEl('b', null, p5FmtPct(ta.calib.calibratedPct)),
                ' · ', G('Aşırı güvenli hata|Overconfident errors'), ': ', hEl('b', null, p5FmtPct(ta.calib.overconfPct))),
              hEl('div', { className: 'k11CalibPills' },
                hEl('span', { className: 'k11Pill good' }, G('Sağlam|Solid'), ': ', ta.calib.solid),
                hEl('span', { className: 'k11Pill info' }, G('Tereddütlü|Tentative'), ': ', ta.calib.lucky),
                hEl('span', { className: 'k11Pill warn' }, G('Aşırı güvenli|Overconfident'), ': ', ta.calib.overconf),
                hEl('span', { className: 'k11Pill muted' }, G('Farkında eksik|Aware gap'), ': ', ta.calib.aware)))
          : hEl('p', { style: { margin: '6px 0 0' } }, G('Öğrenciler kısa testlerde isteğe bağlı eminlik düzeyini işaretledikçe sınıf kalibrasyon özeti burada görünür.|Class calibration stats appear here once students use the optional confidence selector in quick checks.')))));
}
