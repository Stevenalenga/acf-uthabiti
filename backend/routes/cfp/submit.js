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
  isAllowedFormat,
  isAllowedStakeholder,
  isAllowedSubTheme,
  isAllowedTheme,
  nextSubmissionReference,
  saveAbstractFile,
  wordCount,
} from "@/lib/cfp";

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

export async function POST(req) {
  try {
    const form = await req.formData();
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
      return Response.json(
        { error: "Please complete the contact person and lead organisation details." },
        { status: 400 },
      );
    }
    if (!isAllowedStakeholder(stakeholderType)) {
      return Response.json(
        { error: "Please select the lead organisation type." },
        { status: 400 },
      );
    }
    if (!abstractTitle) {
      return Response.json({ error: "Please enter the session title." }, { status: 400 });
    }
    if (!isAllowedFormat(presentationFormat)) {
      return Response.json({ error: "Please choose a valid session format." }, { status: 400 });
    }
    if (!duration || !language || !preferredTiming) {
      return Response.json(
        { error: "Please select duration, language and preferred timing." },
        { status: 400 },
      );
    }
    if (!isAllowedTheme(theme) || !isAllowedSubTheme(theme, subTheme)) {
      return Response.json(
        { error: "Please select a primary theme and a matching sub-theme." },
        { status: 400 },
      );
    }
    if (!authors.length) {
      return Response.json(
        { error: "Add at least one author, speaker or facilitator." },
        { status: 400 },
      );
    }

    const words = wordCount(abstractText);
    if (words < CFP_MIN_WORDS || words > CFP_MAX_WORDS) {
      return Response.json(
        {
          error: `The session summary must be between ${CFP_MIN_WORDS} and ${CFP_MAX_WORDS} words (currently ${words}).`,
        },
        { status: 400 },
      );
    }
    if (!sessionDesign || !expectedOutcomes) {
      return Response.json(
        { error: "Please complete session design and expected outcomes." },
        { status: 400 },
      );
    }
    if (presentationFormat === "Capacity Building Session" && (!targetAudience || !learningObjectives)) {
      return Response.json(
        { error: "Capacity building sessions need a target audience and learning objectives." },
        { status: 400 },
      );
    }
    if (!feeConfirmed) {
      return Response.json(
        { error: "Please confirm the USD 2,500 proposal fee." },
        { status: 400 },
      );
    }

    let savedFile = null;
    try {
      savedFile = await saveAbstractFile(file);
    } catch (fileError) {
      return Response.json(
        { error: fileError.message || "Could not save the uploaded file." },
        { status: 400 },
      );
    }

    const reference = nextSubmissionReference();

    const row = await prisma.abstract_submission_tbl.create({
      data: {
        reference,
        full_name: fullName,
        email,
        phone: phone || null,
        country,
        organization,
        job_title: jobTitle || null,
        department: null,
        stakeholder_type: stakeholderType,
        abstract_title: abstractTitle,
        theme,
        sub_theme: subTheme,
        keywords: focusAreas || null,
        abstract_text: abstractText,
        presentation_format: presentationFormat,
        duration,
        preferred_timing: preferredTiming,
        language,
        co_organisers: coOrganisers || null,
        session_design: sessionDesign,
        expected_outcomes: expectedOutcomes,
        authors_json: JSON.stringify(authors),
        target_audience: targetAudience || null,
        learning_objectives: learningObjectives || null,
        materials: materials || null,
        focus_areas: focusAreas || null,
        fee_confirmed: true,
        original_file_name: savedFile?.originalName || null,
        stored_file: savedFile?.storedFile || null,
        mime_type: savedFile?.mimeType || null,
        file_size: savedFile?.fileSize || null,
        status: "RECEIVED",
      },
    });

    try {
      await transporter.sendMail({
        from: `"Africa Childcare Forum Secretariat" <${process.env.EMAIL_USER}>`,
        to: email,
        replyTo: CFP_EVENT.supportEmail,
        subject: `Session proposal received — ${reference}`,
        html: cfpAcknowledgementTemplate({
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

    const notifyTo =
      process.env.CFP_NOTIFY_EMAIL ||
      process.env.EMAIL_TO ||
      CFP_EVENT.supportEmail;
    try {
      await transporter.sendMail({
        from: `"Africa Childcare Forum Secretariat" <${process.env.EMAIL_USER}>`,
        to: notifyTo,
        cc: "steven.alenga@uthabitiafrica.org",
        replyTo: email,
        subject: `New session proposal ${reference}`,
        html: cfpSecretariatTemplate({
          name: fullName,
          email,
          organization,
          reference,
          title: abstractTitle,
          theme,
          stakeholder: stakeholderType,
        }),
      });
    } catch (notifyError) {
      console.error("CFP secretariat notify failed:", notifyError);
    }

    return Response.json(
      safeJson({
        success: true,
        reference,
        submissionId: String(row.submission_id),
        message: "Your session proposal has been received. A confirmation email has been sent.",
      }),
      { status: 201 },
    );
  } catch (error) {
    console.error("CFP submit failed:", error);
    return Response.json(
      { error: "Submission failed. Please try again." },
      { status: 500 },
    );
  }
}
