import { ArrowRight, Check, Quote } from "lucide-react";
import Link from "next/link";
import { Hero } from "@/components/home/hero";
import { Outcomes } from "@/components/home/outcomes";
import { ServiceMap } from "@/components/home/service-map";
import { AuditSection } from "@/components/site/audit-section";
import { CtaBand, Eyebrow } from "@/components/site/blocks";
import { buttonVariants } from "@/components/ui/button";
import { bottlenecks, plans, stats, testimonials } from "@/content/home";
import { serviceGroups, services, shortLabels } from "@/lib/services";
import { cn } from "@/lib/utils";
import { projects } from "@/lib/work";

export default function HomePage() {
  const [lead, ...otherQuotes] = testimonials;
  return (
    <>
      <Hero />
      <Outcomes projects={projects} />

      <section className="border-t">
        <div className="shell section">
          <div className="reveal flex max-w-3xl flex-col gap-4">
            <Eyebrow tone="pink">Growth bottlenecks</Eyebrow>
            <h2 className="h2">
              Sound familiar? <span className="grad">There is a faster, smarter way to grow.</span>
            </h2>
            <p className="lead max-w-2xl">
              We find the highest-leverage fix, ship it, measure the result, and keep moving.
            </p>
          </div>
          <ol className="reveal mt-10 border-b">
            {bottlenecks.map((b, i) => (
              <li
                key={b.title}
                className="grid grid-cols-[28px_1fr] gap-x-4 gap-y-1.5 border-t py-6 lg:grid-cols-[72px_minmax(0,1fr)_minmax(0,1.6fr)] lg:items-baseline"
              >
                <span className="font-label text-pink text-xs tracking-widest">0{i + 1}</span>
                <h3 className="text-heading text-xl font-semibold">{b.title}</h3>
                <p className="text-muted-foreground col-start-2 lg:col-start-3">{b.body}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section id="services" className="glow-center border-t">
        <div className="shell section">
          <div className="reveal mx-auto mb-14 flex max-w-3xl flex-col items-center gap-4 text-center">
            <Eyebrow>What we do</Eyebrow>
            <h2 className="h2">
              One partner. <span className="grad">Every growth lever.</span>
            </h2>
            <p className="lead">
              We build fast websites, mobile apps, growth systems, and AI workflows that connect directly to conversion,
              retention, and operating speed.
            </p>
          </div>
          <ServiceMap
            stages={serviceGroups.map((g) => ({
              id: g.id,
              name: g.name,
              tint: g.tint,
              items: g.services.map((s) => ({ slug: s.slug, name: shortLabels[s.slug][0], tag: shortLabels[s.slug][1] })),
            }))}
          />
          <div className="mt-12 flex flex-col justify-center gap-3 sm:flex-row">
            <Link href="/contact" className={buttonVariants({ size: "cta" })}>
              Get free strategy call
            </Link>
            <Link href="/services" className={buttonVariants({ size: "cta", variant: "outline" })}>
              See all {services.length} services
            </Link>
          </div>
        </div>
      </section>

      <section className="border-t">
        <div className="shell section grid gap-14 lg:grid-cols-2 lg:gap-0">
          <div className="reveal flex flex-col justify-between gap-10 lg:border-r lg:pr-16">
            <div className="flex flex-col gap-4">
              <Eyebrow tone="pink">Track record</Eyebrow>
              <h2 className="h2">
                Shipped, measured, <span className="grad">and still growing.</span>
              </h2>
            </div>
            <dl className="grid grid-cols-2 gap-x-6 gap-y-9">
              {stats.map((s) => (
                <div key={s.label} className="flex flex-col-reverse gap-1.5">
                  <dt className="text-dim text-sm">{s.label}</dt>
                  <dd className="text-heading text-5xl font-bold tracking-tighter">{s.value}</dd>
                </div>
              ))}
            </dl>
          </div>
          <figure className="reveal flex flex-col justify-center gap-6 lg:pl-16">
            <Quote aria-hidden className="text-pink size-10" />
            <blockquote className="text-heading text-[clamp(22px,2vw,30px)] leading-snug font-medium tracking-tight">
              {lead.quote}
            </blockquote>
            <figcaption>
              <span className="block font-semibold">{lead.name}</span>
              <span className="text-dim text-sm">{lead.company}</span>
            </figcaption>
          </figure>
        </div>
        <div className="shell grid gap-5 pb-[clamp(56px,6.7vw,96px)] md:grid-cols-3">
          {otherQuotes.map((t) => (
            <figure key={t.name} className="panel reveal flex flex-col justify-between gap-6 p-6">
              <blockquote className="text-muted-foreground leading-relaxed">{t.quote}</blockquote>
              <figcaption>
                <span className="block font-semibold">{t.name}</span>
                <span className="text-dim text-sm">{t.company}</span>
              </figcaption>
            </figure>
          ))}
        </div>
      </section>

      <section id="pricing" className="glow-center border-t">
        <div className="shell section">
          <div className="reveal mb-12 flex max-w-3xl flex-col gap-4">
            <Eyebrow>Pricing</Eyebrow>
            <h2 className="h2">
              Transparent pricing. <span className="grad">No surprises.</span>
            </h2>
            <p className="lead">
              Choose a focused audit, a product build, or an ongoing growth partnership. We scope around outcomes, not
              vague retainers.
            </p>
          </div>
          <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-4">
            {plans.map((p) => (
              <div key={p.name} data-active={p.featured} className="panel reveal flex flex-col p-6">
                <h3 className={cn("font-label text-sm font-medium", p.featured ? "text-pink" : "text-blue")}>{p.name}</h3>
                <p className="mt-4 flex items-baseline gap-1">
                  <span className="text-heading text-4xl font-bold tracking-tighter">{p.price}</span>
                  <span className="text-dim text-sm">{p.period}</span>
                </p>
                <p className="text-muted-foreground mt-3 text-[15px] leading-relaxed">{p.blurb}</p>
                <ul className="mt-6 mb-8 flex flex-col gap-3 border-t pt-6 text-[15px]">
                  {p.features.map((f) => (
                    <li key={f} className="flex gap-3">
                      <Check aria-hidden className="text-blue mt-1 size-4 shrink-0" />
                      {f}
                    </li>
                  ))}
                </ul>
                <Link
                  href={`/contact?plan=${p.name}`}
                  className={cn(buttonVariants({ size: "cta", variant: p.featured ? "default" : "outline" }), "mt-auto w-full")}
                >
                  Choose {p.name}
                </Link>
              </div>
            ))}
          </div>
          <p className="text-dim mt-8 flex flex-wrap items-center gap-x-2 text-sm">
            We take on 5 new clients per month.
            <Link href="/free-website-audit" className="text-blue inline-flex items-center gap-1 py-1 font-bold hover:underline">
              Get your free audit <ArrowRight className="size-3.5" />
            </Link>
          </p>
        </div>
      </section>

      <AuditSection />
      <CtaBand />
    </>
  );
}
