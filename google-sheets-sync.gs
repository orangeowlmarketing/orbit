/**
 * Orbit by Orange Owl: Google Sheets sync
 *
 * Paste this into Extensions → Apps Script in your own Google Sheet,
 * set SECRET below, then Deploy → New deployment → Web app
 * (Execute as: Me · Who has access: Anyone). Paste the Web app URL and
 * your passphrase into Orbit's Data & settings page.
 *
 * Your data goes straight from your browser to this sheet. Keep the URL and
 * passphrase private: together they allow reading and writing planner data.
 */
const SECRET = 'change-me-to-a-long-random-passphrase';

function doPost(e) {
  let req;
  try { req = JSON.parse(e.postData.contents); } catch (err) { return out_({ ok: false, error: 'Bad request' }); }
  if (SECRET.indexOf('change-me') === 0) return out_({ ok: false, error: 'Set your own SECRET passphrase in the script first' });
  if (!req || req.secret !== SECRET) return out_({ ok: false, error: 'Wrong passphrase' });

  const ss = SpreadsheetApp.getActiveSpreadsheet();
  if (req.action === 'ping') return out_({ ok: true, sheet: ss.getName() });
  if (req.action === 'pull') return out_({ ok: true, state: readData_(ss) });
  if (req.action === 'push') {
    const lock = LockService.getScriptLock();
    lock.waitLock(20000);
    try {
      writeEvents_(ss, req.rows || []);
      writeData_(ss, req.state || {});
    } finally { lock.releaseLock(); }
    return out_({ ok: true, savedAt: new Date().toISOString() });
  }
  return out_({ ok: false, error: 'Unknown action' });
}

function doGet() {
  return out_({ ok: true, info: 'Orbit sync is running. Use Orbit to sync.' });
}

function out_(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(ContentService.MimeType.JSON);
}

function sheet_(ss, name) {
  return ss.getSheetByName(name) || ss.insertSheet(name);
}

// Human-readable table of events (rebuilt on every sync)
function writeEvents_(ss, rows) {
  const sh = sheet_(ss, 'Events');
  sh.clear();
  if (!rows.length) return;
  sh.getRange(1, 1, rows.length, rows[0].length).setValues(rows);
  sh.getRange(1, 1, 1, rows[0].length).setFontWeight('bold').setBackground('#F57F2E').setFontColor('#FFFFFF');
  sh.setFrozenRows(1);
  sh.autoResizeColumns(1, rows[0].length);
}

// Full planner state for restoring on other devices (hidden sheet, base64 chunks)
function writeData_(ss, state) {
  const sh = sheet_(ss, '_planner_data');
  sh.clear();
  const b64 = Utilities.base64EncodeWebSafe(JSON.stringify(state), Utilities.Charset.UTF_8);
  const chunks = [];
  for (let i = 0; i < b64.length; i += 40000) chunks.push(['x' + b64.slice(i, i + 40000)]); // 'x' prefix keeps cells plain text
  if (chunks.length) sh.getRange(1, 1, chunks.length, 1).setValues(chunks);
  if (ss.getSheets().length > 1 && !sh.isSheetHidden()) sh.hideSheet();
}

function readData_(ss) {
  const sh = ss.getSheetByName('_planner_data');
  if (!sh || sh.getLastRow() === 0) return null;
  const b64 = sh.getRange(1, 1, sh.getLastRow(), 1).getValues().map(function (r) { return String(r[0]).slice(1); }).join('');
  const json = Utilities.newBlob(Utilities.base64DecodeWebSafe(b64)).getDataAsString('UTF-8');
  return JSON.parse(json);
}
