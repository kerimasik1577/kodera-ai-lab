import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { runInNewContext } from 'node:vm';
import { webcrypto } from 'node:crypto';
import { testLab } from '../lab.mjs';
import { runtime } from '../runtime.mjs';

testLab('social', {
  slot: 3, week: 9,
  tabs: ['feed', 'signals', 'bubble', 'build', 'compare', 'history'],
  events: ['feedAction', 'feedWatch', 'feedBubble', 'feedApply', 'feedAB', 'feedTrail'],
  levels: [5, 15, 25], results: [1, 3, 5],
  fail: { diversity: 0 },
  pass: { diversity: 6 }
});

function loadSocialEngine() {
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
      `\nwindow.__SOC__ = { fl, gl, yl, bl, Tl, El, eu, tu, nu, ru, au, ou, am, U,
        socFeedGuideStep, socLastDecisionImpact, socRankingDiff, socTopShareText,
        socCompareVariety, socCreateCommitGuard, socMatchById };
      })();`,
    env,
    { timeout: 15000 }
  );
  return env.window.__SOC__;
}

function collectText(node, out = []) {
  if (node == null || typeof node === 'boolean') return out;
  if (typeof node === 'string' || typeof node === 'number') {
    out.push(String(node));
    return out;
  }
  if (Array.isArray(node)) {
    for (const child of node) collectText(child, out);
    return out;
  }
  if (typeof node === 'object') {
    collectText(node.props?.children, out);
  }
  return out;
}

test('social · sequential steps, unlike reversal, repeated clip, no double-commit and real impact', () => {
  const S = loadSocialEngine();

  // Sequential highlight: Beğen -> Sonraki klip -> Kaydet -> Sonraki klip -> Geç
  let g = S.socFeedGuideStep([], false, false);
  assert.equal(g.target, 'like');

  // Liking advances highlight to Sonraki klip; unliking reverts highlight back to Beğen
  g = S.socFeedGuideStep([], true, false);
  assert.equal(g.target, 'next');
  g = S.socFeedGuideStep([], false, false);
  assert.equal(g.target, 'like');

  // Commit like on clip #0 -> next target is Kaydet
  const t1 = [{ id: 0, watched: 0, like: true, save: false, skip: false }];
  g = S.socFeedGuideStep(t1, false, false);
  assert.equal(g.target, 'save');

  // Real topic score impact of last decision (40 + (-8 + 18) = 50 -> +10)
  const imp1 = S.socLastDecisionImpact(t1);
  assert.equal(imp1.before, 40);
  assert.equal(imp1.after, 50);
  assert.equal(imp1.delta, 10);

  // Clamped topic score never exaggerates delta
  const maxTrail = Array.from({ length: 8 }, (_, k) => ({ id: k * 8, watched: 1, like: true, save: true }));
  const impMax = S.socLastDecisionImpact(maxTrail);
  assert.equal(impMax.before, 100);
  assert.equal(impMax.after, 100);
  assert.equal(impMax.delta, 0);

  // Saving highlights Sonraki klip; un-saving reverts to Kaydet
  g = S.socFeedGuideStep(t1, false, true);
  assert.equal(g.target, 'next');
  g = S.socFeedGuideStep(t1, false, false);
  assert.equal(g.target, 'save');

  // Repeated clip: like & save on clip #0, skip clip #0 -> only 1 unique clip (< 3), NOT complete
  const repeatedTrail = [
    { id: 0, watched: 0, like: true, save: false, skip: false },
    { id: 0, watched: 0, like: false, save: true, skip: false },
    { id: 0, watched: 0, like: false, save: false, skip: true }
  ];
  g = S.socFeedGuideStep(repeatedTrail, false, false);
  assert.equal(g.uniq, 1);
  assert.equal(g.complete, false);

  // Three distinct clips (like, save, skip) -> complete
  const fullTrail = [
    { id: 0, watched: 0, like: true, save: false, skip: false },
    { id: 1, watched: 0, like: false, save: true, skip: false },
    { id: 2, watched: 0, like: false, save: false, skip: true }
  ];
  g = S.socFeedGuideStep(fullTrail, false, false);
  assert.equal(g.uniq, 3);
  assert.equal(g.complete, true);

  // A single decision must never be counted twice on the same turn
  const guard = S.socCreateCommitGuard();
  assert.equal(guard(0), true);
  assert.equal(guard(0), false);
  assert.equal(guard(1), true);
  assert.equal(guard(1), false);

  // Unchanged ranking (Popular policy ignores interest scores) is truthfully reported as unchanged
  const pool = S.eu(t1);
  const popBefore = S.El([], 1, S.yl, 8, pool);
  const popAfter = S.El(t1, 1, S.yl, 8, pool);
  const popDiff = S.socRankingDiff(popBefore, popAfter);
  assert.equal(popDiff.orderChanged, false);
  assert.equal(popDiff.movedPositions, 0);
});

