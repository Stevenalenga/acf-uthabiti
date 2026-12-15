import { PageHero, PageSection, PrimaryLink, SecondaryLink } from "@/components/site/PageShell";
import { CFP_EVENT } from "@/lib/cfpConstants";

const who = [
  "Academic researchers, universities, and policy think tanks.",
  "Childcare providers, micro-entrepreneurs, and social enterprises.",
  "Governments and inter-ministerial delegations (Finance, Gender, Education, Health, Labour).",
  "Financial institutions, impact investors, commercial lenders, and philanthropies.",
  "Corporate employers, business associations, and trade unions.",
  "Development partners, civil society, and women’s and youth rights organisations.",
  "Health, nutrition, early childhood development, and disability inclusion advocates.",
];

const themes = [
  ["Sustainable Public Budgeting and Fiscal Policy", "Domestic tax allocations; integrating childcare into national development plans, MTEFs, and budget lines (education, labour, health, social protection); targeted public subsidies and voucher mechanisms; blended public-development finance; joint inter-ministerial budgeting and fiscal strategies for resource-constrained settings."],
  ["Childcare as Economic Infrastructure and Male Engagement", "Macroeconomic productivity drag of inadequate care; female labour force participation; employer-supported and corporate care models; informal sector market and smallholder care; men and fathers as childcare champions, fatherhood clubs, shared household caregiving, and male engagement in childcare financing."],
  ["Financing Childcare Enterprises and Provider Scalability", "Credit lines, low-interest micro-loans, and catalytic debt or grant capital for micro-providers; investment financing for women-led care businesses; enterprise incubator support and financial management training; social enterprise, social franchise, and public-private partnership delivery models."],
  ["Financing Access, Equity and Inclusion", "Sliding-scale fee subsidies and voucher top-ups; community-based, kin-based, and mobile care units for low-income and rural households; targeted funding for disability-inclusive childcare; care models for refugee, displaced, and humanitarian-affected populations."],
  ["Workforce Professionalization and Decent Work", "Caregiver training, accredited certification, and Recognition of Prior Learning; career progression pathways; minimum wage standards, occupational safety, and social security coverage; partnerships with TVET institutions, universities, and trade unions."],
  ["Health, Nutrition and Human Capital Synergies", "Integrated early childhood development (0–47 months, first 1,000 days); nutrition-sensitive childcare feeding programmes using local produce; linkages with routine immunizations and developmental delay screening; maternal and caregiver mental health; cost-benefit evidence of integrated health-care delivery."],
  ["Quality Assurance, Safeguarding and System Standards", "Streamlined facility licensing and registration frameworks; child protection guidelines and mandatory background screening; physical facility standards, clean water, and sanitation; digital data platforms for tracking enrollment, quality, and child health outcomes."],
  ["Academic Evidence, Innovative Financing and Deal Pipelines", "Academic research on innovative and public-private hybrid financing models; economic return and fiscal multiplier modeling; comparative cost-effectiveness across delivery models; structuring bankable deal prospectuses and enterprise investment pipelines."],
];

