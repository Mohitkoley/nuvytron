import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { buttonVariants } from "@/components/ui/button";
import { site } from "@/lib/site";
import { projects } from "@/lib/work";
import { cn } from "@/lib/utils";
import { Bolt } from "./bolt";

export function Hero() {
  return (
    <section className="relative isolate overflow-clip">
      <div aria-hidden className="absolute inset-0 [mask-image:linear-gradient(#000_70%,transparent)]">
        <Bolt />
      </div>
      <div
        aria-hidden
        className="absolute inset-0 bg-[radial-gradient(ellipse_48%_44%_at_50%_48%,color-mix(in_oklab,var(--background)_78%,transparent)_45%,transparent_92%)]"
      />
      <div className="shell relative flex flex-col items-center pt-14 pb-24 text-center">
        <p className="font-label enter bg-(--nav-bg) mb-[clamp(18px,4.4svh,48px)] flex items-center gap-2.5 rounded-full border py-1 pr-4 pl-1 text-xs font-medium backdrop-blur">
          <span className="rounded-full bg-[#4c8dff] px-3 py-1 text-[#05050b]">IT Services</span>
          Growth Partner · {site.location}
        </p>
        <h1 className="display enter [--i:1]">
          We build the tech.
          <br />
          We drive the growth.
        </h1>
        <p className="enter mt-[clamp(14px,2.6svh,28px)] text-[clamp(19px,min(1.9vw,3.2svh),26px)] font-medium tracking-tight [--i:2]">
          <span className="grad">Results, not timelines.</span>
        </p>
        <p className="text-foreground/85 enter mt-[clamp(12px,2.2svh,24px)] max-w-xl text-[clamp(16px,1.3vw,18px)] leading-relaxed [--i:3]">
          From custom apps to AI automation and performance marketing, {site.name} is the execution partner for founders
          who need results.
        </p>
        <div className="enter mt-8 flex w-full flex-col justify-center gap-3 sm:w-auto sm:flex-row [--i:4]">
          <Link href="/contact" className={buttonVariants({ size: "cta" })}>
            Get free strategy call <ArrowRight />
          </Link>
          <Link
            href="/work"
            className={cn(buttonVariants({ size: "cta", variant: "outline" }), "bg-(--nav-bg) backdrop-blur")}
          >
            See our work
          </Link>
        </div>
      </div>
      <ClientStrip />
    </section>
  );
}

const capabilities = ["Managed IT", "Cloud & Cybersecurity", "Web & Mobile", "AI Automation", "Data Analytics"];

function ClientStrip() {
  const names = projects.map((p) => p.client);
  const row = [names[0], capabilities[0], names[1], capabilities[1], names[2], capabilities[2], names[3], capabilities[3], capabilities[4]];
  return (
    <div className="relative pb-10">
      <h2 className="font-label text-blue mb-6 text-center text-[15px] font-medium">
        <span aria-hidden className="text-pink mr-1.5">
          {"//"}
        </span>
        Featured work and what we do
      </h2>
      <div className="overflow-hidden [mask-image:linear-gradient(90deg,transparent,#000_10%,#000_90%,transparent)]">
        <div className="animate-marquee flex w-max hover:[animation-play-state:paused]">
          {[0, 1, 2, 3].map((copy) => (
            <ul key={copy} aria-hidden={copy > 0} className="flex shrink-0 items-center">
              {row.map((label) => (
                <li
                  key={label}
                  className={cn(
                    "px-8 whitespace-nowrap",
                    names.includes(label)
                      ? "text-foreground/75 text-[26px] font-bold tracking-tight"
                      : "font-label text-dim text-[13px] tracking-wide uppercase",
                  )}
                >
                  {label}
                </li>
              ))}
            </ul>
          ))}
        </div>
      </div>
    </div>
  );
}
