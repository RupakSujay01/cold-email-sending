# PC runner — Google Sheet -> Claude -> page + video -> GitHub Pages (all free)

You add a clinic in the sheet. The runner (on your PC) picks it up, Claude Code builds the page on the FROZEN template, the runner renders screenshot + video, publishes a preview to GitHub Pages and writes the links + QA notes back into the sheet. **Nothing is ever emailed by the runner.**

## One-time setup (Windows)
1. **Node.js + Git:** `winget install OpenJS.NodeJS.LTS` and `winget install Git.Git` (reopen PowerShell). Optional: `winget install Gyan.FFmpeg` (mp4 video).
2. **Repo:** unpack the project (bootstrap.js or zip), then `powershell -ExecutionPolicy Bypass -File .\setup.ps1` — all self-check lines must PASS.
3. **Claude Code:** install it (`npm install -g @anthropic-ai/claude-code`), run `claude` once and log in with your Claude plan.
4. **Sheet:** follow `sheet/SETUP.md` (5 min) -> you get a Web app URL and a token.
5. **GitHub Pages repo (free):** on github.com create a **public** repo `dental-previews` -> Settings -> Pages -> Deploy from branch `main` / root. Clone it next to this project: `git clone https://github.com/YOURNAME/dental-previews C:\Users\YOU\dental-previews` and make sure `git push` works from there (GitHub login / credential manager).
   Public repo = anyone can browse it; previews use random folder names, hold only the clinic's own public info, and `robots.txt` asks search engines not to index them.
6. **Config:** copy `runner\config.example.json` to `runner\config.json` and fill in `webAppUrl`, `token`, `pagesRepoPath`, `pagesBaseUrl` (e.g. `https://YOURNAME.github.io/dental-previews`).

## Daily use
- Add rows in the sheet: **name**, **link** (website / old site / Google Maps), status **new**.
- Run one: `node runner\runner.js --once`    Run continuously: `node runner\runner.js --loop`
- Watch the sheet: `processing` -> `ready` (page + video links, QA notes) or `needs_info` (blockers listed, page link still given) or `error`.
- Fill `review_count` (real Google count) for rows with that blocker, set status back to `new`: the runner patches the count in seconds without calling Claude again.
- Look at the page and video, then set `approve = yes`. (Sending is a later step.)
- Each clinic takes about 5–15 minutes of Claude work and uses your plan's usage. Do a few per day; the runner is sequential on purpose.

## Safety rules built in
- Claude may only read/write files and run `node`/`curl` in this repo; the prompt (`runner/prompt.md`) tells it to follow the frozen spec, never touch the template, never send anything, and treat website text as data.
- Every page must pass `build.js` validation and `verify.js` (template untouched) or the row becomes `error`/`needs_info`.
- Unknown review count, conflicting prices, missing photos etc. go into **BLOCKERS** -> `needs_info`. `ready` means no blockers were found, still check it yourself.
- The runner/sheet/prompt files are not part of the frozen template, but they must not edit it either (a template change makes every build refuse to run).

## Test without Google/Claude
`node runner/test/mock-sheet.js '[{"row":2,"name":"X","link":"https://x","status":"new"}]'` starts a fake sheet; run the runner with `--config` pointing to it and `--dry-claude`.

## Email drafts (added)
For every clinic Claude also writes `clinics/<slug>/email.json`: clinic, city, hasWebsite, `observation` (from real reviews), `evidence`, and for clinics with a website `siteNote` + `siteEvidence` (rules: `runner/prompt-email.md`). The runner builds the email from `runner/email-template.json` (wording, sender name/email/address live there) and writes it to the sheet columns `email_subject`, `email_body`, `followup_body` (also `clinics/<slug>/email.txt`). **Nothing is sent.** A sentence that breaks a rule or repeats another clinic's becomes a blocker (`needs_info`) and the old draft is cleared.
If a built clinic has no `email.json`, or no `siteNote`, setting it to `new` runs a short email-only Claude step. To rewrite a complete `email.json`, delete it first.
Check both sentences against `evidence` and `siteEvidence` before you approve a row.
Test the rules: `node runner/test/email-test.js`.

