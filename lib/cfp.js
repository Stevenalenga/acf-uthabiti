import { customAlphabet } from "nanoid";
import fs from "fs/promises";
import path from "path";
import { randomUUID } from "crypto";
import { CFP_MAX_FILE_BYTES } from "@/lib/cfpConstants";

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

export async function saveAbstractFile(file) {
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
  await fs.mkdir(FILE_DIR, { recursive: true });
  const buffer = Buffer.from(await file.arrayBuffer());
  await fs.writeFile(path.join(FILE_DIR, stored), buffer);
  return {
    originalName: path.basename(String(file.name || `abstract.${ext}`)),
    storedFile: stored,
    mimeType: file.type || mimeForExt(ext),
    fileSize: file.size,
  };
}

export async function readAbstractFile(storedFile) {
  const safe = path.basename(String(storedFile || ""));
  if (!safe || safe !== storedFile) return null;
  if (!/^[a-f0-9-]+\.(pdf|doc|docx)$/i.test(safe)) return null;
  try {
    return await fs.readFile(path.join(FILE_DIR, safe));
  } catch {
    return null;
  }
}

export function abstractFileContentType(storedFile) {
  const ext = path.extname(String(storedFile || "")).toLowerCase();
  if (ext === ".pdf") return "application/pdf";
  if (ext === ".doc") return "application/msword";
  return "application/vnd.openxmlformats-officedocument.wordprocessingml.document";
}
