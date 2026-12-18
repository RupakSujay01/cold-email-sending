#!/usr/bin/env node
// Proves this PC reproduces the FROZEN template: freeze manifest, lock, fonts, geometry, and every optional-section variant.
const { execSync } = require('child_process'), crypto = require('crypto'), L = require('./lib');
const { chromium } = require('playwright'), { pathToFileURL } = require('url');
const { fs, path } = L;
let ok = true; const say = (c, m) => { console.log((c ? 'PASS ' : 'FAIL ') + m); if (!c) ok = false; };
// 1. freeze manifest (line endings normalised)
const man = L.read(path.join(L.ROOT, 'FREEZE.sha256')).split('\n').filter(l => /^[0-9a-f]{64}  /.test(l));
const bad = man.filter(l => { const [h, f] = [l.slice(0, 64), l.slice(66)]; const p = path.join(L.ROOT, f);
  return !fs.existsSync(p) || crypto.createHash('sha256').update(fs.readFileSync(p, 'utf8').replace(/\r\n/g, '\n')).digest('hex') !== h; });
say(bad.length === 0, `freeze manifest: ${man.length} frozen files unchanged` + (bad.length ? ' — CHANGED: ' + bad.map(l => l.slice(66)).join(', ') : ''));
say(L.shellHash(L.read(L.TPL)) === L.lockHash(), 'template lock intact');
(async () => {
  const demo = JSON.parse(L.read(path.join(L.ROOT, 'data', 'demo-brightline.json')));
  const V = { full: demo };
  for (const k of ['about', 'selector', 'team', 'reviews']) { const d = structuredClone(demo); delete d[k]; V['no_' + k] = d; }
  { const d = structuredClone(demo); d.locations = d.locations.slice(0, 1); d.locations[0].hoursList = [['Mon–Fri', '8–6']]; V.one_location_hours_fallback = d; }
  { const d = structuredClone(demo); d.locations = d.locations.slice(0, 2); V.two_locations = d; }
  fs.mkdirSync(path.join(L.ROOT, '.selfcheck'), { recursive: true });
  const b = await chromium.launch();
  for (const [k, d] of Object.entries(V)) {
    const dir = path.join(L.ROOT, '.selfcheck', k); fs.mkdirSync(dir, { recursive: true });
    fs.writeFileSync(dir + '/data.json', JSON.stringify(d));
    execSync(`node "${path.join(L.ROOT, 'tools', 'build.js')}" "${dir}/data.json" "${dir}/index.html"`, { stdio: 'ignore' });
    fs.cpSync(path.join(L.ROOT, 'template', 'img'), dir + '/img', { recursive: true });
    const p = await b.newPage({ viewport: { width: 1440, height: 900 } }); const errs = []; p.on('pageerror', e => errs.push(String(e)));
    await p.goto(pathToFileURL(dir + '/index.html').href + '?static=1'); await p.evaluate(() => document.fonts.ready); await p.waitForTimeout(1200);
    const r = await p.evaluate(() => ({ h: document.documentElement.scrollHeight, hero: Math.round(document.querySelector('.hero').getBoundingClientRect().height), bad: [...document.images].filter(i => !i.naturalWidth).length,
      fonts: ['Anton', 'Inter', 'Plus Jakarta Sans'].every(f => document.fonts.check(`16px "${f}"`)) }));
    if (k === 'full') { say(r.fonts, 'fonts loaded (needs internet)'); say(Math.abs(r.h - 4149) <= 60, `demo page height = ${r.h} (golden 4149)`); }
    say(r.hero === 551 && !errs.length && !r.bad, `variant ${k}: hero 551, no errors, no broken images` + (errs.length ? ' ' + errs[0] : ''));
    await p.close();
  }
  await b.close(); fs.rmSync(path.join(L.ROOT, '.selfcheck'), { recursive: true, force: true });
  console.log(ok ? '\nALL GOOD - this PC renders the frozen template as designed.' : '\nSomething differs - see FAIL lines. Do NOT produce pages until fixed.'); process.exit(ok ? 0 : 1);
})();
