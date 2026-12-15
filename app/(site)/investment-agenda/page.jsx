import { PageHero, PageSection, PrimaryLink } from "@/components/site/PageShell";

const advances = [
  ["Clear investment priorities", "Identify priority areas for investment in childcare systems, services, infrastructure, workforce development and quality assurance."],
  ["Country investment priorities", "Support countries to identify nationally owned and prioritised investment opportunities and system requirements."],
  ["A childcare investment pipeline", "Develop a curated catalogue of bankable childcare enterprises and infrastructure initiatives that can be matched with suitable capital and technical support."],
  ["Financing partnerships", "Strengthen collaboration among governments, development finance institutions, commercial banks, impact investors, philanthropic foundations, employers and development partners."],
  ["Evidence-informed investment", "Connect research, cost-benefit analysis, implementation experience and financing models with investment and policy decisions."],
  ["Accountability and commitments", "Promote mechanisms for tracking financial, policy and technical commitments and assessing progress over time."],
];

const chain = [
  "National childcare needs and system gaps.",
  "Public financing and fiscal priorities.",
  "Private sector and employer-supported opportunities.",
  "Childcare enterprise development.",
  "Development finance and blended capital.",
  "Investment-ready projects and infrastructure.",
  "Research, evidence and performance measures.",
  "Partnership commitments and implementation pathways.",
];

export default function InvestmentAgendaPage() {
  return (
    <main>
      <PageHero
        kicker="African Childcare Investment Agenda"
        title="From continental dialogue to a financing framework for action"
        lede="The African Childcare Investment Agenda is a central strategic deliverable of ACF Uganda 2027. It is intended to provide a unified continental strategy defining funding pathways and priority investment sectors."
      />
      <PageSection>
        <p className="max-w-3xl text-lg text-gray-700">
          The Agenda will connect country priorities, investment opportunities, financing mechanisms, partnerships and accountability targets.
        </p>
      </PageSection>
      <PageSection title="What the Investment Agenda seeks to advance" alt>
        <div className="grid gap-4 md:grid-cols-2">
          {advances.map(([title, text], index) => (
            <article key={title} className="rounded-2xl bg-white p-5 shadow-sm">
              <p className="text-sm font-bold text-[#E5553C]">{index + 1}</p>
              <h3 className="mt-1 font-bold text-gray-900">{title}</h3>
              <p className="mt-2 text-gray-700">{text}</p>
            </article>
          ))}
        </div>
      </PageSection>
      <PageSection title="From priorities to investment opportunities">
        <ul className="max-w-3xl list-disc space-y-2 pl-5 text-lg text-gray-700">
          {chain.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </PageSection>
      <PageSection title="A shared continental effort" alt>
        <div className="max-w-3xl space-y-4 text-lg text-gray-700">
          <p>
            The African Childcare Investment Agenda will require collaboration across national governments, regional institutions, financial institutions, investors, employers, development partners, researchers, childcare providers and civil society.
          </p>
          <p>
            The ambition is clear: move childcare from an under-financed social need to a recognised and investable priority for Africa’s social and economic development.
          </p>
          <PrimaryLink href="/accountability">Commitments and accountability</PrimaryLink>
        </div>
      </PageSection>
    </main>
  );
}
