"use client";

import { ChevronDown, Menu } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { Button, buttonVariants } from "@/components/ui/button";
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { nav, site } from "@/lib/site";
import { cn } from "@/lib/utils";
import { Logo } from "./logo";
import { ThemeToggle } from "./theme-toggle";

export type HeaderGroup = { id: string; name: string; blurb: string; count: number };

export function HeaderClient({ groups }: { groups: HeaderGroup[] }) {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);
  const [sheetOpen, setSheetOpen] = useState(false);
  const servicesRef = useRef<HTMLDivElement>(null);

  const isActive = (href: string) => (href === "/" ? pathname === "/" : pathname.startsWith(href));

  useEffect(() => {
    if (!menuOpen) return;
    const onPointer = (e: PointerEvent) => {
      if (!servicesRef.current?.contains(e.target as Node)) setMenuOpen(false);
    };
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setMenuOpen(false);
    document.addEventListener("pointerdown", onPointer);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("pointerdown", onPointer);
      document.removeEventListener("keydown", onKey);
    };
  }, [menuOpen]);

  return (
    <header className="no-print sticky top-0 z-50 border-b bg-(--nav-bg) backdrop-blur-xl">
      <div className="shell flex h-[72px] items-center justify-between gap-4">
        <Link href="/" aria-label={`${site.name} home`}>
          <Logo />
        </Link>

        <nav aria-label="Main" className="font-label hidden h-full items-center gap-1 text-[13px] font-medium lg:flex xl:gap-4">
          {nav.map((item) => {
            const link = (
              <Link
                key={item.href}
                href={item.href}
                aria-current={isActive(item.href) ? "page" : undefined}
                className={cn(
                  "text-foreground hover:text-heading rounded-lg px-3 py-2.5 transition-colors",
                  isActive(item.href) && "rounded-none shadow-[inset_0_-2px_0_#4c8dff]",
                )}
              >
                {item.label}
              </Link>
            );
            if (item.href !== "/services") return link;
            return (
              <div
                key={item.href}
                ref={servicesRef}
                className="relative flex h-full items-center"
                onPointerEnter={(e) => e.pointerType === "mouse" && setMenuOpen(true)}
                onPointerLeave={(e) => e.pointerType === "mouse" && setMenuOpen(false)}
              >
                {link}
                <button
                  type="button"
                  aria-label="Show service areas"
                  aria-expanded={menuOpen}
                  onClick={() => setMenuOpen((o) => !o)}
                  className="text-dim hover:text-heading cursor-pointer rounded-md p-1.5"
                >
                  <ChevronDown className={cn("size-3.5 transition-transform", menuOpen && "rotate-180")} />
                </button>
                {menuOpen && (
                  <div className="absolute top-full left-1/2 w-[620px] -translate-x-1/2 pt-1">
                    <div className="panel grid grid-cols-2 gap-1 p-3 shadow-2xl">
                      {groups.map((g) => (
                        <Link
                          key={g.id}
                          href={`/services#${g.id}`}
                          onClick={() => setMenuOpen(false)}
                          className="hover:bg-fill rounded-xl p-3"
                        >
                          <span className="text-heading block text-sm">{g.name}</span>
                          <span className="text-dim mt-1 block font-sans text-[13px] font-normal">{g.blurb}</span>
                        </Link>
                      ))}
                      <Link
                        href="/services"
                        onClick={() => setMenuOpen(false)}
                        className="text-blue hover:bg-fill flex items-center rounded-xl p-3 text-sm"
                      >
                        All {groups.reduce((n, g) => n + g.count, 0)} services →
                      </Link>
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </nav>

        <div className="flex items-center gap-2.5">
          <ThemeToggle />
          <Link href="/contact" className={cn(buttonVariants({ size: "nav" }), "hidden sm:inline-flex")}>
            Free strategy call
          </Link>
          <Sheet open={sheetOpen} onOpenChange={setSheetOpen}>
            <SheetTrigger
              render={
                <Button variant="ghost" aria-label="Open menu" className="border-line size-10 rounded-full border lg:hidden" />
              }
            >
              <Menu />
            </SheetTrigger>
            <SheetContent className="gap-0 overflow-y-auto">
              <SheetHeader className="p-5">
                <SheetTitle>
                  <Logo />
                </SheetTitle>
              </SheetHeader>
              <nav aria-label="Mobile" className="flex flex-col px-3">
                {nav.map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => setSheetOpen(false)}
                    aria-current={isActive(item.href) ? "page" : undefined}
                    className={cn(
                      "hover:bg-fill rounded-xl px-3 py-3.5 text-lg font-semibold",
                      isActive(item.href) && "text-blue",
                    )}
                  >
                    {item.label}
                  </Link>
                ))}
              </nav>
              <div className="mt-auto p-5">
                <Link
                  href="/contact"
                  onClick={() => setSheetOpen(false)}
                  className={cn(buttonVariants({ size: "cta" }), "w-full")}
                >
                  Free strategy call
                </Link>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
