# QA — The Mill Dental Care (Myrtle Beach, SC)
Source: https://themilldentalcare.com/ (home, /our-services, /meet-our-team), Google Maps cid listing. build OK, verify PASS, render OK (all images load).

## Sections
- Nav: REAL (text logo "The Mill", logoKind none — see Logo)
- Hero: REAL — storefront photo from the clinic site (img/hero.jpg). Lines: "Trusted / dental care / Myrtle Beach" (3 lines).
- 4 services: REAL — Restorative, Cosmetic, Dental implants, Emergency dentistry (all listed on /our-services).
- About: OMITTED (no real figures published).
- Selector: REAL treatments (implants, veneers, Invisalign, cleanings/exams), all with FALLBACK np text "Call for today's special".
- Team: REAL — Dr. Liena D Abreus (DDS), Dr. James R Robinson (DMD), photos from the clinic's /meet-our-team page. Pill text: "Speaks Spanish and English" (team page), "Comfort-focused care" (team page). No years stated.
- Reviews: OMITTED — Google reviews page is behind a captcha, the site shows no testimonial text.
- Visit us: REAL — 1 location, 148 Sapwood Rd, Ste 103, Myrtle Beach, SC 29579; storefront photo (same clinic photo as hero, different crop); map.
- Footer: REAL — Facebook, Instagram links exist on site; Terms page exists; consult pills omitted.

## Prices
None shown. No prices published on the site pages read. All tabs use np fallback. Consistency: n/a.

## Photos
- hero.jpg / location: https://a.mktgcdn.com/p/3MGn4ddEl2w2chdsMsf4cgwyFC7fEl5PULYKGaSStBU/1920x1080.jpg (clinic home page)
- team1.jpg, team2.png: clinic /meet-our-team (heartland-dental doctorphotos CDN)
- Not used: stock handshake photo (teamgroup.jpg, from team page, generic stock) and Orahh Care/AARP badge (logo.png, third-party badge, not the clinic's logo). Stray files in img/ (hero.jpg.jpg etc. from a naming mistake) are unused.

## Reviews
No reviews on the page, so no verbatim check needed. Rating 4.7 (Google Maps listing). Site header shows "876 reviews" next to a Google reviews link; stored in clinic.reviewCount but not displayed (reviews and about sections omitted). Not independently confirmed as Google count.

## Map
Pin at 33.752156, -78.868778 (from Google Maps listing), viewed: pin sits at Sapwood Road at the Mill shopping area. mapUrl = https://maps.google.com/maps?cid=18228582677539716302

## Logo
No clinic logo file obtainable (site header logo only served as white-reversed Heartland asset, which would vanish on the white footer pill). Text fallback "The Mill" used. FLAG: optionally supply real logo later.

## Clinic email
No general clinic email found on the site (only Privacy@mydentalmail.com, a corporate privacy address). clinic.email left empty.

## BLOCKERS
- Google review count not confirmed (876 from site, unverified as Google); not displayed.
- No real reviews collected (Google blocked); reviews section omitted — page weaker.
- No clinic logo image (text fallback).
- No clinic email address found for outreach.
