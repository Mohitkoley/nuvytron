import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { CtaBand, Eyebrow, PageHero } from "@/components/site/blocks";
import { cn } from "@/lib/utils";
import { projects } from "@/lib/work";

export const metadata: Metadata = {
  title: "Case Studies",
  description: "From apps with 100K+ downloads to high-converting storefronts: here's what we've shipped.",
};

export default function WorkPage() {
  return (
    <>
      <PageHero
        eyebrow={<Eyebrow>Case studies</Eyebrow>}
        title="Building future-proof"
        accent="digital products."
        lead="From apps with 100K+ downloads to high-converting storefronts, here's what we've shipped."
      />
      <section className="shell section grid gap-5 md:grid-cols-2">
        {projects.map((p, i) => (
          <Link
            key={p.id}
            href={p.href}
            target={p.external ? "_blank" : undefined}
            rel={p.external ? "noopener noreferrer" : undefined}
            className="panel flex flex-col overflow-hidden"
          >
            <div className="glow-horizon relative aspect-[720/352] border-b">
              <Image
                src={p.image}
                alt={`${p.client} ${p.name}`}
                fill
                priority={i < 2}
                sizes="(min-width: 768px) 50vw, 100vw"
                className={cn(p.imageFit === "cover" ? "object-cover" : "object-contain p-8")}
              />
            </div>
            <div className="flex flex-1 flex-col gap-3 p-6">
              <p className="font-label text-blue text-xs font-medium tracking-wider uppercase">{p.category}</p>
              <h2 className="text-heading text-2xl font-bold tracking-tight">
                {p.client} <span className="text-dim font-medium">{p.name}</span>
              </h2>
              <p className="text-muted-foreground leading-relaxed">{p.headline}</p>
              <p className="mt-auto flex flex-wrap items-center justify-between gap-3 pt-3 text-sm">
                <span className="font-semibold">{p.outcome}</span>
                <span className="text-blue font-bold">{p.cta} →</span>
              </p>
            </div>
          </Link>
        ))}
      </section>
      <CtaBand
        title="Want to be"
        accent="on this page?"
        body="We're selective about who we work with, which means every project gets our full attention."
        action="Start a conversation"
      />
    </>
  );
}
