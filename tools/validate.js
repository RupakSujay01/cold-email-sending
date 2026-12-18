// Content rules from docs/TEMPLATE-SPEC.md section 9. Returns {errors, warnings}.
module.exports = function validate(d) {
  const E = [], W = [], need = (c, m) => { if (!c) E.push(m); };
  const cl = d.clinic || {};
  ['name', 'city', 'phone'].forEach(k => need(cl[k], `clinic.${k} required`));
  need((d.nav || []).length >= 4 && (d.nav || []).length <= 6, 'nav needs 4-6 items (Home first, Book last)');
  if (cl.logoImg) need(['mark', 'full'].includes(cl.logoKind), 'clinic.logoKind required with logoImg: "mark" (icon only) or "full" (icon + name / wordmark)');
  if (cl.logoKind && !cl.logoImg) W.push('logoKind set but no logoImg');
  (d.reviews || []).forEach(r => { if (/\*[^*]*\*/.test(r.quote || '') === false) W.push(`review ${r.name}: no *highlight*`); });
  const h = d.hero || {};
  need(h.lines && h.lines.length >= 1 && h.lines.length <= 3, 'hero.lines must be 1-3 lines');
  need(h.image, 'hero.image required');
  (h.lines || []).forEach(l => { if (l.length > 12) W.push(`hero line too long (>12 chars): "${l}"`); });
  need((d.services || []).length === 4, 'exactly 4 services required (flag for human review if clinic has fewer)');
  (d.services || []).forEach(s => need(['accent', 'white', 'lilac', 'green'].includes(s.color), `service colour invalid: ${s.title}`));
  if (d.about) need((d.about.stats || []).length >= 1 && d.about.stats.length <= 3, 'about.stats 1-3 real figures only, else omit about');
  if (d.selector) {
    const t = d.selector.tabs || [];
    need(t.length === 4, 'selector needs exactly 4 tabs, else OMIT selector');
    t.forEach(x => {
      need(x.vis && ['arch', 'shade', 'tooth'].includes(x.vis.type), `tab vis.type invalid: ${x.label}`);
      if (!x.price) W.push(`tab '${x.label}': no real price -> must show fallback np text, never a guessed number`);
    });
  }
  if (d.team) {
    const m = d.team.members || [];
    need(m.length >= 2 && m.length <= 5, 'team needs 2-5 real named staff WITH real photos, else OMIT team');
    m.forEach(x => need(x.photo && x.name, `team member needs name+photo: ${x.name}`));
  }
  if (d.reviews) {
    need(d.reviews.length >= 2 && d.reviews.length <= 5, 'reviews need 2-5 real reviews, else OMIT reviews');
    need(cl.rating && cl.reviewCount, 'clinic.rating + reviewCount required with reviews');
    d.reviews.forEach(r => need((r.rating || 0) >= 4, `review ${r.name} below 4 stars`));
  }
  if (d.locations) {
    need(d.locations.length >= 1 && d.locations.length <= 3, 'locations 1-3');
    if (d.locations.length === 1) {
      const l = d.locations[0];
      need(l.mapImage || (l.hoursList && l.hoursList.length), 'single location needs mapImage (+mapUrl) - fallback hoursList only if no map can be made');
      if (l.mapImage) need(l.mapUrl, 'single location with mapImage needs mapUrl (Open in Maps link)');
    }
  }
  return { errors: E, warnings: W };
};
