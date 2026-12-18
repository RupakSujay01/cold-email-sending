#!/usr/bin/env node
/**
 * Dental Redesign — PC runner.
 *   node runner/runner.js --once        process one "new" row, then exit
 *   node runner/runner.js --loop        keep polling the sheet (Ctrl+C to stop)
 * Flags: --sheet "<tab name, loose is fine>", --dry-claude (skip Claude, use existing clinics/<slug>/data.json), --no-publish, --no-video, --config <file>
 * Free pieces only: Google Sheet + Apps Script (control panel), Claude Code (your plan), GitHub Pages (hosting).
 */
const fs = require('fs'), path = require('path'), crypto = require('crypto'), { spawn, spawnSync } = require('child_process');
const ROOT = path.resolve(__dirname, '..');
const { buildEmail, needsEmail, pickRecipient } = require('./email');
const args = process.argv.slice(2), has = f => args.includes(f);
const cfgPath = args.includes('--config') ? args[args.indexOf('--config') + 1] : path.join(__dirname, 'config.json');
if (!fs.existsSync(cfgPath)) { console.error('Missing ' + cfgPath + ' — copy config.example.json to config.json and fill it (see sheet/SETUP.md).'); process.exit(1); }
const cfg = Object.assign({ claudeCommand: 'claude', pollSeconds: 60, claudeTimeoutMinutes: 25 }, JSON.parse(fs.readFileSync(cfgPath, 'utf8')));
const log = (...a) => console.log(new Date().toLocaleTimeString(), ...a);
const sleep = ms => new Promise(r => setTimeout(r, ms));
const slugify = s => String(s).toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '').slice(0, 48) || 'clinic';

// ---------- sheet API (Apps Script web app) ----------
let TAB = ''; // exact tab name; '' = first tab. Chosen at start from --sheet "<loose name>" (or config sheetName)
async function api(action, extra = {}) {
  const body = JSON.stringify(Object.assign({ action, token: cfg.token, sheet: TAB }, extra));
  const r = await fetch(cfg.webAppUrl, { method: 'POST', headers: { 'Content-Type': 'text/plain;charset=utf-8' }, body, redirect: 'follow' });
  const t = await r.text(); let j; try { j = JSON.parse(t); } catch { throw new Error('Sheet API returned non-JSON (check webAppUrl / deployment access): ' + t.slice(0, 120)); }
  if (!j.ok) throw new Error('Sheet API: ' + j.error); return j;
}
const update = (row, fields) => api('update', { row, fields });

