import { jobs } from "@/content/site";
import { Blue, PageHero } from "@/components/Sections";
import { ApplicationForm } from "@/components/Forms";

export const metadata = { title: "Careers" };

export default function Careers() {
  return (
    <>
      <PageHero
        eyebrow="Careers"
        title={<>Grow with a team that does <Blue>real work</Blue></>}
        intro="We hire CAs, semi-qualified accountants and finance graduates who like clean numbers and clear answers."
      />
      <section className="reveal container-x grid gap-12 py-16 pb-24 md:grid-cols-[1fr_1.3fr]">
        <div>
          <h2 className="text-3xl">Open roles</h2>
          {jobs.length === 0 ? (
            <p className="mt-4 leading-relaxed">No open roles right now. Send us your CV anyway and we&apos;ll reach out when something fits.</p>
          ) : (
            <ul className="mt-6 space-y-5">
              {jobs.map((j) => (
                <li key={j.slug} className="rounded-lg border border-line p-5">
                  <p className="font-semibold text-ink">{j.title}</p>
                  <p className="text-xs">{j.type}</p>
                  <p className="mt-2 text-sm">{j.summary}</p>
                </li>
              ))}
            </ul>
          )}
        </div>
        <div className="rounded-xl border border-line p-7 md:p-9">
          <h2 className="text-3xl">Apply</h2>
          <div className="mt-6">
            <ApplicationForm />
          </div>
        </div>
      </section>
    </>
  );
}
