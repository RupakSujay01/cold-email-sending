const path = require('path'), fs = require('fs');
const { chromium, devices } = require(path.resolve('node_modules/playwright'));
const B = 'https://www.pbhshosting.com/wp-content/client-mu-plugins/rw-assets/_public/media/';
const S = 'https://www.aestheticimplantdentistry.com/wp-content/uploads/sites/6754/';
const items = [
  [B + 'photo561_w2000_h900.jpg', 's561.jpg'], [B + 'photo562_w2000_h900.jpg', 's562.jpg'],
  [B + 'photo563_w2000_h900.jpg', 's563.jpg'], [B + 'photo564_w2000_h900.jpg', 's564.jpg'],
  [B + 'photo570_w900_h900.jpg', 's570.jpg'],
  [S + '2024/11/AID-4-logo.jpg', 'logo.jpg'], [S + '2024/10/dr.jpg', 'dr.jpg']];
(async () => {
  const b = await chromium.launch();
  const c = await b.newContext(Object.assign({}, devices['iPhone 13'], { locale: 'en-US' }));
  const p = await c.newPage();
  await p.goto('https://www.aestheticimplantdentistry.com/', { waitUntil: 'domcontentloaded', timeout: 45000 });
  await p.waitForTimeout(3000);
  fs.mkdirSync('clinics/aesthetic-implant-dentistry/img', { recursive: true });
  for (const [u, n] of items) {
    const r = await c.request.get(u, { headers: { Referer: 'https://www.aestheticimplantdentistry.com/' } });
    console.log(n, r.status());
    if (r.ok()) fs.writeFileSync('clinics/aesthetic-implant-dentistry/img/' + n, await r.body());
  }
  await b.close();
})();
