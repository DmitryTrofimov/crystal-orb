import Image from "next/image";
import { SidebarNav } from "@/components/layout/sidebar-nav";

export function Sidebar() {
  return (
    <aside className="relative flex min-h-screen w-56 shrink-0 flex-col overflow-hidden border-r border-violet-500/15">
      <div className="relative z-10 flex min-h-screen flex-col px-4 pb-6 pt-6">
        <div className="flex flex-col items-center gap-2 pb-2 text-center">
          <div className="relative flex items-center justify-center rounded-full p-1">
            <Image
              src="/images/crystal-orb-logo.png"
              alt="Crystal Orb"
              width={72}
              height={72}
              className="relative z-10 h-14 w-14 object-contain drop-shadow-[0_0_14px_rgba(167,139,250,0.95)]"
            />
            <span className="absolute inset-0 rounded-full bg-violet-500/25 blur-xl" />
          </div>
          <div>
            <p className="font-display text-lg font-semibold tracking-wide text-white">
              Crystal Orb
            </p>
            <p className="text-[11px] uppercase tracking-widest text-violet-200/40">
              Your Arcane Companion
            </p>
          </div>
        </div>

        <SidebarNav />

        <div className="mt-auto flex justify-center pt-8">
          <div className="h-px w-16 bg-gradient-to-r from-transparent via-violet-400/50 to-transparent" />
        </div>
      </div>
    </aside>
  );
}
