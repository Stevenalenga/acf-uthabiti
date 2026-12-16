import { PageHero, PageSection } from "@/components/site/PageShell";

const shelves = [
  { href: "/resources", title: "Resources", text: "The investment agenda, research outputs and the library that will hold approved Forum materials." },
  { href: "/news", title: "News and media", text: "Announcements, stories and the place for press resources once they are approved." },
  { href: "/blog", title: "Blog", text: "Essays and commentary on childcare, the care economy and the Forum." },
  { href: "/accountability", title: "Accountability", text: "How commitments from the Forum are meant to be tracked and reported." },
  { href: "/call-for-papers", title: "Call for papers", text: "How research and practice enter the 2027 programme and the knowledge repository." },
  { href: "/journey", title: "Past forums", text: "Kigali 2025 and Mombasa 2026, and the record of the journey so far." },
];

export default function KnowledgeHubPage() {
  return (
    <main>
      <PageHero
        kicker="Knowledge Hub"
        title="Evidence, learning and the record of the Forum"
        lede="The Africa Childcare Forum holds a continuing body of evidence, practice and commitments, not only the papers of one event."
      />
      <PageSection>
        <div className="grid gap-4 md:grid-cols-2">
          {shelves.map((item) => (
            <a key={item.href} href={item.href} className="rounded-2xl border border-[#FFE3DF] p-6 transition hover:border-[#E5553C]">
              <h2 className="text-xl font-bold text-gray-900">{item.title}</h2>
              <p className="mt-2 text-gray-700">{item.text}</p>
            </a>
          ))}
        </div>
      </PageSection>
    </main>
  );
}
