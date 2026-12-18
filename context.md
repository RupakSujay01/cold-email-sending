# context.md — what this project is and where we are

Read this FIRST in every new session (together with `CLAUDE.md`). Written 2026-12-16. It covers the work done with the owner (Rithera, sender `connect@rithera.in`) up to this date. If something here disagrees with the files, trust the files and fix this document.
Things in this file that I could not verify are marked "(unverified)".

## 1. What the project does
Cold-outreach machine for dental clinics. For each clinic the owner adds a sheet row; the system builds a redesigned homepage on a FROZEN template, records a screenshot and a 13–16 s scroll video, publishes a preview, writes an email draft, and (new) can SEND the email with the video attached and the screenshot shown inside the email.

Pipeline:
1. Owner adds a row in the Google Sheet (`name`, `link` = clinic website / old site / Google Maps, `status = new`).
2. `runner\runner.js` claims the row; Claude Code (headless) reads the clinic's real pages and writes `clinics/<slug>/data.json`, `QA.md`, `email.json`.
3. Deterministic part: `tools/build.js` -> `tools/verify.js` -> `tools/render.js` (screenshot) -> `runner/record.js` (video) -> `screenshot.jpg`.
4. Preview is published to a public GitHub Pages repo (`dental-previews`, random folder `<slug>-<id>`).
5. Runner writes links, QA notes, `contact_email`, `email_subject`, `email_body`, `followup_body` to the sheet. Status becomes `ready` (no blockers) or `needs_info` (blockers listed in `qa_notes`) or `error`.
6. Owner reviews, sets `approve = yes` by hand (the script can NOT set `approve`, on purpose).
7. Owner (or Claude on request) runs `node runner\send.js`; the email goes out through SMTP; row becomes `sent`.

## 2. FROZEN — never edit (see CLAUDE.md, it is the authority)
`template/*`, `template-v1.0/`, `docs/TEMPLATE-SPEC.md`, `CLAUDE.md`, root `README.md`, `tools/*.js`, `data/demo-brightline.json`, `FREEZE.sha256`. Per clinic only `clinics/<name>/data.json` and that clinic's `img/` change (plus its generated files). Never bend the template to make a page pass; shorten, change the photo or omit the section. If a template change seems needed: STOP and ask the owner.
Not frozen (we edit these): everything in `runner/`, `sheet/Code.gs`, `run-runner.bat`, `package.json`, this file.
Content rules: only real facts, never invent prices/reviews/staff; review count placeholder `XXX` means do NOT send (a blocker).

## 3. Folder map (important files)
- `clinics/<slug>/` — `data.json`, `QA.md`, `email.json`, `email.txt`, `img/`, `out/` (`index.html`, `screenshot.png`, `screenshot.jpg`, `screenshot-split.jpg`, `scroll.mp4`), `.pubid` (preview folder id), `claude-log.txt`, `claude-email-log.txt`.
- `runner/runner.js` — the sheet-driven builder (never sends). `runner/prompt.md` (full build prompt), `runner/prompt-email.md` (email facts + recipient address rules).
- `runner/email.js` + `runner/email-template.json` — email wording; sender name/email/address live in the template. `pickRecipient()` validates the address.
- `runner/record.js` + `runner/video-settings.json` — video recorder. `runner/send.js` — the sender. `runner/tabs.js` — loose sheet-tab matcher. `runner/smtp-test.js` — sends one plain test mail. `runner/sent-log.json` — local record of what was sent (created on first send).
- `sheet/Code.gs` — Google Apps Script (control panel + web API). `sheet/SETUP.md`.
- `runner/config.json` — SECRET, local only (webAppUrl, token, GitHub repo path/base URL, `smtp` block with the Workspace app password). Never print, paste or commit its secrets; check it only with length/format tests.
- `run-runner.bat` — double-click: `node runner\runner.js --loop %*`.
- `runner/README.md` — daily-use docs (video rules, email drafts, sending, tabs).

