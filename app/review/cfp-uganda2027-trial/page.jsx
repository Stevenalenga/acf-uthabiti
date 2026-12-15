import { CFP_EVENT, CFP_THEME_GROUPS } from "@/lib/cfpConstants";
import CfpTrialForm from "./CfpTrialForm";

const logos = [
  {
    src: "/uganda2027/uganda.png",
    alt: "Republic of Uganda",
    className: "h-16 w-16 object-contain sm:h-20 sm:w-20",
  },
  {
    src: "/uganda2027/acf-uganda-logo-color.jpeg",
    alt: "Africa Childcare Forum Uganda 2027",
    className: "h-16 w-auto max-w-[220px] object-contain sm:h-20 sm:max-w-[280px]",
  },
  {
    src: "/images/cac-logos.webp",
    alt: "Collaborative Action for Childcare",
    className: "h-12 w-auto max-w-[240px] object-contain sm:h-16 sm:max-w-[280px]",
  },
];

function LogoRow({ compact = false }) {
  return (
    <div
      className={`flex flex-wrap items-center justify-center gap-6 ${compact ? "sm:gap-8" : "sm:gap-10"}`}
    >
      {logos.map((logo) => (
        <img key={logo.src} src={logo.src} alt={logo.alt} className={logo.className} />
      ))}
    </div>
  );
}

