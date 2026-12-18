const path = require('path');
const { chromium, devices } = require(path.resolve('node_modules/playwright'));
(async () => {
  const b = await chromium.launch();
  const c = await b.newContext(Object.assign({}, devices['iPhone 13'], { locale: 'en-US' }));
  const p = await c.newPage();
  await p.goto(process.argv[2], { waitUntil: 'domcontentloaded', timeout: 45000 });
  await p.waitForTimeout(4000);
  for (let y = 0; y < 12000; y += 700) { await p.evaluate(n => scrollTo(0, n), y); await p.waitForTimeout(150); }
  console.log('TITLE', await p.title());
  console.log((await p.evaluate(() => document.body.innerText)).replace(/\n{3,}/g, '\n\n').slice(0, 9000));
  console.log('--LINKS');
  console.log((await p.evaluate(() => [...new Set([...document.querySelectorAll('a[href]')].map(a => a.innerText.trim().slice(0, 30) + ' => ' + a.href))])).join('\n'));
  console.log('--IMGS');
  console.log((await p.evaluate(() => [...new Set([...document.images].map(i => (i.currentSrc || i.src) + ' ' + i.naturalWidth + 'x' + i.naturalHeight))])).join('\n'));
  await b.close();
})();
