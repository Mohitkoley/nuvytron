import type { Metadata } from "next";
import Link from "next/link";
import { CtaBand, Eyebrow, PageHero } from "@/components/site/blocks";
import { serviceGroups, services } from "@/lib/services";

export const metadata: Metadata = {
  title: "Services",
  description: "Websites, mobile apps, AI automation, performance marketing, ecommerce, publishing, and cloud services.",
};

export default function ServicesPage() {
  return (
    <>
      <PageHero
        eyebrow={<Eyebrow>Services</Eyebrow>}
        title="One partner."
        accent="Every growth lever."
        lead={`${services.length} services across ${serviceGroups.length} areas, from the first line of code to the campaign that brings customers in.`}
      >
        <nav aria-label="Service areas" className="mt-3 flex flex-wrap gap-2.5">
          {serviceGroups.map((g) => (
            <a
              key={g.id}
              href={`#${g.id}`}
              className="font-label bg-fill hover:border-ring rounded-full border px-4 py-2 text-[13px] font-medium"
            >
              {g.name}
            </a>
          ))}
        </nav>
      </PageHero>
      {serviceGroups.map((g) => (
        <section key={g.id} id={g.id} className="border-b last-of-type:border-0">
          <div className="shell section">
            <div className="mb-9 flex flex-col gap-3">
              <Eyebrow tone={g.tint}>{g.blurb}</Eyebrow>
              <h2 className="h2">{g.name}</h2>
            </div>
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {g.services.map((s) => (
                <Link key={s.slug} href={`/services/${s.slug}`} className="panel flex flex-col gap-3 p-6">
                  <h3 className="text-heading text-lg leading-snug font-semibold tracking-tight">{s.label}</h3>
                  <p className="text-muted-foreground text-[15px] leading-relaxed">{s.summary}</p>
                  <span aria-hidden className="text-blue mt-auto pt-2 text-sm font-bold">
                    Learn more →
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </section>
      ))}
      <CtaBand />
    </>
  );
}
