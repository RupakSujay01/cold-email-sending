# Sheet setup (5 minutes, free)
1. Go to sheets.google.com -> **Blank spreadsheet** -> name it "Dental Redesign".
2. Menu **Extensions -> Apps Script**. Delete the sample code, paste all of `sheet/Code.gs`, click **Save** (disk icon).
3. Back in the sheet, reload the page. A new menu **Dental Redesign** appears.
   - **1. Set up this sheet** (first time Google asks you to authorise the script: Advanced -> Go to project -> Allow).
   - It creates the headers, dropdowns and colours, and shows your **secret token**. Copy it.
4. In Apps Script: **Deploy -> New deployment -> type: Web app** -> Execute as: **Me**, Who has access: **Anyone** -> Deploy -> copy the **Web app URL** (ends with /exec).
   The token protects it: without the token the URL returns "bad token".
5. Put the URL and token in `runner/config.json` (copy from `config.example.json`).
6. Add clinics: column A = name, column B = link (website, old-site link or Google Maps link), column C = `new`.
Re-deploy (Deploy -> Manage deployments -> edit -> new version) whenever you change Code.gs.

## Columns
name | link | status | page_link | video_link | review_count | contact_email | qa_notes | approve | updated
- **status:** new -> processing -> ready / needs_info / error. (`sent` is for the email step, later.)
- **review_count:** type the real Google review count here if you know it; the runner puts it into the page. Leave empty if unknown (status becomes `needs_info`).
- **approve:** you set `yes` after checking the page. Nothing is ever sent without `yes`.
- To re-run a row: set status back to `new`.
