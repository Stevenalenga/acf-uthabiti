import { getOpenApiSpec } from "@/backend/openapi";

export const dynamic = "force-dynamic";

export async function GET() {
  return Response.json(getOpenApiSpec(), {
    headers: {
      "Cache-Control": "no-store",
    },
  });
}
