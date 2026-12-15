import { PageHero, PageSection, PrimaryLink } from "@/components/site/PageShell";

const pillars = [
  {
    id: "pillar-1",
    title: "Public Investment and Sustainable Financing",
    intro: "Long-term expansion of childcare infrastructure requires sustainable public budgeting alongside fiscal innovation.",
    points: [
      ["Domestic budget integration", "Incorporating childcare budget lines into national development plans, social protection budgets, and education and labour financing structures."],
      ["Blended and hybrid instruments", "Combining domestic public revenue, concessional development finance, private capital and corporate contributions to lower capital costs and mitigate financial risk."],
      ["Targeted subsidies and fiscal incentives", "Using supply-side subsidies, demand-side voucher schemes and tax incentives to maintain affordability in resource-constrained settings."],
    ],
    outcome: "Country-level financing priorities and actionable fiscal roadmaps for scaling childcare through sustainable public investment.",
  },
  {
    id: "pillar-2",
    title: "Childcare as Economic Infrastructure",
    intro: "Childcare supports workforce productivity, enterprise expansion and women’s participation in economic life.",
    points: [
      ["Unlocking female enterprise and employment", "Addressing caregiving constraints to strengthen women’s participation in formal and informal economic activity."],
      ["Employer-supported care models", "Encouraging workplace and corporate childcare provision, including approaches that can improve workforce retention and reduce absenteeism."],
      ["Positive fatherhood and shared caregiving", "Engaging men, male employers and community fatherhood groups to promote shared household care responsibilities."],
    ],
    outcome: "Wider recognition of childcare as a driver of macroeconomic productivity, accompanied by actionable employer-led care frameworks.",
  },
  {
    id: "pillar-3",
    title: "Financing Childcare Enterprises and Service Expansion",
    intro: "A resilient childcare market requires service providers to have access to capital and technical capability.",
    points: [
      ["Accessible capital structures", "Affordable micro-loans, debt financing, enterprise grants and catalytic seed capital tailored to micro, small and medium-sized care businesses."],
      ["Women-led enterprises", "Financial management training, business incubation and targeted credit facilities for female childcare entrepreneurs."],
      ["Public-private partnerships", "Social enterprise and public-private operational frameworks to expand high-impact care facilities in underserved urban and peri-urban areas."],
    ],
    outcome: "A stronger pipeline of investment-ready childcare enterprises and partnerships capable of expanding access and generating local employment.",
  },
  {
    id: "pillar-4",
    title: "Financing Access and Inclusion",
    intro: "Market-based childcare models must be complemented by inclusive financing mechanisms so that no child is left behind.",
    points: [
      ["Targeted financial support", "Voucher mechanisms and direct fee waivers for low-income households, informal workers and vulnerable single caregivers."],
      ["Community-based and rural adaptation", "Flexible, community-managed childcare centres adapted to agricultural seasonal cycles and low-density rural areas."],
      ["Specialised support for vulnerable groups", "Disability-inclusive facilities and targeted assistance for displaced, migrant and socio-economically marginalised families."],
    ],
    outcome: "Practical financing protocols that make high-quality, inclusive childcare accessible to low-income, rural and marginalised populations.",
  },
  {
    id: "pillar-5",
    title: "Investing in the Childcare Workforce",
    intro: "The quality and safety of childcare depend on a skilled, recognised and adequately compensated workforce.",
    points: [
      ["Competency-based training and certification", "Standardised professional curricula, recognition of prior informal caregiving learning and continuous professional development."],
      ["Working conditions and retention", "Formal labour contracts, wage standards and improved safety standards across care settings."],
      ["Institutional partnerships", "Collaboration between vocational training institutions, universities and childcare providers to align skills development with sector demand."],
    ],
    outcome: "A comprehensive workforce development roadmap that strengthens caregiver qualifications, professional status and compensation frameworks.",
  },
  {
    id: "pillar-6",
    title: "Health, Nutrition and Human Capital Integration",
    intro: "Childcare settings provide an important platform for integrated human capital development.",
    points: [
      ["Child health and early intervention", "Routine health monitoring, early developmental screening, disability identification and referral services through childcare centres."],
      ["Integrated nutrition programmes", "Nutrition-sensitive feeding programmes incorporated into childcare operating budgets."],
      ["Maternal and caregiver wellbeing", "Mental health, psychosocial support and stress-reduction resources for mothers and primary caregivers."],
    ],
    outcome: "Operational frameworks linking childcare investments with health, nutrition and early childhood growth outcomes.",
  },
  {
    id: "pillar-7",
    title: "Quality, Safeguarding and System Strengthening",
    intro: "Sustainable investment in childcare requires robust regulatory and monitoring systems that protect children.",
    points: [
      ["Licensing and accreditation", "Clear, adaptable registration, safety and operational standards suited to diverse childcare providers."],
      ["Safeguarding frameworks", "Child protection policies, background screening and physical safety requirements for facilities."],
      ["Data and inspection infrastructure", "Digital child monitoring systems, quality assurance tools and transparent inspection mechanisms."],
    ],
    outcome: "Standardised regulatory tools and quality assurance guidelines that protect children while facilitating market entry for providers.",
  },
  {
    id: "pillar-8",
    title: "Evidence, Learning and Investment Mobilization",
    intro: "Research and operational evidence must connect directly to policy and investment decisions.",
    points: [
      ["Economic and financial impact analyses", "Cost-benefit analyses, comparative studies of hybrid financing models and return-on-investment evaluations."],
      ["Structuring bankable proposals", "Supporting project sponsors and governments to translate promising childcare concepts into structured investment offerings."],
      ["Practice-based knowledge sharing", "Documenting operational lessons, policy implementation challenges and successful business models across African regions."],
    ],
    outcome: "An evidence-informed African Childcare Investment Agenda supported by economic research, practitioner insights and active investment deal-matching.",
  },
];

export default function PillarsPage() {
  return (
    <main>
      <PageHero
        kicker="Themes and investment pillars"
        title="Eight priority investment pillars"
        lede="The 2027 Forum will organise its investment and policy discussions around eight priority pillars. Together, they address the financing, institutional, workforce, service delivery and evidence requirements for sustainable childcare systems."
      />
      {pillars.map((pillar, index) => (
        <PageSection key={pillar.id} id={pillar.id} title={`Pillar ${index + 1}: ${pillar.title}`} alt={index % 2 === 1} intro={pillar.intro}>
          <div className="grid gap-4 md:grid-cols-3">
            {pillar.points.map(([title, text]) => (
              <article key={title} className="rounded-2xl border border-[#FFE3DF] bg-white p-5">
                <h3 className="font-bold text-gray-900">{title}</h3>
                <p className="mt-2 text-gray-700">{text}</p>
              </article>
            ))}
          </div>
          <p className="mt-6 max-w-3xl text-gray-800">
            <span className="font-semibold">Intended outcome. </span>
            {pillar.outcome}
          </p>
        </PageSection>
      ))}
      <PageSection>
        <PrimaryLink href="/young-parents">Special focus: adolescent and young parents</PrimaryLink>
      </PageSection>
    </main>
  );
}
