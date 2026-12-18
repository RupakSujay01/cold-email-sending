# QA: Dr. Quinn Family Dentistry (Ocala, FL), built 2026-12-14

Checks run: build OK (shell hash matches lock), verify PASS, screenshot and video rendered, all images load. Screenshot viewed: hero headline is 3 lines, no overflow, logo sits correctly in nav and footer, Visit us is correct, no broken images.

Site pages used (base https://www.quinnfamilydentistry.com): `/`, `/the-team/`, `/services/` and its four subpages, `/patient-information/`, `/contact-us/`.

## Sections
| Section | Status | Source / note |
|---|---|---|
| Nav | REAL | Logo kind **full**: the site header logo, white border trimmed, saved as PNG (292x82 source). |
| Hero | REAL | Clinic team photo. "Now accepting new patients" is from the home page. |
| Services (4) | REAL | The site's own four categories: General, Esthetic, Restorative, Integrative. |
| About | REAL | 2008: `/the-team/` (Dr. Quinn bought the practice, which began Dr. Quinn Family Dentistry). 4.9: Google Maps. 5 days: `/contact-us/` hours (Mon to Fri). |
| Selector | REAL treatments, FALLBACK price text | Implants (`/services/restorative-dentistry/`), veneers and whitening (`/services/esthetic-dentistry/`), TMJ (`/services/integrative-dentistry/`). |
| Team | REAL | Dr. Kayleen Quinn, Dr. Laura Kaiser, Debbie, Ambeur, Melissa. Names, roles and experience from `/the-team/`. Staff are shown by first name, as the site does. |
| Reviews | REAL quotes, count missing | See below. |
| Visit us | REAL | Single location, 3-column layout. |
| Footer | REAL | Facebook link is on the site. No consult pills (no free consultation published). Terms omitted (no terms page; only patient form PDFs). |

## Prices
The clinic publishes no treatment prices on the pages read. All four tabs have `price: ""` and show "Ask for today's special", one of the spec §7 fallback texts. **Owner please check:** the clinic advertises no special, so this wording may suggest one exists.

The only fees found are no-show and medical-record fees on `/patient-information/`. They are not used.

## Photos
All are the clinic's own, from `/wp-content/`. No stock photos.
| File | Source |
|---|---|
| hero.jpg | uploads/2023/10/team-slide-2023.jpg (2023 team photo, 1366x424, slightly soft when enlarged) |
| about.jpg | themes/quinn-family-dentistry/images/hbs-slides/quinn-family-dentistry-exam-room.jpg |
| location.jpg | themes/quinn-family-dentistry/images/hbs-slides/quinn-family-dentistry-sign.jpg |
| logo.png | uploads/2022/01/qfd-logo-modified-1.jpg |
| team-quinn.jpg | uploads/2022/04/Dr-Kayleen-Quinn.jpg |
| team-kaiser.jpg | uploads/2026/02/Dr-Laura-Kaiser.jpg |
| team-debbie.jpg | uploads/2023/09/debbie.jpg |
| team-ambeur.jpg | uploads/2023/09/ambeur.jpg |
| team-melissa.jpg | uploads/2025/03/Melissa.jpg |
| map.jpg | `tools/mapimg.js` (OpenStreetMap) |

Notes:
- The hero photo dates from 2023, so some people in it may have left. Dr. Kaiser joined the site in 2026 and may not be in it.
- The media library also holds a different palm-tree logo (2023). The site header and street sign use the "Q" identity, so that was kept.

## Reviews
- The three quotes are website testimonials from the home page, labelled "Patient review".
- Substring check against the saved home page HTML (`img/src/home.html`): all three quotes and names PASS.
- Michelle Daly: first sentence only. Tina Canton-Bagaipo: second sentence only (the first names a "Dr. Garcia" who is not on the current team page). Jessica Holland: full quote.
- **Stars not shown by source, assumed 5, flagged.**
- Overall rating 4.9 was read from the Google Maps listing on 2026-12-14. The review count was not visible in the limited view, and Google Search blocked the request.
- Facebook shows "92% recommend (20 reviews)". That is not a Google figure and is not used.

## Map
Coordinates 29.1713842, -82.1323728, from the Google Maps listing URL. Image viewed: the pin is on SE 17th Street (SR 464), matching 430 SE 17th St. "Open in Maps" links to that listing.

## Housekeeping
`img/src/` holds the raw downloads and saved home page, and `source/prep.js` is the script that prepared the images. The page uses neither. `build.js` also copies `img/src/` into `out/img/`, so delete it before sharing the `out` folder.

## BLOCKERS
- Google review count unknown: `reviewCount` is "XXX" and shows on the page as "XXX verified Google reviews". Read the real count on Google, set it in `data.json`, then rebuild, verify and render again. Do not send until then.
