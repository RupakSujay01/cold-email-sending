# QA: Marion Dental Group (checked 2026-12-14)

Template v1.1. `build` OK, `verify` PASS, screenshot and video in `out/`. Build warnings: the 4 selector tabs have no price (intended).

Base URL for sources: https://mariondentalgroup.com/

## Sections
| Section | Status | Source / note |
|---|---|---|
| Nav | REAL | Clinic logo, kind `full`. "Reviews" left out of nav because the section is omitted. |
| Hero | FALLBACK (stock-type photo) | Text: "since 1978" from home page and logo; both towns from home page. |
| 4 services | REAL | Family, Cosmetic, Implants are the three featured on the home page; Hygiene is first on `/services/`. Copy paraphrases `/`, `/dental-implants/`, `/dental-hygiene/`. |
| About | REAL text, FALLBACK photo | 1978 (`/`), 100+ combined years (`/ocala-lady-lake-dentists/`, `/about-2/`), 2 offices (`/contacts/`). |
| Selector | REAL | Implants, whitening, veneers, Clear Correct aligners, each from its own service page. No prices. |
| Experts | REAL | 5 of the 7 doctors listed on `/ocala-lady-lake-dentists/`, in page order. |
| Reviews | OMITTED | No review text could be read: none on the clinic site, Google Maps showed a limited view, Google Search blocked the request. |
| Find us now | REAL | 2 locations, so the 2-card layout (spec §8), not "Visit us". |
| Footer | REAL | Facebook only. No consult pills (no free consultation claim found). Terms on: `/privacy-policy/` is linked on the site. |

## Prices
None found on the pages read (home, about, services, implants, whitening, veneers, aligners, hygiene, FAQs). All tabs show "Price after consultation", the template's neutral text, instead of the spec's "today's special" or "Free consultation" examples, which would claim an offer the site does not make.

## Photos
| File | Source | Note |
|---|---|---|
| hero.jpg | site `/wp-content/uploads/2014/08/slide_1.jpg` | FALLBACK: looks like stock (model in a meadow), published by the clinic. |
| about.jpg | site `/wp-content/uploads/2011/07/Marion-Dental-Group-services.jpg` | FALLBACK: looks like stock (hand with X-ray), slightly soft. |
| ocala.jpg, ladylake.jpg | cover photo of facebook.com/MarionDental (cropped into its two halves) | Real buildings. Small source (about 465 px wide), slightly soft. |
| bailey / edwards / wallace / sorrentino / kubis .png | site doctor headshots | Real staff. |
| logo.png | site `/wp-content/uploads/2014/12/mdg-logo1.png` | White card and shadow trimmed only. |

The only real photos found that were large enough to use are the building cover and the headshots. A large real exterior or team photo from the clinic would improve the hero and About.

## Reviews
No quotes used, so no verbatim check or star note applies.
Ratings seen on Google Maps: Ocala 4.9, Lady Lake 4.5. Review counts not shown. Facebook shows "98% recommend (41 reviews)", which is not a Google count and is not used.

## Map
Not applicable: the 2-location layout has no map. Addresses match between `/contacts/` and the two Google Maps listings.

## Logo
Kind `full` (icon, name and "EST 1978"). The logo is stacked, so at the fixed 34 px height the name is very small in the nav and footer. A horizontal version from the clinic would read better.

## Check before sending
- **Doctor list:** Dr. Levintov and Dr. Houghtaling are listed on the site but not shown (5-circle limit). Recent Facebook photos show a welcome sign for a doctor whose name I could not read reliably, so the site's list may be out of date.
- **Old details on the site:** the Ocala sign in the photo lists names that differ from today's doctor page. `/about-2/` says "36 years in Ocala", which does not match 1978, so that figure is not used.
- **Phone and email:** the header uses the Ocala number and `mdgocala@gmail.com`. Facebook shows the Ocala number against the Lady Lake address; the site and Google both give Lady Lake as (352) 259-0822, which is used.
- **Opening hours:** not published on the site, so the location cards show phone numbers instead.

## BLOCKERS
- Google review count is unknown for both locations: `reviewCount` stays "XXX" in `data.json`. It does not appear on the page because the reviews section is omitted.
