# Instructions for Claude Code (read every session)

FROZEN dental homepage template **v1.1** (v1.0 archived in `template-v1.0/`). Full spec: `docs/TEMPLATE-SPEC.md` — read it completely before any clinic task.

## ABSOLUTE RULE
NEVER edit: `template/*`, `docs/TEMPLATE-SPEC.md`, `CLAUDE.md`, `README.md`, `tools/*.js`, `data/demo-brightline.json`, `FREEZE.sha256`. Same template, same sizes, same elements, same fonts, same variants for every clinic. Only `clinics/<name>/data.json` and that clinic's `img/` change. Content doesn't fit -> shorten, change the photo, or omit the section. Never bend the template, never edit the validator/lock to make a page pass. Think a change is needed -> STOP and ask the owner (a change = new version folder, only with explicit approval).

## Workflow for a clinic
1. Collect REAL content (site pages, Google Maps, social). English only. Never invent facts, prices, reviews, staff.
2. Write `clinics/<name>/data.json` from `data/demo-brightline.json` + spec §9–§12. Clinic photos in `clinics/<name>/img/` referenced as `img/<file>`. Logo per spec §5 (mark vs full). Single location -> make the map (`node tools/mapimg.js …`, spec §8) and set `mapUrl`.
3. `node tools/build.js clinics/<name>/data.json` -> `node tools/verify.js …/out/index.html` -> `node tools/render.js …/out/index.html --video`.
4. LOOK at the screenshot (hero ≤3 lines, no overflow, nav/footer logo, Visit us, reviews, no broken images).
5. Write `clinics/<name>/QA.md` (spec §13). Placeholders like review count "XXX" = do not send.

## Frozen decisions
- Sections/variants: spec §4 (any optional section may be omitted independently). Exactly 4 services; selector only with 4 real treatments; team only with real photos; reviews only real.
- LOGO: `logoImg`+`logoKind` — "mark" = exact centre of the 130px box; "full" = 210px box, centred; template never generates the name next to a logo image (§5).
- PRICES: copy only from the clinic's own pages and only if consistent across pages; otherwise `np` fallback text and flag (§7).
- REVIEWS: verbatim substrings (run the check); big rating = overall Google rating; stars only if the source shows them, else flag; never invent reviewCount (§12).
- VISIT US (1 location): `1fr 1.6fr .85fr` — heading+address+Book | dominant photo | small square OpenStreetMap map + blue "Open in Maps" button, centred vertically. 2–3 locations: "Find us now" cards (§8).
- Defaults: neutral UI text only; never default facts about the clinic (§9).
- Stock photo allowed (flagged) for hero/about/location only, never for staff. Brand colour per clinic: not implemented, ask first.
