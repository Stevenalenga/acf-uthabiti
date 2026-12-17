import { prisma } from "@/lib/prisma";
import { safeJson } from "@/lib/json";
import { isCfpReviewAuthorized } from "@/lib/cfp";

export const dynamic = "force-dynamic";

export async function GET(req) {
  if (!isCfpReviewAuthorized(req)) {
    return Response.json({ error: "Unauthorized" }, { status: 401 });
  }

  const rows = await prisma.abstract_submission_tbl.findMany({
    orderBy: { createdAt: "desc" },
  });

  return Response.json(
    safeJson({
      data: rows.map((row) => ({
        submissionId: String(row.submission_id),
        reference: row.reference,
        kind: row.kind,
        fullName: row.full_name,
        email: row.email,
        phone: row.phone,
        country: row.country,
        organization: row.organization,
        jobTitle: row.job_title,
        department: row.department,
        stakeholderType: row.stakeholder_type,
        abstractTitle: row.abstract_title,
        theme: row.theme,
        subTheme: row.sub_theme,
        keywords: row.keywords,
        abstractText: row.abstract_text,
        presentationFormat: row.presentation_format,
        duration: row.duration,
        preferredTiming: row.preferred_timing,
        language: row.language,
        coOrganisers: row.co_organisers,
        sessionDesign: row.session_design,
        expectedOutcomes: row.expected_outcomes,
        authors: row.authors_json,
        targetAudience: row.target_audience,
        learningObjectives: row.learning_objectives,
        materials: row.materials,
        focusAreas: row.focus_areas,
        feeConfirmed: row.fee_confirmed,
        originalFileName: row.original_file_name,
        storedFile: row.stored_file,
        fileSize: row.file_size,
        status: row.status,
        createdAt: row.createdAt,
      })),
      total: rows.length,
    }),
  );
}
