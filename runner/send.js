#!/usr/bin/env node
/**
 * Sends the approved outreach emails (SMTP, Google Workspace app password).  Run it yourself; the runner never sends.
 *   node runner/send.js --dry-run         show what WOULD be sent, send nothing
 *   node runner/send.js --to-me           send every email to YOUR OWN address (smtp.user) as a test; rows are NOT marked sent
 *   node runner/send.js                   really send to the clinics' contact_email
 * Flags: --sheet "<tab name, loose is fine>", --limit N (max this run), --rows 3,5 (only these sheet rows), --config <file>
 * A row is sent only if: status = ready, approve = yes, contact_email valid, subject + body present, video + screenshot exist,
 * and it was not sent before (local log runner/sent-log.json + status "sent" in the sheet). Daily cap: smtp.dailyCap (default 25).
 * Attachment: clinics/<slug>/out/scroll.mp4 (or .webm). The screenshot is NOT attached: it is split into two equal halves (top half left, bottom half right, side by side)
 * and shown inside the email, right after the paragraph "This is a demo version, not a finished site..." (HTML email + plain-text fallback).
 */
const fs = require('fs'), path = require('path'), nodemailer = require('nodemailer');
const { EMAIL_RE } = require('./email');
const ROOT = path.resolve(__dirname, '..'), LOG = path.join(__dirname, 'sent-log.json');
const args = process.argv.slice(2), has = f => args.includes(f), val = f => (args.includes(f) ? args[args.indexOf(f) + 1] : null);
const cfg = JSON.parse(fs.readFileSync(val('--config') || path.join(__dirname, 'config.json'), 'utf8')), s = cfg.smtp || {};
const T = JSON.parse(fs.readFileSync(path.join(__dirname, 'email-template.json'), 'utf8'));
const DRY = has('--dry-run'), TEST = has('--to-me');
const log = (...a) => console.log(new Date().toLocaleTimeString(), ...a);
const sleep = ms => new Promise(r => setTimeout(r, ms));
const slugify = x => String(x).toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '').slice(0, 48) || 'clinic';
const today = () => new Date().toISOString().slice(0, 10);

let TAB = '';
async function api(action, extra = {}) {
  const r = await fetch(cfg.webAppUrl, { method: 'POST', headers: { 'Content-Type': 'text/plain;charset=utf-8' }, body: JSON.stringify(Object.assign({ action, token: cfg.token, sheet: TAB }, extra)), redirect: 'follow' });
  const t = await r.text(); let j; try { j = JSON.parse(t); } catch { throw new Error('Sheet API returned non-JSON: ' + t.slice(0, 120)); }
  if (!j.ok) throw new Error('Sheet API: ' + j.error + (j.error === 'unknown action' ? ' (update sheet/Code.gs in the Apps Script editor and redeploy a NEW version)' : '')); return j;
}
// ---------- screenshot -> one picture: top half (left) + bottom half (right), same size ----------
async function splitShot(jpg, out) {
  if (fs.existsSync(out) && fs.statSync(out).mtimeMs >= fs.statSync(jpg).mtimeMs) return;
  const { chromium } = require('playwright'); const b = await chromium.launch(); const pg = await b.newPage();
  const d = fs.readFileSync(jpg).toString('base64');
  const r = await pg.evaluate(async d => {
    const im = new Image(); im.src = 'data:image/jpeg;base64,' + d; await im.decode();
    const half = Math.floor(im.height / 2), W = 700, H = Math.round(half * W / im.width), G = 20, c = document.createElement('canvas'); c.width = W * 2 + G; c.height = H;
    const x = c.getContext('2d'); x.fillStyle = '#e6e9f0'; x.fillRect(0, 0, c.width, c.height);
    x.drawImage(im, 0, 0, im.width, half, 0, 0, W, H);            // first half of the page, left
    x.drawImage(im, 0, half, im.width, half, W + G, 0, W, H);     // second half of the page, right
    return c.toDataURL('image/jpeg', 0.88).split(',')[1]; }, d);
  fs.writeFileSync(out, Buffer.from(r, 'base64')); await b.close();
}
const esc = x => x.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const linkify = x => x.replace(/(https?:\/\/[^\s<]+[^\s<.,;:!?)])/g, '<a href="$1">$1</a>');
// plain-text body -> HTML paragraphs; the picture goes right after the "demo version" paragraph (or at the end if none is found)
function toHtml(body, cid) {
  const paras = body.split(/\n\s*\n/); let at = paras.findIndex(p => /demo version/i.test(p)); if (at < 0) at = paras.length - 1;
  const img = '<p style="margin:14px 0"><img src="cid:' + cid + '" alt="Preview of the redesigned homepage: first half (left) and second half (right)" width="680" style="width:100%;max-width:680px;height:auto;border:1px solid #d5d9e2;border-radius:6px"></p>';
  return '<div style="font-family:Arial,Helvetica,sans-serif;font-size:15px;line-height:1.5;color:#222">' +
    paras.map((p, i) => '<p style="margin:0 0 14px">' + linkify(esc(p)).replace(/\n/g, '<br>') + '</p>' + (i === at ? img : '')).join('') + '</div>';
}
const readLog = () => { try { return JSON.parse(fs.readFileSync(LOG, 'utf8')); } catch { return []; } };

