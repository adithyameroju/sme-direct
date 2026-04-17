/**
 * Deploy as Web app: Execute as Me, Who has access (domain / anyone per policy).
 * Set Script property DASHBOARD_SECRET (Project Settings → Script properties).
 * Same value → APPS_SCRIPT_SECRET in .env
 */

function doGet(e) {
  try {
    var expected = PropertiesService.getScriptProperties().getProperty('DASHBOARD_SECRET');
    if (!expected) {
      return jsonOut({
        ok: false,
        error: 'Set Script property DASHBOARD_SECRET (Project Settings → Script properties)',
      });
    }

    var provided = (e && e.parameter && e.parameter.secret) || '';
    if (provided !== expected) {
      return jsonOut({ ok: false, error: 'Unauthorized' });
    }

    var range = (e && e.parameter && e.parameter.range) || 'Sheet1!A1:Z2000';
    var ss = SpreadsheetApp.getActiveSpreadsheet();
    var values = ss.getRange(range).getDisplayValues();

    return jsonOut({
      ok: true,
      range: range,
      values: values,
    });
  } catch (err) {
    return jsonOut({ ok: false, error: String(err.message || err) });
  }
}

function jsonOut(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(
    ContentService.MimeType.JSON
  );
}
