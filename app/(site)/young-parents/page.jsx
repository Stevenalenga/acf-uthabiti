import { PageHero, PageSection } from "@/components/site/PageShell";

const areas = [
  ["Educational and vocational continuity", "Link targeted childcare services with secondary schools, technical and vocational education and training institutions, and apprenticeship centres to support young mothers to continue and complete their education."],
  ["Tailored livelihood support", "Combine childcare provision with micro-enterprise development, skills development and job placement opportunities for adolescent and young parents."],
  ["Promoting shared caregiving", "Engage young fathers through age-appropriate fatherhood clubs that encourage constructive parenting, shared financial responsibility and positive masculinity."],
  ["Safeguards and support pathways", "Promote non-discriminatory and protective environments that respect the legal and developmental rights of adolescent mothers while providing comprehensive maternal and child health linkages."],
];

export default function YoungParentsPage() {
  return (
    <main>
      <PageHero
        kicker="Special focus"
        title="Two-generational support for young parents and their children"
        lede="The Africa Childcare Forum recognises the importance of addressing the needs of adolescent and young parents as part of efforts to interrupt intergenerational poverty."
      />
      <PageSection>
        <div className="max-w-3xl space-y-4 text-lg leading-relaxed text-gray-700">
          <p>
            Young parents may face overlapping barriers to education, vocational training, employment, livelihoods and access to childcare. These barriers can affect both their opportunities and the wellbeing and development of their children.
          </p>
          <p>
            ACF Uganda 2027 will give special attention to approaches that connect childcare with educational continuity, livelihood support, maternal and child health, and shared caregiving.
          </p>
        </div>
      </PageSection>
      <PageSection alt>
        <div className="grid gap-4 md:grid-cols-2">
          {areas.map(([title, text]) => (
            <article key={title} className="rounded-2xl bg-white p-6 shadow-sm">
              <h2 className="text-xl font-bold text-gray-900">{title}</h2>
              <p className="mt-3 text-gray-700">{text}</p>
            </article>
          ))}
        </div>
      </PageSection>
      <PageSection title="Our commitment">
        <p className="max-w-3xl text-lg text-gray-700">
          Childcare strategies should recognise young parents not only as caregivers but also as people with rights, aspirations and potential to contribute to their communities and economies.
        </p>
      </PageSection>
    </main>
  );
}
