import Link from "next/link";
import { notFound } from "next/navigation";
import { packages, serviceLabels, services, site } from "@/content/site";
import { serviceDetails } from "@/content/service-details";
import { Blue, Faq, Illustration, PageHero, SectionHead, Steps } from "@/components/Sections";
import { CallbackForm } from "@/components/Forms";
import { PopupButton } from "@/components/Popups";

export const dynamicParams = false;
export const generateStaticParams = () => services.map((s) => ({ name: s.name }));

export async function generateMetadata({ params }: PageProps<"/services/[name]">) {
  const { name } = await params;
  const s = services.find((x) => x.name === name);
  return s ? { title: serviceLabels[name], description: s.description.replace(/\s+/g, " ").trim().slice(0, 160) } : {};
}

const audienceIcons = [
  "M12 3l2.5 5 5.5.8-4 3.9.9 5.5-4.9-2.6-4.9 2.6.9-5.5-4-3.9 5.5-.8z", // star
  "M3 12a9 9 0 1 0 18 0 9 9 0 0 0-18 0zM3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18", // globe
  "M4 21V9l8-6 8 6v12M9 21v-6h6v6M3 21h18", // building
];

export default async function ServicePage({ params }: PageProps<"/services/[name]">) {
  const { name } = await params;
  const s = services.find((x) => x.name === name);
  const group = packages.find((p) => p.services.includes(name));
  if (!s || !group) notFound();
  const d = serviceDetails[name];

  return (
    <>
      <PageHero
        crumbs={`${group.title} / ${serviceLabels[name]}`}
        title={<>{s.title1.trim()} <Blue>{s.title2}</Blue></>}
        intro={s.description.replace(/\s+/g, " ").trim()}
        aside={<Illustration src={name === "registration" ? "/illustrations/registration.svg" : group.image} />}
      >
        <div className="mt-8 flex flex-wrap gap-3">
          <PopupButton popup="book" service={name} className="btn">Book a free consultation</PopupButton>
          <a href={`tel:${site.phone.replace(/\s/g, "")}`} className="btn-outline px-7">Call {site.phone}</a>
        </div>
      </PageHero>

      <section className="reveal container-x pt-20 md:pt-24">
        <SectionHead title="Who this is for">If you see yourself here, we can help.</SectionHead>
        <div className="grid gap-5 md:grid-cols-3">
          {d.audience.map(([who, why], n) => (
            <div key={who} className="card-lift px-7 py-8">
              <span className="grid size-14 place-items-center rounded-full bg-brand text-white">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" aria-hidden><path d={audienceIcons[n]} /></svg>
              </span>
              <h3 className="mt-4.5 mb-2 text-[21px]">{who}</h3>
              <p className="text-[15px] leading-relaxed">{why}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="reveal container-x py-20 md:py-24">
        <SectionHead title="What we do for you">What is included when you work with us.</SectionHead>
        <Steps items={s.todo.map((text) => ({ text }))} />
      </section>

      <section className="bg-[#f7f9fc]">
        <div className="reveal container-x grid gap-12 py-20 md:grid-cols-2 md:py-24">
          <div>
            <h2 className="text-3xl">Documents you will need</h2>
            <p className="mt-2.5 mb-6 text-[15px] leading-relaxed">A typical list. We send you a checklist for your exact case after the first call.</p>
            <ul className="space-y-3 text-[15px] text-ink">
              {d.needs.map((x) => (
                <li key={x} className="flex items-start gap-3">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" aria-hidden className="mt-0.5 shrink-0 text-brand"><path d="M5 12.5l4.5 4.5L19 7.5" /></svg>
                  {x}
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h2 className="text-3xl">Typical timeline</h2>
            <p className="mt-2.5 mb-6 text-[15px] leading-relaxed">{d.timelineNote ?? "Timing depends on your case. We agree dates with you before we start."}</p>
            <ol className="ml-2 border-l-2 border-[#c9d6f5]">
              {d.timeline.map(([when, what]) => (
                <li key={when} className="relative pb-6 pl-7 last:pb-0">
                  <span aria-hidden className="absolute top-0.5 -left-[9px] size-4 rounded-full bg-brand ring-4 ring-tint" />
                  <p className="text-[13px] font-semibold tracking-[0.06em] text-brand uppercase">{when}</p>
                  <p className="mt-1 text-ink">{what}</p>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      <section className="reveal container-x pt-20 md:pt-24">
        <div className="flex flex-wrap items-center justify-between gap-6 rounded-lg border border-line bg-white px-7 py-8 shadow-[10px_10px_0_#1f2655] md:px-9">
          <div>
            <p className="mb-1.5 text-[13px] font-semibold tracking-[0.08em] text-brand uppercase">Part of the {group.title}</p>
            <h2 className="text-[22px]">The package also covers:</h2>
          </div>
          <ul className="flex flex-wrap gap-2.5">
            {group.services.filter((x) => x !== name).map((x) => (
              <li key={x}><Link href={`/services/${x}`} className="pill-link">{serviceLabels[x]}</Link></li>
            ))}
          </ul>
        </div>
      </section>

      <Faq items={d.faqs}>Short answers to what clients ask us about {serviceLabels[name]}.</Faq>

      <section id="callback" className="scroll-mt-20 bg-navy text-white">
        <div className="reveal container-x grid gap-10 py-16 md:grid-cols-[1fr_1.2fr] md:py-20">
          <div>
            <h2 className="section-title text-white">Ready to get started?</h2>
            <p className="mt-3 max-w-md leading-relaxed text-[#c9d6f5]">Tell us about your business and we&apos;ll recommend the right next step in a free first call.</p>
          </div>
          <div className="rounded-xl bg-white p-7 text-body md:p-9">
            <CallbackForm service={name} />
          </div>
        </div>
      </section>
    </>
  );
}