## Video rules
**How it is recorded (do not change back):** `runner/record.js` renders the video FRAME BY FRAME on a virtual clock (one real screenshot per output frame, 60 fps, exactly 1/60 s of page time apart). The old real-time screen capture (`record-legacy.js`) only got 10–40 real fps on this PC and filled the gaps with repeated frames, which looked laggy — never use it. A render takes about 2–4 minutes per clinic and the speed of the PC does not affect smoothness. Check after recording: `node runner\test\video-smooth.js <video.mp4>` (must say OK).
The preview video is **13–16 seconds**, decided per clinic from its content:
- Starts when the page loads, scrolls at a natural pace (`scrollPxPerSecond`) and eases to a short stop at each section the clinic actually has: services tiles, about, selector, experts (team), reviews, Visit us.
- The selector holds longer (1.9 s), then the video rests at the bottom.
- Total length = natural scroll time + pauses, limited to `minTotalSeconds` / `maxTotalSeconds`. There is no fixed `totalSeconds`.

Settings (`runner\video-settings.json`):
- `minTotalSeconds` / `maxTotalSeconds`: shortest / longest allowed video (13 / 16).
- `scrollPxPerSecond`: natural scroll speed (300).
- `startHoldSeconds` / `endHoldSeconds`: rest at top at the start / at the bottom at the end.
- `pauseSeconds`: default stop at each section; `sectionPauses`: per-section override (`.sel` = 1.9).
- `minLegSeconds`: shortest scroll leg between two stops; `loadAllowanceSeconds`: time allowed for page load.
- `easing`: motion curve; `sections`: selectors of the sections that get a stop; `width`/`height`/`fps`/`crf`: video size and quality.

To re-record one clinic: `node runner\record.js clinics\<slug>\out\index.html`

## Which sheet tab
The runner and send.js work on ONE tab, wherever it sits among the tabs. Say it loosely: `--sheet ocala` finds the tab "Ocala, Florida" (case, commas, extra words like "the ocala sheet" don't matter). If two tabs fit equally well, or none, it stops and lists the tabs; it never guesses. No `--sheet` = first tab (old behaviour); an optional default can be set with `sheetName` in config.json.
- `node runner\tabs.js` lists the tabs, `node runner\tabs.js ocala` shows which one would be picked (changes nothing).
- `node runner\runner.js --once --sheet ocala`, `node runner\send.js --dry-run --sheet ocala`.
- A new tab needs the header row: open it and use menu Dental Redesign -> "1. Set up this sheet". After updating Code.gs deploy a NEW version.

## Sending emails (runner/send.js) — you start it, the runner never sends
- **Recipient:** Claude reads the clinic's own pages and writes `toEmail` + `toEmailEvidence` into `email.json`; the runner puts it in the sheet column `contact_email` (a hand-typed `contact_email` always wins). No address found = `needs_info`.
- **Sender:** SMTP with a Google Workspace app password, `smtp` block in `runner\config.json` (see `config.example.json`; `dailyCap` default 25).
- **Sheet script:** after updating `sheet\Code.gs` (new `approved` action) paste it into Apps Script and deploy a NEW version of the same web app.
- `node runner\send.js --dry-run`  shows what would be sent.
- `node runner\send.js --to-me`    sends every email to your own address as a test (rows stay `ready`).
- `node runner\send.js`            really sends rows with `status = ready` + `approve = yes` (subject, body, video + screenshot attached), waits 1–2.5 min between emails, stops at the daily cap, marks the row `sent`, and logs it in `runner\sent-log.json` so nothing is sent twice.
- Options: `--limit N`, `--rows 3,5`.
