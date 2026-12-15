import { PageHero, PageSection, Prose, PrimaryLink } from "@/components/site/PageShell";

const actions = [
  ["Convene", "Bring together continental, national and local stakeholders to build shared understanding, strengthen relationships and advance collective action on childcare."],
  ["Influence policy and systems", "Promote childcare as a strategic social and economic investment priority and encourage government-led coordination across relevant ministries and institutions."],
  ["Strengthen the investment case", "Build consensus on the measurable social and economic returns of investing in childcare."],
  ["Mobilise financing", "Facilitate engagement among governments, financial institutions, development partners, employers, investors and philanthropic organisations."],
  ["Advance evidence and learning", "Create opportunities to share research, operational evidence, implementation lessons and financing models."],
  ["Support practical action", "Promote investment priorities, bankable opportunities, partnership commitments and accountability mechanisms that can support childcare system development."],
];

const principles = [
  ["Equity and inclusion", "Prioritising communities facing the greatest socio-economic barriers to accessing quality childcare."],
  ["Gender equality and shared responsibility", "Promoting women’s economic rights while encouraging men’s active participation in caregiving."],
  ["Child protection first", "Ensuring that childcare investments prioritise children’s health, safety, protection and developmental wellbeing."],
  ["Country ownership and inter-ministerial leadership", "Supporting government-led coordination models that reflect national priorities and legislative frameworks."],
  ["Evidence-driven action", "Grounding policy decisions and financing structures in research, empirical evidence and real-world evaluation."],
  ["Accountability and sustainability", "Promoting transparent performance measures and financing mechanisms that can endure beyond initial funding cycles."],
];

export default function AboutPage() {
  return (
    <main>
      <PageHero
        kicker="About the Africa Childcare Forum"
        title="A continental platform for childcare"
        lede="The Africa Childcare Forum convenes governments, development partners, financial institutions, investors, employers, childcare providers, researchers, practitioners, philanthropic organisations, civil society actors and regional institutions."
      >
        <PrimaryLink href="/journey">Read our journey</PrimaryLink>
      </PageHero>

      <PageSection>
        <Prose>
          <p>
            The Forum creates space for continental dialogue, policy exchange, evidence generation, partnership development and investment mobilisation. It seeks to strengthen recognition of childcare as essential infrastructure for children’s wellbeing, women’s economic participation, workforce productivity, enterprise development and inclusive economic growth.
          </p>
          <p>
            ACF promotes a coordinated approach to childcare that connects public policy, sustainable financing, service provision, workforce development, quality assurance, health and nutrition, research and accountability.
          </p>
        </Prose>
      </PageSection>

      <PageSection title="Our vision" alt>
        <p className="max-w-3xl text-lg text-gray-700">
          Accessible, affordable, culturally responsive and high-quality childcare systems institutionalised across Africa as an enduring social and economic pillar.
        </p>
      </PageSection>

      <PageSection title="Our goal">
        <p className="max-w-3xl text-lg text-gray-700">
          To mobilise public, private and development financing to institutionalise accessible, affordable, culturally responsive and high-quality childcare systems across Africa.
        </p>
      </PageSection>

      <PageSection title="Our mission" alt>
        <p className="max-w-3xl text-lg text-gray-700">
          To convene African and international stakeholders, strengthen the investment case for childcare, facilitate partnerships, advance evidence and learning, and support practical financing and policy action for sustainable childcare systems.
        </p>
      </PageSection>

      <PageSection title="Why the Africa Childcare Forum exists">
        <Prose>
          <p>
            Across Africa, rapid urbanisation, demographic growth, increasing female labour force participation and changing family structures are contributing to growing demand for accessible, quality childcare.
          </p>
          <p>
            However, childcare remains severely under-financed. Millions of families lack reliable care support. Mothers and adolescent girls can face difficult choices between economic participation, education and caregiving. Childcare providers often struggle with high operating costs, limited access to credit, inadequate infrastructure and weak quality assurance systems.
          </p>
          <p>
            These challenges require more than isolated interventions. They call for coordinated public policy, sustainable financing, investment in service providers and the workforce, stronger regulation, and collaboration across government, business, finance and communities.
          </p>
          <p>The Africa Childcare Forum exists to help build that shared agenda and turn it into action.</p>
        </Prose>
      </PageSection>

      <PageSection title="What ACF does" alt>
        <div className="grid gap-4 md:grid-cols-2">
          {actions.map(([title, text]) => (
            <article key={title} className="rounded-2xl bg-white p-5 shadow-sm">
              <h3 className="font-bold text-gray-900">{title}</h3>
              <p className="mt-2 text-gray-700">{text}</p>
            </article>
          ))}
        </div>
      </PageSection>

      <PageSection title="Our guiding principles">
        <div className="grid gap-4 md:grid-cols-2">
          {principles.map(([title, text]) => (
            <article key={title} className="rounded-2xl border border-[#FFE3DF] p-5">
              <h3 className="font-bold text-gray-900">{title}</h3>
              <p className="mt-2 text-gray-700">{text}</p>
            </article>
          ))}
        </div>
      </PageSection>

      <PageSection title="Institutional leadership" alt>
        <Prose>
          <p>
            The Africa Childcare Forum brings together continental and national stakeholders to advance a shared agenda for childcare.
          </p>
          <p>
            <strong>Host Government.</strong> The Government of Uganda, through its designated lead ministry and in collaboration with relevant national line ministries, provides political leadership, policy alignment, national hosting infrastructure and institutional ownership for ACF Uganda 2027.
          </p>
          <p>
            <strong>Host convenor.</strong> Collaborative Action for Childcare (CAC), Uthabiti Africa Advisory Services.
          </p>
          <p>
            <strong>Other partners.</strong> International, regional and national organisations contribute to technical design, continental mobilisation, resource alignment and inter-country exchange.
          </p>
          <p>
            The Forum’s institutional arrangements connect national leadership with continental collaboration and with technical, knowledge-sharing and partnership coordination.
          </p>
        </Prose>
      </PageSection>
    </main>
  );
}
