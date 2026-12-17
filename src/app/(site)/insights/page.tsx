import Image from "next/image";
import Link from "next/link";
import { posts, slugify } from "@/content/site";
import { Blue, PageHero } from "@/components/Sections";

export const metadata = { title: "Insights & guides" };

export default function Insights() {
  return (
    <>
      <PageHero
        eyebrow="Blogs"
        title={<>Resources That Will <Blue>Help You!</Blue></>}
        intro="Expert insights, industry trends and financial strategies to help your business grow."
      />
      <section className="reveal container-x grid gap-7 py-16 pb-24 sm:grid-cols-2 lg:grid-cols-3">
        {posts.map((p) => (
          <article key={p.id} className="card-lift relative flex flex-col p-3.5 pb-6">
            <Image src={p.image} alt="" width={600} height={412} className="aspect-[16/11] w-full rounded object-cover" />
            <p className="mt-4 mb-1.5 text-xs">{p.date}</p>
            <h2 className="text-xl leading-snug">
              {/* The link covers the whole card */}
              <Link href={`/insights/${slugify(p.title)}`} className="after:absolute after:inset-0 hover:text-brand">{p.title}</Link>
            </h2>
            <p className="mt-2.5 text-sm leading-relaxed">{p.description}</p>
          </article>
        ))}
      </section>
    </>
  );
}
