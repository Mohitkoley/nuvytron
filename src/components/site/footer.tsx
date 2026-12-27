import Link from "next/link";
import { serviceGroups } from "@/lib/services";
import { site } from "@/lib/site";
import { projects } from "@/lib/work";
import { Logo } from "./logo";

const columns: { title: string; links: { href: string; label: string }[] }[] = [
  { title: "Services", links: serviceGroups.map((g) => ({ href: `/services#${g.id}`, label: g.name })) },
  { title: "Work", links: projects.filter((p) => !p.external).map((p) => ({ href: p.href, label: p.client })) },
  {
    title: "Company",
    links: [
      { href: "/about", label: "About" },
      { href: "/work", label: "Case Studies" },
      { href: "/blog", label: "Blog" },
      { href: "/#pricing", label: "Pricing" },
      { href: "/free-website-audit", label: "Free Website Audit" },
      { href: "/contact", label: "Contact" },
    ],
  },
];

const linkClass = "text-dim hover:text-foreground block py-1.5 text-sm";

export function SiteFooter() {
  return (
    <footer className="bg-deep no-print border-t">
      <div className="shell grid gap-10 pt-16 pb-14 sm:grid-cols-2 lg:grid-cols-[1.7fr_1fr_1fr_1fr_1.3fr]">
        <div>
          <Logo />
          <p className="text-dim mt-4 max-w-xs text-sm leading-relaxed">
            Innovative technology solutions for modern businesses. Your trusted partner in digital transformation.
          </p>
        </div>
        {columns.map((c) => (
          <div key={c.title}>
            <h2 className="font-label text-violet mb-3 text-xs font-medium tracking-wider uppercase">{c.title}</h2>
            {c.links.map((l) => (
              <Link key={l.href} href={l.href} className={linkClass}>
                {l.label}
              </Link>
            ))}
          </div>
        ))}
        <div>
          <h2 className="font-label text-violet mb-3 text-xs font-medium tracking-wider uppercase">Reach us</h2>
          <a href={`mailto:${site.email}`} className={linkClass}>
            {site.email}
          </a>
          <a href={site.phoneHref} className={linkClass}>
            {site.phone}
          </a>
          <p className="text-dim py-1.5 text-sm">{site.location}</p>
        </div>
      </div>
      <div className="shell">
        <div className="text-dim flex flex-wrap justify-between gap-3 border-t py-6 pr-16 text-[13px]">
          <p>© 2026 {site.name}. All rights reserved.</p>
          <Link href="/privacy-policy" className="hover:text-foreground">
            Privacy Policy
          </Link>
        </div>
      </div>
    </footer>
  );
}
