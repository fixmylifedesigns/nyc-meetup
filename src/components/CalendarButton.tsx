"use client";

type Props = {
  title: string;
  startISO: string;
  endISO: string;
  location: string;
  details: string;
};

function icsStamp(iso: string) {
  return iso.replace(/[-:]/g, "").replace(/\.\d{3}/, "");
}

function escapeIcs(s: string) {
  return s.replace(/\\/g, "\\\\").replace(/\n/g, "\\n").replace(/,/g, "\\,").replace(/;/g, "\\;");
}

export default function CalendarButton({ title, startISO, endISO, location, details }: Props) {
  const download = () => {
    const ics = [
      "BEGIN:VCALENDAR",
      "VERSION:2.0",
      "PRODID:-//fixmylife//nyc-meetup//EN",
      "BEGIN:VEVENT",
      `UID:nyc-meetup-${icsStamp(startISO)}@fixmylife`,
      `DTSTAMP:${icsStamp(new Date().toISOString())}`,
      `DTSTART:${icsStamp(startISO)}`,
      `DTEND:${icsStamp(endISO)}`,
      `SUMMARY:${escapeIcs(title)}`,
      `LOCATION:${escapeIcs(location)}`,
      `DESCRIPTION:${escapeIcs(details)}`,
      "END:VEVENT",
      "END:VCALENDAR",
    ].join("\r\n");
    const blob = new Blob([ics], { type: "text/calendar" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "nyc-meetup.ics";
    a.click();
    URL.revokeObjectURL(url);
  };

  const gcal =
    "https://calendar.google.com/calendar/render?action=TEMPLATE" +
    `&text=${encodeURIComponent(title)}` +
    `&dates=${icsStamp(startISO)}/${icsStamp(endISO)}` +
    `&location=${encodeURIComponent(location)}` +
    `&details=${encodeURIComponent(details)}`;

  return (
    <div className="btn-row">
      <a className="btn" href={gcal} target="_blank" rel="noopener noreferrer">
        Google Calendar
      </a>
      <button className="btn btn-ghost" onClick={download}>
        Apple / Outlook (.ics)
      </button>
    </div>
  );
}
