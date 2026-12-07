/**
 * Import partner contacts and ACF Mombasa registrants into the
 * acf-communications mailing list. Does not send email.
 *
 * Usage: node --env-file=.env scripts/import-acf-communications-list.js
 */
import fs from "fs";
import path from "path";
import { prisma } from "../lib/prisma.js";

const LIST_NAME = "acf-communications";
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const PARTNER_RAW = `
Suzanne Ehlers <info@usaforunhcr.org>
Sjabarkhail <sjabarkhail@usaforunhcr.org>
Monia from UNHCR <donors@unhcr.org>
kasina@unhcr.org
Mtengela <mtengela@unhcr.org>
CODKI <codki@unhcr.org>
UNHCR NEW YORK <usane@unhcr.org>
UNHCR Stateless <usawasta@unhcr.org>
UNHCR Africa <kenrbpsfr@unhcr.org>
USA <usawa@unhcr.org>
USAWA Inquiries <usawainq@unhcr.org>
USCRI Newsletter <communications@refugees.org>
USCRI <donations@refugees.org>
workofwelcome@globalrefuge.org
Kim at Global Refuge <info@globalrefuge.org>
info@communitysponsorshiphub.org
We Are All America <waaacomms@partnershipfornewamericans.org>
mailings <mailings@unfoundation.org>
Press <Press@unfoundation.org>
The Rockefeller Foundation <wasiko@rockfound.org>
The Rockefeller Foundation <president@rockfound.org>
Hillary Clinton <cgi@clintonfoundation.org>
Clinton Global Initiative <Greg@clintonfoundation.org>
Info <info@email.obama.org>
Undp Washington <undp.washington@undp.org>
UN Office for Partnerships <partnerships@un.org>
habitat_info@habitat.org
SBA Office of Investment and Innovation <technology@sba.gov>
UN Office for the Coordination of Humanitarian Affairs <ochacontent@un.org>
Our Future Agenda <lbroadway@unfoundation.org>
World Federation of the Deaf <info@wfdeaf.org>
operation.blessing@ob.org
bray.william <bray.william@gmail.com>
brand <brand@uso.org>
ITU <digitaltransformation@itu.int>
AI for Good Global Summit <ai@itu.int>
Geoff | Act for Peace <info@actforpeace.org.au>
media <media@gatesfoundation.org>
ChildFund International <questions@childfund.org>
ChildFund Supporter Relations <info@childfund.org.au>
American Foundation for the Blind <info@action.afb.org>
Family For Every Child <communications@familyforeverychild.org>
Africa Childcare Forum <ACF@uthabitiafrica.org>
The Alliance <info@alliancecpha.org>
The Alliance <communications@cmalliance.org>
World Benchmarking Alliance <hello@worldbenchmarkingalliance.org>
Nicholas Sewe <n.sewe@worldbenchmarkingalliance.org>
Dennis Nderitu <dennis.nderitu@energyalliance.org>
UNOOSA World Space Forum <worldspaceforum@un.org>
unctadyouth@unctad.org
Unctadpress <unctadpress@un.org>
UN Trade and Development Insights <unctadinfo@unctad.org>
WIPO Japan Office <japan.office@wipo.int>
WIPO Judicial Institute <judicial.institute@wipo.int>
civilsociety <civilsociety@worldbank.org>
Lucie Lufiauluisu Bobola <Lbobola@worldbank.org>
Yasmine Binti Shumbusho Sangwa <ysangwa@worldbank.org>
Bruno Lemarquis <bruno.lemarquis@un.org>
Innovation Forum Business Brief <businessbrief@innovation-forum.co.uk>
Bright Zwau <bright.zwau@civicus.org>
Civicus World Alliance Membership <membership@civicus.org>
HISA HQ <info@headwayinstitute.org>
Megan Kelly <info@hias.org>
registry.cd <registry.cd@undp.org>
clarisse.museme <clarisse.museme@undp.org>
ekela <ekela@un.org>
anastasie.manzanga <anastasie.manzanga@undp.org>
latest@e.fordfoundation.org
gallery@fordfoundation.org
hospitality@fordfoundation.org
Kinshasa <Kinshasa@unesco.org>
UNICEF DR Congo <Kinshasa@unicef.org>
Kinshasa <Kinshasa@ilo.org>
africa@habitat.org
Christian Aid Ministries <camweb@camoh.org>
United Aviate <aviate@united.com>
Zara Samdani <zara.samdani@yahoo.com>
Haby Sondo <haby@myriadusa.org>
Hyangduer55 <hyangduer55@gmail.com>
JRS <international.editor@jrs.net>
Matthew William Saltmarsh <saltmars@unhcr.org>
Angelian Learp Carlos <carlosangelianlearp@gmail.com>
Team HIAS <updates@hias.org>
NEID Global <neid@globalinfo.ccsend.com>
DbI Secretariat <dbi@deafblindinternational.org>
secretariat@donorplatform.org
WFDB Youth Committee <youth.leader@wfdb.eu>
Giga Team <info@giga.global>
Karen Greene <karen@bloomberg.org>
Communications <communications@bloomberg.org>
Vishnu Ram OV <vishnu.n@ieee.org>
Bahia Egeh <egehb@unhcr.org>
Days for Girls International <info@daysforgirls.org>
Yinuo Ye <yinuo_ye@outlook.com>
Dereje Yohannes <dereje.ashenafi@itu.int>
Min Young <minyoung.cho@itu.int>
Ami Dar <ami@idealist.org>
ford-mexico@fordfoundation.org
ICVA Network <communications@icvanetwork.org>
N'Goran Franck <ngoran.konan@itu.int>
Pastor Paula White-Cain <paula@paulawhite.org>
Village Enterprise <info@villageenterprise.org>
info@eib.org
`;

