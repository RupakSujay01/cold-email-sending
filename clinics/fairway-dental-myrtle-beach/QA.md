# QA — Fairway Dental (Myrtle Beach)

Build: `build.js` OK, `verify.js` PASS (4 warnings: tabs have no price -> np fallback, intended). Screenshot viewed: hero 3 lines, no overflow, all images load, Visit us 3-column with map + Open in Maps.

## Sections
- Nav: REAL (Home, Services, About us, Contact, Book).
- Hero: REAL text; photo = clinic's own website banner (https://irp.cdn-website.com/0f7f7a12/DESKTOP/jpg/banner1.jpg). It is a stock-style family photo, FLAGGED (no office photos on the site).
- Services (4): REAL — Family dentistry, Cosmetic dentistry, Dental implants, Sedation dentistry (from site menu + pages family-dentistry, cosmetic-dentistry, implants, sedation).
- About: REAL facts — 4.9 Google rating (Google Maps listing), 4 days open/week (Mon–Thu 8–5, Fri closed, site), 9 treatment areas (site Services menu). Photo = FALLBACK: site stock image smiling-family-on-beach.png.
- Selector: REAL (4 treatments, bullets paraphrase the clinic's own service pages). All prices FALLBACK `np` ("Call for today's special"): the clinic publishes no prices.
- Experts band: OMITTED — the Meet the Team page has 6 staff names but no photos could be found.
- Reviews: OMITTED — site Testimonials page shows only the heading "Patient Reviews" (no review text); Google reviews text could not be read.
- Visit us (1 location): REAL address 960 Cipriana Dr., #B6, Myrtle Beach, SC 29572. Location photo = FALLBACK (same site stock family image; no storefront photo available).
- Footer: REAL phone/email; Follow us = Facebook, YouTube (real links on site); no consult pills; Terms omitted.

## Prices
None used. Source checked: site service pages and financing menu — no prices. Consistency: n/a.

## Photos
- hero: img/banner1.jpg.jpg — fairwaydentalmb.com banner (flagged stock-style)
- about + location: img/family.png.png — fairwaydentalmb.com smiling-family-on-beach.png (flagged)
- map: img/map.jpg — OpenStreetMap via tools/mapimg.js at 33.760808, -78.813982 (lat/lon from the site's own Google map link)

## Reviews
No reviews published. Stars note: n/a. reviewCount kept "XXX" (Google rating 4.9 seen on the Maps search result, count not readable) — it is not displayed because the reviews section is omitted.

## Map pin
Viewed: blue pin sits on the business park between Highway 17 and Cipriana Dr, matching the pin on the clinic's own site map.

## Logo
No logo image used (kind: none). The site logo is white-only and would be invisible on the footer's white pill; template shows tooth icon + "Fairway Dental".

## BLOCKERS
- Google review count unknown (reviewCount "XXX"); not shown on the page now, but flagged per the rules.
- Hero/about/location photos are the clinic's stock-style images, not real office photos (flagged FALLBACK).
- No team photos and no readable reviews: those sections omitted.
