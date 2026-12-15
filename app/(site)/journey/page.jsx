import { PageHero, PageSection, PrimaryLink, SecondaryLink } from "@/components/site/PageShell";

const milestones = [
  ["2019 — The foundations are laid", "The journey begins with efforts to strengthen the childcare ecosystem in Kenya and address the structural challenges affecting the sector. These included limited investment, fragmented coordination, gaps in policy and regulation, an underdeveloped childcare workforce and insufficient information about childcare services and providers. The work highlighted the need to look beyond individual childcare centres and consider the wider systems required to make quality, affordable childcare accessible and sustainable."],
  ["2021 — Collaborative action takes shape", "The Collaborative Action for Childcare (CAC) initiative emerged as a platform for bringing together government agencies, non-state actors, childcare providers and community stakeholders. The approach recognised that lasting progress would depend on different actors working together: sharing knowledge, aligning priorities, strengthening policy and regulatory environments, and developing practical solutions for the childcare sector."],
  ["2022 — Childcare enters stronger policy conversations", "The first Policy Conference on Early Childhood Care, Education and Development (ECCED) in Kenya brought together stakeholders to discuss the policy and institutional environment needed to advance childcare. It helped strengthen dialogue among government, civil society, practitioners and other actors, and reinforced the importance of coordinated action and supportive policy frameworks."],
  ["2023 — Women’s voices and leadership gain a platform", "The Women in Childcare Forum was launched, creating a dedicated space to elevate the experiences, contributions and leadership of women working across the childcare sector. It recognised that childcare workers and providers are central to the functioning of care systems, while often facing challenges relating to recognition, professional development, working conditions, access to finance and representation in decision-making."],
  ["2024 — Collaboration deepens", "The Collaborative Action for Childcare Annual Conference continued to bring stakeholders together around shared priorities for the sector. The period also saw continued engagement on childcare policy, regulation and ecosystem development. The emphasis increasingly shifted from raising awareness to strengthening relationships, identifying practical opportunities and supporting collective action."],
  ["2025 — The first Africa Childcare Forum: Kigali, Rwanda", "Held in Kigali under the theme “Strengthening Evidence, Accelerating Action,” the Forum brought together participants from across Africa and beyond to exchange knowledge, elevate African experiences, strengthen partnerships and advance the case for stronger childcare systems. The Kigali Commitments on Early Childhood Care and Development captured shared priorities and provided a foundation for continued dialogue and action."],
  ["2026 — The second Africa Childcare Forum: Mombasa, Kenya", "Held in Mombasa under the theme “Uniting for Care: Africa’s Call to the World,” the second Forum built on the momentum of Kigali. It continued to strengthen the continental conversation, bringing together diverse actors to advance collaboration, recognise childcare as a shared development priority and mobilise wider engagement around the future of care in Africa."],
  ["2027 — The third Africa Childcare Forum: Kampala, Uganda", "The third Forum takes place in Kampala under the theme “Financing Africa’s Childcare Future.” This edition moves the continental conversation towards the financing, investment partnerships and institutional arrangements required to strengthen and expand childcare systems. With the Government of Uganda as host government, ACF Uganda 2027 will bring together public institutions, financial actors, development partners, employers, childcare providers, researchers and practitioners."],
  ["2029 — The journey continues: ACF Nigeria", "The planned Africa Childcare Forum in Nigeria will carry the continental conversation forward, creating another opportunity for African countries and partners to share experiences, strengthen collaboration and advance the childcare agenda."],
  ["2030 — A continental conversation in Eswatini", "The planned Africa Childcare Forum in Eswatini will extend the journey into the next decade, providing a further platform for dialogue, partnership and action, building on the experience and commitments of previous editions."],
];

