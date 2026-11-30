import Image from "next/image";
import { GlassPanel } from "@/components/ui/glass-panel";

export function AiAssistantBanner() {
  return (
    <GlassPanel className="overflow-hidden border-violet-500/20 p-5 md:flex md:items-center md:gap-6 md:p-6">
      <div className="relative mx-auto flex w-full max-w-[140px] shrink-0 items-center justify-center md:mx-0">
        <Image
          src="/images/spellbook-logo.png"
          alt="AI Assistant Spellbook"
          width={830}
          height={800}
          className="h-auto w-full object-contain drop-shadow-[0_0_24px_rgba(139,92,246,0.55)]"
          priority
        />
      </div>
      <div className="mt-4 flex-1 text-center md:mt-0 md:text-left">
        <h2 className="font-display text-xl font-semibold text-white">
          Awake the Wisdom of AI Wizard
        </h2>
        <p className="mt-2 max-w-lg text-sm leading-relaxed text-white/60">
          Forge Your Deck With Magic
        </p>
      </div>
    </GlassPanel>
  );
}