## 4. Video (finished)
13–16 s, decided per clinic: scroll at `scrollPxPerSecond` (300) plus pauses, clamped to min 13 / max 16 s (`video-settings.json`). Starts at page load, eases to a short stop at each section the clinic really has (services, about, selector, experts, reviews, Visit us), the selector holds 1.9 s, rests at the bottom. Re-record one clinic: `node runner\record.js clinics\<slug>\out\index.html`. Verified on dental-express (15.02 s, 6.06 MB) and allinfamilydentistry (16.00 s = clamped at max, 6.82 MB). `node tools\selfcheck.js` passed ("ALL GOOD"). Needs ffmpeg (installed) and Playwright.
**Smoothness fix (2026-12-16):** the first recorder captured in real time (10–40 real fps, rest repeated frames = lag). `runner/record.js` now renders deterministically frame by frame on a virtual clock (setTimeout/rAF/performance.now replaced, CSS animations driven by it), 960 distinct frames for 16 s, ~2.5 min per clinic. Old version kept as `runner/record-legacy.js` — do not use. Verify with `node runner\test\video-smooth.js <mp4>`. The 8 Ocala videos were re-recorded this way.

## 5. Email automation (built in this phase)
**Recipient:** `prompt-email.md` makes Claude find the clinic's address on the clinic's OWN pages and write `toEmail` + `toEmailEvidence` (page URL + exact text) into `email.json`. Runner copies it to sheet column `contact_email`. A hand-typed `contact_email` always wins. No address / no matching evidence / invalid = blocker (`needs_info`). Never guess address patterns, never use web-designer/directory addresses. The owner said Claude should find addresses itself from now on.
**Draft:** built from `email.json` + `runner/email-template.json` (plain-text paragraphs). Sender name was changed from "Bharath" to "Rupak Sujay". Drafts already stored in the sheet BEFORE that change still sign "Bharath" (only row 10 was rebuilt).
**Sending (`runner/send.js`):**
- Sends only rows with `status = ready` AND `approve = yes`, valid `contact_email`, subject+body, video file and `screenshot.jpg` present, not already in `sent-log.json`.
- Mail is HTML + plain-text fallback. ONLY the video is attached. The screenshot is NOT attached: it is cut into two equal halves (top half left, bottom half right, side by side, 20 px gap, built into `out/screenshot-split.jpg`) and shown inline right under the paragraph containing "demo version" ("This is a demo version, not a finished site…"). If no such paragraph, the picture goes at the end.
- From: display name = `smtp.fromName` (currently "Rupak Sujay") else template name; address `connect@rithera.in`; Reply-To same.
- Flags: `--dry-run` (shows only), `--to-me` (everything goes to the sender's own address, subject prefixed `[TEST for <real address>]`, rows are NOT marked sent), `--limit N`, `--rows 3,5`, `--sheet "<tab>"`.
- Live sends: waits 60–150 s between emails, daily cap `smtp.dailyCap` (default 25), then sets status `sent` + appends "SENT <time> to <address>" to `qa_notes`, and logs in `sent-log.json`.
- The runner itself NEVER sends. Follow-up email (`followup_body`) is written to the sheet but NOT sent automatically (not built).
- Sender account: Google Workspace `connect@rithera.in`, SMTP (smtp.gmail.com:465) with an app password named "runner" (created by the owner after 2-Step Verification was enabled). `node runner\smtp-test.js` worked (owner saw the test mail). Package `nodemailer` was added to `package.json`.

## 6. Google Sheet / Apps Script
Columns (row 1): `name, link, status, page_link, video_link, review_count, contact_email, qa_notes, approve, updated, email_subject, email_body, followup_body`. Statuses: `new, processing, ready, needs_info, error, sent`.
`Code.gs` web API actions: `next` (claims first `new` row), `update` (writes fields; refuses `name`, `link`, `approve`), `approved` (lists ready+approve=yes rows), `tabs` (lists tab names). Header/dropdowns: menu "Dental Redesign -> 1. Set up this sheet" on the open tab.
**Tabs:** originally the script read only the FIRST tab (`getSheets()[0]`). It now accepts an exact tab name per request, and `runner/tabs.js` resolves a LOOSE name ("ocala", "the Ocala sheet", "Ocala, Florida") to the exact tab using the `tabs` action; if two tabs fit equally or none fits, it stops and lists the tabs (never guesses). Use `--sheet ocala` with `runner.js`, `send.js`, `run-runner.bat`; `node runner\tabs.js` lists tabs. No `--sheet` = first tab. A new tab needs the header row (menu item above).
**Deployment:** the newest `Code.gs` (with `tabs` + tab-by-name) was redeployed by the owner on 2026-12-16 and verified: `node runner\tabs.js` lists the tabs "Ocala,Florida", "Lakeland FL", "Sheet1". After EVERY future `Code.gs` change the owner must redeploy a NEW version of the same deployment.

## 7. State as of 2026-12-16
- Row 10 in the owner's sheet = "Dental Express" (slug `dental-express`), first tab (owner called it the "ocala sheet"; whether that is the first tab or another tab is unverified). Its `contact_email` was set by hand to `connect@rithera.in` for testing. Claude found its real address: `office@dentalexpressok.com` (home page, Contact Us section) — NOT yet written to the sheet.
- Its page has review count `XXX` (blocker; status `needs_info`). To send it for real the owner must give the real Google review count (or we pick another clinic). The page also shows an "Illustration only" implant package with "$3,999" — verify this price against the clinic's own site before any real send.
- Three TEST emails were sent to `connect@rithera.in` (11:27, 11:38, 11:45 PM on 2026-12-15) via `--to-me`; row 10 was set to `ready` briefly for each and put back to `needs_info`. Nothing has been marked `sent`. No real clinic has been emailed yet.
- Owner has seen the first test emails; the latest (inline split screenshot + "Rupak Sujay" name) was sent, owner's verdict not recorded yet.
- Existing clinic folders with built pages: allinfamilydentistry, dental-express, joyce-family-dentistry, lundstrom-family-dentistry, mariondentalgroup, natureparkdental, north-central-florida, ocala-oral-surgery, quinnfamilydentistry, worlddental (plus `demo`). Only dental-express was re-run with the email step; others have no `email.json` until set to `new`. lundstrom-family-dentistry has no selector/team/reviews in its data.

## 8. Next steps (in order)
1. (done 2026-12-16) Code.gs redeployed; tabs listed. "ocala" -> "Ocala,Florida", "lakeland" -> "Lakeland FL" (checked).
2. Owner confirms the latest test email looks right (sender name, signature, two-halves picture under the demo paragraph, video attached, link works, also on a phone).
3. Pick the first real clinic with NO blockers (real review count, checked prices), put its real `contact_email` (checked against `toEmailEvidence`), owner sets `approve = yes`, then `node runner\send.js --dry-run --sheet <tab>` and, ONLY with the owner's explicit OK for that send, `node runner\send.js --rows <n> --limit 1 --sheet <tab>`.
4. Possible later work: automatic follow-up send, unsubscribe link (only the "reply no" P.S. exists), rebuilding old drafts that still sign "Bharath" (re-run a row as `new`, or rebuild from `email.json` without Claude).

## 9. Working rules and owner preferences
- Real sends are outward-facing: always get the owner's explicit approval for the specific send first. Tests go with `--to-me`. Never send a clinic with blockers or `XXX`.
- The owner wants Claude to do routine steps itself (e.g. setting a row status via the API) and to keep messages short and plain; explain anything the owner must do in the Google UI step by step.
- `runner.js` costs the owner's Claude plan usage (~5–15 min per clinic, sequential on purpose); do not run it unless asked or clearly needed.
- Windows machine: use Git Bash or PowerShell syntax carefully; Python is NOT installed (use Node for scripts). Keep scratch scripts outside the repo (scratchpad / temp).
- Do not read or echo `runner/config.json` secrets (token, app password).
- Useful checks: `node tools\selfcheck.js`, `node runner\test\email-test.js`, `node runner\send.js --dry-run`, `node runner\tabs.js`.
