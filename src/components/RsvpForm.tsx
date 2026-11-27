"use client";

import { useState } from "react";

type Status = { kind: "idle" | "sending" | "ok" | "error"; message?: string };

export default function RsvpForm({ endpoint }: { endpoint: string | null }) {
  const [status, setStatus] = useState<Status>({ kind: "idle" });

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!endpoint) return;
    const form = e.currentTarget;
    const fd = new FormData(form);
    const payload = {
      name: String(fd.get("name") || "").trim(),
      email: String(fd.get("email") || "").trim(),
      relationship: String(fd.get("relationship") || "").trim(),
      website: String(fd.get("website") || ""), // honeypot — real people leave this empty
    };

    setStatus({ kind: "sending" });
    try {
      // text/plain avoids a CORS preflight, which Apps Script can't answer.
      const res = await fetch(endpoint, {
        method: "POST",
        headers: { "Content-Type": "text/plain;charset=utf-8" },
        body: JSON.stringify(payload),
      });
      const data = (await res.json()) as { success: boolean; message: string };
      if (data.success) {
        setStatus({ kind: "ok", message: data.message });
        form.reset();
      } else {
        setStatus({ kind: "error", message: data.message });
      }
    } catch {
      setStatus({ kind: "error", message: "Couldn't send your RSVP. Please try again." });
    }
  }

  if (status.kind === "ok") {
    return (
      <div className="rsvp-done">
        <span>🎉</span>
        <p>{status.message || "You're on the list!"}</p>
      </div>
    );
  }

  return (
    <form className="rsvp" onSubmit={onSubmit}>
      <label>
        Name
        <input name="name" required maxLength={150} autoComplete="name" />
      </label>
      <label>
        Email
        <input name="email" type="email" required maxLength={254} autoComplete="email" />
      </label>
      <label>
        How do we know each other?
        <textarea name="relationship" required maxLength={1000} rows={3} />
      </label>
      <input
        name="website"
        tabIndex={-1}
        autoComplete="off"
        aria-hidden="true"
        className="hp"
      />
      {status.kind === "error" && <p className="rsvp-error">{status.message}</p>}
      <button className="btn" type="submit" disabled={!endpoint || status.kind === "sending"}>
        {!endpoint ? "RSVP opening soon" : status.kind === "sending" ? "Sending…" : "I'm coming"}
      </button>
    </form>
  );
}
