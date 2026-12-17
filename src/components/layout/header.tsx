import Image from "next/image";
import Link from "next/link";
import { HeaderSearch } from "@/components/layout/header-search";
import { HeaderNavSlot } from "@/components/layout/header-nav";

export function Header() {
  return (
    <header className="relative z-20 flex shrink-0 items-center gap-4 border-b border-violet-500/15 px-4 py-3 text-base font-bold md:gap-6 md:px-6">
      <Link
        href="/"
        className="flex shrink-0 items-center gap-3 rounded-xl transition-opacity hover:opacity-90"
        aria-label="Crystal Orb home"
      >
        <div className="relative flex items-center justify-center">
          <Image
            src="/images/crystal-orb-logo.png"
            alt=""
            width={40}
            height={40}
            loading="eager"
            className="relative z-10 h-10 w-10 object-contain drop-shadow-[0_0_14px_rgba(167,139,250,0.95)]"
          />
          <span className="absolute inset-0 rounded-full bg-violet-500/25 blur-xl" />
        </div>
        <div className="hidden leading-tight sm:block">
          <p className="tracking-wide text-white">Crystal Orb</p>
          <p className="text-[10px] font-normal uppercase tracking-widest text-violet-200/40">
            Your Arcane Companion
          </p>
        </div>
      </Link>
      <HeaderNavSlot />
      <HeaderSearch />
    </header>
  );
}
