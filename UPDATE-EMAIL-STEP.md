# Update: email drafts (apply on top of your working setup)
1. Unzip `dental-redesign-email-update.zip` INTO `C:\dental` and choose "Replace files" (it overwrites only: runner\runner.js, runner\prompt.md, runner\README.md, sheet\Code.gs and adds runner\email.js + runner\email-template.json). Your `runner\config.json` is not touched.
2. In your Google Sheet: Extensions > Apps Script > select all > paste the new `sheet\Code.gs` > Save.
   Then Deploy > Manage deployments > pencil icon > Version: New version > Deploy (same URL stays).
3. In the sheet menu: Dental Redesign > "1. Set up this sheet" (adds 3 new columns: email_subject, email_body, followup_body; your rows stay).
4. Run a row as usual. When it is ready, the email draft is in the sheet. Check the observation line, then approve.
To change wording, sender, or address: edit `runner\email-template.json` only.
