"use client";

import { useEffect, useState } from "react";

type Guest = { name: string; email: string; relationship: string; submittedAt: string };
type Reply = { success: boolean; message?: string; guests?: Guest[] };

const STORE = "nyc-meetup-guests-key";

function readKey() {
  try { return sessionStorage.getItem(STORE) || ""; } catch { return ""; }
}
function saveKey(k: string) {
  try { k ? sessionStorage.setItem(STORE, k) : sessionStorage.removeItem(STORE); } catch {}
}

export default function GuestList() {
  const [key, setKey] = useState("");
  const [guests, setGuests] = useState<Guest[] | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function load(k: string) {
    setLoading(true);
    setError("");
    try {
      const res = await fetch("/api/guests", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ key: k }),
      });
      const data = (await res.json()) as Reply;
      if (data.success) {
        setGuests(data.guests ?? []);
        saveKey(k);
      } else {
        setError(data.message || "Couldn't load the list.");
        setGuests(null);
        saveKey("");
      }
    } catch {
      setError("Couldn't load the list. Try again.");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    const k = readKey();
    if (k) { setKey(k); load(k); }
  }, []);

  if (!guests) {
    return (
      <section className="card">
        <h2><span className="icon">🔒</span> Host only</h2>
        <form
          className="rsvp"
          onSubmit={(e) => { e.preventDefault(); if (key.trim()) load(key.trim()); }}
        >
          <label>
            Password
            <input
              type="password"
              value={key}
              onChange={(e) => setKey(e.target.value)}
              autoComplete="current-password"
              required
            />
          </label>
          {error && <p className="rsvp-error">{error}</p>}
          <button className="btn" type="submit" disabled={loading}>
            {loading ? "Loading…" : "Show guest list"}
          </button>
        </form>
      </section>
    );
  }

  return (
    <>
      <section className="card">
        <h2><span className="icon">✋</span> RSVPs</h2>
        <p className="big">{guests.length} {guests.length === 1 ? "person" : "people"} coming</p>
        <div className="btn-row">
          <button className="btn btn-ghost" onClick={() => load(key)} disabled={loading}>
            {loading ? "Refreshing…" : "Refresh"}
          </button>
          <button
            className="btn btn-ghost"
            onClick={() => { saveKey(""); setKey(""); setGuests(null); }}
          >
            Lock
          </button>
        </div>
        {error && <p className="rsvp-error" style={{ marginTop: 12 }}>{error}</p>}
      </section>

      {guests.length === 0 ? (
        <p className="muted">No RSVPs yet.</p>
      ) : (
        [...guests].reverse().map((g, i) => (
          <section className="card guest" key={`${g.email}-${i}`}>
            <p className="guest-name">{g.name || "(no name)"}</p>
            {g.email && <a className="guest-email" href={`mailto:${g.email}`}>{g.email}</a>}
            {g.relationship && <p className="guest-rel">{g.relationship}</p>}
            {g.submittedAt && <p className="muted">RSVP'd {g.submittedAt}</p>}
          </section>
        ))
      )}
    </>
  );
}
