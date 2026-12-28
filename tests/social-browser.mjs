// Run after npm run build. Create profiles and earn all marks through the student UI.
import { chromium } from 'playwright-core';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';

const chrome = process.env.KODERA_CHROME;
const browser = await chromium.launch(chrome ? {executablePath:chrome} : {channel:'chrome'});
const url = 'http://localhost/index.html#social/signals';
const files = new Map();
async function localPage(route) {
  const {origin,pathname} = new URL(route.request().url());
  if (origin !== 'http://localhost' || !/^\/(index\.html|samples\/[\w.-]+)$/.test(pathname)) return route.abort();
  if (!files.has(pathname)) files.set(pathname, readFile(new URL('..'+pathname, import.meta.url)));
  const contentType = {html:'text/html',js:'application/javascript',webp:'image/webp'}[pathname.split('.').at(-1)];
  return route.fulfill({body:await files.get(pathname),contentType});
}

async function checkBubble(width, en, graphics) {
  const p = await browser.newPage({viewport:{width,height:width===390?844:768},reducedMotion:'reduce'});
  const errors = [];
  p.on('pageerror',e=>errors.push(e.message));
  p.setDefaultTimeout(10000);
  await p.route('**/*',localPage);
  const button = name=>p.getByRole('button',{name,exact:true});
  await p.goto(url);
  await p.locator('.navUser').click();
  await p.getByLabel('Takma ad').fill('BalonTest');
  await button('Oluştur').click();
  await p.waitForURL(/#home$/);
  await button('Görünüm ve ses').click();
  await p.locator('#k6quality').selectOption(graphics);
  await button('Tamam').click();
  if (en) await p.locator('.languageBtn').click();
  await p.goto(url);
  await p.locator('.k8picker').click();
  const mission = p.locator('dialog[open] button').filter({hasText:en?'Break the bubble':'Balonu kır'});
  assert.match(await mission.innerText(),en?/Core 3\/4/:/Ana görev 3\/4/);
  await mission.click();
  await p.waitForURL(/#social\/bubble$/);
  const group = p.locator('[data-k9-group="social-bubble"]');
  const answers = group.locator('button');
  const slider = p.locator('.bubbleControls input');
  const play = p.locator('.bubbleControls .accent');
  const step = button(en?'One round':'Bir tur');
  const reset = button(en?'Reset':'Sıfırla');
  const show = button(en?'Show me':'Yerini göster');
  const now = p.locator('.k9steps .isNow p');
  const xp = ()=>p.locator('.k8head > small').innerText();
  const lab = ()=>p.evaluate(()=>JSON.parse(localStorage.getItem('kodera-studio-3')).users.BalonTest.labs[3]);
  const waitForAnswers = count=>p.waitForFunction(n=>{
    const {events} = JSON.parse(localStorage.getItem('kodera-studio-3')).users.BalonTest.labs[3];
    return events.filter(e=>e.code==='feedBubble').length>=n;
  },count);
  const focused = node=>node.evaluate(el=>el===document.activeElement);
  const counts = ()=>p.locator('.socRoundSide strong').evaluateAll(nodes=>nodes.map(el=>parseInt(el.textContent,10)));
  const choice = ([a,b])=>a===b?2:a>b?0:1;
  const charts = ()=>p.locator('.bubbleDiagram, .socRound6Box, .rounds').evaluateAll(nodes=>nodes.map(el=>el.innerHTML));
  async function checkRound(n) {
    await p.waitForFunction(v=>document.querySelector('.bubbleControls input')?.value===v,String(n));
    await now.waitFor();
    assert.equal(await slider.getAttribute('aria-valuetext'),n+'/12');
    assert.equal(await answers.count(),3);
    assert.equal(await group.locator('button:enabled').count(),n<6?0:3);
    assert.equal(await group.locator('[aria-pressed=true]').count(),0);
    if (n<6) assert.ok((await now.innerText()).includes(n+'/6'));
    else {
      assert.match(await now.innerText(),en?/more distinct topics.*Equal/:/daha çok farklı konu.*Eşit/);
      assert.deepEqual(await counts(),await p.locator('.rounds [aria-current=step]').evaluateAll(xs=>xs.map(x=>Number(x.innerText))));
    }
    assert.equal(await xp(),'0 XP');
  }
  async function locate(target) {
    await show.click();
    assert.ok(await focused(target));
    assert.equal(await target.getAttribute('data-k9-focus'),'true');
  }
  await checkRound(0);
  await locate(play);
  await step.click();
  await checkRound(1);
  await play.click();
  await p.waitForFunction(()=>Number(document.querySelector('.bubbleControls input').value)>=2);
  assert.doesNotMatch(await now.innerText(),/Turları oynat|Play rounds/);
  await play.click();
  const paused = await slider.inputValue();
  await p.waitForTimeout(500);
  assert.equal(await slider.inputValue(),paused);
  assert.match(await now.innerText(),en?/continue/:/Devam/);
  await locate(play);
  await play.click();
  await checkRound(6);
  assert.equal(await play.innerText(),en?'Play rounds':'Turları oynat');
  await locate(group);
  assert.equal(await group.locator('[aria-pressed=true]').count(),0);
  await step.click();
  await checkRound(7);
  await p.locator('.rounds > div').first().locator('button').nth(5).click();
  await checkRound(5);
  await slider.press('ArrowRight');
  await checkRound(6);
  await play.click();
  await checkRound(12);
  assert.ok(await step.isDisabled());
  assert.ok(!(await lab()).events.some(e=>e.code==='feedBubble'||e.code==='mission'));
  await reset.click();
  await checkRound(0);

  // Invert the feed order with a real topic selection. Read the answer from the displayed counts.
  await slider.press('End');
  const first = await counts();
  await p.locator('.chooseTopics button').nth(1).click();
  await checkRound(0);
  await play.click();
  await checkRound(6);
  assert.deepEqual(await counts(),[...first].reverse());
  await answers.nth(2).click();
  await waitForAnswers(1);
  await slider.press('ArrowRight');
  await checkRound(7);
  await slider.press('Home');
  await checkRound(0);
  await slider.press('End');
  await checkRound(12);
  await reset.click();
  await checkRound(0);
  await p.reload();
  await checkRound(0);
  await locate(play);

  await p.locator('.chooseTopics button').nth(en?1:0).click();
  await play.click();
  await checkRound(6);
  const actual = await counts(), correct = choice(actual), wrong = (correct+1)%3;
  const before = await charts();
  await locate(group);
  await answers.nth(wrong).click();
  assert.equal(await xp(),'0 XP');
  assert.equal(await slider.inputValue(),'6');
  assert.deepEqual(await charts(),before);
  assert.match(await p.locator('.k9bubble p').innerText(),en?/only once/:/bir kez/);
  await locate(group);
  for(let i=0;i<=correct;i++) await p.keyboard.press('Tab');
  assert.ok(await focused(answers.nth(correct)));
  await p.keyboard.press('Enter');
  await p.locator('.k9done').waitFor();
  assert.ok(await focused(answers.nth(correct)));
  assert.equal(await xp(),'50 XP');
  await waitForAnswers(3);
  const result = (await lab()).missionResults[2];
  assert.equal(result.step,6);
  assert.deepEqual(result.n,actual);
  assert.ok(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1));
  await p.reload();
  await p.locator('.k9debrief[data-source=saved]').waitFor();
  await p.locator('.chooseTopics button').nth(en?0:1).click();
  await slider.press('End');
  await answers.nth(choice(await counts())).click();
  await reset.click();
  assert.equal(await slider.inputValue(),'0');
  assert.equal(await group.locator('[aria-pressed=true]').count(),0);
  assert.equal(await xp(),'50 XP');
  await waitForAnswers(4);
  const saved = await lab();
  assert.deepEqual(saved.missionResults[2],result);
  assert.equal(saved.events.filter(e=>e.code==='mission').length,1);
  assert.equal(saved.events.filter(e=>e.code==='feedBubble').length,4);
  assert.deepEqual(errors,[]);
  console.log('OK · social/bubble',width,en?'EN':'TR',graphics,actual,'group →', ['A','B','Equal'][correct],'· 1 × 50 XP');
  await p.close();
}

try {
  for (const width of [1366,390]) for (const en of [false,true]) {
    await Promise.all(['flat','high'].map(graphics=>checkBubble(width,en,graphics)));
  }
} finally {
  await browser.close();
}
