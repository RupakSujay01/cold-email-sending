# QA — Advanced Dental Arts (Tampa Bay, FL)
Source: https://advanceddentalarts.com/ (home, /locations/, location pages, /about-us/, provider pages), Facebook listing text.
Build OK, verify PASS, render + video done (out/screenshot.png, scroll.mp4).

## Sections
- Nav: REAL. Logo: `logoKind: "full"` (wordmark + tagline, https://advanceddentalarts.com/wp-content/uploads/2025/07/advanced-dental-arts-color-logo-350x61.png). Only 350px wide source (not ~900px); renders legibly in nav and footer pill.
- Hero: REAL copy ("Committed to excellence… because your smile is our passion" from home page). Photo: the site's own hero-2.png, which is a stock-style model cut-out (FALLBACK/flagged; cropped tightly on the smile). No clinic interior/exterior photo wide enough for a hero.
- Services (4): REAL — General, Cosmetic, Dental implants, Emergency (site's service list; descriptions shortened from site text).
- About: REAL facts — 4 locations, 12 treatment areas (services list), 5 days/week (Mon–Fri). Photo: clinic's own about image (Advanced-Dental-Arts.jpg, Dr. Kulangara at work).
- Selector: REAL treatments (implants, cosmetic, Invisalign, general), bullets paraphrased from the site's service blurbs. All prices FALLBACK `np` "Ask for today's special".
- Team: REAL, 2 members with own site photos: Dr. Dominick Catania (Board Certified Periodontist, provider page), Dr. Marianella Sierraalta (Prosthodontist per bio; "over 30 years" from bio). Other dentists omitted (no verified role/photo handled). Catania has empty `years` (shows an empty pill).
- Reviews: REAL website testimonials (Google-sourced widget on home page), labelled "Patient review". Overall rating and count unknown -> placeholders `X.X` / `XXX`.
- Locations: REAL, "Find us now" with 3 of the 4 offices (template max is 3): New Port Richey, Citrus Park, Lakeland. Wesley Chapel omitted (its only photo is 265px). Photos: own site (NPR storefront, Citrus Park interior, Lakeland exterior).
- Footer: REAL phone (Wesley Chapel (813) 973-8555), email info@advanceddentalarts.com (Facebook listing), Facebook + Instagram real links; no consult pills; Terms off (only a privacy policy exists, hosted by marqueedentalpartners.com).

## Prices
None used. Site publishes no prices (a $29 new-patient sign appears on one storefront photo only; not used). Consistency: n/a.

## Reviews verbatim check
Substring check against the saved home page text: all 4 TRUE (Mary Maker, Thomas Langone, Eduardo Hernandez, Edward Aprile). Highlights only on words in the quotes. Stars not shown by source — assumed 5, flagged.

## Map
Not applicable (3 locations, no map in Find us layout).

## Photo sources
All from advanceddentalarts.com/wp-content/uploads (hero-2.png, Advanced-Dental-Arts.jpg, Advanced-Dental-Arts-New-Port-Richey-FL.webp, ada-citrus-park-interior-1.png, Advanced-Dental-Arts-Lakeland-FL-1024x768.jpg, dr-dominick-catania.jpg, dr-marianella-sierraalta-dds-ms.jpg). Files keep doubled extensions from the downloader (e.g. logo.png.png).

## BLOCKERS
- Google overall rating and review count unknown -> `rating "X.X"`, `reviewCount "XXX"`. Do not send until replaced with real values.
- Hero photo is a stock-style cut-out (flagged); decide whether acceptable.
- Practice has 4 locations; only 3 shown (template limit).
