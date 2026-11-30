"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const TABS = [
  { href: "/", label: "PROFILE" },
  { href: "/projects/", label: "PROJECTS" },
  { href: "/publications/", label: "PUBLICATIONS" },
  { href: "/contact/", label: "CONTACT" },
] as const;

function normalize(pathname: string) {
  if (pathname.length > 1 && pathname.endsWith("/")) return pathname.slice(0, -1);
  return pathname || "/";
}

export function NavTabs() {
  const pathname = normalize(usePathname() || "/");

  return (
    <nav className="nav-tabs" aria-label="Primary">
      {TABS.map((tab) => {
        const target = normalize(tab.href);
        const active =
          target === "/" ? pathname === "/" : pathname === target || pathname.startsWith(`${target}/`);
        return (
          <Link
            key={tab.href}
            href={tab.href}
            aria-current={active ? "page" : undefined}
            className={active ? "tab tab-active" : "tab"}
          >
            {tab.label}
          </Link>
        );
      })}
    </nav>
  );
}
