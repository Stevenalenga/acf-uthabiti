import { PageHero, PageSection, PendingNote, PrimaryLink } from "@/components/site/PageShell";

const opportunities = [
  "Financial and investment partnerships.",
  "Technical and knowledge partnerships.",
  "Research and evidence collaboration.",
  "Country and regional mobilisation.",
  "Session and programme contributions.",
  "Childcare enterprise and investment pipeline development.",
  "Communication, media and knowledge dissemination.",
  "Support for participation and inclusion.",
];

export default function PartnersPage() {
  return (
    <main>
      <PageHero
        kicker="Partners and sponsors"
        title="Building partnerships for Africa’s childcare future"
        lede="Strengthening childcare systems requires coordinated leadership, financing, technical expertise and collaboration across sectors."
      />
      <PageSection>
        <p className="max-w-3xl text-lg text-gray-700">
          The Africa Childcare Forum provides a platform for governments, development partners, financial institutions, investors, employers, philanthropic organisations, researchers, childcare providers and civil society to work towards shared priorities.
        </p>
      </PageSection>
      <PageSection title="ACF Uganda 2027 institutional arrangements" alt>
        <div className="grid gap-4 md:grid-cols-3">
          <article className="rounded-2xl bg-white p-5 shadow-sm">
            <h3 className="font-bold text-gray-900">Host government</h3>
            <p className="mt-2 text-sm font-semibold text-[#E5553C]">Government of Uganda</p>
            <p className="mt-2 text-gray-700">
              The Government of Uganda will host the Forum through its designated lead ministry in collaboration with relevant national line ministries. The host government provides national leadership, policy alignment, country ownership, inter-ministerial coordination and national hosting infrastructure.
            </p>
          </article>
          <article className="rounded-2xl bg-white p-5 shadow-sm">
            <h3 className="font-bold text-gray-900">Host convenor</h3>
            <p className="mt-2 text-sm font-semibold text-[#E5553C]">Collaborative Action for Childcare (CAC), Uthabiti Africa Advisory Services</p>
            <p className="mt-2 text-gray-700">
              The host convenor supports the strategic, technical, knowledge-sharing and partnership coordination arrangements for the Forum.
            </p>
          </article>
          <article className="rounded-2xl bg-white p-5 shadow-sm">
            <h3 className="font-bold text-gray-900">Other partners</h3>
            <p className="mt-2 text-gray-700">
              International, regional and national organisations are invited to contribute to technical design, continental mobilisation, resource alignment and inter-country exchange.
            </p>
          </article>
        </div>
      </PageSection>
      <PageSection title="Partnership opportunities">
        <ul className="max-w-3xl list-disc space-y-2 pl-5 text-lg text-gray-700">
          {opportunities.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </PageSection>
      <PageSection title="Become a partner" alt>
        <div className="max-w-3xl space-y-4">
          <p className="text-lg text-gray-700">
            We welcome organisations interested in advancing the financing and institutionalisation of accessible, affordable and quality childcare systems across Africa.
          </p>
          <PendingNote>
            The partnership and sponsorship prospectus has not been published yet. The download will appear here when the approved PDF is supplied. Until then, use the contact form to discuss a partnership.
          </PendingNote>
          <PrimaryLink href="/contact">Discuss a partnership</PrimaryLink>
        </div>
      </PageSection>
    </main>
  );
}
