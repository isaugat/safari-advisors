import Image from "next/image";
import { Blue, PageHero, socials } from "@/components/Sections";
import { EnquiryForm } from "@/components/Forms";
import { site } from "@/content/site";

export const metadata = { title: "Contact" };

const tel = site.phone.replace(/\s/g, "");
const row = "flex min-h-11 items-center gap-3.5 text-[15px] text-ink";

export default function Contacts() {
  return (
    <>
      <PageHero
        eyebrow="Contact us"
        title={<>Let&apos;s <Blue>Connect</Blue></>}
        intro="Partner with us to simplify your finances, scale your business and achieve long-term growth."
        aside={
          <div className="relative mx-auto hidden h-[380px] w-[300px] shrink-0 md:block" aria-hidden>
            <div className="absolute top-1/2 left-1/2 size-[220px] -translate-1/2 rounded-full bg-brand" />
            <Image src="/hand.png" alt="" width={232} height={594} priority className="absolute top-0 left-1/2 h-[380px] w-auto -translate-x-1/2" />
          </div>
        }
      />

      <section className="reveal container-x flex flex-wrap items-start gap-14 py-16 pb-24">
        <div className="min-w-0 flex-[999_1_460px]">
          <h2 className="text-4xl font-semibold">Get in Touch</h2>
          <p className="mt-2.5 mb-8 max-w-md leading-relaxed">Have questions or need financial guidance? Fill out the form and our team will reach out soon.</p>
          <EnquiryForm />
        </div>
        <aside className="flex-[1_1_300px] rounded-[14px] border border-[#9cc2f2] bg-tint p-7">
          <h2 className="text-3xl font-semibold">Contact us</h2>
          <p className="mt-1.5 mb-4 text-sm">We reply within one working day.</p>
          <a href={`tel:${tel}`} className={`${row} hover:text-brand`}>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden><path d="M5 3h4l2 5-2.5 1.5a11 11 0 0 0 6 6L16 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 5a2 2 0 0 1 2-2" /></svg>
            {site.phone}
          </a>
          <a href={`https://wa.me/${tel.replace("+", "")}`} target="_blank" rel="noopener noreferrer" className={`${row} hover:text-brand`}>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden><path d="M3 21l1.6-4.8A9 9 0 1 1 12 21a9 9 0 0 1-4.3-1.1z" /></svg>
            WhatsApp us
          </a>
          <a href={`mailto:${site.email}`} className={`${row} hover:text-brand`}>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden><rect x="3" y="5" width="18" height="14" rx="2" /><path d="M3 7l9 6 9-6" /></svg>
            {site.email}
          </a>
          <p className={row}>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden><path d="M12 21s-7-6.2-7-11.5a7 7 0 0 1 14 0C19 14.8 12 21 12 21z" /><circle cx="12" cy="9.5" r="2.5" /></svg>
            {site.address}
          </p>
          {socials.map((s) => (
            <a key={s.name} href={s.href} target="_blank" rel="noopener noreferrer" aria-label={`${s.name} (opens in a new tab)`} className={`${row} hover:text-brand`}>
              {s.icon}
              {s.name}
            </a>
          ))}
          <iframe
            title="Office location map"
            src="https://www.google.com/maps?q=Anamnagar,Kathmandu&output=embed"
            className="mt-4 aspect-[4/3] w-full rounded-lg border-0"
            loading="lazy"
          />
        </aside>
      </section>
    </>
  );
}
