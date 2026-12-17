import type { MetadataRoute } from "next";
import { industries, posts, services, site, slugify } from "@/content/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = [
    "",
    "/whoweare",
    "/insights",
    "/insights/career",
    "/contacts",
    ...services.map((s) => `/services/${s.name}`),
    ...industries.map((i) => `/industry/${i.name}`),
    ...posts.map((p) => `/insights/${slugify(p.title)}`),
  ];
  return paths.map((p) => ({ url: `${site.url}${p}` }));
}
