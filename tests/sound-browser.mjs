// Run after npm run build. Verifies #sound at 1366x768 & 390x844 (TR/EN),
// visual parity when muted, 3 sounds, cutoff extremes, no overlapping audio, and stop-on-exit.
import { chromium } from 'playwright-core';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';

const chrome = process.env.KODERA_CHROME;
const browser = await chromium.launch(chrome ? { executablePath: chrome } : { channel: 'chrome' });
const url = 'http://localhost/index.html#sound/';
const errors = [];

async function open(width, lang, graphics = 'flat') {
  const p = await browser.newPage({
    viewport: { width, height: width < 600 ? 844 : 768 },
    hasTouch: width < 600,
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
    // Deterministic instrumented AudioContext to verify non-overlap and stop-on-exit
    const stats = (window.__SND_AUDIO_TEST__ = { created: 0, live: 0, maxLive: 0, stopped: 0, suspended: 0 });
    class MockAudioContext {
      constructor() { this.state = 'running'; this.currentTime = 0; this.destination = {}; }
      resume() { this.state = 'running'; return Promise.resolve(); }
      suspend() { this.state = 'suspended'; stats.suspended++; return Promise.resolve(); }
      createGain() {
        return {
          gain: { setValueAtTime() {}, linearRampToValueAtTime() {}, exponentialRampToValueAtTime() {}, cancelScheduledValues() {} },
          connect() {}, disconnect() {}
        };
      }
      createOscillator() {
        let ended = false;
        const osc = {
          type: 'sine',
          frequency: { value: 440 },
          connect() {},
          disconnect() {},
          start() {
            stats.created++;
            stats.live++;
            if (stats.live > stats.maxLive) stats.maxLive = stats.live;
          },
          stop() {
            if (!ended) {
              ended = true;
              stats.stopped++;
              stats.live = Math.max(0, stats.live - 1);
            }
          }
        };
        return osc;
      }
    }
    window.AudioContext = MockAudioContext;
    window.webkitAudioContext = MockAudioContext;
  }, {
    version: 3,
    who: 'Test',
    users: { Test: { group: '7A', labs: Array.from({ length: 12 }, () => ({})) } },
    groups: { '7A': { lab: 7, level: 1, mission: 0 } },
    settings: { lang, graphics6: graphics, palette6: width < 600 }
  });
  await p.goto(url + 'wave');
  await p.waitForSelector('.sndLab');
  return p;
}

async function checkLayout(p) {
  const lab = p.locator('.sndLab');
  const bad = await p.evaluate(() => {
    const list = [...document.querySelectorAll('.sndLab *')].filter(
      n => n.clientWidth && n.getClientRects().length && n.scrollWidth > n.clientWidth + 2
    );
    return [document.documentElement.scrollWidth > innerWidth + 1, ...list.map(n => n.className)];
  });
  assert.deepEqual(bad, [false], p.url() + ' overflow: ' + JSON.stringify(bad));
  assert.doesNotMatch(await lab.innerText(), /NaN|Infinity|undefined|\|/);
}

async function setSlider(slider, v) {
  await slider.evaluate((el, val) => {
    Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, 'value').set.call(el, String(val));
    el.dispatchEvent(new Event('input', { bubbles: true }));
    el.dispatchEvent(new Event('change', { bubbles: true }));
  }, v);
}

