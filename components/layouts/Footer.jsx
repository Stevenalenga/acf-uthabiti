const groups = [
  {
    title: "ACF Uganda 2027",
    links: [
      { href: "/acfuganda2027", label: "The 2027 Forum" },
      { href: "/participate", label: "Participate" },
      { href: "/call-for-papers", label: "Call for papers" },
      { href: "/call-for-session-proposals", label: "Session proposals" },
      { href: "/partners", label: "Partners" },
      { href: "/contact", label: "Contact" },
      { href: "/event-register", label: "Register" },
    ],
  },
  {
    title: "Our Journey",
    links: [
      { href: "/about", label: "About ACF" },
      { href: "/journey", label: "The journey so far" },
      { href: "/ACFKigali2025", label: "ACF Kigali 2025" },
      { href: "/acf-mombasa-2026", label: "ACF Mombasa 2026" },
    ],
  },
  {
    title: "Future Forums & Events",
    links: [
      { href: "/future-forums", label: "A continuing platform" },
      { href: "/future-forums#nigeria", label: "ACF Nigeria 2029" },
      { href: "/future-forums#eswatini", label: "ACF Eswatini 2030" },
    ],
  },
  {
    title: "Knowledge Hub",
    links: [
      { href: "/knowledge", label: "Knowledge Hub" },
      { href: "/resources", label: "Resources" },
      { href: "/news", label: "News and media" },
      { href: "/blog", label: "Blog" },
      { href: "/privacy", label: "Privacy notice" },
      { href: "/terms", label: "Website terms" },
    ],
  },
];

export default function Footer() {
  return (
    <footer className="mt-12 bg-[#111] text-[#ddd]">
      <div className="mx-auto grid max-w-6xl gap-10 px-6 py-12 md:grid-cols-[1.2fr_1.4fr]">
        <div>
          <p className="text-lg font-bold text-white">Africa Childcare Forum</p>
          <p className="mt-3 max-w-md text-sm leading-relaxed text-[#bbb]">
            Advancing accessible, affordable, culturally responsive and high-quality childcare systems across Africa.
          </p>
          <p className="mt-4 text-sm font-semibold text-white">
            ACF Uganda 2027 · 17–21 May 2027 · Kampala, Uganda
          </p>
          <p className="mt-1 text-sm text-[#bbb]">Theme: Financing Africa’s Childcare Future</p>
          <p className="mt-4 max-w-md text-sm leading-relaxed text-[#aaa]">
            ACF Uganda 2027 is hosted by the Government of Uganda. Collaborative Action for Childcare (CAC), Uthabiti Africa Advisory Services, is the host convenor.
          </p>
          <p className="mt-4 text-sm text-[#888]">
            Social media links will be published here when confirmed.
          </p>
        </div>
        <div className="grid grid-cols-2 gap-6">
          {groups.map((group) => (
            <div key={group.title}>
              <p className="text-sm font-semibold uppercase tracking-wide text-[#aaa]">{group.title}</p>
              <ul className="mt-3 space-y-2 text-sm">
                {group.links.map((link) => (
                  <li key={link.href}>
                    <a href={link.href} className="text-[#E5553C] hover:text-white">
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
      <div className="border-t border-white/10">
        <p className="mx-auto max-w-6xl px-6 py-4 text-sm text-[#888]">
          © {new Date().getFullYear()} Uthabiti Africa & Collaborative Action for Childcare. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
