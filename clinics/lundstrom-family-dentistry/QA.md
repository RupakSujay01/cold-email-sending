# QA — Lundstrom Family Dentistry (Fargo, ND) — built from owner-pasted site text

Sources: text pasted by the owner from fargodentist.net (home, about/mission, contact pages). The site returns 403 to automated fetchers, so nothing was fetched automatically. Google rating 4.7 and map coordinates (46.8171402, -96.844696) come from the Google Maps listing as read in an earlier automated attempt (QA of that run).

| Section | Status | Notes |
|---|---|---|
| Nav / Hero / Footer | REAL text, FALLBACK photo | Name, phone 701-235-3803, email, address from the site. Hero line "Family dental care in Fargo" is a plain description (site calls it a "Fargo family dentist office"). **Hero photo = flagged STOCK (template demo photo, not the clinic).** |
| 4 services | REAL | Cosmetic dentistry, Dental implants, Same-day CEREC crowns, Bite adjustments (+ custom splints for jaw pain): all from the site's treatment list. Descriptions are kept close to the site's wording; the site gives no detail for implants/crowns, so those two descriptions are minimal. |
| About | REAL text, FALLBACK photo | "Since 1993" (contact page), 4.7 = Google rating (Maps), 4 = days open per week (Mon–Thu, contact page hours). **Photo = flagged STOCK.** |
| Selector | OMITTED | The site gives no per-treatment details or prices, so no real bullets/prices to show. |
| Team | OMITTED | Dr. Jim Lundstrom is named but no staff photos were available. |
| Reviews | OMITTED | No review text available; Google review count unknown. `reviewCount` left out because the reviews section is not shown. |
| Visit us (1 location) | REAL address/map, FALLBACK photo | Address from site. **Location photo = flagged STOCK (a dental room, not the clinic's building).** Map generated with OpenStreetMap at the Maps coordinates; pin sits at the 40th St S / 40th Ave S block, next to a building. "Open in Maps" links to a Google Maps search for the name + address (not the clinic's own share link). Opening hours are not shown in this layout. |
| Social / consult pills / Terms | OMITTED | Site shows Yelp, Facebook, YouTube icons but no URLs were available. No consult offer or terms page found. |

## Prices
None shown. No price consistency check needed.

## Other flags
- **Logo:** no logo image available -> template default tooth icon + text "Lundstrom".
- **Hours:** site hours are Mon 7:30–5, Tue–Wed 7:30–4:30, Thu 7:30–12, Fri–Sun closed (contact page). Shown as the short "Mon–Thu, from 7:30am".
- **Photos:** none from the clinic. Three flagged stock photos (hero, about, location) — **replace with the clinic's real photos before sending if possible.**
- Colours: default palette. English only.

## Blockers before sending
- Three stock photos, not the clinic's own (flagged, allowed by spec §9 for hero/about/location, but weaker for an outreach email).
- Map pin and Maps link not confirmed against the clinic's own Google Maps share link.
- No Google review count, so no reviews section.

verify.js: PASS. Render: screenshot + video OK. Screenshot inspected: hero 3 lines, no overflow, nav/footer logo visible, Visit us + map OK.
