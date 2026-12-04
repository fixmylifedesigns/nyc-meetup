import type { Metadata } from "next";
import GuestList from "@/components/GuestList";

export const metadata: Metadata = {
  title: "Guest list · NYC Meetup",
  robots: { index: false, follow: false },
};

export default function GuestsPage() {
  return (
    <main className="wrap">
      <header className="hero">
        <p className="eyebrow">NYC Meetup · Host</p>
        <h1>Guest list</h1>
        <p className="sub">Everyone who filled out the RSVP form.</p>
      </header>
      <GuestList />
      <footer className="foot">fixmylife</footer>
    </main>
  );
}
