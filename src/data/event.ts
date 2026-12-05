// ─────────────────────────────────────────────────────────────
//  EDIT THIS FILE to update the meetup. Everything on the page
//  comes from here. Leave a field as null to show "TBD".
// ─────────────────────────────────────────────────────────────

export type MeetupEvent = {
  title: string;
  subtitle: string;
  /** Candidate dates (YYYY-MM-DD, New York time). */
  dateOptions: string[];
  /** Set to one of dateOptions once decided, e.g. "2026-12-11". */
  confirmedDate: string | null;
  /** 24h time in New York, e.g. "18:30". */
  time: string | null;
  /** Rough length in hours (used for the calendar invite). */
  durationHours: number;
  /** Name of the place, e.g. "Joe's Pizza". */
  placeName: string | null;
  /** Full street address — this drives the map. */
  address: string | null;
  /** Extra info: what to bring, dress code, who's coming, etc. */
  notes: string[];
  /** Where the RSVP form posts (the /api/rsvp Netlify function). */
  rsvpEndpoint: string | null;
};

export const event: MeetupEvent = {
  title: "NYC Meetup",
  subtitle: "Let's link up in New York — details coming soon.",
  dateOptions: ["2026-12-11", "2026-12-12"],
  confirmedDate: "2026-12-11",
  time: "21:30",
  durationHours: 3,
  placeName: "Nurse Bettie Cocktail Bar",
  address: "106 Norfolk St, New York, NY 10002",
  notes: [],
  // Netlify function that forwards to the Google Apps Script (see netlify/functions/rsvp.mts).
  // Null = RSVP button disabled.
  rsvpEndpoint: "/api/rsvp",
};
