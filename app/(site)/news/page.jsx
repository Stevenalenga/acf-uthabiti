import { PageHero, PageSection, PendingNote, PrimaryLink } from "@/components/site/PageShell";

const items = [
  "ACF Uganda 2027 announcements.",
  "Forum programme updates.",
  "Speaker announcements.",
  "Call for papers updates.",
  "Partner announcements.",
  "Research and publication releases.",
  "Investment and financing developments.",
  "Forum reports and outcomes.",
  "Stories from childcare providers and practitioners.",
];

const faqs = [
  ["What is the Africa Childcare Forum?", "A continental platform bringing together governments, development partners, financial institutions, investors, employers, childcare providers, researchers, practitioners, philanthropic organisations, civil society actors and regional institutions to advance childcare as a strategic social and economic investment priority across Africa."],
  ["What is ACF Uganda 2027?", "The 3rd Africa Childcare Forum. It will take place in Kampala, Uganda, from 17–21 May 2027."],
  ["What is the theme?", "Financing Africa’s Childcare Future."],
  ["Who is hosting the Forum?", "The Government of Uganda, through its designated lead ministry in collaboration with relevant national line ministries."],
  ["Who is the host convenor?", "Collaborative Action for Childcare (CAC), Uthabiti Africa Advisory Services."],
  ["Who should attend?", "Governments, regional institutions, development partners, financial institutions, investors, employers, childcare providers, researchers, practitioners, civil society organisations, philanthropic organisations and other stakeholders working on childcare and related sectors."],
  ["Can I submit an abstract?", "Yes. The call invites scientific and practitioner abstracts in English or French, with a maximum of 300 words, addressing at least one of the eight investment pillars. The public submission link will be added when the platform is confirmed."],
  ["What is the African Childcare Investment Agenda?", "A proposed strategic deliverable of ACF Uganda 2027: a unified continental strategy defining funding pathways and priority investment sectors."],
  ["Can organisations partner with the Forum?", "Yes. Organisations can explore financial, technical, knowledge, research, investment, programme and communications partnerships."],
  ["How can I register?", "Use Register 2027 in the menu, or go to the registration page. Payment for an existing invoice is available from Pay Invoice."],
];

export default function NewsPage() {
  return (
    <main>
      <PageHero
        kicker="News and media"
        title="News, stories and updates"
        lede="Follow developments from the Africa Childcare Forum and the wider continental effort to advance accessible, affordable and quality childcare."
      >
        <PrimaryLink href="/blog">Read the blog</PrimaryLink>
      </PageHero>
      <PageSection title="This section will feature">
        <ul className="max-w-3xl list-disc space-y-2 pl-5 text-lg text-gray-700">
          {items.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </PageSection>
      <PageSection title="Media and communications" alt>
        <div className="max-w-3xl space-y-4">
          <p className="text-lg text-gray-700">
            Journalists, media organisations and communications partners are welcome to follow and report on the Forum’s work. Media resources will include approved announcements, press releases, background information, photographs, logos and other official materials.
          </p>
          <PendingNote>
            A dedicated media contact and press kit have not been published yet. Until they are confirmed, send media enquiries through the contact form and choose “Media & Press Inquiry”.
          </PendingNote>
        </div>
      </PageSection>
      <PageSection title="Frequently asked questions">
        <div className="space-y-4">
          {faqs.map(([question, answer]) => (
            <article key={question} className="rounded-2xl border border-[#FFE3DF] p-5">
              <h3 className="font-bold text-gray-900">{question}</h3>
              <p className="mt-2 text-gray-700">{answer}</p>
            </article>
          ))}
        </div>
      </PageSection>
    </main>
  );
}
