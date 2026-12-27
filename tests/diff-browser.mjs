// Run after npm run build. All requests and learner data stay in an isolated browser.
import { chromium } from 'playwright-core';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';

const chrome = process.env.KODERA_CHROME;
const browser = await chromium.launch(chrome ? {executablePath:chrome} : {channel:'chrome'});
const url = 'http://localhost/index.html#diff/';
const errors = [];
async function open(reduced, width, graphics='flat', lang=0) {
  const p = await browser.newPage({viewport:{width,height:width<600?844:768},
    reducedMotion: reduced ? 'reduce' : 'no-preference'});
  p.setDefaultTimeout(10000);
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
    groups:{'7A':{lab:8,level:1,mission:0}},settings:{lang,graphics6:graphics}});
  await p.goto(url+'denoise');
  await p.waitForSelector('.diffLab');
  return p;
}
const visibleStep=p=>p.locator('.k9steps .isNow').innerText();
const success=p=>p.locator('.k8success').waitFor();
const pending=async p=>assert.equal(await p.locator('.k8success').count(),0);
const images=(p,group)=>p.locator('[data-diff="'+group+'"] .diffProjection').evaluateAll(s=>s.map(n=>n.innerHTML));
const checkWidth=async p=>assert.ok(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1));
const slider=p=>p.locator('.diffLab input[type=range]').first();
const setSlider=(p,n)=>slider(p).evaluate((el,v)=>{
  Object.getOwnPropertyDescriptor(HTMLInputElement.prototype,'value').set.call(el,String(v));
  el.dispatchEvent(new Event('input',{bubbles:true}));
},n);

