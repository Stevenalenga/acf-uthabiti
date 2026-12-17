import { prisma } from "@/lib/prisma";
import { safeJson } from "@/lib/json";
import { transporter } from "@/lib/mailer";
import { logMail } from "@/lib/mailLog";
import {
  cfpAcknowledgementTemplate,
  cfpSecretariatTemplate,
} from "@/lib/emailTemplate";
import {
  CFP_EVENT,
  CFP_MAX_WORDS,
  CFP_MIN_WORDS,
  isAllowedAbstractSubTheme,
  isAllowedAbstractTheme,
  isAllowedAbstractType,
  isAllowedFormat,
  isAllowedStakeholder,
  isAllowedSubTheme,
  isAllowedTheme,
  nextSubmissionReference,
  saveAbstractFile,
  saveSubmissionRecord,
  buildCfpSubmissionPdf,
  wordCount,
} from "@/lib/cfp";
import { CFP_LANGUAGES } from "@/lib/cfpConstants";

function clean(value) {
  return String(value || "").replace(/\s+/g, " ").trim();
}

function parseAuthors(raw) {
  try {
    const parsed = JSON.parse(raw || "[]");
    if (!Array.isArray(parsed)) return [];
    return parsed
      .map((author) => ({
        fullName: clean(author.fullName),
        role: clean(author.role),
        organization: clean(author.organization),
        email: clean(author.email).toLowerCase(),
        country: clean(author.country),
        gender: clean(author.gender),
        sector: clean(author.sector),
        confirmation: clean(author.confirmation),
      }))
      .filter((author) => author.fullName);
  } catch {
    return [];
  }
}

function fail(error, status = 400) {
  return Response.json({ error }, { status });
}

