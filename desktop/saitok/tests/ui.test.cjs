const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs/promises');
const http = require('node:http');
const path = require('node:path');
const { chromium } = require('playwright');

test('packaged shell: UI interactions, local bookmark and responsive toolbar',async()=>{
  const mime={'.html':'text/html','.js':'text/javascript','.css':'text/css','.webp':'image/webp','.woff2':'font/woff2'};
  const root=path.resolve(__dirname,'../ui');
  const server=http.createServer(async(req,res)=>{
    const dest=path.resolve(root,'.'+new URL(req.url,'http://127.0.0.1').pathname.replace(/^\/$/,'/index.html'));
    if(!dest.startsWith(root+path.sep)){res.writeHead(403).end();return}
    try{res.writeHead(200,{'Content-Type':mime[path.extname(dest)]||'application/octet-stream'}).end(await fs.readFile(dest))}catch{res.writeHead(404).end()}
  });
  await new Promise(resolve=>server.listen(0,'127.0.0.1',resolve));
  let browser;
  try{
    browser=await chromium.launch({executablePath:process.env.CHROMIUM_PATH||undefined,headless:true,args:['--no-sandbox','--disable-dev-shm-usage']});
    const page=await browser.newPage({viewport:{width:1040,height:126},locale:'ru-RU'});
    const errors=[];
    page.on('pageerror', e=>errors.push(e.message));
    page.on('response', r=>{if(r.status()>=400)errors.push(r.url())});
    await page.addInitScript(()=>{
      window.calls=[];
      window.__TAURI__={core:{invoke:async(name,args)=>{window.calls.push({name,args});return name==='current_url'?'https://www.tiktok.com/@demo/video/123':null}}};
    });
    await page.goto('http://127.0.0.1:'+server.address().port);
    assert.equal(await page.locator('html').getAttribute('data-theme'),'oled');
    const palette=await page.evaluate(()=>({body:getComputedStyle(document.body).backgroundColor,weight:getComputedStyle(document.body).fontWeight,header:getComputedStyle(document.querySelector('header')).fontWeight}));
    assert.deepEqual(palette,{body:'rgb(0, 0, 0)',weight:'400',header:'400'});
    await page.locator('#account').click();
    assert.deepEqual(await page.evaluate(()=>window.calls.at(-1)),{name:'navigate',args:{input:'https://www.tiktok.com/login'}});
    assert.equal(await page.locator('#account').getAttribute('aria-label'),'Открыть официальный вход TikTok');
    assert.equal(await page.locator('#saitStyle').getAttribute('aria-pressed'),'false');
    await page.locator('#saitStyle').click();
    assert.deepEqual(await page.evaluate(()=>window.calls.at(-1)),{name:'set_feed_style',args:{enabled:true}});
    assert.equal(await page.locator('#saitStyle').getAttribute('aria-pressed'),'true');
    await page.locator('#query').fill('игры & cats');
    await page.locator('#search button').click();
    assert.deepEqual(await page.evaluate(()=>window.calls.at(-1)),{name:'navigate',args:{input:'игры & cats'}});
    await page.locator('#save').click();
    assert.equal(await page.locator('#bookmarks').inputValue(),'https://www.tiktok.com/@demo/video/123');
    await page.reload();
    assert.equal(await page.locator('#bookmarks option').count(),2);
    assert.equal(await page.locator('#saitStyle').getAttribute('aria-pressed'),'true');
    await page.locator('#saitStyle').click();
    assert.deepEqual(await page.evaluate(()=>window.calls.at(-1)),{name:'set_feed_style',args:{enabled:false}});
    assert.equal(await page.locator('#saitStyle').getAttribute('aria-pressed'),'false');
    await page.locator('#bookmarks').selectOption('https://www.tiktok.com/@demo/video/123');
    await page.locator('#remove').click();
    assert.equal(await page.locator('#bookmarks option').count(),1);
    await page.locator('#theme').click();
    assert.equal(await page.locator('html').getAttribute('data-theme'),'light');
    await page.locator('#language').selectOption('en');
    assert.equal(await page.locator('#home span').textContent(),'Feed');
    assert.equal(await page.locator('#account').getAttribute('aria-label'),'Open official TikTok login');
    await page.locator('#theme').click();
    assert.equal(await page.locator('html').getAttribute('data-theme'),'oled');
    await page.reload();
    assert.equal(await page.locator('html').getAttribute('data-theme'),'oled');
    await page.locator('#compact').click();
    await page.locator('#pin').click();
    assert.equal(await page.locator('#compact').getAttribute('aria-pressed'),'true');
    assert.equal(await page.locator('#pin').getAttribute('aria-pressed'),'true');
    await page.locator('#zoom').selectOption('1.25');
    assert.deepEqual(await page.evaluate(()=>window.calls.at(-1)),{name:'zoom',args:{scale:1.25}});
    for(const width of [470,720,900,1040]){
      await page.setViewportSize({width,height:126});
      assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),true);
      for(const id of ['home','reload','compact','pin','theme','browser','account','query','save','zoom','language','bookmarks','saitStyle']){
        const box=await page.locator('#'+id).boundingBox();
        assert.ok(box.x>=0&&box.x+box.width<=width&&box.y+box.height<=126,id+' outside viewport');
      }
    }
    assert.deepEqual(errors,[]);
  }finally{if(browser)await browser.close();await new Promise(resolve=>server.close(resolve))}
});
