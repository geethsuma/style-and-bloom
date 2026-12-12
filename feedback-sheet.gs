/**
 * Style & Bloom Decor – feedback sheet (Google Apps Script)
 *
 * WHAT IT DOES
 *  - Saves every feedback form submission as a new row in a Google Sheet.
 *  - Shares ONLY approved comments with the website: the person ticked permission AND you typed "yes"
 *    in the Approved column. Only their first name, event type, stars and comment are shared.
 *    Email addresses and full names never leave the sheet.
 *
 * ONE-TIME SETUP (about 10 minutes)
 *  1. Go to sheets.google.com and create a blank sheet called "Style & Bloom feedback".
 *  2. Menu: Extensions > Apps Script. Delete everything in the editor and paste this whole file. Save.
 *  3. Click Deploy > New deployment. Click the gear > Web app.
 *       Execute as:      Me
 *       Who has access:  Anyone
 *     Click Deploy, approve the permissions (Google may warn the app is unverified: Advanced > Go to project).
 *  4. Copy the Web app URL (it ends in /exec).
 *  5. In script.js on GitHub, paste that URL into  feedbackSheetURL:""  and commit. This is the LAST time you edit GitHub for this.
 *
 * DAY TO DAY
 *  - New feedback appears as a row in the "Feedback" tab (the feedback email still arrives as before).
 *  - To show a comment on the website: type  yes  in the Approved column of that row.
 *    Remove the word (or delete the row) to hide it again. It updates on the website within a minute or two.
 *  - Only rows where "May publish" says yes can ever appear, even if you type yes in Approved.
 *
 * IF YOU EDIT THIS CODE LATER: Deploy > Manage deployments > pencil > Version: New version > Deploy.
 */
var SHEET_NAME = 'Feedback';
var HEADERS = ['Timestamp', 'Name', 'Email', 'Event type', 'Rating', 'Message', 'May publish', 'Approved'];
var MAX_SHOWN = 12;

function getSheet_() {
  var ss = SpreadsheetApp.getActive();
  var sh = ss.getSheetByName(SHEET_NAME) || ss.insertSheet(SHEET_NAME);
  if (sh.getLastRow() === 0) {
    sh.appendRow(HEADERS);
    sh.setFrozenRows(1);
    sh.getRange(1, 1, 1, HEADERS.length).setFontWeight('bold');
  }
  return sh;
}

/* Trim, limit length, remove tags, and stop spreadsheet formulas being created from typed text. */
function clean_(v, max) {
  var s = String(v == null ? '' : v).replace(/<[^>]*>/g, '').replace(/\s+/g, ' ').trim().slice(0, max);
  if (/^[=+\-@]/.test(s)) s = "'" + s;
  return s;
}

/* The feedback form posts here. */
function doPost(e) {
  var p = (e && e.parameter) || {};
  if (p.botcheck) return text_('ok');                       // spam trap filled in: ignore
  var message = clean_(p.message, 1500);
  var name = clean_(p.name, 60);
  if (!message || !name) return text_('ok');                // nothing useful to save
  var rating = parseInt(p.rating, 10);
  if (!(rating >= 1 && rating <= 5)) rating = '';
  var lock = LockService.getScriptLock();
  lock.waitLock(10000);
  try {
    getSheet_().appendRow([
      new Date(), name, clean_(p.email, 100), clean_(p.eventType, 40), rating, message,
      String(p.mayPublish).toLowerCase() === 'yes' ? 'yes' : 'no', ''
    ]);
  } finally {
    lock.releaseLock();
  }
  return text_('ok');
}

/* The website asks here for the approved comments (JSON). */
function doGet() {
  var sh = getSheet_();
  var rows = sh.getLastRow() > 1 ? sh.getRange(2, 1, sh.getLastRow() - 1, HEADERS.length).getValues() : [];
  var out = rows.filter(function (r) {
    return String(r[6]).trim().toLowerCase() === 'yes' && String(r[7]).trim().toLowerCase() === 'yes' && String(r[5]).trim();
  }).sort(function (a, b) {
    return new Date(b[0]) - new Date(a[0]);                // newest first
  }).slice(0, MAX_SHOWN).map(function (r) {
    var first = String(r[1]).trim().split(/\s+/)[0] || '';
    var o = { q: String(r[5]).trim() };
    if (first) o.n = first;                                 // first name only
    if (r[3]) o.e = String(r[3]);
    var stars = parseInt(r[4], 10);
    if (stars >= 1 && stars <= 5) o.r = stars;
    return o;
  });
  return ContentService.createTextOutput(JSON.stringify(out)).setMimeType(ContentService.MimeType.JSON);
}

function text_(s) {
  return ContentService.createTextOutput(s);
}
