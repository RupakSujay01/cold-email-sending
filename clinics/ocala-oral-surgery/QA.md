# QA: Ocala Oral Surgery (built 2026-12-14)

Sources: https://www.ocalaoralsurgery.com/ (home, meet-us, contact-us, procedure pages, first visit, review page), Google Maps listing, Facebook page, Birdeye profile (Google review text).

## Sections
| Section | Status | Notes |
|---|---|---|
| Nav | REAL | Clinic logo, kind **full** (icon + wordmark) |
| Hero | REAL | Clinic team photo. Sub line from contact page: "referral from your dentist is required" |
| 4 services | REAL | Dental implants, wisdom teeth, jaw surgery, facial trauma (procedure pages; named on the home page except facial trauma as "maxillofacial trauma") |
| About | REAL | "2 board-certified surgeons" (meet-us: both Diplomates, ABOMS); "4.7 Google rating" (Maps); "15 years" Dr. Rosario in the US Navy (meet-us) |
| Selector | REAL, prices FALLBACK | Implants, wisdom teeth, orthognathic, anesthesia. Arch and tooth visuals are illustrations |
| Experts | REAL | 2 surgeons + 3 of the staff, names, roles and dates from meet-us. Staff with first name only are shown as published. Surgeons' pills hold credentials, not years of experience |
| Reviews | REAL text, count MISSING | See below |
| Visit us | REAL | Clinic storefront photo + OSM map |
| Footer | REAL | Facebook only. No consult pills, no Terms link (none published) |

Opening hours (contact page): Mon–Thu 7:30–4:30, Fri 7:00–4:00.

## Prices
None published on the clinic's site. All four tabs have `price: ""` with the neutral text "Price after consultation". No consistency conflicts.

## Photos (all from the clinic's website)
| File | Used for | Source |
|---|---|---|
| logo.png | logo | /wp-content/themes/ocala-oral-surgery/images/ocala-oral-surgery-web-logo.png |
| slide-team.jpg | hero | /wp-content/uploads/2024/07/team-slide-bg-1.jpg |
| surgical-team.jpg | about | /wp-content/uploads/2024/07/surgical-team-2024.jpg (625px wide, slightly soft at full size) |
| contact.jpg | Visit us | /wp-content/uploads/2019/07/OOS-ContactUs3-2019.jpg (600px wide) |
| team1.jpg | Dr. Rosario | /wp-content/uploads/2019/05/Luis-Rosario-DDS-768x869.jpg |
| team2.jpg | Dr. Montgomery | /wp-content/uploads/2020/07/David-Montgomery-DDS-768x869.jpg |
| team3.jpg | Melanie Roweton | /wp-content/uploads/2025/11/Melanie-768x869-2.jpg |
| team4.jpg | Danielle | /wp-content/uploads/2022/08/Danielle-768x869-1.jpg |
| team5.jpg | Holly | /wp-content/uploads/2025/11/Holly-768x869-1.jpg |

No stock photos.

## Reviews
- Rating 4.7: read directly from the Google Maps listing.
- Text: Google reviews as republished by Birdeye (https://reviews.birdeye.com/luis-f-rosario-dds-155340841442522, "Google" tab), because Google Maps only showed a limited view. Saved in `reviews-source.txt`.
- Verbatim substring check: Doris Jusino OK, Rich Lohbauer OK, Drae Centonze OK. Drae Centonze's quote is one whole sentence from a longer review.
- Stars: Birdeye shows 5 stars on each of the three.
- Check before sending: that Birdeye profile is named "Luis F Rosario DDS" and shows the address 1120 SE 18th Place, not 212 S Magnolia Ave. It links to ocalaoralsurgery.com and the reviews name Dr. Rosario and Holly, so it appears to be the same practice. Confirm the three reviews on the Google listing.

## Map
Coordinates 29.184443, -82.1372065 from the Google Maps URL. Viewed: pin is on South Magnolia Avenue just south of SW 2nd Street.

## Build
`build` OK (only the expected no-price warnings), `verify` PASS, screenshot and video rendered. Screenshot checked: hero 2 lines, no overflow or broken images, logo fits in nav and footer, Visit us correct.

## BLOCKERS
- Google review count unknown: `reviewCount` is "XXX" and shows on the page as "XXX verified Google reviews". Read the real number on the Google listing, put it in `data.json` and rebuild. Do not send until then. (Birdeye shows "Google (56)", but that is a third-party figure that may be out of date, so it was not used.)
