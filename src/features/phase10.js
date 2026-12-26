// Phase 10 — Pedagogical mission cards, optional Predict-First inquiry prompt,
// real-world transfer reflection and structured 6-stage Mission Picker.
// Predictions stay in session memory (never mutating saved marks, XP or learner state).

const k10PredStore = new Map();

function k10Text(str) {
  return G(k7FlatView() ? k7FlatCopy(str) : str);
}

function k10Info(slug, n) {
  const row = k10Missions[slug]?.[n];
  if (!row) return null;
  const [stage, bloom, outcome, concept, hook, predictQ, predictOpts, predictNote, reflect] = row;
  return {
    stage,
    stageLabel: k10Stages[stage] || 'Keşfet|Explore',
    bloom,
    bloomLabel: k10Blooms[bloom] || 'Anla|Understand',
    outcome,
    concept,
    hook,
    predictQ,
    predictOpts,
    predictNote,
    reflect
  };
}

function k10OutcomeText(labIdx, outcomeId) {
  const list = window.__KODERA_P5_TEACHER__?.[labIdx]?.lesson?.outcomes || (typeof k11OutcomeTable !== 'undefined' ? k11OutcomeTable[labIdx] : null);
  const hit = Array.isArray(list) ? list.find(o => o.id === outcomeId) : null;
  return hit ? G(hit.text) : '';
}

function k10PredKey(slug, n) {
  return String(U.who || 'anon') + ':' + slug + ':' + n;
}

function K10MissionMeta({ slug, labIdx, n }) {
  const h = x.createElement;
  if (k6Projection) return null;
  const info = k10Info(slug, n);
  if (!info) return null;
  const outcomeTitle = k10OutcomeText(labIdx, info.outcome);
  return h('div', { className: 'k10meta', 'data-outcome': info.outcome },
    h('div', { className: 'k10tags' },
      h('span', { className: 'k10chip k10st-' + info.stage }, G(info.stageLabel)),
      h('span', { className: 'k10chip k10bloom', title: outcomeTitle || undefined, 'data-outcome': info.outcome },
        G(info.bloomLabel))),
    h('p', { className: 'k10hook' }, k10Text(info.hook)));
}

function K10Predict({ slug, n, done, show }) {
  const h = x.createElement;
  if (k6Projection) return null;
  const info = k10Info(slug, n);
  if (!info) return null;
  const key = k10PredKey(slug, n);
  const [saved, setSaved] = x.useState(() => (k10PredStore.has(key) ? k10PredStore.get(key) : null));
  const [open, setOpen] = x.useState(false);
  const pick = typeof saved === 'number' ? saved : null;
  const skipped = saved === 'skip';

  function choose(idx) {
    k10PredStore.set(key, idx);
    setSaved(idx);
  }
  function skip() {
    k10PredStore.set(key, 'skip');
    setSaved('skip');
    setOpen(false);
  }

  if (done) {
    return h('div', { className: 'k10reflect', role: 'region', 'aria-label': G('Günlük hayat bağı|Real-world link') },
      h('strong', null, G('Günlük hayat bağı|Real-world link'), ' · ', G(info.concept)),
      pick !== null && info.predictOpts[pick]
        ? h('p', { className: 'k10mine' }, h('b', null, G('Önceki tahminin:|Your prediction:'), ' '), G(info.predictOpts[pick]))
        : null,
      h('p', null, k10Text(info.reflect)),
      h('button', { type: 'button', className: 'k10logBtn', onClick: () => show('journal') },
        G('İsteğe bağlı gözlem yaz|Add optional observation')));
  }

  return h('details', {
    className: 'k10predict',
    open,
    onToggle: e => setOpen(!!e.currentTarget.open)
  },
    h('summary', null,
      G(pick !== null ? '✓ Tahminin kaydedildi|✓ Prediction saved'
        : skipped ? 'Tahmin atlandı (isteğe bağlı)|Prediction skipped (optional)'
        : 'Önce tahmin et (isteğe bağlı)|Predict first (optional)')),
    h('div', { className: 'k10pbody' },
      h('p', { className: 'k10pq' }, k10Text(info.predictQ)),
      h('div', { className: 'k10opts', role: 'group', 'aria-label': G('Tahmin seçenekleri|Prediction choices') },
        info.predictOpts.map((opt, idx) =>
          h('button', {
            key: idx,
            type: 'button',
            'aria-pressed': pick === idx,
            className: pick === idx ? 'isPicked' : '',
            onClick: () => choose(idx)
          }, G(opt)))),
      pick !== null
        ? h('p', { className: 'k10pnote', role: 'status' },
            k10Text(info.predictNote), ' ',
            G('Yanlış tahmin puan düşürmez.|Wrong guesses never cost points.'))
        : h('div', { className: 'k10pfoot' },
            h('small', null, G('İstersen tahmin yapmadan doğrudan deneye geçebilirsin.|You can jump straight into the experiment without predicting.')),
            h('button', { type: 'button', className: 'k10skipBtn', onClick: skip },
              G('Tahmini atla|Skip prediction')))));
}

function K10PickerRow({ index, title, desc, done, active, onSelect }) {
  const h = x.createElement;
  const { idx: labIdx } = pd();
  const slug = ff[labIdx];
  const info = k10Info(slug, index);
  return h(Academy.MissionChoice, {
    index, title: G(title), description: G(desc), done, active, onSelect, check: h(H, {}), arrow: h(dt, {}), translate: G,
    info: info && {
      stage: info.stage, stageLabel: G(info.stageLabel), outcome: info.outcome,
      outcomeTitle: k10OutcomeText(labIdx, info.outcome), bloom: G(info.bloomLabel), hook: k10Text(info.hook)
    }
  });
}
