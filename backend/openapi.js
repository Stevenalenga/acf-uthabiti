const SITE = process.env.NEXT_PUBLIC_SITE_URL || "https://acf.uthabitiafrica.org";

const json = (schema) => ({
  content: { "application/json": { schema } },
});

const error = {
  type: "object",
  properties: { error: { type: "string" } },
};

export function getOpenApiSpec() {
  return {
    openapi: "3.0.3",
    info: {
      title: "Africa Childcare Forum API",
      version: "1.0.0",
      description:
        "HTTP API for the Africa Childcare Forum (ACF) website and future mobile clients. Handlers live in `/backend/routes`. The Next.js app exposes them at `/api/*` so existing web URLs stay the same.",
      contact: { email: "acf@uthabitiafrica.org" },
    },
    servers: [
      { url: `${SITE.replace(/\/$/, "")}/api`, description: "Production" },
      { url: "http://localhost:3005/api", description: "Local Next.js" },
    ],
    tags: [
      { name: "Health" },
      { name: "Registration" },
      { name: "Payments" },
      { name: "Newsletter" },
      { name: "Contact" },
      { name: "Blog" },
      { name: "Logbook" },
      { name: "Dinner" },
      { name: "Livestream" },
      { name: "Gallery" },
      { name: "Admin" },
      { name: "Invites" },
    ],
    paths: {
      "/health": {
        get: {
          tags: ["Health"],
          summary: "API health check",
          responses: { 200: { description: "Service is up", ...json({ type: "object" }) } },
        },
      },
      "/event/register": {
        post: {
          tags: ["Registration"],
          summary: "Register a forum participant",
          requestBody: json({
            type: "object",
            required: ["fullName", "email"],
            properties: {
              fullName: { type: "string" },
              email: { type: "string", format: "email" },
              phone: { type: "string" },
              organization: { type: "string" },
              country: { type: "string" },
              profession: { type: "string" },
              otherProfession: { type: "string" },
              phase: { type: "string" },
              type: { type: "string" },
              invoiceCurrency: { type: "string", enum: ["USD", "KES"] },
              inviteToken: { type: "string" },
              governmentOfficial: { type: "boolean" },
              title: { type: "string" },
              address: { type: "string" },
              county: { type: "string" },
              department: { type: "string" },
              accessibility: { type: "array", items: { type: "string" } },
              dietaryRestrictions: { type: "array", items: { type: "string" } },
              mediaConsent: { type: "boolean" },
              reportConsent: { type: "boolean" },
              emergencyContact: { type: "object" },
            },
          }),
          responses: {
            200: { description: "Registration created" },
            400: { description: "Validation error", ...json(error) },
          },
        },
      },
      "/payment/initialize": {
        post: {
          tags: ["Payments"],
          summary: "Start a Paystack checkout for a participant",
          requestBody: json({
            type: "object",
            required: ["participantId"],
            properties: { participantId: { type: "string" } },
          }),
          responses: { 200: { description: "Paystack authorization URL" } },
        },
      },
      "/payment/verify": {
        post: {
          tags: ["Payments"],
          summary: "Verify a Paystack payment reference",
          requestBody: json({
            type: "object",
            required: ["reference"],
            properties: { reference: { type: "string" } },
          }),
          responses: { 200: { description: "Payment verified" } },
        },
      },
      "/payment/webhook": {
        post: {
          tags: ["Payments"],
          summary: "Paystack webhook (signature required)",
          parameters: [
            {
              name: "x-paystack-signature",
              in: "header",
              required: true,
              schema: { type: "string" },
            },
          ],
          responses: { 200: { description: "Accepted" }, 401: { description: "Invalid signature" } },
        },
      },
      "/payment/lookup-registration": {
        post: {
          tags: ["Payments"],
          summary: "Look up a registration by invoice number and email",
          requestBody: json({
            type: "object",
            required: ["invoiceNumber", "email"],
            properties: {
              invoiceNumber: { type: "string" },
              email: { type: "string", format: "email" },
            },
          }),
          responses: { 200: { description: "Registration found" } },
        },
      },
      "/payment/recover": {
        post: {
          tags: ["Payments"],
          summary: "Recover an interrupted checkout",
          responses: { 200: { description: "Recovery payload" } },
        },
      },
      "/payment/invoice-currency": {
        post: {
          tags: ["Payments"],
          summary: "Update invoice currency for a participant",
          responses: { 200: { description: "Currency updated" } },
        },
      },
      "/payment/cancel": {
        post: {
          tags: ["Payments"],
          summary: "Cancel an in-progress payment",
          responses: { 200: { description: "Cancelled" } },
        },
      },
      "/newsletter/subscribe": {
        post: {
          tags: ["Newsletter"],
          summary: "Subscribe an email to ACF updates",
          requestBody: json({
            type: "object",
            required: ["email"],
            properties: { email: { type: "string", format: "email" } },
          }),
          responses: { 200: { description: "Subscribed" } },
        },
      },
      "/newsletter/unsubscribe": {
        post: {
          tags: ["Newsletter"],
          summary: "Unsubscribe using a token",
          requestBody: json({
            type: "object",
            required: ["token"],
            properties: { token: { type: "string" } },
          }),
          responses: { 200: { description: "Unsubscribed" } },
        },
      },
      "/contact/sendContact": {
        post: {
          tags: ["Contact"],
          summary: "Send a contact-form message",
          requestBody: json({
            type: "object",
            required: ["full_name", "email", "subject", "message"],
            properties: {
              full_name: { type: "string" },
              email: { type: "string", format: "email" },
              phone: { type: "string" },
              subject: { type: "string" },
              message: { type: "string" },
            },
          }),
          responses: { 200: { description: "Message sent" } },
        },
      },
      "/blog/{slug}/comments": {
        get: {
          tags: ["Blog"],
          summary: "List comments for a post",
          parameters: [{ name: "slug", in: "path", required: true, schema: { type: "string" } }],
          responses: { 200: { description: "Comments" } },
        },
        post: {
          tags: ["Blog"],
          summary: "Add a comment",
          parameters: [{ name: "slug", in: "path", required: true, schema: { type: "string" } }],
          requestBody: json({
            type: "object",
            required: ["author", "message"],
            properties: {
              author: { type: "string" },
              message: { type: "string" },
            },
          }),
          responses: { 201: { description: "Comment created" } },
        },
      },
      "/blog/{slug}/like": {
        get: {
          tags: ["Blog"],
          summary: "Get like state for a visitor",
          parameters: [
            { name: "slug", in: "path", required: true, schema: { type: "string" } },
            { name: "visitor", in: "query", schema: { type: "string" } },
          ],
          responses: { 200: { description: "Like state" } },
        },
        post: {
          tags: ["Blog"],
          summary: "Toggle a like",
          parameters: [{ name: "slug", in: "path", required: true, schema: { type: "string" } }],
          requestBody: json({
            type: "object",
            properties: { visitorId: { type: "string" } },
          }),
          responses: { 200: { description: "Updated like state" } },
        },
      },
      "/participants/logbook": {
        get: {
          tags: ["Logbook"],
          summary: "Published participant logbook",
          responses: { 200: { description: "Logbook rows" } },
        },
        post: {
          tags: ["Logbook"],
          summary: "Request a public logbook listing (JSON or multipart)",
          responses: { 200: { description: "Listing requested" } },
        },
      },
      "/participants/logbook/photo/{file}": {
        get: {
          tags: ["Logbook"],
          summary: "Public logbook photo",
          parameters: [{ name: "file", in: "path", required: true, schema: { type: "string" } }],
          responses: { 200: { description: "Image" } },
        },
      },
      "/logbook/{token}": {
        get: {
          tags: ["Logbook"],
          summary: "Load a logbook by private token",
          parameters: [{ name: "token", in: "path", required: true, schema: { type: "string" } }],
          responses: { 200: { description: "Logbook entry" } },
        },
        post: {
          tags: ["Logbook"],
          summary: "Update a logbook by private token",
          parameters: [{ name: "token", in: "path", required: true, schema: { type: "string" } }],
          responses: { 200: { description: "Updated" } },
        },
      },
      "/logbook/{token}/photo/{file}": {
        get: {
          tags: ["Logbook"],
          summary: "Token-gated logbook photo",
          parameters: [
            { name: "token", in: "path", required: true, schema: { type: "string" } },
            { name: "file", in: "path", required: true, schema: { type: "string" } },
          ],
          responses: { 200: { description: "Image" } },
        },
      },
      "/dinner/book": {
        post: {
          tags: ["Dinner"],
          summary: "Book Tamarind or partnership dinner",
          requestBody: json({
            type: "object",
            required: ["fullName", "email", "phone"],
            properties: {
              fullName: { type: "string" },
              email: { type: "string" },
              phone: { type: "string" },
              organization: { type: "string" },
              kind: { type: "string", enum: ["tamarind", "partnership"] },
              currency: { type: "string", enum: ["USD", "KES"] },
              guests: { type: "integer" },
              idNumber: { type: "string" },
              notes: { type: "string" },
            },
          }),
          responses: { 200: { description: "Booking created" } },
        },
      },
      "/livestream/checkout": {
        post: {
          tags: ["Livestream"],
          summary: "Start livestream access checkout",
          requestBody: json({
            type: "object",
            required: ["fullName", "email", "phone"],
            properties: {
              fullName: { type: "string" },
              email: { type: "string" },
              phone: { type: "string" },
              organization: { type: "string" },
            },
          }),
          responses: { 200: { description: "Paystack session" } },
        },
      },
      "/livestream/resend": {
        post: {
          tags: ["Livestream"],
          summary: "Resend livestream access email",
          responses: { 200: { description: "Email sent" } },
        },
      },
      "/acf-mombasa-2026": {
        get: {
          tags: ["Gallery"],
          summary: "List Mombasa 2026 gallery items",
          responses: { 200: { description: "Gallery items" } },
        },
        post: {
          tags: ["Gallery"],
          summary: "Upload gallery files (access code required)",
          responses: { 201: { description: "Uploaded" }, 403: { description: "Invalid code" } },
        },
      },
      "/acf-mombasa-2026/download": {
        get: {
          tags: ["Gallery"],
          summary: "Download gallery archive",
          responses: { 200: { description: "ZIP or file stream" } },
        },
      },
      "/acf-mombasa-2026/photo/{photoId}": {
        get: {
          tags: ["Gallery"],
          summary: "Download a single gallery photo",
          parameters: [{ name: "photoId", in: "path", required: true, schema: { type: "string" } }],
          responses: { 200: { description: "Image" } },
        },
      },
      "/accommodation/request": {
        post: {
          tags: ["Registration"],
          summary: "Send an accommodation request",
          requestBody: json({
            type: "object",
            required: ["fullName", "email", "phone", "hotel", "details"],
            properties: {
              fullName: { type: "string" },
              email: { type: "string" },
              phone: { type: "string" },
              organization: { type: "string" },
              hotel: { type: "string" },
              checkIn: { type: "string" },
              checkOut: { type: "string" },
              guests: { type: "string" },
              roomPreference: { type: "string" },
              details: { type: "string" },
            },
          }),
          responses: { 200: { description: "Request emailed" } },
        },
      },
      "/promo/claim-invoice": {
        post: {
          tags: ["Registration"],
          summary: "Claim a promotional invoice",
          requestBody: json({
            type: "object",
            required: ["email", "code"],
            properties: {
              email: { type: "string" },
              code: { type: "string" },
              currency: { type: "string", enum: ["USD", "KES"] },
            },
          }),
          responses: { 200: { description: "Invoice issued" } },
        },
      },
      "/invite/{token}": {
        get: {
          tags: ["Invites"],
          summary: "Validate a special-invite token",
          parameters: [{ name: "token", in: "path", required: true, schema: { type: "string" } }],
          responses: {
            200: { description: "Invite details" },
            404: { description: "Invalid" },
            410: { description: "Already used" },
          },
        },
      },
      "/ceo/invites": {
        get: {
          tags: ["Invites"],
          summary: "List CEO special invites",
          security: [{ ceoAuth: [] }],
          responses: { 200: { description: "Invites" }, 401: { description: "Unauthorized" } },
        },
        post: {
          tags: ["Invites"],
          summary: "Create or resend a CEO special invite",
          security: [{ ceoAuth: [] }],
          responses: { 200: { description: "Invite saved" }, 401: { description: "Unauthorized" } },
        },
      },
      "/admin/participants": {
        get: {
          tags: ["Admin"],
          summary: "Search participants (optional format=csv|xlsx)",
          parameters: [
            { name: "name", in: "query", schema: { type: "string" } },
            { name: "eventId", in: "query", schema: { type: "string" } },
            { name: "paymentStatus", in: "query", schema: { type: "string" } },
            { name: "phase", in: "query", schema: { type: "string" } },
            { name: "type", in: "query", schema: { type: "string" } },
            { name: "profession", in: "query", schema: { type: "string" } },
            { name: "format", in: "query", schema: { type: "string", enum: ["json", "csv", "xlsx", "excel"] } },
          ],
          responses: { 200: { description: "Participants" } },
        },
      },
      "/admin/participants/{id}/logbook": {
        post: {
          tags: ["Admin"],
          summary: "Create a logbook listing for a participant",
          parameters: [{ name: "id", in: "path", required: true, schema: { type: "string" } }],
          responses: { 200: { description: "Logbook created" } },
        },
      },
      "/admin/participants/{id}/resend-invoice": {
        post: {
          tags: ["Admin"],
          summary: "Resend a participant invoice",
          parameters: [{ name: "id", in: "path", required: true, schema: { type: "string" } }],
          responses: { 200: { description: "Invoice resent" } },
        },
      },
      "/admin/documents": {
        get: {
          tags: ["Admin"],
          summary: "List issued documents",
          responses: { 200: { description: "Documents" } },
        },
      },
      "/admin/documents/{id}": {
        get: {
          tags: ["Admin"],
          summary: "Download a document PDF",
          parameters: [{ name: "id", in: "path", required: true, schema: { type: "string" } }],
          responses: { 200: { description: "PDF" } },
        },
      },
    },
    components: {
      securitySchemes: {
        ceoAuth: {
          type: "apiKey",
          in: "header",
          name: "x-ceo-password",
          description: "Also send x-ceo-email. Used by the CEO invites console.",
        },
      },
    },
  };
}
