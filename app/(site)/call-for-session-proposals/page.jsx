import { PageHero, PageSection, PrimaryLink, SecondaryLink } from "@/components/site/PageShell";
import { CFP_EVENT, CFP_THEME_GROUPS } from "@/lib/cfpConstants";

const formats = [
  ["Plenary", "A high-visibility slot in the main programme (subject to committee allocation)."],
  ["Partner-Led Session", "Sessions designed and run by partners and agencies to advance their own priorities, launch initiatives, present evidence or convene investors and policymakers."],
  ["Capacity Building Session", "Practical, skills-focused workshops, trainings and clinics that build participants’ ability to finance, deliver and govern childcare."],
];

const specs = [
  ["Duration", "90 to 120 minutes per session"],
  ["Timing", "During the Forum (17–21 May 2027), or as a pre-event or post-event session"],
  ["Proposal fee", "USD 2,500 per session proposal"],
  ["Fee terms", "What the fee covers, payment deadline and refund policy: to be confirmed"],
];

const requirements = [
  "Session title, format (plenary, partner-led or capacity building) and preferred duration (90 to 120 minutes).",
  "Primary theme and sub-theme, with a clear link to financing.",
  "Lead organisation, co-organisers and a contact person.",
  "Proposed speakers, facilitators and moderators, with confirmation status and gender, regional and sector balance.",
  "Session summary of 80 to 300 words: objectives, rationale and link to financing childcare.",
  "Session design: structure, methods, and how participants will engage.",
  "Expected outcomes, such as commitments, partnerships, tools or pipeline opportunities.",
  "For capacity building sessions: target audience, learning objectives and materials.",
  "Preferred timing, including any pre-event or post-event request.",
  "Confirmation of the USD 2,500 proposal fee (payment details to be confirmed).",
];

const criteria = [
  ["Relevance", "Fit with the Forum theme and a clear link to financing."],
  ["Contribution to outcomes", "Potential to advance the Investment Agenda, partnerships, commitments or the investment pipeline."],
  ["Design quality", "A clear structure, interactive methods and effective use of time."],
  ["Speakers and partnerships", "Credible, diverse line-up with balance across gender, region and sector, including African voices and practitioners."],
  ["Inclusion", "Attention to equity, adolescent and young mothers, disability, and indigenous and community care systems."],
  ["Programme balance", "Coverage of themes, formats and audiences across the Forum."],
];

const dates = [
  ["Call for session proposals opens", "15 December 2026"],
  ["Proposal and fee deadline", "28 February 2027"],
  ["Notification of outcomes", "30 March 2027"],
  ["Final session details and speakers due", "15 April 2027"],
  ["3rd Africa Childcare Forum", "17–21 May 2027, Kampala, Uganda"],
];

export const metadata = {
  title: "Call for Session Proposals | Africa Childcare Forum Uganda 2027",
  description:
    "Submit a partner-led, plenary or capacity-building session proposal for the 3rd Africa Childcare Forum, Kampala, 17–21 May 2027.",
};

export default function CallForSessionProposalsPage() {
  return (
    <main>
      <PageHero
        kicker="3rd Africa Childcare Forum · ACF Uganda 2027"
        title="Call for Session Proposals"
        lede={`${CFP_EVENT.theme}. ${CFP_EVENT.dates}, ${CFP_EVENT.venue}. Partner-led, plenary and capacity-building sessions.`}
      >
        <PrimaryLink href="/call-for-session-proposals/submit">Submit a session proposal</PrimaryLink>
        <SecondaryLink href="/call-for-papers" onDark>
          Call for Papers
        </SecondaryLink>
      </PageHero>

      <PageSection>
        <div className="max-w-3xl space-y-4 text-lg leading-relaxed text-gray-700">
          <p>
            The Steering Committee invites session proposals. Sessions are where governments, investors, employers, providers, researchers and development partners will shape the African Childcare Investment Agenda together.
          </p>
          <p>
            Sessions can be hosted by governments to support national action plans, or by organisations wishing to share research and seek input into their strategies. Joint proposals from several organisations are encouraged.
          </p>
        </div>
      </PageSection>

      <PageSection title="Session formats" alt>
        <div className="grid gap-4 md:grid-cols-3">
          {formats.map(([title, text]) => (
            <article key={title} className="rounded-2xl bg-white p-5 shadow-sm">
              <h3 className="font-bold text-gray-900">{title}</h3>
              <p className="mt-2 text-gray-700">{text}</p>
            </article>
          ))}
        </div>
      </PageSection>

      <PageSection title="Specifications, timing and fee">
        <div className="overflow-x-auto">
          <table className="w-full max-w-2xl text-left">
            <thead>
              <tr className="border-b border-gray-200">
                <th className="py-3 pr-4 font-semibold text-gray-900">Item</th>
                <th className="py-3 font-semibold text-gray-900">Detail</th>
              </tr>
            </thead>
            <tbody>
              {specs.map(([item, detail]) => (
                <tr key={item} className="border-b border-gray-100">
                  <td className="py-3 pr-4 font-medium text-gray-900">{item}</td>
                  <td className="py-3 text-gray-700">{detail}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="mt-4 max-w-3xl text-gray-600">
          Organisers will confirm the final slot, room and duration of each accepted session.
        </p>
      </PageSection>

      <PageSection
        title="Themes and sub-themes"
        alt
        intro="Sessions should address at least one theme and show a clear link to financing."
      >
        <div className="space-y-4">
          {CFP_THEME_GROUPS.map((group, index) => (
            <article key={group.title} className="rounded-2xl bg-white p-5 shadow-sm">
              <h3 className="font-bold text-gray-900">
                {index + 1}. {group.title}
              </h3>
              <p className="mt-2 text-gray-700">{group.subThemes.join("; ")}</p>
            </article>
          ))}
        </div>
      </PageSection>

      <PageSection title="Proposal requirements">
        <ol className="max-w-3xl list-decimal space-y-2 pl-5 text-lg text-gray-700">
          {requirements.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ol>
        <p className="mt-4 max-w-3xl text-gray-700">
          Proposals may be submitted in English or French.
        </p>
      </PageSection>

      <PageSection title="Selection criteria" alt intro="The committee may suggest merging similar proposals or adjusting a format, duration or slot.">
        <div className="grid gap-4 md:grid-cols-2">
          {criteria.map(([title, text]) => (
            <article key={title} className="rounded-2xl bg-white p-5 shadow-sm">
              <h3 className="font-bold text-gray-900">{title}</h3>
              <p className="mt-2 text-gray-700">{text}</p>
            </article>
          ))}
        </div>
      </PageSection>

      <PageSection title="Key dates and contact">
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
          <p className="text-lg text-gray-700">
            Submit online by 28 February 2027. Payment details are to be confirmed. Enquiries:{" "}
            <a href={`mailto:${CFP_EVENT.supportEmail}`} className="font-semibold text-[#E5553C] hover:underline">
              {CFP_EVENT.supportEmail}
            </a>
            .
          </p>
          <div className="flex flex-wrap gap-3">
            <PrimaryLink href="/call-for-session-proposals/submit">Submit a session proposal</PrimaryLink>
            <SecondaryLink href="/call-for-papers/submit">Submit an abstract</SecondaryLink>
          </div>
        </div>
      </PageSection>
    </main>
  );
}
