"use client";

import { ChevronDown } from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import { cn } from "@/lib/utils";

export type MapStage = {
  id: string;
  name: string;
  tint: "blue" | "pink";
  items: { slug: string; name: string; tag: string }[];
};

export function ServiceMap({ stages }: { stages: MapStage[] }) {
  const [current, setCurrent] = useState(0);

  return (
    <ol className="relative grid gap-2 lg:grid-cols-7 lg:gap-x-5 lg:gap-y-0">
      <li aria-hidden className="bg-line-strong absolute top-5 right-[13%] left-5 hidden h-0.5 lg:block" />
      {stages.map((s, i) => {
        const active = i === current;
        const pink = s.tint === "pink";
        const node = (
          <span
            className={cn(
              "font-label relative grid size-10 shrink-0 place-items-center rounded-full border text-xs font-medium transition-all",
              active
                ? "border-transparent bg-[linear-gradient(90deg,#4c8dff,#9b6bff,#ff4d6a)] text-white shadow-[0_0_0_5px_var(--background),0_0_18px_rgb(76_141_255/.45)]"
                : "bg-background shadow-[0_0_0_5px_var(--background)]",
            )}
          >
            {String(i + 1).padStart(2, "0")}
          </span>
        );
        const heading = (
          <span>
            <span className={cn("block text-lg leading-tight font-semibold", pink ? "text-pink" : "text-blue")}>{s.name}</span>
            <span className="font-label text-dim mt-1 block text-xs">{s.items.length} services</span>
          </span>
        );
        return (
          <li
            key={s.id}
            onPointerEnter={(e) => e.pointerType === "mouse" && setCurrent(i)}
            onFocus={() => setCurrent(i)}
            className="relative"
          >
            <div className="hidden lg:block">
              {node}
              <div className="mt-4 min-h-[64px] pl-[30px]">{heading}</div>
            </div>
            <button
              type="button"
              aria-expanded={active}
              onClick={() => setCurrent(active ? -1 : i)}
              className="flex w-full cursor-pointer items-center gap-4 py-2 text-left lg:hidden"
            >
              {node}
              {heading}
              <ChevronDown className={cn("text-dim ml-auto size-4 transition-transform", active && "rotate-180")} />
            </button>
            <ul
              className={cn(
                "relative ml-5 grid-cols-2 border-l pb-3 lg:grid lg:grid-cols-1",
                active ? "grid" : "hidden",
                pink ? "border-[#ff4d6a]/35" : "border-[#4c8dff]/35",
              )}
            >
              {s.items.map((item) => (
                <li key={item.slug} className="relative">
                  <span
                    aria-hidden
                    className={cn("absolute top-[19px] left-0 hidden h-px w-2 lg:block", pink ? "bg-[#ff4d6a]/35" : "bg-[#4c8dff]/35")}
                  />
                  <Link
                    href={`/services/${item.slug}`}
                    className="ml-1 block rounded-xl px-3 py-1.5 transition hover:bg-[rgb(140_160_255/.08)] hover:shadow-[0_0_0_1px_rgb(76_141_255/.5),0_0_18px_rgb(76_141_255/.2)] lg:-mr-2"
                  >
                    <span className="block text-sm leading-snug font-medium">{item.name}</span>
                    <span className="text-dim block text-xs leading-snug">{item.tag}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </li>
        );
      })}
    </ol>
  );
}
