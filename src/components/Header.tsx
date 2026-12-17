"use client";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { PopupButton } from "./Popups";
import { industries, packages, serviceLabels } from "@/content/site";

const links = [
  { href: "/whoweare", label: "Who we are" },
  { href: "/insights", label: "Insights & Guides" },
];
const allServices = packages.flatMap((p) => p.services);

function Briefcase() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden className="shrink-0 text-brand">
      <rect x="3" y="7" width="18" height="13" rx="2" />
      <path d="M8 7V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" />
    </svg>
  );
}

export default function Header() {
  const pathname = usePathname();
  // Menu stays open only on the page it was opened on, so navigating closes it.
  const [openAt, setOpenAt] = useState<string | null>(null);
  const open = openAt === pathname;

  return (
    <header className="sticky top-0 z-50 bg-white shadow-[0_1px_0_#e6e8ee,0_4px_16px_rgba(31,38,85,0.06)]">
      <div className="container-x flex h-[72px] items-center justify-between gap-6">
        <div className="flex items-center gap-10">
          <Link href="/" className="flex items-center gap-2 text-sm font-extrabold tracking-[0.04em] text-ink">
            <Image src="/Vectorlogo.png" alt="" width={26} height={26} />
            SAFARI ADVISOR
          </Link>

          <nav className="hidden items-center gap-8 text-[15px] text-ink lg:flex" aria-label="Main">
            {/* key remounts on navigation so a focused link doesn't keep the menu open */}
            <div key={pathname} className="group flex h-[72px] items-center">
              <button className="nav-link flex items-center gap-1.5 group-focus-within:text-brand group-hover:bg-[length:100%_2px] group-hover:text-brand" aria-haspopup="true">
                What we do
                <svg width="12" height="12" viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden>
                  <path d="M3 4.5l3 3 3-3" />
                </svg>
              </button>
              <div className="invisible absolute inset-x-0 top-full border-t border-line/60 bg-white opacity-0 shadow-[0_24px_40px_rgba(31,38,85,0.12)] transition group-focus-within:visible group-focus-within:opacity-100 group-hover:visible group-hover:opacity-100">
                <div className="container-x grid grid-cols-2 gap-12 pt-8 pb-10">
                  <div>
                    <p className="mb-4 border-b border-line/60 pb-3.5 text-[17px]">Featured by Industry</p>
                    <ul className="grid grid-cols-3 gap-x-4 gap-y-1.5 text-sm">
                      {industries.map((i) => (
                        <li key={i.name}>
                          <Link href={`/industry/${i.name}`} className="flex items-center gap-2.5 py-2.5 transition hover:translate-x-1 hover:text-brand">
                            <Briefcase /> {i.heading1}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div>
                    <p className="mb-4 border-b border-line/60 pb-3.5 text-[17px]">Services We Offer</p>
                    <ul className="grid grid-cols-3 gap-x-4 gap-y-1.5 text-sm">
                      {allServices.map((s) => (
                        <li key={s}>
                          <Link href={`/services/${s}`} className="block py-2.5 transition hover:translate-x-1 hover:text-brand">{serviceLabels[s]}</Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            </div>
            {links.map((l) => (
              <Link key={l.href} href={l.href} className={`nav-link ${pathname === l.href ? "font-semibold" : ""}`}>
                {l.label}
              </Link>
            ))}
          </nav>
        </div>

        <div className="hidden items-center gap-7 lg:flex">
          <Link href="/insights/career" className="nav-link text-[15px] font-medium text-brand">Careers</Link>
          <PopupButton popup="connect" className="btn px-5 py-3">Let&apos;s Connect</PopupButton>
        </div>

        <button
          className="grid size-11 place-items-center text-ink lg:hidden"
          aria-expanded={open}
          aria-controls="mobile-nav"
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpenAt(open ? null : pathname)}
        >
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden>
            {open ? <path d="M6 6l12 12M18 6L6 18" /> : <path d="M4 7h16M4 12h16M4 17h16" />}
          </svg>
        </button>
      </div>

      {open && (
        <nav id="mobile-nav" className="container-x max-h-[calc(100vh-72px)] overflow-y-auto border-t border-line/60 pb-6 lg:hidden" aria-label="Mobile">
          <p className="mt-5 mb-2 text-sm font-semibold text-ink">Services</p>
          <ul className="grid grid-cols-2 gap-x-4 text-sm">
            {allServices.map((s) => (
              <li key={s}><Link href={`/services/${s}`} className="block py-2">{serviceLabels[s]}</Link></li>
            ))}
          </ul>
          <p className="mt-5 mb-2 text-sm font-semibold text-ink">Industries</p>
          <ul className="grid grid-cols-2 gap-x-4 text-sm">
            {industries.map((i) => (
              <li key={i.name}><Link href={`/industry/${i.name}`} className="block py-2">{i.heading1}</Link></li>
            ))}
          </ul>
          <ul className="mt-4 border-t border-line text-[17px] text-ink">
            {[...links, { href: "/insights/career", label: "Careers" }].map((l) => (
              <li key={l.href} className="border-b border-line"><Link href={l.href} className="block py-3.5">{l.label}</Link></li>
            ))}
          </ul>
          <PopupButton popup="connect" className="btn mt-5 w-full">Let&apos;s Connect</PopupButton>
        </nav>
      )}
    </header>
  );
}
