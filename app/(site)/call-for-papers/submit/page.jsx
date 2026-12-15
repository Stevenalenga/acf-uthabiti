import { PageHero, PageSection, SecondaryLink } from "@/components/site/PageShell";
import AbstractSubmitForm from "../AbstractSubmitForm";

export const metadata = {
  title: "Submit an abstract | Africa Childcare Forum Uganda 2027",
  description:
    "Submit a scientific or practitioner abstract for the 3rd Africa Childcare Forum, Kampala, 17–21 May 2027.",
};

export default function CallForPapersSubmitPage() {
  return (
    <main>
      <PageHero
        kicker="Call for Papers · ACF Uganda 2027"
        title="Submit an abstract"
        lede="Scientific and practitioner abstracts for Financing Africa’s Childcare Future. Deadline: 31 January 2027."
      >
        <SecondaryLink href="/call-for-papers" onDark>
          Read the Call for Papers
        </SecondaryLink>
      </PageHero>
      <PageSection>
        <div className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm">
          <AbstractSubmitForm />
        </div>
      </PageSection>
    </main>
  );
}
