# QA — Greenberg Dental & Orthodontics

Status: NOT BUILT. No data.json, email.json or page was produced, because no real content could be collected.

## What was tried
- `https://www.greenbergdental.com/`, `https://greenbergdental.com/`, `http://www.greenbergdental.com/` and `/offices/kirkman`: all return "403 Forbidden" (nginx) to `runner/fetchpage.js`. The block was not bypassed.
- Internet Archive (`web.archive.org`): "Temporarily Offline".
- DuckDuckGo HTML search: error page.
- Google Maps search (`clinics/greenberg-dental-orthodontics/maps-search.txt`): lists 10+ separate Greenberg Dental & Orthodontics offices in Florida (Orlando area, Jacksonville, Tampa, Daytona), each with its own rating (3.9 to 4.6) and phone. It gives no services, staff, prices, reviews text or usable clinic photos. Site office pages seen in the links: south-orlando, kirkman, semoran-airport, conway, williamsburg, winter-park, waterford-lakes.

## Sections
- Nav / hero / 4 services: cannot be filled with real content (no source for the clinic's four main services, hero photo or logo).
- About, Selector, Team, Reviews: OMITTED (no real data).
- Visit us / Find us: the chain has 10+ locations and the template allows 1–3; picking which to show needs an owner decision. Map pins could be made from Maps coordinates, but this was not done.
- Photos, logo, prices, review verbatim check: none collected.

## BLOCKERS
- The clinic website blocks automated access (403), so no real content or photos can be collected. A person must supply the content (service pages, logo, photos) or allow access.
- Google review count unknown (would stay `XXX`); the chain has a separate Google rating for each office.
- Multi-office chain (10+ offices): owner must choose which 1–3 offices (or one office) to feature.
- No email address found (site unreadable), so `email.json` was not written.
