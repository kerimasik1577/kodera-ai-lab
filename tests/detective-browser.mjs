// Run after npm run build. Verifies Lab 10 (#detective) at 1366x768 & 390x844 (TR & EN):
// - Both weather cases (predict -> Light Scanner -> verdict, separate lines, missing shadow != fake)
// - Mirror toggleable guide line, post-decision detail highlight, no unseen-detail conclusion
// - Photo history ("Fotoğrafın geçmişini araştır"): 3 cards, zero pre-scan leak, C2PA vs watermark
// - Bot hunter: 3 accounts comparison, night posting != bot proof, two separated observations
// - Detective exam: answer first -> "Ne gördün? Bundan ne çıkarabilirsin?", clue return preserves prior solves
// - Physics duel: equal scale scan, montage alternative explanation, no forced "definitely AI"
// - Re-solving the same case never increments the counter or XP; textual description gives observation without answer.
import { chromium } from 'playwright-core';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';

const chrome = process.env.KODERA_CHROME;
const browser = await chromium.launch(chrome ? { executablePath: chrome } : { channel: 'chrome' });
const url = 'http://localhost/index.html#detective/';
const errors = [];

async function open(width, lang, graphics = 'flat') {
  const p = await browser.newPage({
    viewport: { width, height: width < 600 ? 844 : 768 },
    reducedMotion: width < 600 ? 'reduce' : 'no-preference'
  });
  p.setDefaultTimeout(15000);
  p.on('pageerror', e => errors.push(String(e)));
  await p.route('**/*', async route => {
    const { origin, pathname } = new URL(route.request().url());
    if (origin !== 'http://localhost' || !/^\/(index\.html|samples\/[\w.-]+)$/.test(pathname)) return route.abort();
    const contentType = { html: 'text/html', js: 'application/javascript', webp: 'image/webp' }[pathname.split('.').pop()];
    await route.fulfill({ body: await readFile(new URL('..' + pathname, import.meta.url)), contentType });
  });
  await p.addInitScript(profile => {
    if (!localStorage.getItem('kodera-studio-3')) localStorage.setItem('kodera-studio-3', JSON.stringify(profile));
  }, {
    version: 3,
    who: 'DetTest',
    users: { DetTest: { group: '7A', labs: Array.from({ length: 12 }, () => ({})) } },
    groups: { '7A': { lab: 9, level: 1, mission: 0 } },
    settings: { lang, graphics6: graphics, palette6: width < 600 }
  });
  await p.goto(url + 'shadow');
  await p.waitForSelector('.detLab');
  return p;
}

async function checkLayout(p) {
  const lab = p.locator('.detLab');
  const bad = await p.evaluate(() => {
    const list = [...document.querySelectorAll('.detLab *')].filter(
      n => n.clientWidth && n.getClientRects().length && n.scrollWidth > n.clientWidth + 2
    );
    return [document.documentElement.scrollWidth > innerWidth + 1, ...list.map(n => n.className)];
  });
  assert.deepEqual(bad, [false], p.url() + ' horizontal overflow: ' + JSON.stringify(bad));
  assert.doesNotMatch(await lab.innerText(), /NaN|Infinity|undefined|\|/);
}

