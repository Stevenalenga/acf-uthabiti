import fs from "fs";
import path from "path";
import { createRequire } from "module";

const require = createRequire(import.meta.url);
const PDFDocument = require("pdfkit");

const OUT = path.join(
  process.cwd(),
  "public/documents/ACF-Uganda-2027-Call-for-Papers.pdf",
);

const GREEN = "#0e3c1c";
const ORANGE = "#E5553C";
const TEXT = "#1f2937";
const MUTED = "#4b5563";
const RULE = "#FFE3DF";

const SUBMIT = "https://acf.uthabitiafrica.org/call-for-papers/submit";
const GUIDELINES = "https://acf.uthabitiafrica.org/call-for-papers";
const SITE = "https://acf.uthabitiafrica.org";
const PROPOSALS = "https://acf.uthabitiafrica.org/call-for-session-proposals/submit";
const EMAIL = "acf@uthabitiafrica.org";
const MAILTO = `mailto:${EMAIL}`;

const who = [
  "Academic researchers, universities, and policy think tanks",
  "Childcare providers, micro-entrepreneurs, and social enterprises",
  "Governments and inter-ministerial delegations (Finance, Gender, Education, Health, Labour)",
  "Financial institutions, impact investors, commercial lenders, and philanthropies",
  "Corporate employers, business associations, and trade unions",
  "Development partners, civil society, and women's and youth rights organisations",
  "Health, nutrition, early childhood development, and disability inclusion advocates",
];

const themes = [
  [
    "Sustainable Public Budgeting and Fiscal Policy",
    "Domestic tax allocations; integrating childcare into national development plans, MTEFs, and budget lines (education, labour, health, social protection); targeted public subsidies and voucher mechanisms; blended public-development finance; joint inter-ministerial budgeting and fiscal strategies for resource-constrained settings.",
  ],
  [
    "Childcare as Economic Infrastructure and Male Engagement",
    "Macroeconomic productivity drag of inadequate care; female labour force participation; employer-supported and corporate care models; informal sector market and smallholder care; men and fathers as childcare champions, fatherhood clubs, shared household caregiving, and male engagement in childcare financing.",
  ],
  [
    "Financing Childcare Enterprises and Provider Scalability",
    "Credit lines, low-interest micro-loans, and catalytic debt or grant capital for micro-providers; investment financing for women-led care businesses; enterprise incubator support and financial management training; social enterprise, social franchise, and public-private partnership delivery models.",
  ],
  [
    "Financing Access, Equity and Inclusion",
    "Sliding-scale fee subsidies and voucher top-ups; community-based, kin-based, and mobile care units for low-income and rural households; targeted funding for disability-inclusive childcare; care models for refugee, displaced, and humanitarian-affected populations.",
  ],
  [
    "Workforce Professionalization and Decent Work",
    "Caregiver training, accredited certification, and Recognition of Prior Learning; career progression pathways; minimum wage standards, occupational safety, and social security coverage; partnerships with TVET institutions, universities, and trade unions.",
  ],
  [
    "Health, Nutrition and Human Capital Synergies",
    "Integrated early childhood development (0–47 months, first 1,000 days); nutrition-sensitive childcare feeding programmes using local produce; linkages with routine immunizations and developmental delay screening; maternal and caregiver mental health; cost-benefit evidence of integrated health-care delivery.",
  ],
  [
    "Quality Assurance, Safeguarding and System Standards",
    "Streamlined facility licensing and registration frameworks; child protection guidelines and mandatory background screening; physical facility standards, clean water, and sanitation; digital data platforms for tracking enrollment, quality, and child health outcomes.",
  ],
  [
    "Academic Evidence, Innovative Financing and Deal Pipelines",
    "Academic research on innovative and public-private hybrid financing models; economic return and fiscal multiplier modeling; comparative cost-effectiveness across delivery models; structuring bankable deal prospectuses and enterprise investment pipelines.",
  ],
];

