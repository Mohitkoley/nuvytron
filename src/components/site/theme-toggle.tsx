"use client";

import { Moon, Sun } from "lucide-react";
import { Button } from "@/components/ui/button";

export function ThemeToggle() {
  function toggle() {
    const dark = document.documentElement.classList.toggle("dark");
    try {
      localStorage.setItem("theme", dark ? "dark" : "light");
    } catch {
      // Storage can be blocked; the theme still applies for this page view.
    }
  }
  return (
    <Button
      variant="ghost"
      onClick={toggle}
      aria-label="Switch between dark and light theme"
      className="border-line size-10 rounded-full border"
    >
      <Moon className="hidden dark:block" />
      <Sun className="dark:hidden" />
    </Button>
  );
}
