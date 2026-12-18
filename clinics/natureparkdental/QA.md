# QA: Nature Park Dental (Ocala, FL), 2026-12-14

Sources: https://natureparkdental.com/ (home page), Google Maps listing "Nature Park Dental".
The site's inner pages (/about-us, /services, /contact, /team) are unfinished theme demo text (lorem ipsum, fake New York address, "Dr. Oliver Parker"). Nothing was taken from them.

## Sections
| Section | Status | Notes |
|---|---|---|
| Nav + logo | REAL | |
| Hero | REAL | Headline adapted from "Get A Healthier and Brighter Smile"; sub from the page title "Ocala's Family Dentist" |
| Services (4) | REAL | Dental implants, Cosmetic dentistry, Teeth whitening, Root canals. Site also lists Extractions and Braces (Invisalign) |
| About | REAL facts, FALLBACK photo | Title from "Committed To Dental Excellence". 4.9 = Google Maps rating; 2 dentists = Dr. Helmy and Dr. Mousa (home page); 6 = procedure areas listed on home page |
| Selector | REAL | Implants, Whitening, Invisalign, Root canals. No prices published |
| Team | OMITTED | Only one real portrait and it has no name; the site's team-member images are theme stock |
| Reviews | REAL quotes, count missing | Website testimonials, labelled "Patient review" |
| Visit us | REAL | |
| Footer | REAL | No social profiles, email or terms page found, so all omitted. Pills "2nd opinion" / "Treatment options" come from "Call Us Today for a FREE Consultation... discuss your options or give you a 2nd opinion" |

## Prices
None found on the home page, so there is nothing to cross-check. All four tabs show "Free consultation", based on the site's free consultation offer. "Most PPO plans and CareCredit" is from the home page.

## Photos
- `img/hero.jpg` and `img/storefront.jpg`: the same exterior photo, taken from the header of the clinic's Google Maps listing. **Uploader and usage rights not verified**; please confirm it is the right building and acceptable to use.
- `img/about.jpg`: FALLBACK stock (aligners and whitening syringe), https://natureparkdental.com/wp-content/uploads/2020/01/d015.jpg, from the clinic's media library.
- `img/logo.png`: https://natureparkdental.com/wp-content/uploads/2021/04/weblogo.png
- `img/map.jpg`: OpenStreetMap via `tools/mapimg.js`.
- Leftover unused downloads `img/s-*` (also copied to `out/img/`) are not referenced by the page and can be deleted.

## Reviews check
- All three quotes (Rhonda R, Paloma B, Martin D) were compared by reading them against the fetched home page text: each is a run of whole consecutive sentences, same words and punctuation (highlight asterisks aside), under 170 characters. An automated substring script was not run (permission not granted).
- Paloma B's "Angela give me" is the original wording, left as published. You may prefer to drop it.
- Stars: the site shows "Rated 5 out of 5" for each, so 5 stars is sourced.
- Overall rating 4.9 is from the Google Maps listing. The review count was not visible (limited Maps view; Google Search blocked the request), so it stays "XXX".

## Map
Coordinates 29.1717737, -82.0975421 from the Maps listing URL. Viewed: pin is on the north side of SE 17th Street, matching 2843 SE 17th St.

## Logo
Kind: `full` (icon + wordmark). Visible and uncropped in nav and footer on the screenshot.

## Build and render
`build` OK, `verify` PASS, screenshot and video rendered, all images load. Screenshot checked: hero is 3 lines, no overflow, Visit us and reviews display correctly. The video was not reviewed.

## BLOCKERS
- Google review count unknown: page shows "XXX verified Google reviews". Enter the real `clinic.reviewCount`, rebuild and re-render before sending.
