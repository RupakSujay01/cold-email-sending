/**
 * Dental Redesign — Google Sheet control panel (Apps Script). Free.
 * Sheet columns (row 1 = headers):
 * A name | B link | C status | D page_link | E video_link | F review_count | G contact_email | H qa_notes | I approve | J updated | K email_subject | L email_body | M followup_body
 * status: new -> processing -> ready | needs_info | error ; later: sent
 * The PC runner talks to this script through the Web App URL (deploy it, see SETUP.md). Secret token = Script property TOKEN.
 */
const HEADERS = ['name','link','status','page_link','video_link','review_count','contact_email','qa_notes','approve','updated','email_subject','email_body','followup_body'];
const STATUSES = ['new','processing','ready','needs_info','error','sent'];

function onOpen() {
  SpreadsheetApp.getUi().createMenu('Dental Redesign')
    .addItem('1. Set up this sheet', 'setupSheet')
    .addItem('2. Create / show secret token', 'showToken')
    .addItem('Mark selected rows as new (re-run)', 'markSelectedNew')
    .addToUi();
}

function setupSheet() {
  const sh = SpreadsheetApp.getActiveSheet();
  sh.getRange(1, 1, 1, HEADERS.length).setValues([HEADERS]).setFontWeight('bold').setBackground('#0E1B3D').setFontColor('#ffffff');
  sh.setFrozenRows(1);
  const statusRule = SpreadsheetApp.newDataValidation().requireValueInList(STATUSES, true).setAllowInvalid(false).build();
  sh.getRange(2, 3, 1000, 1).setDataValidation(statusRule);
  const approveRule = SpreadsheetApp.newDataValidation().requireValueInList(['yes','no'], true).setAllowInvalid(false).build();
  sh.getRange(2, 9, 1000, 1).setDataValidation(approveRule);
  const colors = { new:'#E8F0FE', processing:'#FFF4CE', ready:'#D7F5E0', needs_info:'#FDE3C8', error:'#F9D2D2', sent:'#E2E2E2' };
  sh.setConditionalFormatRules(Object.keys(colors).map(k => SpreadsheetApp.newConditionalFormatRule()
    .whenTextEqualTo(k).setBackground(colors[k]).setRanges([sh.getRange(2, 3, 1000, 1)]).build()));
  sh.setColumnWidths(1, 2, 220); sh.setColumnWidth(8, 420); sh.setColumnWidths(4, 2, 260); sh.setColumnWidth(11, 260); sh.setColumnWidth(12, 520); sh.setColumnWidth(13, 360);
  showToken();
}

function showToken() {
  const props = PropertiesService.getScriptProperties();
  let t = props.getProperty('TOKEN');
  if (!t) { t = Utilities.getUuid().replace(/-/g, '') + Utilities.getUuid().replace(/-/g, ''); props.setProperty('TOKEN', t); }
  SpreadsheetApp.getUi().alert('Your secret token (paste it into runner/config.json as "token"):\n\n' + t + '\n\nKeep it private.');
  return t;
}

function markSelectedNew() {
  const sh = SpreadsheetApp.getActiveSheet(), r = sh.getActiveRange();
  for (let i = 0; i < r.getNumRows(); i++) { const row = r.getRow() + i; if (row > 1) sh.getRange(row, 3).setValue('new'); }
}

// ---------- Web App (used by the PC runner) ----------
function out_(obj) { return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(ContentService.MimeType.JSON); }
function auth_(token) { return token && token === PropertiesService.getScriptProperties().getProperty('TOKEN'); }

function doGet(e) { return handle_(e.parameter || {}); }
function doPost(e) {
  let body = {}; try { body = JSON.parse(e.postData.contents); } catch (err) {}
  return handle_(Object.assign({}, e.parameter || {}, body));
}

function handle_(p) {
  if (!auth_(p.token)) return out_({ ok: false, error: 'bad token' });
  const lock = LockService.getScriptLock(); lock.waitLock(20000);
  try {
    const ss = SpreadsheetApp.getActiveSpreadsheet();
    if (p.action === 'tabs') return out_({ ok: true, tabs: ss.getSheets().map(s => s.getName()) });   // the runner picks the tab itself (runner/tabs.js)
    // which tab: the runner sends the exact "sheet" name it resolved. Not given -> the first tab, as before.
    const want = String(p.sheet || '').trim();
    const sh = want ? ss.getSheetByName(want) : ss.getSheets()[0];
    if (!sh) return out_({ ok: false, error: 'tab "' + want + '" not found. Tabs: ' + ss.getSheets().map(s => s.getName()).join(', ') });
    const last = sh.getLastRow();
    if (p.action === 'next') {                       // claim the first row with status "new"
      for (let r = 2; r <= last; r++) {
        const v = sh.getRange(r, 1, 1, HEADERS.length).getValues()[0];
        if (String(v[2]).trim() === 'new' && String(v[0]).trim() && String(v[1]).trim()) {
          sh.getRange(r, 3).setValue('processing'); sh.getRange(r, 10).setValue(new Date());
          const row = {}; HEADERS.forEach((h, i) => row[h] = v[i]); row.row = r; row.updated = String(row.updated || '');
          return out_({ ok: true, row });
        }
      }
      return out_({ ok: true, row: null });
    }
    if (p.action === 'update') {                      // write fields into a row
      const r = parseInt(p.row, 10); if (!(r >= 2 && r <= last)) return out_({ ok: false, error: 'bad row' });
      const fields = typeof p.fields === 'string' ? JSON.parse(p.fields) : (p.fields || {});
      Object.keys(fields).forEach(k => { const c = HEADERS.indexOf(k); if (c > -1 && k !== 'name' && k !== 'link' && k !== 'approve') sh.getRange(r, c + 1).setValue(fields[k]); });
      sh.getRange(r, 10).setValue(new Date());
      return out_({ ok: true });
    }
    if (p.action === 'approved') {                    // rows ready to send: status ready + approve yes + address + draft
      const rows = [];
      for (let r = 2; r <= last; r++) {
        const v = sh.getRange(r, 1, 1, HEADERS.length).getValues()[0], o = {}; HEADERS.forEach((h, i) => o[h] = v[i]); o.row = r; o.updated = String(o.updated || '');
        if (String(o.status).trim() === 'ready' && String(o.approve).trim().toLowerCase() === 'yes') rows.push(o);
      }
      return out_({ ok: true, rows });
    }
    return out_({ ok: false, error: 'unknown action' });
  } finally { lock.releaseLock(); }
}

// ---------- Sending: done by the PC (runner/send.js, SMTP). This script only lists the approved rows ('approved' action). ----------
