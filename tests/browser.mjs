// Exercise the same viewport fixture as GitHub Pages without a server or real profiles.
import {chromium} from 'playwright-core';
import {readFile} from 'node:fs/promises';
import assert from 'node:assert/strict';

const chrome=process.env.KODERA_CHROME;
const browser=await chromium.launch(chrome ? {executablePath:chrome} : {channel:'chrome'});
try {
  const page=await browser.newPage({viewport:{width:1450,height:1024}});
  const errors=[];
  page.on('pageerror',error=>errors.push(error.message));
  await page.route('**/*',async route=>{
    const url=new URL(route.request().url());
    if (url.origin!=='http://localhost' ||
        !/^\/(scripts\/check-viewport\.html|index\.html|samples\/[\w.-]+)$/.test(url.pathname))
      return route.abort();
    const ext=url.pathname.split('.').at(-1);
    const contentType={html:'text/html',js:'application/javascript',webp:'image/webp'}[ext];
    const body=await readFile(new URL('..'+url.pathname,import.meta.url));
    return route.fulfill({body,contentType});
  });
  await page.goto('http://localhost/scripts/check-viewport.html');
  for(const id of ['desktop','mobile']) {
    await page.locator('#'+id).click();
    await page.locator('#'+id+':enabled').waitFor({timeout:90000});
    const summary=await page.locator('output').textContent();
    const failures=await page.locator('pre').textContent();
    console.log(summary);
    assert.deepEqual(errors,[]);
    assert.equal(failures,'');
    assert.ok(summary.endsWith('72 / 72 geçti · Ana sayfa uygun · Koda yanıt testi geçti · Final projesi ve sunum geçti · Galaksi geçti'));
  }

  // Task A isolated-profile E2E checks at 1366x768 & 390x844 (including real reloads, keyboard/focus, non-color cues)
  async function checkHomeFlows(width, height) {
    const ctx = await browser.newContext({viewport:{width,height}});
    const p = await ctx.newPage();
    const errs = [];
    p.on('pageerror', e => errs.push(e.message));
    await p.route('**/*', async route => {
      const url = new URL(route.request().url());
      if (url.origin !== 'http://localhost' ||
          !/^\/(index\.html|samples\/[\w.-]+)$/.test(url.pathname))
        return route.abort();
      const ext = url.pathname.split('.').at(-1);
      const contentType = {html:'text/html',js:'application/javascript',webp:'image/webp'}[ext];
      const body = await readFile(new URL('..'+url.pathname, import.meta.url));
      return route.fulfill({body, contentType});
    });

    const loadState = async (fixture, hash = '#home') => {
      await p.goto('http://localhost/index.html#home');
      await p.evaluate(raw => {
        localStorage.clear();
        localStorage.setItem('kodera-studio-3', raw);
      }, JSON.stringify(fixture));
      await p.goto('http://localhost/index.html' + hash);
      await p.reload();
      await p.locator('.k8home, .p5Shell, .k8lab').first().waitFor({timeout: 15000});
    };

    const assertNoOverflow = async label => {
      const w = await p.evaluate(() => document.documentElement.scrollWidth);
      assert.ok(w <= width + 1, `${width}x${height} overflow on ${label}: ${w}px`);
    };

    // 1. Fresh profile: single start path, visible All labs + Free exploration + Final project, skippable How to Play, keyboard focus
    const fresh = {
      version:3, who:'Ada',
      users:{Ada:{group:'7A', labs:Array.from({length:12},()=>({}))}},
      groups:{'7A':{lab:0, level:1, mission:0, desc:'', date:'', archived:false}},
      settings:{lang:0, graphics6:'flat', reduce6:true}
    };
    await loadState(fresh);
    await assertNoOverflow('fresh-home');
    assert.equal(await p.locator('.k8singleTop').count(), 1);
    assert.equal(await p.locator('.k8shortcuts').count(), 0);
    assert.equal((await p.locator('.k8start').textContent()).trim(), 'Derse başla');
    assert.ok(await p.locator('.k8all summary small').isVisible(), 'Free exploration label visible at '+width);
    assert.ok(await p.locator('.k13home').isVisible(), 'Final project path visible');
    assert.ok(await p.locator('.k8who .k8storageNote').isVisible(), 'Device storage info visible');
    assert.equal(await p.locator('.k8all .labCard').count(), 12);
    const homeText = await p.locator('.k8home').innerText();
    assert.ok(!homeText.includes('Sınıf görevim'), 'No fabricated class task');
    assert.ok(!homeText.includes('fotoğrafla') && !homeText.includes('yarıştır') && !/\b3B\b/.test(homeText), 'No contradictory card promises in 2D');
    assert.ok(homeText.includes('0/4 ana görev') && homeText.includes('0/2 ek deney (isteğe bağlı)'));

    // Keyboard open & skip How to Play modal
    await p.locator('.k8how').focus();
    const focusedClass = await p.evaluate(() => document.activeElement?.className || '');
    assert.ok(focusedClass.includes('k8how'), 'Keyboard focus lands on How to play');
    await p.keyboard.press('Enter');
    await p.locator('dialog[open] .k8introFlow').waitFor();
    const introText = await p.locator('dialog[open]').innerText();
    assert.ok(introText.includes('Görevi aç → Vurgulanan aracı dene → Sonucu karşılaştır'));
    await p.locator('dialog[open] .k8skip').click();
    assert.equal(await p.locator('dialog[open]').count(), 0, 'Intro dialog skipped cleanly');

    // 2. Half-finished task + Reload restores exact mission (non-tabbed Lab 0 M2 AND tabbed Lab 6 M2)
    await p.locator('.k8start').click();
    await p.locator('.page-training .k8picker').waitFor();
    await p.locator('.k8picker').click();
    await p.locator('dialog[open] .listMission').nth(1).click();
    await p.locator('.page-training .k8picker[data-mission="1"]').waitFor();
    await p.reload();
    await p.locator('.page-training .k8picker[data-mission="1"]').waitFor();

    // Return home: today (Lab 0 M0) and half-finished resume (Lab 0 M1) differ -> clear Primary vs Secondary buttons
    await p.locator('.k8head a.back').click();
    await p.locator('.k8home').waitFor();
    await assertNoOverflow('half-finished-home');
    assert.equal((await p.locator('.k8start').textContent()).trim(), 'Bugünkü derse başla');
    assert.equal(await p.locator('.k8resumeCard').count(), 1);
    assert.equal((await p.locator('.k8resumeCard .k8action').textContent()).trim(), 'Kaldığım göreve dön');
    assert.ok((await p.locator('.k8resumeCard').innerText()).includes('Ana görev 2/4'));
    await p.locator('.k8resumeCard .k8action').click();
    await p.locator('.page-training .k8picker[data-mission="1"]').waitFor();

    // Tabbed lab reload (#galaxy/elbow)
    await p.goto('http://localhost/index.html#galaxy/elbow');
    await p.locator('.page-galaxy .k8picker[data-mission="1"]').waitFor();
    await p.reload();
    await p.locator('.page-galaxy .k8picker[data-mission="1"]').waitFor();

    // 3. Same three targets merge into one card
    const merged = structuredClone(fresh);
    merged.users.Ada.labs[0] = {marks:{0:10}, mission:1};
    merged.users.Ada.resume8 = {path:'training', mission:1};
    merged.groups['7A'] = {lab:0, level:1, mission:1, assigned:true, desc:'Etiketleri düzelt', date:'2026-05-01', archived:false};
    await loadState(merged);
    await assertNoOverflow('merged-three-targets');
    assert.equal(await p.locator('.k8singleTop').count(), 1);
    assert.equal(await p.locator('.k8shortcuts').count(), 0);
    assert.equal((await p.locator('.k8start').textContent()).trim(), 'Öğrenmeye devam et');
    assert.ok((await p.locator('.k8today').innerText()).includes('Sınıf görevim'));

    // 4. Different class assignment renders clearly labeled separate card
    const diffClass = structuredClone(fresh);
    diffClass.groups['7A'] = {lab:1, level:1, mission:2, assigned:true, desc:'Fren eşiğini dene', date:'2026-05-02', archived:false};
    await loadState(diffClass);
    await assertNoOverflow('different-class-task');
    assert.equal(await p.locator('.k8classCard').count(), 1);
    assert.ok((await p.locator('.k8classCard').innerText()).includes('Otonom Şehir'));

    // 5. 4/4 core in Lab 0 -> card complete, extras optional, hero advances to Week 2
    const fourCore = structuredClone(fresh);
    fourCore.users.Ada.labs[0] = {marks:{0:1,1:2,2:3,3:4}, mission:3};
    fourCore.users.Ada.resume8 = {path:'training', mission:3};
    await loadState(fourCore);
    await assertNoOverflow('four-core');
    assert.equal(await p.locator('.k8singleTop').count(), 1);
    assert.ok((await p.locator('.k8today h1').textContent()).includes('Anlam Galaksisi'));
    const firstCard = await p.locator('.k8all .labCard').first().innerText();
    assert.ok(firstCard.includes('✓ 4/4 ana görev') && firstCard.includes('0/2 ek deney (isteğe bağlı)'));

    // 6. 48/48 core -> extras optional on home, progress prioritizes Ana görev/Bu hafta/XP and moves weighted % into expandable details
    const allCore = structuredClone(fresh);
    allCore.users.Ada.labs = Array.from({length:12}, () => ({marks:{0:1,1:2,2:3,3:4}}));
    await loadState(allCore);
    await assertNoOverflow('all-48-core-home');
    assert.ok((await p.locator('.k8today h1').textContent()).includes('48 ana görevi tamamladın!'));
    assert.equal(await p.locator('.k8optBtn').count(), 1);
    assert.ok((await p.locator('.k8optBtn').innerText()).includes('Ek deney 1/2'));
    await p.locator('.k8start').click();
    await p.locator('.p5Shell').waitFor();
    await assertNoOverflow('all-48-core-progress');
    const progText = await p.locator('.p5Shell').innerText();
    assert.ok(progText.includes('Ana görev ilerlemem') && progText.includes('Bu haftaki ilerlemem') && progText.includes('Kazandığım XP'));
    assert.ok(progText.includes('48/48') && progText.includes('%100') && progText.includes('Ana program tamamlandı'));
    assert.ok(!progText.includes('Ağırlıklı Genel İlerleme'), 'Weighted progress starts collapsed in expandable details');
    await p.locator('.p5Details summary').first().click();
    const expandedProg = await p.locator('.p5Shell').innerText();
    assert.ok(expandedProg.includes('Ağırlıklı Genel İlerleme') && expandedProg.includes('%40') && expandedProg.includes('Ağırlıklı genel yüzde'));

    // 7. Profile switching + reload persists chosen profile cleanly
    await p.goto('http://localhost/index.html#home');
    await p.locator('.k8who button').click();
    await p.locator('dialog[open] input').fill('Ece');
    await p.locator('dialog[open] button.primary').click();
    await p.locator('.k8home').waitFor();
    assert.equal((await p.locator('.k8start').textContent()).trim(), 'Derse başla');
    assert.ok((await p.locator('.k8who').innerText()).includes('Ece'));
    await p.reload();
    await p.locator('.k8home').waitFor();
    assert.equal((await p.locator('.k8start').textContent()).trim(), 'Derse başla');
    assert.ok((await p.locator('.k8who').innerText()).includes('Ece'));
    // Switch back to Ada -> restores 48/48 profile cleanly
    await p.locator('.k8who button').click();
    await p.locator('dialog[open] .picks button', {hasText: 'Ada'}).click();
    await p.locator('.k8home').waitFor();
    assert.ok((await p.locator('.k8today h1').textContent()).includes('48 ana görevi tamamladın!'));
    assert.ok((await p.locator('.k8who').innerText()).includes('Ada'));
    await assertNoOverflow('switched-back-ada');

    assert.deepEqual(errs, [], `Zero pageerrors at ${width}x${height}`);
    await ctx.close();
  }
  await checkHomeFlows(1366, 768);
  await checkHomeFlows(390, 844);
  console.log('OK · Task A home/progress E2E passed at 1366x768 & 390x844');

  // Task B E2E checks across all 12 labs at 1366x768 & 390x844:
  // picker labels, no student outcome codes (preserved in teacher report), 3-level hints,
  // hidden-tab Show me, missing-target no wrong focus, modal focus return, scenario context + Return to my mission,
  // skippable non-penalized predictions, live debrief, and reset/reload/re-complete XP invariance.
  async function checkTaskBFlows(width, height) {
    const ctx = await browser.newContext({viewport:{width, height}});
    const p = await ctx.newPage();
    const errs = [];
    p.on('pageerror', e => errs.push(e.message));
    await p.route('**/*', async route => {
      const url = new URL(route.request().url());
      if (url.origin !== 'http://localhost' ||
          !/^\/(index\.html|samples\/[\w.-]+)$/.test(url.pathname))
        return route.abort();
      const ext = url.pathname.split('.').at(-1);
      const contentType = {html:'text/html',js:'application/javascript',webp:'image/webp'}[ext];
      const body = await readFile(new URL('..'+url.pathname, import.meta.url));
      return route.fulfill({body, contentType});
    });

    const fresh = {
      version:3, who:'Ada',
      users:{Ada:{group:'7A', labs:Array.from({length:12},()=>({}))}},
      groups:{'7A':{lab:0, level:1, mission:0, desc:'', date:'', archived:false}},
      settings:{lang:0, graphics6:'flat', reduce6:true}
    };
    const loadState = async (fixture, urlPath = '/index.html#home') => {
      await p.goto('http://localhost/index.html#home');
      await p.evaluate(raw => {
        localStorage.clear();
        localStorage.setItem('kodera-studio-3', raw);
      }, JSON.stringify(fixture));
      await p.goto('http://localhost' + urlPath);
      await p.reload();
      await p.locator('.k8home, .k8lab, .p5Shell').first().waitFor({timeout: 15000});
    };
    const assertNoOverflow = async label => {
      const w = await p.evaluate(() => document.documentElement.scrollWidth);
      assert.ok(w <= width + 1, `${width}x${height} overflow on ${label}: ${w}px`);
    };

    await loadState(fresh);
    const slugs = ['training','city','llm','social','rl','brain','galaxy','sound','diff','detective','fair','swarm'];
    const discoverySample = {training:'photo', city:'town', llm:'mini'};

    // 1. All 12 labs: start, picker labels (Ana 1/4 & Ek deney 1/2), zero raw Lx-Oy codes,
    //    3-level hints, Show me, Trail & Practice purpose/duration/shared concept + Return to my mission,
    //    plus discovery return for Labs 0-2, and Notebook/Quiz unlocked.
    for (const slug of slugs) {
      await p.goto('http://localhost/index.html#' + slug);
      await p.locator('.page-' + slug + ' .k8picker').waitFor({timeout: 15000});
      if (slug === 'training') await p.locator('.dataRows').waitFor({timeout: 15000});
      await assertNoOverflow('taskB-' + slug);

      // Picker label & reduced motion flag
      const pickerText = (await p.locator('.k8picker').innerText()).trim();
      assert.ok(pickerText.includes('Görev seç · Ana görev 1/4'), `${slug} picker label: ${pickerText}`);
      assert.equal(await p.evaluate(() => document.body.dataset.reduce), 'true');

      // Single active step highlighted & no raw Lx-Oy codes in student rail
      assert.equal(await p.locator('.k9steps li.isNow[aria-current="step"]').count(), 1, `${slug} single active step`);
      const railText = await p.locator('.k8rail').innerText();
      assert.ok(!/\bL\d+-O\d+\b/.test(railText), `${slug} leaked outcome code in rail`);

      // 3-level progressive hints (What to look at -> Tool location -> Similar example)
      await p.locator('.k9coach .k9buttons button', {hasText: 'İpucu al'}).click();
      await p.locator('.k9coach[data-level="1"]').waitFor();
      assert.ok((await p.locator('.k9coach').innerText()).includes('İpucu 1/3'));
      await p.locator('.k9coach .k9buttons button', {hasText: 'Vurgula'}).click();
      await p.locator('.k9coach[data-level="2"]').waitFor();
      assert.ok((await p.locator('.k9coach').innerText()).includes('İpucu 2/3'));
      await p.locator('.k9coach .k9buttons button', {hasText: 'Örnek gör'}).click();
      await p.locator('.k9coach[data-level="3"]').waitFor();
      assert.ok((await p.locator('.k9coach').innerText()).includes('İpucu 3/3'));
      assert.equal(await p.locator('.k8success').count(), 0, `${slug} hints never auto-complete`);
      await p.locator('.k9coach .k9buttons button', {hasText: 'Adımlar'}).click();
      await p.locator('.k9coach[data-level="0"]').waitFor();

      // Show me highlights & focuses a valid target control inside .k8stage
      await p.locator('.k9coach .k9buttons button', {hasText: 'Yerini göster'}).click();
      await p.locator('.k8stage [data-k9-focus="true"]').first().waitFor({timeout: 5000});
      const focusInsideStage = await p.evaluate(() => !!document.querySelector('.k8stage')?.contains(document.activeElement));
      assert.ok(focusInsideStage, `${slug} Show me moved focus inside stage`);

      // Notebook & Quiz always unlocked
      assert.equal(await p.locator('.k8head [data-modal="journal"]').isEnabled(), true);
      assert.equal(await p.locator('.k8head [data-modal="quiz"]').isEnabled(), true);

      // Deney rotası: purpose, duration, separate note, shared concept & Görevime dön
      await p.locator('.k8head [data-action="trail"]').click();
      await p.locator('.k8scenario').waitFor();
      const trailTxt = await p.locator('.k8scenario').innerText();
      assert.ok(trailTxt.includes('Ana görevden ayrı') && trailTxt.includes('dk') && trailTxt.includes('Ortak kavram:') && trailTxt.includes('Amaç:'), `${slug} trail meta`);
      await assertNoOverflow('taskB-trail-' + slug);
      await p.locator('.k8returnBtn').click();
      await p.locator('.k8scenario').waitFor({state: 'detached'});
      assert.equal(await p.locator('.k8picker').getAttribute('data-mission'), '0');

      // Uygulama: purpose, duration, separate note, shared concept & Görevime dön
      await p.locator('.k8head [data-action="practice"]').click();
      await p.locator('.k8scenario').waitFor();
      const pracTxt = await p.locator('.k8scenario').innerText();
      assert.ok(pracTxt.includes('Ana görevden ayrı') && pracTxt.includes('dk') && pracTxt.includes('Ortak kavram:') && pracTxt.includes('Amaç:'), `${slug} practice meta`);
      await p.locator('.k8returnBtn').click();
      await p.locator('.k8scenario').waitFor({state: 'detached'});

      // Discovery scenario & Görevime dön for Labs 0-2
      if (discoverySample[slug]) {
        await p.goto(`http://localhost/index.html#${slug}/${discoverySample[slug]}`);
        await p.locator('.k8scenario').waitFor();
        const discTxt = await p.locator('.k8scenario').innerText();
        assert.ok(discTxt.includes('Ana görevden ayrı') && discTxt.includes('Ortak kavram:'), `${slug} discovery banner`);
        await p.locator('.k8returnBtn').click();
        await p.locator('.k8picker[data-mission="0"]').waitFor();
      }
    }

    // 2. Live step progression & dynamic Show me across Training, Galaxy, RL, Diffusion, LLM, and City:
    // 2a. Training M0: unscored intro shown first (never 2/5), Show me highlights examples without marking correct bin;
    //     skip -> real experiment starts at step 0 ('Dört malzemenin örneklerine bak...') -> Modeli eğit -> Eğitimi başlat -> Test bandı -> Nesneyi ayır!
    await p.goto('http://localhost/index.html#training');
    await p.locator('.trIntro').waitFor();
    assert.equal(await p.locator('.k9coach').getAttribute('data-step'), '0', 'Training M0 starts on unscored intro');
    const introCoachText = await p.locator('.k9coach').innerText();
    assert.ok(introCoachText.includes('Plastik ve metal örneklerine bak. Yeni şişeyi hangi kutuya koyarsın?'), 'Intro Koda text matches');
    assert.ok(!introCoachText.includes('2/5'), 'Intro suppresses old 2/5 message');
    await p.locator('.k9coach .k9buttons button', {hasText: 'Yerini göster'}).click();
    await p.locator('.k8stage [data-k9-focus="true"]').first().waitFor({timeout: 5000});
    assert.equal(await p.evaluate(() => document.activeElement?.getAttribute('data-k9-group') || ''), 'tr-intro', 'Show me focuses intro group, not the correct bin button');
    assert.equal(await p.locator('.trIntro button[aria-pressed="true"]').count(), 0, 'Show me never selects an answer');
    await p.locator('[data-tr="skip"]').click();
    await p.locator('.trIntro').waitFor({state: 'detached'});
    assert.equal(await p.locator('.k9coach').getAttribute('data-step'), '0', 'Real experiment starts at step 0');
    assert.ok((await p.locator('.k9coach').innerText()).includes('Dört malzemenin örneklerine bak. Hazır olduğunda Modeli eğit’i aç.'));
    assert.ok((await p.locator('[data-tr="count"]').innerText()).includes('0/3'));
    await p.locator('.k9coach .k9buttons button', {hasText: 'Yerini göster'}).click();
    await p.locator('.k8stage [data-k9-focus="true"]').first().waitFor({timeout: 5000});
    assert.ok((await p.evaluate(() => document.activeElement?.textContent?.trim() || '')).includes('Modeli eğit'), 'Training M0 focuses Modeli eğit first in real experiment');
    await p.locator('.k8stage .workflow button', {hasText: 'Modeli eğit'}).click();
    await p.locator('.trainingGrid').waitFor();
    assert.equal(await p.locator('.k9coach').getAttribute('data-step'), '1', 'Opening Modeli eğit advances to Eğitimi başlat');
    await p.locator('.k9coach .k9buttons button', {hasText: 'Yerini göster'}).click();
    await p.locator('.k8stage [data-k9-focus="true"]').first().waitFor({timeout: 5000});
    assert.ok((await p.evaluate(() => document.activeElement?.textContent?.trim() || '')).includes('Eğitimi başlat'), 'Training tab open focuses Eğitimi başlat');
    await p.locator('.k8stage button', {hasText: 'Eğitimi başlat'}).click();
    await p.locator('.k9coach[data-step="2"]').waitFor({timeout: 15000});
    await p.locator('.k9coach .k9buttons button', {hasText: 'Yerini göster'}).click();
    await p.locator('.k8stage [data-k9-focus="true"]').first().waitFor({timeout: 5000});
    assert.ok((await p.evaluate(() => document.activeElement?.textContent?.trim() || '')).includes('Test bandı'), 'Training complete focuses Test bandı');
    await p.locator('.k8stage .workflow button', {hasText: 'Test bandı'}).click();
    await p.locator('.beltControls').waitFor();
    assert.ok((await p.locator('.k9coach').innerText()).includes('3 farklı nesne'), 'Testing shows 3 remaining unique objects');
    await p.locator('.k9coach .k9buttons button', {hasText: 'Yerini göster'}).click();
    await p.locator('.k8stage [data-k9-focus="true"]').first().waitFor({timeout: 5000});
    assert.ok((await p.evaluate(() => document.activeElement?.textContent?.trim() || '')).includes('Nesneyi ayır'), 'Test belt focuses Nesneyi ayır');
    await p.locator('.beltControls button.accent').click();
    await p.locator('.k9coach', {hasText: '2 farklı nesne'}).waitFor({timeout: 10000});
    // Mid-step navigation to Trail and back preserves exact stage, remaining objects, and XP
    await p.locator('.k8head [data-action="trail"]').click();
    await p.locator('.k8scenario').waitFor();
    await p.locator('.k8returnBtn').click();
    await p.locator('.k8scenario').waitFor({state: 'detached'});
    await p.locator('.beltControls').waitFor();
    assert.ok((await p.locator('.k9coach').innerText()).includes('2 farklı nesne'), 'Returning from Trail preserves mid-step Training M0 state');

    // 2b. Galaxy M0 reproduced bug: Assign stars -> Show me MUST focus Move magnets (never Assign stars),
    //     hint progression resets on step change, first round targets Auto-cluster, Reset returns to step 0!
    await p.goto('http://localhost/index.html#galaxy/cluster');
    await p.locator('.page-galaxy .k9coach').waitFor();
    await p.locator('.k9coach .k9buttons button', {hasText: 'İpucu al'}).click();
    await p.locator('.k9coach[data-level="1"]').waitFor();
    await p.locator('.k8stage button', {hasText: 'Yıldızları bağla'}).click();
    await p.locator('.k9coach[data-level="0"]').waitFor({timeout: 5000});
    assert.ok((await p.locator('.k9coach').innerText()).includes('Mıknatısları ortaya kaydır'), 'Galaxy M0 guide requests Move magnets');
    await p.locator('.k9coach .k9buttons button', {hasText: 'Yerini göster'}).click();
    await p.locator('.k8stage [data-k9-focus="true"]').first().waitFor({timeout: 5000});
    const galFocused = await p.evaluate(() => document.activeElement?.textContent?.trim() || '');
    assert.ok(galFocused.includes('Mıknatısları ortaya kaydır'), `Galaxy M0 second-step Show me focused wrong control: ${galFocused}`);
    await p.locator('.k8stage button', {hasText: 'Mıknatısları ortaya kaydır'}).click();
    await p.locator('.k9coach .k9buttons button', {hasText: 'Yerini göster'}).click();
    const galRepeat = await p.evaluate(() => document.activeElement?.textContent?.trim() || '');
    assert.ok(galRepeat.includes('Otomatik grupla'), `Galaxy M0 repeated cycle focused: ${galRepeat}`);
    await p.locator('.k8stage button[aria-label="Sıfırla"]').click();
    await p.locator('.k9coach .k9buttons button', {hasText: 'Yerini göster'}).click();
    assert.ok((await p.evaluate(() => document.activeElement?.textContent?.trim() || '')).includes('Yıldızları bağla'), 'Galaxy M0 reset restores first target');

    // Repeated and out-of-order group counts must not unlock or scramble the chart.
    await p.goto('http://localhost/index.html#galaxy/elbow');
    const groupCount=k=>p.locator('[data-gal-k="'+k+'"]');
    await groupCount(4).click();
    await groupCount(4).click();
    assert.ok((await p.locator('.k9coach').innerText()).includes('2/3'));
    assert.ok(await groupCount(5).isDisabled());
    assert.equal(await p.locator('.k8stage .rlChartSvg').count(),0);
    await groupCount(3).click();
    assert.deepEqual(await p.locator('.k8stage .rlChartSvg > text').allTextContents(),['2','3','4','5','6']);
    await p.locator('[data-k9-group="gal-elbow-verdict"] button',{hasText:'6 gruptan sonra'}).click();
    assert.ok((await p.locator('.k8stage').innerText()).includes('düşüşleri karşılaştır'));

    // 2c. RL M0 0/20/40/60 transitions + past-tense completed step text + dynamic Show me
    await p.goto('http://localhost/index.html#rl/arena');
    await p.locator('.page-rl .k9coach').waitFor();
    assert.ok((await p.locator('.k9coach').innerText()).includes('iki kez bas'), 'RL M0 starts at 0/40');
    await p.locator('.k8stage button', {hasText: '+20 tur eğit'}).click();
    assert.ok((await p.locator('.k9coach').innerText()).includes('20 tur kaldı'), 'RL M0 transitions to 20/40');
    await p.locator('.k9coach .k9buttons button', {hasText: 'Yerini göster'}).click();
    assert.ok((await p.evaluate(() => document.activeElement?.textContent?.trim() || '')).includes('+20 tur eğit'));
    await p.locator('.k8stage button', {hasText: '+20 tur eğit'}).click();
    const rl40Txt = await p.locator('.k9coach').innerText();
    assert.ok(rl40Txt.includes('Robotu 40 tur eğittin.') && !rl40Txt.includes('0 tur kaldı'), `RL M0 40/40 completed step text: ${rl40Txt}`);
    assert.ok(rl40Txt.includes('Öğrenilen yolu oynat'), 'RL M0 transitions to 40/40 active next step');
    await p.locator('.k9coach .k9buttons button', {hasText: 'Yerini göster'}).click();
    assert.ok((await p.evaluate(() => document.activeElement?.textContent?.trim() || '')).includes('Öğrenilen yolu oynat'));
    await p.locator('.k8stage button', {hasText: '+20 tur eğit'}).click();
    const rl60Txt = await p.locator('.k9coach').innerText();
    assert.ok(rl60Txt.includes('Robotu 60 tur eğittin.') && !rl60Txt.includes('0 tur kaldı'), `RL M0 60 rounds completed step text: ${rl60Txt}`);
    await p.locator('.k9coach .k9buttons button', {hasText: 'Yerini göster'}).click();
    assert.ok((await p.evaluate(() => document.activeElement?.textContent?.trim() || '')).includes('Öğrenilen yolu oynat'));

    // 2d. Diffusion M0 starts at 20/20 -> directly requests Gürültüyü temizle, never Gürültüye dağıt
    await p.goto('http://localhost/index.html#diff/denoise');
    await p.locator('.page-diff .k9coach').waitFor();
    const diffInitTxt = await p.locator('.k9coach').innerText();
    assert.ok(diffInitTxt.includes('Gürültüyü temizle') && !diffInitTxt.includes('Gürültüye dağıt'), `Diff M0 20/20 init: ${diffInitTxt}`);
    await p.locator('.k9coach .k9buttons button', {hasText: 'Yerini göster'}).click();
    assert.ok((await p.evaluate(() => document.activeElement?.textContent?.trim() || '')).includes('Gürültüyü temizle'));
    await p.locator('.k8stage button', {hasText: 'Gürültüyü temizle'}).click();
    // Reduced motion leaves the midpoint available until the student advances.
    assert.equal(await p.locator('.diffLab input[type=range]').inputValue(),'10');
    assert.equal(await p.locator('[data-diff=noise] figure').count(),3);
    assert.equal(await p.locator('[data-k9-group="diff-denoise-obs"]').count(),0);
    await p.locator('.k8stage button',{hasText:'0’a geç'}).click();
    await p.locator('.k8stage [data-k9-group="diff-denoise-obs"]').waitFor({timeout: 5000});
    assert.ok((await p.locator('.k9coach').innerText()).includes('Gözlem sorusunu yanıtla'), 'Diff M0 0/20 requests observation check');
    await p.locator('.k9coach .k9buttons button', {hasText: 'Yerini göster'}).click();
    assert.equal(await p.locator('.k8stage [data-k9-group="diff-denoise-obs"][data-k9-focus="true"]').count(), 1, 'Diff M0 0/20 highlights observation group');

    // 2e. LLM M0 preset sequence: 2026! -> Metni incele -> Hava -> Metni incele & consistent hint
    await p.goto('http://localhost/index.html#llm');
    await p.locator('.page-llm .k9coach').waitFor();
    await p.locator('.k9coach .k9buttons button', {hasText: 'İpucu al'}).click();
    const llmHint = await p.locator('.k9coach').innerText();
    assert.ok(!llmHint.includes('2026 ekle') && llmHint.includes('2026!'), `LLM M0 hint consistent: ${llmHint}`);
    await p.locator('.k9coach .k9buttons button', {hasText: 'Adımlar'}).click();
    await p.locator('.k9coach .k9buttons button', {hasText: 'Yerini göster'}).click();
    assert.equal(await p.evaluate(() => document.activeElement?.textContent?.trim()), '2026!');
    await p.locator('.k8stage button', {hasText: '2026!'}).click();
    await p.locator('.k9coach .k9buttons button', {hasText: 'Yerini göster'}).click();
    assert.ok((await p.evaluate(() => document.activeElement?.textContent?.trim() || '')).includes('Metni incele'));
    await p.locator('.k8stage button', {hasText: 'Metni incele'}).click();
    await p.locator('.k9coach .k9buttons button', {hasText: 'Yerini göster'}).click();
    assert.equal(await p.evaluate(() => document.activeElement?.textContent?.trim()), 'Hava');
    await p.locator('.k8stage button', {hasText: 'Hava'}).click();
    await p.locator('.k9coach .k9buttons button', {hasText: 'Yerini göster'}).click();
    assert.ok((await p.evaluate(() => document.activeElement?.textContent?.trim() || '')).includes('Metni incele'));

    // Also test hidden-tab Show me on City M5: real deploy advances step 0 -> step 1 while on Drive tab;
    // clicking 'Yerini göster' opens hidden 'Hava testi' tab & focuses 'Dört havayı test et'!
    await p.goto('http://localhost/index.html#city');
    await p.locator('.page-city .k8picker').waitFor();
    await p.locator('.k8picker').click();
    await p.locator('dialog[open] .listMission').nth(4).click();
    await p.locator('.page-city .k8picker[data-mission="4"]').waitFor();
    await p.locator('.k8stage button', {hasText: 'Eğit ve araca yükle'}).click();
    await p.locator('.k9coach[data-step="1"]').waitFor({timeout: 5000});
    await p.locator('.k9coach .k9buttons button', {hasText: 'Yerini göster'}).click();
    await p.locator('.k8stage [data-k9-focus="true"]').first().waitFor({timeout: 5000});
    const cityFocused = await p.evaluate(() => document.activeElement?.textContent?.trim() || '');
    assert.ok(cityFocused.includes('Dört havayı test et'), `City hidden-tab Show me focused: ${cityFocused}`);
    await loadState(fresh, '/index.html#training');
    await p.locator('.dataRows').waitFor();

    // 3. Modal focus return + all 6 missions access (Ana görev 1/4 .. Ek deney 1/2, 2/2) + no raw Lx-Oy in picker & quiz
    await p.locator('.k8picker').focus();
    await p.locator('.k8picker').click();
    await p.locator('dialog[open] .listMission').first().waitFor();
    assert.equal(await p.locator('dialog[open] .listMission').count(), 6, 'All 6 missions accessible');
    const pickerDialogTxt = await p.locator('dialog[open]').innerText();
    assert.ok(pickerDialogTxt.includes('Ana görev 1/4') && pickerDialogTxt.includes('Ek deney 1/2') && pickerDialogTxt.includes('Ek deney 2/2'), 'Consistent mission numbering in picker');
    assert.ok(!/\bL\d+-O\d+\b/.test(pickerDialogTxt), 'No raw outcome codes in picker');
    await p.keyboard.press('Escape');
    await p.locator('dialog[open]').waitFor({state: 'detached'});
    assert.ok(await p.evaluate(() => document.activeElement?.classList?.contains('k8picker')), 'Escape returns focus to picker');

    // Select Extra 1 (mission 4) -> closes modal, updates label to 'Ek deney 1/2', returns focus to picker!
    await p.locator('.k8picker').click();
    await p.locator('dialog[open] .listMission').nth(4).click();
    await p.locator('dialog[open]').waitFor({state: 'detached'});
    assert.ok((await p.locator('.k8picker').innerText()).includes('Görev seç · Ek deney 1/2'));
    assert.ok(await p.evaluate(() => document.activeElement?.classList?.contains('k8picker')), 'Mission switch returns focus to picker');

    // Notebook modal focus return
    await p.locator('.k8head [data-modal="journal"]').click();
    await p.locator('dialog[open]').waitFor();
    await p.keyboard.press('Escape');
    await p.locator('dialog[open]').waitFor({state: 'detached'});
    assert.equal(await p.evaluate(() => document.activeElement?.getAttribute('data-modal')), 'journal', 'Journal modal returns focus');

    // Quiz modal focus return & zero Lx-Oy codes
    await p.locator('.k8head [data-modal="quiz"]').click();
    await p.locator('dialog[open]').waitFor();
    assert.ok(!/\bL\d+-O\d+\b/.test(await p.locator('dialog[open]').innerText()), 'No raw outcome codes in student quiz');
    await p.keyboard.press('Escape');
    await p.locator('dialog[open]').waitFor({state: 'detached'});
    assert.equal(await p.evaluate(() => document.activeElement?.getAttribute('data-modal')), 'quiz', 'Quiz modal returns focus');

    // 4. Optional prediction skip + non-penalizing choice
    await p.locator('.k10predict summary').click();
    await p.locator('.k10skipBtn').click();
    assert.ok((await p.locator('.k10predict summary').innerText()).includes('atlandı'));
    await p.locator('.k10predict summary').click();
    await p.locator('.k10opts button').first().click();
    assert.ok((await p.locator('.k10pnote').innerText()).includes('puan düşürmez'));

    // 5. Missing target -> NO wrong focus ("Hedef yoksa yanlış kontrole odaklanma")
    await p.goto('http://localhost/index.html#detective');
    await p.locator('.page-detective .k9coach').waitFor();
    await p.evaluate(() => {
      for (const b of document.querySelectorAll('.k8stage button')) {
        if (b.textContent?.includes('Işık Tarayıcısını Aç')) b.disabled = true;
      }
    });
    const showMeBtn = p.locator('.k9coach .k9buttons button', {hasText: 'Yerini göster'});
    await showMeBtn.focus();
    await showMeBtn.click();
    await p.locator('.k9missing').waitFor({timeout: 5000});
    assert.equal(await p.locator('.k8stage [data-k9-focus="true"]').count(), 0, 'Missing target does not highlight wrong control');
    assert.ok(await p.evaluate(() => document.activeElement?.textContent?.trim() === 'Yerini göster'), 'Missing target keeps focus on Show me button');

    // 6. Live debrief ("Ne yaptın? / Ne değişti? / Neden olabilir?") + Reset/Reload/Re-complete XP invariance
    await p.goto('http://localhost/index.html#detective/shadow');
    await p.locator('.page-detective .k9coach').waitFor();
    await p.locator('.k8stage button', {hasText: 'Gölge çelişkisi'}).click();
    await p.locator('.k8stage button', {hasText: 'Vaka B'}).click();
    await p.locator('.k8stage button', {hasText: 'Kanıt yetersiz'}).click();
    await p.locator('.k9debrief').waitFor({timeout: 5000});
    const debriefTxt = await p.locator('.k9debrief').innerText();
    assert.ok(debriefTxt.includes('Ne yaptın?') && debriefTxt.includes('Ne değişti?') && debriefTxt.includes('Neden olabilir?') && debriefTxt.includes('2/2'), `Live debrief incomplete: ${debriefTxt}`);
    assert.equal((await p.locator('.k8head > small').innerText()).trim(), '50 XP');
    // Re-complete same mission -> XP must stay 50
    await p.locator('.k8stage button', {hasText: 'Vaka A'}).click();
    await p.locator('.k8stage button', {hasText: 'Gölge çelişkisi'}).click();
    await p.locator('.k8stage button', {hasText: 'Vaka B'}).click();
    await p.locator('.k8stage button', {hasText: 'Kanıt yetersiz'}).click();
    assert.equal((await p.locator('.k8head > small').innerText()).trim(), '50 XP');
    // Reload -> XP stays 50, re-completing still stays 50
    await p.reload();
    await p.locator('.page-detective .k9debrief').waitFor();
    assert.equal((await p.locator('.k8head > small').innerText()).trim(), '50 XP');
    await p.locator('.k8stage button', {hasText: 'Gölge çelişkisi'}).click();
    await p.locator('.k8stage button', {hasText: 'Vaka B'}).click();
    await p.locator('.k8stage button', {hasText: 'Kanıt yetersiz'}).click();
    assert.equal((await p.locator('.k8head > small').innerText()).trim(), '50 XP');

    // Reset button inside RL lab never duplicates or wipes XP
    const withRl = structuredClone(fresh);
    withRl.users.Ada.labs[4] = {marks:{0:1234}, episodes:40, goalRate:90};
    await loadState(withRl, '/index.html#rl/arena');
    await p.locator('.page-rl .k8head > small').waitFor();
    assert.equal((await p.locator('.k8head > small').innerText()).trim(), '50 XP');
    await p.locator('.rlArenaLab .rlDetails:not(.rlKeys) summary').press('Enter');
    await p.locator('.k8stage button[aria-label="Sıfırla"]').click();
    assert.equal((await p.locator('.k8head > small').innerText()).trim(), '50 XP');

    // 6b. Brain M0 completion -> reload -> revisit -> new experiment -> profile isolation -> legacy save (no duplicate XP)
    await loadState(fresh, '/index.html#brain/studio');
    await p.locator('.page-brain .k9coach').waitFor();
    await p.locator('.k8stage button', {hasText: 'Robotu 30 adım eğit'}).click();
    await p.locator('.page-brain .k9debrief').waitFor({timeout: 5000});
    const brWinTxt = await p.locator('.page-brain .k9debrief').innerText();
    assert.ok(brWinTxt.includes('30 kez') && brWinTxt.includes('12 → 32') && brWinTxt.includes('%100'), `Brain M0 initial win debrief: ${brWinTxt}`);
    assert.equal((await p.locator('.k8head > small').innerText()).trim(), '50 XP');

    // Reload -> must display saved 100% (12 -> 32), NEVER initial 38% (12/32)
    await p.reload();
    await p.locator('.page-brain .k9debrief').waitFor({timeout: 5000});
    const brReloadTxt = await p.locator('.page-brain .k9debrief').innerText();
    assert.equal(await p.locator('.page-brain .k9debrief').getAttribute('data-source'), 'saved');
    assert.ok(brReloadTxt.includes('30 kez') && brReloadTxt.includes('12 → 32') && brReloadTxt.includes('%100'), `Brain M0 reload debrief: ${brReloadTxt}`);
    assert.ok(!brReloadTxt.includes('%38'), `Brain M0 reload leaked initial 38%: ${brReloadTxt}`);
    assert.equal(await p.locator('.page-brain .k9newTrial').count(), 0, 'Untouched reload has no new-experiment callout');

    // Navigate away and revisit -> saved result still preserved
    await p.goto('http://localhost/index.html#rl/arena');
    await p.locator('.page-rl .k9coach').waitFor();
    await p.goto('http://localhost/index.html#brain/studio');
    await p.locator('.page-brain .k9debrief').waitFor({timeout: 5000});
    const brRevisitTxt = await p.locator('.page-brain .k9debrief').innerText();
    assert.ok(brRevisitTxt.includes('12 → 32') && brRevisitTxt.includes('%100') && !brRevisitTxt.includes('%38'), `Brain M0 revisit debrief: ${brRevisitTxt}`);

    // New experiment after completion (+10 steps) -> distinguishes saved result from new trial, keeps saved result & 50 XP
    await p.locator('.k8stage button', {hasText: '+10 adım'}).click();
    await p.locator('.page-brain .k9newTrial').waitFor({timeout: 5000});
    const brNewTxt = await p.locator('.page-brain .k9newTrial').innerText();
    assert.ok(brNewTxt.includes('10 adım') && brNewTxt.includes('Yeni deneme'), `Brain M0 new trial callout: ${brNewTxt}`);
    assert.ok((await p.locator('.page-brain .k9debrief dl').innerText()).includes('%100'), 'Saved result stays primary during new trial');
    // Re-complete via +30 steps -> XP stays 50, reload still shows original 30-step saved result
    await p.locator('.k8stage button', {hasText: 'Robotu 30 adım eğit'}).click();
    assert.equal((await p.locator('.k8head > small').innerText()).trim(), '50 XP');
    await p.reload();
    await p.locator('.page-brain .k9debrief').waitFor({timeout: 5000});
    assert.ok((await p.locator('.page-brain .k9debrief dl').innerText()).includes('30 kez'), 'Reload preserves original saved completion');
    assert.equal((await p.locator('.k8head > small').innerText()).trim(), '50 XP');

    // Profile isolation: second profile Mert must not see Ada's completion or saved summary
    const twoProfiles = await p.evaluate(() => JSON.parse(localStorage.getItem('kodera-studio-3')));
    twoProfiles.users.Mert = structuredClone(fresh.users.Ada);
    twoProfiles.who = 'Mert';
    await loadState(twoProfiles, '/index.html#brain/studio');
    await p.locator('.page-brain .k9coach').waitFor();
    assert.equal(await p.locator('.page-brain .k9debrief').count(), 0, 'Profile Mert does not inherit Ada completion');
    assert.equal((await p.locator('.k8head > small').innerText()).trim(), '0 XP');

    // Legacy completion without missionResults -> neutral completion message, zero fake 38% / 12/32
    const legacyBrain = structuredClone(fresh);
    legacyBrain.users.Ada.labs[5] = {marks: {0: 1700000000000}, epochs: 120, bestAcc: 100};
    await loadState(legacyBrain, '/index.html#brain/studio');
    await p.locator('.page-brain .k9debrief').waitFor({timeout: 5000});
    assert.equal(await p.locator('.page-brain .k9debrief').getAttribute('data-source'), 'legacy');
    const legacyTxt = await p.locator('.page-brain .k9debrief').innerText();
    assert.ok(!/%38|12\/32|120/.test(legacyTxt), `Legacy Brain M0 showed fake/initial metrics: ${legacyTxt}`);
    assert.equal((await p.locator('.k8head > small').innerText()).trim(), '50 XP');

    // 6c. Lab 04 Autonomous City (#city) — all 6 missions UX, threshold bar, immutability, re-drive & viewports
    await loadState(fresh, '/index.html#city');
    await p.locator('.page-city .deployBtn').waitFor();
    assert.ok(await p.locator('.page-city .cityRouteBadge').innerText().then(t => t.includes('Rota 1')), 'City starts with single route badge');
    assert.ok(await p.locator('.page-city .driveGo').innerText().then(t => t.includes('Sürüşü başlat')), 'City starts with Start drive button');
    assert.equal(await p.locator('.page-city .cityAdvanced').evaluate(el => el.open), false, 'City advanced controls collapsed by default');
    assert.equal(await p.locator('.page-city .routeTimeline .pin').count(), 8, 'City marks all 8 checkpoints along 198 m');
    assert.ok(await p.locator('.page-city .roadControls').innerText().then(t => t.includes('Karar için gereken en düşük güven')), 'Renamed confidence threshold label');
    assert.ok(await p.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth + 1), `City Drive no horizontal overflow at ${width}x${height}`);

    // Mission 0: Deploy V1 -> Start drive -> first stop opens inline 4-step flow (Camera -> Prediction -> Confidence -> Decision)
    await p.locator('.page-city .deployBtn').click();
    await p.locator('.page-city .loadedPanel').waitFor({timeout: 5000});
    await p.locator('.page-city .driveGo').click();
    await p.locator('.page-city .cityStopFlow').waitFor({timeout: 12000});
    const stopFlowTxt = await p.locator('.page-city .cityStopFlow').innerText();
    assert.ok(stopFlowTxt.includes('Kamera karesi') && stopFlowTxt.includes('Tahmin') && stopFlowTxt.includes('Güven') && stopFlowTxt.includes('Sürüş kararı'), `First stop opens 4-step flow: ${stopFlowTxt}`);
    assert.ok(await p.locator('.page-city .driveGo').innerText().then(t => t.includes('Devam et')), 'Stopped state highlights Resume button');
    assert.ok(await p.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth + 1), `City StopFlow no horizontal overflow at ${width}x${height}`);

    // Mission 1: Fog experiment — same sign before/after, retrain notice after "Bu havayı ekle", real diff text
    await p.locator('.page-city .weatherTabs button', {hasText: 'Sis'}).click();
    await p.locator('.page-city .cityFogCard').waitFor({timeout: 5000});
    await p.locator('.page-city .roadControls button', {hasText: 'Bu havayı ekle'}).click();
    await p.locator('.page-city .cityRetrainAlert').waitFor({timeout: 5000});
    assert.ok(await p.locator('.page-city .cityRetrainAlert').innerText().then(t => t.includes('Yeniden eğitim gerekiyor')), 'Retrain warning shown after adding fog');
    await p.locator('.page-city .deployBtn').click();
    await p.locator('.page-city .cityFogDiff').waitFor({timeout: 5000});
    const fogDiffTxt = await p.locator('.page-city .cityFogDiff').innerText();
    assert.ok(/\/40\s*→\s*\d+\/40/.test(fogDiffTxt), `Fog card reports real before/after /40 diff: ${fogDiffTxt}`);

    // Mission 4: Weather report — same model version & correct/total format across 4 conditions
    await p.locator('.page-city .workflow button', {hasText: 'Hava testi'}).click();
    await p.locator('.page-city .weatherLab button', {hasText: 'Dört havayı test et'}).click();
    await p.locator('.page-city .weatherCards .cityFraction').first().waitFor({timeout: 8000});
    const weatherCardFracs = await p.locator('.page-city .weatherCards .cityFraction').allInnerTexts();
    assert.equal(weatherCardFracs.length, 4, 'Weather report shows 4 condition cards');
    assert.ok(weatherCardFracs.every(t => /^\d+\/40$/.test(t.trim())), `Weather cards show correct/total: ${weatherCardFracs.join(', ')}`);
    assert.ok(await p.locator('.page-city .cityBenchVersionBar').innerText().then(t => t.includes('V2')), 'Weather report ties all 4 scores to same model V2');
    assert.ok(await p.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth + 1), `City Weather report no horizontal overflow at ${width}x${height}`);

    // Missions 2, 3, 5 + immutable old logs + linked report camera/rule + 100% safety brake separation + simulation disclaimer
    const richCity = structuredClone(fresh);
    richCity.users.Ada.labs[1] = {
      distance: 198, cam: 0, weather: 0, route: 0, speed: 32, quality: 1, trafficCount: 4, res: 48,
      threshold: 100, changed: true, runId: 0, pool: [0, 3], trained: [0, 3], mounted: 2, versionNo: 2,
      fits: [
        {id: 2, pool: [0, 3], normalize: 0, neighbors: 1, corrections: {}, score: 0.9, trainWeather: 3, res: 48, ts: 2},
        {id: 1, pool: [0], normalize: 0, neighbors: 1, corrections: {}, score: 0.85, trainWeather: 0, res: 48, ts: 1}
      ],
      logs: [
        {index:0, runId:0, route:0, weather:0, res:48, threshold:65, changed:false, model:1, p:[0.91,0.03,0.03,0.03], y:0, b:0, confidence:0.91, wrong:false, unc:false, stop:true, speed:25, elapsed:2},
        {index:1, runId:0, route:0, weather:0, res:48, threshold:100, changed:true, model:2, p:[0.02,0.94,0.02,0.02], y:1, b:1, confidence:0.94, wrong:false, unc:true, stop:true, speed:30, elapsed:5},
        {index:2, runId:0, route:0, weather:0, res:48, threshold:80, changed:true, model:2, p:[0.04,0.04,0.86,0.06], y:2, b:2, confidence:0.86, wrong:false, unc:false, stop:true, speed:18, elapsed:9},
        {index:3, runId:0, route:0, weather:0, res:48, threshold:80, changed:true, model:2, p:[0.05,0.05,0.05,0.85], y:3, b:3, confidence:0.85, wrong:false, unc:false, stop:false, speed:15, elapsed:12},
        {index:4, runId:0, route:0, weather:0, res:48, threshold:80, changed:true, model:2, p:[0.05,0.05,0.85,0.05], y:2, b:2, confidence:0.85, wrong:false, unc:false, stop:true, speed:18, elapsed:16},
        {index:5, runId:0, route:0, weather:0, res:48, threshold:80, changed:true, model:2, p:[0.04,0.88,0.04,0.04], y:1, b:1, confidence:0.88, wrong:false, unc:false, stop:false, speed:30, elapsed:20},
        {index:6, runId:0, route:0, weather:0, res:48, threshold:80, changed:true, model:2, p:[0.04,0.04,0.04,0.88], y:3, b:3, confidence:0.88, wrong:false, unc:false, stop:false, speed:15, elapsed:24},
        {index:7, runId:0, route:0, weather:0, res:48, threshold:65, changed:false, model:1, p:[0.89,0.04,0.04,0.03], y:0, b:0, confidence:0.89, wrong:false, unc:false, stop:true, speed:25, elapsed:28}
      ],
      rides: [], panel: 0, replay: 0, marks: {}
    };
    await loadState(richCity, '/index.html#city');
    await p.locator('.page-city .cityFinishBanner').waitFor({timeout: 5000});
    assert.ok(await p.locator('.page-city .driveGo').innerText().then(t => t.includes('Raporu aç')), 'Finished 198 m highlights Open report');

    // Open Report -> select checkpoint 2 -> linked camera frame + applied rule visible & Mission 3 completed
    await p.locator('.page-city .cityFinishBanner button', {hasText: 'Raporu aç'}).click();
    await p.locator('.page-city .cityLinkedEvent').waitFor({timeout: 5000});
    await p.locator('.page-city .tripReport .logList button').nth(2).click();
    const linkedTxt = await p.locator('.page-city .cityLinkedEvent').innerText();
    assert.ok(linkedTxt.includes('#3') && linkedTxt.includes('Araç neden böyle davrandı?') && linkedTxt.includes('gerçek araç veya sürüş talimatı değildir'), `Report links selected event camera & rule: ${linkedTxt}`);
    assert.ok(await p.locator('.page-city .cityLinkedCrop').isVisible(), 'Report shows selected event camera frame');
    assert.ok(await p.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth + 1), `City Report no horizontal overflow at ${width}x${height}`);

    // Open Decision Log -> check highlighted post-change pedestrian, immutable V1/%65 log, and %100 low-conf vs misclassification separation
    await p.locator('.page-city .workflow button', {hasText: 'Karar kaydı'}).click();
    await p.locator('.page-city .logList .logPedChanged').first().waitFor({timeout: 5000});
    assert.ok(await p.locator('.page-city .logList .logPedChanged').first().innerText().then(t => t.includes('Eşik sonrası yaya')), 'Decision log highlights post-change pedestrian event');

    // Check old log #1 preserved V1 and 65% threshold even though current state is V2 and 100%
    await p.locator('.page-city .logList button').nth(0).click();
    const oldLogFacts = await p.locator('.page-city .entryFacts').innerText();
    assert.ok(oldLogFacts.includes('V1') && oldLogFacts.includes('%65'), `Old log kept V1 & 65% threshold: ${oldLogFacts}`);

    // Check 100% threshold log #2: correct sign + low confidence separated from misclassification
    await p.locator('.page-city .logList button').nth(1).click();
    const why100Txt = await p.locator('.page-city .cityWhyCard').innerText();
    assert.ok(why100Txt.includes('Doğru sınıflandırma') && why100Txt.includes('Düşük güven') && why100Txt.includes('gerçek araç veya sürüş talimatı değildir'), `100% card separates low confidence from misclassification: ${why100Txt}`);
    assert.equal(await p.locator('.page-city .eventEntry .cityThreshScale').getAttribute('data-rel'), 'below', 'Same-line threshold bar shows below status at 94% vs 100%');
    assert.ok(await p.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth + 1), `City Decision log no horizontal overflow at ${width}x${height}`);

    // Re-drive isolation in browser: restarting after a completed drive with archived ride must NOT falsely award M2/M3/M5 when viewing archived ride
    const reDriveCity = structuredClone(richCity);
    reDriveCity.users.Ada.labs[1].marks = {};
    reDriveCity.users.Ada.labs[1].rides = [{
      ts: 1700000001000, runId: 0, route: 0, distance: 198, rideTime: 28, waitTime: 4,
      logs: structuredClone(richCity.users.Ada.labs[1].logs)
    }];
    await loadState(reDriveCity, '/index.html#city');
    await p.locator('.page-city .cityFinishBanner button', {hasText: 'Tekrar sür'}).click();
    await p.locator('.page-city .workflow button', {hasText: 'Rapor'}).click();
    await p.locator('.page-city .tripReport select').selectOption('0');
    await p.locator('.page-city .tripReport .logList button').nth(2).click();
    assert.equal((await p.locator('.k8head > small').innerText()).trim(), '0 XP', 'Archived ride event after re-drive must not falsely complete missions');

    // 6b. Lab 09 (social) M0 ("Akışı değiştir") + neighbor M1 ("Sürenin etkisi") E2E checks
    // Covers: opening question, Show me focus, preview vs saved, toggle-off, rapid double-click, undo,
    // default 3/3 unity (queue + panel + Koda), reload, no duplicate XP, interest-same case, Popular rule, keyboard, offline fallback
    await loadState(fresh, '/index.html#social/feed');
    await p.locator('.page-social .reelsPanel').waitFor({timeout: 5000});
    assert.ok(await p.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth + 1), `Social feed no overflow at ${width}x${height}`);
    const socHook = await p.locator('.page-social .k10hook').innerText();
    assert.equal(socHook.trim(), 'Bir klibi beğenince ilgi puanın ve sıradaki önerilerin nasıl etkilenir?');
    assert.ok(await p.locator('.page-social details.k8queue').evaluate(el => el.open), 'Up next comparison panel visible by default');

    // "Yerini göster" moves focus to Like without auto-liking or completing
    await p.locator('.k9coach button', {hasText: 'Yerini göster'}).click();
    const focusedLike = await p.evaluate(() => document.activeElement?.textContent?.trim() || '');
    assert.ok(focusedLike.includes('Beğen'), `Show me focuses Beğen: ${focusedLike}`);
    assert.equal(await p.locator('.reelsRail button', {hasText: 'Beğen'}).getAttribute('aria-pressed'), 'false');

    // Keyboard activation of Like -> Preview mode, top-3 matches Up next IDs; toggling Like off clears preview
    await p.keyboard.press('Enter');
    await p.locator('.changeStrip[data-compare-mode="preview"]').waitFor({timeout: 5000});
    const prevAfterIds = await p.locator('.changeStrip [data-side="after"] .socTop3Chip').evaluateAll(els => els.map(e => Number(e.dataset.clipId)));
    const upNextIds3 = await p.locator('.queuePanel .socList .rankItem').evaluateAll(els => els.slice(0, 3).map(e => Number(e.dataset.clipId)));
    assert.deepEqual(prevAfterIds, upNextIds3, 'Preview top-3 IDs match Up next list IDs');
    assert.ok((await p.locator('.checkpoints .tag').innerText()).includes('0/3'), 'Preview does not increment counter');
    await p.locator('.reelsRail button', {hasText: 'Beğen'}).click();
    assert.equal(await p.locator('.changeStrip').count(), 0, 'Unliking clears preview');
    assert.ok(await p.locator('.reelsNextBtn').isDisabled(), 'Next clip disabled after removing reaction');

    // Rapid double-click on Next clip commits only once; Undo reverts cleanly to 0/3
    await p.locator('.reelsRail button', {hasText: 'Beğen'}).click();
    await p.locator('.reelsNextBtn').dblclick();
    assert.ok((await p.locator('.checkpoints .tag').innerText()).includes('1/3'), 'Rapid double-click counts only once');
    assert.equal(await p.locator('.changeStrip').getAttribute('data-compare-mode'), 'saved');
    await p.locator('.profileColumn button', {hasText: 'Geri al'}).click();
    assert.ok((await p.locator('.checkpoints .tag').innerText()).includes('0/3'), 'Undo reverts counter to 0/3');
    assert.equal(await p.locator('.changeStrip').count(), 0, 'Undo clears comparison strip');

    // Default 3/3 path (offline fallback active since external URLs are aborted): Beğen -> Next -> Kaydet -> Next -> Geç (via keyboard ArrowDown)
    await p.locator('.reelsRail button', {hasText: 'Beğen'}).click();
    await p.locator('.reelsNextBtn').click();
    await p.locator('.reelsRail button', {hasText: 'Kaydet'}).click();
    await p.locator('.reelsNextBtn').click();
    await p.locator('.reelsRail button', {hasText: 'Geç'}).focus();
    await p.keyboard.press('Enter');
    await p.locator('.k9done .k9debrief').waitFor({timeout: 5000});
    assert.ok((await p.locator('.checkpoints .tag').innerText()).includes('3/3'), 'Default 3/3 reaches 3/3');
    assert.equal((await p.locator('.k8head > small').innerText()).trim(), '50 XP', 'Awards 50 XP on completion');
    const savedVerdict = (await p.locator('.changeStrip .socOrderVerdict').innerText()).trim();
    const kodaChanged = (await p.locator('.k9debrief dd').nth(1).innerText()).trim();
    assert.equal(kodaChanged, savedVerdict, 'Panel verdict and Koda summary report identical observation');
    assert.ok(kodaChanged.includes('İlk üç öneride 3 sıra değişti') && !kodaChanged.includes('ilgi puanını kullanmadığı'));
    const savedAfterIds = await p.locator('.changeStrip [data-side="after"] .socTop3Chip').evaluateAll(els => els.map(e => Number(e.dataset.clipId)));
    const upNextAfter2 = await p.locator('.queuePanel .socList .rankItem').evaluateAll(els => els.slice(0, 2).map(e => Number(e.dataset.clipId)));
    assert.deepEqual(savedAfterIds.slice(1, 3), upNextAfter2, 'Committed picks #2 and #3 match Up next #1 and #2');
    assert.ok(await p.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth + 1), `Social 3/3 no overflow at ${width}x${height}`);

    // Reload preserves completion, summary, counter and does not award duplicate XP on further reactions
    await p.reload();
    await p.locator('.k9done .k9debrief').waitFor({timeout: 5000});
    assert.equal((await p.locator('.k9debrief dd').nth(1).innerText()).trim(), savedVerdict, 'Reload preserves Koda summary');
    assert.equal((await p.locator('.k8head > small').innerText()).trim(), '50 XP', 'Reload preserves 50 XP');
    await p.locator('.reelsRail button', {hasText: 'Beğen'}).click();
    await p.locator('.reelsNextBtn').click();
    assert.equal((await p.locator('.k8head > small').innerText()).trim(), '50 XP', 'Extra reaction never gives duplicate XP');

    // Interest-using policy (Sana özel) where score changes yet top 3 stay identical
    await loadState(fresh, '/index.html#social/feed');
    await p.locator('.reelsRail button', {hasText: 'Beğen'}).click();
    await p.locator('.reelsNextBtn').click();
    await p.locator('.reelsRail button', {hasText: 'Kaydet'}).click();
    await p.locator('.reelsNextBtn').click();
    await p.locator('.reelsTools button', {hasText: 'Keşfet'}).click();
    await p.locator('dialog[open] .clipLibrary button').nth(4).click();
    await p.locator('.reelsRail button', {hasText: 'Geç'}).click();
    await p.locator('.k9done .k9debrief').waitFor({timeout: 5000});
    assert.equal(await p.locator('.changeStrip').getAttribute('data-order-changed'), 'false');
    assert.equal(await p.locator('.changeStrip').getAttribute('data-uses-interest'), 'true');
    const sameKoda = (await p.locator('.k9debrief dd').nth(1).innerText()).trim();
    const samePanel = (await p.locator('.changeStrip .socOrderVerdict').innerText()).trim();
    assert.equal(sameKoda, samePanel);
    assert.ok(sameKoda.includes('Puanın değişti') && sameKoda.includes('İlk üç öneri aynı sırada kaldı') && !sameKoda.includes('ilgi puanını kullanmadığı'));
    const sameBefore = await p.locator('.changeStrip [data-side="before"] .socTop3Chip').evaluateAll(els => els.map(e => Number(e.dataset.clipId)));
    const sameAfter = await p.locator('.changeStrip [data-side="after"] .socTop3Chip').evaluateAll(els => els.map(e => Number(e.dataset.clipId)));
    assert.deepEqual(sameBefore, sameAfter, 'Unchanged top-3 IDs match exactly');

    // Non-interest policy (Popüler) completes 3/3 and truthfully attributes unchanged order to the active rule
    await loadState(fresh, '/index.html#social/feed');
    await p.locator('.queuePanel select').selectOption('1');
    await p.locator('.reelsRail button', {hasText: 'Beğen'}).click();
    await p.locator('.reelsNextBtn').click();
    await p.locator('.reelsRail button', {hasText: 'Kaydet'}).click();
    await p.locator('.reelsNextBtn').click();
    await p.locator('.reelsRail button', {hasText: 'Geç'}).click();
    await p.locator('.k9done .k9debrief').waitFor({timeout: 5000});
    assert.equal(await p.locator('.changeStrip').getAttribute('data-uses-interest'), 'false');
    const popKoda = (await p.locator('.k9debrief dd').nth(1).innerText()).trim();
    assert.ok(popKoda.includes('Popüler') && popKoda.includes('ilgi puanını kullanmadığı'));

    // Neighbor mission check (Lab 09 M1 · Sürenin etkisi) — wrong then right prediction, zero overflow
    await loadState(fresh, '/index.html#social/signals');
    await p.locator('.page-social .k9coach').waitFor({timeout: 5000});
    assert.ok(await p.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth + 1), `Social signals no overflow at ${width}x${height}`);
    await p.locator('.page-social button', {hasText: /^A$/}).click();
    await p.locator('.page-social button', {hasText: 'Deneyi çalıştır'}).click();
    assert.equal((await p.locator('.k8head > small').innerText()).trim(), '0 XP', 'Wrong watch-time guess awards 0 XP');
    await p.locator('.page-social button', {hasText: /^B$/}).click();
    await p.locator('.page-social button', {hasText: 'Deneyi çalıştır'}).click();
    await p.locator('.k9done .k9debrief').waitFor({timeout: 5000});
    assert.equal((await p.locator('.k8head > small').innerText()).trim(), '50 XP', 'Correct watch-time guess awards 50 XP');

    // 7. Teacher report still preserves outcome codes (L0-O1)
    await loadState(fresh, '/index.html?view=teacher#teacher');
    await p.locator('.p5Shell').waitFor();
    await p.locator('.p5Shell button', {hasText: 'Ders Planları'}).click();
    await p.locator('.p5OutcomeId').first().waitFor({timeout: 5000});
    const teacherTxt = await p.locator('.p5Shell').innerText();
    assert.ok(/\bL\d+-O\d+\b/.test(teacherTxt), 'Teacher report must keep outcome codes');

    assert.deepEqual(errs, [], `Zero Task B pageerrors at ${width}x${height}`);
    await ctx.close();
  }
  await checkTaskBFlows(1366, 768);
  await checkTaskBFlows(390, 844);
  console.log('OK · Task B 12-lab guide/navigation E2E passed at 1366x768 & 390x844');
} finally {
  await browser.close();
}