async function exerciseAllSixTabs(width, lang, graphics) {
  const p = await open(width, lang, graphics);
  const lab = p.locator('.detLab');
  const xp = p.locator('.k8head > small');

  // --- 1. Işık ve gölge (shadow) ---
  await checkLayout(p);
  // Before scan: no breakdown/verdict leak, textual observation present without verdict
  assert.equal(await lab.locator('.detBreakdown').count(), 0, 'No verdict breakdown before decision');
  const preShadowCaption = await lab.locator('.k6map figcaption, .nnStoryBar').first().innerText();
  assert.doesNotMatch(preShadowCaption, /çelişki|sahte|yapay|contradiction|fake/i, 'Pre-scan observation leaks no verdict');

  // Case A (Sunlit Park): predict -> open light scanner -> separate lines -> verdict
  await lab.locator('.detMiniOpts button').nth(1).click();
  assert.equal(await lab.locator('.detBreakdown').count(), 0, 'Prediction must not leak result');
  await lab.getByRole('button', { name: lang ? /Enable Light Scanner/ : /Işık Tarayıcısını Aç/ }).click();
  const legText = await lab.locator('.detLegend').innerText();
  assert.match(legText, lang ? /Light direction/ : /Işık yönü/);
  assert.match(legText, lang ? /Observed shadow/ : /Gözlenen gölge/);

  await lab.locator('[data-k9-group="det-shadow-opts"] button').nth(1).click();
  assert.ok((await lab.locator('.checkpoints').innerText()).includes('(1/2)'));
  // Re-solving Case A must NOT increment counter!
  await lab.locator('[data-k9-group="det-shadow-opts"] button').nth(1).click();
  await lab.locator('[data-k9-group="det-shadow-opts"] button').nth(1).click();
  assert.ok((await lab.locator('.checkpoints').innerText()).includes('(1/2)'), 'Re-solving Case A must not increment counter');

  // Case B (Overcast Sky): predict -> open light scanner -> wrong pick shows missing shadow != fake -> right pick completes 2/2
  await lab.getByRole('button', { name: lang ? /Case B/ : /Vaka B/ }).click();
  assert.equal(await lab.locator('.detBreakdown').count(), 0, 'Case B starts clean without leaked verdict');
  await lab.locator('.detMiniOpts button').nth(1).click();
  await lab.getByRole('button', { name: lang ? /Enable Light Scanner/ : /Işık Tarayıcısını Aç/ }).click();
  // Try wrong contradiction pick first
  await lab.locator('[data-k9-group="det-shadow-opts"] button').nth(1).click();
  const wrongTxt = await lab.locator('.detWrongLead').innerText();
  assert.match(wrongTxt, lang ? /NOT proof of fakery/i : /sahtecilik kanıtı değildir/i);
  assert.ok((await lab.locator('.checkpoints').innerText()).includes('(1/2)'));
  // Pick insufficient evidence
  await lab.locator('[data-k9-group="det-shadow-opts"] button').nth(2).click();
  assert.ok((await lab.locator('.checkpoints').innerText()).includes('(2/2)'));
  assert.equal((await xp.innerText()).trim(), '50 XP');
  // Re-solving Case B must stay 2/2 and 50 XP
  await lab.locator('[data-k9-group="det-shadow-opts"] button').nth(2).click();
  assert.ok((await lab.locator('.checkpoints').innerText()).includes('(2/2)'));
  assert.equal((await xp.innerText()).trim(), '50 XP');

  // --- 2. Yansıma dedektifi (mirror) ---
  await p.goto(url + 'mirror');
  await p.waitForSelector('[data-k9-group="det-mirror-opts"]');
  await checkLayout(p);
  const guideBtn = lab.getByRole('button', { name: lang ? /Matching Guide/ : /Eşleştirme Kılavuzunu/ });
  assert.equal(await guideBtn.getAttribute('aria-pressed'), 'false');
  await guideBtn.click();
  assert.equal(await guideBtn.getAttribute('aria-pressed'), 'true');
  await guideBtn.click();
  assert.equal(await guideBtn.getAttribute('aria-pressed'), 'false');
  await guideBtn.click();
  assert.equal(await lab.locator('.detDetailBadge').count(), 0, 'Detail not highlighted before decision');
  await lab.locator('[data-k9-group="det-mirror-opts"] button').nth(0).click();
  assert.equal(await lab.locator('.detDetailBadge').count(), 1, 'Case A highlights detail after decision');
  // Re-solve Case A -> still 1/2
  await lab.locator('[data-k9-group="det-mirror-opts"] button').nth(0).click();
  assert.ok((await lab.locator('.checkpoints').innerText()).includes('(1/2)'));

  await lab.getByRole('button', { name: lang ? /Case B/ : /Vaka B/ }).click();
  assert.equal(await lab.locator('.detDetailBadge').count(), 0, 'Case B detail not highlighted before decision');
  await lab.locator('[data-k9-group="det-mirror-opts"] button').nth(2).click();
  assert.equal(await lab.locator('.detDetailBadge').count(), 1, 'Case B highlights narrow frame/frost detail after decision');
  assert.ok((await lab.locator('.checkpoints').innerText()).includes('(2/2)'));
  assert.equal((await xp.innerText()).trim(), '100 XP');

  // --- 3. Fotoğrafın geçmişini araştır (watermark) ---
  await p.goto(url + 'watermark');
  await p.waitForSelector('[data-k9-group="det-wm-opts"]');
  await checkLayout(p);
  const wmHeader = await lab.locator('h3').first().innerText();
  assert.match(wmHeader, lang ? /Investigate photo history/i : /Fotoğrafın geçmişini araştır/i);
  assert.equal(await lab.locator('.detConceptBox').count(), 2, 'C2PA and watermark explained separately');

  const cardChoices = [0, 1, 2]; // Card 1 -> verified_cam, Card 2 -> declared_ai, Card 3 -> insufficient
  for (let i = 0; i < 3; i++) {
    await lab.getByRole('button', { name: lang ? new RegExp('Card ' + (i + 1)) : new RegExp('Kart ' + (i + 1)) }).click();
    // Pre-scan check: ZERO sample record leak and verdict buttons disabled before clicking "Kaydı incele"
    assert.equal(await lab.locator('.detRecordBox').count(), 0, `Card ${i + 1} record must stay hidden before inspection`);
    const wmTextPre = await lab.innerText();
    assert.doesNotMatch(wmTextPre, /Okul Kamerası M4|School Camera M4|Üretken Görsel Aracı|Visual AI Tool/i, `Card ${i + 1} leaked record before scan`);
    assert.equal(await lab.locator('[data-k9-group="det-wm-opts"] button').first().isDisabled(), true);

    await lab.getByRole('button', { name: lang ? /Inspect record/ : /Kaydı incele/ }).click();
    assert.equal(await lab.locator('.detRecordBox').count(), 1, `Card ${i + 1} shows sample record after inspection`);
    assert.equal(await lab.locator('.detRecordRow').count(), 2, `Card ${i + 1} separates C2PA and watermark rows`);

    await lab.locator('[data-k9-group="det-wm-opts"] button').nth(cardChoices[i]).click();
    assert.ok((await lab.locator('.checkpoints').innerText()).includes(`(${i + 1}/3)`));
    // Re-solving same card must NOT increment counter!
    await lab.locator('[data-k9-group="det-wm-opts"] button').nth(cardChoices[i]).click();
    assert.ok((await lab.locator('.checkpoints').innerText()).includes(`(${i + 1}/3)`), `Re-solving card ${i + 1} must not increment counter`);
  }
  assert.equal((await xp.innerText()).trim(), '150 XP');

  // --- 4. Bot avı (bot) ---
  await p.goto(url + 'bot');
  await p.waitForSelector('[data-k9-group="det-bot-opts"]');
  await checkLayout(p);
  assert.equal(await lab.locator('.detBotRow').count(), 3, 'All 3 accounts shown for side-by-side comparison');

  // Account 1: @deniz_bilim7a (varied + original -> human)
  await lab.locator('.detStepCard').nth(0).locator('button').nth(0).click();
  await lab.locator('.detStepCard').nth(1).locator('button').nth(0).click();
  await lab.locator('[data-k9-group="det-bot-opts"] button').nth(0).click();
  assert.ok((await lab.locator('.checkpoints').innerText()).includes('(1/3)'));

  // Account 2: @gece_gozlem_tr (night-active human!) -> test that calling it Bot explains night != bot proof
  await lab.locator('.detBotRow').nth(1).click();
  await lab.locator('.detStepCard').nth(0).locator('button').nth(0).click();
  await lab.locator('.detStepCard').nth(1).locator('button').nth(0).click();
  await lab.locator('[data-k9-group="det-bot-opts"] button').nth(1).click(); // wrong: bot
  assert.match(await lab.innerText(), lang ? /Night posting alone is NOT proof of a bot/i : /Gece paylaşımı tek başına bot kanıtı değildir/i);
  assert.ok((await lab.locator('.checkpoints').innerText()).includes('(1/3)'));
  await lab.locator('[data-k9-group="det-bot-opts"] button').nth(0).click(); // right: human
  assert.ok((await lab.locator('.checkpoints').innerText()).includes('(2/3)'));

  // Account 3: @hediye_firsat_9941 (nonstop + repeated -> bot)
  await lab.locator('.detBotRow').nth(2).click();
  await lab.locator('.detStepCard').nth(0).locator('button').nth(1).click();
  await lab.locator('.detStepCard').nth(1).locator('button').nth(1).click();
  await lab.locator('[data-k9-group="det-bot-opts"] button').nth(1).click();
  assert.ok((await lab.locator('.checkpoints').innerText()).includes('(3/3)'));
  // Re-click must stay 3/3
  await lab.locator('[data-k9-group="det-bot-opts"] button').nth(1).click();
  assert.ok((await lab.locator('.checkpoints').innerText()).includes('(3/3)'));
  assert.equal((await xp.innerText()).trim(), '200 XP');

  // --- 5. Dedektif sınavı (cases) ---
  await p.goto(url + 'cases');
  await p.waitForSelector('[data-k9-group="det-exam-opts"]');
  await checkLayout(p);
  assert.equal(await lab.locator('.detExamBox').count(), 0, 'Exam explanation stays hidden until answer is submitted');
  // Solve Case 1 right (suspect = index 1)
  await lab.locator('[data-k9-group="det-exam-opts"] button').nth(1).click();
  const examBox1 = await lab.locator('.detExamBox').innerText();
  assert.match(examBox1, lang ? /What did you observe\?/ : /Ne gördün\?/);
  assert.match(examBox1, lang ? /What can you conclude\?/ : /Bundan ne çıkarabilirsin\?/);
  assert.ok((await lab.locator('.checkpoints').innerText()).includes('(1/4)'));

  // Case 2: deliberately answer WRONG first, click "İlgili ipucuna dön", verify Case 1 stays solved!
  await lab.getByRole('button', { name: lang ? /Case 2/ : /Vaka 2/ }).click();
  assert.equal(await lab.locator('.detExamBox').count(), 0);
  await lab.locator('[data-k9-group="det-exam-opts"] button').nth(1).click(); // wrong
  await lab.getByRole('button', { name: lang ? /Return to the relevant clue/ : /İlgili ipucuna dön/ }).click();
  assert.equal(await lab.locator('.detClueFocus').count(), 1, 'Clue focus highlights context note');
  assert.ok((await lab.locator('.checkpoints').innerText()).includes('(1/4)'), 'Prior correct case preserved on retry');
  await lab.locator('[data-k9-group="det-exam-opts"] button').nth(0).click(); // right: consistent
  assert.ok((await lab.locator('.checkpoints').innerText()).includes('(2/4)'));

  // Case 3 (insufficient = index 2) & Case 4 (suspect = index 1)
  await lab.getByRole('button', { name: lang ? /Case 3/ : /Vaka 3/ }).click();
  await lab.locator('[data-k9-group="det-exam-opts"] button').nth(2).click();
  await lab.getByRole('button', { name: lang ? /Case 4/ : /Vaka 4/ }).click();
  await lab.locator('[data-k9-group="det-exam-opts"] button').nth(1).click();
  assert.ok((await lab.locator('.checkpoints').innerText()).includes('(4/4)'));
  assert.equal((await xp.innerText()).trim(), '225 XP');

  // --- 6. Işık düellosu (duel) ---
  await p.goto(url + 'duel');
  await p.waitForSelector('.detDuelGrid');
  await checkLayout(p);
  // Pre-scan check: neutral Park A/B labels, quiz hidden before scan
  assert.equal(await lab.locator('[data-k9-group="det-duel-quiz"]').count(), 0, 'Duel quiz hidden before scan');
  const preDuelTxt = await lab.innerText();
  assert.doesNotMatch(preDuelTxt, /Gölge Çelişkisi|Ters yönlü gölge|Opposing shadow/i, 'Duel must not leak results before scan');
  await lab.getByRole('button', { name: lang ? /Scan both/ : /İki sahneyi/ }).click();
  await lab.locator('[data-k9-group="det-duel-quiz"]').waitFor();
  assert.match(await lab.innerText(), lang ? /photo montage/i : /fotoğraf montajı/i);
  await lab.locator('[data-k9-group="det-duel-quiz"] button').nth(0).click();
  assert.equal((await xp.innerText()).trim(), '250 XP');

  await p.close();
}

