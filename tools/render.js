#!/usr/bin/env node
// node tools/render.js clinics/<name>/out/index.html [--video] [--width 1440]
// Always: full-page screenshot (?static=1, motion off)  -> screenshot.png
// --video: ~14s scroll video with motion ON            -> scroll.webm (+ scroll.mp4 if ffmpeg is installed)
const { chromium } = require('playwright');
const path = require('path'), fs = require('fs'), { execSync } = require('child_process');
const { pathToFileURL } = require('url');
const args = process.argv.slice(2), html = args.find(a => !a.startsWith('--') && !/^\d+$/.test(a));
const wi = args.indexOf('--width'), W = wi > -1 ? +args[wi + 1] : 1440, VIDEO = args.includes('--video');
const outDir = path.dirname(path.resolve(html));
const url = pathToFileURL(path.resolve(html)).href;
const ready = async p => { await p.evaluate(() => document.fonts.ready); await p.waitForLoadState('networkidle').catch(() => {});
  await p.waitForTimeout(800); };
(async () => {
  const b = await chromium.launch();
  let p = await b.newPage({ viewport: { width: W, height: 900 }, deviceScaleFactor: 2 });
  const errs = []; p.on('pageerror', e => errs.push(String(e)));
  await p.goto(url + '?static=1'); await ready(p);
  const broken = await p.evaluate(() => [...document.images].filter(i => !i.complete || !i.naturalWidth).map(i => i.src));
  await p.screenshot({ path: path.join(outDir, 'screenshot.png'), fullPage: true });
  console.log('screenshot.png saved' + (broken.length ? ` | BROKEN IMAGES: ${broken.join(', ')}` : ' | all images load') + (errs.length ? ` | PAGE ERRORS: ${errs}` : ''));
  await p.close();
  if (VIDEO) {
    const ctx = await b.newContext({ viewport: { width: W, height: 900 }, recordVideo: { dir: outDir, size: { width: W, height: 900 } } });
    const v = await ctx.newPage(); await v.goto(url); await ready(v);
    const H = await v.evaluate(() => document.documentElement.scrollHeight - innerHeight);
    await v.waitForTimeout(1800);
    const steps = 120, total = 11000;                       // smooth eased scroll
    for (let i = 1; i <= steps; i++) {
      const t = i / steps, e = t < .5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2;
      await v.evaluate(y => scrollTo(0, y), Math.round(H * e)); await v.waitForTimeout(total / steps);
    }
    await v.waitForTimeout(1200);
    const vp = await v.video().path(); await ctx.close();
    const webm = path.join(outDir, 'scroll.webm'); fs.renameSync(vp, webm); console.log('scroll.webm saved');
    try { execSync(`ffmpeg -y -loglevel error -i "${webm}" -c:v libx264 -pix_fmt yuv420p "${path.join(outDir, 'scroll.mp4')}"`); console.log('scroll.mp4 saved'); }
    catch { console.log('(ffmpeg not found - webm only. Optional: winget install ffmpeg)'); }
  }
  await b.close();
})();
