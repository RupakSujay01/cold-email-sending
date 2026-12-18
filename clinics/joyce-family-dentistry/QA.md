# QA: Joyce Family Dentistry (Ocala, FL), checked 2026-12-14

Sources: https://jjdentistry.com/ and its subpages, the Google Maps listing "Joyce Family Dentistry", and the Birdeye listing under the earlier name "Jackson & Joyce" (same address and phone).

## Sections
| Section | Status | Notes |
|---|---|---|
| Nav | REAL | Logo kind **full** (icon, name and tagline). Nav labels are neutral UI text. |
| Hero | REAL | Clinic photo. "Caring for patients of all ages" follows the home page. |
| 4 services | REAL | The clinic's four service pages: Cleanings & Prevention, Cosmetic Dentistry, Restorations, Periodontal Disease. |
| About | REAL | "28+ years, same location": home page says "over 28 years at the same location". 4.9: Google Maps. 3 dentists: meet-the-doctors page. |
| Selector | REAL | Implants, whitening, veneers, exams and cleanings, all from the service pages. No prices (see below). |
| Team | REAL | 3 dentists with the clinic's own portraits. Pills show the dental school stated in each bio (UF, VCU, UF). |
| Reviews | REAL, count **XXX** | 3 Google reviews. |
| Visit us | REAL | Address and hours from the contact page. Hours are not printed in this layout. |
| Footer | REAL | Facebook and YouTube are linked on the clinic site. No consultation pills. Terms off (no terms page found). |

FALLBACK (stock): none chosen by us. OMITTED: none.

## Prices
None found on the pages read (home, doctors, services and its 4 subpages, patient information, insurance, FAQs, contact), so there is nothing to check for consistency. All 4 tabs show "Price after consultation". This is neutral wording, also used on other clinic pages, rather than the spec's examples ("today's special" / "Free consultation"), which would imply offers the clinic does not publish.

A 1-star Google review mentions "$295 for basic Xrays". It is a patient's claim, not a clinic price, and is not used.

## Photos
| File | Source |
|---|---|
| `img/logo.jpg` | https://jjdentistry.com/wp-content/uploads/2026/04/logo-hor.jpg (unaltered, 728 px JPG on white; no transparent version found) |
| `img/hero.jpg` | https://jjdentistry.com/wp-content/uploads/2021/03/Copy-of-Untitled-4.jpg |
| `img/about.jpg` | https://jjdentistry.com/wp-content/uploads/2021/04/jo34.jpg (reception) |
| `img/location.jpg` | https://jjdentistry.com/wp-content/uploads/2021/03/Office-Building.jpg |
| `img/dr-joyce.jpg` | https://jjdentistry.com/wp-content/uploads/2023/07/IMG_0166-002.jpg |
| `img/dr-norman.jpg` | https://jjdentistry.com/wp-content/uploads/2026/04/dr-norman-1.jpg |
| `img/dr-ho.jpg` | https://jjdentistry.com/wp-content/uploads/2026/07/dr-jannie-ho.jpg |
| `img/map.jpg` | OpenStreetMap, made with `tools/mapimg.js` |

## Reviews
- Quoted text is saved in `review-sources.txt`. Substring check: Andrea Brueckner, Chris Hahn and Ryan Kelley all **verbatim OK** (highlight asterisks removed for the check).
- Read on Birdeye's "Google (747)" tab, not on Google directly. Each shows 5 stars there.
- The Andrea Brueckner quote is the head of a sentence: the source has a space before the final period and goes on to mention two crowns and thank staff.
- The big rating 4.9 is from the Google Maps listing read today.
- **Review count: not readable.** Google Maps showed a limited view without it, and Google Search blocked the automated request. Hints only, not used: Birdeye lists 747 Google reviews; an old screenshot on the clinic's home page shows 4.9 with 311 reviews.

## Map
Coordinates 29.1663463, -82.1143178 from the Google Maps listing. Viewed: the pin is on the west side of SE 18th Ave, between SE 17th Street and the rail line, matching 1910 SE 18th Ave. `mapUrl` points to the same listing.

## Build
`build` OK (4 expected no-price warnings), `verify` PASS, render: all images load, screenshot and video saved in `out/`. Screenshot viewed: hero is 3 lines, no overflow seen, logo visible in nav and footer, Visit us correct, no broken images. The screenshot shows one review and one selector tab; the others were not checked visually.

## Owner checks before sending (judgment calls)
1. **Old name on the building.** The location photo's sign reads "Jackson & Joyce Family Dentistry" with two dentists' names. It is the photo on the clinic's current site, but a newer storefront photo would be better.
2. **Who is in the hero photo.** It is an older treatment photo on the clinic's site. The dentist is not named and may be a former partner. Ask someone who knows the practice, or swap the photo.
3. **About photo** includes framed certificates, apparently including the former partner's, and two staff members.
4. **Recent negative review.** A 1-star Google review (about 3 weeks old) is listed on Birdeye; it is not shown on the page.

## BLOCKERS
- Google review count unknown: `reviewCount` is "XXX" and the page shows "XXX verified Google reviews". Enter the real count from Google, then rebuild, verify and render again. Do not send until then.
