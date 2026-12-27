import { cn } from "@/lib/utils";
import { site } from "@/lib/site";

export function LogoMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 40 40" className={cn("size-9", className)} aria-hidden>
      <defs>
        <linearGradient id="mark" x1="4" y1="36" x2="36" y2="4" gradientUnits="userSpaceOnUse">
          <stop stopColor="#4C8DFF" />
          <stop offset=".5" stopColor="#9B6BFF" />
          <stop offset="1" stopColor="#FF4D6A" />
        </linearGradient>
      </defs>
      <path d="M5 36V6.5L16 4l10 16.5V9l9-5v29.5L24 36 14 19.5V31Z" fill="url(#mark)" />
    </svg>
  );
}

export function Logo({ className }: { className?: string }) {
  return (
    <span className={cn("flex items-center gap-2.5", className)}>
      <LogoMark />
      <span className="text-heading text-xl font-bold tracking-[-0.03em]">{site.name}</span>
    </span>
  );
}
