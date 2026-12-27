import { Check } from "lucide-react";
import { checkCount } from "@/content/checklist";
import { LeadForm } from "./lead-form";
import { Eyebrow } from "./blocks";

const points = [
  "Speed & performance checks",
  "Mobile experience audit",
  "Conversion & trust signals",
  "SEO basics & analytics setup",
];

export function AuditSection({ headingLevel: H = "h2" }: { headingLevel?: "h1" | "h2" }) {
  return (
    <section id="audit" className="glow-tr border-t">
      <div className="shell section grid items-center gap-12 lg:grid-cols-[1fr_1fr] lg:gap-20">
        <div className="flex flex-col items-start gap-5">
          <Eyebrow tone="pink">Free download</Eyebrow>
          <H className={H === "h1" ? "h1" : "h2"}>
            Is your website <span className="grad">costing you leads?</span>
          </H>
          <p className="lead">
            Download our free Website Audit Checklist: {checkCount} checks from the same framework we use on every
            client site. Find out what&apos;s leaking conversions in under 10 minutes.
          </p>
          <ul className="mt-2 grid gap-3 sm:grid-cols-2">
            {points.map((p) => (
              <li key={p} className="flex items-center gap-3">
                <span className="grid size-6 shrink-0 place-items-center rounded-md bg-[#4c8dff]/15">
                  <Check className="text-blue size-3.5" />
                </span>
                {p}
              </li>
            ))}
          </ul>
        </div>
        <div className="panel p-6 sm:p-9">
          <LeadForm kind="audit" />
        </div>
      </div>
    </section>
  );
}
