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
} finally {
  await browser.close();
}