async function exerciseMutedVisual(width, lang) {
  const p = await open(width, lang);
  const lab = p.locator('.sndLab');
  const pass = p.locator('.k8success');
  const xp = p.locator('.k8head > small');

  // Enable sound-off visual mode and verify all 6 missions work visually without creating audio oscillators
  await lab.locator('.sndMuteBtn').click();
  assert.equal(await lab.locator('.sndMuteBtn').getAttribute('aria-pressed'), 'true');
  await checkLayout(p);

  // Mission 0: Ses dağı (3 sounds, low/mid/high zones, 12 bands & Hz inside collapsed details, frequency distribution label)
  const waveText = await lab.innerText();
  assert.match(waveText, lang ? /Frequency distribution/i : /Frekans dağılımı/i);
  assert.equal(await lab.locator('.sndDetails[open]').count(), 0, '12 bands & Hz hidden by default');
  assert.doesNotMatch(waveText, /\b115 Hz\b/);

  await lab.getByRole('button', { name: lang ? /Bass Drum/ : /Bas Davul/ }).click();
  assert.equal(await lab.locator('.sndZoneCell.isPeak').getAttribute('data-zone'), 'low');
  await lab.getByRole('button', { name: lang ? /Piano/ : /Piyano/ }).click();
  assert.equal(await lab.locator('.sndZoneCell.isPeak').getAttribute('data-zone'), 'mid');
  await lab.getByRole('button', { name: lang ? /Flute/ : /Flüt/ }).click();
  assert.equal(await lab.locator('.sndZoneCell.isPeak').getAttribute('data-zone'), 'high');

  // Open details to verify 12 bands & Hz exist inside details
  await lab.locator('.sndDetails summary').click();
  assert.match(await lab.locator('.sndDetails').innerText(), /523 Hz/);
  assert.match(await lab.locator('.sndDetails').innerText(), /12/);
  await lab.locator('.sndDetails summary').click();

  // Answer "En yüksek sütun hangi bölgede?"
  assert.match(await lab.innerText(), lang ? /which region has the tallest bar\?/i : /en yüksek sütun hangi bölgede\?/i);
  await lab.locator('[data-k9-group="snd-wave-obs"] button').first().click();
  await pass.waitFor();
  assert.equal(await xp.innerText(), '50 XP');
  await checkLayout(p);

  // Mission 1: Komut tanı (separate trained marks, expected vs recognized 6-row table, 5/6 condition)
  await p.goto(url + 'command');
  await p.waitForSelector('.sndTrainStrip');
  assert.equal(await lab.locator('.sndStatusPill[data-cmd="basla"]').getAttribute('data-trained'), 'true');
  assert.equal(await lab.locator('.sndStatusPill[data-cmd="dur"]').getAttribute('data-trained'), 'false');
  assert.equal(await lab.locator('.sndStatusPill[data-cmd="zipla"]').getAttribute('data-trained'), 'false');

  await lab.locator('.sndCmdBtn').nth(1).click();
  await lab.locator('.sndCmdBtn').nth(2).click();
  assert.equal(await lab.locator('.sndStatusPill[data-trained="true"]').count(), 3);

  // High noise -> <5/6 must NOT pass
  await setSlider(lab.locator('input[type=range]').first(), 60);
  await lab.getByRole('button', { name: lang ? /Evaluate 6 Unseen Clips/ : /6 Yeni Test Kaydını Sına/ }).click();
  assert.equal(await lab.locator('.sndMatchTable button.sndMatchRow').count(), 6);
  assert.equal(await pass.count(), 0, 'Must not pass below 5/6');

  // Lower noise -> >=5/6 passes
  await setSlider(lab.locator('input[type=range]').first(), 10);
  await pass.waitFor();
  assert.equal(await xp.innerText(), '100 XP');
  await checkLayout(p);

  // Mission 2: Gürültü filtresi (Reduce rumble/hiss, before/after, 1-12 band match, cutoff extremes, Koda melody-loss priority)
  await p.goto(url + 'denoise');
  await p.waitForSelector('.sndBandStrip');
  const denText = await lab.innerText();
  assert.doesNotMatch(denText, /Sol Kesim|Sağ Kesim|Low Cut|High Cut/);
  assert.match(denText, lang ? /Reduce rumble/ : /Uğultuyu azalt/);
  assert.match(denText, lang ? /Reduce hiss/ : /Cızırtıyı azalt/);
  assert.equal(await lab.locator('.sndBandCell').count(), 12);
  const coach = p.locator('.k9coach');
  const coachNow = () => coach.locator('.k9steps .isNow p').innerText();
  const showMe = () => coach.locator('button').filter({ hasText: lang ? 'Show me' : 'Yerini göster' }).first();
  const hintBtn = () => coach.locator('button').filter({ hasText: lang ? 'Get a hint' : 'İpucu al' }).first();
  // Verify initial clarity 55% & Koda "Show me" targets "Reduce rumble"
  assert.match(await lab.locator('.rlStatsRow').innerText(), /%55/);
  await showMe().click();
  await p.waitForFunction(
    lbl => document.activeElement?.matches('input[type=range]') && document.activeElement.getAttribute('aria-label') === lbl,
    lang ? 'Reduce rumble' : 'Uğultuyu azalt'
  );

  const [loSlider, hiSlider] = [lab.locator('input[type=range]').nth(0), lab.locator('input[type=range]').nth(1)];
  // Bug repro: drag Reduce rumble all the way right (lo=7) -> clarity drops to 41%, melody 33%, lost 4–7, Koda keeps focus on Reduce rumble
  await setSlider(loSlider, 7);
  assert.equal(await pass.count(), 0);
  assert.match(await lab.locator('.rlStatsRow').innerText(), /%33/);
  assert.match(await lab.locator('.rlStatsRow').innerText(), /%41/);
  assert.match(await lab.innerText(), lang ? /bands 4–7/ : /4–7\. bantlar/);
  const lowCutMsg = await coachNow();
  assert.equal(
    lowCutMsg,
    lang
      ? 'The start of the melody is cut off. Drag Reduce rumble left until band 4 is visible.'
      : 'Melodinin başlangıcı kesildi. Uğultuyu azalt ayarını 4. bant görünene kadar sola çek.'
  );
  // Before/After view parity: switching to Before (Raw) must keep the exact same guidance & lost bands
  await lab.getByRole('button', { name: lang ? /Before \(Raw\)/ : /Önce \(Ham\)/ }).click();
  assert.equal(await coachNow(), lowCutMsg);
  assert.match(await lab.innerText(), lang ? /bands 4–7/ : /4–7\. bantlar/);
  await lab.getByRole('button', { name: lang ? /After \(Filtered\)/ : /Sonra \(Filtreli\)/ }).click();
  assert.equal(await coachNow(), lowCutMsg);
  // Hint, Show me, and keyboard focus must all target Reduce rumble (without auto-changing slider)
  await hintBtn().click();
  assert.match(await coach.locator('.k9bubble').innerText(), lang ? /Reduce rumble/ : /Uğultuyu azalt/);
  await showMe().click();
  await p.waitForFunction(
    lbl => document.activeElement?.matches('input[type=range]') && document.activeElement.getAttribute('aria-label') === lbl,
    lang ? 'Reduce rumble' : 'Uğultuyu azalt'
  );
  assert.equal(await loSlider.inputValue(), '7', 'Show me must never auto-adjust slider');
  // Keyboard ArrowLeft restores band 4 (7 -> 6 -> 5 -> 4 -> 3)
  for (let k = 0; k < 4; k++) await p.keyboard.press('ArrowLeft');
  assert.equal(await loSlider.inputValue(), '3');
  assert.match(await coachNow(), lang ? /Reduce hiss/ : /Cızırtıyı azalt/);

  // Over-cut upper bound (hi=4 at lo=3) -> Koda asks to drag Reduce hiss right until band 9 is visible
  await setSlider(hiSlider, 4);
  assert.equal(await pass.count(), 0);
  assert.match(await lab.innerText(), lang ? /bands 6–9/ : /6–9\. bantlar/);
  assert.equal(
    await coachNow(),
    lang
      ? 'The end of the melody is cut off. Drag Reduce hiss right until band 9 is visible.'
      : 'Melodinin sonu kesildi. Cızırtıyı azalt ayarını 9. bant görünene kadar sağa çek.'
  );
  await showMe().click();
  await p.waitForFunction(
    lbl => document.activeElement?.matches('input[type=range]') && document.activeElement.getAttribute('aria-label') === lbl,
    lang ? 'Reduce hiss' : 'Cızırtıyı azalt'
  );

  // Two-sided over-cut (hi=6 then lo=5 -> Bant 6–7, lost 4–5 & 8–9) -> fixes low first, then high
  await setSlider(hiSlider, 6);
  await setSlider(loSlider, 5);
  assert.equal(await pass.count(), 0);
  assert.match(await lab.innerText(), lang ? /bands 4–5 and 8–9/ : /4–5 ve 8–9\. bantlar/);
  assert.equal(
    await coachNow(),
    lang
      ? 'The start of the melody is cut off. Drag Reduce rumble left until band 4 is visible.'
      : 'Melodinin başlangıcı kesildi. Uğultuyu azalt ayarını 4. bant görünene kadar sola çek.'
  );
  await setSlider(loSlider, 3);
  assert.equal(
    await coachNow(),
    lang
      ? 'The end of the melody is cut off. Drag Reduce hiss right until band 9 is visible.'
      : 'Melodinin sonu kesildi. Cızırtıyı azalt ayarını 9. bant görünene kadar sağa çek.'
  );

  // Extreme widest (0..11) and single-sided rumble (0..8)
  await setSlider(loSlider, 0);
  await setSlider(hiSlider, 11);
  assert.equal(await pass.count(), 0);
  await setSlider(hiSlider, 8);
  assert.equal(await pass.count(), 0);
  assert.match(await coachNow(), lang ? /Reduce rumble/ : /Uğultuyu azalt/);

  // Target: bands 4..9 (low=3, high=8) -> 100% melody & 100% clarity, solves >=90% without needing audio
  await setSlider(loSlider, 3);
  await setSlider(hiSlider, 8);
  assert.match(await lab.innerText(), lang ? /Band 4–9/ : /Bant 4–9/);
  assert.match(await lab.locator('.rlStatsRow').innerText(), /%100[\s\S]*%100/);
  await pass.waitFor();
  assert.equal(await xp.innerText(), '150 XP');
  assert.equal(await coach.locator('.k9steps .isNow').count(), 0, 'Completed mission must not request another adjustment');
  // Breaking and re-fixing filter must NOT award duplicate XP
  await setSlider(loSlider, 7);
  await setSlider(loSlider, 3);
  assert.equal(await xp.innerText(), '150 XP');
  await checkLayout(p);

  // Mission 3: AI besteci (6-note counter, separate student/AI sequence, Markov next-note question)
  await p.goto(url + 'compose');
  await p.waitForSelector('.sndNoteCounter');
  const compText = await lab.innerText();
  assert.match(compText, lang ? /6-note counter/ : /6 nota sayacı/);
  assert.match(compText, lang ? /Which note came after the previous note\?/ : /Önceki notadan sonra hangi nota gelmiş\?/);
  await lab.locator('.galChipList button').nth(1).click();
  await lab.locator('.galChipList button').nth(4).click();
  await lab.getByRole('button', { name: lang ? /Let AI Compose!/ : /AI Bestelesin!/ }).click();
  assert.equal(await lab.locator('.sndSeqBox.isAi .sndSeqChip').count(), 8);
  await pass.waitFor();
  assert.equal(await xp.innerText(), '200 XP');
  await checkLayout(p);

  // Mission 4: Ses klonu (breath & rhythm clues, single-clue caveat, known-source caveat)
  await p.goto(url + 'clone');
  await p.waitForSelector('.sndClueList');
  const cloneText = await lab.innerText();
  assert.match(cloneText, lang ? /Breath clue/ : /Nefes ipucu/);
  assert.match(cloneText, lang ? /Rhythm clue/ : /Ritim ipucu/);
  assert.match(cloneText, lang ? /A single clue is not definitive proof/ : /Tek bir ipucu kesin kanıt değildir/);
  assert.match(cloneText, lang ? /known source/ : /bilinen kaynağı/);

  await lab.locator('[data-k9-group="snd-clone-vote"] button').nth(0).click(); // Clip A -> Real
  await lab.getByRole('button', { name: lang ? /Clip B/ : /Kayıt B/ }).click();
  await lab.locator('[data-k9-group="snd-clone-vote"] button').nth(1).click(); // Clip B -> Clone
  await lab.getByRole('button', { name: lang ? /Clip C/ : /Kayıt C/ }).click();
  await lab.locator('[data-k9-group="snd-clone-vote"] button').nth(1).click(); // Clip C -> Clone
  await pass.waitFor();
  assert.equal(await xp.innerText(), '225 XP');
  await checkLayout(p);

  // Mission 5: Gürültü komutu değiştirir mi? (simplified title, 6-clip table, changed commands marked)
  await p.goto(url + 'duel');
  await p.waitForSelector('.sndDuelLead');
  assert.match(await lab.innerText(), lang ? /Does noise change the command\?/ : /Gürültü komutu değiştirir mi\?/);
  await lab.getByRole('button', { name: lang ? /Compare both/ : /İki ortamı karşılaştır/ }).click();
  assert.equal(await lab.locator('.sndDuelTable button.sndDuelRow').count(), 6);
  assert.equal(await lab.locator('.sndDuelRow[data-changed="true"]').count(), 2);
  await lab.locator('[data-k9-group="snd-duel-quiz"] button').nth(1).click();
  await pass.waitFor();
  assert.equal(await xp.innerText(), '250 XP');
  await checkLayout(p);

  // Verify zero oscillators were ever started while muted
  const audioWhileMuted = await p.evaluate(() => window.__SND_AUDIO_TEST__);
  assert.equal(audioWhileMuted.created, 0, 'Muted mode must never start oscillators');
  await p.close();
}

