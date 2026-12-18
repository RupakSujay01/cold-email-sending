# TEMPLATE-SPEC — Dental Homepage Template FINAL v1.1 (FROZEN 2026-12-11)
File: `template/index.html`. Integrity: `template/TEMPLATE.sha256` (template shell) + `FREEZE.sha256` (all frozen files). v1.0 archived untouched in `template-v1.0/`.

---
## 0. FREEZE RULE (read first, every time)
> **THIS TEMPLATE AND THESE INSTRUCTIONS ARE FINAL. NO CHANGE — NOT EVEN A SMALL ONE — IS ALLOWED.**
> Every clinic gets the **exact same template**: same sizes, same elements, same fonts, same colours, same section order, same animations, same illustrations, same fixed words, same variants. **Only the clinic's content changes**, and only inside `clinics/<name>/data.json` (+ that clinic's own `img/`).

**Frozen (never edit):** `template/index.html`, `template/TEMPLATE.sha256`, `docs/TEMPLATE-SPEC.md`, `CLAUDE.md`, `README.md`, `tools/*.js`, `data/demo-brightline.json`, `FREEZE.sha256`.
**Forbidden examples:** changing any px/%/gap/padding/radius/border/shadow; any font, weight, size, line-height; any colour or gradient; re-ordering, adding, renaming or restyling a section; changing a fixed label; changing animation timing; redrawing an SVG; "fixing" an overflow with CSS; inventing a new layout variant; per-clinic colours (§14); editing the validator or the integrity checks to make a page pass.
**Allowed:** the clinic's `data.json` values; the clinic's own images; omitting a whole section when the clinic has no real content for it (§9); trimming copy to fit (§11).
**Content does not fit?** Shorten it, choose another real photo, or omit the section. The template never bends.
**Think the template needs a change?** STOP and ask the owner. A change = a new separate version folder (v1.2…) created only on explicit approval; frozen versions are never overwritten.
**Enforcement:** `build.js` and `selfcheck.js` verify the lock and `FREEZE.sha256`; `verify.js` must PASS on every delivered page.

## 1. Purpose
One-page redesigned homepage per dental clinic, used in cold emails (full-page screenshot + ~14 s scroll video). Concept redesign — never presented as the clinic's real site. English only. Nothing invented: no prices, reviews, staff, stats or facts that the clinic did not publish.
Inspiration (originals in `reference/inspiration/`): JKV=Cavex (skeleton), SDS=CareDent (experts), DSC=GlowDent (reviews), four maroon screenshots = treatment/price selector, Otto = footer.

## 2. Architecture
Single HTML file, all CSS inline, content from `<script id="clinic-data" type="application/json">`, vanilla JS renders into `<main id="app">`. Fonts (Google Fonts, needs internet): **Anton** (headings, uppercase via CSS), **Inter** (body), **Plus Jakarta Sans** `--ui` (nav, selector, names, footer), **Instrument Serif italic** (review highlights `*word*`). `?static=1` or reduced-motion => `html.static`, no motion (screenshots). Mobile: `@media(max-width:900px)` stacks everything. Design widths checked: 1440, 1920, 390.

## 3. Design tokens
```
--navy:#0E1B3D  --brand:#2A55E5  --accent:#8FB0F7  --lilac:#B9A4F4  --green:#5FCB8B  --ink:#0E1B3D  --r:16px
--ui:'Plus Jakarta Sans',Inter,system-ui,sans-serif      body background = navy
Selector maroon: section #2B0F19 · panel #381925 · price/button/dots #8B2D4B · pink #E7A3B8
Light card / experts band: #F3F5FB     Outline (selector, about, reviews, Visit us/Find us): 2px #000 + 0 14px 34px rgba(0,0,0,.38)
Frame: max-width 1556, margin 24px auto 0, padding 0 28px, gap 10;  .frame.s margin-top 28
```

## 4. Sections, in fixed order
| # | Section | Present when | Variants (all frozen) |
|---|---|---|---|
| 1 | Nav | always | logo: none / mark / full (§5) |
| 2 | Hero | always | — |
| 3 | 4 service tiles | always, exactly 4 | — |
| 4 | About (title + 1–3 stats + photo) | real facts exist | omitted |
| 5 | Selector (maroon, 4 tabs) | exactly 4 real treatments | omitted; visuals arch / shade / tooth |
| 6 | Experts band | ≥2 named staff with real photos | 2–5 circles; omitted |
| 7 | Reviews | ≥2 real reviews + real rating & count | 2–5 reviews; omitted |
| 8 | Visit us / Find us | ≥1 location | 1 location = "Visit us" 3-column; 2–3 = "Find us now" cards |
| 9 | Footer | always | Follow us / consult pills / Terms each optional |
Every optional section can be omitted independently (tested: any combination renders without errors).

