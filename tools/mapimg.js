#!/usr/bin/env node
// node tools/mapimg.js <lat> <lon> clinics/<name>/img/map.jpg [zoom=17] [width=800] [height=960]
// Street map from OpenStreetMap tiles with a pin at the clinic and the required attribution.
const { chromium } = require('playwright');
const [lat, lon, out, Z = 17, W = 800, H = 960] = process.argv.slice(2);
if (!out) { console.log('usage: node tools/mapimg.js lat lon out.jpg [zoom] [w] [h]'); process.exit(1); }
const z = +Z, w = +W, h = +H, n = 256 * 2 ** z;
const cx = (+lon + 180) / 360 * n;
const s = Math.sin(+lat * Math.PI / 180), cy = (0.5 - Math.log((1 + s) / (1 - s)) / (4 * Math.PI)) * n;
const x0 = cx - w / 2, y0 = cy - h / 2;
let imgs = '';
for (let tx = Math.floor(x0 / 256); tx <= Math.floor((x0 + w) / 256); tx++)
  for (let ty = Math.floor(y0 / 256); ty <= Math.floor((y0 + h) / 256); ty++)
    imgs += `<img src="https://tile.openstreetmap.org/${z}/${tx}/${ty}.png" style="position:absolute;left:${tx * 256 - x0}px;top:${ty * 256 - y0}px;width:256px;height:256px">`;
const html = `<body style="margin:0"><div id="m" style="position:relative;width:${w}px;height:${h}px;overflow:hidden;background:#e8e6df">${imgs}
<svg style="position:absolute;left:${w / 2 - 34}px;top:${h / 2 - 92}px" width="68" height="96" viewBox="0 0 34 48"><ellipse cx="17" cy="45" rx="8" ry="2.5" fill="#000" opacity=".25"/><path d="M17 1C8.7 1 2 7.6 2 15.8 2 26.5 17 44 17 44s15-17.5 15-28.2C32 7.6 25.3 1 17 1z" fill="#2A55E5" stroke="#fff" stroke-width="2"/><circle cx="17" cy="16" r="5.5" fill="#fff"/></svg>
<div style="position:absolute;right:0;bottom:0;background:rgba(255,255,255,.85);font:12px Arial;padding:3px 8px;color:#333">© OpenStreetMap contributors</div></div></body>`;
(async () => {
  const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: w, height: h } });
  await p.setContent(html, { waitUntil: 'networkidle' }); await p.waitForTimeout(800);
  const bad = await p.evaluate(() => [...document.images].filter(i => !i.naturalWidth).length);
  if (bad) { console.error(bad + ' tiles failed to load'); process.exit(1); }
  await p.locator('#m').screenshot({ path: out, type: 'jpeg', quality: 88 }); await b.close(); console.log('map saved', out);
})();
