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
        socCompareVariety, socCreateCommitGuard, socMatchById,
        socRuleUsesInterest, socFeedComparison, socFeedVerdictText,
        k9ExtractSnapshot, k9RenderSummary, k9Cards, k10Missions, k12LabVisuals, koderaMissionCopy };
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

test('social · feed top-3 comparison, policy truthfulness, equal scores, missing state and unified copy', () => {
  const S = loadSocialEngine();
  S.U.settings.lang = 0;

  // 1. Copy checks: question, hint, scene cue, and reflection never promise automatic order shifts
  const qTr = S.k10Missions.social[0][4].split('|')[0];
  assert.equal(qTr, 'Bir klibi beğenince ilgi puanın ve sıradaki önerilerin nasıl etkilenir?');
  assert.ok(!S.k10Missions.social[0][4].includes('anında değişir'));
  assert.ok(!S.k12LabVisuals.social.cue3D.includes('nasıl kaydırdığını'));
  assert.ok(!S.k12LabVisuals.social.cue2D.includes('nasıl kaydırdığını'));
  const socialSlot = S.koderaMissionCopy.findIndex(m => m[0][0].startsWith('Akışı değiştir|'));
  assert.ok(socialSlot >= 0);
  assert.equal(S.koderaMissionCopy[socialSlot][0][2].split('|')[0], qTr);
  assert.ok(S.koderaMissionCopy[socialSlot][0][3].includes('değişebilir ya da aynı kalabilir'));

  // 2. Default 3/3 flow (Beğen -> Next -> Kaydet -> Next -> Geç): panel comparison & Koda summary agree on exact top-3 IDs
  const q0 = S.tu([], 0, S.yl);
  const c0 = q0[0];
  const t1 = [{ id: c0.id, watched: 0, like: true, save: false, skip: false, policy: 0 }];
  const c1 = S.tu(t1, 0, S.yl)[0];
  const t2 = [...t1, { id: c1.id, watched: 0, like: false, save: true, skip: false, policy: 0 }];
  const c2 = S.tu(t2, 0, S.yl)[0];
  const t3 = [...t2, { id: c2.id, watched: 0, like: false, save: false, skip: true, policy: 0 }];

  const cmpDef = S.socFeedComparison(t3, 0, S.yl, 3);
  assert.equal(cmpDef.valid, true);
  assert.equal(cmpDef.limit, 3);
  assert.equal(cmpDef.usesInterest, true);
  assert.equal(cmpDef.scoreBefore, 66);
  assert.equal(cmpDef.scoreAfter, 43);
  assert.equal(cmpDef.scoreDelta, -23);
  assert.equal(cmpDef.scoreChanged, true);
  assert.equal(cmpDef.orderChanged, true);
  assert.equal(cmpDef.movedPositions, 3);
  assert.deepEqual(cmpDef.afterIds, S.tu(t3, 0, S.yl).slice(0, 3).map(r => r.id));

  const snapDef = S.k9ExtractSnapshot('social', 0, { trail: t3, total: 3, policy: 0, own: S.yl }, null);
  assert.equal(snapDef.compared, true);
  assert.equal(snapDef.limit, 3);
  assert.equal(snapDef.usesInterest, true);
  assert.equal(snapDef.orderChanged, cmpDef.orderChanged);
  assert.deepEqual(snapDef.beforeIds, cmpDef.beforeIds);
  assert.deepEqual(snapDef.afterIds, cmpDef.afterIds);
  const sumDef = S.k9RenderSummary('social', 0, snapDef, S.k9Cards.social[0]);
  assert.equal(sumDef.changed, S.socFeedVerdictText(cmpDef, 0, false));
  assert.ok(sumDef.changed.includes('İlk üç öneride 3 sıra değişti'));
  assert.ok(!sumDef.changed.includes('ilgi puanını kullanmadığı'));

  // 3. Interest-using policy where score changes yet top 3 stay identical (never blame policy!)
  // Skipping clip #0 on first step drops Space 40->17 while shared pool eu([c0]) excludes played clip #0
  const skipFirst = [{ id: 0, watched: 0, like: false, save: false, skip: true, policy: 0 }];
  const cmpSame1 = S.socFeedComparison(skipFirst, 0, S.yl, 3);
  assert.equal(cmpSame1.valid, true);
  assert.equal(cmpSame1.usesInterest, true);
  assert.equal(cmpSame1.scoreBefore, 40);
  assert.equal(cmpSame1.scoreAfter, 17);
  assert.equal(cmpSame1.scoreChanged, true);
  assert.equal(cmpSame1.orderChanged, false);
  assert.deepEqual(cmpSame1.beforeIds, cmpSame1.afterIds);
  assert.ok(!cmpSame1.beforeIds.includes(0) && !cmpSame1.afterIds.includes(0));

  // Complete 3/3 flow ending with unchanged top 3 in Sana özel (skip non-top-3 topic Robotics clip #4)
  const tSame3 = [...t2, { id: 4, watched: 0, like: false, save: false, skip: true, policy: 0 }];
  const snapSame = S.k9ExtractSnapshot('social', 0, { trail: tSame3, total: 3, policy: 0, own: S.yl }, null);
  assert.equal(snapSame.compared, true);
  assert.equal(snapSame.usesInterest, true);
  assert.equal(snapSame.scoreChanged, true);
  assert.equal(snapSame.orderChanged, false);
  const sumSame = S.k9RenderSummary('social', 0, snapSame, S.k9Cards.social[0]);
  assert.ok(sumSame.changed.includes('Puanın değişti'));
  assert.ok(sumSame.changed.includes('İlk üç öneri aynı sırada kaldı'));
  assert.ok(!sumSame.changed.includes('ilgi puanını kullanmadığı'));

  // 4. Policy that explicitly ignores interest scores (Popular = 1, Latest = 2, custom weights[0] = 0)
  const snapPop = S.k9ExtractSnapshot('social', 0, { trail: t3, total: 3, policy: 1, own: S.yl }, null);
  assert.equal(snapPop.usesInterest, false);
  assert.equal(snapPop.orderChanged, false);
  const sumPop = S.k9RenderSummary('social', 0, snapPop, S.k9Cards.social[0]);
  assert.ok(sumPop.changed.includes('Popüler') && sumPop.changed.includes('ilgi puanını kullanmadığı'));
  assert.equal(S.socRuleUsesInterest(2, S.yl), false);
  assert.equal(S.socRuleUsesInterest(4, { weights: [0, 50, 50, 0, 0], cap: 8 }), false);
  assert.equal(S.socRuleUsesInterest(4, { weights: [40, 20, 20, 10, 10], cap: 4 }), true);

  // 5. Equal scores: clamped 100->100 (delta 0) & neutral watch (~29%, delta 0) & equal-score tie-breaking
  const clamped = [
    ...Array.from({ length: 6 }, (_, k) => ({ id: k * 8, watched: 1, like: true, save: true })),
    { id: 48, watched: 1, like: true, save: true }
  ];
  const cmpClamp = S.socFeedComparison(clamped, 0, S.yl, 3);
  assert.equal(cmpClamp.scoreBefore, 100);
  assert.equal(cmpClamp.scoreAfter, 100);
  assert.equal(cmpClamp.scoreChanged, false);
  const clampVerdict = S.socFeedVerdictText(cmpClamp, 0, false);
  assert.ok(clampVerdict.includes('aynı kaldı (100 → 100)'));
  assert.ok(!clampVerdict.includes('Puanın değişti'));

  const pureInterest = { weights: [100, 0, 0, 0, 0], cap: 8 };
  const cmpTie = S.socFeedComparison([{ id: 0, watched: 8 / 28, like: false, save: false, skip: false }], 4, pureInterest, 3);
  assert.equal(cmpTie.scoreBefore, 40);
  assert.equal(cmpTie.scoreAfter, 40);
  assert.equal(cmpTie.scoreChanged, false);
  assert.equal(cmpTie.orderChanged, false);
  assert.deepEqual([...cmpTie.beforeIds], [1, 2, 3]);
  assert.deepEqual([...cmpTie.afterIds], [1, 2, 3]);

  // 6. Missing comparison & legacy saved snapshot never fabricate a change or blame the rule
  const cmpEmpty = S.socFeedComparison([], 0, S.yl, 3);
  assert.equal(cmpEmpty.valid, false);
  assert.equal(cmpEmpty.orderChanged, null);
  const snapMissing = S.k9ExtractSnapshot('social', 0, { trail: [], total: 3, policy: 0, own: S.yl }, null);
  assert.equal(snapMissing.compared, false);
  const sumMissing = S.k9RenderSummary('social', 0, snapMissing, S.k9Cards.social[0]);
  assert.ok(sumMissing.changed.includes('ölçülemedi'));
  const sumLegacy = S.k9RenderSummary('social', 0, { total: 3, orderChanged: false }, S.k9Cards.social[0]);
  assert.ok(!sumLegacy.changed.includes('ilgi puanını kullanmadığı'));

  // 7. Preview vs saved copy distinction + EN translation check
  const prevTxt = S.socFeedVerdictText(cmpDef, 0, true);
  const savedTxt = S.socFeedVerdictText(cmpDef, 0, false);
  assert.ok(prevTxt.startsWith('Önizleme:') && !savedTxt.startsWith('Önizleme:'));
  S.U.settings.lang = 1;
  assert.ok(S.socFeedVerdictText(cmpSame1, 0, false).includes('top three recommendations stayed in the same order'));
  assert.ok(S.socFeedVerdictText(cmpEmpty, 0, false).includes('No valid before/after comparison'));
  S.U.settings.lang = 0;
});
