import Image from "next/image";
import Link from "next/link";
import { industries, packages, serviceLabels, site } from "@/content/site";
import { NewsletterForm } from "./Forms";
import { PopupButton } from "./Popups";
import { socials } from "./Sections";

const tel = `tel:${site.phone.replace(/\s/g, "")}`;

export default function Footer() {
  return (
    <footer className="text-white">
      <section className="relative overflow-hidden bg-[#0b1a48]">
        <Image src="/connectBg.png" alt="" fill sizes="100vw" className="object-cover opacity-55" />
        <div className="reveal container-x relative pt-16 pb-12 text-center">
          <p className="text-[15px] text-[#c9d6f5]">Let&apos;s Talk. Let&apos;s Grow.</p>
          <h2 className="mt-2 mb-7 text-4xl text-white">Let&apos;s Connect</h2>
          <PopupButton popup="connect" className="inline-block border border-white px-11 py-3.5 text-[15px] transition hover:bg-white hover:text-ink">
            Request a Call-Back
          </PopupButton>
          <div className="mt-12 flex flex-wrap items-center justify-between gap-6 text-left">
            <div>
              <p className="mb-1.5 text-sm text-[#c9d6f5]">For more info mail us</p>
              <a href={`mailto:${site.email}`} className="font-semibold hover:underline">{site.email}</a>
            </div>
            <div className="flex gap-3">
              {socials.map((s) => (
                <a key={s.name} href={s.href} target="_blank" rel="noopener noreferrer" aria-label={`${s.name} (opens in a new tab)`} className="grid size-11 place-items-center rounded-full transition hover:bg-white hover:text-ink">
                  {s.icon}
                </a>
              ))}
            </div>
            <div className="sm:text-right">
              <a href={tel} className="mb-1.5 block text-[15px] hover:underline">{site.phone}</a>
              <p className="font-semibold">{site.address}</p>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-brand">
        <div className="container-x pt-12">
          <div className="flex flex-wrap items-end justify-between gap-8 border-b border-white/35 pb-10">
            <div className="max-w-xl">
              <h2 className="mb-2.5 text-3xl leading-tight text-white md:text-4xl">Stay Ahead with Expert Insights</h2>
              <p className="text-[15px] leading-relaxed">Monthly notes on tax deadlines, compliance changes and growth, straight to your inbox.</p>
            </div>
            <NewsletterForm />
          </div>
          <div className="grid gap-10 py-12 text-[15px] sm:grid-cols-2 lg:grid-cols-[1fr_1fr_1.6fr_1fr]">
            <div>
              <Image src="/Vectorlogo.png" alt="" width={64} height={64} className="brightness-0 invert" />
              <p className="mt-2.5 text-sm font-extrabold tracking-[0.04em]">SAFARI ADVISOR</p>
            </div>
            <div>
              <p className="mb-3.5 text-lg font-semibold">Industries</p>
              <ul className="space-y-3">
                {industries.map((i) => (
                  <li key={i.name}><Link href={`/industry/${i.name}`} className="hover:underline">{i.heading1}</Link></li>
                ))}
              </ul>
            </div>
            <div>
              <p className="mb-3.5 text-lg font-semibold">Services</p>
              <ul className="grid gap-3 sm:grid-cols-2">
                {packages.flatMap((p) => p.services).map((s) => (
                  <li key={s}><Link href={`/services/${s}`} className="hover:underline">{serviceLabels[s]}</Link></li>
                ))}
              </ul>
            </div>
            <div>
              <p className="mb-3.5 text-lg font-semibold">Insights</p>
              <ul className="space-y-3">
                <li><Link href="/insights" className="hover:underline">Blogs</Link></li>
                <li><Link href="/insights/career" className="hover:underline">Careers</Link></li>
                <li><Link href="/whoweare" className="hover:underline">Who we are</Link></li>
                <li><Link href="/contacts" className="hover:underline">Contact</Link></li>
              </ul>
            </div>
          </div>
        </div>
        <div className="bg-ink">
          <p className="container-x py-4.5 text-[13px] text-[#c9d6f5]">© {new Date().getFullYear()} {site.name}. All rights reserved.</p>
        </div>
      </section>
    </footer>
  );
}
