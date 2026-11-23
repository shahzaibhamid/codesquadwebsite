// Run with PLAYWRIGHT_MODULE pointing to an installed Playwright package if it
// isn't installed locally: node scripts/check-embed-loading.cjs
const { chromium } = require(process.env.PLAYWRIGHT_MODULE || 'playwright');
const fs = require('node:fs');
const assert = require('node:assert/strict');
const source = fs.readFileSync(require('node:path').join(__dirname, '../components/Scripts.js'), 'utf8')
  .replace(/^import .*;\r?\n/gm, '')
  .replace('export default function Scripts()', 'function Scripts()');
process.chdir(require('node:os').tmpdir());
const html = `<section data-cst><div class="cst-rail"><article class="cst-card">
  <button data-video="WtQPvKmYS3k" aria-label="Watch testimonial">Watch</button>
  </article></div><dialog class="cst-modal"><button class="cst-modal-x">Close</button>
  <div class="cst-modal-frame"></div></dialog></section>
  <div style="height:5000px"></div><div data-calendly="https://calendly.com/code_squad/30min" style="height:600px"></div>`;
(async () => {
  const browser = await chromium.launch({ headless: true });
  try {
    for (const width of [390, 1440]) {
      const page = await browser.newPage({ viewport: { width, height: 850 } });
      const errors = [];
      page.on('pageerror', error => errors.push(error.message));
      await page.route('**/*', async route => {
        const url = route.request().url();
        if (url === 'http://site.test/') return route.fulfill({ contentType: 'text/html', body: html });
        if (url.endsWith('/iframe_api')) return route.fulfill({ contentType: 'text/javascript', body: `window.YT={Player:class{constructor(frame,opts){setTimeout(()=>opts.events.onReady(),0)}playVideo(){window.plays=(window.plays||0)+1}stopVideo(){window.stops=(window.stops||0)+1}destroy(){}}};window.onYouTubeIframeAPIReady();` });
        if (url.endsWith('/widget.js')) return route.fulfill({ contentType: 'text/javascript', body: `window.Calendly={initInlineWidget({parentElement}){parentElement.appendChild(document.createElement('iframe'))}};` });
        return route.fulfill({ contentType: 'text/html', body: '' });
      });
      await page.goto('http://site.test/');
      await page.evaluate(code => {
        window.useEffect = fn => { window.cleanup = fn(); };
        window.usePathname = () => '/';
        (0, eval)(code + '\nScripts();');
      }, source);
      await page.waitForTimeout(300);
      assert.equal(await page.locator('iframe').count(), 0, 'No hidden embeds at startup');
      assert.equal(await page.locator('script[src]').count(), 0, 'No provider scripts at startup');
      await page.locator('[data-video]').focus();
      await page.waitForFunction(() => window.YT);
      assert.equal(await page.locator('.cst-modal-frame iframe').count(), 1);
      assert.equal(await page.evaluate(() => window.plays || 0), 0, 'Prewarm must be silent');
      await page.locator('[data-video]').click();
      await page.waitForFunction(() => window.plays === 1);
      await page.keyboard.press('Escape');
      await page.waitForFunction(() => window.stops === 1);
      await page.locator('[data-video]').click();
      await page.waitForFunction(() => window.plays === 2);
      assert.equal(await page.locator('.cst-modal-frame iframe').count(), 1, 'Reuse player');
      await page.keyboard.press('Escape');
      await page.locator('[data-calendly]').scrollIntoViewIfNeeded();
      if (width > 640) await page.waitForSelector('[data-calendly] iframe', { state: 'attached' });
      else {
        await page.waitForTimeout(200);
        assert.equal(await page.locator('[data-calendly] iframe').count(), 0, 'Mobile uses booking link');
      }
      await page.evaluate(() => window.cleanup());
      assert.equal(await page.locator('.cst-modal-frame iframe').count(), 0);
      assert.deepEqual(errors, []);
      console.log(`${width}px: startup, prewarm, playback, close, reuse, calendar and cleanup passed`);
      await page.close();
    }
  } finally { await browser.close(); }
})().catch(error => { console.error(error); process.exitCode = 1; });
