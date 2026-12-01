"use client";

import { BarChart3, LayoutDashboard, CalendarDays, Inbox, Moon, Settings, Sun } from "lucide-react";
import Link from "next/link";
import type { ReactNode } from "react";
import { RailLink } from "@/components/rail-link";
import { useTheme } from "@/lib/use-theme";

const NAV_LINKS = [
  { href: "/dashboard", label: "Dashboard", icon: LayoutDashboard },
  { href: "/inbox", label: "Inbox", icon: Inbox },
  { href: "/calendar", label: "Calendar", icon: CalendarDays },
  { href: "/stats", label: "Stats", icon: BarChart3 },
  { href: "/settings", label: "Settings", icon: Settings },
];

/** `demoLink` is a slot so the server can decide, per visitor, whether to show the demo. */
export function AppRail({ demoLink }: { demoLink?: ReactNode }) {
  const { theme, toggleTheme } = useTheme();
  const ThemeIcon = theme === "dark" ? Sun : Moon;

  return (
    <nav
      aria-label="Main"
      className="flex w-14 shrink-0 flex-col items-center gap-1 border-r border-border bg-panel py-3"
    >
      <Link href="/" aria-label="Morning home" className="mb-3 text-lg">
        ☀️
      </Link>
      {NAV_LINKS.map(({ href, label, icon: Icon }) => (
        <RailLink key={href} href={href} label={label}>
          <Icon size={18} aria-hidden />
        </RailLink>
      ))}
      {demoLink}
      <button
        type="button"
        onClick={toggleTheme}
        aria-label="Toggle dark mode"
        className="mt-auto rounded-md p-2 text-muted hover:bg-hover"
      >
        <ThemeIcon size={18} aria-hidden />
      </button>
    </nav>
  );
}
