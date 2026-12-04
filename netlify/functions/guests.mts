// Host-only guest list. The /guests page posts { key } here; we forward it
// server-to-server to the Apps Script doGet (apps-script/guests.gs), which
// checks the password and returns the RSVP rows from the Google Sheet.
// Serves at POST /api/guests.

declare const Netlify: { env: { get(key: string): string | undefined } };

const DEFAULT_SCRIPT_URL =
  "https://script.google.com/macros/s/AKfycbytAM6cKNtvXpnswlY2juXeXgqrzs3VoDVM2kRIV0Wpn9weG0BZpZ9UrXz7KjHr1dA/exec";

const json = (body: unknown, status = 200) =>
  Response.json(body, { status, headers: { "Cache-Control": "no-store" } });

export default async (req: Request) => {
  if (req.method !== "POST") {
    return json({ success: false, message: "Method not allowed." }, 405);
  }

  let key = "";
  try {
    key = String(((await req.json()) as { key?: unknown }).key ?? "").trim();
  } catch {
    return json({ success: false, message: "Invalid request." }, 400);
  }
  if (!key) return json({ success: false, message: "Enter the password." }, 400);

  const url = new URL(Netlify.env.get("RSVP_SCRIPT_URL") || DEFAULT_SCRIPT_URL);
  url.searchParams.set("action", "list");
  url.searchParams.set("key", key);

  let res: Response;
  try {
    res = await fetch(url, { redirect: "follow" });
  } catch (err) {
    console.error("Guests proxy: could not reach Apps Script", err);
    return json({ success: false, message: "Couldn't reach the sheet. Try again." }, 502);
  }

  const text = await res.text();
  try {
    return json(JSON.parse(text));
  } catch {
    // HTML reply = the script has no doGet yet, or it wasn't redeployed.
    console.error(`Guests proxy: non-JSON reply (HTTP ${res.status})`);
    return json(
      {
        success: false,
        message: "The Apps Script didn't return the list — add doGet from apps-script/guests.gs and redeploy it.",
      },
      502,
    );
  }
};

export const config = { path: "/api/guests", method: "POST" };
