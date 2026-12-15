import { PageHero, PageSection, SecondaryLink } from "@/components/site/PageShell";
import SessionProposalForm from "@/components/cfp/SessionProposalForm";

export const metadata = {
  title: "Submit a session proposal | Africa Childcare Forum Uganda 2027",
  description:
    "Submit a partner-led, plenary or capacity-building session proposal for the 3rd Africa Childcare Forum, Kampala, 17–21 May 2027.",
};

export default function SessionProposalSubmitPage() {
  return (
    <main>
      <PageHero
        kicker="Call for Session Proposals · ACF Uganda 2027"
        title="Submit a session proposal"
        lede="Partner-led, plenary and capacity-building sessions for Financing Africa’s Childcare Future. Proposal fee: USD 2,500. Deadline: 28 February 2027."
      >
        <SecondaryLink href="/call-for-session-proposals" onDark>
          Read the Call for Session Proposals
        </SecondaryLink>
      </PageHero>
      <PageSection>
        <div className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm">
          <SessionProposalForm />
        </div>
      </PageSection>
    </main>
  );
}
