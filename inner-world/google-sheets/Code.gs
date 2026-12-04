// Inner World <-> Google Sheets. Paste into Extensions > Apps Script in a new Sheet.
// Change SECRET to a long phrase only you know, then Deploy > Web app.
const SECRET = 'change-this-to-a-long-private-phrase';
const HEAD = ['id', 'updated', 'type', 'date', 'title', 'text', 'json'];

function doPost(e) {
  const lock = LockService.getScriptLock();
  lock.waitLock(20000);
  try {
    const body = JSON.parse(e.postData.contents);
    if (SECRET.indexOf('change-this') === 0) return out({ ok: false, error: 'Set your own SECRET in Code.gs' });
    if (body.secret !== SECRET) return out({ ok: false, error: 'Wrong secret' });
    const ss = SpreadsheetApp.getActiveSpreadsheet();
    const sheet = ss.getSheetByName('records') || ss.insertSheet('records');
    const store = {};
    sheet.getDataRange().getValues().slice(1).forEach(r => {
      try { const x = JSON.parse(r[6]); store[x.id] = x; } catch (err) {}
    });
    (body.records || []).forEach(x => {
      if (!store[x.id] || x.updated > store[x.id].updated) store[x.id] = x;
    });
    const list = Object.keys(store).map(k => store[k]);
    const tooBig = list.filter(x => JSON.stringify(x).length > 49000);
    if (tooBig.length) return out({ ok: false, error: 'One entry is too long for a sheet cell. Split it.' });
    const rows = list.map(x => [x.id, x.updated, x.type, safe(x.date), safe(x.title), safe(x.text), JSON.stringify(x)]);
    sheet.clearContents();
    sheet.getRange(1, 1, rows.length + 1, HEAD.length).setNumberFormat('@').setValues([HEAD].concat(rows));
    return out({ ok: true, records: list.concat(inbox(ss)) });
  } catch (err) {
    return out({ ok: false, error: String(err) });
  } finally {
    lock.releaseLock();
  }
}

// Optional tab "watch" with headers: date | sleep | water | steps | screen | heart | weight | energy
// An iPhone Shortcut can append rows there. They show up under Health.
function inbox(ss) {
  const s = ss.getSheetByName('watch');
  if (!s) return [];
  const v = s.getDataRange().getValues();
  const head = v.shift();
  return v.filter(r => r[0]).map(r => {
    const date = r[0] instanceof Date ? Utilities.formatDate(r[0], ss.getSpreadsheetTimeZone(), 'yyyy-MM-dd') : String(r[0]);
    const x = { id: 'vital-' + date, type: 'vital', date: date, created: 1, updated: 1 };
    head.forEach((h, i) => { if (i && r[i] !== '') x[h] = r[i]; });
    return x;
  });
}

function safe(v) { v = v == null ? '' : String(v).slice(0, 49000); return /^[=+\-@]/.test(v) ? "'" + v : v; }
function out(o) { return ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON); }
