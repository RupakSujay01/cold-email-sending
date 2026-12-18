// copies chosen photos into ../img and trims the logo's white border to PNG
const fs = require('fs'), path = require('path');
const { chromium } = require(path.resolve(__dirname, '../../../node_modules/playwright'));
const src = f => path.join(__dirname, '../img/src', f),dst = f => path.join(__dirname, '..', 'img', f);
[['team2023.jpg', 'hero.jpg'], ['exam.jpg', 'about.jpg'], ['sign.jpg', 'location.jpg'], ['t_quinnfull.jpg', 'team-quinn.jpg'],
  ['t_kaiser.jpg', 'team-kaiser.jpg'], ['debbie.jpg', 'team-debbie.jpg'], ['ambeur.jpg', 'team-ambeur.jpg'], ['t_melissa.jpg', 'team-melissa.jpg']]
  .forEach(([a, b]) => fs.copyFileSync(src(a), dst(b)));
(async () => {
  const b = await chromium.launch(), p = await b.newPage();
  const data = 'data:image/jpeg;base64,' + fs.readFileSync(src('logo.jpg')).toString('base64');
  const out = await p.evaluate(async s => {
    const i = new Image(); i.src = s; await i.decode();
    const c = document.createElement('canvas'); c.width = i.width; c.height = i.height;
    const x = c.getContext('2d'); x.drawImage(i, 0, 0);
    const d = x.getImageData(0, 0, c.width, c.height).data;
    let l = c.width, t = c.height, r = 0, m = 0;
    for (let y = 0; y < c.height; y++) for (let w = 0; w < c.width; w++) {
      const k = (y * c.width + w) * 4;
      if (Math.min(d[k], d[k + 1], d[k + 2]) < 225) { l = Math.min(l, w); r = Math.max(r, w); t = Math.min(t, y); m = Math.max(m, y); }
    }
    const e = document.createElement('canvas'); e.width = r - l + 1; e.height = m - t + 1;
    e.getContext('2d').drawImage(c, l, t, e.width, e.height, 0, 0, e.width, e.height);
    return { url: e.toDataURL('image/png'), w: e.width, h: e.height };
  }, data);
  fs.writeFileSync(dst('logo.png'), Buffer.from(out.url.split(',')[1], 'base64'));
  console.log('logo', out.w, out.h); await b.close();
})();
