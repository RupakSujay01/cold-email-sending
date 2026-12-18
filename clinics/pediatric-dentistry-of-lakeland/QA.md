# QA — Pediatric Dentistry of Lakeland (https://mydrerin.com/)

Build OK, verify PASS, render OK (all images load). Screenshot viewed: hero 3 lines, no overflow, no broken images. Video not rendered (headless task).

## Sections
- Nav: REAL. Logo `img/logo.png` from https://mydrerin.com/wp-content/uploads/2017/06/pediatric-dentistry-of-lakeland-dentist-in-lakeland-fl.png, kind **full** (mascot + readable name). The logo is nearly square so it renders small (34px max-height) in nav and footer — template limit, not changed.
- Hero: REAL. Own reception photo (office tour gallery, 0014.jpg). The site's header strip photo (inner4.jpg, a stock family) was NOT used.
- Services: REAL but derived. The site's Services page lists no individual treatments. The 4 services come from the Learning Center page: check-ups with cleaning/polish/fluoride, dental sealants, custom mouthguards, dental trauma care (knocked-out tooth). Flag for human review.
- About: OMITTED (no real figures).
- Selector: OMITTED (no 4 real treatments).
- Team: OMITTED (staff page has names but no photos).
- Reviews: REAL, from the site's own testimonials (home page), labelled "Patient review". Rating 4.9 is the Google Maps rating of both listings. **Count unknown -> reviewCount "XXX".**
- Locations: REAL, 2 locations -> "Find us now" cards (no map needed). Photos: north = storefront (Office Tour 0089.jpg), south = office interior (0016.jpg). The site does not say which office each photo shows — flag.
- Footer: REAL. Follow us = Facebook (https://www.facebook.com/myDrErin/). No consult pills, no Terms. Email empty (none found on site).

## Prices
None used. No selector. No prices anywhere. Consistency n/a.

## Photos
All from mydrerin.com: logo.png, tour14.jpg (hero), tour89.jpg, tour16.jpg (office tour gallery, /wp-content/uploads/photo-gallery/Office Tour/). No stock used.

## Reviews verbatim check
Script check against the saved home page text: all 4 quotes are exact substrings (Dakota H., Bryce T., Charles S., Paisley B.). Stars: the site shows "(5 out of 5)" for each, so 5 is source-shown. The left panel says "verified Google reviews" while the quotes come from the website — mismatch to review once the real count is known.

## Map pin
n/a (2 locations, no map). Addresses from /lakeland-north/ and /lakeland-south/ pages.

## BLOCKERS
- Google review count unknown (Maps shows 4.9 but no count was readable) -> reviewCount "XXX". Do not send.
- Services are derived from the Learning Center, not a services list — human review.
- Location photos not confirmed per office.
- No contact email found on the site (footer email empty; outreach toEmail empty).
