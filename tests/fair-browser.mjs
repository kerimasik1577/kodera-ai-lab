// Run after npm run build. All requests and learner data stay in an isolated browser.
import { chromium } from 'playwright-core';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';

const chrome = process.env.KODERA_CHROME;
const browser = await chromium.launch(chrome ? {executablePath:chrome} : {channel:'chrome'});
const url = 'http://localhost/index.html#fair/';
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
    groups:{'7A':{lab:10,level:1,mission:0}},settings:{lang,graphics6:graphics,palette6:width<600}});
  await p.goto(url+'bias');
  await p.waitForSelector('.fairLab');
  return p;
}
const tabs=['bias','vision','proxy','privacy','human','duel'];
async function exercise(width,lang) {
  const p=await open(width,lang);
  const lab=p.locator('.fairLab');
  const slider=lab.locator('input[type=range]');
  const pass=p.locator('.k8success');
  const xp=p.locator('.k8head > small');
  const equation=lab.locator('.fairEquation');
  const pending=async()=>assert.equal(await pass.count(),0);
  const layout=async()=>{
    const bad=await p.evaluate(()=>{
      const list=[...document.querySelectorAll('.fairLab *')].filter(n=>n.clientWidth&&n.getClientRects().length&&n.scrollWidth>n.clientWidth+2);
      return [document.documentElement.scrollWidth>innerWidth+1,...list.map(n=>n.className)];
    });
    assert.deepEqual(bad,[false],p.url()+' '+JSON.stringify(bad));
    assert.doesNotMatch(await lab.innerText(),/NaN|Infinity|undefined|\|/);
  };
  async function focus(selector){
    const show=p.locator('.k9coach button').filter({hasText:lang?'Show me':'Yerini göster'}).first();
    await show.press('Enter');
    await p.waitForFunction(s=>document.activeElement.matches(s),selector);
    await p.keyboard.press('Tab');
    await p.keyboard.press('Shift+Tab');
    assert.ok(await p.evaluate(s=>{
      const n=document.activeElement,r=n.getBoundingClientRect();
      return n.matches(s)&&getComputedStyle(n).outlineStyle!=='none'&&r.left>=0&&r.right<=innerWidth;
    },selector),selector);
  }
  async function visit(i,selector){
    if(i)await p.goto(url+tabs[i]);
    const picker=p.locator('.k8picker[data-mission="'+i+'"]');
    await picker.waitFor();
    assert.ok((await picker.innerText()).includes(i<4?(i+1)+'/4':(i-3)+'/2'));
    await pending();
    await layout();
    assert.equal(await lab.locator('.fairScale[open]').count(),0);
    await focus(selector);
  }
  async function credit(n){
    await pass.waitFor();
    assert.equal(await xp.innerText(),n+' XP');
    await layout();
  }
  async function change(n){
    await slider.evaluate((el,v)=>{
      Object.getOwnPropertyDescriptor(HTMLInputElement.prototype,'value').set.call(el,String(v));
      el.dispatchEvent(new Event('input',{bubbles:true}));
    },n);
    assert.equal(await slider.inputValue(),String(n));
  }
  await visit(0,'.fairLab input[type=range]');
  assert.doesNotMatch(await p.locator('.k8work').innerText(),/Δ|\b(?:yp|pp)\b/);
  assert.match(await equation.innerText(),/92 − 46 = 46/);
  assert.deepEqual(await lab.locator('.fairHundred').evaluateAll(rows=>rows.map(r=>[r.childElementCount,r.querySelectorAll('[data-filled=true]').length])),[[100,92],[100,46]]);
  const practice=lab.locator('.fairPractice');
  await practice.locator('summary').press('Enter');
  await p.keyboard.press('Tab');
  const guess=practice.locator('input');
  assert.ok(await guess.evaluate(el=>document.activeElement===el));
  for(const v of [47,46]){
    await guess.fill(String(v));
    await guess.press('Enter');
    assert.match(await practice.locator('[role=status]').innerText(),v===46?/Doğru|Correct/:/Tekrar|Try again/);
    await pending();
  }
  await change(44);
  await pending();
  await slider.press('ArrowRight');
  assert.match(await equation.innerText(),/92 − 86 = 6/);
  await credit(50);
  await slider.press('End');
  assert.match(await equation.innerText(),/92 − 92 = 0/);
  await lab.locator('.fairScale summary').press('Enter');
  await lab.locator('.k6map').waitFor();
  await layout();
  await lab.locator('.fairScale summary').press('Enter');

  await visit(1,'.fairLab input[type=range]');
  assert.equal(await slider.inputValue(),'8');
  assert.match(await equation.innerText(),/95 − 55 = 40/);
  await change(45);
  assert.match(await equation.innerText(),/95 − 89 = 6/);
  await pending();
  await slider.press('ArrowRight');
  assert.match(await equation.innerText(),/95 − 55 = 40[\s\S]*95 − 90 = 5/);
  await credit(100);

  await visit(2,'input[data-fair=neighbourhood]');
  const toggle=key=>lab.locator('[data-fair='+key+']').press('Space');
  await toggle('neighbourhood');
  assert.match(await equation.innerText(),/90 − 64 = 26/);
  await focus('input[data-fair=busMinutes]');
  await toggle('grade');
  await toggle('busMinutes');
  await pending();
  await focus('input[data-fair=grade]');
  await toggle('project');
  assert.match(await equation.innerText(),/50 − 50 = 0/);
  await pending();
  await toggle('grade');
  await pending();
  await toggle('project');
  await credit(150);

  await visit(3,'[data-fair=tc] button:first-child');
  assert.equal(await lab.locator('input,textarea').count(),0);
  const cards=lab.locator('fieldset');
  assert.equal(await cards.count(),6);
  for(let i=0;i<6;i++){
    const c=cards.nth(i),correct=i<3?0:1;
    assert.match(await c.innerText(),lang?/Purpose/:/Amaç/);
    const status=c.locator('[role=status]');
    await c.locator('button').nth(1-correct).press('Enter');
    assert.match(await status.innerText(),/Tekrar dene|Try again/);
    await pending();
    await c.locator('button').nth(correct).press('Space');
    assert.match(await status.innerText(),/Doğru|Correct/);
    assert.ok((await status.innerText()).length>35);
    if(i<5)await pending();
  }
  await credit(200);

  await visit(4,'.fairLab input[type=range]');
  await change(19);
  await pending();
  await change(36);
  await pending();
  await slider.press('ArrowLeft');
  assert.match(await lab.innerText(),/%49|49%/);
  await credit(225);
  await change(20);
  assert.deepEqual(await lab.locator('.rlStatCard strong').allInnerTexts(),lang?['10%','28%']:['%10','%28']);

  await visit(5,'button[data-fair=compare]');
  const answers=lab.locator('[data-k9-group=fair-duel-quiz] button');
  assert.equal(await answers.count(),0);
  await p.keyboard.press('Enter');
  await answers.first().waitFor();
  await pending();
  assert.deepEqual(await lab.locator('.fairCompare progress').evaluateAll(nodes=>nodes.map(n=>[n.value,n.max])),[[38,100],[2,100]]);
  await focus('[data-k9-group=fair-duel-quiz] button:first-child');
  for(const i of [1,2]){
    await answers.nth(i).press('Enter');
    await pending();
    assert.match(await lab.innerText(),/Tekrar dene|Try again/);
  }
  await answers.first().press('Space');
  await credit(250);
  await p.reload();
  await lab.waitFor();
  await credit(250);
  assert.equal(await p.evaluate(()=>JSON.parse(localStorage.getItem('kodera-studio-3')).users.Test.labs[10].events.filter(e=>e.code==='mission').length),6);
  await p.close();
  console.log('OK',width,lang?'EN':'TR','6 missions, focus, text cues, retries, layout, saved 250 XP');
}
try {
  for(const width of [390,1366])for(const lang of [0,1])await exercise(width,lang);
  // The optional camera must never cover the rate labels on a narrow stage.
  const p=await open(390,0,'low');
  await p.locator('.fairScale summary').press('Enter');
  await p.locator('.fairScale canvas,.fairScale .k6map').first().waitFor();
  if(await p.locator('.fairScale canvas').count()){
    const canvas=p.locator('.fairScale canvas');
    await canvas.press('ArrowLeft');
    await canvas.press('0');
    const scene=await canvas.boundingBox(), tools=await p.locator('.fairTools').boundingBox();
    assert.ok(tools.y>=scene.y+scene.height);
    assert.equal(await p.locator('.fairTools button').count(),8);
    await p.locator('.fairTools .nnHudBtn').first().press('Space');
    assert.equal(await p.locator('.fairTools .nnHudBtn').first().getAttribute('aria-pressed'),'false');
  }
  await p.close();
  assert.deepEqual(errors,[]);
} finally {
  await browser.close();
}