function Table({ headers, rows }) {
  return (
    <div className="mt-4 overflow-x-auto rounded-xl border border-[#FFE3DF]">
      <table className="min-w-full text-left text-sm">
        <thead className="bg-[#FFF1ED] text-gray-900">
          <tr>
            {headers.map((header) => (
              <th key={header} className="px-4 py-3 font-semibold">
                {header}
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="divide-y divide-[#FFE3DF] bg-white">
          {rows.map((row) => (
            <tr key={row[0]}>
              {row.map((cell) => (
                <td key={cell} className="align-top px-4 py-3 text-gray-700">
                  {cell}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default function CfpTrialPage() {
  return (
    <main className="min-h-screen bg-[#FFF8F6] text-gray-900">
      <div className="bg-[#E5553C] px-4 py-2 text-center text-xs font-medium text-white">
        Internal trial — not linked from the public website. Do not share widely until the call is launched.
      </div>

      <div className="border-b border-[#FFE3DF] bg-white px-4 py-5">
        <LogoRow />
      </div>

      <header
        className="relative overflow-hidden text-white"
        style={{
          backgroundImage:
            "linear-gradient(135deg, rgba(14,60,28,0.94), rgba(11,39,22,0.88), rgba(229,85,60,0.72)), url('/uganda2027/uganda.png')",
          backgroundSize: "cover, 280px 280px",
          backgroundPosition: "center, right 8% center",
          backgroundRepeat: "no-repeat, no-repeat",
        }}
      >
        <div className="relative mx-auto max-w-5xl px-4 py-8 sm:py-10">
          <p className="text-sm font-bold tracking-[0.18em] text-[#FFD2C8]">
            #ACFUganda2027
          </p>
          <h1 className="mt-2 text-3xl font-extrabold leading-tight sm:text-4xl">
            Call for Session Proposals
            <span className="block text-[#FFB4A6]">3rd Africa Childcare Forum</span>
          </h1>
          <p className="mt-3 max-w-3xl text-base font-semibold sm:text-lg">
            Theme: {CFP_EVENT.theme}
          </p>
          <p className="mt-2 text-sm text-white/90">
            {CFP_EVENT.dates} · {CFP_EVENT.venue}
          </p>
        </div>
      </header>

      <div className="mx-auto max-w-5xl space-y-8 px-4 py-10">
        <section className="rounded-2xl border border-[#FFE3DF] bg-white p-6">
          <h2 className="text-xl font-semibold">1. About the Call</h2>
          <div className="mt-3 space-y-3 text-sm leading-relaxed text-gray-700">
            <p>
              The Steering Committee for the 3rd Africa Childcare Forum (ACF Uganda 2027) invites session proposals. The Forum will mobilise public, private and development finance for accessible, affordable, quality and inclusive childcare across Africa. Sessions are where governments, investors, employers, providers, researchers and development partners will shape the African Childcare Investment Agenda together.
            </p>
            <p>
              Sessions can be hosted by governments to support the development or refinement of national action plans, or by organisations wishing to share research findings and seek input into their national strategies. It is during these sessions that people and organisations connect, and where the first steps of long-term partnerships are developed.
            </p>
            <p>
              Proposals are open to governments, development partners, financial institutions and investors, philanthropies, employers, childcare providers and social enterprises, research institutions, civil society and women&apos;s rights organisations, health, nutrition and early childhood development organisations, and youth and community groups. Joint proposals from several organisations are encouraged.
            </p>
          </div>
        </section>

        <section className="rounded-2xl border border-[#FFE3DF] bg-white p-6">
          <h2 className="text-xl font-semibold">2. Session formats</h2>
          <p className="mt-2 text-sm text-gray-700">
            The Forum programme combines these session types. The submission form also allows a plenary request.
          </p>
          <Table
            headers={["Format", "Purpose", "Suited to"]}
            rows={[
              [
                "Partner-Led Sessions",
                "Sessions designed and run by partners and agencies to advance their own priorities, launch initiatives, present evidence or convene investors and policymakers on a theme.",
                "Governments, development partners, foundations, financial institutions, research institutions, networks and providers",
              ],
              [
                "Capacity Building Sessions",
                "Practical, skills-focused sessions such as workshops, trainings and clinics that build participants' ability to finance, deliver and govern childcare.",
                "Providers and social enterprises, civil servants, workforce institutions, investment and technical experts",
              ],
            ]}
          />
        </section>

        <section className="rounded-2xl border border-[#FFE3DF] bg-white p-6">
          <h2 className="text-xl font-semibold">3. Session specifications, timing and fee</h2>
          <Table
            headers={["Item", "Detail"]}
            rows={[
              ["Duration", "90 to 120 minutes per session"],
              [
                "Timing",
                "Sessions may take place at any point during the Forum (17–21 May 2027), including pre-event and post-event sessions",
              ],
              ["Proposal fee", "USD 2,500 per session proposal"],
              ["Fee terms", "TBC: what the fee covers, payment deadline and refund policy"],
              [
                "Venue and format",
                "Session room and set-up, and in-person or hybrid delivery: TBC",
              ],
            ]}
          />
          <p className="mt-3 text-sm text-gray-600">
            Organisers will confirm the final slot, room and duration of each accepted session.
          </p>
        </section>

        <section className="rounded-2xl border border-[#FFE3DF] bg-white p-6">
          <h2 className="text-xl font-semibold">4. Themes and sub-themes</h2>
          <p className="mt-2 text-sm text-gray-700">
            Sessions should address at least one theme below and show a clear link to financing.
          </p>
          <div className="mt-4 overflow-x-auto rounded-xl border border-[#FFE3DF]">
            <table className="min-w-full text-left text-sm">
              <thead className="bg-[#FFF1ED] text-gray-900">
                <tr>
                  <th className="px-4 py-3 font-semibold">Theme</th>
                  <th className="px-4 py-3 font-semibold">Sub-themes</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#FFE3DF] bg-white">
                {CFP_THEME_GROUPS.map((group, index) => (
                  <tr key={group.title}>
                    <td className="align-top px-4 py-3 font-medium text-gray-900">
                      {index + 1}. {group.title}
                    </td>
                    <td className="px-4 py-3 text-gray-700">{group.subThemes.join("; ")}</td>
                  </tr>
                ))}
                <tr>
                  <td className="align-top px-4 py-3 font-medium text-gray-900">
                    Special focus: Two Generations
                  </td>
                  <td className="px-4 py-3 text-gray-700">
                    Childcare integrated with education, TVET, livelihoods, entrepreneurship, health and social protection for adolescent and young mothers and their children
                  </td>
                </tr>
                <tr>
                  <td className="align-top px-4 py-3 font-medium text-gray-900">
                    Cross-cutting: Indigenous and community care systems
                  </td>
                  <td className="px-4 py-3 text-gray-700">
                    African and global indigenous childcare practices; financing, strengthening and recognising them within formal systems
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>

        <section className="rounded-2xl border border-[#FFE3DF] bg-white p-6">
          <h2 className="text-xl font-semibold">5. Proposal requirements</h2>
          <p className="mt-2 text-sm text-gray-700">
            Proposals must be in English or French and include the items below. Complete them in the submission form.
          </p>
          <ul className="mt-3 list-disc space-y-2 pl-5 text-sm text-gray-700">
            <li>Session title, format (plenary, partner-led or capacity building) and preferred duration (90 to 120 minutes)</li>
            <li>Primary theme and sub-theme</li>
            <li>Lead organisation, co-organisers and a contact person</li>
            <li>Authors: proposed speakers, facilitators and moderators, with confirmation status and gender, regional and sector balance</li>
            <li>Session summary of up to 300 words: objectives, rationale and link to financing childcare</li>
            <li>Session design: structure, methods, and how participants will engage</li>
            <li>Expected outcomes, such as commitments, partnerships, tools or pipeline opportunities</li>
            <li>For capacity building sessions: target audience, learning objectives and materials</li>
            <li>Preferred timing, including any pre-event or post-event request</li>
            <li>Confirmation of the USD 2,500 proposal fee (payment details TBC)</li>
          </ul>
        </section>

        <section className="rounded-2xl border border-[#FFE3DF] bg-white p-6">
          <h2 className="text-xl font-semibold">6. Selection criteria</h2>
          <ul className="mt-3 list-disc space-y-2 pl-5 text-sm text-gray-700">
            <li><strong>Relevance:</strong> fit with the Forum theme and a clear link to financing</li>
            <li><strong>Contribution to outcomes:</strong> potential to advance the Investment Agenda, partnerships, commitments or the investment pipeline</li>
            <li><strong>Design quality:</strong> a clear structure, interactive methods and effective use of time</li>
            <li><strong>Speakers and partnerships:</strong> credible, diverse line-up with balance across gender, region and sector, including African voices and practitioners</li>
            <li><strong>Inclusion:</strong> attention to equity, adolescent and young mothers, disability, and indigenous and community care systems</li>
            <li><strong>Programme balance:</strong> coverage of themes, formats and audiences across the Forum</li>
          </ul>
          <p className="mt-3 text-sm text-gray-600">
            The committee may suggest merging similar proposals or adjusting a format, duration or slot.
          </p>
        </section>

        <section className="rounded-2xl border border-[#FFE3DF] bg-white p-6">
          <h2 className="text-xl font-semibold">7. Key dates and contact</h2>
          <p className="mt-2 text-sm text-gray-600">
            All dates except the Forum itself are placeholders for the organisers to confirm.
          </p>
          <Table
            headers={["Milestone", "Date"]}
            rows={[
              ["Call for session proposals opens", "15 December 2026"],
              ["Proposal and fee deadline", "28 February 2027"],
              ["Notification of outcomes", "30 March 2027"],
              ["Final session details and speakers due", "15 April 2027"],
              [
                "Forum",
                "17–21 May 2027, Kampala, Uganda (pre-Forum activities the day before)",
              ],
            ]}
          />
          <p className="mt-4 text-sm text-gray-700">
            <strong>Submission:</strong> public form at /call-for-session-proposals/submit.
            <br />
            <strong>Payment details:</strong> TBC
            <br />
            <strong>Enquiries:</strong> {CFP_EVENT.supportEmail}
          </p>
        </section>

        <section id="submit" className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm">
          <h2 className="text-xl font-semibold">Submit a session proposal</h2>
          <p className="mt-2 mb-6 text-sm text-gray-600">
            Trial form. Fields follow section 5 of the Call. Theme selection unlocks the matching sub-themes. Add authors for speakers, facilitators and moderators.
          </p>
          <CfpTrialForm />
        </section>
      </div>

      <section className="border-t border-[#e6e0db] bg-[#f9f4f1] py-10">
        <div className="mx-auto max-w-5xl px-4 text-center">
          <p className="mb-5 text-xs font-semibold uppercase tracking-[0.28em] text-gray-500">
            In partnership with
          </p>
          <LogoRow compact />
        </div>
      </section>
    </main>
  );
}
