const NY = "America/New_York";
const JP = "Asia/Tokyo";

/** Offset in minutes of New York from UTC at a given instant (e.g. -300 for EST). */
function nyOffsetMinutes(at: Date): number {
  const part = new Intl.DateTimeFormat("en-US", {
    timeZone: NY,
    timeZoneName: "shortOffset",
  })
    .formatToParts(at)
    .find((p) => p.type === "timeZoneName")?.value ?? "GMT-5";
  const m = part.match(/GMT([+-])(\d{1,2})(?::(\d{2}))?/);
  if (!m) return -300;
  const sign = m[1] === "-" ? -1 : 1;
  return sign * (Number(m[2]) * 60 + Number(m[3] ?? 0));
}

/** Turn a New York wall-clock date + time into a real Date. */
export function nyDateTime(date: string, time: string): Date {
  const [y, mo, d] = date.split("-").map(Number);
  const [h, mi] = time.split(":").map(Number);
  const guess = new Date(Date.UTC(y, mo - 1, d, h, mi));
  return new Date(guess.getTime() - nyOffsetMinutes(guess) * 60_000);
}

/** Noon on that day in NY — safe instant for formatting a date-only value. */
export function nyDate(date: string): Date {
  return nyDateTime(date, "12:00");
}

export function formatDay(d: Date, tz = NY, locale = "en-US") {
  return new Intl.DateTimeFormat(locale, {
    timeZone: tz,
    weekday: "long",
    month: "long",
    day: "numeric",
  }).format(d);
}

export function formatShortDay(d: Date, tz = NY) {
  return new Intl.DateTimeFormat("en-US", {
    timeZone: tz,
    weekday: "short",
    month: "short",
    day: "numeric",
  }).format(d);
}

export function formatTime(d: Date, tz = NY) {
  const t = new Intl.DateTimeFormat("en-US", {
    timeZone: tz,
    hour: "numeric",
    minute: "2-digit",
    timeZoneName: tz === JP ? undefined : "short",
  }).format(d);
  return tz === JP ? `${t} JST` : t;
}

export const TZ = { NY, JP };
