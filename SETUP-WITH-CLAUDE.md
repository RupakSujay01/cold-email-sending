# SETUP TASK FOR CLAUDE CODE (Windows) — read fully, then do it step by step

You are Claude Code running on the owner's Windows PC, in the folder `dental-redesign` (the folder that contains this file, `tools/`, `runner/`, `sheet/`, `template/`).
Goal: install and configure everything so `node runner\runner.js --once` can process a row from the owner's Google Sheet. Work through the steps below IN ORDER. Do everything you can yourself; for the few steps only the owner can do (logins, pasting into Google), STOP, tell them exactly what to do in plain words, and wait for them to say "done".

## Rules
- NEVER edit anything in `template/`, `template-v1.0/`, `docs/`, `tools/`, `CLAUDE.md`, `README.md`, `data/`, `FREEZE.sha256` (frozen). You may only create `runner\config.json` and files outside this folder.
- Do not print or store the secret token anywhere except `runner\config.json`.
- Do not send emails, do not create anything on GitHub except the repo named below, do not run anything not listed here.
- After each step, report PASS/FAIL in one line. If something fails, show the exact error and the fix you tried; do not skip ahead.

## Step 1 — tools (you do it)
Run in PowerShell and check each: `node -v` (need >= 18), `git --version`, `gh --version`, `ffmpeg -version`.
Install any missing one with winget (accept prompts): `winget install OpenJS.NodeJS.LTS`, `winget install Git.Git`, `winget install GitHub.cli`, `winget install Gyan.FFmpeg` (ffmpeg optional). If winget installs something, a NEW terminal is needed for PATH: tell the owner to close and reopen the terminal, then run `claude` again in this folder and say "continue setup".

## Step 2 — project check (you do it)
`powershell -ExecutionPolicy Bypass -File .\setup.ps1`
Every line of the self-check must say PASS (it needs internet for Google Fonts). If a line FAILs, stop and report it.

## Step 3 — GitHub preview site (owner logs in, you do the rest)
1. Run `gh auth status`. If not logged in, tell the owner: "Run `gh auth login` in a terminal, choose GitHub.com, HTTPS, login with browser, then tell me done." Wait.
2. Ask the owner for their GitHub username if `gh api user --jq .login` does not give it.
3. Create the repo next to this folder: from the PARENT folder of `dental-redesign` run
   `gh repo create dental-previews --public --clone --description "Clinic preview pages"`
   (if it already exists, just `git clone` it).
4. In that new folder create `index.html` containing `<!doctype html><title>Previews</title>`, then `git add -A`, commit "init", `git push -u origin HEAD`.
5. Turn on Pages: `gh api -X POST repos/<USER>/dental-previews/pages -f "source[branch]=main" -f "source[path]=/"` (if it says Pages already exists, fine).
6. Note the values: `pagesRepoPath` = full path of the cloned folder (use double backslashes in JSON), `pagesBaseUrl` = `https://<USER>.github.io/dental-previews`.

## Step 4 — Google Sheet (owner does the Google parts)
Tell the owner, in this order, and wait for "done" after each:
1. Copy the script to the clipboard yourself: `Get-Content sheet\Code.gs -Raw | Set-Clipboard`, then say: "Open sheets.google.com, create a blank sheet named Dental Redesign, then Extensions > Apps Script, delete the sample code, press Ctrl+V to paste, press Save."
2. "Reload the sheet. Use the new menu Dental Redesign > 1. Set up this sheet. Google will ask you to authorise it (Advanced > Go to project > Allow). A box shows a secret token: copy it and paste it to me here." (the token goes only into runner\config.json).
3. "In Apps Script: Deploy > New deployment > type Web app > Execute as: Me > Who has access: Anyone > Deploy. Copy the Web app URL (ends with /exec) and paste it to me."

## Step 5 — config (you do it)
Copy `runner\config.example.json` to `runner\config.json` and fill: `webAppUrl`, `token`, `pagesRepoPath`, `pagesBaseUrl`. Keep valid JSON (double backslashes in Windows paths).

## Step 6 — connection test (you do it)
Run a quick check that the sheet answers: in PowerShell run
`node -e "const c=require('./runner/config.json');fetch(c.webAppUrl,{method:'POST',headers:{'Content-Type':'text/plain'},body:JSON.stringify({action:'next',token:'WRONG'})}).then(r=>r.text()).then(console.log)"`
Expected output contains `bad token` (proves the URL works and is protected). If you see HTML or an error page instead, the deployment access is wrong: tell the owner to redeploy with "Who has access: Anyone".

## Step 7 — first real run (owner adds a row)
Tell the owner: "In the sheet add one row: A = clinic name, B = the clinic's website or Google Maps link, C = new."
Then run `node runner\runner.js --once` and show the progress. It takes about 5-15 minutes (Claude works headless). At the end tell the owner: the row status, the page link, the video link and the QA notes from the sheet, and open the page link for them (`start <url>`; Pages can take 1-2 minutes to go live).

## Step 8 — finish
Tell the owner how to run it daily: double-click `run-runner.bat` (leave the window open), add rows with status `new`, fill `review_count` when a row says needs_info, set `approve = yes` after checking each page. Emails are NOT sent by this setup (that step comes later).
