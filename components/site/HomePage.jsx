import { PageSection, PrimaryLink, SecondaryLink } from "@/components/site/PageShell";

const pillars = [
  ["Public Investment and Sustainable Financing", "Domestic budgets, blended finance, and fiscal incentives that can scale childcare."],
  ["Childcare as Economic Infrastructure", "Workforce productivity, employer-supported care, and women’s economic participation."],
  ["Financing Childcare Enterprises and Service Expansion", "Capital, incubation, and partnerships for childcare businesses."],
  ["Financing Access and Inclusion", "Vouchers, community models, and support for households left out of market care."],
  ["Investing in the Childcare Workforce", "Training, recognition, working conditions, and retention."],
  ["Health, Nutrition, and Human Capital Integration", "Health screening, nutrition, and caregiver wellbeing inside childcare."],
  ["Quality, Safeguarding, and System Strengthening", "Licensing, child protection, and inspection that still allow providers to operate."],
  ["Evidence, Learning, and Investment Mobilization", "Research, bankable proposals, and an African Childcare Investment Agenda."],
];

const outcomes = [
  "Build a stronger investment case for childcare across Africa.",
  "Develop investment-ready childcare enterprises, infrastructure and national initiatives.",
  "Mobilise public, private, blended and development financing.",
  "Strengthen evidence, research and practice-based learning.",
  "Advance the African Childcare Investment Agenda.",
  "Promote government-led, inter-ministerial coordination.",
  "Encourage concrete financial, policy and technical commitments.",
];

const audiences = [
  "African Union organs and Regional Economic Communities.",
  "National governments and relevant ministries.",
  "Development finance institutions and commercial banks.",
  "Bilateral and multilateral development partners.",
  "Impact investors and philanthropic foundations.",
  "Employers, business associations and corporate leaders.",
  "Childcare providers, entrepreneurs and social enterprises.",
  "Universities, researchers and policy think tanks.",
  "Civil society organisations and community networks.",
  "Women’s and youth organisations, fatherhood networks and trade unions.",
  "Health, nutrition, early childhood development and disability inclusion advocates.",
];

const deliverables = [
  "An African Childcare Investment Agenda.",
  "Country Investment Priorities.",
  "A Childcare Investment Pipeline.",
  "A Research, Evidence and Practice Compendium.",
  "An African Childcare Research and Knowledge Repository.",
  "A roadmap for an African Childcare Think Tank.",
  "Partnership and financial commitments.",
];

