import { customAlphabet } from "nanoid";
import { createRequire } from "module";
import fs from "fs/promises";
import path from "path";
import { randomUUID } from "crypto";
import { CFP_MAX_FILE_BYTES } from "@/lib/cfpConstants";

const require = createRequire(import.meta.url);

export {
  CFP_EVENT,
  CFP_THEMES,
  CFP_STAKEHOLDERS,
  CFP_FORMATS,
  CFP_MIN_WORDS,
  CFP_MAX_WORDS,
  CFP_MAX_FILE_BYTES,
  wordCount,
  isAllowedTheme,
  isAllowedSubTheme,
  isAllowedStakeholder,
  isAllowedFormat,
  isAllowedAbstractTheme,
  isAllowedAbstractSubTheme,
  isAllowedAbstractType,
} from "@/lib/cfpConstants";

const FILE_TYPES = {
  "application/pdf": "pdf",
  "application/msword": "doc",
  "application/vnd.openxmlformats-officedocument.wordprocessingml.document":
    "docx",
};

const FILE_DIR =
  process.env.CFP_UPLOAD_PATH ||
  path.join(process.cwd(), "var", "cfp-abstracts");

const makeRef = customAlphabet("ABCDEFGHJKLMNPQRSTUVWXYZ23456789", 6);

export function getCfpReviewPassword() {
  return String(process.env.CFP_REVIEW_PASSWORD || "acf-cfp-trial-11dec").trim();
}

export function isCfpReviewAuthorized(req) {
  const incoming = String(
    req.headers.get("x-cfp-review-password") || "",
  ).trim();
  const expected = getCfpReviewPassword();
  if (!expected || !incoming || expected.length !== incoming.length) return false;
  let mismatch = 0;
  for (let i = 0; i < expected.length; i += 1) {
    mismatch |= expected.charCodeAt(i) ^ incoming.charCodeAt(i);
  }
  return mismatch === 0;
}

export function nextSubmissionReference() {
  return `CFP-ACF2027-${makeRef()}`;
}

export function cfpKindFolder(kind) {
  return kind === "abstract" ? "abstracts" : "proposals";
}

export function cfpUploadDir(kind) {
  return path.join(FILE_DIR, cfpKindFolder(kind));
}

function extensionFor(file) {
  const mime = String(file?.type || "").toLowerCase();
  if (FILE_TYPES[mime]) return FILE_TYPES[mime];
  const name = String(file?.name || "").toLowerCase();
  if (name.endsWith(".pdf")) return "pdf";
  if (name.endsWith(".docx")) return "docx";
  if (name.endsWith(".doc")) return "doc";
  return null;
}

function mimeForExt(ext) {
  if (ext === "pdf") return "application/pdf";
  if (ext === "doc") return "application/msword";
  return "application/vnd.openxmlformats-officedocument.wordprocessingml.document";
}

export async function saveAbstractFile(file, kind = "session") {
  if (!file || typeof file.arrayBuffer !== "function" || !file.size) {
    return null;
  }
  if (file.size > CFP_MAX_FILE_BYTES) {
    throw new Error("The abstract file must be 8MB or smaller.");
  }
  const ext = extensionFor(file);
  if (!ext) {
    throw new Error("Upload a PDF, DOC, or DOCX file.");
  }
  const stored = `${randomUUID()}.${ext}`;
  const dir = cfpUploadDir(kind);
  await fs.mkdir(dir, { recursive: true });
  const buffer = Buffer.from(await file.arrayBuffer());
  await fs.writeFile(path.join(dir, stored), buffer);
  return {
    originalName: path.basename(String(file.name || `abstract.${ext}`)),
    storedFile: stored,
    mimeType: file.type || mimeForExt(ext),
    fileSize: file.size,
    buffer,
  };
}

export async function saveSubmissionRecord(kind, reference, payload) {
  const dir = cfpUploadDir(kind);
  await fs.mkdir(dir, { recursive: true });
  const fileName = `${reference}.json`;
  await fs.writeFile(path.join(dir, fileName), JSON.stringify(payload, null, 2));
  return fileName;
}

