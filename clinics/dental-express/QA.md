# QA — Dental Express (Oklahoma City) — test run 1
Sources: Google Maps listing (maps.app.goo.gl/SPHZep7hKLyu9Tzy5), dentalexpressok.com (home, services, current-specials, testimonials, new-patients, contact-us).

| Section | Status | Notes |
|---|---|---|
| Nav / Hero / Footer | REAL | Name, phone, email, address from site + Maps. Hero photo = clinic's own waiting-room photo (site). |
| 4 services | REAL | Condensed from the site's 9 service categories. |
| About block | REAL | 4.8 = Google rating (Maps); 9 = service categories listed on the site; 5 = days open per week (contact page hours). Photo = clinic's own treatment room (site). |
| Selector | PARTIAL | See price conflicts below. |
| Team | OMITTED | Site has no team page or staff photos (doctors named only inside reviews). |
| Reviews | REAL (needs count; stars assumed) | 4 testimonials, verbatim (trimmed, meaning unchanged), from the site's Testimonials page. Labelled "Patient review", not "Google". **reviewCount is the placeholder "XXX": the Maps view available to me hides the review count. Needs the real number.** |
| Find Us (single-location layout) | REAL | Address from site + Maps; photo = storefront from Maps; small map (+ "Open in Maps" button linking to the Maps listing) = OpenStreetMap tiles, pin at the Maps coordinates (35.4348, -97.5619), credit on image. Hours not displayed in this layout. |
| Social / Terms / consult pills | OMITTED | None found on the site. |

## Price conflicts on the old site (human review before sending!)
| Item | Home | Current Specials | Services page |
|---|---|---|---|
| Single implant package | $3,999 | $3,999 | $2,999 |
| Whitening | $249 | $200 | $149 |
| Basic cleaning + x-rays | $145 | $109 | $99 |
| Full exam | $70 | $59 | $80 |
| Flawless Smile Plan | $299 | $299 | $200 |
Used: implants "$3,999" (2 of 3 pages agree) — FLAGGED. Whitening and exams: no agreement -> fallback text, no number shown. Free 6-month ortho evaluation agrees on all pages ("when you mention this ad").
Photo seen on Maps also shows a sign "$500 OFF implants" (storefront, small).

## Other flags
- Logo: clinic's own full logo shown alone (template v1.1). Static defaults used: footer heading/button, social labels Facebook/Instagram (no real URLs found - labels only, links are placeholders; remove if the clinic has none).
- Site is bilingual EN/ES; page is English only per rules.
- Colours: default blue/navy (brand-colour option not used; the clinic's logo is orange/blue).
- Photos: clinic's own (low-polish, yellow walls) — no stock used.

## Review audit (v2)
All 4 quotes now verbatim substrings of the testimonials page (2 earlier had added commas — fixed). The site shows NO star ratings per testimonial: stars show 5 as an assumption (FLAGGED). The big 4.8/5 on the left is the overall Google rating and is the same for every review by design.

## Final freeze recheck (v1.1)
Built on frozen template v1.1; verify PASS; all variants tested. Still blocking send: review count placeholder "XXX" (needs real Google count). Implant price $3,999 kept by owner decision (conflicts with $2,999 on the old Services page, noted above).
