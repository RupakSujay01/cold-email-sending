# QA: Forest Crossing Family Dental (built 2026-12-16)

Sources: https://www.forestcrossingfamilydental.com/ (home, services, testimonials, contact-us, meet-our-dentist), Google Maps listing (rating 4.9, address, coordinates).
build OK, verify PASS, render + video OK. Screenshot checked: hero 3 lines, nothing overflowing, no broken images.

## Sections
| Section | Status | Notes |
|---|---|---|
| Nav | REAL | logo kind **full** (icon + wordmark). Logo is a JPG with white background (site only offered that file, so the nav pill is white; fine) |
| Hero | REAL (site image, looks like stock) | family photo from the clinic's home page; sub from page title |
| 4 services | REAL | Comprehensive oral exam, Dental implants, Cosmetic dentistry (veneers, bonding), Crowns & bridges (same day crowns, root canals) – home/services pages |
| About | REAL | 4.9 Google rating (Maps); 15 services listed on /services.html |
| Selector | OMITTED | no real bullet content/prices for 4 treatments |
| Experts | OMITTED | one dentist (Dr. Maldonado); his site photo is a wedding photo, not used |
| Reviews | REAL text, count MISSING | 4 website testimonials |
| Visit us | REAL (photo FALLBACK) | map real; photo is a site image (patient with mirror), no storefront photo available |
| Footer | REAL | no social, no consult pills; terms true (privacy-policy page exists) |

## Prices
None published. No selector. No conflicts.

## Photos (clinic's own website, static.royacdn.com/Site-43ed558e-.../)
- logo.png.jpg: FCFD_logo_op.png (logo)
- hero.jpg.jpg: images/hf.jpg (hero; stock-looking, flagged)
- tech2.jpg.jpg: images/technology_img2.jpg (about; x-ray image)
- welcome.png.jpg: images/welcome_img.png (Visit us; stock-looking, flagged)
- map.jpg: OpenStreetMap, made with tools/mapimg.js

## Reviews
Source: /testimonials.html. Verbatim substring check run: Aiman F., Candy Y., Serg K., Barbara N. all pass. Stars not shown by source – assumed 5, flagged. Labelled "Patient review". Big rating 4.9 = Google Maps overall rating. The left panel reads "XXX verified Google reviews": Google review count not visible in the limited Maps view.

## Map pin
Coordinates 33.7532619, -78.8663964 from the Google Maps URL. Pin checked on the image: on the "Forest Crossing" shopping centre, Carolina Forest Blvd. mapUrl = clinic's own maps.app.goo.gl link.

## BLOCKERS
- Google review count unknown: reviewCount kept as "XXX" (do not send until real count is set).
