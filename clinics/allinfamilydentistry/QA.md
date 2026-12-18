# QA: Allin Family Dentistry (checked 2026-12-14)

Site: https://www.allinfamilydentistry.com/ (below: SITE)
Build: OK, shell hash matches lock. Verify: PASS. Render: all images load. Screenshot looked at: hero is 3 lines, no overflow seen, nav and footer logo complete, Visit us and reviews render. `scroll.webm` and `scroll.mp4` were generated but not watched.

## Sections
| Section | Status | Source / note |
|---|---|---|
| Nav | REAL | Real logo; neutral labels |
| Hero | REAL | Clinic office photo; wording from SITE ("gentle", "personalized, one-on-one care", "Family Dentistry") |
| Services (4) | REAL | Family: /specialty/family-dentistry. Implants: /specialty/dental-implants. Cosmetic: /specialty/cosmetic-dentistry. Sedation: /specialty/sedation-dentistry |
| About | REAL | 4.9 = Google Maps listing. 3 dentists = /meet-the-doctors. 5 days = office hours Mon–Fri |
| Selector | REAL treatments, FALLBACK price text | Implants, whitening, Invisalign (cosmetic page), cleanings (/specialty/dental-cleanings). Title and lead are neutral template copy |
| Experts | REAL | 3 dentists, /meet-the-doctors |
| Reviews | REAL, but count is a placeholder | See below |
| Visit us | REAL | One location, address from SITE |
| Footer | REAL | Facebook link from SITE; Terms page exists (/terms-and-conditions/). Consult pills OMITTED (no free consultation found) |

## Prices
No prices found on the pages read (home, financing, no-insurance and the service pages). All 4 tabs show "Price after consultation" (the template's own fallback wording). No "special" or "free consultation" is claimed. The membership club has "a low monthly fee" with no figure. The 4 build warnings about missing prices are expected.

## Team
- The "years" pill says "UF dental graduate" because SITE gives no years of experience. All three bios say University of Florida College of Dentistry. An empty or missing value would have broken the pill. **Owner: confirm this use of the pill.**
- "Dr. Rebekah Villar Mondry" is shortened to "Dr. Rebekah Mondry" (22-character name limit). SITE calls this dentist "Dr. Mondry".

## Photos (all from the clinic's site)
Base: https://allinfamilydentistry.com/wp-content/uploads/
| File | Used for | Source |
|---|---|---|
| tour2.webp | Hero | 2025/08/dentist-ocala-fl-office_tour_002_migrated.webp |
| tour3.webp | About | 2025/08/dentist-ocala-fl-office_tour_003_migrated.webp |
| tour8.webp | Location | 2025/08/dentist-ocala-fl-office_tour_008_migrated.webp |
| team-sajana.webp | Experts | 2025/08/dentist-ocala-fl_in_allin_family_dentistry-sajana-allin_migrated.webp |
| team-naveen.webp | Experts | 2025/10/Dentist-Ocala-FL-Naveen-Allin.webp |
| team-rebekah.webp | Experts | 2025/10/Dentist-Ocala-FL-Rebekah-Villar-Mondry.webp |
| logo.png (from logo-src.svg) | Nav, footer | 2025/08/dentist-in_allin_family_dentistry_ocala-fllogo_1_migrated.svg |

No stock photos. Other files in `img/` (tour1, tour4, tour7, plaque) are unused. The source photos are 1140 px wide, so the hero is slightly upscaled.

The location photo also shows a second sign on the same building, "North Ocala Dentistry". It is the clinic's own published photo. **Owner: decide if that is acceptable.**

## Reviews
- Source: structured data on SITE/reviews (saved as `reviews-source.html`). Each of the 4 entries names Google as publisher and gives a 5-star rating, so stars are real, not assumed.
- Verbatim check: all 4 quotes (highlight asterisks removed) are exact substrings of the source review text. PASS.
- Names as shown on the page: Dee S., Tara M., Melissa T., Edward P.
- Reviews are from June to August 2025. They were read through the clinic's review widget, not directly on Google.
- Big rating 4.9 = Google Maps listing. The clinic's own structured data says 5.0 from 1,877 reviews (Google and Facebook combined); that figure is not used.

## Map
Coordinates 29.230876, -82.1211335 from the clinic's Google Maps link. Image viewed: the pin is just north of NE 42nd Street, east of NE Jacksonville Road, which fits 1325 NE 42nd St.

## Logo
Kind: `full` (tooth plus wordmark), trimmed, not recoloured. It sits on a white box in both nav and footer. "FAMILY DENTISTRY" is small at this size.

## Phone
The page uses (352) 789-6968 (header, footer, contact page). Several service pages also say new patients can call (352) 309-2685. **Owner: check which number to show.**

## BLOCKERS
- **Google review count unknown.** The Google Maps view showed the 4.9 rating but no count, so `reviewCount` stays "XXX" and the page shows "XXX verified Google reviews". Do not send until the live count is filled in and the page is rebuilt. For reference only: the clinic's review widget lists "Google (1396)", with its latest reviews from about August 2025, so it is probably out of date.
