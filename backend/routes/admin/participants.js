import { prisma } from "@/lib/prisma";
import { safeJson } from "@/lib/json";
import { invoiceNumberCandidates } from "@/lib/payment/invoiceNumber";
import {
  PARTICIPANT_EXPORT_HEADERS,
  buildParticipantsCsv,
  participantToExportRow,
} from "@/lib/participantsExport";

function buildWhere(searchParams) {
  const name = searchParams.get("name")?.trim();
  const eventIdRaw = searchParams.get("eventId")?.trim();
  const eventCode = searchParams.get("eventCode")?.trim();
  const paymentStatus = searchParams.get("paymentStatus")?.trim();
  const phase = searchParams.get("phase")?.trim();
  const type = searchParams.get("type")?.trim();
  const profession = searchParams.get("profession")?.trim();
  const eventId = /^\d+$/.test(eventIdRaw || "") ? BigInt(eventIdRaw) : null;
  const invoiceCandidates = name
    ? invoiceNumberCandidates(name).candidates
    : [];

  return {
    ...(name && {
      OR: [
        { full_name: { contains: name } },
        { email: { contains: name } },
        { organization: { contains: name } },
        { phone: { contains: name } },
        {
          documents: {
            some: {
              OR: [
                { document_number: { contains: name } },
                ...(invoiceCandidates.length
                  ? [{ document_number: { in: invoiceCandidates } }]
                  : []),
              ],
            },
          },
        },
      ],
    }),
    ...(eventId != null && {
      event_id: eventId,
    }),
    ...(eventCode && {
      event: { code: eventCode },
    }),
    ...(phase && { phase }),
    ...(type && { type }),
    ...(profession && { profession }),
    ...(paymentStatus && {
      payments: {
        some: { status: paymentStatus },
      },
    }),
  };
}

const include = {
  event: true,
  accessibility: true,
  dietary: true,
  payments: {
    orderBy: { createdAt: "desc" },
    take: 1,
  },
  documents: {
    orderBy: { issued_at: "desc" },
  },
};

async function fetchAllMatching(where) {
  return prisma.participant_registration_tbl.findMany({
    where,
    include,
    orderBy: { createdAt: "desc" },
  });
}

export async function GET(req) {
  try {
    const { searchParams } = new URL(req.url);
    const format = (searchParams.get("format") || "").toLowerCase();

    const where = buildWhere(searchParams);

    if (format === "csv" || format === "xlsx" || format === "excel") {
      const participants = await fetchAllMatching(where);
      const stamp = new Date().toISOString().slice(0, 10);

      if (format === "csv") {
        const csv = "\uFEFF" + buildParticipantsCsv(participants);
        return new Response(csv, {
          headers: {
            "Content-Type": "text/csv; charset=utf-8",
            "Content-Disposition": `attachment; filename="acf-participants-${stamp}.csv"`,
          },
        });
      }

      const XLSX = await import("xlsx");
      const rows = participants.map(participantToExportRow);
      const sheet = XLSX.utils.aoa_to_sheet([
        PARTICIPANT_EXPORT_HEADERS,
        ...rows,
      ]);
      sheet["!cols"] = PARTICIPANT_EXPORT_HEADERS.map((header) => ({
        wch: Math.min(36, Math.max(12, header.length + 2)),
      }));
      const workbook = XLSX.utils.book_new();
      XLSX.utils.book_append_sheet(workbook, sheet, "Participants");
      const buffer = XLSX.write(workbook, {
        type: "buffer",
        bookType: "xlsx",
      });

      return new Response(buffer, {
        headers: {
          "Content-Type":
            "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
          "Content-Disposition": `attachment; filename="acf-participants-${stamp}.xlsx"`,
        },
      });
    }

    const page = Math.max(1, Number(searchParams.get("page") || 1));
    const limit = Math.min(100, Math.max(1, Number(searchParams.get("limit") || 15)));

    const [participants, total, statsRows] = await Promise.all([
      prisma.participant_registration_tbl.findMany({
        where,
        include,
        orderBy: { createdAt: "desc" },
        skip: (page - 1) * limit,
        take: limit,
      }),
      prisma.participant_registration_tbl.count({ where }),
      prisma.participant_registration_tbl.findMany({
        where,
        select: {
          paid: true,
          payments: {
            orderBy: { createdAt: "desc" },
            take: 1,
            select: { status: true },
          },
        },
      }),
    ]);

    const inLogbookEmails = new Set();
    const inLogbookIds = new Set();
    if (participants.length) {
      const logbookFlags = await prisma.participant_logbook_tbl.findMany({
        where: {
          OR: [
            {
              participant_id: {
                in: participants.map((row) => row.participant_id),
              },
            },
            { email: { in: participants.map((row) => row.email) } },
          ],
        },
        select: { email: true, participant_id: true },
      });
      for (const row of logbookFlags) {
        inLogbookEmails.add(String(row.email || "").trim().toLowerCase());
        if (row.participant_id != null) {
          inLogbookIds.add(String(row.participant_id));
        }
      }
    }

    const participantsWithLogbook = participants.map((row) => ({
      ...row,
      inLogbook:
        inLogbookIds.has(String(row.participant_id)) ||
        inLogbookEmails.has(String(row.email || "").trim().toLowerCase()),
    }));

    const stats = statsRows.reduce(
      (acc, row) => {
        acc.total += 1;
        if (row.paid) acc.paid += 1;
        const status = row.payments[0]?.status;
        if (status === "PENDING") acc.pending += 1;
        if (status === "FAILED") acc.failed += 1;
        return acc;
      },
      { total: 0, paid: 0, pending: 0, failed: 0 }
    );

    return Response.json(
      safeJson({
        data: participantsWithLogbook,
        meta: {
          page,
          limit,
          total,
          totalPages: Math.ceil(total / limit) || 1,
        },
        stats,
      })
    );
  } catch (error) {
    console.error(error);
    return Response.json(
      { error: "Unable to fetch participants" },
      { status: 500 }
    );
  }
}
