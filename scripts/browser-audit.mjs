import assert from 'node:assert/strict';
import { mkdir } from 'node:fs/promises';
import { pathToFileURL } from 'node:url';
const { chromium } = await import(pathToFileURL(process.env.QUALITY_TOOLS + '/node_modules/playwright/index.mjs').href);
const base = 'http://127.0.0.1:4173';
const xml = await (await fetch(base + '/sitemap.xml')).text();
const routes = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map(m => new URL(m[1]).pathname);
assert.ok(routes.length >= 18);
const browser = await chromium.launch({args:['--no-sandbox']});
try {
  await mkdir('/tmp/portfolio-screenshots',{recursive:true});
  for (const [name,width,height] of [['mobile',390,844],['desktop',1440,900],['tv',1920,1080]]) {
    for (const colorScheme of ['light','dark']) {
      const context = await browser.newContext({viewport:{width,height},colorScheme,hasTouch:name==='mobile',isMobile:name==='mobile',serviceWorkers:'block',reducedMotion:'reduce'});
      const page = await context.newPage();
      const errors = [];
      page.on('pageerror', e => errors.push(e.message));
      for (const route of routes) {
        const response = await page.goto(base+route,{waitUntil:'networkidle'});
        assert.equal(response.status(),200,route);
        await page.evaluate(() => document.fonts.ready);
        const overflow = await page.evaluate(() => document.documentElement.scrollWidth > innerWidth+1);
        assert.equal(overflow,false,name+' '+colorScheme+' '+route);
        assert.equal(await page.locator('h1').count(),1,route);
        if (['/','/aplicaciones/','/aplicaciones/vireoflux-tv/','/guias/'].includes(route)) {
          await page.screenshot({path:'/tmp/portfolio-screenshots/'+name+'-'+colorScheme+'-'+(route.replaceAll('/','-')||'home')+'.png',fullPage:true});
        }
      }
      await page.goto(base+'/',{waitUntil:'networkidle'});
      for (let i=0;i<6;i++) await page.keyboard.press('Tab');
      assert.ok(await page.evaluate(()=>document.activeElement && document.activeElement!==document.body));
      assert.deepEqual(errors,[],name+' '+colorScheme);
      await context.close();
      console.log(JSON.stringify({profile:name,colorScheme,routes:routes.length,overflow:false,errors:0}));
    }
  }
} finally { await browser.close(); }