async function exerciseAudioLifecycle() {
  const p = await open(1366, 0);
  const lab = p.locator('.sndLab');

  // 1. Repeated clicks on instruments must never overlap (maxLive <= 1)
  for (let i = 0; i < 6; i++) {
    await lab.getByRole('button', { name: i % 3 === 0 ? /Bas Davul/ : i % 3 === 1 ? /Piyano/ : /Flüt/ }).click();
  }
  let state = await p.evaluate(() => ({ test: window.__SND_AUDIO_TEST__, engine: window.__KODERA_SND__.getAudioState() }));
  assert.ok(state.test.created >= 6, 'Audio oscillators started');
  assert.equal(state.test.maxLive, 1, 'Repeated instrument taps must not overlap oscillators');
  assert.equal(state.engine.activeNodes, 1);

  // 2. Repeated Before/After clicks in Denoise must stop previous nodes before starting next sample
  await p.goto(url + 'denoise');
  await p.waitForSelector('.sndBandStrip');
  const afterNav = await p.evaluate(() => window.__KODERA_SND__.getAudioState());
  assert.equal(afterNav.activeNodes, 0, 'Tab change stops previous audio');

  await lab.getByRole('button', { name: /Önce \(Ham\)/ }).click();
  const rawActive = await p.evaluate(() => window.__KODERA_SND__.getAudioState().activeNodes);
  await lab.getByRole('button', { name: /Sonra \(Filtreli\)/ }).click();
  await lab.getByRole('button', { name: /Önce \(Ham\)/ }).click();
  const afterRepeat = await p.evaluate(() => window.__KODERA_SND__.getAudioState().activeNodes);
  assert.equal(afterRepeat, rawActive, 'Repeated Before/After clicks do not accumulate overlapping oscillators');

  // 3. Repeated AI Compose playback must cancel prior sequence timers (no overlapping melodies)
  await p.goto(url + 'compose');
  await p.waitForSelector('.sndNoteCounter');
  await lab.locator('.galChipList button').nth(1).click();
  await lab.locator('.galChipList button').nth(4).click();
  await lab.getByRole('button', { name: /AI Bestelesin!/ }).click();
  await lab.getByRole('button', { name: /Devamı tekrar çal/ }).click();
  const composeState = await p.evaluate(() => window.__KODERA_SND__.getAudioState());
  assert.ok(composeState.activeTimers <= 8, 'Repeated compose replay cancels previous timers: ' + composeState.activeTimers);

  // 4. Leaving #sound lab immediately stops all active oscillators and timers
  await p.goto('http://localhost/index.html#galaxy/cluster');
  await p.waitForSelector('.galLab');
  const exitState = await p.evaluate(() => ({ test: window.__SND_AUDIO_TEST__, engine: window.__KODERA_SND__.getAudioState() }));
  assert.equal(exitState.engine.activeNodes, 0, 'Leaving lab clears all active audio nodes');
  assert.equal(exitState.engine.activeTimers, 0, 'Leaving lab clears all scheduled audio timers');
  assert.equal(exitState.test.live, 0, 'Leaving lab stops all live oscillators');
  assert.ok(exitState.test.suspended >= 1, 'Leaving lab suspends AudioContext');
  await p.close();
}

