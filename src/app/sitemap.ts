import type { MetadataRoute } from "next";
import { posts } from "@/lib/posts";
import { services } from "@/lib/services";
import { site } from "@/lib/site";
import { caseStudies } from "@/lib/work";

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = [
    "",
    "/services",
    "/work",
    "/about",
    "/blog",
    "/contact",
    "/free-website-audit",
    "/privacy-policy",
    ...services.map((s) => `/services/${s.slug}`),
    ...caseStudies.map((c) => `/work/${c.slug}`),
  ];
  return [
    ...paths.map((p) => ({ url: `${site.url}${p}` })),
    ...posts.map((p) => ({ url: `${site.url}/blog/${p.slug}`, lastModified: p.date })),
  ];
}
