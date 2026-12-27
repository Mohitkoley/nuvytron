import Link from "next/link";
import { buttonVariants } from "@/components/ui/button";

export default function NotFound() {
  return (
    <section className="glow-horizon shell flex min-h-[70svh] flex-col items-center justify-center gap-5 text-center">
      <h1 className="h1">
        This page <span className="grad">doesn&apos;t exist.</span>
      </h1>
      <p className="lead">The link may be old, or the address may have a typo.</p>
      <div className="flex flex-wrap justify-center gap-3">
        <Link href="/" className={buttonVariants({ size: "cta" })}>
          Go to the homepage
        </Link>
        <Link href="/services" className={buttonVariants({ size: "cta", variant: "outline" })}>
          Browse services
        </Link>
      </div>
    </section>
  );
}
