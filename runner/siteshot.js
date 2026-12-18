#!/usr/bin/env node
// Helper for Claude (headless): see a site the way a phone does. node runner/siteshot.js <url> <out-folder>
// Saves the page at 390px wide as phone-1.png, phone-2.png ... (open them with Read) and prints a few facts.
const fs = require('fs'), path = require('path'), { chromium, devices } = require('playwright');
const [url, dir] = process.argv.slice(2);
if (!url || !dir) { console.log('usage: node runner/siteshot.js <url> <out-folder>'); process.exit(1); }
(async () => {
  const b = await chromium.launch();
  const c = await b.newContext(Object.assign({}, devices['iPhone 13'], { viewport: { width: 390, height: 844 }, deviceScaleFactor: 1, locale: 'en-US' }));
  const p = await c.newPage();
  try {
    await p.goto(url, { waitUntil: 'domcontentloaded', timeout: 45000 }); await p.waitForTimeout(4000);
    for (let y = 0; y < 12000; y += 700) { await p.evaluate(n => window.scrollTo(0, n), y); await p.waitForTimeout(150); } // load lazy images
    await p.evaluate(() => window.scrollTo(0, 0)); await p.waitForTimeout(500);
    const f = await p.evaluate(() => {
      const links = [...document.querySelectorAll('a[href]')];
      return { width: window.innerWidth, height: document.documentElement.scrollHeight, scrollWidth: document.documentElement.scrollWidth,
        viewportTag: !!document.querySelector('meta[name=viewport]'),
        tel: links.filter(a => a.href.startsWith('tel:')).length,
        booking: [...new Set(links.filter(a => /book|appointment|schedul/i.test(a.innerText + ' ' + a.href)).map(a => (a.innerText.trim() || '(no text)') + ' -> ' + a.href))].slice(0, 8) };
    });
    console.log('URL:', p.url()); console.log('TITLE:', await p.title());
    console.log(`Layout width ${f.width}px (390 = fits a phone), content width ${f.scrollWidth}px, viewport tag: ${f.viewportTag}, tap-to-call links: ${f.tel}`);
    console.log('Booking links:', f.booking.length ? '\n  ' + f.booking.join('\n  ') : 'none found by text');
    fs.mkdirSync(dir, { recursive: true });
    const step = 1400, total = Math.min(f.height, step * 6);
    for (let y = 0, i = 1; y < total; y += step, i++) {
      const file = path.join(dir, `phone-${i}.png`);
      await p.screenshot({ path: file, fullPage: true, clip: { x: 0, y, width: f.width, height: Math.min(step, f.height - y) } });
      console.log('SAVED', file);
    }
    if (f.height > total) console.log(`Page is ${f.height}px tall; only the first ${total}px were saved.`);
  } catch (e) { console.log('FETCH ERROR:', e.message); process.exitCode = 1; }
  await b.close();
})();
