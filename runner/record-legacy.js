#!/usr/bin/env node
/**
 * Smooth scroll-video recorder.   node runner/record.js clinics/<slug>/out/index.html [out.mp4]
 * - Recording STARTS WHEN THE PAGE LOADS (the page was pre-loaded once so images/fonts are cached): you see the hero animation build in.
 * - The scroll eases to a gentle stop at each section (pauseSeconds), then moves on to the next one, until the footer.
 * - The page scrolls itself every screen refresh (60 Hz) while Chrome's screencast captures real frames; ffmpeg builds a constant-fps mp4.
 * Settings: runner/video-settings.json (fps, size, quality, hold times, total scroll time, pause per section, easing, which sections).
 */
const { chromium } = require('playwright'); const fs = require('fs'), os = require('os'), path = require('path'), { spawnSync } = require('child_process'), { pathToFileURL } = require('url');
const html = process.argv[2]; if (!html) { console.log('usage: node runner/record.js <index.html> [out.mp4]'); process.exit(1); }
const out = process.argv[3] || path.join(path.dirname(path.resolve(html)), 'scroll.mp4');
const S = Object.assign({ width: 1440, height: 900, fps: 60, crf: 18, minTotalSeconds: 13, maxTotalSeconds: 16, scrollPxPerSecond: 300, startHoldSeconds: 1.4, endHoldSeconds: 1.2, pauseSeconds: 0.45, sectionPauses: { '.sel': 1.9 }, minLegSeconds: 0.6, loadAllowanceSeconds: 0.3, easing: 'easeInOutSine', sections: ['.svc', '.about', '.sel', '.teamband', '.rev', '.loc'] },
  JSON.parse(fs.readFileSync(path.join(__dirname, 'video-settings.json'), 'utf8')));