const types = [
  ["Research Paper (Oral)", "Original academic research, empirical study, or economic evaluation, especially on hybrid or blended financing, labour dynamics, or early development."],
  ["Practice and Case Study (Oral)", "Field implementation experiences, innovative financing mechanisms, and operational lessons from micro-providers, governments, or impact investors."],
  ["Poster Presentation", "Visual synthesis of research findings, innovative enterprise models, or community interventions."],
  ["Panel / Pre-Organised Session", "A thematic panel proposal of 3 to 4 coordinated presentations on a specific theme or policy debate."],
  ["Investment Showcase", "A pitch for an investment-ready childcare enterprise, pipeline project, or financial instrument seeking debt, equity, or catalytic grant capital."],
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

export default function CallForPapersPage() {
  return (
    <main>
      <PageHero
        kicker="3rd Africa Childcare Forum · ACF Uganda 2027"
        title="Call for Papers"
        lede="17–21 May 2027, Kampala, Uganda. Scientific and practitioner abstracts for Financing Africa’s Childcare Future."
      >
        <PrimaryLink href="/call-for-papers/submit">Submit an abstract</PrimaryLink>
        <SecondaryLink href={CFP_EVENT.abstractPdfPath} onDark download>
          Download Call for Papers (PDF)
        </SecondaryLink>
        <SecondaryLink href="/call-for-session-proposals" onDark>
          Session proposals
        </SecondaryLink>
      </PageHero>

      <PageSection>
        <div className="max-w-3xl space-y-4 text-lg leading-relaxed text-gray-700">
          <p>
            The Africa Childcare Forum invites scientific and practitioner abstracts for the 3rd Africa Childcare Forum (ACF Uganda 2027).
          </p>
          <p>
            Building on ACF Kigali 2025, “Strengthening Evidence, Accelerating Action,” and ACF Mombasa 2026, “Uniting for Care: Africa’s Call to the World,” the Kampala Forum aims to mobilise public, private and development financing to institutionalise accessible, affordable, culturally responsive, quality childcare systems across Africa as a social and economic pillar.
          </p>
          <p>
            Selected abstracts will directly inform the African Childcare Investment Agenda, including the allocation of key highlight sessions. Selected papers will also feature in the Research, Evidence and Practice Compendium, populate the African Childcare Research and Knowledge Repository, and support the strategic roadmap for an African Childcare Think Tank.
          </p>
        </div>
      </PageSection>

      <PageSection title="Who can submit?" alt>
        <ul className="max-w-3xl list-disc space-y-2 pl-5 text-lg text-gray-700">
          {who.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </PageSection>

      <PageSection title="Themes and sub-themes" intro="Abstracts should address at least one primary theme. Submitters may also indicate a secondary theme. The Programme Committee may review abstracts from relevant themes and sub-themes not listed here.">
        <div className="space-y-4">
          {themes.map(([title, text], index) => (
            <article key={title} id={`theme-${index + 1}`} className="rounded-2xl border border-[#FFE3DF] p-5">
              <h3 className="font-bold text-gray-900">{index + 1}. {title}</h3>
              <p className="mt-2 text-gray-700">{text}</p>
            </article>
          ))}
        </div>
      </PageSection>

      <PageSection title="Special focus and cross-cutting themes" alt>
        <div className="grid gap-4 md:grid-cols-2">
          <article className="rounded-2xl bg-white p-5 shadow-sm">
            <h3 className="font-bold text-gray-900">Two-generational strategy for adolescent and young parents</h3>
            <p className="mt-2 text-gray-700">
              Integrated childcare solutions linked with secondary education re-entry, TVET skills, livelihoods, maternal health, and positive parenting for both young mothers and young fathers, preventing unequal care burdens and fostering male responsibility.
            </p>
          </article>
          <article className="rounded-2xl bg-white p-5 shadow-sm">
            <h3 className="font-bold text-gray-900">Indigenous and community care systems</h3>
            <p className="mt-2 text-gray-700">
              Evidence and models on strengthening, recognising, and sustainably financing African indigenous, community-led, and kin-based childcare practices within national policy frameworks.
            </p>
          </article>
        </div>
      </PageSection>

      <PageSection title="Submission types">
        <div className="grid gap-4 md:grid-cols-2">
          {types.map(([title, text]) => (
            <article key={title} className="rounded-2xl border border-[#FFE3DF] p-5">
              <h3 className="font-bold text-gray-900">{title}</h3>
              <p className="mt-2 text-gray-700">{text}</p>
            </article>
          ))}
        </div>
      </PageSection>

      <PageSection title="Abstract requirements" alt>
        <div className="max-w-3xl space-y-4 text-lg text-gray-700">
          <p>Abstracts may be submitted in English or French and must not exceed 300 words. Each abstract must include:</p>
          <ol className="list-decimal space-y-2 pl-5">
            {requirements.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ol>
          <p>
            Submissions addressing young parents (mothers and fathers), male care engagement, or indigenous care models should highlight these in the keywords or title. Each author may submit up to two abstracts as presenting author.
          </p>
        </div>
      </PageSection>

      <PageSection title="Selection criteria" intro="Submissions will be evaluated by an international peer-review committee.">
        <div className="grid gap-4 md:grid-cols-2">
          {criteria.map(([title, text]) => (
            <article key={title} className="rounded-2xl border border-[#FFE3DF] p-5">
              <h3 className="font-bold text-gray-900">{title}</h3>
              <p className="mt-2 text-gray-700">{text}</p>
            </article>
          ))}
        </div>
      </PageSection>

      <PageSection title="Key dates and contact" alt>
        <div className="overflow-x-auto">
          <table className="w-full max-w-2xl text-left">
            <thead>
              <tr className="border-b border-gray-200">
                <th className="py-3 pr-4 font-semibold text-gray-900">Milestone</th>
                <th className="py-3 font-semibold text-gray-900">Date</th>
              </tr>
            </thead>
            <tbody>
              {dates.map(([milestone, date]) => (
                <tr key={milestone} className="border-b border-gray-100">
                  <td className="py-3 pr-4 text-gray-800">{milestone}</td>
                  <td className="py-3 font-medium text-gray-900">{date}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="mt-6 max-w-3xl space-y-4">
          <div className="space-y-2 text-lg text-gray-700">
            <p>
              Submit online by 31 January 2027:{" "}
              <a href={CFP_EVENT.abstractSubmitUrl} className="font-semibold text-[#E5553C] hover:underline break-all">
                {CFP_EVENT.abstractSubmitUrl}
              </a>
            </p>
            <p>
              Enquiries:{" "}
              <a href={`mailto:${CFP_EVENT.supportEmail}`} className="font-semibold text-[#E5553C] hover:underline">
                {CFP_EVENT.supportEmail}
              </a>
            </p>
            <p>
              Download this Call:{" "}
              <a href={CFP_EVENT.abstractPdfPath} className="font-semibold text-[#E5553C] hover:underline" download>
                ACF Uganda 2027 Call for Papers (PDF)
              </a>
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <PrimaryLink href="/call-for-papers/submit">Submit an abstract</PrimaryLink>
            <SecondaryLink href={CFP_EVENT.abstractPdfPath} download>
              Download PDF
            </SecondaryLink>
            <SecondaryLink href="/call-for-session-proposals/submit">Submit a session proposal</SecondaryLink>
          </div>
        </div>
      </PageSection>
    </main>
  );
}
