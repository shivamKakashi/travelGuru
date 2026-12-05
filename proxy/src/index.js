// Cloudflare Worker that keeps the RapidAPI key off the public website.
// The browser calls this worker; the worker adds the key (a Cloudflare secret)
// and forwards the request to the Travel Advisor API.

const UPSTREAM = "https://travel-advisor.p.rapidapi.com";
const UPSTREAM_HOST = "travel-advisor.p.rapidapi.com";

// Only the endpoints the app uses, so the key can't be used for anything else.
const ALLOWED_PATH = /^\/(restaurants|hotels|attractions)\/v2\/(list|get-details)$/;

const corsHeaders = (origin) => ({
  "Access-Control-Allow-Origin": origin,
  "Access-Control-Allow-Methods": "POST, OPTIONS",
  "Access-Control-Allow-Headers": "content-type",
  "Access-Control-Max-Age": "86400",
  Vary: "Origin",
});

const reply = (status, message, headers = {}) =>
  new Response(JSON.stringify({ error: message }), {
    status,
    headers: { "content-type": "application/json", ...headers },
  });

export default {
  async fetch(request, env) {
    const allowed = (env.ALLOWED_ORIGINS || "").split(",").map((o) => o.trim()).filter(Boolean);
    const origin = request.headers.get("Origin") || "";

    // Browsers always send Origin on cross-site requests; other sites are refused.
    if (!allowed.includes(origin)) return reply(403, "Origin not allowed");
    const cors = corsHeaders(origin);

    if (request.method === "OPTIONS") return new Response(null, { status: 204, headers: cors });

    const url = new URL(request.url);
    if (request.method !== "POST" || !ALLOWED_PATH.test(url.pathname)) {
      return reply(404, "Not found", cors);
    }
    if (!env.RAPIDAPI_KEY) return reply(500, "RAPIDAPI_KEY secret is not set", cors);

    const upstream = await fetch(`${UPSTREAM}${url.pathname}${url.search}`, {
      method: "POST",
      headers: {
        "content-type": "application/json",
        "x-rapidapi-host": UPSTREAM_HOST,
        "x-rapidapi-key": env.RAPIDAPI_KEY,
      },
      body: await request.text(),
    });

    // Pass the status through unchanged so the app's 429 retry still works.
    return new Response(upstream.body, {
      status: upstream.status,
      headers: {
        "content-type": upstream.headers.get("content-type") || "application/json",
        ...cors,
      },
    });
  },
};