const types = [
  [
    "Research Paper (Oral)",
    "Original academic research, empirical study, or economic evaluation, especially on hybrid or blended financing, labour dynamics, or early development.",
  ],
  [
    "Practice and Case Study (Oral)",
    "Field implementation experiences, innovative financing mechanisms, and operational lessons from micro-providers, governments, or impact investors.",
  ],
  [
    "Poster Presentation",
    "Visual synthesis of research findings, innovative enterprise models, or community interventions.",
  ],
  [
    "Panel / Pre-Organised Session",
    "A thematic panel proposal of 3 to 4 coordinated presentations on a specific theme or policy debate.",
  ],
  [
    "Investment Showcase",
    "A pitch for an investment-ready childcare enterprise, pipeline project, or financial instrument seeking debt, equity, or catalytic grant capital.",
  ],
];

const requirements = [
  "Title, author names, institutional affiliations, and corresponding author email.",
  "Primary theme, optional secondary theme, and submission type.",
  "Background and objective: a clear statement of the problem and strategic goal.",
  "Methods or approach: research design, analytical framework, or business and financing model.",
  "Key findings or proposition: empirical results, practical lessons, or investment structure.",
  "Relevance to financing and policy: implications for institutionalising, financing, or scaling childcare across Africa.",
  "Three to five keywords.",
];

const criteria = [
  ["Relevance and alignment", "Direct fit with Forum themes, with strong emphasis on financing, institutionalisation, or evidence-building."],
  ["Rigour and quality", "Sound methodology, robust empirical data, or validated practice models."],
  ["Practical and strategic value", "Actionable lessons for policy formulation, private investment, or programme scaling."],
  ["Inclusivity and male/youth engagement", "Attention to gender equity, young parents (mothers and fathers), disability inclusion, and community systems."],
  ["Clarity and structure", "A well-articulated proposition within the word limit."],
];

const dates = [
  ["Call for abstracts opens", "15 December 2026"],
  ["Abstract submission deadline", "31 January 2027"],
  ["Notification of acceptance", "28 February 2027"],
  ["Final presentation materials due", "15 April 2027"],
  ["3rd Africa Childcare Forum", "17–21 May 2027, Kampala, Uganda"],
];

function footer(doc) {
  const range = doc.bufferedPageRange();
  for (let i = 0; i < range.count; i += 1) {
    doc.switchToPage(range.start + i);
    const y = doc.page.height - 36;
    doc.save();
    doc.rect(0, y - 10, doc.page.width, 46).fill(GREEN);
    doc.fillColor("#ffffff").fontSize(8).font("Helvetica");
    doc.text("Africa Childcare Forum Uganda 2027  ·  Financing Africa's Childcare Future", 48, y - 2, {
      width: 360,
    });
    doc.text(`Page ${i + 1} of ${range.count}`, 420, y - 2, { width: 128, align: "right" });
    doc.restore();
  }
}

function heading(doc, title) {
  if (doc.y > doc.page.height - 120) doc.addPage();
  doc.moveDown(0.6);
  doc.fillColor(GREEN).font("Helvetica-Bold").fontSize(13).text(title);
  doc.moveTo(48, doc.y + 3).lineTo(547, doc.y + 3).strokeColor(ORANGE).lineWidth(1.2).stroke();
  doc.moveDown(0.55);
  doc.fillColor(TEXT).font("Helvetica").fontSize(10);
}

function para(doc, text) {
  if (doc.y > doc.page.height - 90) doc.addPage();
  doc.fillColor(TEXT).font("Helvetica").fontSize(10).text(text, { align: "justify", lineGap: 2 });
  doc.moveDown(0.45);
}

function bullet(doc, text, index) {
  if (doc.y > doc.page.height - 80) doc.addPage();
  const label = index ? `${index}.  ` : "•  ";
  doc.fillColor(TEXT).font("Helvetica").fontSize(10).text(`${label}${text}`, {
    indent: 8,
    lineGap: 1.5,
  });
  doc.moveDown(0.2);
}

