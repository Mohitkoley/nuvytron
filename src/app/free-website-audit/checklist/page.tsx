import type { Metadata } from "next";
import { checkCount, checklist } from "@/content/checklist";
import { site } from "@/lib/site";

// Print source for public/downloads/website-audit-checklist.pdf. See the README to regenerate it.
export const metadata: Metadata = { title: "Website Audit Checklist", robots: { index: false } };

export default function ChecklistPage() {
  return (
    <article className="mx-auto max-w-3xl px-6 py-14 print:p-0">
      <p className="font-label text-blue text-sm font-medium">{site.name} free resource</p>
      <h1 className="h1 mt-2">The Website Audit Checklist</h1>
      <p className="lead mt-3">
        Is your website actually converting? Run through these {checkCount} checks, the same framework we use on every
        client audit.
      </p>
      {checklist.map((s) => (
        <section key={s.title} className="mt-9">
          <h2 className="text-violet break-after-avoid border-b pb-2 text-xl font-bold tracking-tight">{s.title}</h2>
          <ul>
            {s.checks.map((c) => (
              <li key={c.check} className="flex break-inside-avoid gap-4 border-b py-3">
                <span aria-hidden className="border-line-strong mt-1 size-4 shrink-0 rounded border-[1.5px]" />
                <span>
                  <span className="text-heading block font-semibold">{c.check}</span>
                  <span className="text-muted-foreground mt-0.5 block text-[15px]">{c.why}</span>
                </span>
              </li>
            ))}
          </ul>
        </section>
      ))}
      <footer className="mt-9 break-inside-avoid">
        <p className="text-heading text-lg font-bold">Want us to run this audit on your site?</p>
        <p className="text-muted-foreground mt-1">
          Book a free 30-minute strategy call at{" "}
          <a className="text-blue underline" href={`${site.url}/contact`}>
            {site.domain}/contact
          </a>
          , email {site.email}, or call {site.phone}.
        </p>
      </footer>
    </article>
  );
}
