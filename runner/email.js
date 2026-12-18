// Builds the cold-email draft for one clinic from clinics/<slug>/email.json + runner/email-template.json.
const fs = require('fs'), path = require('path');
const T = JSON.parse(fs.readFileSync(path.join(__dirname, 'email-template.json'), 'utf8'));
const CLINICS = path.resolve(__dirname, '..', 'clinics');
function fill(s, v) { return s.replace(/\{(\w+)\}/g, (m, k) => (k in v ? v[k] : m)); }
const str = x => (typeof x === 'string' ? x.trim() : '');
const wordCount = s => s.split(/\s+/).filter(Boolean).length;

// "free" only as a standalone word: "stress-free", "carefree" and "freedom" are fine
const BANNED = [/\$\s?\d/, /%/, /#1/, /(?<![\w\-‐‑])free(?![\w\-‐‑])/i, /\bbest\b/i, /\bguarantee[sd]?\b/i];
const TONE = /\b(outdated|out-of-date|ugly|old|old-fashioned|bad|badly|poor|poorly)\b/i;

// Share of the shorter sentence's distinct words that also appear in the other one.
const words = s => new Set(s.toLowerCase().replace(/[’']/g, '').match(/[\p{L}\p{N}]+/gu) || []);
function overlap(a, b) {
  const x = words(a), y = words(b);
  if (!x.size || !y.size) return 0;
  return [...x].filter(w => y.has(w)).length / Math.min(x.size, y.size);
}
function others(slug, clinicsDir) {
  if (!fs.existsSync(clinicsDir)) return [];
  return fs.readdirSync(clinicsDir).filter(s => s !== slug).flatMap(s => {
    try { return [{ slug: s, info: JSON.parse(fs.readFileSync(path.join(clinicsDir, s, 'email.json'), 'utf8')) }]; } catch { return []; }
  });
}

// True when email.json still has to be written (missing, unreadable, or a website clinic without a siteNote).
function needsEmail(dir, sheetEmail) { // a missing recipient (toEmail) only counts when the sheet has no contact_email either
  try { const i = JSON.parse(fs.readFileSync(path.join(dir, 'email.json'), 'utf8')); return (i.hasWebsite !== false && !str(i.siteNote)) || (!str(i.toEmail) && !str(sheetEmail)); }
  catch { return true; }
}

// May the email say "your own photos and your patients' words"? Only with reviews and no stock/fallback photo
// in hero, about or location (per data.json image names and QA.md). If it cannot be checked, the answer is no.
function photoClaim(dir) {
  const no = reason => ({ variant: 'current', reason });
  let data, qa;
  try { data = JSON.parse(fs.readFileSync(path.join(dir, 'data.json'), 'utf8')); qa = fs.readFileSync(path.join(dir, 'QA.md'), 'utf8'); }
  catch { return no('data.json or QA.md missing'); }
  if (!(data.reviews || []).length) return no('no reviews section');
  const images = [data.hero, data.about, ...(data.locations || [])].map(x => x && x.image).filter(Boolean);
  const named = images.find(i => /stock|demo|placeholder|fallback/i.test(i));
  if (named) return no('stock/fallback image name: ' + named);
  const files = images.map(i => path.basename(i).toLowerCase());
  for (const line of qa.split(/\r?\n/)) {
    const flags = line.replace(/\bno stock\b|fallback \(stock\):\s*none[^.|]*|fallback (price( text)?|logo)/gi, '');
    if (!/\b(stock|fallback)\b/i.test(flags)) continue;
    const section = line.startsWith('|') ? line.split('|')[1] : '';
    if (/\b(hero|about|visit|location|find)\b/i.test(section) || files.some(f => line.toLowerCase().includes(f)) ||
      /\b(hero|about|location)\b[^.|]*\bphoto|\bphoto[^.|]*\b(hero|about|location)\b/i.test(line)) return no('QA.md flags a stock/fallback photo');
  }
  return { variant: 'own', reason: 'reviews shown, no stock/fallback photo flagged' };
}

// info = { clinic, city, hasWebsite, observation, evidence, siteNote, siteEvidence }  link = preview page URL
// opts.slug = this clinic's folder (read for the photo/review check, and not compared with itself)
function buildEmail(info, link, opts = {}) {
  const problems = [];
  const need = (c, m) => { if (!c) problems.push(m); };
  const observation = str(info.observation), siteNote = info.hasWebsite ? str(info.siteNote) : '';
  need(info.clinic, 'clinic name missing'); need(info.city, 'city missing');
  need(observation.length >= 20, 'observation missing or too short');
  need(typeof info.hasWebsite === 'boolean', 'hasWebsite must be true/false');
  need(link, 'preview link missing');
  need(str(info.evidence).length >= 15, 'evidence missing or too short');
  for (const [name, text] of [['observation', observation], ['siteNote', siteNote]]) {
    if (/[{}]/.test(text)) problems.push(name + ' contains a placeholder');
    if (BANNED.some(re => re.test(text))) problems.push(name + ' must not contain prices, "free", "best", "#1", guarantees or percentages');
  }
  if (wordCount(observation) > 40) problems.push('observation too long (max 40 words)');
  if (info.hasWebsite === true) {
    need(siteNote, 'siteNote missing (no verified point about the current website)');
    need(str(info.siteEvidence).length >= 15, 'siteEvidence missing or too short');
    if (wordCount(siteNote) > 30) problems.push('siteNote too long (max 30 words)');
    if (TONE.test(siteNote)) problems.push('siteNote has an insulting or vague word (outdated/ugly/old/bad/poor)');
  }
  const clinicsDir = opts.clinicsDir || CLINICS;
  for (const o of others(opts.slug, clinicsDir)) {
    for (const [name, text] of [['observation', observation], ['siteNote', siteNote]]) {
      if (text && overlap(text, str(o.info[name])) > 0.6) problems.push(`${name} is too similar to the one for ${o.slug}`);
    }
  }
  const kind = info.hasWebsite ? T.withWebsite : T.noWebsite;
  const claim = info.hasWebsite ? photoClaim(path.join(clinicsDir, opts.slug || '.')) : null;
  const v = { sources: claim ? T.withWebsite.sources[claim.variant] : '', clinic: info.clinic, city: info.city, observation, site_note: siteNote, link,
    sender_name: T.sender.name, sender_email: T.sender.email, sender_address: T.sender.address };
  const subject = fill(kind.subject, v), body = kind.body.map(p => fill(p, v)).join('\n\n');
  const followup = T.followUp.body.map(p => fill(p, v)).join('\n\n');
  if (/[\[\]{}]/.test(subject + body + followup)) problems.push('placeholder or [bracketed] text left in email');
  return { subject, body, followup, problems, claim, words: wordCount(body) };
}
const EMAIL_RE = /^[^\s@<>,;"']+@[^\s@<>,;"']+\.[A-Za-z]{2,}$/;
// Recipient: the sheet's contact_email wins (you may correct it by hand); else email.json toEmail, which must appear in its evidence.
function pickRecipient(info, sheetEmail) {
  const s = str(sheetEmail); if (s) return EMAIL_RE.test(s) ? { to: s, problem: '' } : { to: '', problem: 'contact_email in the sheet is not a valid address: ' + s };
  const t = str(info.toEmail); if (!t) return { to: '', problem: "no email address found on the clinic's own pages (fill contact_email in the sheet and set status new)" };
  if (!EMAIL_RE.test(t)) return { to: '', problem: 'toEmail is not a valid address: ' + t };
  if (!str(info.toEmailEvidence).toLowerCase().includes(t.toLowerCase())) return { to: '', problem: 'toEmail has no matching evidence (the address must appear in toEmailEvidence)' };
  return { to: t, problem: '' };
}
module.exports = { buildEmail, needsEmail, photoClaim, pickRecipient, EMAIL_RE };
