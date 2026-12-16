import { PageHero, PageSection, PrimaryLink } from "@/components/site/PageShell";

export default function FutureForumsPage() {
  return (
    <main>
      <PageHero
        kicker="Future forums and events"
        title="A permanent continental platform"
        lede="The Africa Childcare Forum is not a single conference. Each edition carries a shared agenda forward, from one host country to the next."
      />
      <PageSection>
        <div className="max-w-3xl space-y-4 text-lg leading-relaxed text-gray-700">
          <p>
            Kigali, Mombasa and Kampala are chapters in one journey. Future forums will keep childcare on the continental agenda: strengthening evidence, mobilising investment, and turning commitments into systems that last.
          </p>
          <p>
            Host countries bring their own priorities. The platform stays the same: governments, partners, providers and researchers working together on childcare as social and economic infrastructure.
          </p>
        </div>
      </PageSection>
      <PageSection alt>
        <div className="grid gap-4 md:grid-cols-2">
          <article id="nigeria" className="rounded-2xl bg-white p-6 shadow-sm">
            <p className="text-sm font-bold tracking-wide text-[#E5553C]">2029</p>
            <h2 className="mt-2 text-2xl font-bold text-gray-900">ACF Nigeria</h2>
            <p className="mt-3 text-gray-700">
              The planned Africa Childcare Forum in Nigeria will carry the continental conversation forward, creating another opportunity for African countries and partners to share experiences, strengthen collaboration and advance the childcare agenda.
            </p>
          </article>
          <article id="eswatini" className="rounded-2xl bg-white p-6 shadow-sm">
            <p className="text-sm font-bold tracking-wide text-[#E5553C]">2030</p>
            <h2 className="mt-2 text-2xl font-bold text-gray-900">ACF Eswatini</h2>
            <p className="mt-3 text-gray-700">
              The planned Africa Childcare Forum in Eswatini will extend the journey into the next decade, building on the experience and commitments of previous editions and sustaining momentum for childcare across the continent.
            </p>
          </article>
        </div>
        <div className="mt-8">
          <PrimaryLink href="/acfuganda2027">The current forum: ACF Uganda 2027</PrimaryLink>
        </div>
      </PageSection>
    </main>
  );
}
