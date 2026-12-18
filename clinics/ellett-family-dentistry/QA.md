# QA - Ellett Family Dentistry (Spartanburg, SC)

Build OK, verify PASS, render + video OK. Screenshot checked: hero 3 lines, no overflow, nav/footer logo fully visible and centred, Visit us section OK, no broken images.

## Sections
- Nav: REAL (logo kind `full`, own logo from site, `img/logo.png`)
- Hero: FALLBACK - flagged stock photo (site's own Shutterstock image, shutterstock_215154289)
- Services (4): REAL - Teeth cleaning, Dental crowns, Dental implants, Cosmetic dentistry (descriptions condensed from https://ellettfamilydentistry.com/)
- About: OMITTED - no real figures published
- Selector: OMITTED - no real treatment detail/prices for 4 tabs
- Team: OMITTED - no named staff with real photos found
- Reviews: OMITTED - only 3 site testimonials; no Google rating or count readable (see BLOCKERS)
- Visit us (1 location): REAL address/phone; location photo FALLBACK (stock, shutterstock_2108002382 from the clinic site)
- Footer: REAL. Social labels Facebook/Instagram/LinkedIn exist as icons on the site (profile URLs not captured - flag). Terms = true (site has Privacy Policy page). Consult pills omitted.

## Prices
None used. No prices published; none shown.

## Photos
- Logo: https://ellettfamilydentistry.com/wp-content/uploads/2022/06/ellet-03.png
- Hero: site stock image (stock, flagged)
- Location: site stock image (stock, flagged); no photo of the actual building found
- Map: OpenStreetMap at 34.9438419, -81.9133226 (from Google Maps listing). Pin checked: on S Pine St / St Andrews St area, correct.

## Reviews
Not shown on the page. Site testimonials (Mary McAbee, Dr. Bedenbaugh, Monica Wienand) are on the homepage but no rating/count, no stars shown. Used only for the email observation.

## Data notes
- clinic.rating left empty, reviewCount "XXX" (unused since reviews are omitted).
- Hours not published on the site; hours field = "Call (864) 582-3031".

## BLOCKERS
- Google rating and review count could not be read (reviewCount "XXX"); reviews section omitted. Add real Google reviews + count if the section should appear.
- Hero and location photos are stock (no real clinic photos available); no photo of the actual building.
- Social profile URLs not captured (labels only).
