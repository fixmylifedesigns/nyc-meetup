import { event } from "@/data/event";
import CalendarButton from "@/components/CalendarButton";
import RsvpForm from "@/components/RsvpForm";
import { TZ, formatDay, formatShortDay, formatTime, nyDate, nyDateTime } from "@/lib/time";

export default function Home() {
  const { confirmedDate, time, address, placeName } = event;

  const start = confirmedDate && time ? nyDateTime(confirmedDate, time) : null;
  const end = start ? new Date(start.getTime() + event.durationHours * 3_600_000) : null;
  const locationText = [placeName, address].filter(Boolean).join(", ");
  const mapQuery = encodeURIComponent(locationText);

  return (
    <main className="wrap">
      <header className="hero">
        <p className="eyebrow">New York City · December 2026</p>
        <h1>{event.title}</h1>
        <p className="sub">{event.subtitle}</p>
      </header>

      {/* DATE */}
      <section className="card">
        <h2><span className="icon">📅</span> When</h2>
        {confirmedDate ? (
          <p className="big">{formatDay(nyDate(confirmedDate))}</p>
        ) : (
          <>
            <div className="options">
              {event.dateOptions.map((d) => (
                <span key={d} className="pill">{formatShortDay(nyDate(d))}</span>
              ))}
            </div>
            <p className="muted">Date not locked in yet — one of these.</p>
          </>
        )}

        <div className="times">
          <div>
            <span className="label">New York</span>
            <span className="value">{start ? formatTime(start, TZ.NY) : "Time TBD"}</span>
          </div>
          <div>
            <span className="label">Japan</span>
            <span className="value">
              {start ? `${formatTime(start, TZ.JP)} · ${formatShortDay(start, TZ.JP)}` : "—"}
            </span>
          </div>
        </div>

        {start && end && (
          <CalendarButton
            title={event.title}
            startISO={start.toISOString()}
            endISO={end.toISOString()}
            location={locationText}
            details={event.notes.join("\n")}
          />
        )}
      </section>

      {/* LOCATION */}
      <section className="card">
        <h2><span className="icon">📍</span> Where</h2>
        {address ? (
          <>
            {placeName && <p className="big">{placeName}</p>}
            <p className="addr">{address}</p>
            <div className="map">
              <iframe
                title="Meetup location map"
                src={`https://maps.google.com/maps?q=${mapQuery}&z=15&output=embed`}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
            <div className="btn-row">
              <a
                className="btn"
                href={`https://www.google.com/maps/dir/?api=1&destination=${mapQuery}`}
                target="_blank"
                rel="noopener noreferrer"
              >
                Directions (Google)
              </a>
              <a
                className="btn btn-ghost"
                href={`https://maps.apple.com/?daddr=${mapQuery}`}
                target="_blank"
                rel="noopener noreferrer"
              >
                Apple Maps
              </a>
            </div>
          </>
        ) : (
          <div className="map placeholder">
            <span>🗽</span>
            <p>Meeting spot coming soon</p>
          </div>
        )}
      </section>

      {/* NOTES */}
      {event.notes.length > 0 && (
        <section className="card">
          <h2><span className="icon">📝</span> Details</h2>
          <ul className="notes">
            {event.notes.map((n) => <li key={n}>{n}</li>)}
          </ul>
        </section>
      )}

      {/* RSVP */}
      <section className="card">
        <h2><span className="icon">✋</span> RSVP</h2>
        <p className="muted rsvp-intro">Let me know you're coming.</p>
        <RsvpForm endpoint={event.rsvpEndpoint} />
      </section>

      <footer className="foot">fixmylife</footer>
    </main>
  );
}
