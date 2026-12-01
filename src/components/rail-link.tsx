"use client";

import type { ReactNode } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

interface RailLinkProps {
  href: string;
  label: string;
  children: ReactNode;
}

export function RailLink({ href, label, children }: RailLinkProps) {
  const active = usePathname() === href;
  return (
    <Link
      href={href}
      aria-label={label}
      aria-current={active ? "page" : undefined}
      className={`rounded-md p-2 ${active ? "bg-selected text-primary" : "text-muted hover:bg-hover"}`}
    >
      {children}
    </Link>
  );
}
