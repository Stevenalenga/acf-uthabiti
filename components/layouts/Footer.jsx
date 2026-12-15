const links = [
  { href: "/about", label: "About ACF" },
  { href: "/journey", label: "Our journey" },
  { href: "/acfuganda2027", label: "ACF Uganda 2027" },
  { href: "/pillars", label: "Investment pillars" },
  { href: "/investment-agenda", label: "Investment agenda" },
  { href: "/programme", label: "Programme and speakers" },
  { href: "/call-for-papers", label: "Call for papers" },
  { href: "/call-for-session-proposals", label: "Session proposals" },
  { href: "/participate", label: "Participate" },
  { href: "/partners", label: "Partners" },
  { href: "/resources", label: "Knowledge and resources" },
  { href: "/news", label: "News and media" },
  { href: "/contact", label: "Contact" },
  { href: "/accountability", label: "Accountability" },
  { href: "/privacy", label: "Privacy notice" },
  { href: "/terms", label: "Website terms" },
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
        <div>
          <p className="text-sm font-semibold uppercase tracking-wide text-[#aaa]">Quick links</p>
          <ul className="mt-4 grid grid-cols-2 gap-x-6 gap-y-2 text-sm">
            {links.map((link) => (
              <li key={link.href}>
                <a href={link.href} className="text-[#E5553C] hover:text-white">
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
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
