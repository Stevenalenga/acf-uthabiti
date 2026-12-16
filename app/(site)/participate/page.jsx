import { PageHero, PageSection, PrimaryLink, SecondaryLink, PendingNote } from "@/components/site/PageShell";

const groups = [
  ["Governments and public institutions", "Engage in policy dialogue, inter-ministerial coordination, country investment planning and the development of sustainable public financing approaches."],
  ["Financial institutions and investors", "Explore investment opportunities, financing models, capital structures and partnerships that can support childcare enterprises and system expansion."],
  ["Development partners and philanthropies", "Contribute technical expertise, development financing, research support and partnership resources."],
  ["Employers and the private sector", "Explore employer-supported childcare, workplace care models, investment opportunities and approaches that strengthen workforce participation and retention."],
  ["Childcare providers and entrepreneurs", "Share practical experience, business models, service delivery innovations and investment needs."],
  ["Researchers and academic institutions", "Contribute evidence, research findings, policy analysis, economic assessments and implementation lessons."],
  ["Civil society and community organisations", "Bring community perspectives, advocate for equitable access, and contribute experience in inclusion, child protection, gender equality and family support."],
  ["Women’s, youth and fatherhood networks", "Contribute to discussions on women’s economic participation, young parents, shared caregiving and positive fatherhood."],
];

const ways = [
  "Attend the Forum.",
  "Submit a scientific or practitioner abstract.",
  "Join a thematic session or discussion.",
  "Present research, a practice model or an investment opportunity.",
  "Participate in investment and partnership conversations.",
  "Support the Forum as a partner or sponsor.",
  "Share evidence, publications and learning resources.",
];

export default function ParticipatePage() {
  return (
    <main>
      <PageHero
        kicker="Participate"
        title="Be part of the continental conversation"
        lede="The Africa Childcare Forum brings together stakeholders with different expertise, resources and responsibilities, united by the ambition to strengthen childcare systems across Africa."
      >
        <PrimaryLink href="/event-register">Register for the Forum</PrimaryLink>
        <SecondaryLink href="/call-for-papers/submit" onDark>Submit an Abstract</SecondaryLink>
        <SecondaryLink href="/call-for-session-proposals/submit" onDark>Submit a Session Proposal</SecondaryLink>
      </PageHero>
      <PageSection>
        <div className="grid gap-4 md:grid-cols-2">
          {groups.map(([title, text]) => (
            <article key={title} className="rounded-2xl border border-[#FFE3DF] p-5">
              <h2 className="text-lg font-bold text-gray-900">{title}</h2>
              <p className="mt-2 text-gray-700">{text}</p>
            </article>
          ))}
        </div>
      </PageSection>
      <PageSection title="Ways to participate" alt>
        <ul className="max-w-3xl list-disc space-y-2 pl-5 text-lg text-gray-700">
          {ways.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
        <div className="mt-6">
          <SecondaryLink href="/partners">Partner with ACF</SecondaryLink>
        </div>
      </PageSection>
      <PageSection title="Participant support">
        <PendingNote>
          Approved accessibility, travel, visa and participant support information will be published here when it is confirmed. It is not included until the organisers supply that text.
        </PendingNote>
      </PageSection>
    </main>
  );
}
