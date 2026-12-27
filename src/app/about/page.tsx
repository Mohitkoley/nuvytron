import type { Metadata } from "next";
import { CtaBand, Eyebrow, PageHero } from "@/components/site/blocks";
import { stats, team, values } from "@/content/home";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "About",
  description: `${site.name} is a multidisciplinary team of AI engineers, designers, and strategists in ${site.location}.`,
};

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow={<Eyebrow>About us</Eyebrow>}
        title="Technology that keeps businesses"
        accent="running and growing."
        lead={`${site.name} is an IT services provider focused on managed support, cloud operations, cybersecurity, web and mobile development, and business automation.`}
      />
      <section>
        <div className="shell section grid gap-10 lg:grid-cols-2 lg:gap-20">
          <div className="flex flex-col gap-4">
            <Eyebrow tone="pink">Our mission</Eyebrow>
            <h2 className="h2">
              Enterprise-grade IT, <span className="grad">practical and reliable.</span>
            </h2>
          </div>
          <div className="lead flex flex-col gap-5">
            <p>
              We believe every business, regardless of size, deserves access to dependable infrastructure, strong
              security, and expert technical guidance. Our mission is to simplify technology so teams can operate with
              confidence.
            </p>
            <p>
              From startups to enterprise teams, we design tailored solutions that improve uptime, protect critical
              systems, and support long-term growth. Our engineering-first approach keeps performance, resilience, and
              usability at the center.
            </p>
          </div>
        </div>
        <dl className="shell grid grid-cols-2 gap-y-8 border-t py-10 lg:grid-cols-4">
          {stats.map((s) => (
            <div key={s.label} className="flex flex-col-reverse gap-1">
              <dt className="text-dim text-sm">{s.label}</dt>
              <dd className="text-heading text-4xl font-bold tracking-tighter">{s.value}</dd>
            </div>
          ))}
        </dl>
      </section>
      <section className="glow-center border-t">
        <div className="shell section">
          <div className="mb-10 flex max-w-3xl flex-col gap-4">
            <Eyebrow>Our team</Eyebrow>
            <h2 className="h2">
              The people <span className="grad">behind the work.</span>
            </h2>
            <p className="lead">
              A multidisciplinary collective of AI engineers, designers, and strategists obsessed with technical
              precision.
            </p>
          </div>
          <ul className="grid gap-5 sm:grid-cols-3">
            {team.map((m) => (
              <li key={m.name} className="panel flex flex-col gap-10 p-6">
                <span
                  aria-hidden
                  className="grid size-16 place-items-center rounded-2xl bg-[linear-gradient(135deg,#3d73d6,#7d51d9_50%,#c93450)] text-xl font-bold text-white"
                >
                  {m.initials}
                </span>
                <span>
                  <span className="text-heading block text-xl font-semibold tracking-tight">{m.name}</span>
                  <span className="text-blue mt-1 block text-sm">{m.role}</span>
                </span>
              </li>
            ))}
          </ul>
        </div>
      </section>
      <section className="border-t">
        <div className="shell section">
          <h2 className="h2 mb-10">
            What <span className="grad">drives us.</span>
          </h2>
          <ol className="border-b">
            {values.map((v, i) => (
              <li
                key={v.title}
                className="grid grid-cols-[28px_1fr] gap-x-4 gap-y-1.5 border-t py-6 lg:grid-cols-[72px_minmax(0,1fr)_minmax(0,1.6fr)] lg:items-baseline"
              >
                <span className="font-label text-pink text-xs tracking-widest">0{i + 1}</span>
                <h3 className="text-heading text-xl font-semibold">{v.title}</h3>
                <p className="text-muted-foreground col-start-2 lg:col-start-3">{v.body}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>
      <CtaBand />
    </>
  );
}
