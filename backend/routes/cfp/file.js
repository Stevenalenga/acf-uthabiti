import {
  abstractFileContentType,
  isCfpReviewAuthorized,
  readAbstractFile,
} from "@/lib/cfp";
import { prisma } from "@/lib/prisma";

export const dynamic = "force-dynamic";

export async function GET(req, { params }) {
  if (!isCfpReviewAuthorized(req)) {
    return Response.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { file } = await params;
  const row = await prisma.abstract_submission_tbl.findFirst({
    where: { stored_file: String(file) },
    select: { original_file_name: true, kind: true },
  });
  const buffer = await readAbstractFile(file, row?.kind);
  if (!buffer) {
    return Response.json({ error: "File not found" }, { status: 404 });
  }

  const downloadName = row?.original_file_name || file;

  return new Response(buffer, {
    headers: {
      "Content-Type": abstractFileContentType(file),
      "Content-Disposition": `attachment; filename="${downloadName.replace(/"/g, "")}"`,
    },
  });
}
