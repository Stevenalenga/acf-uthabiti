/**
 * Shared HTTP helpers for the ACF API.
 * Used by Next.js adapters today; a future standalone server can reuse them.
 */

const DEFAULT_METHODS = "GET, POST, PUT, PATCH, DELETE, OPTIONS";
const DEFAULT_HEADERS = "Content-Type, Authorization, X-Requested-With, X-CEO-Email, X-CEO-Password";

function allowedOrigins() {
  const raw = process.env.API_CORS_ORIGINS || "*";
  return raw
    .split(",")
    .map((value) => value.trim())
    .filter(Boolean);
}

export function corsHeaders(req) {
  const origin = req?.headers?.get?.("origin") || "";
  const allowlist = allowedOrigins();
  const allowOrigin = allowlist.includes("*")
    ? origin || "*"
    : allowlist.includes(origin)
      ? origin
      : allowlist[0] || "*";

  return {
    "Access-Control-Allow-Origin": allowOrigin,
    "Access-Control-Allow-Methods": DEFAULT_METHODS,
    "Access-Control-Allow-Headers": DEFAULT_HEADERS,
    "Access-Control-Max-Age": "86400",
    Vary: "Origin",
  };
}

export function applyCors(req, response) {
  const headers = corsHeaders(req);
  Object.entries(headers).forEach(([key, value]) => {
    response.headers.set(key, value);
  });
  return response;
}

export function preflight(req) {
  return new Response(null, { status: 204, headers: corsHeaders(req) });
}
