# QA: North Central Florida Endodontics (checked 2026-12-14)

Source site: https://ncfendodontics.com/ (pages /, /our-team, /insurances, /technology, /locations)
Google Maps: https://maps.google.com/maps?cid=1583400963685302216 (Ocala listing)

Build OK, `verify.js` PASS, render: all images load. Screenshot checked: hero 3 lines, no overflow, nav and footer logo complete and centred, both location cards and reviews present.

## Sections
| Section | Status | Notes |
|---|---|---|
| Nav | REAL | Logo kind **full** (wordmark + Florida outline). The white background of the original JPG is kept, because the black lettering would not read on navy. |
| Hero | REAL | Clinic's own photo. Copy is neutral: the clinic is an endodontist with offices in Ocala and Gainesville, FL. |
| Services (4) | REAL, needs human review | See BLOCKERS. |
| About | REAL | 4.9 Google rating; 4 languages ("We are fluent in English, Spanish, French and Creole", /our-team); 2 offices (/locations). |
| Selector | OMITTED | The site does not list 4 treatments. |
| Experts | REAL | 3 doctors. Names, offices and degrees from /our-team. |
| Reviews | REAL | 4 Google reviews. |
| Find us now (2 offices) | REAL | Two offices, so spec §8 card layout. No map (the map belongs to the single-location layout only). |
| Footer | REAL / neutral | No social links, consult pills or Terms: none found on the site. |

## Team labels
The template always draws the pill under each name, which holds "years of experience" in the demo. The site states no years, so the pill shows each doctor's degrees: Natera "DMD, MDS", Marques "DDS, MS, PhD", Sanchez "DMD, MS". These are copied from /our-team (the site writes "DDS, MS., PHD." and "DMD, MS").

Other staff (assistants, front desk, manager) are not shown; several have only a blank placeholder picture.

## Prices
None shown. No prices were found on the pages read.

## Hours and phones
The location cards show each office's phone number instead of hours. The site shows only "Open today 08:00 am - 05:00 pm", with no weekly schedule, so no hours are stated. Phones: Ocala (352) 629-5898, Gainesville (352) 375-7776. Email info@ncfendodontics.com is from /technology.

## Photos (all from the clinic's own website, no stock)
| File | Source | Notes |
|---|---|---|
| logo.png | site header logo | resized only |
| hero.jpg | /technology, 20200519_105918.jpg | the doctor treating a patient; the patient is visible, lying down |
| about.jpg | /our-team group photo | black side bars trimmed; Dr. Natera with two team members |
| natera.jpg, marques.jpg, sanchez.jpg | /our-team | sanchez.jpg is small (197x200), slightly soft |
| loc-gainesville.jpg | home page photo strip (storefront panel) | low resolution, soft. Matched to Gainesville because the sign appears to read "Suite 3"; not confirmed. |
| loc-ocala.jpg | home page photo strip (hallway panel) | **which office this shows is not confirmed**; low resolution |

## Reviews
- Source: the Google reviews widget on the clinic's home page (saved text: `src/reviews-source.txt`).
- Substring check: all 4 quotes PASS.
- Emiliana Nguyen, Jessica Torres and Sheri Westman quotes are the complete first sentence of a longer review. The widget cuts the rest off, so only the visible start was read. Dennis Hayes is the whole review.
- Stars: shown by the source, 5/5 on all four.
- Overall 4.9 and count **162**: read from the same widget on 2026-12-14. Google Maps (limited view) confirmed 4.9 but did not show a count.
- The Maps link in the widget is the Ocala listing, so 4.9 / 162 should be read as that listing's figures.

## Map pin
Not applicable (2 offices).

## BLOCKERS
- Service tiles need human approval. The site clearly offers root canal therapy and the GentleWave Procedure; "CBCT imaging" and "Microscope care" are technology listed on /technology, not separate treatments. The template requires exactly 4 tiles (spec §9: flag for human review if the clinic has fewer).
