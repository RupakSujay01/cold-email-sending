# QA — World Dental (Ocala, FL), 2026-12-14

Build OK (shell hash matches lock), `verify.js` PASS, screenshot and video rendered, all images load. Screenshot checked: hero 3 lines, no overflow, nav and footer logo, reviews, Visit us. Mobile width and the hidden review slides / selector tabs were not inspected by eye.

## Source access
`https://www.worlddental200.com/` shows a Cloudflare bot check, so **no page of the clinic website was read directly** and no website photo or logo was downloaded. The check was not bypassed. Facts come from:
- Google Maps listing "World Dental Associates" (name, address, phone, website, 4.8 rating, coordinates)
- Facebook page https://www.facebook.com/p/World-Dental-100063745112778 (name, address, phone, email, photos)
- Listings: https://reviews.birdeye.com/world-dental-associates-155335692248312 , https://local.yahoo.com/info-154095469-world-dental-ocala/ , https://www.denteldoc.com/location/?id=13176
- Web-search summaries of website pages (services, implants, whitening, orthodontics, cone beam CT). These are second-hand.

## Sections
| Section | Status | Notes |
|---|---|---|
| Nav | REAL / FALLBACK logo | No logo image. Generic tooth icon + "World" (the full name wrapped onto two lines in the 130px box). "Doctors" link left out (no team section). |
| Hero | REAL | Clinic team photo. Neutral copy. |
| Services (4) | REAL, second-hand | Implants (standard and mini), crowns/bridges/dentures, veneers/bonding/whitening, same-day emergencies. Sources: Birdeye/Yahoo service list and website search summaries. |
| About | REAL | 4.8 Google rating (read on Maps); 3D cone beam CT (website search summary only). Title names Dr. Marilian Lauzan. |
| Selector | REAL, second-hand | Implants, whitening (ZOOM!, take-home trays), Invisalign, cleanings. |
| Experts band | OMITTED | Only one staff member (Dr. Lauzan) can be matched to a photo; 2 or more are needed. |
| Reviews | REAL | 3 quotes, see below. Review count is a placeholder. |
| Visit us | REAL | Office interior photo + map. |
| Footer | REAL | Facebook only. No consult pills, no Terms link (neither could be confirmed). |

## Prices
None found on any source that was read. All 4 tabs have `price: ""` and no `np`, so the template shows its neutral default "Price after consultation". The spec's example texts "today's special" were not used because no current special is known. A Facebook "10% off whitening" Valentine's post was ignored (old promotion). Cross-page price consistency could not be checked on the website.

## Photos (all the clinic's own, from its Facebook page; only cropped)
| File | Source |
|---|---|
| img/hero.jpg | https://www.facebook.com/photo/?fbid=597743465693819 |
| img/about.jpg | https://www.facebook.com/photo/?fbid=487419243392909 (teal scrubs; may be older and show former staff) |
| img/location.jpg | https://www.facebook.com/photo/?fbid=1177649987703161 (office interior with the World Dental sign; no storefront photo found; the person shown is not identified) |
| img/map.jpg | OpenStreetMap via `tools/mapimg.js` |

The Facebook images carry no usage licence text; they are used as the clinic's own photos in a concept mock-up.

## Reviews
Verbatim substring check against the live pages: **3/3 OK** (page text saved in `source-denteldoc.txt`, `source-birdeye.txt`).
| Name | Source | Date shown |
|---|---|---|
| David Organek | denteldoc | Mar 2024 |
| Omari Powis | denteldoc | Jan 2023 |
| Nancy S. | Birdeye | "5 years ago" |

- Labelled "Patient review", not "Google review".
- **Stars not shown by source — assumed 5, flagged.**
- Negative reviews also exist (scheduling, pricing, short visits).
- Big rating 4.8 = overall Google rating.

## Map
Coordinates 29.070732, -82.265237 from the Google Maps URL. Image viewed: pin is on Southwest State Rd 200, matching the address.

## Logo
None used (`logoImg` not set). The only real logo found is a small printed sign inside the office photo ("World Dental — Brighten the world with your smile"), too low-resolution to use. Ask the clinic for the logo file.

## Other things to know
- Hours conflict on Friday: closed (Birdeye), by appointment (website summary), 8-noon (a Demandforce listing summary). Mon-Thu 8-5 agrees. Hours are not shown on the page.
- The website's footer text reportedly names a "Dr. John Cannariato", while its titles name Dr. Marilian Lauzan. Only Dr. Lauzan is used.
- Email `worlddental200@gmail.com` is as listed on Nextdoor; Facebook shows it with a `www.` prefix.

## BLOCKERS
1. **Google review count unknown** — the page shows "XXX verified Google reviews". Birdeye reports 207 Google reviews, but that is an aggregator figure and was not used. Read the live count on Google, set `clinic.reviewCount`, rebuild and re-render.
2. **Website not read directly** — open worlddental200.com in a normal browser and confirm the services, same-day emergencies, mini implants, cone beam CT, ZOOM! whitening, Invisalign and Dr. Lauzan as current dentist.
