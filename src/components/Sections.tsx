import Image from "next/image";
import Link from "next/link";
import { packages, serviceLabels, site } from "@/content/site";

// Light-blue page hero. `aside` puts a picture on the right; without it the text is centred.
export function PageHero({
  crumbs,
  eyebrow,
  title,
  intro,
  aside,
  children,
}: {
  crumbs?: string;
  eyebrow?: string;
  title: React.ReactNode;
  intro?: React.ReactNode;
  aside?: React.ReactNode;
  children?: React.ReactNode;
}) {
  return (
    <section className="overflow-hidden bg-tint">
      <div className={`rise container-x flex flex-wrap items-center gap-12 py-16 md:py-24 ${aside ? "" : "justify-center text-center"}`}>
        <div className={aside ? "flex-[1_1_420px]" : "max-w-3xl"}>
          {crumbs && <nav aria-label="Breadcrumb" className="mb-4 text-sm text-ink"><Link href="/" className="underline hover:text-brand">Home</Link> / {crumbs}</nav>}
          {eyebrow && <p className="eyebrow mb-4">{eyebrow}</p>}
          <h1 className="text-4xl leading-[1.15] md:text-[52px]">{title}</h1>
          {intro && <div className={`mt-6 text-base leading-relaxed ${aside ? "max-w-xl" : "mx-auto max-w-2xl"}`}>{intro}</div>}
          {children}
        </div>
        {aside}
      </div>
    </section>
  );
}

export const Blue = ({ children }: { children: React.ReactNode }) => <span className="text-brand">{children}</span>;

// Section title with a line under it, centred
export function SectionHead({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="mx-auto mb-12 max-w-2xl text-center">
      <h2 className="section-title">{title}</h2>
      <p className="mt-3 leading-relaxed">{children}</p>
    </div>
  );
}

// Hero picture, hidden on phones
export const Illustration = ({ src }: { src: string }) => (
  <Image src={src} alt="" width={440} height={342} loading="eager" className="hidden h-auto w-full max-w-[440px] flex-[1_1_340px] md:block" />
);

// Numbered cards
export function Steps({ items }: { items: { title?: string; text: string }[] }) {
  return (
    <ol className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
      {items.map((s, n) => (
        <li key={s.text} className="card-lift p-7">
          <span className="grid h-8.5 w-10 place-items-center bg-ink text-sm font-semibold text-white">{String(n + 1).padStart(2, "0")}</span>
          {s.title && <h3 className="mt-4.5 text-[19px]">{s.title}</h3>}
          <p className={s.title ? "mt-1.5 text-[15px] leading-relaxed" : "mt-4.5 leading-relaxed text-ink"}>{s.text}</p>
        </li>
      ))}
    </ol>
  );
}

export function Faq({ items, children }: { items: [string, string][]; children: React.ReactNode }) {
  return (
    <section className="reveal mx-auto max-w-4xl px-5 py-20 sm:px-6 md:py-24">
      <SectionHead title="Frequently asked questions">{children}</SectionHead>
      {items.map(([q, a]) => (
        <details key={q} className="group border-b border-line">
          <summary className="flex min-h-11 cursor-pointer list-none items-center justify-between gap-4 py-4.5 text-lg font-semibold text-ink transition hover:text-brand [&::-webkit-details-marker]:hidden">
            {q}
            <span aria-hidden className="text-[26px] leading-none font-normal transition group-open:rotate-45">+</span>
          </summary>
          <p className="max-w-3xl pb-5 text-[15px] leading-relaxed">{a}</p>
        </details>
      ))}
    </section>
  );
}

const CheckBadge = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" aria-hidden className="shrink-0">
    <path fill="#1f2655" d="M12 1l2.6 2.2 3.4-.4.9 3.3 3 1.7-1.2 3.2 1.2 3.2-3 1.7-.9 3.3-3.4-.4L12 23l-2.6-2.2-3.4.4-.9-3.3-3-1.7L3.3 13 2.1 9.8l3-1.7.9-3.3 3.4.4z" />
    <path d="M7.5 12.2l3 3 6-6.2" fill="none" stroke="#fff" strokeWidth="2.2" />
  </svg>
);

// "What we do": the three packages
export function Packages() {
  return (
    <section className="reveal container-x py-20 text-center md:py-24">
      <SectionHead title="What we do">Expert financial solutions to drive growth, ensure compliance and optimize profitability.</SectionHead>
      <div className="grid gap-7 text-left md:grid-cols-3">
        {packages.map((p) => (
          <article key={p.title} className="card-lift flex flex-col gap-5 p-7">
            <Image src={p.image} alt="" width={320} height={220} className="h-48 w-full object-contain" />
            <h3 className="text-2xl lg:text-3xl">{p.title}</h3>
            <ul className="space-y-2.5 text-[15px]">
              {p.services.map((s) => (
                <li key={s} className="flex items-center gap-2.5"><CheckBadge /><Link href={`/services/${s}`} className="transition hover:text-brand">{serviceLabels[s]}</Link></li>
              ))}
            </ul>
            <Link href={`/services/${p.services[0]}`} className="btn mt-auto rounded-full">{p.cta}</Link>
          </article>
        ))}
      </div>
      <Link href="/whoweare#services" className="btn mt-12 px-9">See all 12 services</Link>
    </section>
  );
}

export function ArrowLink({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <Link href={href} className="inline-flex items-center gap-1 text-sm font-medium text-brand hover:text-ink">
      {children} <span aria-hidden>→</span>
    </Link>
  );
}

export const socials = [
  {
    name: "Facebook",
    href: site.facebook,
    icon: <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden><path d="M14 8h3V4h-3a4 4 0 0 0-4 4v2H8v4h2v8h4v-8h3l1-4h-4V8z" /></svg>,
  },
  {
    name: "Instagram",
    href: site.instagram,
    icon: <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden><rect x="3" y="3" width="18" height="18" rx="5" /><circle cx="12" cy="12" r="4" /></svg>,
  },
];
