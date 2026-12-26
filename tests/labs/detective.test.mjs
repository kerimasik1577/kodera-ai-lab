import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { runInNewContext } from 'node:vm';
import { webcrypto } from 'node:crypto';
import { testLab } from '../lab.mjs';

testLab('detective', {
  slot: 9, week: 10,
  tabs: ['shadow', 'mirror', 'watermark', 'bot', 'cases', 'duel'],
  events: ['detShadow', 'detMirror', 'detWatermark', 'detBot', 'detExam', 'detDuel'],
  levels: [1, 2, 3], results: [2, 1, 0],
  fail: { opened: 2, verdict: 1 },
  pass: { opened: 6, verdict: 1 }
});

function loadDetRuntime() {
  const html = readFileSync(new URL('../../index.html', import.meta.url), 'utf8');
  const begin = html.indexOf('<script>');
  const end = html.lastIndexOf('var cB=pm.createRoot');
  const noop = () => {};
  const ctx2d = new Proxy({}, { get: () => noop });
  const env = {
    AbortSignal, history: { replaceState: noop }, scrollTo: noop,
    console, crypto: webcrypto, URL, URLSearchParams, TextEncoder, TextDecoder, performance,
    setTimeout: noop, clearTimeout: noop, setInterval: noop, clearInterval: noop,
    location: { hash: '', search: '', href: 'https://example.org/' },
    navigator: { userAgent: 'test', language: 'tr-TR' }, HTMLElement: class {},
    MutationObserver: class { observe() {} }, addEventListener: noop,
    document: {
      querySelectorAll: () => [], addEventListener: noop, documentElement: {},
      createElement: () => ({ style: {}, setAttribute: noop, toDataURL: () => '', getContext: () => ctx2d })
    },
    localStorage: { getItem: () => null, setItem: noop, removeItem: noop }
  };
  env.window = env.self = env;
  runInNewContext(
    html.slice(begin + 8, end) +
      `\nx = Object.assign({}, x, { useState: init => [typeof init === 'function' ? init() : init, () => {}] });
      window.__DET_TEST__ = { DET: window.__KODERA_DET__, detSceneDescription, K6Map, k7MapStory, U, af };
      })();`,
    env,
    { timeout: 15000 }
  );
  return env.window.__DET_TEST__;
}

function collectNodes(node, pred, out = []) {
  if (!node || typeof node !== 'object') return out;
  if (Array.isArray(node)) {
    for (const item of node) collectNodes(item, pred, out);
    return out;
  }
  if (pred(node)) out.push(node);
  if (node.props && node.props.children !== undefined) collectNodes(node.props.children, pred, out);
  return out;
}

function collectText(node, out = []) {
  if (node == null || typeof node === 'boolean') return out;
  if (typeof node === 'string' || typeof node === 'number') {
    out.push(String(node));
    return out;
  }
  if (Array.isArray(node)) {
    for (const item of node) collectText(item, out);
    return out;
  }
  if (typeof node === 'object' && node.props && node.props.children !== undefined) {
    collectText(node.props.children, out);
  }
  return out;
}

test('detective · textual descriptions convey observation without leaking verdict answers', () => {
  const { detSceneDescription, DET, U } = loadDetRuntime();
  const forbiddenPreScan = /\bsahte\b|\byapay\b|çelişki|tutarlı|kanıt yetersiz|\bbot\b|\binsan\b|\bfake\b|contradiction|consistent|insufficient|\bhuman\b/i;
  const scenes = [
    { sceneKind: 'shadow_fake', scannerOn: false },
    { sceneKind: 'shadow_fake', scannerOn: true },
    { sceneKind: 'shadow_real', scannerOn: false },
    { sceneKind: 'shadow_real', scannerOn: true },
    { sceneKind: 'shadow_ambiguous', scannerOn: false },
    { sceneKind: 'shadow_ambiguous', scannerOn: true },
    { sceneKind: 'mirror_fake', scannerOn: false },
    { sceneKind: 'mirror_fake', scannerOn: true },
    { sceneKind: 'mirror_ambiguous', scannerOn: false },
    { sceneKind: 'mirror_ambiguous', scannerOn: true },
    { sceneKind: 'watermark', scannerOn: false, watermarkPattern: 'clean' },
    { sceneKind: 'watermark', scannerOn: false, watermarkPattern: 'grid' },
    { sceneKind: 'watermark', scannerOn: false, watermarkPattern: 'missing' }
  ];
  for (const lang of [0, 1]) {
    U.settings.lang = lang;
    for (const props of scenes) {
      const desc = detSceneDescription(props);
      assert.ok(desc.length >= 25, `Description too short for ${props.sceneKind}`);
      assert.ok(!desc.includes('|'), `Bilingual pipe leaked: ${desc}`);
      assert.doesNotMatch(desc, forbiddenPreScan, `Verdict leaked in ${props.sceneKind} (scan=${props.scannerOn}, lang=${lang}): ${desc}`);
    }
    // All 3 watermark cards before scan MUST produce identical neutral observation text (zero leak!)
    const wmPre = ['clean', 'grid', 'missing'].map(p => detSceneDescription({ sceneKind: 'watermark', scannerOn: false, watermarkPattern: p }));
    assert.equal(new Set(wmPre).size, 1, 'Pre-scan watermark text must be identical across all 3 cards');

    // Bot descriptions report metrics/rest intervals without revealing human/bot verdict
    for (const acc of DET.BOT_ACCOUNTS) {
      const bDesc = detSceneDescription({
        sceneKind: 'bot',
        hourly: acc.hourly,
        postsPerHour: acc.postsPerHour,
        nightActivity: acc.nightActivity,
        copyPasteRate: acc.copyPasteRate,
        isBotAccount: acc.isBot
      });
      assert.doesNotMatch(bDesc, /\bbot\b|\binsan\b|\bhuman\b/i, `Bot description leaked verdict: ${bDesc}`);
    }
  }
});

