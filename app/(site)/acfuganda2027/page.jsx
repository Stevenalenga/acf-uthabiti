import { PageHero, PageSection, Prose, PrimaryLink, SecondaryLink } from "@/components/site/PageShell";

const objectives = [
  ["Strengthen the investment case", "Build shared consensus among governments, financial institutions, employers and philanthropies on the measurable social and economic returns of childcare."],
  ["Develop investment-ready pipelines", "Support participating countries in identifying financing gaps, prioritising opportunities and structuring investable care enterprises and system initiatives."],
  ["Mobilise blended capital and partnerships", "Facilitate cross-sector investment partnerships involving governments, financial institutions, employers, impact investors and development funds."],
  ["Advance evidence, research and learning", "Share academic research and operational evidence on blended and hybrid public-private financing models to inform national policy decisions."],
  ["Launch the African Childcare Investment Agenda", "Establish an actionable continental framework detailing investment priorities, commitment mechanisms and accountability targets."],
  ["Strengthen inter-ministerial coordination", "Promote government-led coordination models that align finance, gender, labour, health and education ministries under clear national leadership."],
];

export default function ACFUganda2027Page() {
  return (
    <main>
      <PageHero
        kicker="#ACFUganda2027"
        title="The 3rd Africa Childcare Forum"
        lede="Financing Africa’s Childcare Future. 17–21 May 2027, Kampala, Uganda."
      >
        <PrimaryLink href="/event-register">Register for the Forum</PrimaryLink>
        <SecondaryLink href="/call-for-papers/submit" onDark>Submit an Abstract</SecondaryLink>
        <SecondaryLink href="/call-for-session-proposals/submit" onDark>Submit a Session Proposal</SecondaryLink>
        <SecondaryLink href="/partners" onDark>Partner with ACF Uganda 2027</SecondaryLink>
      </PageHero>

      <PageSection>
        <Prose>
          <p>
            The 3rd Africa Childcare Forum will bring together governments, development partners, financial institutions, investors, employers, childcare providers, researchers, practitioners, philanthropic organisations, civil society actors and regional institutions.
          </p>
          <p>
            Under the theme Financing Africa’s Childcare Future, the Forum will focus on positioning childcare as a strategic social and economic investment priority and mobilising the financing, partnerships and institutional arrangements required to strengthen childcare systems across Africa.
          </p>
        </Prose>
      </PageSection>

      <PageSection title="Why this Forum, why now?" alt>
        <Prose>
          <p>
            African countries are experiencing rapid urbanisation, demographic growth, increasing female labour force participation and changing family structures. These developments are increasing demand for accessible and quality childcare. Yet severe under-financing continues to constrain the development and expansion of childcare systems.
          </p>
          <p>
            Families need reliable and affordable childcare. Providers need capital, infrastructure, business support and stronger quality assurance. Care workers need recognised skills, improved working conditions and professional development opportunities. Governments need financing approaches, policy coordination and reliable evidence to support sustainable systems.
          </p>
          <p>
            The Kampala Forum will bring these connected priorities together through a focused continental conversation on investment, financing and institutionalisation.
          </p>
        </Prose>
      </PageSection>

      <PageSection title="The strategic goal">
        <p className="max-w-3xl text-lg text-gray-700">
          To mobilise public, private and development financing to institutionalise accessible, affordable, culturally responsive and high-quality childcare systems across Africa as an enduring social and economic pillar.
        </p>
      </PageSection>

      <PageSection title="Six objectives for continental action" alt>
        <ol className="grid gap-4 md:grid-cols-2">
          {objectives.map(([title, text], index) => (
            <li key={title} className="rounded-2xl bg-white p-5 shadow-sm">
              <p className="text-sm font-bold text-[#E5553C]">{index + 1}</p>
              <h3 className="mt-1 font-bold text-gray-900">{title}</h3>
              <p className="mt-2 text-gray-700">{text}</p>
            </li>
          ))}
        </ol>
      </PageSection>

      <PageSection title="Expected high-level outcomes">
        <ul className="max-w-3xl list-disc space-y-2 pl-5 text-lg text-gray-700">
          <li>Adoption of a unified continental framework for financing national childcare systems.</li>
          <li>Establishment of a curated, bankable portfolio of investment opportunities across African sub-regions.</li>
          <li>Mobilisation of concrete financial, policy and technical commitments from public and private stakeholders.</li>
        </ul>
      </PageSection>

      <PageSection title="Forum information" alt>
        <dl className="grid max-w-3xl gap-3 text-lg text-gray-800 sm:grid-cols-2">
          {[
            ["Event", "3rd Africa Childcare Forum (ACF Uganda 2027)"],
            ["Dates", "17–21 May 2027"],
            ["Location", "Kampala, Uganda"],
            ["Theme", "Financing Africa’s Childcare Future"],
            ["Host government", "Government of Uganda"],
            ["Host convenor", "Collaborative Action for Childcare (CAC), Uthabiti Africa Advisory Services"],
          ].map(([label, value]) => (
            <div key={label} className="rounded-xl bg-white p-4">
              <dt className="text-sm font-semibold text-gray-500">{label}</dt>
              <dd className="mt-1 font-medium">{value}</dd>
            </div>
          ))}
        </dl>
        <div className="mt-6 flex flex-wrap gap-3">
          <PrimaryLink href="/pillars">Explore the investment pillars</PrimaryLink>
          <SecondaryLink href="/investment-agenda">Investment agenda</SecondaryLink>
        </div>
      </PageSection>
    </main>
  );
}
