import { Check } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CtaBand, Eyebrow, PageHero } from "@/components/site/blocks";
import { buttonVariants } from "@/components/ui/button";
import { getGroupOf, getService, services } from "@/lib/services";

export const dynamicParams = false;
export const generateStaticParams = () => services.map(({ slug }) => ({ slug }));

export async function generateMetadata({ params }: PageProps<"/services/[slug]">): Promise<Metadata> {
  const service = getService((await params).slug);
  return service ? { title: service.title, description: service.summary } : {};
}

export default async function ServicePage({ params }: PageProps<"/services/[slug]">) {
  const service = getService((await params).slug);
  if (!service) notFound();
  const group = getGroupOf(service);
  const related = group.services.filter((s) => s.slug !== service.slug);

  return (
    <>
      <PageHero
        eyebrow={
          <Link href={`/services#${group.id}`} className="hover:underline">
            <Eyebrow>{group.name}</Eyebrow>
          </Link>
        }
        title={service.title}
        lead={service.summary}
      >
        <Link href={`/contact?service=${service.slug}`} className={buttonVariants({ size: "cta" })}>
          Talk to an expert
        </Link>
      </PageHero>

      <section>
        <div className="shell section grid gap-10 lg:grid-cols-[1fr_1.6fr]">
          <h2 className="h2">
            What&apos;s <span className="grad">included.</span>
          </h2>
          <ul className="grid border-t sm:grid-cols-2 sm:gap-x-10">
            {service.includes.map((item) => (
              <li key={item} className="flex items-start gap-3 border-b py-4">
                <Check aria-hidden className="text-blue mt-1 size-4 shrink-0" />
                {item}
              </li>
            ))}
          </ul>
        </div>
      </section>

      {service.benefits.length > 0 && (
        <section className="glow-center border-t">
          <div className="shell section">
            <h2 className="h2 mb-10">
              Why it <span className="grad">pays off.</span>
            </h2>
            <div className="grid gap-5 md:grid-cols-3">
              {service.benefits.map((b) => (
                <div key={b.title} className="panel p-6">
                  <h3 className="text-heading text-xl font-semibold tracking-tight">{b.title}</h3>
                  <p className="text-muted-foreground mt-3 leading-relaxed">{b.body}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      <section className="border-t">
        <div className="shell section">
          <h2 className="font-label text-blue mb-5 text-[15px] font-medium">More in {group.name}</h2>
          <div className="flex flex-wrap gap-2.5">
            {related.map((s) => (
              <Link
                key={s.slug}
                href={`/services/${s.slug}`}
                className="bg-fill hover:border-ring rounded-full border px-4 py-2 text-sm font-medium"
              >
                {s.label}
              </Link>
            ))}
          </div>
        </div>
      </section>
      <CtaBand href={`/contact?service=${service.slug}`} />
    </>
  );
}
