"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, ArrowUp, ChevronDown } from "lucide-react";

const aboutLinks = [
  { href: "/about", label: "About ACF" },
  { href: "/journey", label: "Our journey" },
  { href: "/ACFKigali2025", label: "ACF Kigali 2025" },
  { href: "/acf-mombasa-2026", label: "ACF Mombasa 2026" },
];

const ugandaLinks = [
  { href: "/acfuganda2027", label: "Overview" },
  { href: "/pillars", label: "Investment pillars" },
  { href: "/investment-agenda", label: "Investment agenda" },
  { href: "/young-parents", label: "Young parents" },
  { href: "/participate", label: "Participate" },
];

const topLinks = [
  { href: "/programme", label: "Programme" },
  { href: "/call-for-papers", label: "Papers" },
  { href: "/call-for-session-proposals", label: "Proposals" },
  { href: "/partners", label: "Partners" },
  { href: "/resources", label: "Resources" },
  { href: "/news", label: "News" },
  { href: "/contact", label: "Contact" },
];

function DesktopMenu({ label, links, pathname, onNavigate }) {
  const active = links.some((link) => pathname === link.href);
  return (
    <div className="group relative shrink-0">
      <button
        type="button"
        className={`flex items-center gap-1 px-1 py-2 font-semibold whitespace-nowrap xl:px-1.5 ${
          active ? "text-[#E5553C]" : "text-gray-700 group-hover:text-[#E5553C]"
        }`}
      >
        {label}
        <ChevronDown size={14} />
      </button>
      <div className="invisible absolute left-0 top-full z-20 min-w-56 pt-2 opacity-0 transition group-hover:visible group-hover:opacity-100">
        <div className="rounded-xl bg-white p-2 shadow-xl ring-1 ring-gray-100">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={onNavigate}
              className="block rounded-lg px-4 py-2.5 text-sm font-semibold text-gray-700 hover:bg-gray-50 hover:text-[#E5553C]"
            >
              {link.label}
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}

export default function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [showTop, setShowTop] = useState(false);
  const [aboutOpen, setAboutOpen] = useState(false);
  const [ugandaOpen, setUgandaOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 20);
      setShowTop(window.scrollY > 300);
    };
    const onResize = () => {
      if (window.innerWidth >= 768) setOpen(false);
    };
    window.addEventListener("scroll", onScroll);
    window.addEventListener("resize", onResize);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onResize);
    };
  }, []);

  const closeMenus = () => {
    setOpen(false);
    setAboutOpen(false);
    setUgandaOpen(false);
  };

  const linkClass = (href) =>
    `shrink-0 px-1 py-2 font-semibold whitespace-nowrap xl:px-1.5 ${
      pathname === href ? "text-[#E5553C]" : "text-gray-700 hover:text-[#E5553C]"
    }`;

  return (
    <>
      <header
        className={`fixed w-full z-50 bg-white transition-all duration-300 ${
          scrolled ? "shadow-md" : ""
        }`}
      >
        <div
          className={`flex w-full items-center gap-2 px-3 transition-all duration-300 sm:px-4 lg:gap-3 lg:px-5 ${
            scrolled ? "py-2" : "py-3"
          }`}
        >
          <Link href="/" className="flex shrink-0 items-center rounded-lg bg-[#124126] px-2 py-1.5">
            <img
              src="/uganda2027/acf-uganda-logo-white.png"
              alt="Africa Childcare Forum Uganda 2027"
              className="h-10 w-auto max-w-[130px] object-contain sm:h-11"
            />
          </Link>

          <nav className="hidden min-w-0 flex-1 items-center justify-end gap-x-0.5 text-[12px] lg:flex xl:gap-x-1 xl:text-[13.5px]">
            <Link href="/" className={linkClass("/")}>
              Home
            </Link>
            <DesktopMenu label="About" links={aboutLinks} pathname={pathname} onNavigate={closeMenus} />
            <DesktopMenu label="Uganda 2027" links={ugandaLinks} pathname={pathname} onNavigate={closeMenus} />
            {topLinks.map((link) => (
              <Link key={link.href} href={link.href} className={linkClass(link.href)}>
                {link.label}
              </Link>
            ))}
          </nav>

          <div className="relative z-20 ml-auto flex shrink-0 items-center gap-2 lg:ml-2 lg:gap-3">
            <Link
              href="/pay"
              className={`hidden whitespace-nowrap px-1 py-2 text-[12px] font-semibold md:inline-flex xl:text-[13.5px] ${
                pathname === "/pay" ? "text-[#E5553C]" : "text-gray-700 hover:text-[#E5553C]"
              }`}
            >
              Pay Invoice
            </Link>
            <Link
              href="/event-register"
              className="whitespace-nowrap rounded-lg bg-[#E5553C] px-3 py-2 text-[12px] font-semibold text-white shadow transition hover:bg-[#cc4a35] xl:px-4 xl:text-[13.5px]"
            >
              Register 2027
            </Link>
            <button
              className="text-gray-700 lg:hidden"
              onClick={() => setOpen(!open)}
              aria-label={open ? "Close menu" : "Open menu"}
            >
              {open ? <X size={28} /> : <Menu size={28} />}
            </button>
          </div>
        </div>

        {open && (
          <div className="bg-white shadow-lg lg:hidden">
            <div className="space-y-4 px-6 py-6 text-base">
              <Link href="/" onClick={closeMenus} className="block font-semibold text-gray-700">
                Home
              </Link>
              <div>
                <button
                  type="button"
                  onClick={() => setAboutOpen((value) => !value)}
                  className="flex w-full items-center justify-between font-semibold text-gray-700"
                >
                  About
                  <ChevronDown size={16} />
                </button>
                {aboutOpen && (
                  <div className="mt-2 space-y-2 pl-3">
                    {aboutLinks.map((link) => (
                      <Link key={link.href} href={link.href} onClick={closeMenus} className="block text-gray-600">
                        {link.label}
                      </Link>
                    ))}
                  </div>
                )}
              </div>
              <div>
                <button
                  type="button"
                  onClick={() => setUgandaOpen((value) => !value)}
                  className="flex w-full items-center justify-between font-semibold text-gray-700"
                >
                  Uganda 2027
                  <ChevronDown size={16} />
                </button>
                {ugandaOpen && (
                  <div className="mt-2 space-y-2 pl-3">
                    {ugandaLinks.map((link) => (
                      <Link key={link.href} href={link.href} onClick={closeMenus} className="block text-gray-600">
                        {link.label}
                      </Link>
                    ))}
                  </div>
                )}
              </div>
              {topLinks.map((link) => (
                <Link key={link.href} href={link.href} onClick={closeMenus} className="block font-semibold text-gray-700">
                  {link.label}
                </Link>
              ))}
              <Link href="/pay" onClick={closeMenus} className="block font-semibold text-gray-700">
                Pay Invoice
              </Link>
              <Link
                href="/event-register"
                onClick={closeMenus}
                className="block rounded-lg bg-[#E5553C] py-3 text-center font-semibold text-white"
              >
                Register for Uganda 2027
              </Link>
            </div>
          </div>
        )}
      </header>

      <div className="h-[4.75rem] sm:h-[5.25rem]" aria-hidden />

      {showTop && (
        <button
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          className="fixed bottom-6 right-6 z-50 rounded-full bg-[#E5553C] p-3 text-white shadow-lg hover:bg-[#cc4a35]"
        >
          <ArrowUp size={20} />
        </button>
      )}
    </>
  );
}