## 5. Nav and LOGO RULES
Nav grid `130px 1fr 150px` (210px when a `full` logo is used, desktop only), gap 9, height 48. Links 13px/600 gap 42 (Plus Jakarta). "Call now" button bg accent 700/13px.
Data: `clinic.logoImg` (path) + `clinic.logoKind` (`"mark"` | `"full"`), both together (build fails otherwise). The template NEVER generates the clinic name next to a logo image.
- **No logoImg:** generic tooth icon + `clinic.logo` text.
- **`mark`** (symbol only, no readable name): placed in the **exact centre** of the 130 x 48 box (centre offset 0/0, tested).
- **`full`** (icon + name / wordmark, with or without tagline): box widens to 210 x 48, logo centred, max-height 34px, aspect kept (offset 0/0, tested). Unsure -> `full`.
- Image prep: the clinic's real logo only, never redrawn/recoloured; trim whitespace and stray marks; PNG ~900px wide, transparent if available; `clinics/<name>/img/logo.png`.
- Footer: same logo on a white rounded pill, height 34px (so dark logos stay readable), left aligned; phone/email below.
- Always inspect the nav + footer crop: fully visible, not cropped, centred.

## 6. Hero, services, about
- **Hero:** height **551px**; h1 Anton **100px**, line-height .92, **max 3 lines** (≤12 chars each); sub 12px uppercase (max-width 140); white CTA bottom-right; gradient overlay; `hero.image`, `hero.pos`. Prefer a real clinic photo (wide, interior or exterior).
- **Services:** 4 columns, gap 9, tile height 290, padding 20, h3 Anton 32px, p 12.5px, arrow button 36px. Colours by slot: `accent`, `white`, `lilac`, `green`.
- **About:** one tile `5fr 7fr`, padding 12, min-height 430, h2 64px, 3 stats (Anton 36px, count-up) — 1–3 stats allowed, photo inset radius 12, outline.

## 7. Selector (maroon)
Padding 36, h2 48px, lead 14px; 4 tabs (grid ×4 gap 10; label 15/700, sub 11.5); panel `1fr 1fr` gap 12; visual min-height 360, svg max 316; card padding 22/32, title, `pre`, price 46/800 count-up, 3–4 bullets 14px, maroon pill CTA. Height measures **632px** on every tab. Auto-advance 3400 ms.
Visuals (SVG, never redrawn): `arch` (implants; `active` upper|lower|both, `up[]`,`low[]` highlighted teeth indices 0–13; `tray:true` = clear aligners), `shade` (slightly yellow tooth -> arrow -> same tooth white, plain, 5 shade pills, no glow), `tooth` (check-up tooth). Mapping: implants -> arch; whitening/veneers/cosmetic -> shade; braces/aligners -> arch+tray; everything else -> tooth.
Prices: `price` only when copied from the clinic's own sources and **consistent across the clinic's pages**; conflicting or missing -> `price:""` and `np` text ("Ask for today's special" / "Call for today's special" / "Free consultation"). Fewer than 4 real treatments -> omit the selector.

