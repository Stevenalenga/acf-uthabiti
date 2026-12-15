import { PageHero, PendingNote } from "@/components/site/PageShell";

export default function PrivacyPage() {
  return (
    <main>
      <PageHero
        kicker="Privacy notice"
        title="Privacy notice"
        lede="The approved privacy notice for this website has not been published yet."
      />
      <section className="bg-white py-16">
        <div className="mx-auto max-w-3xl px-6">
          <PendingNote>
            This page is reserved for the privacy notice. No policy text is shown until the organisers supply an approved notice.
          </PendingNote>
        </div>
      </section>
    </main>
  );
}
