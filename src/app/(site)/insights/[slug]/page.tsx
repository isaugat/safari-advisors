import Image from "next/image";
import { notFound } from "next/navigation";
import { postBySlug, posts, slugify } from "@/content/site";
import { ArrowLink } from "@/components/Sections";

export const dynamicParams = false;
export const generateStaticParams = () => posts.map((p) => ({ slug: slugify(p.title) }));

export async function generateMetadata({ params }: PageProps<"/insights/[slug]">) {
  const p = postBySlug((await params).slug);
  return p ? { title: p.title, description: p.description, openGraph: { images: [p.image] } } : {};
}

export default async function Post({ params }: PageProps<"/insights/[slug]">) {
  const p = postBySlug((await params).slug);
  if (!p) notFound();
  return (
    <>
      <section className="bg-tint">
        <div className="container-x max-w-3xl py-14">
          <ArrowLink href="/insights">All insights</ArrowLink>
          <p className="mt-8 text-sm">{p.date}</p>
          <h1 className="mt-2 text-4xl leading-tight md:text-5xl">{p.title}</h1>
          <p className="mt-4 text-lg">{p.description}</p>
        </div>
      </section>
      <article className="container-x max-w-3xl py-12 pb-24">
        <Image src={p.image} alt="" width={1200} height={675} priority className="aspect-video w-full rounded-xl object-cover" />
        {/* Trusted HTML from our own content files */}
        <div className="prose-lite mt-8" dangerouslySetInnerHTML={{ __html: p.content }} />
      </article>
    </>
  );
}