export default function HomePage() {
  return (
    <main className="bg-white text-gray-900">
      <section
        className="relative flex min-h-[calc(100svh-5.25rem)] items-center overflow-hidden text-white"
        style={{
          backgroundImage:
            "linear-gradient(135deg, rgba(14,60,28,0.94), rgba(11,39,22,0.88), rgba(250,180,74,0.45)), url('/uganda2027/uganda.png')",
          backgroundSize: "cover, 320px 320px",
          backgroundPosition: "center, right 6% center",
          backgroundRepeat: "no-repeat",
        }}
      >
        <div className="relative mx-auto w-full max-w-6xl px-6 py-8">
          <div className="mb-4 flex flex-wrap items-center gap-3">
            <img src="/uganda2027/uganda.png" alt="Uganda government emblem" className="h-14 w-14 rounded-full border border-white/30 bg-white/10 p-1 sm:h-16 sm:w-16" />
            <img src="/uganda2027/acf-uganda-logo-white.png" alt="Africa Childcare Forum Uganda 2027" className="h-12 w-auto max-w-[140px] object-contain sm:h-16" />
            <img src="/images/cac-logos.webp" alt="Collaborative Action for Childcare" className="h-12 w-auto max-w-[170px] rounded-md bg-white px-2 py-1 object-contain sm:h-14" />
          </div>
          <p className="text-sm font-bold tracking-[0.16em] text-[#FFD2C8]">#ACFUganda2027</p>
          <h1 className="mt-2 max-w-4xl text-3xl font-extrabold leading-tight sm:text-5xl">
            Africa Childcare Forum 2027
          </h1>
          <p className="mt-3 max-w-3xl text-xl font-semibold sm:text-2xl">
            Financing Africa’s Childcare Future
          </p>
          <p className="mt-3 max-w-3xl text-sm text-gray-100 sm:text-base">
            Advancing accessible, affordable, culturally responsive and high-quality childcare systems across Africa.
          </p>
          <div className="mt-5 flex flex-wrap items-center gap-3 text-sm sm:text-base">
            <span className="rounded-full border border-white/25 bg-black/20 px-4 py-2 font-semibold">
              17–21 May 2027
            </span>
            <span className="rounded-full border border-white/25 bg-black/20 px-4 py-2">
              Kampala, Uganda
            </span>
            <PrimaryLink href="/event-register">Participate in the Forum</PrimaryLink>
            <SecondaryLink href="/acfuganda2027" onDark>Explore ACF Uganda 2027</SecondaryLink>
            <SecondaryLink href="/call-for-papers/submit" onDark>Submit an Abstract</SecondaryLink>
            <SecondaryLink href="/call-for-session-proposals/submit" onDark>Submit a Session Proposal</SecondaryLink>
          </div>
          <p className="mt-4 max-w-3xl text-sm text-gray-200">
            3rd Africa Childcare Forum · Theme: Financing Africa’s Childcare Future
          </p>
        </div>
      </section>

      <PageSection title="Why the Africa Childcare Forum?">
        <div className="max-w-3xl space-y-4 text-lg leading-relaxed text-gray-700">
          <p>
            Childcare is essential social and economic infrastructure. It enables children to receive nurturing care, supports parents and caregivers, strengthens women’s participation in economic life, creates employment and enterprise opportunities, and contributes to national productivity.
          </p>
          <p>
            Across Africa, demand for accessible and quality childcare is increasing. Yet childcare remains severely under-financed. Families face limited access to reliable services, while childcare providers operate with constrained resources, limited access to capital, inadequate infrastructure and weak quality assurance systems.
          </p>
          <p>
            The Africa Childcare Forum provides a continental space to bring these challenges into policy, financing and investment conversations—and to mobilise practical action.
          </p>
        </div>
      </PageSection>

      <PageSection title="Our continental ambition" alt>
        <p className="max-w-3xl text-lg leading-relaxed text-gray-700">
          To mobilise public, private and development financing to institutionalise accessible, affordable, culturally responsive and high-quality childcare systems across Africa as an enduring social and economic pillar.
        </p>
      </PageSection>

      <PageSection title="The 2027 Forum">
        <div className="max-w-3xl space-y-4 text-lg leading-relaxed text-gray-700">
          <p>
            The 3rd Africa Childcare Forum will convene stakeholders in Kampala, Uganda, under the theme Financing Africa’s Childcare Future.
          </p>
          <p>
            The Forum will focus on building the investment case for childcare, developing investment-ready opportunities, mobilising blended capital and partnerships, strengthening evidence and learning, and advancing a unified African Childcare Investment Agenda.
          </p>
          <p className="font-semibold text-gray-900">17–21 May 2027 · Kampala, Uganda</p>
          <PrimaryLink href="/acfuganda2027">Discover the 2027 Forum</PrimaryLink>
        </div>
      </PageSection>

      <PageSection title="Eight priority investment pillars" alt intro="The Forum will organise its investment and policy discussions around eight priority pillars.">
        <div className="grid gap-4 sm:grid-cols-2">
          {pillars.map(([title, text], index) => (
            <a key={title} href={`/pillars#pillar-${index + 1}`} className="rounded-2xl border border-[#FFE3DF] bg-white p-5 shadow-sm transition hover:border-[#E5553C]">
              <p className="text-sm font-bold text-[#E5553C]">{String.fromCharCode(97 + index)})</p>
              <h3 className="mt-1 font-bold text-gray-900">{title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-gray-600">{text}</p>
            </a>
          ))}
        </div>
        <div className="mt-6">
          <PrimaryLink href="/pillars">Explore the Eight Investment Pillars</PrimaryLink>
        </div>
      </PageSection>

      <PageSection title="What the Forum seeks to achieve">
        <ul className="max-w-3xl list-disc space-y-2 pl-5 text-lg text-gray-700">
          {outcomes.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </PageSection>

      <PageSection title="Who should participate?" alt>
        <ul className="max-w-3xl list-disc space-y-2 pl-5 text-lg text-gray-700">
          {audiences.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </PageSection>

      <PageSection title="From dialogue to investment and action" intro="The Africa Childcare Forum is designed to move beyond discussion. Its ambition is to connect evidence, policy, financing and implementation through practical continental and country-level deliverables.">
        <p className="mb-4 text-lg text-gray-700">The 2027 Forum will advance work towards:</p>
        <ul className="max-w-3xl list-disc space-y-2 pl-5 text-lg text-gray-700">
          {deliverables.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </PageSection>

      <PageSection title="Join the conversation" alt>
        <div className="max-w-3xl space-y-4 text-lg leading-relaxed text-gray-700">
          <p>Africa’s childcare future requires leadership and investment across sectors.</p>
          <p>
            Be part of the continental effort to build childcare systems that work for children, families, communities, economies and the people who provide care.
          </p>
          <div className="flex flex-wrap gap-3 pt-2">
            <PrimaryLink href="/participate">Participate in ACF Uganda 2027</PrimaryLink>
            <SecondaryLink href="/partners">Partner with the Forum</SecondaryLink>
          </div>
        </div>
      </PageSection>
    </main>
  );
}
