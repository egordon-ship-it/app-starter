"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { LayoutGrid, Palette } from "lucide-react";
import type { LucideIcon } from "lucide-react";

/**
 * Sidebar — grouped navigation, the Dynamic Media way.
 *
 * Structure: the DM logo header, then one or more labeled sections of
 * links, then a quiet footer. To adapt for your app, edit the
 * `SECTIONS` array below — everything else (active-link highlighting,
 * light/dark logo swap, hover states) is already wired.
 *
 * Conventions:
 * - Icons are lucide-react, size 18, strokeWidth 1.8.
 * - Section labels are 10px uppercase tracked muted text.
 * - Link styling comes from the `.sidebar-link` / `.sidebar-link-active`
 *   classes in globals.css. For a primary "start here" CTA link, use
 *   `.sidebar-link-primary` instead.
 */

interface NavItem {
  name: string;
  href: string;
  icon: LucideIcon;
}

interface NavSection {
  label: string;
  items: NavItem[];
}

const SECTIONS: NavSection[] = [
  {
    label: "Overview",
    items: [
      { name: "Home", href: "/", icon: LayoutGrid },
      { name: "Style Guide", href: "/styleguide", icon: Palette },
    ],
  },
];

/** Shown in the quiet footer at the bottom of the sidebar. */
const APP_NAME = "Dynamic Media App v1.0";

export default function Sidebar() {
  const pathname = usePathname();

  const isActive = (href: string) => {
    if (href === "/") return pathname === "/";
    return pathname === href || pathname.startsWith(`${href}/`);
  };

  return (
    <aside className="app-shell-sidebar fixed inset-y-0 left-0 z-50 flex w-60 flex-col bg-surface-secondary border-r border-surface-border">
      <div className="flex items-center px-5 py-6 border-b border-surface-border">
        {/* Light/dark logo swap — white lockup in dark mode, black in light. */}
        <Image
          src="/DM-logo-white-blue.svg"
          alt="Dynamic Media"
          width={538}
          height={89}
          className="h-8 w-auto hidden dark:block"
          priority
          unoptimized
        />
        <Image
          src="/DM_logo-black-blue.svg"
          alt="Dynamic Media"
          width={612}
          height={172}
          className="h-8 w-auto block dark:hidden"
          priority
          unoptimized
        />
      </div>

      <nav className="flex-1 overflow-y-auto px-3 py-4">
        {SECTIONS.map((section, idx) => (
          <div key={section.label} className={idx === 0 ? "" : "mt-5"}>
            <SectionLabel>{section.label}</SectionLabel>
            <div className="mt-1 space-y-0.5">
              {section.items.map((item) => (
                <Link
                  key={item.name}
                  href={item.href}
                  className={`sidebar-link ${isActive(item.href) ? "sidebar-link-active" : ""}`}
                >
                  <item.icon size={18} strokeWidth={1.8} />
                  {item.name}
                </Link>
              ))}
            </div>
          </div>
        ))}
      </nav>

      <div className="px-5 py-4 border-t border-surface-border">
        <p className="text-xs text-text-muted">{APP_NAME}</p>
      </div>
    </aside>
  );
}

function SectionLabel({ children }: { children: React.ReactNode }) {
  return (
    <p className="px-3 text-[10px] font-semibold uppercase tracking-wider text-text-muted">
      {children}
    </p>
  );
}