test('detective · 2D K6Map prevents pre-scan leaks and draws separate light/shadow, mirror guides & neutral bot bars', () => {
  const { K6Map, DET, U } = loadDetRuntime();
  U.settings.lang = 0;
  // 1. Sunlit park BEFORE scan: NO amber light lines and NO red spoiler stroke
    const preShadow = K6Map({ kind: 'det', sceneKind: 'shadow_fake', scannerOn: false });
    const preLines = collectNodes(preShadow, n => n.type === 'line');
    assert.ok(!preLines.some(l => l.props.stroke === '#f59e0b'), 'No sun ray lines before scan');
    assert.ok(!preLines.some(l => l.props.stroke === '#dc2626'), 'No red spoiler shadow before scan');

    // 2. Sunlit park AFTER scan: separate amber dashed light lines AND solid blue shadow lines
    const postShadow = K6Map({ kind: 'det', sceneKind: 'shadow_fake', scannerOn: true });
    const postLines = collectNodes(postShadow, n => n.type === 'line');
    assert.ok(postLines.some(l => l.props.stroke === '#f59e0b' && l.props.strokeDasharray === '4 3'), 'Separate amber dashed light lines');
    assert.ok(postLines.some(l => l.props.stroke === '#0284c7' && !l.props.strokeDasharray), 'Separate solid blue shadow lines');

    // 3. Overcast sky: NO bright sun circle and NO directional light ray
    const ambShadow = K6Map({ kind: 'det', sceneKind: 'shadow_ambiguous', scannerOn: true });
    const ambCircles = collectNodes(ambShadow, n => n.type === 'circle');
    assert.ok(!ambCircles.some(c => c.props.fill === '#f59e0b'), 'Overcast sky has no sun dot');

    // 4. Watermark cards BEFORE scan: identical text and zero pattern leak
    const wmTexts = ['clean', 'grid', 'missing'].map(pat =>
      collectText(K6Map({ kind: 'det', sceneKind: 'watermark', scannerOn: false, watermarkPattern: pat })).join(' ')
    );
    assert.equal(new Set(wmTexts).size, 1, 'Pre-scan watermark 2D cards must not leak status');
    assert.doesNotMatch(wmTexts[0], /clean|grid|missing|Kamera kaydı var|AI bildirimi/i);

    // 5. Mirror guide toggles cleanly and post-decision highlights detail in both cases
    const mOff = K6Map({ kind: 'det', sceneKind: 'mirror_fake', scannerOn: false, revealDetail: false });
    const mOn = K6Map({ kind: 'det', sceneKind: 'mirror_fake', scannerOn: true, revealDetail: false });
    const mDecided = K6Map({ kind: 'det', sceneKind: 'mirror_fake', scannerOn: true, revealDetail: true });
    assert.ok(!collectNodes(mOff, n => n.type === 'line' && n.props.strokeDasharray === '4 3').length, 'Mirror guide off initially');
    assert.equal(collectNodes(mOn, n => n.type === 'line' && n.props.strokeDasharray === '4 3').length, 2, 'Mirror guide draws both matching lines when on');
    assert.ok(collectNodes(mDecided, n => n.type === 'circle' && n.props.fill === 'none').length >= 2, 'Mirror highlights matched pair after decision');

    const mAmbDecided = K6Map({ kind: 'det', sceneKind: 'mirror_ambiguous', scannerOn: true, revealDetail: true });
    assert.ok(collectNodes(mAmbDecided, n => n.type === 'rect' && n.props.stroke === '#d97706').length === 1, 'Narrow mirror highlights frame boundary after decision');

    // 6. Bot accounts include night-active human and neutral 2D bars (no red spoiler)
    const nightHuman = DET.BOT_ACCOUNTS.find(a => !a.isBot && a.nightActivity >= 60);
    assert.ok(nightHuman, 'Includes a night-active human account so night posting alone is not bot proof');
    for (const acc of DET.BOT_ACCOUNTS) {
      const bTree = K6Map({ kind: 'det', sceneKind: 'bot', isBotAccount: acc.isBot, hourly: acc.hourly, copyPasteRate: acc.copyPasteRate });
      const bLines = collectNodes(bTree, n => n.type === 'line');
      assert.ok(!bLines.some(l => l.props.stroke === '#dc2626'), `Bot chart must not leak via red bar color for ${acc.name}`);
    }
});

test('detective · photo history title, neutral exam titles & non-forced AI data invariants', () => {
  const { DET, af } = loadDetRuntime();
  assert.ok(DET.DET_MISSIONS[2][0].startsWith('Fotoğrafın geçmişini araştır|'));
  assert.ok(af[9][2].startsWith('Fotoğrafın geçmişini araştır|'));
  for (const c of DET.EXAM_CASES) {
    assert.doesNotMatch(c.title, /Tutarlı|Consistent|Eski Başlık|Recycled|Sahte|Fake/i, `Exam case title leaks verdict: ${c.title}`);
    assert.ok(c.observed && c.conclusion && c.retryHint, `Exam case ${c.id} has observed/conclusion/retryHint`);
  }
});
