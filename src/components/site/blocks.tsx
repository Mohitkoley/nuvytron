import { ArrowRight } from "lucide-react";
import Link from "next/link";
import type { ReactNode } from "react";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export function Eyebrow({ children, tone = "blue" }: { children: ReactNode; tone?: "blue" | "pink" }) {
  return (
    <p className={cn("font-label text-[15px] font-medium", tone === "blue" ? "text-blue" : "text-pink")}>
      <span aria-hidden className={cn("mr-1.5", tone === "blue" ? "text-pink" : "text-blue")}>
        {"//"}
      </span>
      {children}
    </p>
  );
}

export function PageHero({
  eyebrow,
  title,
  accent,
  lead,
  children,
}: {
  eyebrow: ReactNode;
  title: string;
  accent?: string;
  lead?: string;
  children?: ReactNode;
}) {
  return (
    <section className="glow-tr border-b">
      <div className="shell flex flex-col items-start gap-5 py-[clamp(56px,6.7vw,96px)]">
        <div className="enter">{eyebrow}</div>
        <h1 className="h1 enter max-w-4xl [--i:1]">
          {title} {accent && <span className="grad">{accent}</span>}
        </h1>
        {lead && <p className="lead enter max-w-2xl [--i:2]">{lead}</p>}
        {children && <div className="enter w-full [--i:3]">{children}</div>}
      </div>
    </section>
  );
}

export function CtaBand({
  title = "Ready to stop guessing",
  accent = "and start growing?",
  body = "Book a free 30-minute strategy call. We will show you where your biggest growth lever is and what to fix first.",
  action = "Book my free call",
  href = "/contact",
}: {
  title?: string;
  accent?: string;
  body?: string;
  action?: string;
  href?: string;
}) {
  return (
    <section className="glow-horizon border-t">
      <div className="shell flex flex-col items-center gap-5 py-[clamp(72px,9vw,136px)] text-center">
        <h2 className="text-heading max-w-4xl text-[clamp(34px,4.2vw,60px)] leading-[1.04] font-bold tracking-[-0.04em] text-balance">
          {title} <span className="grad">{accent}</span>
        </h2>
        <p className="lead max-w-xl">{body}</p>
        <Link href={href} className={cn(buttonVariants({ size: "cta" }), "mt-3")}>
          {action} <ArrowRight />
        </Link>
      </div>
    </section>
  );
}
