import Image from "next/image";
import Link from "next/link";
import { packages, serviceLabels, stats, team } from "@/content/site";
import { Blue, PageHero } from "@/components/Sections";
import { PopupButton } from "@/components/Popups";

export const metadata = { title: "Who we are" };

const allServices = packages.flatMap((p) => p.services);

const statIcons = [
  "M3 7a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2zM3 10h18M8 3v4M16 3v4", // calendar
  "M4 21V9h6v12M10 21V4h10v17M4 21h16", // buildings
  "M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zM8 14s1.5 2 4 2 4-2 4-2M9 9h.01M15 9h.01", // smile
  "M9 11.5a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7zM2.5 20c.5-3.5 3.2-5.5 6.5-5.5s6 2 6.5 5.5M16 4.5a3.5 3.5 0 0 1 0 7M18 14.8c2 .8 3.2 2.6 3.5 5.2", // people
];

export default function WhoWeAre() {
  return (
    <>
      <PageHero
        eyebrow="Who We Are"
        title={<>Comprehensive <Blue>Financial Solutions</Blue> for Every Industry</>}
        intro="We are chartered accountants and finance professionals helping Nepal's businesses navigate challenges and scale. From tax compliance to cash flow management, we simplify your finances so you can focus on growth."
        aside={<Image src="/whoweare.png" alt="Advisors presenting a growth chart" width={773} height={773} priority className="w-full max-w-[440px] flex-[1_1_320px]" />}
      />

      <section id="services" className="reveal mx-auto max-w-[1100px] scroll-mt-20 px-6 py-20 text-center md:py-24">
        <h2 className="section-title">Our Team Specializes In</h2>
        <p className="mx-auto mt-3 mb-12 max-w-xl leading-relaxed">Tailored financial services that help businesses manage their finances, scale effectively and stay compliant.</p>
        <ol className="grid gap-x-8 gap-y-5 text-left sm:grid-cols-2 lg:grid-cols-3">
          {allServices.map((s, i) => (
            <li key={s}>
              <Link href={`/services/${s}`} className="flex items-center gap-3 text-base text-ink transition hover:translate-x-1 hover:text-brand">
                <span className="grid h-6 w-7 shrink-0 place-items-center bg-ink text-[11px] font-semibold text-white">
                  {String(i + 1).padStart(2, "0")}
                </span>
                {serviceLabels[s]}
              </Link>
            </li>
          ))}
        </ol>
        <PopupButton popup="connect" className="btn-outline mt-12">Let&apos;s Talk</PopupButton>
      </section>

      <section className="bg-navy">
        <ul className="reveal mx-auto grid max-w-[1000px] grid-cols-2 gap-5 px-6 py-14 md:grid-cols-4">
          {stats.map((s, i) => (
            <li key={s.label} className="bg-[#f2f4f7] px-4 py-7 text-center text-ink">
              <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#414651" strokeWidth="1.6" aria-hidden className="mx-auto">
                <path d={statIcons[i % statIcons.length]} />
              </svg>
              <p className="mt-3.5 mb-1 text-3xl font-bold">{s.value}</p>
              <p className="text-sm text-body">{s.label}</p>
            </li>
          ))}
        </ul>
      </section>

      <section className="reveal container-x py-20 text-center md:py-24">
        <h2 className="section-title mb-10">Our Leadership</h2>
        <div className="mx-auto grid max-w-3xl gap-8 sm:grid-cols-2">
          {team.map((m) => (
            <figure key={m.name}>
              <Image src={m.image} alt={m.name} width={400} height={420} className="aspect-[1/1.05] w-full rounded-[10px] bg-brand object-cover object-top" />
              <figcaption className="mt-3.5">
                <p className="text-xl font-bold text-ink">{m.name}</p>
                <p className="text-sm">{m.role}</p>
              </figcaption>
            </figure>
          ))}
        </div>
      </section>
    </>
  );
}
