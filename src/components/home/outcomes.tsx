"use client";

import { Pause, Play, Zap } from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { useAutoCycle } from "@/lib/use-auto-cycle";
import { cn } from "@/lib/utils";
import type { Project } from "@/lib/work";

const CYCLE_MS = 5000;
const iconTone = ["bg-[#4c8dff]", "bg-[#ff4d6a]", "bg-[#9b6bff]", "bg-foreground"];

export function Outcomes({ projects }: { projects: Project[] }) {
  const { index, setIndex, playing, setPlaying } = useAutoCycle(projects.length, CYCLE_MS);

  function open(i: number) {
    setPlaying(false);
    setIndex(i);
  }

  return (
    <section className="shell section">
      <div className="mb-7 flex items-center justify-between gap-4">
        <h2 className="font-label text-blue text-[17px] font-medium">
          <span aria-hidden className="text-pink mr-1.5">
            {"//"}
          </span>
          Built for founders who need results
        </h2>
        <Button
          variant="ghost"
          onClick={() => setPlaying((p) => !p)}
          aria-label={playing ? "Pause the case study rotation" : "Play the case study rotation"}
          className="border-line size-10 rounded-full border"
        >
          {playing ? <Pause className="size-3.5" /> : <Play className="size-3.5" />}
        </Button>
      </div>

      <div className="flex flex-col gap-3 lg:h-[470px] lg:flex-row">
        {projects.map((p, i) => {
          const active = i === index;
          return (
            <article
              key={p.id}
              data-active={active}
              className={cn(
                "panel min-w-0 overflow-hidden transition-[flex-grow] duration-500 ease-[cubic-bezier(.2,.8,.2,1)] lg:basis-0",
                active ? "lg:grow-[2.6]" : "lg:grow",
              )}
            >
              <div
                aria-hidden
                className={cn("glow-horizon absolute inset-x-0 bottom-0 h-3/5", active ? "opacity-100" : "opacity-50")}
              />
              {active && playing && (
                <div
                  aria-hidden
                  className="absolute inset-x-0 top-0 h-0.5 origin-left bg-[linear-gradient(90deg,#4c8dff,#9b6bff,#ff4d6a)]"
                  style={{ animation: `timer ${CYCLE_MS}ms linear` }}
                />
              )}

              {active ? (
                <div className="animate-in fade-in relative flex h-full flex-col p-6 duration-500 lg:min-w-[420px]">
                  <p className="font-label text-muted-foreground text-xs font-medium tracking-wider uppercase">
                    {p.client} · {p.audience}
                  </p>
                  <h3 className="mt-2 text-[clamp(19px,1.5vw,22px)] leading-snug font-medium">{p.headline}</h3>
                  <ol className="mx-auto my-6 flex w-full max-w-[400px] flex-1 flex-col justify-center">
                    {p.steps.map((s, n) => (
                      <li
                        key={s.stage}
                        className="group animate-in fade-in slide-in-from-bottom-2 fill-mode-backwards duration-500"
                        style={{ animationDelay: `${150 + n * 220}ms` }}
                      >
                        {n > 0 && (
                          <span
                            aria-hidden
                            className="mx-auto block h-2.5 w-px bg-[linear-gradient(#4c8dff,#9b6bff,#ff4d6a)]"
                          />
                        )}
                        <span
                          className={cn(
                            "bg-background/60 grid grid-cols-[22px_96px_1fr] items-center gap-3 rounded-xl border px-4 py-2.5",
                            n === p.steps.length - 1 && "border-[#4c8dff]/50 shadow-[0_0_18px_rgb(76_141_255/.2)]",
                          )}
                        >
                          <span className={cn("grid size-[22px] place-items-center rounded-md", iconTone[n])}>
                            <Zap className="size-3 fill-[#05050b] text-[#05050b] dark:text-[#05050b]" />
                          </span>
                          <span className="font-label text-dim text-[11px] tracking-wider uppercase">{s.stage}</span>
                          <span className="text-[15px]">{s.text}</span>
                        </span>
                      </li>
                    ))}
                  </ol>
                  <div className="border-t pt-3">
                    <p className="text-dim text-sm">{p.note}</p>
                    <Link
                      href={p.href}
                      target={p.external ? "_blank" : undefined}
                      rel={p.external ? "noopener noreferrer" : undefined}
                      className="text-blue mt-1 inline-block py-1 text-sm font-bold hover:underline"
                    >
                      {p.cta} →
                    </Link>
                  </div>
                </div>
              ) : (
                <button
                  type="button"
                  onClick={() => open(i)}
                  aria-label={`Show ${p.client}: ${p.short}`}
                  className="relative flex h-full min-h-[150px] w-full cursor-pointer flex-col justify-between gap-6 p-6 text-left"
                >
                  <span aria-hidden className="text-foreground/15 text-6xl leading-none font-bold tracking-tighter">
                    {p.motif}
                  </span>
                  <span>
                    <span className="font-label text-blue block text-xs font-medium tracking-wider uppercase">
                      {p.client}
                    </span>
                    <span className="mt-2 block text-[17px] leading-tight font-semibold">{p.short}</span>
                  </span>
                </button>
              )}
            </article>
          );
        })}
      </div>
    </section>
  );
}
