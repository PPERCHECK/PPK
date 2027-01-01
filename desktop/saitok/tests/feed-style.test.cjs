const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs/promises');
const path = require('node:path');
const {chromium} = require('playwright');

// Original, silent fixture. All requests intercepted; no real TikTok page or media is fetched.
const fixture = `<!doctype html><html data-theme="dark"><head><style>
html,body,main {background:#151515;color:#efefef;font-weight:600}
h1,p {font-weight:700}
button,form p {font-weight:600}
[role=dialog] p {font-weight:650}
main {padding:24px}
</style></head>
<body><main><h1 data-e2e="user-title">Local test profile</h1><p id="desc">Original description</p>
<button id="follow">Follow</button><video muted aria-label="Silent fixture" controls></video>
<form><p id="formText">Sign in</p><input name="name"></form>
<section role="dialog"><p id="dialogText">Dialog text</p></section></main></body></html>`;

test('reversible style only on public dark routes, no auth, no external content',async()=>{
  const on=await fs.readFile(path.join(__dirname,'../src-tauri/src/feed_style_enable.js'),'utf8');
  const off=await fs.readFile(path.join(__dirname,'../src-tauri/src/feed_style_disable.js'),'utf8');
  const browser=await chromium.launch({executablePath:process.env.CHROMIUM_PATH||undefined,headless:true,args:['--no-sandbox','--disable-dev-shm-usage']});
  try{
    const page=await browser.newPage();
    await page.route('**/*',route=>route.fulfill({contentType:'text/html',body:fixture}));
    const original={body:'rgb(21, 21, 21)',main:'rgb(21, 21, 21)',title:'700',desc:'700',form:'600',dialog:'650',button:'600',video:true};
    const styles=()=>page.evaluate(()=>({
      body:getComputedStyle(document.body).backgroundColor,main:getComputedStyle(document.querySelector('main')).backgroundColor,
      title:getComputedStyle(document.querySelector('h1')).fontWeight,desc:getComputedStyle(document.querySelector('#desc')).fontWeight,
      form:getComputedStyle(document.querySelector('#formText')).fontWeight,dialog:getComputedStyle(document.querySelector('#dialogText')).fontWeight,
      button:getComputedStyle(document.querySelector('#follow')).fontWeight,video:document.querySelector('video').controls
    }));
    const oled={...original,body:'rgb(0, 0, 0)',main:'rgb(0, 0, 0)',title:'400',desc:'400'};
    await page.goto('https://www.tiktok.com/foryou');
    assert.deepEqual(await styles(),original);
    await page.evaluate(on);
    assert.deepEqual(await styles(),oled);
    await page.evaluate(on); // idempotent
    assert.deepEqual(await styles(),oled);
    await page.evaluate(()=>history.pushState({},'', '/@fixture'));
    assert.deepEqual(await styles(),oled);
    await page.evaluate(()=>history.pushState({},'', '/login'));
    assert.deepEqual(await styles(),original);
    await page.evaluate(()=>history.pushState({},'', '/setting'));
    assert.deepEqual(await styles(),original);
    await page.evaluate(()=>history.pushState({},'', '/@fixture/video/123'));
    assert.deepEqual(await styles(),oled);
    await page.evaluate(()=>document.documentElement.dataset.theme='light');
    assert.deepEqual(await styles(),original);
    await page.evaluate(()=>document.documentElement.dataset.theme='dark');
    assert.deepEqual(await styles(),oled);
    await page.evaluate(off);
    assert.deepEqual(await styles(),original);
    await page.evaluate(()=>history.pushState({},'', '/foryou'));
    assert.deepEqual(await styles(),original);
    await page.goto('https://www.tiktok.com/login');
    await page.evaluate(on);
    assert.deepEqual(await styles(),original);
    await page.goto('https://www.tiktok.com.evil.example/foryou');
    await page.evaluate(on);
    assert.deepEqual(await styles(),original);
  }finally{await browser.close()}
});
