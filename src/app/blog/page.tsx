import type { Metadata } from "next";
import Link from "next/link";
import { CtaBand, Eyebrow, PageHero } from "@/components/site/blocks";
import { formatDate, posts } from "@/lib/posts";
import { fill } from "@/lib/site";

export const metadata: Metadata = {
  title: "Blog",
  description: "Practical guides on growth systems, apps, conversion, and AI automation for founders and operators.",
};

export default function BlogPage() {
  return (
    <>
      <PageHero
        eyebrow={<Eyebrow>Blog</Eyebrow>}
        title="Growth systems, apps,"
        accent="and AI automation."
        lead="Practical guides for founders and operators who need better conversion, faster product shipping, and automation that removes real bottlenecks."
      />
      <section className="shell section grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {posts.map((p) => (
          <Link key={p.slug} href={`/blog/${p.slug}`} className="panel flex flex-col gap-3 p-6">
            <p className="font-label flex flex-wrap items-center gap-x-3 text-xs">
              <span className="text-blue font-medium">{p.category}</span>
              <span className="text-dim">{formatDate(p.date)}</span>
            </p>
            <h2 className="text-heading text-xl leading-snug font-semibold tracking-tight">{fill(p.title)}</h2>
            <p className="text-muted-foreground text-[15px] leading-relaxed">{fill(p.excerpt)}</p>
            <span className="text-dim mt-auto pt-3 text-sm">{p.readTime}</span>
          </Link>
        ))}
      </section>
      <CtaBand />
    </>
  );
}