// ---------- helpers ----------
function run(cmd, a, opts = {}) { return spawnSync(cmd, a, Object.assign({ cwd: ROOT, encoding: 'utf8', shell: process.platform === 'win32' && cmd !== 'node' }, opts)); }
function node(a) { return run('node', a); }
function runClaude(prompt, cwd) {
  return new Promise(resolve => {
    const tools = 'Read,Write,Edit,Glob,Grep,WebSearch,Bash(node *),Bash(curl *)';
    const a = ['-p', '--permission-mode', 'acceptEdits',
      '--allowedTools', process.platform === 'win32' ? '"' + tools + '"' : tools];
    const p = spawn(cfg.claudeCommand, a, { cwd, shell: process.platform === 'win32' });
    let out = '', inErr = ''; p.stdout.on('data', d => out += d); p.stderr.on('data', d => out += d);
    // prompt on stdin, never argv: the Windows shell splits or cuts long multi-line arguments
    p.stdin.on('error', e => inErr = '\nPrompt was not fully delivered: ' + e.message); p.stdin.end(prompt, 'utf8');
    const to = setTimeout(() => { p.kill(); resolve({ ok: false, out: out + '\nTIMEOUT' }); }, cfg.claudeTimeoutMinutes * 60000);
    p.on('close', c => { clearTimeout(to); resolve({ ok: c === 0 && !inErr, out: out + inErr }); });
    p.on('error', e => { clearTimeout(to); resolve({ ok: false, out: 'Cannot start claude: ' + e.message }); });
  });
}
function loadPrompt(file, vars) {
  return fs.readFileSync(path.join(__dirname, file), 'utf8').replace(/{{(\w+)}}/g, (m, k) => (k in vars ? vars[k] : m));
}
function blockers(dir, data) {
  const list = [];
  const qa = path.join(dir, 'QA.md');
  if (fs.existsSync(qa)) { const m = /## BLOCKERS\s*([\s\S]*?)(\n## |$)/i.exec(fs.readFileSync(qa, 'utf8')); if (m) { const t = m[1].trim(); if (t && !/^none\.?$/i.test(t)) list.push(t.replace(/\s+/g, ' ')); } }
  if (JSON.stringify(data).includes('XXX')) list.push('Google review count unknown (placeholder XXX) — fill review_count in the sheet and set status to new.');
  return [...new Set(list)];
}
async function makeJpg(png, jpg) {
  const { chromium } = require('playwright'); const b = await chromium.launch(); const p = await b.newPage();
  const data = fs.readFileSync(png).toString('base64');
  const out = await p.evaluate(async d => { const im = new Image(); im.src = 'data:image/png;base64,' + d; await im.decode();
    const w = 1440, h = Math.round(im.height * w / im.width), c = document.createElement('canvas'); c.width = w; c.height = h; c.getContext('2d').drawImage(im, 0, 0, w, h);
    return c.toDataURL('image/jpeg', 0.86).split(',')[1]; }, data);
  fs.writeFileSync(jpg, Buffer.from(out, 'base64')); await b.close();
}
function publish(slug, dir) {
  const idFile = path.join(dir, '.pubid'); let id = fs.existsSync(idFile) ? fs.readFileSync(idFile, 'utf8').trim() : crypto.randomBytes(5).toString('hex');
  fs.writeFileSync(idFile, id);
  const name = `${slug}-${id}`, dst = path.join(cfg.pagesRepoPath, 'p', name), out = path.join(dir, 'out');
  fs.rmSync(dst, { recursive: true, force: true }); fs.mkdirSync(path.join(dst, 'img'), { recursive: true });
  const data = JSON.parse(fs.readFileSync(path.join(dir, 'data.json'), 'utf8'));
  const used = new Set(); JSON.stringify(data, (k, v) => { if (typeof v === 'string' && /^img\//.test(v)) used.add(v); return v; });
  for (const f of used) if (fs.existsSync(path.join(out, f))) fs.copyFileSync(path.join(out, f), path.join(dst, f));
  fs.copyFileSync(path.join(out, 'index.html'), path.join(dst, 'index.html'));
  const vids = fs.existsSync(path.join(out, 'scroll.mp4')) ? ['scroll.mp4'] : ['scroll.webm'];
  for (const f of ['screenshot.jpg', ...vids]) if (fs.existsSync(path.join(out, f))) fs.copyFileSync(path.join(out, f), path.join(dst, f));
  fs.writeFileSync(path.join(cfg.pagesRepoPath, '.nojekyll'), '');
  fs.writeFileSync(path.join(cfg.pagesRepoPath, 'robots.txt'), 'User-agent: *\nDisallow: /\n');
  const g = a => run('git', ['-C', cfg.pagesRepoPath, ...a]);
  g(['add', '-A']); const c = g(['commit', '-m', 'preview-' + name]);
  if (c.status !== 0 && !/nothing to commit/.test(c.stdout + c.stderr)) throw new Error('git commit failed: ' + c.stderr);
  const ps = g(['push', '-u', 'origin', 'HEAD']); if (ps.status !== 0) throw new Error('git push failed: ' + (ps.stderr || ps.stdout).slice(0, 300));
  const base = cfg.pagesBaseUrl.replace(/\/$/, '') + '/p/' + name + '/';
  const vid = fs.existsSync(path.join(out, 'scroll.mp4')) ? 'scroll.mp4' : fs.existsSync(path.join(out, 'scroll.webm')) ? 'scroll.webm' : '';
  return { page: base, video: vid ? base + vid : '' };
}

// ---------- video: runner/record.js (smooth 15 s mp4), fallback tools/render.js --video ----------
function makeVideo(slug, out) {
  const rel = `clinics/${slug}/out/index.html`, mp4 = path.join(out, 'scroll.mp4'), webm = path.join(out, 'scroll.webm');
  const size = f => (fs.statSync(f).size / 1048576).toFixed(2) + ' MB';
  let why = '';
  if (run('ffmpeg', ['-version']).status !== 0) why = 'ffmpeg not found';
  else {
    fs.rmSync(mp4, { force: true });
    const r = node(['runner/record.js', rel]);
    if (r.status === 0 && fs.existsSync(mp4) && fs.statSync(mp4).size > 0) { fs.rmSync(webm, { force: true }); log(`video: record.js (mp4), ${size(mp4)}`); return; }
    why = 'record.js failed: ' + ((r.stderr || '') + (r.stdout || '')).trim().split('\n').slice(-2).join(' | ').slice(0, 300);
  }
  log(`video: ${why} -> falling back to tools/render.js --video`);
  try { fs.rmSync(mp4, { force: true }); const r = node(['tools/render.js', rel, '--video']); log(fs.existsSync(webm) ? `video: render.js fallback (webm), ${size(webm)}` : 'video: fallback produced no video (row continues without one) ' + (r.stderr || '').slice(0, 200)); }
  catch (e) { log('video: fallback failed: ' + e.message + ' (row continues)'); }
}

// ---------- one row ----------
async function processRow(row) {
  const slug = slugify(row.name), dir = path.join(ROOT, 'clinics', slug); log(`Row ${row.row}: "${row.name}" -> clinics/${slug}`);
  fs.mkdirSync(path.join(dir, 'img'), { recursive: true });
  const dataFile = path.join(dir, 'data.json');
  try {
    const haveData = fs.existsSync(dataFile), rc = String(row.review_count || '').trim();
    // page already built (or count given) but the email facts are incomplete -> short email-only Claude run
    const emailOnly = haveData && needsEmail(dir, row.contact_email) && (!!rc || fs.existsSync(path.join(dir, 'out', 'index.html')));
    let emailRunFailed = false;
    if (haveData && rc) { // resume: only patch the review count, no full Claude run needed
      const d = JSON.parse(fs.readFileSync(dataFile, 'utf8')); d.clinic.reviewCount = /^\d+$/.test(rc) ? Number(rc) : rc; fs.writeFileSync(dataFile, JSON.stringify(d, null, 2)); log('review count patched');
    }
    if (emailOnly) {
      if (!has('--dry-claude')) {
        log('Claude is writing the email facts only...'); const before = fs.readFileSync(dataFile, 'utf8');
        const r = await runClaude(loadPrompt('prompt-email.md', { name: row.name, link: row.link, slug }), ROOT);
        fs.writeFileSync(path.join(dir, 'claude-email-log.txt'), r.out); emailRunFailed = !r.ok;
        fs.writeFileSync(dataFile, before); // the email step must not change the page content
      }
    } else if (!(haveData && rc)) {
      if (!has('--dry-claude')) {
        const extra = rc ? `Real Google review count (given by the owner): ${rc}. Use it as clinic.reviewCount.` : 'Google review count is not provided: if you cannot read the real count, keep reviewCount "XXX" and list it under BLOCKERS.';
        const prompt = loadPrompt('prompt.md', { name: row.name, link: row.link, slug, extra });
        log('Claude is working (this can take 5-15 minutes)...'); const r = await runClaude(prompt, ROOT);
        fs.writeFileSync(path.join(dir, 'claude-log.txt'), r.out);
        if (!fs.existsSync(dataFile)) throw new Error('Claude did not produce data.json. ' + r.out.slice(-300).replace(/\s+/g, ' '));
      } else if (!haveData) throw new Error('--dry-claude but no existing data.json');
    }
    // deterministic part
    let r = node(['tools/build.js', `clinics/${slug}/data.json`]);
    if (r.status !== 0) throw new Error('Build rejected the content: ' + (r.stdout + r.stderr).split('\n').filter(l => /ERROR|LOCK/.test(l)).join(' | '));
    r = node(['tools/verify.js', `clinics/${slug}/out/index.html`]); if (r.status !== 0) throw new Error('verify failed: template modified');
    r = node(['tools/render.js', `clinics/${slug}/out/index.html`]); log(r.stdout.trim().split('\n').join(' | ')); // screenshot only
    if (!has('--no-video')) makeVideo(slug, path.join(dir, 'out'));
    await makeJpg(path.join(dir, 'out', 'screenshot.png'), path.join(dir, 'out', 'screenshot.jpg'));
    const data = JSON.parse(fs.readFileSync(dataFile, 'utf8')); const bl = blockers(dir, data);
    let links = { page: '', video: '' };
    if (!has('--no-publish')) { log('publishing preview...'); links = publish(slug, dir); }
    // email draft (never sent by the runner)
    let emailFields = {};
    const ef = path.join(dir, 'email.json'), txt = path.join(dir, 'email.txt');
    // a draft that no longer passes must not stay behind in the sheet or on disk
    const dropDraft = () => { emailFields = { email_subject: '', email_body: '', followup_body: '' }; fs.rmSync(txt, { force: true }); };
    if (emailRunFailed) bl.push(`the email research run failed, see clinics/${slug}/claude-email-log.txt`);
    if (!fs.existsSync(ef)) { bl.push('email.json missing (Claude did not write the email observation)'); dropDraft(); }
    else if (links.page) {
      const info = JSON.parse(fs.readFileSync(ef, 'utf8')); const em = buildEmail(info, links.page, { slug });
      log('email photo wording:', em.claim ? `"${em.claim.variant}" (${em.claim.reason})` : 'none (no-website email)');
      if (em.problems.length) { bl.push('email draft: ' + em.problems.join('; ')); dropDraft(); }
      else { fs.writeFileSync(txt, 'Subject: ' + em.subject + '\n\n' + em.body + '\n\n---- FOLLOW-UP ----\n\n' + em.followup + '\n'); emailFields = { email_subject: em.subject, email_body: em.body, followup_body: em.followup }; }
    }
    if (fs.existsSync(ef)) { // recipient: the sheet's contact_email wins, else the address Claude found (with evidence)
      const rc2 = pickRecipient(JSON.parse(fs.readFileSync(ef, 'utf8')), row.contact_email);
      if (rc2.problem) bl.push(rc2.problem); else if (!String(row.contact_email || '').trim()) emailFields.contact_email = rc2.to;
    }
    const notes = (bl.length ? 'BLOCKERS: ' + bl.join(' || ') : 'No blockers. Check the page before approving.') + ` [local: clinics/${slug}/QA.md]`;
    await update(row.row, Object.assign({ status: bl.length ? 'needs_info' : 'ready', page_link: links.page, video_link: links.video, qa_notes: notes.slice(0, 1500) }, emailFields));
    const keys = Object.keys(emailFields);
    log('email fields sent to sheet:', keys.length ? keys.map(k => `${k} (${emailFields[k] ? emailFields[k].length + ' chars' : 'cleared'})`).join(', ') : 'none');
    log(bl.length ? 'done with blockers' : 'READY', links.page);
  } catch (e) {
    log('ERROR', e.message); await update(row.row, { status: 'error', qa_notes: String(e.message).slice(0, 1500) }).catch(() => {});
  }
}

(async () => {
  const want = (args.includes('--sheet') ? args[args.indexOf('--sheet') + 1] : cfg.sheetName) || '';
  if (want) { try { const c = await require('./tabs').chooseTab(api, want); TAB = c.name; log(`Working on tab "${TAB}" (you said "${want}": ${c.why})`); } catch (e) { console.error('Tab: ' + e.message); process.exit(1); } }
  else log('No --sheet given: working on the FIRST tab.');
  do {
    let r; try { r = await api('next'); } catch (e) { log('Sheet error:', e.message); if (has('--once')) process.exit(1); await sleep(cfg.pollSeconds * 1000); continue; }
    if (r.row) { await processRow(r.row); if (has('--once')) break; continue; }
    if (has('--once')) { log('No rows with status "new".'); break; }
    await sleep(cfg.pollSeconds * 1000);
  } while (has('--loop') || false);
})();
