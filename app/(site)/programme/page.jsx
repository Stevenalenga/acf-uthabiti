import { PageHero, PageSection, PendingNote } from "@/components/site/PageShell";

const focus = [
  "Public investment and sustainable financing.",
  "Childcare as economic infrastructure.",
  "Financing childcare enterprises and service expansion.",
  "Financing access and inclusion.",
  "Investing in the childcare workforce.",
  "Health, nutrition and human capital integration.",
  "Quality, safeguarding and system strengthening.",
  "Evidence, learning and investment mobilisation.",
  "Two-generational support for adolescent and young parents.",
  "Inter-ministerial coordination and country investment priorities.",
];

const contributors = [
  "African governments and regional institutions.",
  "Finance and relevant sector ministries.",
  "Development finance institutions and commercial banks.",
  "Bilateral and multilateral development partners.",
  "Impact investment and philanthropic organisations.",
  "Employers and business associations.",
  "Childcare enterprises and provider networks.",
  "Universities, researchers and policy institutions.",
  "Civil society and community organisations.",
  "Women’s, youth and fatherhood networks.",
];

export default function ProgrammePage() {
  return (
    <main>
      <PageHero
        kicker="Programme and speakers"
        title="A continental programme for financing Africa’s childcare future"
        lede="The five-day Forum will bring together policy leaders, investors, financial institutions, employers, development partners, researchers, childcare providers and practitioners."
      />
      <PageSection>
        <div className="max-w-3xl space-y-4 text-lg text-gray-700">
          <p>
            The programme will be organised around the Forum’s eight priority investment pillars and its six objectives for continental action. It will provide opportunities for high-level dialogue, evidence exchange, investment conversations, partnership development and practical learning.
          </p>
        </div>
      </PageSection>
      <PageSection title="Programme focus areas" alt>
        <ul className="max-w-3xl list-disc space-y-2 pl-5 text-lg text-gray-700">
          {focus.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
        <div className="mt-6 max-w-3xl">
          <PendingNote>
            The detailed programme, session descriptions and a downloadable programme will be published when they are approved by the Forum organisers.
          </PendingNote>
        </div>
      </PageSection>
      <PageSection title="Speakers and contributors">
        <p className="max-w-3xl text-lg text-gray-700">
          ACF Uganda 2027 will bring together contributors from:
        </p>
        <ul className="mt-4 max-w-3xl list-disc space-y-2 pl-5 text-lg text-gray-700">
          {contributors.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
        <div className="mt-6 max-w-3xl">
          <PendingNote>
            Confirmed speakers will be announced on this page when names are approved. No speaker list is published until then.
          </PendingNote>
        </div>
      </PageSection>
    </main>
  );
}
