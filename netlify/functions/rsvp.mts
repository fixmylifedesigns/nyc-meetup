// Proxies RSVP form posts to the Google Apps Script web app, server-to-server,
// so the browser never talks to script.google.com (no CORS involved).
// Serves at POST /api/rsvp.

declare const Netlify: { env: { get(key: string): string | undefined } };

const DEFAULT_SCRIPT_URL =
  "https://script.google.com/macros/s/AKfycbytAM6cKNtvXpnswlY2juXeXgqrzs3VoDVM2kRIV0Wpn9weG0BZpZ9UrXz7KjHr1dA/exec";

const json = (body: unknown, status = 200) => Response.json(body, { status });

/** Pull a readable message out of Google's HTML error page. */
function htmlErrorText(html: string): string {
  const title = html.match(/<title>([^<]*)<\/title>/i)?.[1]?.trim() ?? "";
  const body = html
    .replace(/<script[\s\S]*?<\/script>/gi, " ")
    .replace(/<style[\s\S]*?<\/style>/gi, " ")
    .replace(/<[^>]+>/g, " ")
    .replace(/\s+/g, " ")
    .trim()
    .slice(0, 300);
  return [title, body].filter(Boolean).join(" — ");
}

export default async (req: Request) => {
  if (req.method !== "POST") {
    return json({ success: false, message: "Method not allowed." }, 405);
  }

  let payload: Record<string, unknown>;
  try {
    payload = await req.json();
  } catch {
    return json({ success: false, message: "Invalid request." }, 400);
  }

  const scriptUrl = Netlify.env.get("RSVP_SCRIPT_URL") || DEFAULT_SCRIPT_URL;

  let res: Response;
  try {
    res = await fetch(scriptUrl, {
      method: "POST",
      headers: { "Content-Type": "text/plain;charset=utf-8" },
      body: JSON.stringify(payload),
      redirect: "follow",
    });
  } catch (err) {
    console.error("RSVP proxy: could not reach Apps Script", err);
    return json({ success: false, message: "RSVP service is unreachable. Please try again." }, 502);
  }

  const text = await res.text();
  try {
    const data = JSON.parse(text) as { success: boolean; message: string };
    return json(data, 200);
  } catch {
    // Apps Script returned an HTML page (script error, access or auth problem).
    const detail = htmlErrorText(text);
    console.error(`RSVP proxy: non-JSON reply (HTTP ${res.status}): ${detail}`);
    return json(
      { success: false, message: "RSVP service error. Please try again later.", detail },
      502,
    );
  }
};

export const config = { path: "/api/rsvp", method: "POST" };
