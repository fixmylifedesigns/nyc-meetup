# Changelog

## 0.1.0 — 2026-11-28
- Initial single-event meetup page: date options (Dec 11 / 12), time TBD with NY + Japan time, address placeholder with Google Maps embed when set, directions + add-to-calendar buttons.
- Config in `src/data/event.ts`; static export deployed to Netlify.

## 0.2.0 — 2026-11-27
- RSVP form (name, email, how we know each other) saving to Google Sheets via Apps Script.
- RSVPs go through a Netlify function at `/api/rsvp` (`netlify/functions/rsvp.mts`) instead of the browser calling Apps Script directly. The function surfaces Google's error text in `detail` when the script replies with HTML.

## 0.3.0 — 2026-12-04
- Date confirmed: Friday, Dec 11, 2026.
- Venue set: Nurse Bettie Cocktail Bar, 106 Norfolk St, New York, NY 10002 (Lower East Side) — map + directions now live. Time still TBD.

## 0.4.0 — 2026-12-04
- `/guests` host page: password-protected list of RSVPs read from the Google Sheet via a new Netlify function (`/api/guests`) and an Apps Script `doGet` (`apps-script/guests.gs`). Not indexed by search engines.

## 0.4.1 — 2026-12-05
- Time set: 9:30 PM New York (add-to-calendar buttons now show).
- Removed the Japan time from the page.

## 0.4.2 — 2026-12-05
- `/api/guests` now returns an error (instead of an empty list) when the Apps Script replies with success but no `guests` array — i.e. a different `doGet` answered.
