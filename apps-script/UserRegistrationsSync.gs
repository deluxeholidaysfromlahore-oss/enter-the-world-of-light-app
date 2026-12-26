/**
 * Google Apps Script — Private Admin-Only User Registration Sheet Sync
 *
 * SETUP (2 Minutes, 100% Free):
 * 1. Open Google Sheets (https://sheets.new) with your admin Google account:
 *    deluxeholidaysfromlahore@gmail.com
 * 2. Name the sheet: "Enter the World of Light - Registered Users"
 * 3. Keep Share settings as "Restricted — Only people with access" (Admin only!).
 * 4. Go to Extensions -> Apps Script, delete any default code, and paste this file.
 * 5. Go to Project Settings -> Script Properties and add:
 *      - Key: SHEET_SYNC_SECRET
 *      - Value: <choose a strong random secret, e.g. 32+ chars>
 * 6. Click Deploy -> New deployment -> Type: Web app
 *      - Execute as: Me (admin)
 *      - Who has access: Anyone (requests are still strictly rejected unless secret matches!)
 * 7. Copy the deployed Web App URL and set these 2 server environment variables:
 *      - USER_SIGNUPS_SHEET_WEBHOOK_URL=<your Web App URL>
 *      - USER_SIGNUPS_SHEET_SECRET=<the exact same secret>
 *
 * Security Notes:
 * - Passwords are NEVER sent or stored here.
 * - All cells are sanitized to neutralize spreadsheet formula injection (=, +, -, @).
 * - Duplicate UIDs are ignored so the sheet stays clean.
 */

var SHEET_NAME = 'Registered Users';

function sanitizeSheetCell_(value) {
  var str = String(value === undefined || value === null ? '' : value)
    .replace(/[\r\n]+/g, ' ')
    .trim()
    .slice(0, 300);
  if (/^[=+\-@\t\r]/.test(str)) {
    return "'" + str;
  }
  return str;
}

function getOrCreateSheet_() {
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  var sheet = ss.getSheetByName(SHEET_NAME);
  if (!sheet) {
    sheet = ss.insertSheet(SHEET_NAME);
  }
  if (sheet.getLastRow() === 0) {
    sheet.appendRow([
      'Timestamp (ISO)',
      'UID',
      'First Name',
      'Surname',
      'Full Name',
      'Email Address',
      'Contact Number',
      'Account Method',
      'Role',
    ]);
    sheet.getRange(1, 1, 1, 9).setFontWeight('bold');
    sheet.setFrozenRows(1);
  }
  return sheet;
}

function doPost(e) {
  var lock = LockService.getScriptLock();
  try {
    if (!e || !e.postData || !e.postData.contents) {
      return jsonResponse_(400, { ok: false, error: 'Missing payload' });
    }

    var props = PropertiesService.getScriptProperties();
    var expectedSecret = props.getProperty('SHEET_SYNC_SECRET');
    if (!expectedSecret || expectedSecret.length < 16) {
      return jsonResponse_(500, { ok: false, error: 'Server secret not configured' });
    }

    var data = JSON.parse(e.postData.contents);
    if (!data || data.secret !== expectedSecret) {
      return jsonResponse_(403, { ok: false, error: 'Unauthorized' });
    }

    var uid = sanitizeSheetCell_(data.uid);
    var firstName = sanitizeSheetCell_(data.firstName);
    var surname = sanitizeSheetCell_(data.surname);
    var email = sanitizeSheetCell_(data.email).toLowerCase();
    var contactNumber = sanitizeSheetCell_(data.contactNumber);
    var authMethod = sanitizeSheetCell_(data.authMethod || 'manual_email');
    var createdAt = sanitizeSheetCell_(data.createdAt || new Date().toISOString());

    if (!uid || !email || !firstName || !surname) {
      return jsonResponse_(400, { ok: false, error: 'Missing required fields' });
    }

    lock.waitLock(10000);
    var sheet = getOrCreateSheet_();
    var lastRow = sheet.getLastRow();

    // Prevent duplicate rows for the same UID
    if (lastRow > 1) {
      var uidValues = sheet.getRange(2, 2, lastRow - 1, 1).getValues();
      for (var i = 0; i < uidValues.length; i++) {
        if (String(uidValues[i][0]) === uid) {
          return jsonResponse_(200, { ok: true, duplicate: true });
        }
      }
    }

    sheet.appendRow([
      createdAt,
      uid,
      firstName,
      surname,
      firstName + ' ' + surname,
      email,
      contactNumber,
      authMethod,
      'user',
    ]);

    return jsonResponse_(200, { ok: true, synced: true });
  } catch (err) {
    return jsonResponse_(500, { ok: false, error: 'Sync failed' });
  } finally {
    try {
      lock.releaseLock();
    } catch (ignore) {}
  }
}

function jsonResponse_(statusCode, obj) {
  return ContentService.createTextOutput(JSON.stringify(obj))
    .setMimeType(ContentService.MimeType.JSON);
}
