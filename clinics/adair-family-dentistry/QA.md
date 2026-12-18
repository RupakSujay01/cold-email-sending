# QA — Adair Family Dentistry (Spartanburg, SC)

Build OK, verify PASS (template untouched), render OK (all images load). Screenshot reviewed: hero 3 lines, no overflow, nav/footer logo fully visible and centred, Visit us 3-column with map + Open in Maps, reviews render.

## Sections
- Nav: REAL (logo kind **full**, clinic's own logo from https://adairfamilydentistry.imgix.net/adairlogo1557593797.png)
- Hero: REAL — clinic's own homepage hero photo (https://adairfamilydentistry.imgix.net/hero421509562.jpg); copy from site text ("Dental care focused on you", "Personal attention and care – for every patient")
- Services (4): REAL — Family dentistry, Same-day crowns, Dental implants, Cosmetic dentistry (https://www.adairfamilydentistry.com/ and service pages)
- About: OMITTED (no real figures/stats published)
- Selector: OMITTED (no real prices or per-treatment details; not inventing)
- Team: OMITTED (site has an unnamed staff photo and a blurred dentist headshot; no named staff with photos)
- Reviews: REAL (website testimonials, labelled "Patient review")
- Visit us: REAL address/hours (https://www.adairfamilydentistry.com/our-office); location photo is FALLBACK — reuses the clinic's own hero image (no storefront photo found)
- Footer: REAL — Facebook and Instagram links exist on site; Terms = true (site has /privacy "Privacy & Legal" page); no consult pills; email left empty (none found)

## Prices
None used. No prices published; none invented.

## Photos
- hero.jpg: clinic's own site (hero421509562.jpg); also reused for location.
- logo.png: clinic's own site logo (adairlogo1557593797.png).
- map.jpg: OpenStreetMap via tools/mapimg.js at 34.9577007, -81.9097669 (from Google Maps listing URL). Pin viewed: sits on East Main Street, correct.
- staff.jpg downloaded but unused (unnamed staff).

## Reviews verbatim check
Sources: homepage testimonials https://www.adairfamilydentistry.com/ — Terrye F., Amber J., Susan O. Each quote is a consecutive substring of the original text (checked by eye against the fetched text; highlights *calming*, *very comfortable*, *nice experience* are words within the quotes). Stars not shown by source — assumed 5, flagged. Big rating 5.0 = value shown on the homepage next to the Google badge (not independently confirmed on Google Maps) — flagged.

## Map pin check
Pin on East Main St near Heywood Ave/Ivy St, matches 811 E Main St. mapUrl = Google Maps listing URL.

## BLOCKERS
- Google review count unknown: reviewCount kept as "XXX" (the 308 on PatientConnect365 is not the Google count). DO NOT SEND until real count is set.
- Overall Google rating 5.0 taken from the clinic homepage badge; confirm on Google before sending.
- Location photo is the hero image reused (no storefront photo) — flagged.
- No contact email address found on the clinic's pages (contact page has a form only); email.json toEmail is empty.
