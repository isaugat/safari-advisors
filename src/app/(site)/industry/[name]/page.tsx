import Link from "next/link";
import { notFound } from "next/navigation";
import { industries, serviceLabels, site } from "@/content/site";
import { industryDetails } from "@/content/industry-details";
import { Blue, Faq, Illustration, PageHero, SectionHead, Steps } from "@/components/Sections";
import { CallbackForm } from "@/components/Forms";
import { PopupButton } from "@/components/Popups";

export const dynamicParams = false;
export const generateStaticParams = () => industries.map((i) => ({ name: i.name }));

export async function generateMetadata({ params }: PageProps<"/industry/[name]">) {
  const { name } = await params;
  const i = industries.find((x) => x.name === name);
  return i ? { title: `${i.heading1} ${i.heading2}`, description: i.subcontent } : {};
}

const cardIcons = [
  "M4 7h16M4 12h16M4 17h10",
  "M3 17l6-6 4 4 8-8M15 7h6v6",
  "M12 3v18M7 8h7.5a3 3 0 0 1 0 6H8",
];

export default async function IndustryPage({ params }: PageProps<"/industry/[name]">) {
  const { name } = await params;
  const i = industries.find((x) => x.name === name);
  if (!i) notFound();
  const d = industryDetails[name];

  return (
    <>
      <PageHero
        crumbs={`Industries / ${i.heading1}`}
        aside={<Illustration src={`/illustrations/${name}.svg`} />}
        title={<><Blue>{i.heading1}</Blue> {i.heading2}</>}
        intro={
          <>
            <p className="mb-6 text-2xl font-semibold text-ink">{i.subheading}</p>
            {/* Trusted HTML from our own content files */}
            <div className="prose-lite text-[15px]" dangerouslySetInnerHTML={{ __html: i.content }} />
          </>
        }
      >
        <div className="mt-6 flex flex-wrap gap-3">
          <a href="#callback" className="btn px-11">Get Started</a>
          <a href={`tel:${site.phone.replace(/\s/g, "")}`} className="btn-outline px-7">Call {site.phone}</a>
        </div>
      </PageHero>

      <section className="reveal container-x py-20 text-center md:py-24">
        <SectionHead title={`Our Services for ${i.heading1} Businesses`}>{i.subcontent}</SectionHead>
        <div className="grid gap-5 text-left md:grid-cols-3">
          {i.cards.map((c, n) => (
            <div key={c.title} className="card-lift px-7 py-9">
              <span className="grid size-14 place-items-center rounded-full bg-brand text-white">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden><path d={cardIcons[n % cardIcons.length]} /></svg>
              </span>
              <h3 className="mt-4.5 mb-2 text-[22px]">{c.title}</h3>
              <p className="text-sm leading-relaxed">{c.content}</p>
            </div>
          ))}
        </div>
        <PopupButton popup="connect" className="btn-outline mt-12">Let&apos;s Talk</PopupButton>
      </section>

      <section className="bg-[#f7f9fc]">
        <div className="reveal container-x py-20 md:py-24">
          <SectionHead title="Challenges we solve">The money problems we see most often in this industry, and what we do about each one.</SectionHead>
          <div className="grid gap-5 md:grid-cols-2">
            {d.problems.map(([problem, fix]) => (
              <div key={problem} className="card-lift p-7">
                <p className="text-[13px] font-semibold tracking-[0.06em] text-red-700 uppercase">The problem</p>
                <h3 className="mt-2 mb-3.5 text-xl">{problem}</h3>
                <p className="text-[13px] font-semibold tracking-[0.06em] text-brand uppercase">How we fix it</p>
                <p className="mt-2 text-[15px] leading-relaxed">{fix}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="reveal container-x py-20 md:py-24">
        <SectionHead title="How we work with you">A simple process. You always know what happens next and who is responsible.</SectionHead>
        <Steps
          items={[
            { title: "Free discovery call", text: "30 minutes to understand your business, team and goals." },
            { title: "Financial health check", text: `We look at ${d.review}, and list what needs fixing first.` },
            { title: "Set-up and clean-up", text: "We put the right accounts, routines and any overdue filings in order." },
            { title: "Monthly support", text: "Ongoing bookkeeping, filings and a clear report, with a call to plan ahead." },
          ]}
        />
      </section>

      <section id="callback" className="scroll-mt-20 bg-[#f2f3f5]">
        <div className="reveal container-x py-16 md:py-20">
          <div className="flex flex-wrap rounded-xl bg-white">
            <div className="flex-[1_1_420px] border-[#e6e8ee] p-8 md:border-r md:p-12">
              <h2 className="section-title text-brand">Request a Callback</h2>
              <p className="mt-2.5 mb-7 max-w-md text-sm leading-relaxed">Leave your details and one of our advisers will call you back shortly.</p>
              <CallbackForm service={i.name} />
            </div>
            <div className="flex-[1_1_380px] p-8 md:p-12">
              <h2 className="section-title">Why Choose Us?</h2>
              <p className="mt-2.5 mb-6 text-sm">We simplify {i.heading1.toLowerCase()} finances, so you can focus on scaling.</p>
              {i.whyChoose.map((w, n) => (
                <details key={w.title} open={n === 0} className="group border-b border-ink">
                  <summary className="flex min-h-14 cursor-pointer list-none items-center justify-between gap-4 py-2 text-lg font-semibold text-ink [&::-webkit-details-marker]:hidden">
                    {w.title}
                    <span className="grid size-7 shrink-0 place-items-center rounded-full bg-ink text-white transition group-open:rotate-180">
                      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" aria-hidden><path d="M6 9l6 6 6-6" /></svg>
                    </span>
                  </summary>
                  <p className="pb-4 text-sm leading-relaxed">{w.content}</p>
                </details>
              ))}
            </div>
          </div>
        </div>
      </section>

      <Faq items={d.faqs}>Short answers to what {i.heading1} businesses ask us.</Faq>

      <section className="container-x pb-20 text-center md:pb-24">
        <h2 className="mb-4 text-base">Services these businesses use most</h2>
        <ul className="flex flex-wrap justify-center gap-2.5">
          {d.related.map((s) => (
            <li key={s}><Link href={`/services/${s}`} className="pill-link">{serviceLabels[s]}</Link></li>
          ))}
        </ul>
      </section>
    </>
  );
}