async function exerciseDenoiseEdgeAndReload(width) {
  const p = await open(width, 0);
  const lab = p.locator('.sndLab');
  const pass = p.locator('.k8success');
  const xp = p.locator('.k8head > small');
  const coach = p.locator('.k9coach');

  // Navigate via mission selector ("Görev seç" -> "Gürültü filtresi")
  await p.locator('button.k8picker').click();
  await p.locator('button.listMission[data-mission="2"]').click();
  await p.waitForSelector('.sndBandStrip');

  const [loSlider, hiSlider] = [lab.locator('input[type=range]').nth(0), lab.locator('input[type=range]').nth(1)];
  // Touch / pointer tap near right end of low slider at mobile & desktop produces the same melody-cut guidance
  await loSlider.scrollIntoViewIfNeeded();
  const box = await loSlider.boundingBox();
  assert.ok(box && box.width > 40);
  const pos = { x: Math.max(10, Math.floor(box.width - 4)), y: Math.floor(box.height / 2) };
  if (width < 600) await loSlider.tap({ position: pos });
  else await loSlider.click({ position: pos });
  assert.equal(Number(await loSlider.inputValue()) > 3, true);
  assert.equal(
    await coach.locator('.k9steps .isNow p').innerText(),
    'Melodinin başlangıcı kesildi. Uğultuyu azalt ayarını 4. bant görünene kadar sola çek.'
  );

  // Alternative valid >=90% pass (lo=4, hi=8 -> 91% clarity, 83% melody) must complete with no extra lock
  await setSlider(loSlider, 4);
  await setSlider(hiSlider, 8);
  await pass.waitFor();
  assert.equal(await xp.innerText(), '50 XP');
  assert.equal(await coach.locator('.k9steps .isNow').count(), 0, 'No new setting prompt after >=90% solve');
  assert.equal(await lab.locator('.note.warn').count(), 0, 'No warning callout once solved');

  // Break, fix, reload, and re-solve: XP must remain 50 XP and debrief must persist
  await setSlider(loSlider, 7);
  await setSlider(loSlider, 3);
  assert.equal(await xp.innerText(), '50 XP');
  await p.reload();
  await p.waitForSelector('.sndBandStrip');
  assert.equal(await xp.innerText(), '50 XP');
  assert.ok(await coach.locator('.k9debrief').isVisible());
  await setSlider(lab.locator('input[type=range]').nth(0), 3);
  await setSlider(lab.locator('input[type=range]').nth(1), 8);
  assert.equal(await xp.innerText(), '50 XP');
  await checkLayout(p);
  await p.close();
}

try {
  await exerciseMutedVisual(1366, 0);
  await exerciseMutedVisual(390, 0);
  await exerciseMutedVisual(1366, 1);
  await exerciseMutedVisual(390, 1);
  await exerciseDenoiseEdgeAndReload(1366);
  await exerciseDenoiseEdgeAndReload(390);
  await exerciseAudioLifecycle();
  assert.deepEqual(errors, []);
  console.log('OK · sound browser tests passed (1366x768 & 390x844, TR/EN, muted parity, melody-loss guidance, reload/XP, non-overlap & stop-on-exit)');
} finally {
  await browser.close();
}
