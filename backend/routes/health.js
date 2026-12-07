export const dynamic = "force-dynamic";

export async function GET() {
  return Response.json({
    ok: true,
    service: "acf-api",
    version: "1.0.0",
    time: new Date().toISOString(),
  });
}