## 8. Experts, reviews, Visit us / Find us, footer
- **Experts band:** full-width #F3F5FB strip, 2px #000 top/bottom, padding 60/64, h2 54px, `--n` circles (≤5, max 190px, 1px border), names Plus Jakarta 16/700, role 12.5, years pill. Real staff photos only; `pos`, `zoom:[scale,fx,fy]`. Member without photo is dropped.
- **Reviews:** own navy frame, grid `340px 1fr`, min-height 400, outline; left lilac panel: Anton 80px overall rating "/5", 5 stars, "N verified Google reviews"; right: quote Inter 34/500 with Instrument Serif highlights, initials avatar, two 44px circular arrows (no text/counter), fade 0.45s, auto 5200 ms.
- **Find us now (2–3 locations):** own frame, tile with outline, centred one-line Anton 56px heading, `repeat(n,300px)` gap 28 cards (#F3F5FB, padding 8; photo 270, radius 10; city Anton 25; address+hours 12px; navy "Book your slot").
- **Visit us (exactly 1 location) — FROZEN 3-column layout:** tile with outline, columns `1fr 1.6fr .85fr`, gap 28, padding 34, min-height 480, columns stretch.
  - LEFT: "Visit us" on 2 lines (Anton 104px, line-height .9) at top; at bottom city (Anton 32), address (15px), full-width navy "Book your slot".
  - MIDDLE (dominant): the clinic's own location photo (storefront/building preferred) in light frame (#F3F5FB, padding 8, radius 10, min-height 420). `image`, `pos`.
  - RIGHT: small square (1:1) street map in the same light frame + directly below a full-width **brand-blue (#2A55E5) white-text "Open in Maps ↗"** button (`mapUrl` = clinic's Google Maps link). The map+button pair is **vertically centred in the section** (offset ≈0, tested). Fields `mapImage`, `mapPos`, `mapUrl`.
  - Make the map: `node tools/mapimg.js <lat> <lon> clinics/<name>/img/map.jpg 16 700 900` (OpenStreetMap tiles; blue pin exactly on the clinic; credit "© OpenStreetMap contributors" baked in). lat/lon from the clinic's Google Maps URL (`!3d<lat>!4d<lon>`). Always view the image: pin on the right street.
  - Fallback ONLY if a map cannot be made: "Opening hours" card from `hoursList` [[day,time],…] + phone (the build errors if neither map nor hoursList).
  - Opening hours are otherwise not shown on the page.
- **Footer (`.sitefoot`, never rename):** navy, padding 44/28/18; centred Anton 44px heading + accent pill button; divider; grid `1fr 2.4fr`: logo (§5) + phone/email; columns Menu (nav minus Home/Book, ≤4), Solutions (first 4 service titles), Follow us (only with social links), "Free consultation" pills (only if real); bottom: © name, "Terms & Conditions" only if `terms:true`.

## 9. Include / omit rules (the "brain") — never invent
- Always: nav, hero, 4 services, one location section, footer.
- **Services (exactly 4):** the clinic's four most prominent real services; if the clinic truly has fewer, flag for human review — never invent a service.
- **About:** only real figures (years open, rating, number of treatment areas, days open per week…); else omit.
- **Selector:** §7. **Team:** only named staff with real photos from the clinic, ≤5, never stock/silhouette/AI faces, `years` only if stated. **Reviews:** §12.
- **Location photo:** clinic's own > flagged stock (allowed, flagged FALLBACK). **Hero/About photo:** clinic's own > flagged stock. **Staff photos:** never stock.
- **Footer:** Follow us only real social links (a label without a real profile is a placeholder -> flag, prefer omit); consult pills only if the clinic really offers free consultations; Terms only with a real terms/privacy page.
- **Colours:** locked default palette. Brand-colour option (only `theme.accent` + `theme.navy`, from the clinic's real logo, contrast-checked, default fallback) is owner-approved in principle but NOT implemented: ask the owner before first use.
- **No-website clinics:** sources = Google Maps + social; omit what has no data.
- **Static/default information:** neutral UI text only (footer heading/button, selector title/lead, CTA labels, nav labels, social labels). Never default facts about the clinic: staff, stats, reviews/counts, prices, consult pills, Terms, people photos.

## 10. Data schema (the only editable thing)
`theme{navy,brand,accent}` (don't change) · `clinic{name,logo,logoImg?,logoKind?,city,phone,email,hours,rating,reviewCount}` · `nav[4-6]` (Home first, Book last) · `hero{lines[1-3],sub,cta,image,pos}` · `services[4]{title,desc,color}` · `about?{title,stats[1-3]{v,l},image}` · `selector?{title,lead,tabs[4]{label,sub,vis{type,active,up,low,tray},title,pre,price,np,bullets[3-4],cta}}` · `team?{title,members[2-5]{name,role,years,photo,pos,zoom}}` · `reviews?[2-5]{name,rating,src,quote}` · `locations[1-3]{city,addr,hours,image,pos,mapImage?,mapPos?,mapUrl?,hoursList?}` · `footer{heading,button,social[],consult[],terms}`. Omit an optional section by deleting its key. Demo: `data/demo-brightline.json`.

## 11. Copy length (demo ±20%)
Hero line ≤12 chars; service title ≤22, desc ≤80; about title ≤24; selector title ≤36, lead ≤110; tab label ≤20, sub ≤24; bullets ≤38; review quote ≤170; name ≤22; role ≤28; address ≤60.

## 12. Reviews — strict
1. Each quote is a **verbatim substring** of the source (same words, same punctuation). Allowed: whole consecutive sentences, or head/tail of a sentence without changing meaning. Never add/move punctuation, fix grammar or reword. Run a substring check against the saved source before publishing.
2. The big "4.8/5" in the left panel is the clinic's **overall** Google rating (same on every review, by design); the stars under each reviewer are that review's own rating.
3. Per-review stars: real only when the source shows them (Google). Website testimonials show none -> stars default 5, QA must say "stars not shown by source — assumed 5, flagged". Prefer real Google reviews when accessible.
4. "N verified Google reviews" needs the real Google count. Website testimonials are labelled "Patient review", never "Google review".
5. `reviewCount` never invented; unknown -> keep visible placeholder "XXX" and **do not send**.
6. ≥4★ only, 2–5 items, highlights `*…*` only on words that are in the quote, reviewer name as publicly shown, no faces (initials).

## 13. QA before every send (write `clinics/<name>/QA.md`)
Per section REAL / FALLBACK (flagged stock) / OMITTED; every price with source URL and a cross-page consistency check; every photo with source; reviews verbatim check + stars note; map pin checked; logo kind chosen; placeholders (XXX) = blocker. Then: `build` -> `verify` PASS -> render -> look at the screenshot (hero ≤3 lines, nothing overflowing, no broken images, nav/footer logo crop, Visit us section) -> video.

## 14. Open decisions (do not act without the owner)
Per-clinic brand colour (§9); automation workflow (links -> page -> video -> email) not built; exact font of the pricing screenshot is unknown (Plus Jakarta Sans is the match).

## 15. Change log
- v1.0 (2026-12-11): original final template.
- v1.1 (2026-12-11), owner-approved: optional logo image (mark/full); single-location "Visit us" 3-column layout with map + "Open in Maps"; bug fixes found in the final recheck: omitting About or Selector no longer crashes the page; the footer © line now fades in. Pages without the new optional fields render pixel-identical to v1.0 (tested). 
