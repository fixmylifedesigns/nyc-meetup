// ─────────────────────────────────────────────────────────────
//  Paste this into the SAME Apps Script project that receives the
//  RSVPs (alongside your existing doPost). It adds a read-only
//  doGet that the /guests page uses to list who RSVP'd.
//
//  1. Set GUESTS_KEY below to a password only you know
//     (don't commit your real password to the repo).
//  2. Deploy → Manage deployments → ✏️ edit the existing web app →
//     Version: "New version" → Deploy. (Keeps the same /exec URL.)
//
//  If your project already has a doGet, merge this into it instead.
// ─────────────────────────────────────────────────────────────

const GUESTS_KEY = 'CHANGE-ME';
const GUESTS_SHEET_ID = '1maxpu2sCI__Kdc5pn1OMje0F-gCSCKdRoN3kcRIGu0k'; // "Friends Hangout – RSVP"
const GUESTS_TAB = 'RSVP';

function doGet(e) {
  const p = (e && e.parameter) || {};
  if (p.action !== 'list') return guestsJson_({ success: false, message: 'Unknown action.' });
  if (GUESTS_KEY === 'CHANGE-ME' || p.key !== GUESTS_KEY) {
    return guestsJson_({ success: false, message: 'Wrong password.' });
  }

  const sheet = SpreadsheetApp.openById(GUESTS_SHEET_ID).getSheetByName(GUESTS_TAB);
  const rows = sheet.getDataRange().getDisplayValues().slice(1); // skip header row
  const guests = rows
    .filter(function (r) { return r[0] || r[1]; })
    .map(function (r) {
      return { name: r[0], email: r[1], relationship: r[2], submittedAt: r[3] };
    });

  return guestsJson_({ success: true, guests: guests });
}

function guestsJson_(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(ContentService.MimeType.JSON);
}