const editions = [
  {
    title: "ACF Kigali 2025",
    theme: "Strengthening Evidence, Accelerating Action",
    text: "The first Africa Childcare Forum established a continental platform for stakeholders committed to advancing childcare.",
    links: [
      ["/ACFKigali2025", "Explore ACF Kigali 2025"],
    ],
  },
  {
    title: "ACF Mombasa 2026",
    theme: "Uniting for Care: Africa’s Call to the World",
    text: "The second Forum continued the continental conversation and brought attention to collective action around childcare.",
    links: [
      ["/acf-mombasa-2026", "Explore ACF Mombasa 2026"],
    ],
  },
  {
    title: "ACF Uganda 2027",
    theme: "Financing Africa’s Childcare Future",
    text: "The third Forum will take place in Kampala, Uganda, from 17–21 May 2027.",
    links: [
      ["/acfuganda2027", "Explore ACF Uganda 2027"],
    ],
  },
];

export default function JourneyPage() {
  return (
    <main>
      <PageHero
        kicker="Our story"
        title="From a shared commitment in 2019 to a continental movement"
        lede="The Africa Childcare Forum is part of a growing African journey to recognise childcare as essential to children’s wellbeing, women’s economic empowerment, decent work, inclusive growth and sustainable development."
      />
      <PageSection>
        <div className="max-w-3xl space-y-4 text-lg leading-relaxed text-gray-700">
          <p>
            The story began in 2019, when efforts to strengthen the childcare ecosystem started bringing greater attention to the gaps affecting families, childcare providers, workers, governments and communities. It became increasingly clear that childcare could not be transformed through isolated projects. It required collaboration, stronger institutions, evidence, policy engagement, investment and collective action.
          </p>
          <p>
            Over time, this work brought together government representatives, childcare practitioners, researchers, civil society organisations, development partners, businesses, funders and advocates. The Africa Childcare Forum grew out of this wider journey. It provides a continental space where African experiences, evidence, ideas and partnerships can come together.
          </p>
        </div>
      </PageSection>
      <PageSection title="The journey so far" alt>
        <ol className="space-y-6">
          {milestones.map(([title, text]) => (
            <li key={title} className="rounded-2xl bg-white p-6 shadow-sm">
              <h3 className="text-xl font-bold text-gray-900">{title}</h3>
              <p className="mt-3 leading-relaxed text-gray-700">{text}</p>
            </li>
          ))}
        </ol>
      </PageSection>
      <PageSection title="Forum editions">
        <div className="grid gap-4 md:grid-cols-3">
          {editions.map((edition) => (
            <article key={edition.title} className="rounded-2xl border border-[#FFE3DF] p-5">
              <h3 className="text-lg font-bold text-gray-900">{edition.title}</h3>
              <p className="mt-1 text-sm font-semibold text-[#E5553C]">{edition.theme}</p>
              <p className="mt-3 text-gray-700">{edition.text}</p>
              <div className="mt-4">
                {edition.links.map(([href, label]) => (
                  <PrimaryLink key={href} href={href}>{label}</PrimaryLink>
                ))}
              </div>
            </article>
          ))}
        </div>
        <p className="mt-6 max-w-3xl text-sm text-gray-600">
          Approved programmes, reports, photographs and other official materials from Kigali and Mombasa will be added to those archive pages when they are supplied. What is already published remains available on each archive.
        </p>
        <div className="mt-4">
          <SecondaryLink href="/resources">View knowledge and resources</SecondaryLink>
        </div>
      </PageSection>
      <PageSection title="One journey, a shared continental ambition" alt>
        <div className="max-w-3xl space-y-4 text-lg leading-relaxed text-gray-700">
          <p>
            From the foundations laid in 2019 to the growing continental platform today, the journey reflects an evolution: from identifying gaps and building awareness, to convening stakeholders, strengthening collaboration and policy engagement, and increasingly mobilising the investment and action needed to transform childcare systems.
          </p>
          <p>
            Each Forum edition builds on the experience of the previous one. Each host country brings its own perspectives, priorities and opportunities. Together, they contribute to a wider African agenda in which childcare is recognised, valued and supported as essential social and economic infrastructure.
          </p>
          <p>
            The Africa Childcare Forum is more than a series of events. It is a continuing platform for connection, learning, commitment and action. The journey continues—from country to country, across regions and throughout Africa.
          </p>
        </div>
      </PageSection>
    </main>
  );
}
