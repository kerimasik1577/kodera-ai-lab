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
  return h('div', { className: 'k10meta' },
    h('div', { className: 'k10tags' },
      h('span', { className: 'k10chip k10st-' + info.stage }, G(info.stageLabel)),
      h('span', { className: 'k10chip k10bloom', title: outcomeTitle || info.outcome },
        G(info.bloomLabel) + ' · ' + info.outcome)),
    h('p', { className: 'k10hook' }, k10Text(info.hook)));
}

function K10Predict({ slug, n, done, show }) {
  const h = x.createElement;
  if (k6Projection) return null;
  const info = k10Info(slug, n);
  if (!info) return null;
  const key = k10PredKey(slug, n);
  const [pick, setPick] = x.useState(() => (k10PredStore.has(key) ? k10PredStore.get(key) : null));

  function choose(idx) {
    k10PredStore.set(key, idx);
    setPick(idx);
  }

  if (done) {
    return h('div', { className: 'k10reflect', role: 'region', 'aria-label': G('Günlük hayat bağı|Real-world link') },
      h('strong', null, G('Günlük hayat bağı|Real-world link'), ' · ', G(info.concept)),
      pick !== null && info.predictOpts[pick]
        ? h('p', { className: 'k10mine' }, h('b', null, G('Önceki tahminin:|Your prediction:'), ' '), G(info.predictOpts[pick]))
        : null,
      h('p', null, k10Text(info.reflect)),
      h('button', { type: 'button', className: 'k10logBtn', onClick: () => show('journal') },
        G('Deftere yansıt|Add to notebook')));
  }

  return h('details', { className: 'k10predict' },
    h('summary', null,
      G(pick !== null ? '✓ Tahminin kaydedildi|✓ Prediction saved' : 'Önce tahmin et (isteğe bağlı)|Predict first (optional)')),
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
        ? h('p', { className: 'k10pnote', role: 'status' }, k10Text(info.predictNote))
        : null));
}

function K10PickerRow({ index, title, desc, done, active, onSelect }) {
  const h = x.createElement;
  const { idx: labIdx } = pd();
  const slug = ff[labIdx];
  const info = k10Info(slug, index);
  const xp = index < 4 ? 50 : 25;
  const outcomeTitle = info ? k10OutcomeText(labIdx, info.outcome) : '';
  return h('button', {
    type: 'button',
    className: 'listMission k10pickRow ' + (active ? 'here' : ''),
    onClick: () => onSelect(index)
  },
  h('span', { className: 'dotN ' + (done ? 'yes' : '') }, done ? h(H, {}) : index + 1),
  h('span', { className: 'k10pickMain' },
    h('span', { className: 'k10pickTop' },
      h('b', null, G(title)),
      h('span', { className: 'k10pickXp' }, xp + ' XP'),
      info ? h('span', { className: 'k10chip k10st-' + info.stage }, G(info.stageLabel)) : null,
      info ? h('span', { className: 'k10chip k10bloom', title: outcomeTitle || info.outcome }, G(info.bloomLabel) + ' · ' + info.outcome) : null),
    info ? h('em', { className: 'k10pickHook' }, k10Text(info.hook)) : null,
    h('small', null, G(desc))),
  h(dt, {}));
}