async function persistAndNotify({
  kind,
  fullName,
  email,
  phone,
  country,
  organization,
  jobTitle,
  stakeholderType,
  abstractTitle,
  theme,
  subTheme,
  keywords,
  abstractText,
  presentationFormat,
  duration,
  preferredTiming,
  language,
  coOrganisers,
  sessionDesign,
  expectedOutcomes,
  authors,
  targetAudience,
  learningObjectives,
  materials,
  focusAreas,
  feeConfirmed,
  department,
  file,
}) {
  let savedFile = null;
  try {
    savedFile = await saveAbstractFile(file, kind);
  } catch (fileError) {
    return fail(fileError.message || "Could not save the uploaded file.");
  }

  const reference = nextSubmissionReference();
  const isAbstract = kind === "abstract";

  const row = await prisma.abstract_submission_tbl.create({
    data: {
      reference,
      kind,
      full_name: fullName,
      email,
      phone: phone || null,
      country,
      organization,
      job_title: jobTitle || null,
      department: department || null,
      stakeholder_type: stakeholderType,
      abstract_title: abstractTitle,
      theme,
      sub_theme: subTheme,
      keywords: keywords || null,
      abstract_text: abstractText,
      presentation_format: presentationFormat,
      duration: duration || null,
      preferred_timing: preferredTiming || null,
      language,
      co_organisers: coOrganisers || null,
      session_design: sessionDesign || null,
      expected_outcomes: expectedOutcomes || null,
      authors_json: JSON.stringify(authors),
      target_audience: targetAudience || null,
      learning_objectives: learningObjectives || null,
      materials: materials || null,
      focus_areas: focusAreas || null,
      fee_confirmed: Boolean(feeConfirmed),
      original_file_name: savedFile?.originalName || null,
      stored_file: savedFile?.storedFile || null,
      mime_type: savedFile?.mimeType || null,
      file_size: savedFile?.fileSize || null,
      status: "RECEIVED",
    },
  });

  const recordPayload = {
    kind,
    reference,
    submissionId: String(row.submission_id),
    fullName,
    email,
    phone,
    country,
    organization,
    jobTitle,
    stakeholderType,
    abstractTitle,
    theme,
    subTheme,
    keywords,
    abstractText,
    presentationFormat,
    duration,
    preferredTiming,
    language,
    coOrganisers,
    sessionDesign,
    expectedOutcomes,
    authors,
    targetAudience,
    learningObjectives,
    materials,
    focusAreas,
    feeConfirmed: Boolean(feeConfirmed),
    originalFileName: savedFile?.originalName || null,
    storedFile: savedFile?.storedFile || null,
    createdAt: row.createdAt,
  };

  try {
    await saveSubmissionRecord(kind, reference, recordPayload);
  } catch (recordError) {
    console.error("CFP folder record failed:", recordError);
  }

  let recordPdf = null;
  try {
    recordPdf = await buildCfpSubmissionPdf(recordPayload);
  } catch (pdfError) {
    console.error("CFP submission PDF failed:", pdfError);
  }

  const ackSubject = isAbstract
    ? `Abstract received — ${reference}`
    : `Session proposal received — ${reference}`;
  const notifySubject = isAbstract
    ? `New abstract ${reference}`
    : `New session proposal ${reference}`;

  try {
    await transporter.sendMail({
      from: `"Africa Childcare Forum Secretariat" <${process.env.EMAIL_USER}>`,
      to: email,
      replyTo: CFP_EVENT.supportEmail,
      subject: ackSubject,
      html: cfpAcknowledgementTemplate({
        kind,
        name: fullName,
        reference,
        title: abstractTitle,
        theme,
        organization,
      }),
    });
    await logMail({
      kind: "CFP_ACK",
      to: email,
      document: reference,
      status: "SENT",
    });
  } catch (mailError) {
    console.error("CFP acknowledgement email failed:", mailError);
    await logMail({
      kind: "CFP_ACK",
      to: email,
      document: reference,
      status: "FAILED",
      error: mailError?.message || String(mailError),
    });
  }

  const notifyTo = [
    ...new Set(
      ["cac@uthabitiafrica.org", process.env.CFP_NOTIFY_EMAIL, process.env.EMAIL_TO]
        .map((value) => String(value || "").trim())
        .filter((value) => value.includes("@")),
    ),
  ].join(", ");
  const attachments = [];
  if (recordPdf) {
    attachments.push({
      filename: `${reference}-submission.pdf`,
      content: recordPdf,
      contentType: "application/pdf",
    });
  }
  if (savedFile?.buffer) {
    attachments.push({
      filename: savedFile.originalName,
      content: savedFile.buffer,
      contentType: savedFile.mimeType,
    });
  }
  try {
    await transporter.sendMail({
      from: `"Africa Childcare Forum Secretariat" <${process.env.EMAIL_USER}>`,
      to: notifyTo || CFP_EVENT.supportEmail,
      cc: "steven.alenga@uthabitiafrica.org",
      replyTo: email,
      subject: notifySubject,
      html: cfpSecretariatTemplate({
        kind,
        name: fullName,
        email,
        organization,
        reference,
        title: abstractTitle,
        theme,
        stakeholder: stakeholderType,
        hasUpload: Boolean(savedFile?.storedFile),
      }),
      attachments,
    });
    await logMail({
      kind: "CFP_NOTIFY",
      to: notifyTo || CFP_EVENT.supportEmail,
      document: reference,
      status: "SENT",
      attachments: attachments.map((item) => item.filename).join(", "),
    });
  } catch (notifyError) {
    console.error("CFP secretariat notify failed:", notifyError);
    await logMail({
      kind: "CFP_NOTIFY",
      to: notifyTo || CFP_EVENT.supportEmail,
      document: reference,
      status: "FAILED",
      error: notifyError?.message || String(notifyError),
    });
  }

  return Response.json(
    safeJson({
      success: true,
      reference,
      submissionId: String(row.submission_id),
      message: isAbstract
        ? "Your abstract has been received. A confirmation email has been sent."
        : "Your session proposal has been received. A confirmation email has been sent.",
    }),
    { status: 201 },
  );
}