async function checkCoachAndReloadInvariance() {
  const p = await open(1366, 0, 'auto');
  // 1. Missing target -> NO wrong focus when "Işık Tarayıcısını Aç" is disabled
  await p.goto('http://localhost/index.html#detective');
  await p.locator('.page-detective .k9coach').waitFor();
  await p.evaluate(() => {
    for (const b of document.querySelectorAll('.k8stage button')) {
      if (b.textContent?.includes('Işık Tarayıcısını Aç')) b.disabled = true;
    }
  });
  const showMeBtn = p.locator('.k9coach .k9buttons button', { hasText: 'Yerini göster' });
  await showMeBtn.focus();
  await showMeBtn.click();
  await p.locator('.k9missing').waitFor({ timeout: 5000 });
  assert.equal(await p.locator('.k8stage [data-k9-focus="true"]').count(), 0);
  assert.equal(await p.evaluate(() => document.activeElement?.textContent?.trim()), 'Yerini göster');

  // 2. Live debrief + reload + re-complete XP invariance
  await p.goto('http://localhost/index.html#detective/shadow');
  await p.locator('.page-detective .k9coach').waitFor();
  await p.locator('.k8stage button', { hasText: 'Gölge çelişkisi' }).click();
  await p.locator('.k8stage button', { hasText: 'Vaka B' }).click();
  await p.locator('.k8stage button', { hasText: 'Kanıt yetersiz' }).click();
  await p.locator('.k9debrief').waitFor({ timeout: 5000 });
  const debriefTxt = await p.locator('.k9debrief').innerText();
  assert.ok(debriefTxt.includes('Ne yaptın?') && debriefTxt.includes('Ne değişti?') && debriefTxt.includes('Neden olabilir?') && debriefTxt.includes('2/2'));
  assert.equal((await p.locator('.k8head > small').innerText()).trim(), '50 XP');
  await p.reload();
  await p.locator('.page-detective .k9debrief').waitFor();
  assert.equal((await p.locator('.k8head > small').innerText()).trim(), '50 XP');
  await p.locator('.k8stage button', { hasText: 'Gölge çelişkisi' }).click();
  await p.locator('.k8stage button', { hasText: 'Vaka B' }).click();
  await p.locator('.k8stage button', { hasText: 'Kanıt yetersiz' }).click();
  assert.equal((await p.locator('.k8head > small').innerText()).trim(), '50 XP');
  await p.close();
}

try {
  await exerciseAllSixTabs(1366, 0, 'flat');
  await exerciseAllSixTabs(390, 0, 'flat');
  await exerciseAllSixTabs(1366, 1, 'flat');
  await exerciseAllSixTabs(390, 1, 'auto');
  await checkCoachAndReloadInvariance();
  assert.deepEqual(errors, [], 'Zero page errors expected');
  console.log('✓ Lab 10 (#detective) browser checks passed at 1366×768 & 390×844 (TR/EN, 2D & 3D + coach/debrief/reload)');
} finally {
  await browser.close();
}
