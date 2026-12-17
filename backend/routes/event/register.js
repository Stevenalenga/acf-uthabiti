import { prisma } from "@/lib/prisma";
import { safeJson } from "@/lib/json";
import { issueRegistrationInvoice } from "@/lib/documents/issueInvoice";
import {
  FEES,
  isPhaseOpen,
  PHASE_LABELS,
  getRegistrationFee,
  keGovernmentOfficialUsdAmount,
} from "@/lib/documents/constants";
import { getLiveRegistrationEvent } from "@/lib/events";

export async function POST(req) {
  try {
    const body = await req.json();

    const {
      fullName,
      email,
      phone,
      organization,
      country,
      profession,
      otherProfession,
      visaInfo,
      phase,
      type,
      accessibility,
      dietaryRestrictions,
      otherAccessibility,
      requiredTranslation,
      otherDietaryRestrictions,
      mediaConsent,
      reportConsent,
      emergencyContact,
      amount,
      inviteToken,
      invoiceCurrency,
      governmentOfficial,
      title,
      address,
      county,
      department,
    } = body;

    const isGovernmentOfficial = governmentOfficial === true;
    const chosenInvoiceCurrency =
      String(invoiceCurrency || "USD").toUpperCase() === "KES" ? "KES" : "USD";
    const registrationPhase = isGovernmentOfficial
      ? phase || "LateOnsite"
      : phase;
    const registrationType = isGovernmentOfficial
      ? type || "eastAfrica"
      : type;
    const officialTitle = String(title || "").trim();
    const officialAddress = String(address || "").trim();
    const officialCounty = String(county || "").trim();
    const officialDepartment = String(department || "").trim();

    if (isGovernmentOfficial) {
      if (
        !fullName?.trim() ||
        !email?.trim() ||
        !officialTitle ||
        !officialAddress ||
        !officialCounty ||
        !officialDepartment
      ) {
        return Response.json(
          {
            error:
              "Name, email, title, address, county, and department are required.",
          },
          { status: 400 }
        );
      }
    }

    if (!email?.trim() || !fullName?.trim()) {
      return Response.json(
        { error: "Full name and email are required" },
        { status: 400 }
      );
    }

    // Special CEO invitation: the invite's amount is authoritative and the
    // client-posted amount is ignored.
    let invite = null;

    if (inviteToken) {
      invite = await prisma.special_invite_tbl.findUnique({
        where: { token: String(inviteToken) },
      });

      if (!invite) {
        return Response.json(
          { error: "This invitation link is not valid." },
          { status: 400 }
        );
      }

      if (invite.status === "USED") {
        return Response.json(
          { error: "This invitation link has already been used." },
          { status: 400 }
        );
      }

      if (invite.email !== email.trim().toLowerCase()) {
        return Response.json(
          { error: "This invitation was issued for a different email address." },
          { status: 400 }
        );
      }
    }

    if (!invite && !isGovernmentOfficial) {
      if (!phase || !FEES[phase]) {
        return Response.json(
          { error: "Please select a valid registration phase." },
          { status: 400 }
        );
      }

      if (!isPhaseOpen(phase)) {
        const label = PHASE_LABELS[phase] || phase;
        return Response.json(
          {
            error: `${label} registration is closed. Please choose a currently open registration phase.`,
          },
          { status: 400 }
        );
      }

      const expectedAmount = getRegistrationFee(phase, type);
      if (expectedAmount == null) {
        return Response.json(
          { error: "Please select a valid registration type." },
          { status: 400 }
        );
      }

      if (Number(amount) !== Number(expectedAmount)) {
        return Response.json(
          { error: "Registration fee does not match the selected phase and type." },
          { status: 400 }
        );
      }
    }

    const effectiveAmount = invite
      ? Number(invite.amount)
      : isGovernmentOfficial
        ? keGovernmentOfficialUsdAmount()
        : Number(amount);

    if (
      !invite &&
      !isGovernmentOfficial &&
      (amount == null || Number.isNaN(Number(amount)))
    ) {
      return Response.json(
        { error: "Registration fee is missing. Please select phase and type." },
        { status: 400 }
      );
    }

    const event = await getLiveRegistrationEvent();

    if (!event) {
      return Response.json(
        { error: "No active conference event is configured. Please contact support." },
        { status: 503 }
      );
    }

    const existingParticipant = await prisma.participant_registration_tbl.findFirst({
      where: { email: email.trim(), event_id: event.event_id },
      include: {
        payments: {
          orderBy: { payment_id: "desc" },
          take: 1,
        },
        documents: {
          where: { type: "INVOICE", status: { not: "VOID" } },
          orderBy: { document_id: "desc" },
          take: 1,
        },
      },
    });

    if (existingParticipant) {
      const existingPayment = existingParticipant.payments?.[0];

      if (existingPayment) {
        // Re-issue (or resend) the invoice so users who never received the
        // email get it when they come back and register again.
        let invoiceNumber =
          existingParticipant.documents?.[0]?.document_number || null;

        if (existingPayment.status !== "SUCCESS") {
          try {
            let paymentForInvoice = existingPayment;
            if (
              isGovernmentOfficial &&
              Number(existingPayment.amount) !== Number(effectiveAmount)
            ) {
              paymentForInvoice = await prisma.payment_tbl.update({
                where: { payment_id: existingPayment.payment_id },
                data: { amount: effectiveAmount },
              });
            }
            // PDF is prepared here; email is sent in the background from the client.
            const invoice = await issueRegistrationInvoice({
              participant: existingParticipant,
              payment: paymentForInvoice,
              eventId: event.event_id,
              currency: chosenInvoiceCurrency,
              skipEmail: true,
              showKesExchangeNote: !isGovernmentOfficial,
            });
            invoiceNumber = invoice?.document_number || invoiceNumber;
          } catch (docError) {
            console.error(
              "Invoice re-issue failed:",
              docError?.message || docError
            );
          }
        }

        return Response.json(
          safeJson({
            participantId: existingParticipant.participant_id,
            paymentStatus: existingPayment.status,
            reference: existingPayment.payment_reference,
            invoiceNumber,
          })
        );
      }

      const resumedPayment = await prisma.payment_tbl.create({
        data: {
          participant_id: existingParticipant.participant_id,
          amount: effectiveAmount,
          method: "PAYSTACK",
          status: "PENDING",
        },
      });

      if (invite) {
        await prisma.special_invite_tbl.update({
          where: { invite_id: invite.invite_id },
          data: {
            status: "USED",
            participant_id: existingParticipant.participant_id,
          },
        });
      }

      let invoiceNumber = null;
      try {
        const invoice = await issueRegistrationInvoice({
          participant: existingParticipant,
          payment: resumedPayment,
          eventId: event.event_id,
          currency: chosenInvoiceCurrency,
          skipEmail: true,
          showKesExchangeNote: !isGovernmentOfficial,
        });
        invoiceNumber = invoice?.document_number || null;
  } catch (docError) {
    console.error(
      "Invoice generation failed:",
      docError?.message || docError,
      docError?.stack
    );
  }

      return Response.json(
        safeJson({
          participantId: existingParticipant.participant_id,
          paymentStatus: "PENDING",
          invoiceNumber,
        })
      );
    }

    const { participant, payment } = await prisma.$transaction(async (tx) => {
      const createdParticipant = await tx.participant_registration_tbl.create({
        data: {
          event_id: event.event_id,
          full_name: fullName.trim(),
          email: email.trim(),
          phone: isGovernmentOfficial ? "N/A" : phone,
          organization: isGovernmentOfficial
            ? officialCounty === "National Government"
              ? `${officialDepartment}, National Government`
              : `${officialDepartment}, ${officialCounty} County`
            : organization,
          country: isGovernmentOfficial ? "Kenya" : country,
          profession: isGovernmentOfficial ? officialTitle : profession,
          other_profession: otherProfession,
          visa_info: isGovernmentOfficial ? officialAddress : visaInfo,
          phase: registrationPhase,
          type: registrationType,
          other_accessibility: otherAccessibility,
          required_translation: requiredTranslation,
          other_dietary_restrictions: otherDietaryRestrictions,
          media_consent: isGovernmentOfficial ? "N/A" : mediaConsent,
          report_consent: isGovernmentOfficial ? "N/A" : reportConsent,
          emergency_contact: emergencyContact,
          accessibility: {
            create: (
              isGovernmentOfficial && !(accessibility || []).length
                ? ["None"]
                : accessibility || []
            ).map((value) => ({ value })),
          },
          dietary: {
            create: (
              isGovernmentOfficial && !(dietaryRestrictions || []).length
                ? ["None"]
                : dietaryRestrictions || []
            ).map((value) => ({ value })),
          },
        },
      });

      const createdPayment = await tx.payment_tbl.create({
        data: {
          participant_id: createdParticipant.participant_id,
          amount: effectiveAmount,
          method: "PAYSTACK",
          status: "PENDING",
        },
      });

      if (invite) {
        await tx.special_invite_tbl.update({
          where: { invite_id: invite.invite_id },
          data: {
            status: "USED",
            participant_id: createdParticipant.participant_id,
          },
        });
      }

      return { participant: createdParticipant, payment: createdPayment };
    });

    let invoiceNumber = null;
    try {
      const invoice = await issueRegistrationInvoice({
        participant,
        payment,
        eventId: event.event_id,
        currency: chosenInvoiceCurrency,
        skipEmail: true,
        showKesExchangeNote: !isGovernmentOfficial,
      });
      invoiceNumber = invoice?.document_number || null;
    } catch (docError) {
      console.error(
        "Invoice generation failed:",
        docError?.message || docError,
        docError?.stack
      );
    }

    return Response.json(
      safeJson({
        participantId: participant.participant_id,
        paymentStatus: "PENDING",
        invoiceNumber,
      })
    );
  } catch (error) {
    console.error("Registration failed:", error);

    if (error.code === "P2002") {
      return Response.json(
        { error: "This email is already registered for the conference." },
        { status: 409 }
      );
    }

    return Response.json(
      { error: "Registration failed. Please try again or contact support." },
      { status: 500 }
    );
  }
}