function linkLine(doc, label, display, url) {
  if (doc.y > doc.page.height - 80) doc.addPage();
  doc.font("Helvetica-Bold").fontSize(10).fillColor(TEXT).text(`${label} `, { continued: true });
  doc.font("Helvetica").fillColor(ORANGE).text(display, { link: url, underline: true });
  doc.fillColor(TEXT);
  doc.moveDown(0.2);
}

async function main() {
  fs.mkdirSync(path.dirname(OUT), { recursive: true });

  const doc = new PDFDocument({
    size: "A4",
    margins: { top: 48, bottom: 56, left: 48, right: 48 },
    bufferPages: true,
    info: {
      Title: "Call for Papers — 3rd Africa Childcare Forum (ACF Uganda 2027)",
      Author: "Africa Childcare Forum Secretariat",
      Subject: "Abstract submission guidelines and live submission links",
    },
  });
  const stream = fs.createWriteStream(OUT);
  doc.pipe(stream);

  doc.rect(0, 0, doc.page.width, 118).fill(GREEN);

  const logo = path.join(process.cwd(), "public/uganda2027/acf-uganda-logo-white.png");
  if (fs.existsSync(logo)) {
    try {
      doc.image(logo, 48, 22, { height: 42 });
    } catch {
      /* skip if image cannot be embedded */
    }
  }

  doc.fillColor("#FFD2C8").font("Helvetica-Bold").fontSize(9).text("#ACFUganda2027", 48, 72);
  doc.fillColor("#ffffff").font("Helvetica-Bold").fontSize(18).text("Call for Papers", 48, 86);
  doc.font("Helvetica").fontSize(10).fillColor("#FFD2C8").text(
    "3rd Africa Childcare Forum  ·  17–21 May 2027  ·  Kampala, Uganda",
    48,
    108,
    { width: 500 },
  );

  doc.y = 140;
  doc.fillColor(ORANGE).font("Helvetica-Bold").fontSize(11).text("Theme: Financing Africa's Childcare Future");
  doc.moveDown(0.5);
  para(
    doc,
    "The Africa Childcare Forum invites scientific and practitioner abstracts for the 3rd Africa Childcare Forum (ACF Uganda 2027). Building on ACF Kigali 2025, “Strengthening Evidence, Accelerating Action,” and ACF Mombasa 2026, “Uniting for Care: Africa’s Call to the World,” the Kampala Forum aims to mobilise public, private and development financing to institutionalise accessible, affordable, culturally responsive, quality childcare systems across Africa.",
  );
  para(
    doc,
    "Selected abstracts will inform the African Childcare Investment Agenda, feature in the Research, Evidence and Practice Compendium, populate the African Childcare Research and Knowledge Repository, and support the strategic roadmap for an African Childcare Think Tank.",
  );

  heading(doc, "Submit an abstract (click the links)");
  doc.roundedRect(48, doc.y, 499, 92, 8).fillAndStroke("#FFF8F6", RULE);
  const boxY = doc.y + 12;
  doc.y = boxY;
  doc.x = 60;
  linkLine(doc, "Submission form:", SUBMIT, SUBMIT);
  linkLine(doc, "Call for Papers page:", GUIDELINES, GUIDELINES);
  linkLine(doc, "Enquiries:", EMAIL, MAILTO);
  linkLine(doc, "Forum website:", SITE, SITE);
  doc.x = 48;
  doc.y = boxY + 92;
  doc.moveDown(0.3);
  para(
    doc,
    "Click the orange links above in this PDF to open the live form, the guidelines page, or to email the Secretariat. Abstracts must be submitted online by 31 January 2027.",
  );

  heading(doc, "Who can submit?");
  who.forEach((item) => bullet(doc, item));

  heading(doc, "Themes and sub-themes");
  para(
    doc,
    "Abstracts should address at least one primary theme. Submitters may also indicate a secondary theme. The Programme Committee may review abstracts from relevant themes and sub-themes not listed here.",
  );
  themes.forEach(([title, text], index) => {
    if (doc.y > doc.page.height - 110) doc.addPage();
    doc.fillColor(GREEN).font("Helvetica-Bold").fontSize(10.5).text(`${index + 1}. ${title}`);
    doc.fillColor(MUTED).font("Helvetica").fontSize(9.5).text(text, { lineGap: 1.5 });
    doc.moveDown(0.4);
  });

  heading(doc, "Special focus and cross-cutting themes");
  doc.fillColor(GREEN).font("Helvetica-Bold").fontSize(10.5).text("Two-generational strategy for adolescent and young parents");
  para(
    doc,
    "Integrated childcare solutions linked with secondary education re-entry, TVET skills, livelihoods, maternal health, and positive parenting for both young mothers and young fathers, preventing unequal care burdens and fostering male responsibility.",
  );
  doc.fillColor(GREEN).font("Helvetica-Bold").fontSize(10.5).text("Indigenous and community care systems");
  para(
    doc,
    "Evidence and models on strengthening, recognising, and sustainably financing African indigenous, community-led, and kin-based childcare practices within national policy frameworks.",
  );

  heading(doc, "Submission types");
  types.forEach(([title, text]) => {
    if (doc.y > doc.page.height - 90) doc.addPage();
    doc.fillColor(GREEN).font("Helvetica-Bold").fontSize(10.5).text(title);
    doc.fillColor(MUTED).font("Helvetica").fontSize(9.5).text(text, { lineGap: 1.5 });
    doc.moveDown(0.35);
  });

  heading(doc, "Abstract requirements");
  para(
    doc,
    "Abstracts may be submitted in English or French and must not exceed 300 words. Each abstract must include:",
  );
  requirements.forEach((item, i) => bullet(doc, item, i + 1));
  para(
    doc,
    "Submissions addressing young parents (mothers and fathers), male care engagement, or indigenous care models should highlight these in the keywords or title. Each author may submit up to two abstracts as presenting author.",
  );

  heading(doc, "Selection criteria");
  para(doc, "Submissions will be evaluated by an international peer-review committee.");
  criteria.forEach(([title, text]) => {
    if (doc.y > doc.page.height - 80) doc.addPage();
    doc.fillColor(GREEN).font("Helvetica-Bold").fontSize(10.5).text(title);
    doc.fillColor(MUTED).font("Helvetica").fontSize(9.5).text(text);
    doc.moveDown(0.3);
  });

  heading(doc, "Key dates");
  dates.forEach(([milestone, date]) => {
    if (doc.y > doc.page.height - 70) doc.addPage();
    const y = doc.y;
    doc.font("Helvetica").fontSize(10).fillColor(TEXT).text(milestone, 48, y, { width: 270 });
    doc.font("Helvetica-Bold").text(date, 328, y, { width: 219 });
    doc.y = y + 16;
  });

  heading(doc, "Contact and related links");
  para(doc, "Quote these addresses in correspondence. Each line below is a live hyperlink.");
  linkLine(doc, "Submit an abstract:", SUBMIT, SUBMIT);
  linkLine(doc, "Read the Call for Papers:", GUIDELINES, GUIDELINES);
  linkLine(doc, "Secretariat email:", EMAIL, MAILTO);
  linkLine(doc, "Register for the Forum:", `${SITE}/event-register`, `${SITE}/event-register`);
  linkLine(doc, "Session proposals (separate call):", PROPOSALS, PROPOSALS);

  doc.moveDown(0.6);
  doc.font("Helvetica-Oblique").fontSize(9).fillColor(MUTED).text(
    "Hosted by the Government of Uganda. Collaborative Action for Childcare (CAC), Uthabiti Africa Advisory Services, is the host convenor.",
  );

  footer(doc);
  doc.end();

  await new Promise((resolve, reject) => {
    stream.on("finish", resolve);
    stream.on("error", reject);
  });

  const bytes = fs.statSync(OUT).size;
  console.log(`Wrote ${OUT} (${bytes} bytes)`);
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
