/**
 * Create the ACF Uganda 2027 event, move registrations from
 * 4 Dec 2026 18:20:37 EAT onwards onto it, regenerate Uganda invoices,
 * and email each registrant.
 *
 * Usage: node --env-file=.env scripts/move-uganda-registrations-and-resend.js
 */
import { prisma } from "../lib/prisma.js";
import { generateInvoicePdf } from "../lib/documents/generatePdf.js";
import { saveDocumentFile } from "../lib/documents/storage.js";
import { transporter } from "../lib/mailer.js";
import { logMail } from "../lib/mailLog.js";
import { invoiceEmailTemplate } from "../lib/emailTemplate.js";
import { formatInvoiceAmount } from "../lib/documents/constants.js";

const UGANDA_EVENT_CODE = "ACFUganda2027";
const MOMBASA_EVENT_CODE = "ACFMombasa2026";

const CUTOFF = new Date("2026-12-04T18:20:37+03:00");
const DELAY_MS = 2500;

function sleep(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

const uganda = await prisma.event_tbl.upsert({
  where: { code: UGANDA_EVENT_CODE },
  update: {
    name: "ACF Uganda 2027",
    start_date: new Date("2027-05-17T09:00:00+03:00"),
    end_date: new Date("2027-05-21T17:00:00+03:00"),
    isActive: true,
  },
  create: {
    name: "ACF Uganda 2027",
    code: UGANDA_EVENT_CODE,
    start_date: new Date("2027-05-17T09:00:00+03:00"),
    end_date: new Date("2027-05-21T17:00:00+03:00"),
    isActive: true,
  },
});

await prisma.event_tbl.updateMany({
  where: { code: MOMBASA_EVENT_CODE },
  data: { isActive: false },
});

console.log("Uganda event", uganda.event_id.toString(), uganda.code);
console.log("Cutoff", CUTOFF.toISOString());

const participants = await prisma.participant_registration_tbl.findMany({
  where: { createdAt: { gte: CUTOFF } },
  orderBy: { createdAt: "asc" },
  include: {
    payments: { orderBy: { payment_id: "desc" }, take: 1 },
    documents: {
      where: { type: "INVOICE", status: { not: "VOID" } },
      orderBy: { document_id: "desc" },
      take: 1,
    },
  },
});

console.log("Moving", participants.length, "registrations");

for (const participant of participants) {
  await prisma.participant_registration_tbl.update({
    where: { participant_id: participant.participant_id },
    data: { event_id: uganda.event_id },
  });
  await prisma.registration_document_tbl.updateMany({
    where: { participant_id: participant.participant_id },
    data: { event_id: uganda.event_id },
  });
}

const moved = await prisma.participant_registration_tbl.findMany({
  where: { event_id: uganda.event_id },
  orderBy: { createdAt: "asc" },
  include: {
    payments: { orderBy: { payment_id: "desc" }, take: 1 },
    documents: {
      where: { type: "INVOICE", status: { not: "VOID" } },
      orderBy: { document_id: "desc" },
      take: 1,
    },
  },
});

const results = [];

for (const participant of moved) {
  const payment = participant.payments[0];
  const invoice = participant.documents[0];
  const row = {
    name: participant.full_name,
    email: participant.email,
    invoice: invoice?.document_number || null,
    status: "SKIPPED",
    error: null,
  };

  if (!payment || !invoice) {
    row.error = "Missing payment or invoice";
    results.push(row);
    console.log("SKIP", participant.email, row.error);
    continue;
  }

  try {
    const currency = String(invoice.currency || "USD").toUpperCase() === "KES" ? "KES" : "USD";
    const buffer = await generateInvoicePdf({
      participant,
      invoiceNumber: invoice.document_number,
      amount: invoice.amount,
      currency,
      usdAmount: currency === "KES" ? payment.amount : invoice.amount,
      exchangeRate: currency === "KES" ? 132.5 : null,
    });
    const saved = await saveDocumentFile({
      type: "INVOICE",
      documentNumber: invoice.document_number,
      buffer,
    });
    await prisma.registration_document_tbl.update({
      where: { document_id: invoice.document_id },
      data: {
        file_name: saved.fileName,
        file_path: saved.filePath,
        event_id: uganda.event_id,
      },
    });

    try {
      await transporter.sendMail({
        from: `"ACF Uganda 2027" <${process.env.EMAIL_USER}>`,
        to: participant.email,
        replyTo: "acf@uthabitiafrica.org",
        subject: `Conference Invoice ${invoice.document_number} – ACF Uganda 2027 (${currency})`,
        html: invoiceEmailTemplate({
          name: participant.full_name,
          documentNumber: invoice.document_number,
          amount: invoice.amount,
          currency,
          amountLabel: formatInvoiceAmount(invoice.amount, currency),
          paymentStatus: payment.status || "PENDING",
        }),
        attachments: [
          {
            filename: saved.fileName,
            content: buffer,
            contentType: "application/pdf",
          },
        ],
      });
      await logMail({
        kind: "INVOICE",
        to: participant.email,
        document: invoice.document_number,
        status: "SENT",
      });
      row.status = "SENT";
    } catch (mailError) {
      await logMail({
        kind: "INVOICE",
        to: participant.email,
        document: invoice.document_number,
        status: "FAILED",
        error: mailError?.message || String(mailError),
      });
      row.status = "EMAIL_FAILED";
      row.error = mailError?.message || "Email failed";
    }
  } catch (error) {
    row.status = "FAILED";
    row.error = error?.message || String(error);
  }

  results.push(row);
  console.log(row.status, row.email, row.invoice, row.error || "");
  await sleep(DELAY_MS);
}

console.log("\nSUMMARY");
for (const row of results) {
  console.log([row.status, row.invoice, row.email, row.name, row.error || ""].join("\t"));
}

await prisma.$disconnect();