test('social · equal diversity, natural-language top share, fixed-ID A/B matching and footprint diff', () => {
  const S = loadSocialEngine();

  // Equal diversity handling
  assert.equal(S.socCompareVariety(5, 5), 2);
  assert.equal(S.socCompareVariety(8, 3), 0);
  assert.equal(S.socCompareVariety(3, 8), 1);

  // Round 6 bubble comparison has 3 vs 8 distinct topics
  const forYou = S.au(0, 12, 0);
  const disc = S.au(0, 12, 3);
  assert.equal(forYou[6].metrics.variety, 3);
  assert.equal(disc[6].metrics.variety, 8);

  // Natural-language real count format instead of %87,5
  const defRes = S.ou(S.yl);
  assert.equal(S.socTopShareText(defRes.rows, defRes.metrics, 0), '8 videodan 7’si uzay hakkında');
  assert.equal(S.socTopShareText(defRes.rows, defRes.metrics, 1), '7 of 8 videos about space');
  assert.equal(defRes.ok.filter(Boolean).length, 1);

  // Lowering only cards-per-topic cap to 3 achieves 4/4 across both profiles
  const cap3 = S.ou({ ...S.yl, cap: 3 });
  assert.deepEqual([...cap3.ok], [true, true, true, true]);
  assert.equal(S.socTopShareText(cap3.rows, cap3.metrics, 0), '8 videodan 3’ü uzay hakkında');

  // Fixed-ID matching in A/B test
  const listA = S.El(S.ru(0), 0, S.yl);
  const listB = S.El(S.ru(0), 3, S.yl);
  const matched = S.socMatchById(listA, listB);
  assert.equal(matched.sharedIds.length, new Set(matched.sharedIds).size);
  for (const id of matched.sharedIds) {
    assert.ok(listA.some(r => r.id === id) && listB.some(r => r.id === id));
  }

  // Sample history with vs without one decision marks changed/moved cards
  const withDec = S.El(S.am, 0, S.yl);
  const withoutDec = S.El(S.am.filter((_, idx) => idx !== 1), 0, S.yl);
  const histDiff = S.socRankingDiff(withDec, withoutDec);
  assert.equal(histDiff.orderChanged, true);
  assert.ok(histDiff.replacedCount >= 1 && histDiff.reorderedCount >= 1);
});

test('social · personal feed state stays isolated from virtual viewer experiments', () => {
  const env = runtime();
  const lab = env.student.labs[3];
  const { context } = env.render('social/feed');

  // Record one personal feed decision
  const personalTrail = [{ id: 4, watched: 0.5, like: true, save: false, skip: false }];
  context.u({ trail: personalTrail, total: 1 }, 'feedAction', null);
  assert.deepEqual(lab.trail, personalTrail);
  assert.equal(lab.total, 1);

  // Run all virtual viewer experiments: watch time, bubble, rule build, A/B compare, sample history
  context.u({ watchTrial: { times: [20, 90], k: 0, results: [38, 57], diff: 19 } }, 'feedWatch', 1);
  context.u({ bubbleData: { n: [3, 8], k: 0, step: 6 } }, 'feedBubble', 2);
  context.u({ tests: 1, lastTest: 4 }, 'feedBuild', null);
  context.u({ pairResult: { pair: [0, 3], who: 1, shared: 2 } }, 'feedAB', 4);
  context.u({}, 'feedTrail', 5);

  // Personal feed trail and total must remain completely untouched
  assert.deepEqual(lab.trail, personalTrail);
  assert.equal(lab.total, 1);
});

test('social · rendered views show required titles, natural counts, topic names and change markers', () => {
  const env = runtime();

  // Mission 4 (build): cap promoted, "8 videodan 7’si uzay hakkında" shown, no "%87,5"
  const buildView = env.render('social/build');
  const sliderText = buildView.find('slider').flatMap(n => collectText(n)).join(' ');
  const shareText = buildView.find('socShareBanner').flatMap(n => collectText(n)).join(' ');
  const panelText = buildView.find('panel').flatMap(n => collectText(n)).join(' ');
  assert.ok(sliderText.includes('Konu başına kart sınırı'));
  assert.ok(shareText.includes('8 videodan 7’si uzay hakkında'));
  assert.ok(!panelText.includes('%87,5'));
  assert.ok(buildView.find('socAdvanced').length >= 1);

  // Mission 5 (compare): heading is "İki sıralamayı karşılaştır"
  const compareView = env.render('social/compare');
  const compareText = compareView.find('panel').flatMap(n => collectText(n)).join(' ');
  assert.ok(compareText.includes('İki sıralamayı karşılaştır'));

  // Mission 6 (history): sample history shows both lists, changed card markers and privacy notice
  const histView = env.render('social/history');
  const histText = histView.find('panel').flatMap(n => collectText(n)).join(' ');
  const noteText = histView.find('note').flatMap(n => collectText(n)).join(' ');
  const footText = histView.find('socFootprintCompare').flatMap(n => collectText(n)).join(' ');
  assert.ok(footText.includes('Bu karar varken'));
  assert.ok(footText.includes('Bu karar yokken'));
  assert.ok((histText + ' ' + noteText).includes('Gerçek platform verisi toplanmaz'));
  assert.ok(histView.find('socFootCard').some(card => card.props['data-diff'] !== 'same'));

  // Mission 3 (bubble): topic names rendered beside colors in topic legend
  const bubbleView = env.render('social/bubble');
  const legendText = bubbleView.find('socTopicLegend').flatMap(n => collectText(n)).join(' ');
  assert.ok(legendText.includes('Uzay'));
});