export async function readAbstractFile(storedFile, kind) {
  const safe = path.basename(String(storedFile || ""));
  if (!safe || !/^[a-f0-9-]+\.(pdf|doc|docx)$/i.test(safe)) return null;
  const dirs = [
    kind ? cfpUploadDir(kind) : null,
    path.join(FILE_DIR, "abstracts"),
    path.join(FILE_DIR, "proposals"),
    FILE_DIR,
  ].filter(Boolean);
  for (const dir of dirs) {
    try {
      return await fs.readFile(path.join(dir, safe));
    } catch {
      /* try next folder */
    }
  }
  return null;
}

export async function buildCfpSubmissionPdf(record) {
  const PDFDocument = require("pdfkit");
  const isAbstract = record.kind === "abstract";
  const heading = isAbstract ? "Call for Papers — Abstract" : "Call for Session Proposals";

  return new Promise((resolve, reject) => {
    const doc = new PDFDocument({ size: "A4", margin: 50 });
    const chunks = [];
    doc.on("data", (chunk) => chunks.push(chunk));
    doc.on("end", () => resolve(Buffer.concat(chunks)));
    doc.on("error", reject);

    doc.fontSize(18).fillColor("#ea580c").text("Africa Childcare Forum Uganda 2027");
    doc.moveDown(0.3);
    doc.fontSize(14).fillColor("#111827").text(heading);
    doc.moveDown(0.2);
    doc.fontSize(11).fillColor("#374151").text(`Reference: ${record.reference}`);
    doc.text(`Received: ${new Date(record.createdAt || Date.now()).toISOString()}`);
    doc.moveDown(1);

    const lines = [
      ["Name", record.fullName],
      ["Email", record.email],
      ["Phone", record.phone],
      ["Country", record.country],
      ["Organisation", record.organization],
      ["Job title", record.jobTitle],
      ["Stakeholder", record.stakeholderType],
      ["Title", record.abstractTitle],
      ["Theme", record.theme],
      ["Sub-theme", record.subTheme],
      ["Keywords", record.keywords],
      ["Type / format", record.presentationFormat],
      ["Duration", record.duration],
      ["Preferred timing", record.preferredTiming],
      ["Language", record.language],
      ["Co-organisers", record.coOrganisers],
      ["Target audience", record.targetAudience],
      ["Learning objectives", record.learningObjectives],
      ["Materials", record.materials],
      ["Focus areas", record.focusAreas],
    ];

    lines.forEach(([label, value]) => {
      if (!value) return;
      doc.fontSize(10).fillColor("#6b7280").text(label.toUpperCase());
      doc.fontSize(11).fillColor("#111827").text(String(value));
      doc.moveDown(0.4);
    });

    if (Array.isArray(record.authors) && record.authors.length) {
      doc.moveDown(0.3);
      doc.fontSize(12).fillColor("#111827").text("Authors / speakers");
      record.authors.forEach((author, index) => {
        doc
          .fontSize(11)
          .text(
            `${index + 1}. ${author.fullName || ""}${author.role ? ` (${author.role})` : ""}${
              author.organization ? ` — ${author.organization}` : ""
            }${author.email ? ` · ${author.email}` : ""}`,
          );
      });
      doc.moveDown(0.5);
    }

    if (record.sessionDesign) {
      doc.fontSize(12).text("Session design");
      doc.fontSize(11).text(record.sessionDesign);
      doc.moveDown(0.5);
    }
    if (record.expectedOutcomes) {
      doc.fontSize(12).text("Expected outcomes");
      doc.fontSize(11).text(record.expectedOutcomes);
      doc.moveDown(0.5);
    }
    if (record.abstractText) {
      doc.fontSize(12).text(isAbstract ? "Abstract" : "Session summary");
      doc.fontSize(11).text(record.abstractText);
    }

    doc.end();
  });
}

export function abstractFileContentType(storedFile) {
  const ext = path.extname(String(storedFile || "")).toLowerCase();
  if (ext === ".pdf") return "application/pdf";
  if (ext === ".doc") return "application/msword";
  return "application/vnd.openxmlformats-officedocument.wordprocessingml.document";
}