try {
  for(const reduced of [false,true]){
    const p=await open(reduced,reduced?390:1366);
    const start=p.locator('[data-diff=clean]');
    const obs=p.locator('[data-k9-group=diff-denoise-obs] button');
    assert.equal(await slider(p).inputValue(),'20');
    assert.match(await visibleStep(p),/Gürültüyü temizle/);
    assert.equal(await p.locator('[data-diff=scatter]').count(),0);
    if(!reduced) {
      const controls=p.locator('.k6ctrl summary');
      await controls.click();
      await p.getByRole('button',{name:'Duraklat',exact:true}).click();
      await controls.click();
      await start.click();
      await controls.click();
      await p.getByRole('button',{name:'Tek adım',exact:true}).click();
      await p.waitForFunction(()=>document.querySelector('.diffLab input[type=range]').value==='19');
      await p.getByRole('button',{name:'Animasyonu başa al',exact:true}).click();
      await controls.click();
      assert.equal(await slider(p).inputValue(),'20');
      assert.ok(await start.isEnabled());
    }
    await start.dblclick();
    if(!reduced) {
      assert.ok(await start.isDisabled());
      assert.ok(await slider(p).isDisabled());
      assert.doesNotMatch(await visibleStep(p),/Gürültüyü temizle|bas\./);
    }
    await p.waitForFunction(()=>document.querySelector('.diffLab input[type=range]').value==='10');
    assert.equal(await obs.count(),0);
    assert.equal((await images(p,'noise')).length,3);
    if(reduced){
      assert.match(await visibleStep(p),/0’a geç/);
      await start.click();
    }
    await obs.first().waitFor();
    assert.equal(await slider(p).inputValue(),'0');
    assert.equal(new Set(await images(p,'noise')).size,3);
    await pending(p);
    await obs.nth(1).click();
    await pending(p);
    await obs.first().dblclick();
    await success(p);
    await p.locator('[data-diff=scatter]').click();
    assert.equal(await slider(p).inputValue(),'20');
    assert.equal(await obs.count(),0);
    await setSlider(p,7);
    assert.equal(await slider(p).inputValue(),'7');
    await start.click();
    await obs.first().waitFor();
    await obs.first().click();
    assert.equal(await p.locator('.k8head > small').innerText(),'50 XP');
    await checkWidth(p);
    console.log('OK · denoise, double click, observation, replay and XP · reduced='+reduced);
    if(!reduced){await p.close();continue}

    await p.goto(url+'latent');
    const fixed=await images(p,'blend');
    await setSlider(p,.95);
    assert.equal(await p.locator('.diffChecks .met').count(),1);
    await setSlider(p,.3);
    assert.equal(await p.locator('.diffChecks .met').count(),2);
    const blend=await images(p,'blend');
    assert.equal(fixed[0],blend[0]);assert.equal(fixed[2],blend[2]);assert.notEqual(fixed[1],blend[1]);
    await p.getByRole('button',{name:'Roket ↔ Gezegen'}).click();
    assert.equal(await p.locator('.diffChecks .met').count(),1);
    await setSlider(p,1);
    await pending(p);
    await setSlider(p,.7);
    await success(p);
    await checkWidth(p);
    console.log('OK · exact endpoints, inclusive middle, stable references, pair reset');

    await p.goto(url+'cfg');
    assert.equal(new Set(await images(p,'cfg')).size,3);
    await p.click('[data-cfg="8"]');
    await pending(p);
    await p.click('[data-cfg="3"]');
    await pending(p);
    await p.click('[data-cfg="16"]');
    await pending(p);
    await p.click('[data-cfg="8"]');
    await success(p);
    await checkWidth(p);
    console.log('OK · 3, 8, 16 comparison, explicit unbalanced trial before credit');

    await p.goto(url+'seed');
    const pick=n=>p.click('[data-seed="'+n+'"]');
    for(const n of [303,303,101,303,202,101])await pick(n);
    await pending(p);
    assert.match(await visibleStep(p),/#303/);
    let pair=await images(p,'seed');
    assert.notEqual(pair[0],pair[1]);
    await p.reload();
    await p.waitForSelector('[data-seed]');
    assert.match(await visibleStep(p),/#303/);
    await p.click('.diffOptions summary');
    await p.locator('.diffOptions select').first().selectOption('rocket');
    await p.locator('.diffOptions select').last().selectOption('ice');
    await setSlider(p,16);
    await pick(303);
    await pending(p);
    assert.match(await visibleStep(p),/geri yükle/);
    await p.click('[data-diff=restore]');
    await success(p);
    pair=await images(p,'seed');
    assert.equal(pair.length,2);
    assert.equal(pair[0],pair[1]);
    assert.equal(await slider(p).inputValue(),'8');
    await checkWidth(p);
    console.log('OK · #303 first, early and wrong repeats rejected, reload, settings restore and matching images');

    await p.goto(url+'studio');
    assert.equal(await p.locator('[data-diff=palette]').count(),0);
    assert.equal(await p.locator('[data-diff=generate]').count(),0);
    await p.click('[data-diff=shape] button');
    assert.match(await visibleStep(p),/palet/);
    assert.equal(await p.locator('[data-diff=generate]').count(),0);
    await p.click('[data-diff=palette] button');
    const generate=p.locator('[data-diff=generate]');
    assert.ok(await generate.isEnabled(),'Generate opens as soon as shape and palette are chosen');
    assert.equal(await slider(p).inputValue(),'8');
    assert.equal(await p.locator('[data-cfg="8"]').getAttribute('aria-pressed'),'true');
    assert.match(await p.locator('[data-cfg="3"]').innerText(),/Düşük · 3/);
    assert.match(await p.locator('[data-cfg="8"]').innerText(),/Dengeli · 8/);
    assert.match(await p.locator('[data-cfg="16"]').innerText(),/Yüksek · 16/);
    assert.match(await visibleStep(p),/Bağlılık 8\. İstersen değiştir veya Görselimi üret’e bas\./);
    await p.click('[data-cfg="16"]');
    assert.ok(await generate.isEnabled(),'Low-scoring CFG still allows generating to observe feedback');
    await generate.click();
    await pending(p);
    assert.equal(await p.locator('[data-diff=output] svg').count(),1);
    assert.match(await visibleStep(p),/6–10/);
    await p.click('[data-cfg="8"]');
    assert.equal(await p.locator('[data-diff=output]').count(),0,'Changing setting clears stale output');
    await generate.dblclick();
    await success(p);
    assert.equal(await p.locator('[data-diff=output] svg').count(),1);
    await checkWidth(p);
    console.log('OK · studio order, default 8, retry, stale output clear, image and single credit');

    await p.goto(url+'duel');
    let rockets=await images(p,'duel-pair');
    assert.equal(rockets.length,2);
    assert.equal(rockets[0],rockets[1]);
    await p.locator('[data-diff=duel]').dblclick();
    rockets=await images(p,'duel-pair');
    assert.notEqual(rockets[0],rockets[1]);
    const answers=p.locator('[data-k9-group=diff-duel-quiz] button');
    await answers.last().click();
    await pending(p);
    await answers.first().click();
    await success(p);
    assert.equal(await p.locator('.k8head > small').innerText(),'250 XP');
    await checkWidth(p);
    await p.reload();
    await p.waitForSelector('.diffLab');
    assert.equal(await p.locator('.k8head > small').innerText(),'250 XP');
    console.log('OK · identical start, different results, 6/6 missions and 250 XP after reload');
    await p.close();
  }
  // Studio focused acceptance suite: 1366x768 (animated) & 390x844 (reduced), default 8 path without touching guidance,
  // 3/8/16/intermediate values, Show me focus, keyboard slider, restart-while-busy, reload & tab-return XP deduplication.
  for(const [width,reduced] of [[1366,false],[390,true]]){
    const sp=await open(reduced,width,'flat',0);
    await sp.locator('button.k8picker').click();
    await sp.locator('button.listMission[data-mission="4"]').click();
    await sp.waitForSelector('[data-diff=shape]');
    const xp=sp.locator('.k8head > small');
    const gen=sp.locator('[data-diff=generate]');
    assert.equal(await xp.innerText(),'0 XP');
    // Shape only -> palette missing is clear, generate not open, 0 XP
    await sp.locator('[data-diff=shape] button',{hasText:'Roket'}).click();
    assert.match(await visibleStep(sp),/palet/);
    assert.equal(await gen.count(),0);
    assert.equal(await xp.innerText(),'0 XP');
    // Palette -> Roket + Siber Neon -> ready immediately with default 8 (%94), without touching guidance
    await sp.locator('[data-diff=palette] button',{hasText:'Siber Neon'}).click();
    assert.equal(await slider(sp).inputValue(),'8');
    assert.equal(await sp.locator('[data-cfg="8"]').getAttribute('aria-pressed'),'true');
    assert.ok(await gen.isEnabled());
    assert.equal(await xp.innerText(),'0 XP');
    assert.match(await sp.locator('.diffLab aside').innerText(),/%94/);
    assert.match(await visibleStep(sp),/Bağlılık 8\. İstersen değiştir veya Görselimi üret’e bas\./);
    // CFG term preserved inside details
    await sp.locator('.diffLab details.diffOptions summary').click();
    assert.match(await sp.locator('.diffLab details.diffOptions').innerText(),/CFG 8/);
    await sp.locator('.diffLab details.diffOptions summary').click();
    // Show me focuses generate button directly
    await sp.locator('.k9coach button',{hasText:'Yerini göster'}).first().click();
    await sp.waitForFunction(()=>document.activeElement?.getAttribute('data-diff')==='generate');
    // In animated mode, restarting mid-generation resets cleanly without awarding XP
    if(!reduced){
      await gen.click();
      assert.ok(await gen.isDisabled());
      const controls=sp.locator('.k6ctrl summary');
      await controls.click();
      await sp.getByRole('button',{name:'Animasyonu başa al',exact:true}).click();
      await controls.click();
      assert.ok(await gen.isEnabled());
      assert.equal(await xp.innerText(),'0 XP');
      assert.equal(await sp.locator('[data-diff=output]').count(),0);
    }
    // Generate directly with default 8 (never touched guidance controls)
    await gen.dblclick();
    await success(sp);
    assert.equal(await xp.innerText(),'25 XP');
    const outCap=await sp.locator('[data-diff=output] figcaption').innerText();
    assert.ok(outCap.includes('Roket')&&outCap.includes('Siber Neon')&&outCap.includes('Bağlılık 8')&&outCap.includes('%94'),outCap);
    const debriefTxt=await sp.locator('.k9debrief').innerText();
    assert.ok(debriefTxt.includes('bağlılık 8')&&debriefTxt.includes('%94'),debriefTxt);
    // Try 3, 16, and intermediate slider value via keyboard (e.g. 5 & 7) -> stale output cleared, never auto-resets to 8, XP stays 25
    await sp.click('[data-cfg="3"]');
    assert.equal(await sp.locator('[data-diff=output]').count(),0);
    assert.equal(await slider(sp).inputValue(),'3');
    assert.ok(await gen.isEnabled());
    await slider(sp).focus();
    await sp.keyboard.press('ArrowRight');
    await sp.keyboard.press('ArrowRight');
    assert.equal(await slider(sp).inputValue(),'5');
    await gen.click();
    await sp.locator('[data-diff=output]').waitFor();
    assert.match(await sp.locator('.diffLab aside').innerText(),/6–10/);
    assert.equal(await xp.innerText(),'25 XP');
    // Move to balanced intermediate value 7 and re-generate -> XP stays 25
    await slider(sp).focus();
    await sp.keyboard.press('ArrowRight');
    await sp.keyboard.press('ArrowRight');
    assert.equal(await slider(sp).inputValue(),'7');
    assert.equal(await sp.locator('[data-diff=output]').count(),0);
    await gen.click();
    await sp.locator('[data-diff=output]').waitFor();
    assert.equal(await xp.innerText(),'25 XP');
    // Return from neighbor tab & reload -> XP remains 25 XP, saved debrief persists
    await sp.goto(url+'duel');
    await sp.waitForSelector('[data-diff=duel]');
    await sp.goto(url+'studio');
    await sp.waitForSelector('[data-diff=shape]');
    assert.equal(await xp.innerText(),'25 XP');
    await sp.reload();
    await sp.waitForSelector('[data-diff=shape]');
    assert.equal(await xp.innerText(),'25 XP');
    assert.ok((await sp.locator('.k9debrief').innerText()).includes('%94'));
    await checkWidth(sp);
    await sp.close();
    console.log('OK · studio acceptance path, default 8, restart/keyboard/intermediate/reload & single XP · width='+width);
  }

  const en=await open(true,390,'flat',1);
  for(const tab of ['denoise','latent','cfg','seed','studio','duel']){
    await en.goto(url+tab);
    await en.waitForSelector('.diffLab');
    await checkWidth(en);
    assert.doesNotMatch(await en.locator('.k8work').innerText(),/Gürültüyü|bağlılık|Görselimi|Başlangıç|\|/);
  }
  // Verify EN student-friendly labels in studio
  await en.goto(url+'studio');
  await en.locator('[data-diff=shape] button').first().click();
  await en.locator('[data-diff=palette] button').first().click();
  assert.match(await en.locator('[data-cfg="3"]').innerText(),/Low · 3/);
  assert.match(await en.locator('[data-cfg="8"]').innerText(),/Balanced · 8/);
  assert.match(await en.locator('[data-cfg="16"]').innerText(),/High · 16/);
  assert.doesNotMatch(await en.locator('.k8work').innerText(),/Gürültüyü|bağlılık|Bağlılık|Görselimi|Başlangıç|Düşük|Dengeli|Yüksek|\|/);
  await checkWidth(en);
  await en.close();
  assert.deepEqual(errors,[]);
} finally {await browser.close()}
