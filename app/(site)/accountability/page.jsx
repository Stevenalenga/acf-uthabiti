import { PageHero, PageSection } from "@/components/site/PageShell";

export default function AccountabilityPage() {
  return (
    <main>
      <PageHero
        kicker="Commitments, implementation and accountability"
        title="From commitments to measurable progress"
        lede="The Africa Childcare Forum seeks to ensure that declarations and commitments translate into tangible implementation."
      />
      <PageSection>
        <p className="max-w-3xl text-lg text-gray-700">
          ACF Uganda 2027 proposes a Childcare Investment Accountability Framework to support the tracking of financial and policy commitments and the assessment of progress.
        </p>
      </PageSection>
      <PageSection title="Commitment tracking system" alt>
        <p className="max-w-3xl text-lg text-gray-700">
          An open progress matrix will measure the delivery of financial and policy commitments pledged through the Forum. The system is intended to make progress visible, support transparency and strengthen accountability among participating stakeholders.
        </p>
      </PageSection>
      <PageSection title="Periodic impact reporting">
        <p className="max-w-3xl text-lg text-gray-700">Biannual evaluations will assess:</p>
        <ul className="mt-4 max-w-3xl list-disc space-y-2 pl-5 text-lg text-gray-700">
          <li>Country-level policy progress.</li>
          <li>Developments in the childcare workforce.</li>
          <li>Total capital deployed into national childcare systems.</li>
          <li>Progress in implementing relevant financial and policy commitments.</li>
        </ul>
      </PageSection>
      <PageSection title="Shared responsibility" alt>
        <div className="max-w-3xl space-y-4 text-lg text-gray-700">
          <p>
            Accountability requires collaboration among governments, financial institutions, investors, development partners, employers, childcare providers and other stakeholders.
          </p>
          <p>
            The Forum will encourage partners to connect commitments with clear priorities, implementation responsibilities and measurable progress.
          </p>
        </div>
      </PageSection>
    </main>
  );
}