function parsePartnerLine(line) {
  const trimmed = line.trim();
  if (!trimmed) return null;
  const angled = trimmed.match(/^(.*)<([^>]+)>$/);
  if (angled) {
    const name = angled[1].trim().replace(/^"|"$/g, "") || null;
    const email = angled[2].trim().toLowerCase();
    if (!EMAIL_RE.test(email)) return null;
    return { name, email, source: "partner-list" };
  }
  const email = trimmed.toLowerCase();
  if (!EMAIL_RE.test(email)) return null;
  return { name: null, email, source: "partner-list" };
}

function csvEscape(value) {
  const text = value == null ? "" : String(value);
  if (/[",\n]/.test(text)) return `"${text.replace(/"/g, '""')}"`;
  return text;
}

async function upsertContact({ email, name, source }) {
  const existing = await prisma.mailing_list_contact_tbl.findUnique({
    where: {
      list_name_email: { list_name: LIST_NAME, email },
    },
  });

  if (!existing) {
    await prisma.mailing_list_contact_tbl.create({
      data: {
        list_name: LIST_NAME,
        email,
        name,
        source,
        is_active: true,
      },
    });
    return "created";
  }

  const nextName = existing.name || name;
  await prisma.mailing_list_contact_tbl.update({
    where: { contact_id: existing.contact_id },
    data: {
      name: nextName,
      is_active: true,
      source:
        existing.source === "partner-list" || source === "partner-list"
          ? existing.source === source
            ? existing.source
            : `${existing.source}+${source}`
          : existing.source,
    },
  });
  return "updated";
}

async function main() {
  const partners = PARTNER_RAW.split(/\n/)
    .map(parsePartnerLine)
    .filter(Boolean);

  const seen = new Set();
  const uniquePartners = [];
  for (const person of partners) {
    if (seen.has(person.email)) continue;
    seen.add(person.email);
    uniquePartners.push(person);
  }

  const mombasaEvent = await prisma.event_tbl.findFirst({
    where: {
      OR: [{ code: "ACFMombasa2026" }, { name: { contains: "Mombasa" } }],
    },
  });

  const registrants = mombasaEvent
    ? await prisma.participant_registration_tbl.findMany({
        where: { event_id: mombasaEvent.event_id },
        select: { full_name: true, email: true, organization: true },
      })
    : [];

  const summary = {
    partnersParsed: uniquePartners.length,
    mombasaRegistrants: 0,
    created: 0,
    updated: 0,
    skipped: 0,
  };

  for (const person of uniquePartners) {
    const result = await upsertContact(person);
    summary[result] += 1;
  }

  for (const registrant of registrants) {
    const email = String(registrant.email || "").trim().toLowerCase();
    if (!EMAIL_RE.test(email)) {
      summary.skipped += 1;
      continue;
    }
    summary.mombasaRegistrants += 1;
    const result = await upsertContact({
      email,
      name: registrant.full_name || null,
      source: "mombasa-registrant",
    });
    summary[result] += 1;
  }

  const contacts = await prisma.mailing_list_contact_tbl.findMany({
    where: { list_name: LIST_NAME, is_active: true },
    orderBy: [{ source: "asc" }, { email: "asc" }],
  });

  const exportDir = path.join(process.cwd(), "exports");
  fs.mkdirSync(exportDir, { recursive: true });
  const csvPath = path.join(exportDir, "acf-communications-mailing-list.csv");
  const header = "name,email,source,list_name\n";
  const rows = contacts
    .map(
      (row) =>
        `${csvEscape(row.name)},${csvEscape(row.email)},${csvEscape(row.source)},${csvEscape(row.list_name)}`
    )
    .join("\n");
  fs.writeFileSync(csvPath, `${header}${rows}\n`);

  console.log(
    JSON.stringify(
      {
        ...summary,
        totalActive: contacts.length,
        csv: csvPath,
        event: mombasaEvent
          ? { id: String(mombasaEvent.event_id), code: mombasaEvent.code }
          : null,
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
