"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, ArrowUp, ChevronDown } from "lucide-react";

const menus = [
  {
    label: "ACF Uganda 2027",
    href: "/acfuganda2027",
    links: [
      { href: "/acfuganda2027", label: "The 2027 Forum" },
      { href: "/pillars", label: "Investment pillars" },
      { href: "/investment-agenda", label: "Investment agenda" },
      { href: "/programme", label: "Programme and speakers" },
      { href: "/call-for-papers", label: "Call for papers" },
      { href: "/call-for-session-proposals", label: "Session proposals" },
      { href: "/participate", label: "Participate" },
      { href: "/partners", label: "Partners" },
      { href: "/young-parents", label: "Young parents" },
      { href: "/pay", label: "Pay an invoice" },
      { href: "/contact", label: "Contact the secretariat" },
    ],
  },
  {
    label: "Our Journey",
    href: "/journey",
    links: [
      { href: "/journey", label: "The journey so far" },
      { href: "/about", label: "About ACF" },
      { href: "/ACFKigali2025", label: "ACF Kigali 2025" },
      { href: "/acf-mombasa-2026", label: "ACF Mombasa 2026" },
    ],
  },
  {
    label: "Future Forums & Events",
    href: "/future-forums",
    links: [
      { href: "/future-forums", label: "A continuing platform" },
      { href: "/future-forums#nigeria", label: "ACF Nigeria 2029" },
      { href: "/future-forums#eswatini", label: "ACF Eswatini 2030" },
    ],
  },
  {
    label: "Knowledge Hub",
    href: "/knowledge",
    links: [
      { href: "/knowledge", label: "Knowledge Hub" },
      { href: "/resources", label: "Resources" },
      { href: "/news", label: "News and media" },
      { href: "/blog", label: "Blog" },
      { href: "/accountability", label: "Accountability" },
    ],
  },
];

function DesktopMenu({ menu, pathname, onNavigate, align = "left" }) {
  const active = pathname === menu.href || menu.links.some((link) => pathname === link.href);
  return (
    <div className="group relative shrink-0">
      <Link
        href={menu.href}
        className={`inline-flex h-10 items-center gap-1 whitespace-nowrap rounded-md px-2 text-[15px] font-semibold leading-none min-[1280px]:px-2.5 ${
          active ? "text-[#E5553C]" : "text-gray-700 group-hover:text-[#E5553C]"
        }`}
      >
        {menu.label}
        <ChevronDown size={14} className="shrink-0 opacity-70" />
      </Link>
      <div
        className={`invisible absolute top-full z-20 min-w-64 pt-2 opacity-0 transition group-hover:visible group-hover:opacity-100 ${
          align === "right" ? "right-0" : "left-0"
        }`}
      >
        <div className="rounded-xl bg-white p-2 shadow-xl ring-1 ring-gray-100">
          {menu.links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={onNavigate}
              className="block rounded-lg px-4 py-3 text-base font-semibold text-gray-700 hover:bg-gray-50 hover:text-[#E5553C]"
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
  const [openMenu, setOpenMenu] = useState("");

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 20);
      setShowTop(window.scrollY > 300);
    };
    const onResize = () => {
      if (window.innerWidth >= 1040) setOpen(false);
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
    setOpenMenu("");
  };

  const homeActive = pathname === "/";

  return (
    <>
      <header className={`sticky top-0 z-50 w-full border-b border-gray-100 bg-white transition-all duration-300 ${scrolled ? "shadow-md" : ""}`}>
        <div className="mx-auto flex h-16 w-full max-w-[1600px] items-center gap-4 px-4 sm:px-6 min-[1040px]:h-[4.5rem] min-[1040px]:gap-8 min-[1040px]:px-8">
          <Link href="/" className="flex h-12 shrink-0 items-center rounded-lg bg-[#124126] px-2.5">
            <img
              src="/uganda2027/acf-uganda-logo-white.png"
              alt="Africa Childcare Forum"
              className="h-9 w-auto object-contain"
            />
          </Link>

          <nav className="hidden min-w-0 flex-1 items-center justify-center min-[1040px]:flex">
            <Link
              href="/"
              className={`inline-flex h-10 shrink-0 items-center whitespace-nowrap rounded-md px-2 text-[15px] font-semibold leading-none min-[1280px]:px-2.5 ${
                homeActive ? "text-[#E5553C]" : "text-gray-700 hover:text-[#E5553C]"
              }`}
            >
              Home
            </Link>
            {menus.map((menu) => (
              <DesktopMenu
                key={menu.href}
                menu={menu}
                pathname={pathname}
                onNavigate={closeMenus}
                align={menu.href === "/knowledge" || menu.href === "/future-forums" ? "right" : "left"}
              />
            ))}
          </nav>

          <div className="ml-auto flex shrink-0 items-center gap-3 min-[1040px]:ml-0">
            <Link
              href="/event-register"
              className="inline-flex h-11 items-center whitespace-nowrap rounded-lg bg-[#E5553C] px-5 text-[15px] font-bold leading-none tracking-wide text-white shadow-sm transition hover:bg-[#cc4a35]"
            >
              Register
            </Link>
            <button
              className="inline-flex h-11 w-11 items-center justify-center text-gray-700 min-[1040px]:hidden"
              onClick={() => setOpen(!open)}
              aria-label={open ? "Close menu" : "Open menu"}
            >
              {open ? <X size={26} /> : <Menu size={26} />}
            </button>
          </div>
        </div>

        {open && (
          <div className="border-t border-gray-100 bg-white shadow-lg min-[1040px]:hidden">
            <div className="space-y-4 px-6 py-6 text-lg">
              <Link href="/" onClick={closeMenus} className="block font-semibold text-gray-700">
                Home
              </Link>
              {menus.map((menu) => (
                <div key={menu.href}>
                  <button
                    type="button"
                    onClick={() => setOpenMenu((current) => (current === menu.href ? "" : menu.href))}
                    className="flex w-full items-center justify-between font-semibold text-gray-700"
                  >
                    {menu.label}
                    <ChevronDown size={16} />
                  </button>
                  {openMenu === menu.href && (
                    <div className="mt-2 space-y-2 pl-3">
                      {menu.links.map((link) => (
                        <Link key={link.href} href={link.href} onClick={closeMenus} className="block text-gray-600">
                          {link.label}
                        </Link>
                      ))}
                    </div>
                  )}
                </div>
              ))}
              <Link
                href="/event-register"
                onClick={closeMenus}
                className="block rounded-lg bg-[#E5553C] py-3 text-center text-lg font-bold text-white"
              >
                Register
              </Link>
            </div>
          </div>
        )}
      </header>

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
