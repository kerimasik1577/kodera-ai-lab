// Run after npm run build. All requests and learner data stay in an isolated browser.
import { chromium } from 'playwright-core';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';

const chrome = process.env.KODERA_CHROME;
const browser = await chromium.launch(chrome ? {executablePath:chrome} : {channel:'chrome'});
const url = 'http://localhost/index.html#training';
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
    groups:{'7A':{lab:0,level:1,mission:0}},settings:{lang,motion:false,graphics6:graphics,palette6:width<600}});
  await p.goto(url);
  await p.waitForSelector('.dataRows');
  return p;
}

async function exercise(width,lang){
  const p=await open(width,lang);
  const lab=p.locator('.recycle');
  const read=()=>p.evaluate(()=>JSON.parse(localStorage.getItem('kodera-studio-3')).users.Test.labs[0]);
  const tag=name=>lab.locator('[data-tr="'+name+'"]');
  const step=i=>lab.locator('.workflow button').nth(i).press('Enter');
  const dialog=p.locator('dialog[open]');
  const train=lab.locator('.optionsPanel .trainCall button').last();
  const pause=lab.locator('.optionsPanel .trainCall button').first();
  const progress=p.locator('.k8success');
  const pending=async()=>assert.equal(await progress.count(),0);
  async function layout(){
    const bad=await p.evaluate(()=>{
      const children=[...document.querySelectorAll('.recycle *,dialog[open] *')].filter(el=>
        el.clientWidth&&el.getClientRects().length&&el.scrollWidth>el.clientWidth+3&&
        !['auto','scroll'].includes(getComputedStyle(el).overflowX)&&!el.closest('details:not([open])'));
      return [document.documentElement.scrollWidth>innerWidth+1,...children.map(el=>el.className)];
    });
    assert.deepEqual(bad,[false]);
    assert.doesNotMatch(await lab.innerText(),/NaN|undefined|Infinity|\|/);
  }
  async function focus(control){
    await control.focus();await p.keyboard.press('Tab');await p.keyboard.press('Shift+Tab');
    assert.ok(await control.evaluate(n=>{
      const r=n.getBoundingClientRect();
      return n===document.activeElement&&getComputedStyle(n).outlineStyle!=='none'&&r.left>=0&&r.right<=innerWidth;
    }));
  }
  async function credit(xp){
    await progress.waitFor();
    assert.equal(await p.locator('.k8head > small').innerText(),xp+' XP');
    await layout();
    console.log(width,lang?'EN':'TR',xp,'XP');
  }
  async function mission(i){
    await p.locator('.k8picker').press('Enter');
    await dialog.locator('.listMission').nth(i).press('Enter');
    const picker=p.locator('.k8picker[data-mission="'+i+'"]');
    await picker.waitFor();
    assert.ok((await picker.innerText()).includes(i<4?(i+1)+'/4':(i-3)+'/2'));
    await pending();await layout();
  }
  async function pack(i){
    await lab.locator('.dataRows .segments button').nth(i).press('Enter');
    if(await dialog.count())await dialog.locator('button.accent').press('Enter');
  }
  async function finish(){
    const status=lab.locator('.trainView .tag').filter({hasText:/Tamamlandı|Trained/});
    await status.waitFor();
    const id=Number((await status.innerText()).match(/V(\d+)/)[1]);
    await p.waitForFunction(id=>JSON.parse(localStorage.getItem('kodera-studio-3')).users.Test.labs[0].runs[0]?.id===id,id);
  }
  async function run(){
    await train.press('Enter');await finish();
  }
  // A practice choice is independent of both the desk and the model history.
  const snapshot=await read(),demo=lab.locator('.trIntro');
  assert.ok(await demo.isVisible());await layout();
  assert.equal(await lab.locator('.dataRows select:visible').count(),0);
  assert.doesNotMatch(await lab.innerText(),/Sensör|Sensors|Doğrusal|Linear/);
  await focus(demo.locator('button').first());
  for(const i of [1,0]){
    await demo.locator('button').nth(i).press('Space');
    assert.match(await demo.locator('[role=status]').innerText(),i?/Tekrar bak|Look again/:/Doğru|Correct/);
    await pending();
  }
  await tag('desk').press('Enter');
  assert.equal(await demo.count(),0);
  const after=await read();
  for(const k of ['data','pack','tests','runs','marks','serial','cursor','events'])assert.deepEqual(after[k],snapshot[k],k);
  assert.equal(await lab.locator('.sampleLane').count(),4);
  await step(1);await layout();
  assert.equal(await lab.locator('.optionsPanel input:visible').count(),0);
  await focus(train);await run();await step(2);
  const sort=lab.locator('.beltControls .accent');
  const count=n=>tag('count').filter({hasText:n+'/3'}).waitFor();
  await count(0);
  await sort.press('Enter');await count(1);
  // Revisit the same object twice using the test set switch. No extra credit.
  for(let i=0;i<2;i++){
    await lab.locator('.beltControls .segments button').first().press('Enter');
    await lab.locator('.historyRow button').first().press('Enter');
    await dialog.waitFor();await p.keyboard.press('Escape');
    await count(1);await pending();
  }
  for(const n of [2,3]){
    await sort.press('Enter');await sort.press('Enter');await count(n);
    if(n<3)await pending();
  }
  await credit(50);
  const test=await read();
  assert.equal(new Set(test.tests.map(t=>t.i)).size,3);
  assert.ok(test.tests.every(t=>!test.data.some(([id])=>id===t.i)));

  await mission(1);await pack(1);
  const audit=lab.locator('.dataTip button');
  assert.ok(await audit.isDisabled());
  assert.equal(await lab.locator('.tile:enabled').count(),0);
  await step(1);await run();await pending();
  const before=(await read()).runs[0];
  const errorsInSet=before.data.filter(([id,y])=>id%4!==y);
  assert.equal(before.pack,1);assert.ok(errorsInSet.length>0);
  await step(0);await focus(audit);await audit.press('Enter');
  const wrong=lab.locator('.tile.mistake');
  assert.equal(await wrong.count(),errorsInSet.length);
  const id=Number(await wrong.first().getAttribute('data-id'));
  await wrong.first().press('Enter');
  await dialog.locator('.labelPick button').nth((id%4+2)%4).press('Enter');
  await pending();
  await lab.locator('.checkRow button').press('Enter');
  for(let i=0;i<errorsInSet.length;i++){
    const first=errorsInSet[i];
    await dialog.locator('.labelPick button').nth(first[0]%4).press('Enter');
  }
  await dialog.waitFor({state:'detached'});
  assert.equal(await lab.locator('.trFixed').count(),errorsInSet.length);
  await layout();await step(1);
  assert.match(await tag('audit').innerText(),/120.*561.*680/);
  const epochs=lab.locator('.optionsPanel input[type=range]').first();
  await epochs.press('ArrowRight');
  assert.match(await tag('audit').innerText(),/⚠/);
  await tag('audit').locator('button').first().press('Enter');
  await run();await credit(100);
  const corrected=(await read()).runs;
  assert.deepEqual(corrected[1],before);
  assert.ok(corrected[0].data.every(([id,y])=>id%4===y));
  for(const k of ['epochs','kind','rate','units','source'])assert.equal(corrected[0][k],before[k]);

  await mission(2);await pack(2);await step(1);await run();await step(4);
  // A corrected Noisy run may already be balanced. Select the original noisy data.
  await lab.locator('.compareList button[aria-label="A · V'+before.id+'"]').press('Enter');
  assert.ok(await tag('warning').isVisible());
  await tag('compare').press('Enter');await pending();
  await step(0);await pack(0);await step(1);await run();await step(4);
  const pair=(await read()).runs.slice(0,2).reverse();
  const rows=tag('comparison').locator('tbody tr');
  assert.equal(await rows.count(),5);
  for(const [j,r] of pair.entries()){
    for(const [i,line] of r.test.cm.entries()){
      const cell=rows.nth(i+1).locator('td').nth(j);
      assert.equal(await cell.innerText(),line[i]+'/'+line.reduce((a,b)=>a+b,0));
    }
  }
  await focus(tag('compare'));await tag('compare').press('Enter');await credit(150);

  await mission(3);
  const label=lab.locator('.handPanel .labelPick button');
  const boxes=lab.locator('.trMaterials [data-filled=true]');
  await focus(label.first());await label.nth(1).press('Enter');
  assert.equal(await boxes.count(),0);
  await lab.locator('.lastAdd button').press('Enter');
  for(let i=0;i<4;i++){
    await label.nth(i).press('Enter');assert.equal(await boxes.count(),i+1);
  }
  await step(1);await run();await pending();await step(3);
  assert.ok(await lab.locator('.confusionTable button:disabled').count()>0);
  for(const right of [false,true]){
    const cell=lab.locator('.confusionTable button.'+(right?'good':'bad')+':enabled').first();
    const desc=await cell.getAttribute('aria-label');
    await cell.press('Enter');await dialog.waitFor();
    const line=await dialog.locator('.trCell').innerText();
    assert.ok(desc.startsWith(line));
    assert.match(line,right?/✓ Doğru|✓ Correct/:/Hata\.|Error\./);
    await layout();await p.keyboard.press('Escape');
  }
  await credit(200);

  await mission(4);
  const inputs=lab.locator('.trViews [data-object]');
  for(let i=0;i<2;i++){
    assert.equal(await inputs.first().getAttribute('data-object'),await inputs.last().getAttribute('data-object'));
    assert.equal(await inputs.locator('.pixelGrid i').count(),20);
    await lab.locator('.trInputs button').press('Enter');
  }
  const source=lab.locator('.optionsPanel .segments').first().locator('button');
  await focus(source.nth(1));await source.nth(1).press('Enter');await run();
  await source.first().press('Enter');await epochs.press('ArrowRight');await run();await step(4);
  await tag('warning').waitFor();await tag('compare').press('Enter');await pending();await layout();
  await step(1);await epochs.press('ArrowLeft');await run();await step(4);
  const versions=(await read()).runs;
  await lab.locator('.compareList button[aria-label="A · V'+versions[2].id+'"]').press('Enter');
  await lab.locator('.compareList button[aria-label="B · V'+versions[0].id+'"]').press('Enter');
  assert.equal(await tag('warning').count(),0);
  await tag('compare').press('Space');await credit(225);

  await mission(5);
  const round=()=>lab.locator('.trainView .line b').first().innerText();
  for(const inspect of [false,true]){
    await train.press('Enter');
    await lab.locator('.trainView .line b').first().filter({hasText:/[1-9]\d*\//}).waitFor();
    await pause.press('Enter');
    const stopped=await round();
    await tag('links').waitFor();
    assert.ok(await lab.locator('.weightLink[data-paused=true]').count()>0);
    if(inspect){
      await focus(tag('links'));
      await tag('links').selectOption({index:2});
      assert.match(await lab.locator('.weightDetail').innerText(),/Bu bağlantının etkisi|effect of this link/);
      assert.equal(await lab.locator('.weightLink[data-selected=true]').count(),1);
      await layout();
    }
    assert.equal(await round(),stopped);
    await pause.press('Space');
    assert.ok(Number((await round()).match(/\d+/)[0])>=Number(stopped.match(/\d+/)[0]));
    await finish();
    if(!inspect)await pending();
  }
  await credit(250);await p.reload();await p.locator('.recycle').waitFor();await credit(250);
  const end=await read();
  assert.equal(end.events.filter(e=>e.code==='mission').length,6);
  await p.close();
}

async function exerciseIntroAndPersistence(width){
  // Acceptance Test 1a: delayed cards + Show me while loading -> stable highlight once cards open,
  // plus skip path landing on real desk at 0/3 & 0 XP and persisting across reload.
  {
    const p=await browser.newPage({viewport:{width,height:width<600?844:768},reducedMotion:'reduce'});
    p.setDefaultTimeout(15000);
    p.on('pageerror',e=>errors.push(String(e)));
    let release;
    const gate=new Promise(r=>{release=r});
    await p.route('**/*',async route=>{
      const {origin,pathname}=new URL(route.request().url());
      if(origin!=='http://localhost'||!/^\/(index\.html|samples\/[\w.-]+)$/.test(pathname))return route.abort();
      if(pathname==='/samples/learning.js')await gate;
      const contentType={html:'text/html',js:'application/javascript',webp:'image/webp'}[pathname.split('.').pop()];
      await route.fulfill({body:await readFile(new URL('..'+pathname,import.meta.url)),contentType});
    });
    await p.addInitScript(profile=>{
      if(!localStorage.getItem('kodera-studio-3'))localStorage.setItem('kodera-studio-3',JSON.stringify(profile));
    },{version:3,who:'Skipper',users:{Skipper:{group:'7A',labs:Array.from({length:12},()=>({}))}},
      groups:{'7A':{lab:0,level:1,mission:0}},settings:{lang:0,motion:false,graphics6:'flat',reduce6:true}});
    await p.goto(url);
    await p.locator('.k9coach').waitFor();
    await p.locator('.emptyState').waitFor();
    const loadingText=await p.locator('.k9coach').innerText();
    assert.ok(loadingText.includes('Plastik ve metal örneklerine bak. Yeni şişeyi hangi kutuya koyarsın?'));
    assert.ok(!loadingText.includes('2/5'));
    await p.locator('.k9coach .k9buttons button',{hasText:'Yerini göster'}).click();
    assert.equal(await p.locator('.k8stage [data-k9-focus]').count(),0,'No hidden control targeted while loading');
    release();
    await p.locator('.trIntro').waitFor();
    await p.locator('.k8stage [data-k9-group="tr-intro"][data-k9-focus="true"]').waitFor();
    assert.equal(await p.locator('.trIntro button[aria-pressed="true"]').count(),0,'Show me never selects correct bin');
    await p.locator('[data-tr="skip"]').press('Enter');
    await p.locator('.trIntro').waitFor({state:'detached'});
    assert.equal(await p.locator('.k8head > small').innerText(),'0 XP');
    assert.ok((await p.locator('[data-tr="count"]').innerText()).includes('0/3'));
    assert.ok((await p.locator('.k9coach').innerText()).includes('Dört malzemenin örneklerine bak. Hazır olduğunda Modeli eğit’i aç.'));
    await p.reload();
    await p.locator('.dataRows').waitFor();
    assert.equal(await p.locator('.trIntro').count(),0,'Skip preference persists across reload');
    assert.equal(await p.locator('.k8head > small').innerText(),'0 XP');
    await p.close();
  }

  // Acceptance Test 1b + 2 + 3: direct correct path, wrong->retry->correct path, 3x same item != 3/3,
  // separate model tests never merge, mission switch + reload + replay preserve model/1-of-3/edited pack/paused training,
  // and second completion awards no extra XP.
  {
    const p=await open(width,0);
    const lab=p.locator('.recycle');
    const read=()=>p.evaluate(()=>JSON.parse(localStorage.getItem('kodera-studio-3')).users.Test.labs[0]);
    const demo=lab.locator('.trIntro');
    await demo.waitFor();
    // Wrong answer -> rationale + retry button -> correct answer -> continue
    await demo.locator('button').nth(1).press('Space');
    assert.match(await demo.locator('[role=status]').innerText(),/Tekrar bak/);
    assert.ok(await demo.locator('[data-tr="retry"]').isVisible());
    await demo.locator('[data-tr="retry"]').press('Enter');
    assert.equal(await demo.locator('button[aria-pressed="true"]').count(),0);
    await demo.locator('button').nth(0).press('Space');
    assert.match(await demo.locator('[role=status]').innerText(),/Doğru/);
    await demo.locator('[data-tr="desk"]').press('Enter');
    await demo.waitFor({state:'detached'});
    assert.equal(await p.locator('.k8head > small').innerText(),'0 XP');
    assert.ok((await lab.locator('[data-tr="count"]').innerText()).includes('0/3'));

    // Train an imbalanced run first (V1) and test 2 objects on it -> must NOT merge with balanced model V2!
    await lab.locator('.dataRows .segments button').nth(2).press('Enter');
    assert.ok((await p.locator('.k9coach').innerText()).includes('Dengeli'));
    await lab.locator('.workflow button').nth(1).press('Enter');
    await lab.locator('[data-tr="start"]').press('Enter');
    await lab.locator('.trainView .tag').filter({hasText:/V1/}).waitFor();
    await lab.locator('.workflow button').nth(2).press('Enter');
    const sort=lab.locator('.beltControls .accent');
    await sort.press('Enter');
    await lab.locator('.historyRow button').first().waitFor();
    await sort.press('Enter');await sort.press('Enter');
    await p.waitForFunction(()=>JSON.parse(localStorage.getItem('kodera-studio-3')).users.Test.labs[0].tests.length>=2);
    assert.ok((await lab.locator('[data-tr="count"]').innerText()).includes('0/3'),'Imbalanced tests do not count for M0');

    // Switch back to Balanced pack, pause mid-training, open & close replay -> paused training preserved!
    await lab.locator('.workflow button').nth(0).press('Enter');
    await lab.locator('.dataRows .segments button').nth(0).press('Enter');
    await lab.locator('.workflow button').nth(1).press('Enter');
    await lab.locator('[data-tr="start"]').press('Enter');
    await lab.locator('.trainView .line b').first().filter({hasText:/[1-9]\d*\//}).waitFor();
    await lab.locator('.optionsPanel .trainCall button').first().press('Enter');
    const pausedRound=await lab.locator('.trainView .line b').first().innerText();
    await lab.locator('[data-tr="replay"]').press('Enter');
    await demo.waitFor();
    await demo.locator('button').nth(0).press('Space');
    await demo.locator('[data-tr="desk"]').press('Enter');
    await demo.waitFor({state:'detached'});
    assert.equal(await lab.locator('.trainView .line b').first().innerText(),pausedRound,'Replay preserves paused training');
    await lab.locator('.optionsPanel .trainCall button').first().press('Enter');
    await lab.locator('.trainView .tag').filter({hasText:/V2/}).waitFor();

    // Test belt on V2: counter starts at 0/3 (NOT 2/3 from V1!)
    await lab.locator('.workflow button').nth(2).press('Enter');
    await lab.locator('[data-tr="count"]').filter({hasText:'0/3'}).waitFor();
    await sort.press('Enter');
    await lab.locator('[data-tr="count"]').filter({hasText:'1/3'}).waitFor();
    await p.waitForFunction(()=>JSON.parse(localStorage.getItem('kodera-studio-3')).users.Test.labs[0].tests.some(t=>t.v===2));

    // Revisit the same object twice via test-set toggle -> still 1/3, not 3/3!
    for(let k=0;k<2;k++){
      await lab.locator('.beltControls .segments button').nth(1).press('Enter');
      await lab.locator('.beltControls .segments button').nth(0).press('Enter');
      await lab.locator('.historyRow button').first().press('Enter');
      await p.locator('dialog[open]').waitFor();
      await p.keyboard.press('Escape');
      await lab.locator('[data-tr="count"]').filter({hasText:'1/3'}).waitFor();
    }
    assert.equal(await p.locator('.k8success').count(),0,'Revisiting same item never earns completion');

    // Acceptance Test 3: switch mission -> return -> reload -> replay open/close preserves model V2, 1/3 & edited desk!
    const beforeNav=await read();
    await p.locator('.k8picker').press('Enter');
    await p.locator('dialog[open] .listMission').nth(1).press('Enter');
    await p.locator('.k8picker[data-mission="1"]').waitFor();
    await p.locator('.k8picker').press('Enter');
    await p.locator('dialog[open] .listMission').nth(0).press('Enter');
    await p.locator('.k8picker[data-mission="0"]').waitFor();
    await p.reload();
    await p.locator('.dataRows').waitFor();
    assert.equal(await demo.count(),0,'Reload keeps intro closed');
    await lab.locator('[data-tr="count"]').filter({hasText:'1/3'}).waitFor();
    // Edit a desk item (manual add), then open & close replay -> edited desk + runs + tests all stay intact!
    await lab.locator('.handPanel .labelPick button').first().press('Enter');
    await p.waitForFunction(len=>JSON.parse(localStorage.getItem('kodera-studio-3')).users.Test.labs[0].data.length===len,beforeNav.data.length+1);
    const beforeReplay=await read();
    await lab.locator('[data-tr="replay"]').press('Enter');
    await demo.waitFor();
    await demo.locator('button').nth(1).press('Space');
    await demo.locator('[data-tr="desk"]').press('Enter');
    await demo.waitFor({state:'detached'});
    const afterReplay=await read();
    assert.deepEqual(afterReplay.data,beforeReplay.data,'Replay preserves edited desk');
    assert.equal(afterReplay.selected,beforeNav.selected,'Replay preserves selected model');
    assert.deepEqual(afterReplay.tests,beforeNav.tests,'Replay preserves tests');
    assert.deepEqual(afterReplay.runs,beforeNav.runs,'Replay preserves runs');

    // Finish 2 more distinct items on V2 -> earns 50 XP once; extra item awards no duplicate XP!
    await lab.locator('.workflow button').nth(2).press('Enter');
    await lab.locator('[data-tr="count"]').filter({hasText:'1/3'}).waitFor();
    for(const n of [2,3]){
      await sort.press('Enter');await sort.press('Enter');
      await lab.locator('[data-tr="count"]').filter({hasText:n+'/3'}).waitFor();
    }
    await p.locator('.k8success').waitFor();
    assert.equal(await p.locator('.k8head > small').innerText(),'50 XP');
    await sort.press('Enter');await sort.press('Enter');
    await p.waitForTimeout(250);
    assert.equal(await p.locator('.k8head > small').innerText(),'50 XP','No duplicate XP on extra test');
    await p.close();
  }
}
try{
  for(const width of [390,1366])await exerciseIntroAndPersistence(width);
  for(const width of [390,1366])for(const lang of [0,1])await exercise(width,lang);
  assert.deepEqual(errors,[]);
}finally{if(errors.length)console.log(errors);await browser.close()}
