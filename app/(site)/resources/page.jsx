import { PageHero, PageSection, PendingNote } from "@/components/site/PageShell";

const outputs = [
  ["African Childcare Investment Agenda", "A unified strategy defining continental funding pathways and priority investment sectors."],
  ["Country Investment Priorities", "Nationally owned and prioritised lists of investable childcare programmes and system requirements."],
  ["Childcare Investment Pipeline", "A curated catalogue of bankable childcare enterprises and infrastructure initiatives ready for capital matching."],
  ["Research, Evidence and Practice Compendium", "A collection of research findings, case studies and implementation lessons showcased during the Forum."],
  ["African Childcare Research and Knowledge Repository", "An online, open-access repository intended to house African childcare research, policy papers, evaluation tools and financing models."],
  ["Roadmap for an African Childcare Think Tank", "A strategic feasibility plan for creating a permanent, African-led research and policy institute."],
  ["Partnership and Financial Commitments", "A record of formally announced financial grants, concessional loans and technical assistance commitments."],
];

const library = [
  "Forum concept notes.",
  "Programmes and session materials.",
  "Research papers and policy briefs.",
  "Country case studies.",
  "Financing and investment models.",
  "Presentations and reports.",
  "Declarations and commitments.",
  "Media statements and publications.",
  "Research, Evidence and Practice Compendium.",
  "Childcare policy and quality assurance resources.",
];

export default function ResourcesPage() {
  return (
    <main>
      <PageHero
        kicker="Knowledge and resources"
        title="Evidence, learning and knowledge for action"
        lede="The Africa Childcare Forum recognises that sustainable childcare systems require strong evidence, practical learning and accessible knowledge."
      />
      <PageSection>
        <p className="max-w-3xl text-lg text-gray-700">
          The Forum will provide a platform for sharing research, policy papers, financing models, case studies, implementation tools and experiences from across African countries.
        </p>
      </PageSection>
      <PageSection title="Featured knowledge outputs" alt>
        <div className="grid gap-4 md:grid-cols-2">
          {outputs.map(([title, text]) => (
            <article key={title} className="rounded-2xl bg-white p-5 shadow-sm">
              <h3 className="font-bold text-gray-900">{title}</h3>
              <p className="mt-2 text-gray-700">{text}</p>
            </article>
          ))}
        </div>
      </PageSection>
      <PageSection title="Resources library">
        <p className="max-w-3xl text-lg text-gray-700">The resources section will feature:</p>
        <ul className="mt-4 max-w-3xl list-disc space-y-2 pl-5 text-lg text-gray-700">
          {library.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
        <div className="mt-6 max-w-3xl">
          <PendingNote>
            This library is not populated with reports, photographs or videos yet. Approved materials from ACF Kigali 2025 and ACF Mombasa 2026 will be added when they are supplied. Pages already published for those Forums remain available from Our journey.
          </PendingNote>
        </div>
      </PageSection>
    </main>
  );
}
