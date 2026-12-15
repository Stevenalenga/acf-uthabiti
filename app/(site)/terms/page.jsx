import { PageHero, PendingNote } from "@/components/site/PageShell";

export default function TermsPage() {
  return (
    <main>
      <PageHero
        kicker="Website terms"
        title="Website terms"
        lede="The approved website terms have not been published yet."
      />
      <section className="bg-white py-16">
        <div className="mx-auto max-w-3xl px-6">
          <PendingNote>
            This page is reserved for the website terms. No terms are shown until the organisers supply approved text.
          </PendingNote>
        </div>
      </section>
    </main>
  );
}
