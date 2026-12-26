// Run after npm run build. All requests and learner data stay in an isolated browser.
import { chromium } from 'playwright-core';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';

const chrome = process.env.KODERA_CHROME;
const browser = await chromium.launch(chrome ? {executablePath:chrome} : {channel:'chrome'});
const url = 'http://localhost/index.html#rl/';
const errors = [];
async function open(width,lang,graphics='flat') {
  const p = await browser.newPage({viewport:{width,height:width<600?844:768},
    reducedMotion: width<600 ? 'reduce' : 'no-preference'});
  p.setDefaultTimeout(15000);
  p.on('pageerror', e=>errors.push(String(e)));
  await p.route('**/*', async route=>{
    const {origin,pathname}=new URL(route.request().url());
    if (origin!=='http://localhost' || !/^\/(index\.html|samples\/[\w.-]+)$/.test(pathname)) return route.abort();
    const contentType={html:'text/html',js:'application/javascript',webp:'image/webp'}[pathname.split('.').pop()];
    await route.fulfill({body:await readFile(new URL('..'+pathname,import.meta.url)),contentType});
  });
  await p.addInitScript(profile=>{
    if(!localStorage.getItem('kodera-studio-3'))localStorage.setItem('kodera-studio-3',JSON.stringify(profile));
  },{version:3,who:'Test',users:{Test:{group:'7A',labs:Array.from({length:12},()=>({}))}},
    groups:{'7A':{lab:4,level:1,mission:0}},settings:{lang,graphics6:graphics,palette6:width<600}});
  await p.goto(url+'arena');
  await p.waitForSelector('.rlLab');
  return p;
}
const tabs=['arena','explore','hack','builder','duel','policy'];
async function exercise(width,lang) {
  const p=await open(width,lang);
  const lab=p.locator('.rlArenaLab');
  const el=name=>lab.locator('[data-rl="'+name+'"]');
  const tile=i=>lab.locator('[data-tile="'+i+'"]');
  const pass=p.locator('.k8success');
  const xp=p.locator('.k8head > small');
  const pending=async()=>assert.equal(await pass.count(),0);
  async function layout(){
    const bad=await p.evaluate(()=>{
      const nodes=[...document.querySelectorAll('.rlArenaLab *')].filter(n=>
        n.clientWidth&&n.getClientRects().length&&n.scrollWidth>n.clientWidth+2);
      return [document.documentElement.scrollWidth>innerWidth+1,...nodes.map(n=>n.className)];
    });
    assert.deepEqual(bad,[false],p.url()+' '+JSON.stringify(bad));
    assert.doesNotMatch(await lab.innerText(),/NaN|Infinity|undefined|\|/);
  }
  async function visit(i,selector){
    if(i)await p.goto(url+tabs[i]);
    const picker=p.locator('.k8picker[data-mission="'+i+'"]');
    await picker.waitFor();
    assert.ok((await picker.innerText()).includes(i<4?(i+1)+'/4':(i-3)+'/2'));
    await pending();
    await layout();
    const control=lab.locator(selector).first();
    await control.focus();
    await p.keyboard.press('Tab');
    await p.keyboard.press('Shift+Tab');
    assert.ok(await control.evaluate(n=>{
      const r=n.getBoundingClientRect();
      return n===document.activeElement&&getComputedStyle(n).outlineStyle!=='none'&&r.left>=0&&r.right<=innerWidth;
    }),p.url()+' focus '+selector);
  }
  async function credit(n){
    await pass.waitFor();
    assert.equal(await xp.innerText(),n+' XP');
    await layout();
  }
  const train=el('train'),play=el('play'),checks=el('checkpoints').locator('strong');
  const train20=()=>train.press('Enter');
  await visit(0,'[data-rl=train]');
  assert.match(await el('run').innerText(),/36 (adım|steps)/);
  assert.doesNotMatch(await lab.innerText(),/ε|γ|α|Heatmap|Isı haritası/);
  assert.ok(await play.isDisabled());
  assert.deepEqual(await lab.locator('.rlCell .rlPenalty').allTextContents(),['−30','−30']);
  assert.ok(await lab.locator('.rlPenalty').first().evaluate(n=>n.clientHeight<25));
  await train20();
  assert.equal(await checks.first().innerText(),'9/20');
  await play.press('Enter');
  await pending();
  await lab.locator('summary').first().press('Enter');
  await lab.locator('[data-map="1"]').press('Space');
  assert.equal(await lab.locator('.onTrail,.rlArrow,.chosenTile').count(),0);
  assert.ok(await play.isDisabled());
  await lab.locator('[data-map="0"]').press('Enter');
  if(!lang){
    await lab.locator('.rlDetails input[type=range]').nth(1).press('Home');
    await train20(); await train20();
    await play.press('Space');
    await el('run').getByText(/20 tur daha/).waitFor();
    await pending();
    await train20();
  }else{
    await train20(); await train20();
    assert.deepEqual(await checks.allInnerTexts(),['9/20','19/20']);
  }
  assert.ok(await play.evaluate(n=>n.classList.contains('rlPlay')));
  await play.press('Enter');
  await el('run').getByText(/Bayrağa ulaştı|Reached the flag/).waitFor();
  await credit(50);

  await visit(1,'input[type=range]');
  const a=lab.locator('input').first(), b=lab.locator('input').nth(1);
  const guess=lab.locator('[data-k9-group=rl-explore-guess] button');
  const experiment=el('experiment');
  assert.ok(await experiment.isDisabled());
  await b.press('Home'); await b.press('ArrowRight'); await b.press('ArrowRight');
  await guess.first().press('Space');
  assert.ok(await experiment.isDisabled());
  await b.press('ArrowRight');
  assert.ok(await experiment.isDisabled());
  await guess.first().press('Enter');
  assert.ok(await experiment.isEnabled());
  for(let i=0;i<4;i++)await b.press('ArrowRight');
  await guess.first().press('Enter');
  await experiment.press('Space');
  assert.match(await el('explored').innerText(),/tahmininden farklı|different result/);
  assert.match(await el('explored').innerText(),/Tek deney|One trial/);
  await credit(100);
  for(let i=0;i<3;i++)await a.press('ArrowRight');
  assert.equal(await el('explored').count(),0);
  await guess.last().press('Enter');await experiment.press('Space');
  assert.match(await el('explored').innerText(),/Tahminin tuttu|guess matched/);
  await credit(100);

  await visit(2,'[data-rl=test-star]');
  const star=lab.locator('.rlStar input'),test=el('test-star');
  assert.ok(await star.isDisabled());
  await test.press('Enter');await pending();
  assert.match(await el('trials').innerText(),/0\/120/);
  assert.match(await el('trials').innerText(),/· 5\b/);
  await star.press('ArrowLeft');await test.press('Enter');await pending();
  await star.press('Home');
  assert.match(await lab.innerText(),/önceki denemeye|previous run/);
  await test.press('Space');
  assert.match(await lab.locator('[data-star="0"]').innerText(),/104\/120[\s\S]*20\/20/);
  assert.equal(await lab.locator('[data-star="18"]').count(),1);
  await credit(150);

  await visit(3,'[data-brush="1"]');
  const custom=el('custom'),brush=n=>lab.locator('[data-brush="'+n+'"]').press('Enter');
  for(const i of [0,35]){
    await tile(i).press('Enter');
    assert.match(await el('path').innerText(),/korunuyor|protected/);
  }
  await tile(0).press('ArrowRight');
  assert.ok(await tile(1).evaluate(n=>n===document.activeElement));
  await p.keyboard.press('Enter');
  for(const i of [6,7,8])await tile(i).press('Space');
  await brush(2);await tile(20).press('Enter');
  assert.ok(await custom.isDisabled());
  assert.match(await el('path').innerText(),/Bir duvarı kaldırıp yol aç|Remove a wall/);
  await pending();
  await brush(1);await tile(6).press('Enter');
  assert.ok(await custom.isEnabled());
  await custom.press('Space');
  await credit(200);
  assert.ok(await lab.locator('.onTrail').count()>0);
  await tile(1).press('Enter');
  assert.equal(await lab.locator('.onTrail').count(),0);
  assert.ok(await custom.isDisabled());

  await visit(4,'[data-rl=race]');
  await el('race').press('Enter');
  const pairs=lab.locator('.rlMetric');
  assert.deepEqual(await pairs.locator('strong').allInnerTexts(),['91/100','89/100','1612','1869','67','107']);
  for(const metric of await pairs.all()){
    const [x,y]=await metric.locator('progress').evaluateAll(ns=>ns.map(n=>n.max));
    assert.equal(x,y);
  }
  const quiz=lab.locator('[data-k9-group=rl-duel-quiz] button');
  for(const i of [1,2]){
    await quiz.nth(i).press('Enter');await pending();
    assert.match(await lab.innerText(),/Tekrar dene|Try again/);
  }
  await quiz.first().press('Space');
  await credit(225);

  await visit(5,'input[type=range]');
  const scores=lab.locator('.rlScores'),gamma=lab.locator('input[type=range]');
  await tile(1).press('Enter');await tile(3).press('Enter');
  assert.equal(await scores.getAttribute('data-square'),'1');
  await tile(0).press('Enter');
  assert.equal(await scores.locator('.best').count(),1);
  await lab.locator('[data-dir="0"]').press('Enter');
  await pending();
  await gamma.press('Home');
  assert.equal(await lab.locator('[data-dir][aria-pressed=true]').count(),0);
  assert.deepEqual(await scores.locator('.best b').allInnerTexts(),['-1.110','-1.110']);
  assert.match(await scores.innerText(),/eşit|tied/);
  await lab.locator('[data-dir="3"]').press('Enter');await pending();
  for(const i of [1,2]){
    await lab.locator('[data-dir="'+i+'"]').press('Space');await credit(250);
    assert.match(await lab.innerText(),/Doğru\.|Correct\./);
  }
  await p.reload();await lab.waitFor();await credit(250);
  assert.equal(await p.evaluate(()=>JSON.parse(localStorage.getItem('kodera-studio-3')).users.Test.labs[4].events.filter(e=>e.code==='mission').length),6);
  await p.close();
  console.log('OK',width,lang?'EN':'TR','6 missions, retries, focus, text cues, layout, saved 250 XP');
}
try{
  for(const width of [390,1366])for(const lang of [0,1])await exercise(width,lang);
  const p=await open(390,0,'low');
  const canvas=p.locator('.rl3DStage canvas');
  if(await canvas.count()){
    await canvas.press('ArrowLeft');await canvas.press('0');
    await p.locator('.rlKeys summary').press('Enter');
    await p.locator('.rlKeys [data-tile="0"]').press('ArrowDown');
    await p.keyboard.press('Enter');
    assert.equal(await p.locator('.rlScores').getAttribute('data-square'),'6');
    assert.deepEqual(await p.locator('.rl3DStage .rlPenalty').allTextContents(),['−30','−30']);
    await p.goto(url+'policy');
    await p.locator('.k8picker[data-mission="5"]').waitFor();
    await p.locator('.k9coach button').filter({hasText:'Yerini göster'}).first().press('Enter');
    await p.waitForFunction(()=>document.activeElement.matches('.rlKeys[open] .rlCell'));
    console.log('OK WebGL + keyboard + guide');
  }else assert.equal(await p.locator('.rlCell').count(),36);
  await p.close();
  assert.deepEqual(errors,[]);
}finally{await browser.close()}