if (spawnSync('ffmpeg', ['-version']).status !== 0) { console.error('ffmpeg is required for smooth video: winget install Gyan.FFmpeg'); process.exit(1); }
const url = pathToFileURL(path.resolve(html)).href;
(async () => {
  const b = await chromium.launch();
  const ctx = await b.newContext({ viewport: { width: S.width, height: S.height }, deviceScaleFactor: 1 });
  // 1) warm-up visit (not recorded): fills the cache so the recorded load is instant and clean
  const w = await ctx.newPage(); await w.goto(url); await w.evaluate(() => document.fonts.ready); await w.waitForLoadState('networkidle').catch(() => {}); await w.waitForTimeout(600); await w.close();
  // 2) recorded visit: start capturing the moment the page starts rendering
  const p = await ctx.newPage(); const cdp = await ctx.newCDPSession(p);
  const frames = []; const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'rec-'));
  cdp.on('Page.screencastFrame', ev => { frames.push({ t: ev.metadata.timestamp, d: ev.data }); cdp.send('Page.screencastFrameAck', { sessionId: ev.sessionId }).catch(() => {}); });
  await p.goto(url, { waitUntil: 'commit' });
  await cdp.send('Page.startScreencast', { format: 'jpeg', quality: 92, everyNthFrame: 1, maxWidth: S.width, maxHeight: S.height });
  await p.waitForLoadState('domcontentloaded');
  const plan = await p.evaluate(async S => {
    const ease = { linear: t => t, easeInOutSine: t => -(Math.cos(Math.PI * t) - 1) / 2, easeInOutCubic: t => t < .5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2 }[S.easing] || (t => t);
    const wait = ms => new Promise(r => setTimeout(r, ms));
    await wait(S.startHoldSeconds * 1000);                       // hero animates in while we hold at the top
    const maxY = document.documentElement.scrollHeight - innerHeight, H = innerHeight;
    const stops = [], sels = []; let last = 0;
    for (const sel of S.sections) {                              // section stops, in page order, centred in the window
      const el = document.querySelector(sel); if (!el) continue; const r = el.getBoundingClientRect();
      let y = Math.round(r.top + scrollY - Math.max(24, (H - r.height) / 2));
      y = Math.min(maxY, Math.max(0, y)); if (y - last > 140 && maxY - y > 140) { stops.push(y); sels.push(sel); last = y; }
    }
    const pts = [...stops, maxY]; const dist = pts.reduce((a, y, i) => a + (y - (i ? pts[i - 1] : 0)), 0) || 1;
    const pauses = pts.map((y, i) => i < stops.length ? (S.sectionPauses && S.sectionPauses[sels[i]] != null ? S.sectionPauses[sels[i]] : S.pauseSeconds) : S.endHoldSeconds);
    // Length adapts to the page: natural pace = scrollPxPerSecond, then clamped to [minTotalSeconds, maxTotalSeconds]
    // (set "totalSeconds" in the settings to force one exact length for every clinic)
    const fixed = S.loadAllowanceSeconds + S.startHoldSeconds + pauses.reduce((a, b) => a + b, 0);
    let total = fixed + dist / S.scrollPxPerSecond;
    total = S.totalSeconds ? S.totalSeconds : Math.min(S.maxTotalSeconds, Math.max(S.minTotalSeconds, total));
    const travel = Math.max(2, total - fixed);
    const secs = pts.map((y, i) => (y - (i ? pts[i - 1] : 0)) / dist * travel).map(s => Math.max(S.minLegSeconds, s));
    const log = [];
    for (let i = 0; i < pts.length; i++) {
      const from = i ? pts[i - 1] : 0, to = pts[i], d = secs[i] * 1000;
      await new Promise(res => { const t0 = performance.now(); (function f(now) { const t = Math.min(1, (now - t0) / d); scrollTo(0, from + (to - from) * ease(t)); t < 1 ? requestAnimationFrame(f) : res(); })(t0); });
      log.push({ y: to, sel: i < stops.length ? sels[i] : 'bottom', leg: +secs[i].toFixed(2), pause: pauses[i] });
      await wait(pauses[i] * 1000);
    }
    return { maxY, log, total };
  }, S);
  const tEnd = Date.now() / 1000;
  await cdp.send('Page.stopScreencast'); await b.close();
  if (frames.length < 10) { console.error('Too few frames captured: ' + frames.length); process.exit(1); }
  // exact constant-fps timeline: output frame k shows the newest captured frame at or before k/fps (static moments fill in automatically)
  const t0 = frames[0].t, total = Math.max(frames[frames.length - 1].t, tEnd) - t0, N = Math.round(plan.total * S.fps);
  frames.forEach((f, i) => fs.writeFileSync(path.join(tmp, 'c' + i + '.jpg'), Buffer.from(f.d, 'base64')));
  let j = 0; const outDir = path.join(tmp, 'o'); fs.mkdirSync(outDir);
  for (let k = 0; k < N; k++) { const tk = t0 + k / S.fps; while (j + 1 < frames.length && frames[j + 1].t <= tk + 1e-6) j++; fs.copyFileSync(path.join(tmp, 'c' + j + '.jpg'), path.join(outDir, String(k).padStart(6, '0') + '.jpg')); }
  const r = spawnSync('ffmpeg', ['-y', '-loglevel', 'error', '-framerate', String(S.fps), '-i', path.join(outDir, '%06d.jpg'), '-vf', `scale=${S.width}:${S.height}:flags=lanczos,format=yuv420p`,
    '-c:v', 'libx264', '-preset', 'medium', '-crf', String(S.crf), '-movflags', '+faststart', out], { encoding: 'utf8' });
  fs.rmSync(tmp, { recursive: true, force: true });
  if (r.status !== 0) { console.error('ffmpeg failed: ' + r.stderr); process.exit(1); }
  console.log(`saved ${out} | ${frames.length} captured frames (${(frames.length / total).toFixed(0)} fps real) -> ${S.fps} fps mp4`);
  console.log(`raw length ${total.toFixed(2)}s -> output exactly ${(N / S.fps).toFixed(2)}s`);
  console.log('stops: ' + plan.log.map(l => `${l.sel} @${l.y}px (travel ${l.leg}s, pause ${l.pause}s)`).join(' | '));
})();