export async function POST(req) {
  try {
    const form = await req.formData();
    const kind = clean(form.get("kind")).toLowerCase() === "abstract" ? "abstract" : "session";
    const fullName = clean(form.get("fullName"));
    const email = clean(form.get("email")).toLowerCase();
    const phone = clean(form.get("phone"));
    const country = clean(form.get("country"));
    const organization = clean(form.get("organization"));
    const jobTitle = clean(form.get("jobTitle"));
    const coOrganisers = String(form.get("coOrganisers") || "").trim();
    const stakeholderType = clean(form.get("stakeholderType"));
    const abstractTitle = clean(form.get("abstractTitle"));
    const theme = clean(form.get("theme"));
    const subTheme = clean(form.get("subTheme"));
    const secondaryTheme = clean(form.get("secondaryTheme"));
    const keywords = clean(form.get("keywords"));
    const abstractText = String(form.get("abstractText") || "").trim();
    const presentationFormat = clean(form.get("presentationFormat"));
    const duration = clean(form.get("duration"));
    const language = clean(form.get("language"));
    const preferredTiming = clean(form.get("preferredTiming"));
    const sessionDesign = String(form.get("sessionDesign") || "").trim();
    const expectedOutcomes = String(form.get("expectedOutcomes") || "").trim();
    const targetAudience = String(form.get("targetAudience") || "").trim();
    const learningObjectives = String(form.get("learningObjectives") || "").trim();
    const materials = String(form.get("materials") || "").trim();
    const feeConfirmed = String(form.get("feeConfirmed") || "") === "true";
    const focusAreas = [
      String(form.get("twoGenerations") || "") === "true" ? "Two Generations" : null,
      String(form.get("indigenousCare") || "") === "true"
        ? "Indigenous and community care systems"
        : null,
    ]
      .filter(Boolean)
      .join("; ");
    const authors = parseAuthors(form.get("authors"));
    const file = form.get("file");

    if (!fullName || !email.includes("@") || !country || !organization) {
      return fail("Please complete the corresponding author and institution details.");
    }
    if (!isAllowedStakeholder(stakeholderType)) {
      return fail("Please select your organisation type.");
    }
    if (!abstractTitle) {
      return fail(kind === "abstract" ? "Please enter the abstract title." : "Please enter the session title.");
    }
    if (!CFP_LANGUAGES.includes(language)) {
      return fail("Please select English or French.");
    }

    const words = wordCount(abstractText);
    if (words < CFP_MIN_WORDS || words > CFP_MAX_WORDS) {
      return fail(
        `The ${kind === "abstract" ? "abstract" : "session summary"} must be between ${CFP_MIN_WORDS} and ${CFP_MAX_WORDS} words (currently ${words}).`,
      );
    }
    if (!authors.length) {
      return fail(
        kind === "abstract"
          ? "Add at least the corresponding author."
          : "Add at least one author, speaker or facilitator.",
      );
    }

    if (kind === "abstract") {
      if (!isAllowedAbstractType(presentationFormat)) {
        return fail("Please choose a valid submission type.");
      }
      if (!isAllowedAbstractTheme(theme) || !isAllowedAbstractSubTheme(theme, subTheme)) {
        return fail("Please select a primary theme and a matching sub-theme.");
      }
      if (secondaryTheme && !isAllowedAbstractTheme(secondaryTheme)) {
        return fail("Please choose a valid secondary theme, or leave it blank.");
      }
      if (secondaryTheme && secondaryTheme === theme) {
        return fail("Secondary theme must be different from the primary theme.");
      }
      if (!keywords) {
        return fail("Please add three to five keywords.");
      }

      return persistAndNotify({
        kind,
        fullName,
        email,
        phone,
        country,
        organization,
        jobTitle,
        stakeholderType,
        abstractTitle,
        theme,
        subTheme,
        keywords,
        abstractText,
        presentationFormat,
        duration: "",
        preferredTiming: "",
        language,
        coOrganisers: "",
        sessionDesign: "",
        expectedOutcomes: "",
        authors,
        targetAudience: "",
        learningObjectives: "",
        materials: "",
        focusAreas,
        feeConfirmed: false,
        department: secondaryTheme || null,
        file,
      });
    }

    if (!isAllowedFormat(presentationFormat)) {
      return fail("Please choose a valid session format.");
    }
    if (!duration || !preferredTiming) {
      return fail("Please select duration and preferred timing.");
    }
    if (!isAllowedTheme(theme) || !isAllowedSubTheme(theme, subTheme)) {
      return fail("Please select a primary theme and a matching sub-theme.");
    }
    if (!sessionDesign || !expectedOutcomes) {
      return fail("Please complete session design and expected outcomes.");
    }
    if (presentationFormat === "Capacity Building Session" && (!targetAudience || !learningObjectives)) {
      return fail("Capacity building sessions need a target audience and learning objectives.");
    }
    if (!feeConfirmed) {
      return fail("Please confirm the USD 2,500 proposal fee.");
    }

    return persistAndNotify({
      kind,
      fullName,
      email,
      phone,
      country,
      organization,
      jobTitle,
      stakeholderType,
      abstractTitle,
      theme,
      subTheme,
      keywords: focusAreas || null,
      abstractText,
      presentationFormat,
      duration,
      preferredTiming,
      language,
      coOrganisers,
      sessionDesign,
      expectedOutcomes,
      authors,
      targetAudience,
      learningObjectives,
      materials,
      focusAreas,
      feeConfirmed: true,
      department: null,
      file,
    });
  } catch (error) {
    console.error("CFP submit failed:", error);
    return fail("Submission failed. Please try again.", 500);
  }
}
