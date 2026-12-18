// node runner/test/email-test.js  — checks the email rules on made-up data. Sends nothing.
const fs = require('fs'), os = require('os'), path = require('path');
const { buildEmail } = require('../email');
const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'email-test-'));
const good = { clinic: 'Sample Dental', city: 'Springfield', hasWebsite: true,
  observation: 'One of your patients wrote that you answered every question before starting, which made the visit feel calm.',
  evidence: 'Site testimonial: "answered every question before starting"',
  siteNote: 'On a phone, your opening hours take a fair bit of scrolling to find.',
  siteEvidence: 'Home page at 390px: hours appear only in the footer.' };
const noSite = { clinic: 'Corner Dental', city: 'Springfield', hasWebsite: false,
  observation: 'Several patients mention how gentle you are with nervous children.', evidence: 'Google reviews: "so gentle with my kids"' };
function clinic(slug, qa, reviews = [{ quote: 'x' }]) {
  fs.mkdirSync(path.join(tmp, slug));
  fs.writeFileSync(path.join(tmp, slug, 'data.json'), JSON.stringify({ hero: { image: 'img/hero.jpg' }, about: { image: 'img/about.jpg' }, locations: [{ image: 'img/loc1.jpg' }], reviews }));
  fs.writeFileSync(path.join(tmp, slug, 'QA.md'), qa);
}
clinic('sample', '| Hero | REAL | Clinic photo |\n| Selector | FALLBACK price text | - |\nNo stock photos.');
clinic('stock', '| About | REAL text, FALLBACK photo | - |');
clinic('noreviews', '| Hero | REAL | Clinic photo |', []);
fs.mkdirSync(path.join(tmp, 'other-clinic'));
fs.writeFileSync(path.join(tmp, 'other-clinic', 'email.json'), JSON.stringify({
  observation: 'Your patients say the whole family feels welcome from the moment they walk in.',
  siteNote: 'Your website does not show your patient reviews anywhere, so new visitors miss them.' }));

const cases = [
  ['good, with website', good, true],
  ['good, no website', noSite, true],
  ['"freedom" passes', { ...good, observation: 'One of your patients wrote that your payment options gave them the freedom to start treatment right away.' }, true],
  ['price fails', { ...good, observation: 'One of your patients wrote that a cleaning with you costs only $49, which surprised them.' }, false],
  ['"best" fails', { ...good, observation: 'One of your patients wrote that you are the best dentist they have ever visited in town.' }, false],
  ['"free" fails', { ...good, observation: 'One of your patients wrote that the first consultation with you was free of charge.' }, false],
  ['missing siteNote fails', { ...good, siteNote: undefined }, false],
  ['missing evidence fails', { ...good, evidence: 'ok' }, false],
  ['duplicate sentence fails', { ...good, siteNote: 'Your website does not show your patient reviews anywhere, so new visitors miss them.' }, false],
  ['tone word fails', { ...good, siteNote: 'Your website looks outdated when it is opened on a phone.' }, false],
  ['"stress-free visit" passes', { ...good, observation: 'One of your patients wrote that you turned a scary extraction into a stress-free visit.' }, true],
  ['"free whitening" fails', { ...good, observation: 'One of your patients wrote that they got free whitening after their first visit with you.' }, false],
  ['"[needs ...]" fails', { ...good, siteNote: '[needs a real check of the site]' }, false],
  ['"[TODO" in clinic name fails', { ...good, clinic: 'Sample [TODO Dental' }, false],
  ['placeholder fails', { ...good, siteNote: 'On a phone, {thing} is hard to find.' }, false],
];
let failed = 0;
for (const [name, info, shouldPass] of cases) {
  const r = buildEmail(info, 'https://example.invalid/p/x/', { slug: 'sample', clinicsDir: tmp });
  const ok = (r.problems.length === 0) === shouldPass; if (!ok) failed++;
  console.log(`${ok ? 'PASS' : 'FAIL'} ${name}${r.problems.length ? '  [blocked: ' + r.problems.join('; ') + ']' : ''}`);
}
const a = buildEmail(good, 'L', { slug: 'sample', clinicsDir: tmp }).body, b = buildEmail(noSite, 'L', { slug: 'sample2', clinicsDir: tmp }).body;
for (const [name, ok] of [['paragraph 2 = observation + siteNote', a.includes(`caught my eye. ${good.observation} ${good.siteNote}\n`)],
  ['old fixed sentences gone', !a.includes('Patients clearly like you')],
  ['no-website email has no siteNote', b.includes(`${noSite.observation} That's a great reputation to have.`)]]) {
  if (!ok) failed++; console.log(`${ok ? 'PASS' : 'FAIL'} ${name}`);
}
for (const [slug, want] of [['sample', 'own'], ['stock', 'current'], ['noreviews', 'current'], ['missing-folder', 'current']]) {
  const r = buildEmail(good, 'L', { slug, clinicsDir: tmp });
  const text = want === 'own' ? "using your own photos and your patients' words" : "using what's on your current site, just to see";
  const ok = r.claim.variant === want && r.body.includes(text); if (!ok) failed++;
  console.log(`${ok ? 'PASS' : 'FAIL'} photo wording for ${slug}: ${r.claim.variant} (${r.claim.reason})`);
}
fs.rmSync(tmp, { recursive: true, force: true });
console.log(failed ? `\n${failed} FAILED` : '\nALL PASS'); process.exit(failed ? 1 : 0);
