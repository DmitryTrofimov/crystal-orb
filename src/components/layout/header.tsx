import { Search } from "lucide-react";
import Image from "next/image";
import { Suspense } from "react";
import { HeaderNav, HeaderNavFallback } from "@/components/layout/header-nav";

export function Header() {
  return (
    <header className="relative z-20 flex shrink-0 items-center gap-4 border-b border-violet-500/15 px-4 py-3 md:gap-6 md:px-6">
      <div className="flex shrink-0 items-center gap-3">
        <div className="relative flex items-center justify-center">
          <Image
            src="/images/crystal-orb-logo.png"
            alt="Crystal Orb"
            width={40}
            height={40}
            loading="eager"
            className="relative z-10 h-10 w-10 object-contain drop-shadow-[0_0_14px_rgba(167,139,250,0.95)]"
          />
          <span className="absolute inset-0 rounded-full bg-violet-500/25 blur-xl" />
        </div>
        <div className="hidden leading-tight sm:block">
          <p className="font-display text-base font-semibold tracking-wide text-white">
            Crystal Orb
          </p>
          <p className="text-[10px] uppercase tracking-widest text-violet-200/40">
            Your Arcane Companion
          </p>
        </div>
      </div>
      <Suspense fallback={<HeaderNavFallback />}>
        <HeaderNav />
      </Suspense>
      <label className="relative shrink-0">
        <Search
          className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-violet-200/50"
          strokeWidth={1.75}
        />
        <input
          type="search"
          placeholder="Search cards"
          aria-label="Search cards"
          className="h-9 w-36 rounded-xl border border-violet-400/25 bg-violet-950/35 pr-3 pl-9 text-sm text-violet-100 outline-none placeholder:text-violet-200/40 focus:border-violet-300/50 sm:w-52 md:w-72"
        />
      </label>
    </header>
  );
}
