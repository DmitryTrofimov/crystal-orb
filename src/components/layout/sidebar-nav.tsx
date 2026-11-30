"use client";

import {
  Camera,
  Layers,
  LayoutGrid,
  Settings,
  Sparkles,
  type LucideIcon,
} from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { sidebarNavItems } from "@/components/layout/sidebar-nav-items";

const iconMap: Record<(typeof sidebarNavItems)[number]["icon"], LucideIcon> = {
  dashboard: LayoutGrid,
  collection: Layers,
  scan: Camera,
  decks: LayoutGrid,
  ai: Sparkles,
  settings: Settings,
};

export function SidebarNav() {
  const pathname = usePathname();

  return (
    <nav className="mt-8 flex flex-col gap-1.5">
      {sidebarNavItems.map((item) => {
        const Icon = iconMap[item.icon];
        const isActive =
          item.href === "/"
            ? pathname === "/"
            : pathname === item.href || pathname.startsWith(`${item.href}/`);

        return (
          <Link
            key={item.label}
            href={item.href}
            className={`flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm transition-colors ${
              isActive
                ? "border border-violet-400/30 bg-violet-950/55 text-white shadow-[0_0_24px_rgba(139,92,246,0.35),inset_0_0_20px_rgba(139,92,246,0.15)]"
                : "border border-transparent text-violet-100/65 hover:border-white/5 hover:bg-black/25 hover:text-white"
            }`}
          >
            <Icon className="size-4 shrink-0 opacity-90" strokeWidth={1.75} />
            {item.label}
          </Link>
        );
      })}
    </nav>
  );
}