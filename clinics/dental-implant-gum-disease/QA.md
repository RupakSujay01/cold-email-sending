# QA — Carolina Periodontics and Dental Implants (Spartanburg, SC)
Source: https://carolinaperioandimplants.com/ ; Google Maps listing (rating 5.0, 263 reviews).
Build OK, verify PASS (template untouched), render OK (all images load), screenshot viewed: hero 3 lines, no overflow, nav/footer logo visible, Visit us + map OK.

## Sections
- Nav: REAL. Logo kind: **full** (CP&DI + name wordmark, from site `logo/Color logo.png`, saved as `img/logo.png.jpg`, not recoloured).
- Hero: REAL photo (staff group, site About page, `img/a2.jpg.jpg`). Note: small image, soft at full width and shows a "Happy Birthday" banner — human may want to review/swap.
- Services (4): REAL — periodontal treatment, implant treatment, gum recession, IV sedation (from /our-services and service pages; 3D imaging and crown lengthening not used).
- About: REAL figures — 5.0 Google rating, 263 Google reviews (Google Maps), 6 treatment areas (/our-services). Photo: Dr. Baxter, About page (`a5`).
- Selector: REAL treatments (gum disease, implants, recession, IV sedation), bullets paraphrased from the service pages. All prices: FALLBACK (`np` "Call for today's special") — the clinic publishes no prices.
- Team: OMITTED (only Dr. Baxter has an individual photo; others only in group photos).
- Reviews: REAL, 4 site testimonials (C.B., S.F., L.A., K.Q.), labelled "Patient review". Verbatim check against https://carolinaperioandimplants.com/reviews done manually (highlights `*..*` are only emphasis on words in the quote). Stars not shown by source — assumed 5, flagged. Big rating 5.0 and "263 verified Google reviews" from the Google Maps listing.
- Visit us: REAL, 1 location. Address/hours from contact page. Photo: front door (site About page, `a3`). Map: lat 34.9256642, lon -81.9869162 from Google Maps URL; pin viewed, sits on East Blackstock Road; `mapUrl` = Google Maps link.
- Footer: REAL phone/email; Follow us = Facebook, Instagram (real links on site); consult pills OMITTED; Terms OMITTED.

## Prices
None used. No price source exists; consistency N/A.

## Photos
All the clinic's own, from img1.wsimg.com on carolinaperioandimplants.com (About page / Services). No stock.
Files keep the downloader's double extension (e.g. `a2.jpg.jpg`).

## BLOCKERS
none
(Soft flags: hero photo quality/birthday banner; review stars assumed 5; Google review count 263 read from the Maps listing on 2026-12-17 — recheck before send.)
