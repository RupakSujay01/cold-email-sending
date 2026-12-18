# QA — Dunes Dental Services (Surfside Beach, SC)
Source: https://www.dunesdentalservices.com/ (home, contact-us, meet-the-team, services, testimonials, service pages), Google Maps link (coordinates only).
Build: OK, verify PASS, render OK (all images load), video rendered. Screenshot checked: hero 3 lines, no overflow, nav/footer logo visible and centred, Visit us 3-column OK.

## Sections
- Nav: REAL (logo `full`, clinic's own logo2.png; wordmark with tagline-less icon+name).
- Hero: REAL photo (op1.jpg, treatment room, from /services/). Note: portrait low-res image cropped wide — slightly soft. Headline "Dentistry that feels like family" paraphrases a review ("make me feel like family") — copy, not a factual claim.
- Services (4): REAL — Cleanings & exams, Dental implants, Veneers, Teeth whitening (from /services/ and service pages).
- About: OMITTED (no suitable real photo; stats would duplicate rating/count).
- Selector: REAL treatments (implants, whitening, veneers, cleanings), bullets from the clinic's service pages. All prices FALLBACK `np` text (no prices anywhere on site; consistent = none published). Visuals: arch / shade / shade / tooth.
- Team: REAL — Dr. Alina Rose, Cathy (Office Manager), Brittney (RDH); photos from /meet-the-team/. `years` omitted (empty). Only first names are published for staff.
- Reviews: REAL, 4 reviews from the testimonials page widget (Google reviews shown on clinic site).
- Visit us: REAL, 1 location, photo FALLBACK-ish (clinic's own exterior photo, see flag), map made.
- Footer: REAL; Follow us omitted (no confirmed profile URLs read), consult pills omitted, terms omitted.

## Prices
None used. Source pages checked: /services/, /dental-implants/, /teeth-whitening/, /veneers/, /cleanings/ — no prices on any. Consistent (none).

## Photos
- logo.png: https://www.dunesdentalservices.com/wp-content/uploads/2020/10/logo2.png (logo kind: full)
- op1.jpg (hero): /wp-content/uploads/2020/10/Op1-683x1024.jpg
- exterior.jpg (location): /wp-content/uploads/2020/11/Alina-Cretu-Office-Exterior.jpg — FLAG: building shows a "BEAZER HOMES" sign (shared building, Suite 106). Consider swapping for a different photo.
- alina.jpg, cathy.jpg, brittney.jpg: /meet-the-team/ (alina photo is low-res, 567px)
- map.jpg: OpenStreetMap via tools/mapimg.js at 33.6306741, -78.9956216 (from Google Maps URL).

## Reviews verbatim check
All 4 quotes (Nour Singer, Sandra Meilink, Patricia Broderick, Constantin Popa) checked as exact substrings of the saved testimonials page text: true. Stars: individual star ratings not shown in the page text — assumed 5, flagged (owner replies thank for 5 stars/positive). Overall rating 5.0 and count 299 taken from the site's own widget ("5.0 Based on 299 reviews", "review us on"), not verified on the Google Maps listing.

## Map pin check
Pin sits on Sutter Drive / Griffith Drive off Highway 17, matching 100 Sutter Drive, Surfside Beach.

## BLOCKERS
- Review count 299 and rating 5.0 come from the clinic website's embedded review widget, not read directly from Google Maps (Maps page returned no review data) — verify before sending.
- Location photo shows another company's sign (Beazer Homes) — consider replacing.
