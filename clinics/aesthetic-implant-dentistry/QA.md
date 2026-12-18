# QA — Aesthetic & Implant Dentistry (Clearwater & Lakeland, FL)

Sources: https://www.aestheticimplantdentistry.com/ (blocked for plain fetch by Cloudflare; read via a mobile-browser profile), Google Maps listings for both offices. Build: OK, verify: PASS, render: all images load. Hero 3 lines, no overflow, nav/footer logo visible.

## Sections
- Nav: REAL (logo `full`, clinic's own logo.jpg from the site; JPG with white background, no transparent version available; ~293px wide, so slightly soft)
- Hero: FALLBACK — photo is the website vendor's stock image (pbhshosting.com photo561); the clinic has no own hero photo on the site. Flagged stock.
- Services (4): REAL — implants, crowns & veneers, biological dentistry, emergency care (all from the home page).
- About: OMITTED — no real figures usable (no years open, no verified count).
- Selector: REAL treatments (implants, veneers, whitening, Invisalign; bullets from the clinic's own treatment pages). Prices: none published → `np` "Free consultation" on all tabs ("Free consultations" listed on https://www.aestheticimplantdentistry.com/about-us/dr-aleksander-precaj/).
- Team: OMITTED — only one named doctor (Dr. Precaj); Meet the Staff page says "in development". Doctor photo is a casual selfie, not used.
- Reviews: OMITTED — site shows one testimonial (2019, truncated), Google count for Clearwater is unreadable, Lakeland is a separate listing (3.9, 26). Needs ≥2 reviews with a real overall rating and count.
- Locations (2 → "Find us now"): REAL addresses/phones. Photos FALLBACK: vendor stock images (photo562, photo563); no own location photos found. Hours line shows phone only (no consistent published hours).
- Footer: REAL name/phone; Follow us, consult pills, Terms OMITTED (no social links found, no terms page, only a disclaimer). Email empty: none found on the site.

## Prices
No prices on any page. All tabs use the `np` fallback. Consistency: n/a.

## Photos
- logo.jpg: https://www.aestheticimplantdentistry.com/wp-content/uploads/sites/6754/2024/11/AID-4-logo.jpg
- s561 (hero), s562, s563 (locations): website-vendor stock, pbhshosting.com/.../photo561|562|563_w2000_h900.jpg — FLAGGED STOCK.
- s564, s570, dr.jpg downloaded but not used.

## Reviews
None published on the page. Stars: n/a. Rating field 4.5 is the Clearwater Google listing rating (count not displayed).

## Map
Not needed (2 locations → Find us now cards, no map).

## Logo
`full` (icon + name wordmark).

## BLOCKERS
- Google review count unknown (Clearwater listing shows 4.5 with no count) → `reviewCount` kept "XXX" (not displayed while reviews are omitted, but unresolved).
- Hero and both location photos are stock (flagged); no own office photos found.
- No contact email found on the clinic's pages → email.json `toEmail` empty (needs_info).
- Logo is a small JPG with white background.
