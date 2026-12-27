import { ExternalLink } from "lucide-react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CtaBand, Eyebrow, PageHero } from "@/components/site/blocks";
import { buttonVariants } from "@/components/ui/button";
import { caseStudies, getCaseStudy, projects } from "@/lib/work";

export const dynamicParams = false;
export const generateStaticParams = () => caseStudies.map(({ slug }) => ({ slug }));

export async function generateMetadata({ params }: PageProps<"/work/[slug]">): Promise<Metadata> {
  const study = getCaseStudy((await params).slug);
  return study ? { title: study.title, description: study.summary } : {};
}

export default async function CaseStudyPage({ params }: PageProps<"/work/[slug]">) {
  const study = getCaseStudy((await params).slug);
  if (!study) notFound();
  const project = projects.find((p) => p.id === study.slug)!;
  const [client, headline] = study.title.split(" — ");

  return (
    <>
      <PageHero
        eyebrow={<Eyebrow>{project.category}</Eyebrow>}
        title={`${client}:`}
        accent={headline}
        lead={study.summary}
      >
        <a
          href={study.link}
          target="_blank"
          rel="noopener noreferrer"
          className={buttonVariants({ size: "cta", variant: "outline" })}
        >
          Visit {client} <ExternalLink />
        </a>
      </PageHero>
      <div className="border-b">
        <dl className="shell grid grid-cols-2 gap-y-8 py-10 lg:grid-cols-4">
          {study.stats.map((s) => (
            <div key={s.label} className="flex flex-col-reverse gap-1">
              <dt className="text-dim text-sm">{s.label}</dt>
              <dd className="text-heading text-4xl font-bold tracking-tighter">{s.value}</dd>
            </div>
          ))}
        </dl>
      </div>
      <article className="shell">
        {study.sections.map((s, i) => (
          <section
            key={s.title}
            className="grid gap-5 border-b py-[clamp(44px,5vw,72px)] last:border-0 lg:grid-cols-[1fr_1.7fr] lg:gap-16"
          >
            <div>
              <p className="font-label text-pink text-xs tracking-widest">0{i + 1}</p>
              <h2 className="text-heading mt-2 text-3xl font-bold tracking-tight">{s.title}</h2>
            </div>
            <div className="text-muted-foreground flex max-w-[68ch] flex-col gap-5 text-[17px] leading-relaxed">
              {s.body.map((p) => (
                <p key={p} className="whitespace-pre-line">
                  {p}
                </p>
              ))}
            </div>
          </section>
        ))}
      </article>
      <CtaBand title="Got a project" accent="like this one?" action="Start a conversation" />
    </>
  );
}