(async () => {
  if (!DRY && (!s.user || !s.pass || /PASTE/i.test(s.pass))) { console.log('Fill "smtp" in runner/config.json first.'); process.exit(1); }
  const want = val('--sheet') || cfg.sheetName || '';
  if (want) { const c = await require('./tabs').chooseTab(api, want); TAB = c.name; log(`Working on tab "${TAB}" (you said "${want}": ${c.why})`); } else log('No --sheet given: working on the FIRST tab.');
  const cap = Number(s.dailyCap) || 25, sentLog = readLog(), sentToday = sentLog.filter(e => e.date === today() && !e.test).length;
  const limit = Math.min(Number(val('--limit')) || cap, TEST || DRY ? 1000 : Math.max(0, cap - sentToday));
  const only = val('--rows') ? val('--rows').split(',').map(Number) : null;
  log(`${DRY ? 'DRY RUN' : TEST ? 'TEST MODE (all mail goes to ' + s.user + ')' : 'LIVE'} | sent today: ${sentToday}/${cap} | this run max: ${limit}`);
  const { rows } = await api('approved');
  const todo = rows.filter(r => !only || only.includes(r.row));
  if (!todo.length) { log('No rows with status ready + approve yes.'); return; }
  const t = DRY ? null : nodemailer.createTransport({ host: s.host || 'smtp.gmail.com', port: s.port || 465, secure: (s.port || 465) === 465, auth: { user: s.user, pass: String(s.pass).replace(/\s+/g, '') } });
  let n = 0;
  for (const r of todo) {
    if (n >= limit) { log('Limit reached, stopping.'); break; }
    const slug = slugify(r.name), out = path.join(ROOT, 'clinics', slug, 'out'), to = String(r.contact_email || '').trim();
    const subject = String(r.email_subject || '').trim(), body = String(r.email_body || '').trim();
    const vid = ['scroll.mp4', 'scroll.webm'].map(f => path.join(out, f)).find(f => fs.existsSync(f)), shot = path.join(out, 'screenshot.jpg');
    const why = !EMAIL_RE.test(to) ? 'no valid contact_email' : !subject || !body ? 'no email draft' : /[{}\[\]]/.test(subject + body) ? 'placeholder text in draft'
      : !vid ? 'video missing' : !fs.existsSync(shot) ? 'screenshot.jpg missing' : !TEST && sentLog.some(e => !e.test && e.row === r.row && e.name === r.name) ? 'already sent (sent-log.json)' : '';
    if (why) { log(`SKIP row ${r.row} ${r.name}: ${why}`); continue; }
    const dest = TEST ? s.user : to, subj = TEST ? `[TEST for ${to}] ${subject}` : subject;
    if (DRY) { log(`WOULD SEND row ${r.row} ${r.name} -> ${to} | "${subject}" | ${path.basename(vid)} ${(fs.statSync(vid).size / 1048576).toFixed(1)} MB + screenshot (inline, 2 halves) ${(fs.statSync(shot).size / 1048576).toFixed(1)} MB`); n++; continue; }
    try {
      const pair = path.join(out, 'screenshot-split.jpg'); await splitShot(shot, pair);
      const info = await t.sendMail({ from: `"${s.fromName || T.sender.name}" <${s.user}>`, to: dest, replyTo: s.user, subject: subj, text: body, html: toHtml(body, 'preview-halves'),
        attachments: [{ filename: `${slug}-redesign-preview${path.extname(vid)}`, path: vid }, { filename: 'preview.jpg', path: pair, cid: 'preview-halves', contentDisposition: 'inline' }] });
      log(`SENT row ${r.row} ${r.name} -> ${dest}`, TEST ? '(test)' : '', info.response); n++;
      const entry = { date: today(), at: new Date().toISOString(), row: r.row, name: r.name, to: dest, test: TEST }; sentLog.push(entry); fs.writeFileSync(LOG, JSON.stringify(sentLog, null, 2));
      if (!TEST) await api('update', { row: r.row, fields: { status: 'sent', qa_notes: (String(r.qa_notes || '') + ` | SENT ${entry.at} to ${to}`).slice(0, 1500) } })
        .catch(e => log('WARNING: sent, but the sheet update failed (it is in sent-log.json, will not be sent twice):', e.message));
      if (n < limit && todo.indexOf(r) < todo.length - 1) { const gap = TEST ? 3 : 60 + Math.floor(Math.random() * 90); log(`waiting ${gap}s...`); await sleep(gap * 1000); }
    } catch (e) { log(`FAILED row ${r.row} ${r.name}: ${e.message}`); }
  }
  log(`Done. ${DRY ? 'Would send' : 'Sent'}: ${n}`);
})().catch(e => { console.error('ERROR', e.message); process.exit(1); });
