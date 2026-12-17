import Image from "next/image";
import Link from "next/link";
import { industries, testimonials } from "@/content/site";
import { Packages } from "@/components/Sections";
import IndustryTabs from "@/components/IndustryTabs";
import { PopupButton } from "@/components/Popups";
import ClientLogos from "@/components/ClientLogos";

const stripHtml = (html: string) => html.replace(/<[^>]+>/g, "").replace(/&apos;/g, "'").replace(/\s+/g, " ").trim();

const tabs = industries.map((i) => ({
  name: i.name,
  label: i.heading1,
  title: i.subheading,
  body: stripHtml(i.content),
  points: i.cards.map((c) => c.content),
}));

const pills = [
  { label: "Launch Smart", pos: "left-[24%] bottom-[72px]", delay: "0.9s", blue: false },
  { label: "Scale Faster", pos: "left-[63%] bottom-[96px]", delay: "1.3s", blue: false },
  { label: "Grow Global", pos: "right-[4%] bottom-[188px]", delay: "1.7s", blue: true },
];

export default function Home() {
  return (
    <>
      <section className="relative overflow-hidden bg-[#141a3c] md:h-[560px]">
        <Image src="/HerosectionSafari.jpg" alt="" fill priority sizes="100vw" className="zoom-out object-cover" />
        <div className="absolute inset-0 bg-[rgba(16,22,58,0.5)]" />
        <div className="relative mx-auto max-w-[900px] px-6 pt-20 pb-16 text-center text-white md:pt-[120px]">
          <p className="rise mb-3.5 text-lg text-[#e6eeff] md:text-xl">Empowering businesses with financial expertise.</p>
          <h1 className="rise text-4xl leading-[1.12] font-extrabold text-white [animation-delay:0.12s] md:text-6xl">
            Smart <span className="text-sky">Financial Solutions</span>
            <br />
            <span className="font-normal">To</span> Maximize Profits.
          </h1>
          <div className="rise mt-8 [animation-delay:0.24s]"><PopupButton popup="book" className="btn">Book a free appointment</PopupButton></div>
        </div>
        {/* Rising line and pills: decoration, desktop only */}
        <svg viewBox="0 0 1440 240" preserveAspectRatio="none" aria-hidden className="draw pointer-events-none absolute inset-x-0 bottom-0 hidden h-60 w-full md:block">
          <path d="M0 240 L340 132 L920 112 L1250 0 L1440 0" fill="none" stroke="#fff" strokeWidth="1.5" strokeOpacity="0.8" vectorEffect="non-scaling-stroke" />
        </svg>
        {pills.map((p) => (
          <span
            key={p.label}
            aria-hidden
            style={{ animationDelay: p.delay }}
            className={`pop absolute hidden rounded-full px-4 py-2 text-lg font-medium shadow-[0_6px_20px_rgba(0,0,0,0.25)] md:block ${p.pos} ${p.blue ? "bg-brand text-white" : "bg-white text-ink"}`}
          >
            {p.label}
          </span>
        ))}
      </section>

      <section className="reveal container-x py-14">
        <div className="flex flex-wrap items-end justify-between gap-6 rounded-lg bg-gradient-to-r from-ink to-[#3a49b0] px-8 py-9 text-white md:px-10">
          <div>
            <span className="inline-block rounded-sm bg-white px-3 py-1.5 text-xs font-medium text-ink">What we do best</span>
            <h2 className="mt-7 mb-2 text-3xl text-white">Virtual CFO</h2>
            <p className="max-w-sm text-lg leading-snug text-[#dfe6ff]">Senior financial leadership that aligns with your business goals, without a full-time salary.</p>
          </div>
          <Link href="/services/virtual-cfo" className="group flex items-center gap-3 text-[15px] font-medium hover:underline">
            Explore Virtual CFO
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden className="transition group-hover:translate-x-1"><path d="M5 12h14M13 6l6 6-6 6" /></svg>
          </Link>
        </div>
      </section>

      <section className="bg-tint">
        <div className="reveal container-x py-16 text-center">
          <h2 className="section-title">Trusted by 100+ Startups, Scale-ups and Enterprises</h2>
          <p className="mx-auto mt-3 mb-9 max-w-2xl text-lg leading-snug">We&apos;re proud to support innovative businesses, helping them turn ideas into reality and achieve success.</p>
          <ClientLogos />
        </div>
      </section>

      <Packages />

      <section className="bg-navy text-white">
        <div className="reveal container-x py-20">
          <h2 className="section-title text-white">Industries We Serve</h2>
          <p className="mt-3 mb-10 max-w-xl leading-relaxed text-[#c9d6f5]">Financial services built around the needs of each industry, from compliance to growth strategy.</p>
          <IndustryTabs items={tabs} />
        </div>
      </section>

      {testimonials.length > 0 && (
        <section className="reveal container-x py-20">
          <h2 className="section-title text-center">Clients and Testimonials</h2>
          <p className="mt-2.5 mb-12 text-center text-lg">What our clients say about us.</p>
          <div className="space-y-12">
            {testimonials.map((t) => (
              <figure key={t.author} className="md:flex md:items-center">
                <div className="relative z-10 mx-auto -mb-10 aspect-[4/3] bg-[#5f86c4] w-[calc(100%-3rem)] max-w-[360px] shrink-0 md:my-8 md:-mr-10 md:ml-7 md:w-[360px] md:max-w-[36%]">
                  <Image src={t.photo} alt={t.author} fill sizes="360px" className="object-cover mix-blend-luminosity" />
                </div>
                <div className="bg-[#eef4fc] px-6 pt-18 pb-10 md:flex-1 md:py-12 md:pr-12 md:pl-24">
                  <svg width="36" height="32" viewBox="0 0 36 32" fill="#1f2655" aria-hidden><path d="M0 0h14v14L8 32H2l4-18H0zM20 0h14v14l-6 18h-6l4-18h-6z" /></svg>
                  <h3 className="mt-6 mb-4 text-[26px] leading-[1.3] font-bold text-ink"><span className="text-[#2f6fdb]">{t.highlight}</span> {t.title}</h3>
                  <blockquote className="max-w-[520px] text-[15px] leading-relaxed">{t.quote}</blockquote>
                  <figcaption className="mt-6">
                    <p className="text-xl font-semibold text-ink">{t.author}</p>
                    <p className="text-sm">{t.company}</p>
                  </figcaption>
                </div>
              </figure>
            ))}
          </div>
        </section>
      )}
    </>
  );
}
