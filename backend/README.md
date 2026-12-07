# ACF backend API

All HTTP API logic for the Africa Childcare Forum lives in this folder so the website and a future mobile app share one backend.

## Layout

| Path | Role |
| --- | --- |
| `backend/routes/` | Request handlers (registration, payments, newsletter, etc.) |
| `backend/http.js` | CORS helpers for web and mobile clients |
| `backend/openapi.js` | OpenAPI 3 specification |
| `app/api/**/route.js` | Thin Next.js adapters that re-export the handlers |

Public URLs stay the same: `https://acf.uthabitiafrica.org/api/...`

Business logic that is not HTTP-specific stays in `lib/` (Prisma, mail, PDFs, Paystack settlement).

## Documentation

- Interactive docs: [https://acf.uthabitiafrica.org/api/docs](https://acf.uthabitiafrica.org/api/docs)
- OpenAPI JSON: [https://acf.uthabitiafrica.org/api/openapi](https://acf.uthabitiafrica.org/api/openapi)
- Health check: `GET /api/health`

## Calling from a mobile app

Base URL:

```
https://acf.uthabitiafrica.org/api
```

Example:

```http
POST /api/event/register
Content-Type: application/json

{ "fullName": "Jane Doe", "email": "jane@example.com" }
```

CORS is enabled for `/api/*`. Set `API_CORS_ORIGINS` to a comma-separated list of web origins, or `*` (default) while mobile clients do not send an Origin header.

JSON bodies use UTF-8. IDs that are database bigints are returned as strings.

## Auth notes

| Area | How it authenticates |
| --- | --- |
| Public registration, payments, blog, contact | None (rate/validation in the handler) |
| Paystack webhook | `x-paystack-signature` |
| CEO invites | `x-ceo-email` and `x-ceo-password` |
| Mombasa gallery upload | Access code in form field `code` |

## Adding an endpoint

1. Create the handler in `backend/routes/...`.
2. Re-export it from `app/api/<path>/route.js` (`export * from "@/backend/routes/..."`).
3. Document it in `backend/openapi.js`.

Handlers use the Fetch API (`Request` / `Response`) so they can later run on a standalone Node server without rewriting.
