/**
 * Send ACF Uganda 2027 registration-open announcement to the
 * acf-communications mailing list, skipping addresses already notified.
 *
 * Usage: node --env-file=.env scripts/send-uganda-registration-open-list.js
 */
import fs from "fs";
import path from "path";
import { prisma } from "../lib/prisma.js";
import { transporter } from "../lib/mailer.js";
import { logMail } from "../lib/mailLog.js";

const LIST_NAME = "acf-communications";
const SKIP_EMAILS = new Set(["global-wee-hub@googlegroups.com"]);
const REGISTER_URL = "https://acf.uthabitiafrica.org/event-register";
const POSTER = path.join(
  process.cwd(),
  "public/images/acf-uganda-2027-save-the-date.jpg"
);
const DELAY_MS = 1500;

const textBody = `Dear Colleagues and Partners,

On behalf of the local organizing committee in Uganda and the Steering Committee, we are delighted to announce the 3rd Africa Childcare Forum, taking place from 17–21 May 2027 in Kampala, Uganda, under the theme:

“The Africa Promise: Financing Africa’s Childcare Future.”

Building on the momentum of previous Forums, this global gathering takes us a notch higher, bringing together government delegations, practitioners, development partners, investors and other stakeholders from across Africa and beyond to advance dialogue, strengthen partnerships and champion greater investment in accessible, affordable and quality childcare in Africa. This time, ACF will have a scientific track alongside paper presentations, and the Call for Papers will be sent out soon!

Like previous events, the event is open to participants from across the globe.

We invite you to mark your calendars and join us in Kampala as we collectively shape the future of childcare in Africa. Early Bird Registration is open – ${REGISTER_URL}

Further details on Abstracts, Exhibitions and Sponsorship opportunities will be shared in due course. Please share this information widely within your networks.

Yours sincerely

Africa Childcare Forum Secretariat
Collaborative Action for Childcare
Telephone/WhatsApp: +254714262626
E: cac@uthabitiafrica.org
W: www.uthabitiafrica.org

3431 Mwaka Estate, Dagoretti Corner
P.O Box 3493, City Square 00200,
Nairobi, Kenya
www.uthabitiafrica.org
`;

const htmlBody = `
<div style="font-family:Arial,Helvetica,sans-serif;background:#f7f7f7;padding:32px 16px;">
  <div style="max-width:640px;margin:auto;background:#ffffff;border:1px solid #e5e5e5;border-radius:8px;overflow:hidden;">
    <div style="background:#ea580c;color:#fff;padding:20px 24px;">
      <h1 style="margin:0;font-size:20px;">3rd Africa Childcare Forum</h1>
      <p style="margin:8px 0 0;font-size:14px;">Kampala, Uganda · 17–21 May 2027 · #ACFUganda2027</p>
    </div>
    <div style="padding:28px 24px;color:#333;font-size:15px;line-height:1.65;">
      <p>Dear Colleagues and Partners,</p>
      <p>On behalf of the local organizing committee in Uganda and the Steering Committee, we are delighted to announce the <strong>3rd Africa Childcare Forum</strong>, taking place from <strong>17–21 May 2027</strong> in <strong>Kampala, Uganda</strong>, under the theme:</p>
      <p style="font-size:17px;font-weight:bold;color:#9a3412;margin:18px 0;">“The Africa Promise: Financing Africa’s Childcare Future.”</p>
      <p>Building on the momentum of previous Forums, this global gathering takes us a notch higher, bringing together government delegations, practitioners, development partners, investors and other stakeholders from across Africa and beyond to advance dialogue, strengthen partnerships and champion greater investment in accessible, affordable and quality childcare in Africa. This time, ACF will have a scientific track alongside paper presentations, and the Call for Papers will be sent out soon!</p>
      <p>Like previous events, the event is open to participants from across the globe.</p>
      <p>We invite you to mark your calendars and join us in Kampala as we collectively shape the future of childcare in Africa. Early Bird Registration is open.</p>
      <p style="text-align:center;margin:28px 0;">
        <a href="${REGISTER_URL}" style="display:inline-block;background:#ea580c;color:#fff;text-decoration:none;padding:12px 22px;border-radius:6px;font-weight:bold;">Register here</a>
      </p>
      <p>Early Bird Registration is open – <a href="${REGISTER_URL}" style="color:#ea580c;">${REGISTER_URL}</a></p>
      <p>Further details on Abstracts, Exhibitions and Sponsorship opportunities will be shared in due course. Please share this information widely within your networks.</p>
      <p>Yours sincerely</p>
      <p style="margin-top:28px;">
        <strong>Africa Childcare Forum Secretariat</strong><br/>
        Collaborative Action for Childcare<br/>
        Telephone/WhatsApp: +254714262626<br/>
        E: <a href="mailto:cac@uthabitiafrica.org" style="color:#ea580c;">cac@uthabitiafrica.org</a><br/>
        W: <a href="https://www.uthabitiafrica.org" style="color:#ea580c;">www.uthabitiafrica.org</a>
      </p>
      <p style="font-size:13px;color:#555;margin-top:18px;">
        3431 Mwaka Estate, Dagoretti Corner<br/>
        P.O Box 3493, City Square 00200,<br/>
        Nairobi, Kenya<br/>
        <a href="https://www.uthabitiafrica.org" style="color:#ea580c;">www.uthabitiafrica.org</a>
      </p>
    </div>
  </div>
</div>
`;

