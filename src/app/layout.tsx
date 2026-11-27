import type { Metadata, Viewport } from "next";
import { event } from "@/data/event";
import "./globals.css";

export const metadata: Metadata = {
  title: event.title,
  description: event.subtitle,
  openGraph: { title: event.title, description: event.subtitle },
};

export const viewport: Viewport = {
  themeColor: "#0e0f13",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
