#!/usr/bin/env node
/**
 * Smooth scroll-video recorder (deterministic, frame-by-frame).   node runner/record.js clinics/<slug>/out/index.html [out.mp4]
 * WHY: real-time screen capture only delivered 10-40 real fps (depends on the PC), the gaps were filled with repeated frames = visible lag.
 * HOW NOW: the page gets a VIRTUAL CLOCK (setTimeout/setInterval/requestAnimationFrame/performance.now are replaced), CSS animations are
 * driven by that clock, and for every output frame k (time k/fps) we move the clock exactly 1/fps, set the scroll position from the
 * exact easing curve and take ONE screenshot. Every one of the N = seconds*fps frames is a real, distinct render, so the result is
 * constant 60 fps without stutter however slow the PC is (it just takes ~2-4 min to render).
 * Settings: runner/video-settings.json. Old real-time version: runner/record-legacy.js (do not use: laggy).
 */
const { chromium } = require('playwright'); const fs = require('fs'), os = require('os'), path = require('path'), { spawnSync } = require('child_process'), { pathToFileURL } = require('url');
const html = process.argv[2]; if (!html) { console.log('usage: node runner/record.js <index.html> [out.mp4]'); process.exit(1); }
const out = process.argv[3] || path.join(path.dirname(path.resolve(html)), 'scroll.mp4');
const S = Object.assign({ width: 1440, height: 900, fps: 60, crf: 18, minTotalSeconds: 13, maxTotalSeconds: 16, scrollPxPerSecond: 300, startHoldSeconds: 1.4, endHoldSeconds: 1.2, pauseSeconds: 0.45, sectionPauses: { '.sel': 1.9 }, minLegSeconds: 0.6, loadAllowanceSeconds: 0.3, easing: 'easeInOutSine', sections: ['.svc', '.about', '.sel', '.teamband', '.rev', '.loc'] },
  JSON.parse(fs.readFileSync(path.join(__dirname, 'video-settings.json'), 'utf8')));
if (spawnSync('ffmpeg', ['-version']).status !== 0) { console.error('ffmpeg is required: winget install Gyan.FFmpeg'); process.exit(1); }
const url = pathToFileURL(path.resolve(html)).href;
const EASE = { linear: t => t, easeInOutSine: t => -(Math.cos(Math.PI * t) - 1) / 2, easeInOutCubic: t => t < .5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2 }[S.easing] || (t => t);

// virtual clock, installed before any page script runs
const CLOCK = () => {
  let vt = 0, id = 1, rafId = 1; const timers = new Map(); let rafs = [];
  const base = Date.now();
  performance.now = () => vt; Date.now = () => base + vt;
  window.setTimeout = (fn, ms = 0, ...a) => { timers.set(id, { t: vt + Math.max(0, +ms || 0), fn, a, iv: 0 }); return id++; };
  window.setInterval = (fn, ms = 0, ...a) => { ms = Math.max(1, +ms || 1); timers.set(id, { t: vt + ms, fn, a, iv: ms }); return id++; };
  window.clearTimeout = window.clearInterval = i => { timers.delete(i); };
  window.requestAnimationFrame = fn => { rafs.push({ id: rafId, fn }); return rafId++; };
  window.cancelAnimationFrame = i => { rafs = rafs.filter(r => r.id !== i); };
  window.__step = dt => {
    const end = vt + dt;
    for (;;) { let best = null, bk = null; for (const [k, v] of timers) if (v.t <= end && (!best || v.t < best.t)) { best = v; bk = k; } if (!best) break;
      vt = Math.max(vt, best.t); if (best.iv) best.t += best.iv; else timers.delete(bk); try { best.fn(...best.a); } catch (e) {} }
    vt = end; const q = rafs; rafs = []; for (const r of q) { try { r.fn(vt); } catch (e) {} }
    // CSS animations / transitions follow the virtual clock too
    for (const a of document.getAnimations()) { if (a.__s === undefined) { a.__s = vt - dt; a.pause(); } a.currentTime = vt - a.__s; }
    return vt;
  };
};