function sleep(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

async function ensureSkippedContact() {
  const email = "global-wee-hub@googlegroups.com";
  await prisma.mailing_list_contact_tbl.upsert({
    where: {
      list_name_email: { list_name: LIST_NAME, email },
    },
    update: {
      name: "Global WEE Hub",
      source: "do-not-email",
      is_active: true,
    },
    create: {
      list_name: LIST_NAME,
      email,
      name: "Global WEE Hub",
      source: "do-not-email",
      is_active: true,
    },
  });
}

async function main() {
  if (!fs.existsSync(POSTER)) {
    throw new Error(`Poster missing: ${POSTER}`);
  }

  await ensureSkippedContact();

  const contacts = await prisma.mailing_list_contact_tbl.findMany({
    where: { list_name: LIST_NAME, is_active: true },
    orderBy: { email: "asc" },
  });

  const recipients = contacts.filter((contact) => {
    const email = contact.email.trim().toLowerCase();
    if (SKIP_EMAILS.has(email)) return false;
    if (contact.source === "do-not-email") return false;
    return true;
  });

  const summary = {
    listed: contacts.length,
    skipped: contacts.length - recipients.length,
    sent: 0,
    failed: 0,
    failures: [],
  };

  const posterBuffer = fs.readFileSync(POSTER);

  for (const contact of recipients) {
    try {
      await transporter.sendMail({
        from: `"Africa Childcare Forum Secretariat" <${process.env.EMAIL_USER}>`,
        to: contact.email,
        replyTo: "cac@uthabitiafrica.org",
        subject:
          "Early Bird Registration Open – 3rd Africa Childcare Forum, Kampala 17–21 May 2027",
        text: textBody,
        html: htmlBody,
        attachments: [
          {
            filename: "ACF-Uganda-2027-Save-the-Date.jpg",
            content: posterBuffer,
            contentType: "image/jpeg",
          },
        ],
      });
      summary.sent += 1;
      await logMail({
        kind: "REGISTRATION_OPEN",
        to: contact.email,
        list: LIST_NAME,
        status: "SENT",
      });
    } catch (error) {
      summary.failed += 1;
      summary.failures.push({
        email: contact.email,
        error: error?.message || String(error),
      });
      await logMail({
        kind: "REGISTRATION_OPEN",
        to: contact.email,
        list: LIST_NAME,
        status: "FAILED",
        error: error?.message || String(error),
      });
    }
    await sleep(DELAY_MS);
  }

  console.log(
    JSON.stringify(
      {
        listed: summary.listed,
        skipped: summary.skipped,
        sent: summary.sent,
        failed: summary.failed,
        failures: summary.failures,
      },
      null,
      2
    )
  );
}

main()
  .catch((error) => {
    console.error(error);
    process.exitCode = 1;
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
