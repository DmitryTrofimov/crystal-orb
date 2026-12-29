"use client";

import { Suspense } from "react";
import {
  BookOpen,
  DatabaseZap,
  Fullscreen,
  Layers,
  Settings,
  Sparkles,
  type LucideIcon,
} from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";

const headerNavItems: { label: string; href: string; icon: LucideIcon }[] = [
  { label: "Collection", href: "/collection", icon: BookOpen },
  { label: "Sets", href: "/sets", icon: DatabaseZap },
  { label: "Scan", href: "/scan", icon: Fullscreen },
  { label: "Decks", href: "#", icon: Layers },
  { label: "AI Wizard", href: "#", icon: Sparkles },
  { label: "Settings", href: "#", icon: Settings },
];

const navClassName =
  "flex w-full min-w-0 items-center gap-1 overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden";

function isNavItemActive(pathname: string, href: string): boolean {
  if (href === "/") {
    return pathname === "/";
  }

  return pathname === href || pathname.startsWith(`${href}/`);
}

function navLinkClassName(isActive: boolean): string {
  if (isActive) {
    return "flex shrink-0 items-center gap-2 rounded-xl border border-violet-400/30 bg-violet-950/55 px-3 py-2 whitespace-nowrap text-white shadow-[0_0_24px_rgba(139,92,246,0.35),inset_0_0_20px_rgba(139,92,246,0.15)] transition-colors";
  }

  return "flex shrink-0 items-center gap-2 rounded-xl border border-transparent px-3 py-2 whitespace-nowrap text-violet-100/65 transition-colors hover:border-white/5 hover:bg-black/25 hover:text-white";
}

function HeaderNavList({ pathname }: { pathname: string | null }) {
  return (
    <nav
      className={navClassName}
      aria-hidden={pathname === null ? true : undefined}
    >
      {headerNavItems.map((item) => {
        const Icon = item.icon;
        const isActive =
          pathname !== null && isNavItemActive(pathname, item.href);

        return (
          <Link
            key={item.label}
            href={item.href}
            className={navLinkClassName(isActive)}
            tabIndex={pathname === null ? -1 : undefined}
          >
            <Icon className="size-4 shrink-0 opacity-90" strokeWidth={1.75} />
            {item.label}
          </Link>
        );
      })}
    </nav>
  );
}

function HeaderNavFallback() {
  return <HeaderNavList pathname={null} />;
}

function HeaderNav() {
  return <HeaderNavList pathname={usePathname()} />;
}

export function HeaderNavSlot() {
  return (
    <div className="flex min-w-0 flex-1">
      <Suspense fallback={<HeaderNavFallback />}>
        <HeaderNav />
      </Suspense>
    </div>
  );
}
