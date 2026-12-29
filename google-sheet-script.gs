/**
 * Beat career test: saves each finished test as a row in the "Responses" sheet.
 * Paste into Extensions > Apps Script of the "Beat Career Test Responses" sheet,
 * then Deploy > New deployment > Web app (Execute as: Me, Who has access: Anyone).
 */
const SHEET = 'Responses';

function doPost(e) {
  const lock = LockService.getScriptLock();
  try {
    lock.waitLock(10000);
    const d = JSON.parse((e && e.postData && e.postData.contents) || '{}');
    if (d.website) return out({ ok: false });               // hidden field that only bots fill in
    if (!d.name || String(d.name).length > 60) return out({ ok: false });
    const sh = SpreadsheetApp.getActiveSpreadsheet().getSheetByName(SHEET);
    const head = sh.getRange(1, 1, 1, sh.getLastColumn()).getValues()[0];
    d['Submitted at'] = new Date();
    const map = {
      'Name': 'name', 'WhatsApp': 'phone', 'Stage': 'stage', 'Studied': 'study', 'Goal': 'goal',
      'When to start': 'when', 'What holds them back': 'block', 'Best start course': 'best',
      'Also consider': 'light', 'Next step course': 'next', 'Another option': 'other',
      'Strongest field': 'core', 'Match': 'verdict', 'Fit score (%)': 'fit', 'Work style': 'style',
      'Top 3 fields': 'top', 'Puzzles right': 'right', 'Readiness': 'ready', 'Result code': 'code', 'Page': 'page'
    };
    const clean = v => {                                       // stop text being read as a formula
      if (v === undefined || v === null) return '';
      if (v instanceof Date || typeof v === 'number') return v;
      const s = String(v).slice(0, 500);
      return /^[=+\-@]/.test(s) ? "'" + s : s;
    };
    sh.appendRow(head.map(h => clean(h === 'Submitted at' ? d[h] : d[map[h]])));
    return out({ ok: true });
  } catch (err) {
    return out({ ok: false, error: String(err) });
  } finally {
    lock.releaseLock();
  }
}

function doGet() { return out({ ok: true, service: 'Beat career test' }); }

function out(o) {
  return ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON);
}