(async () => {
  const b = await chromium.launch();
  const ctx = await b.newContext({ viewport: { width: S.width, height: S.height }, deviceScaleFactor: 1 });
  // warm-up visit (not recorded): fills the cache so images/fonts are there when the recorded load starts
  const w = await ctx.newPage(); await w.goto(url); await w.evaluate(() => document.fonts.ready); await w.waitForLoadState('networkidle').catch(() => {}); await w.waitForTimeout(600); await w.close();
  const p = await ctx.newPage(); await p.addInitScript(CLOCK); const cdp = await ctx.newCDPSession(p);
  await p.goto(url, { waitUntil: 'load' }); await p.evaluate(() => document.fonts.ready); await p.waitForTimeout(300);
  // measure the section stops (same rules as before)
  const m = await p.evaluate(S => {
    const maxY = document.documentElement.scrollHeight - innerHeight, H = innerHeight, stops = [], sels = []; let last = 0;
    for (const sel of S.sections) { const el = document.querySelector(sel); if (!el) continue; const r = el.getBoundingClientRect();
      let y = Math.round(r.top + scrollY - Math.max(24, (H - r.height) / 2)); y = Math.min(maxY, Math.max(0, y));
      if (y - last > 140 && maxY - y > 140) { stops.push(y); sels.push(sel); last = y; } }
    return { maxY, stops, sels };
  }, S);
  const pts = [...m.stops, m.maxY], dist = pts.reduce((a, y, i) => a + (y - (i ? pts[i - 1] : 0)), 0) || 1;
  const pauses = pts.map((y, i) => i < m.stops.length ? (S.sectionPauses && S.sectionPauses[m.sels[i]] != null ? S.sectionPauses[m.sels[i]] : S.pauseSeconds) : S.endHoldSeconds);
  const fixed = S.loadAllowanceSeconds + S.startHoldSeconds + pauses.reduce((a, b) => a + b, 0);
  let total = fixed + dist / S.scrollPxPerSecond; total = S.totalSeconds ? S.totalSeconds : Math.min(S.maxTotalSeconds, Math.max(S.minTotalSeconds, total));
  const travel = Math.max(2, total - fixed);
  const secs = pts.map((y, i) => (y - (i ? pts[i - 1] : 0)) / dist * travel).map(s => Math.max(S.minLegSeconds, s));
  // exact timeline: [start, end, from, to] legs after the start hold
  const legs = []; let tt = S.startHoldSeconds; pts.forEach((to, i) => { const from = i ? pts[i - 1] : 0; legs.push({ a: tt, b: tt + secs[i], from, to }); tt += secs[i] + pauses[i]; });
  const yAt = t => { let y = 0; for (const l of legs) { if (t >= l.b) y = l.to; else if (t > l.a) return l.from + (l.to - l.from) * EASE((t - l.a) / (l.b - l.a)); else break; } return y; };
  const N = Math.max(Math.round(total * S.fps), Math.round(tt * S.fps)), dtMs = 1000 / S.fps;
  const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'rec-'));
  await p.evaluate(() => { document.documentElement.style.scrollBehavior = 'auto'; scrollTo({ top: 0, behavior: 'instant' }); });
  const t0 = Date.now();
  for (let k = 0; k < N; k++) {
    const y = yAt(k / S.fps);
    await p.evaluate(([dt, y]) => { scrollTo({ top: y, behavior: 'instant' }); window.__step(dt); }, [k === 0 ? 0 : dtMs, y]);
    const r = await cdp.send('Page.captureScreenshot', { format: 'jpeg', quality: 92, fromSurface: true });
    fs.writeFileSync(path.join(tmp, String(k).padStart(6, '0') + '.jpg'), Buffer.from(r.data, 'base64'));
  }
  await b.close();
  const r = spawnSync('ffmpeg', ['-y', '-loglevel', 'error', '-framerate', String(S.fps), '-i', path.join(tmp, '%06d.jpg'), '-vf', `scale=${S.width}:${S.height}:flags=lanczos,format=yuv420p`,
    '-c:v', 'libx264', '-preset', 'medium', '-crf', String(S.crf), '-movflags', '+faststart', out], { encoding: 'utf8' });
  fs.rmSync(tmp, { recursive: true, force: true });
  if (r.status !== 0) { console.error('ffmpeg failed: ' + r.stderr); process.exit(1); }
  console.log(`saved ${out} | ${N} rendered frames, every frame distinct-by-time (${S.fps} fps constant), rendered in ${((Date.now() - t0) / 1000).toFixed(0)}s`);
  console.log(`output exactly ${(N / S.fps).toFixed(2)}s`);
  console.log('stops: ' + pts.map((y, i) => `${i < m.stops.length ? m.sels[i] : 'bottom'} @${y}px (travel ${secs[i].toFixed(2)}s, pause ${pauses[i]}s)`).join(' | '));
})();
