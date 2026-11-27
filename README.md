# NYC Meetup

One-page site for a single NYC meetup (Dec 11 or 12, 2026). Shows the date, time (New York + Japan), and the meeting address on a map once they're set.

- **Live:** https://nyc-meetup-fixmylife.netlify.app
- **Stack:** Next.js (App Router, `src/`), static export → Netlify (`out/`)

## Updating the event

Everything lives in **`src/data/event.ts`**. Leave a field `null` to show "TBD".

| Field | Example | What it does |
|---|---|---|
| `confirmedDate` | `"2026-12-11"` | Replaces the two date options with the final date |
| `time` | `"18:30"` | 24h New York time; Japan time is calculated automatically |
| `placeName` | `"Joe's Pizza"` | Shown above the address |
| `address` | `"7 Carmine St, New York, NY 10014"` | Drives the embedded map + directions buttons |
| `notes` | `["Bring a jacket"]` | Optional details list |
| `rsvpEndpoint` | `"/api/rsvp"` | Where the RSVP form posts |

RSVPs: the form posts to `/api/rsvp` (`netlify/functions/rsvp.mts`), which forwards to the Google Apps Script web app (env var `RSVP_SCRIPT_URL`, falls back to the URL in the function) that appends to the Google Sheet.

When both date and time are set, Google Calendar / .ics buttons appear.

## Local dev

```bash
npm install
npm run dev
npm run build   # outputs static site to out/
```
