# QA — Eastside General Dentistry (Spartanburg, SC)
Build OK, verify PASS (template untouched), render OK (all images load, hero 3 lines, nothing overflowing). Video not rendered.

## Sections
- Nav: REAL (text logo "Eastside General"; see Logo)
- Hero: FALLBACK — image is the clinic website's own hero (https://eastsidegeneraldentistry.com/), but it is a franchise stock-style photo, not a photo of the office
- Services (4): REAL — Restorative, Preventative, Cosmetic, Emergency (https://eastsidegeneraldentistry.com/our-services)
- About: REAL stats (4.8 rating, 795 reviews from site header + Google Maps 4.8; "18 years" = Dr. Hill's private practice experience, /meet-our-team). Photo: FALLBACK stock from the site (what-to-expect page)
- Selector: REAL treatments (crowns, dentures, cleanings & exams, scaling & root planing; bullets paraphrase the clinic's own service pages). Prices: none published
- Team: OMITTED — only one named doctor (Dr. James D Hill); need ≥2
- Reviews: OMITTED — Google reviews page blocked (captcha), no testimonials on the site, Facebook shows no review text
- Visit us: REAL address/map; location photo FALLBACK stock (site's own marketing photo, loc.jpg)
- Footer: REAL — Facebook (facebook.com/224574550923619) and Instagram (instagram.com/eastsidegeneraldentistry) links on site; Terms page exists (/terms-and-conditions); consult pills omitted

## Prices
No prices used. Payment page (/payment-options) says pricing is given after the first exam; np text "Priced after your exam" used on all 4 tabs. Consistent.

## Photos
hero.jpg, about.jpg, loc.jpg: downloaded from the clinic's website (mktgcdn), stock-style, flagged. No staff photos used.

## Reviews
No reviews in data.json, so verbatim check n/a. reviewCount 795 and rating 4.8 are from the site header ("Rating: 4.8 · 795 reviews", linked to Google reviews) and Maps shows 4.8.

## Map
Pin at 34.9775008, -81.8736112 (from Google Maps URL), viewed: pin sits on East Main Street (US 29). mapUrl = Google Maps listing.

## Logo
No logoImg. The logo on the site is the Orahh Care / AARP community badge, not the clinic's own logo, so it was not used. Text logo shown.

## Other flags
- Email shown (EastsideGeneralDentistry@HeartlandDentalCare.com) is from the clinic's Facebook page; domain belongs to its support organisation.
- Hours shown: Mon–Thu 8–5 (Fri–Sun closed) per site.

## BLOCKERS
none (note: hero/about/location photos are flagged stock; reviews and team omitted for lack of real data)
