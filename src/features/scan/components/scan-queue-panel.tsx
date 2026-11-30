import { CheckCircle2, CircleDashed, Plus } from "lucide-react";
import { GlassPanel } from "@/components/ui/glass-panel";
import { scannedCards } from "@/features/scan/data/scan-queue-mock-data";

export function ScanQueuePanel() {
  return (
    <GlassPanel className="flex flex-col border-violet-500/20 p-4">
      <div className="flex items-center justify-between gap-3">
        <h2 className="font-display text-2xl text-white">Scan Queue</h2>
        <span className="text-xs text-white/50">
          {scannedCards.length} cards pending
        </span>
      </div>

      <div className="mt-4 space-y-2">
        {scannedCards.map((card) => (
          <article
            key={card.id}
            className="flex items-center gap-3 rounded-xl border border-violet-500/20 bg-[#121224] p-2.5"
          >
            <div className="flex h-16 w-12 shrink-0 items-center justify-center rounded-md border border-violet-400/20 bg-gradient-to-b from-indigo-950 to-[#0d0d16] text-[10px] font-semibold text-violet-200/80">
              {card.name
                .split(" ")
                .map((word) => word[0])
                .join("")
                .slice(0, 2)}
            </div>
            <div className="min-w-0 flex-1">
              <p className="truncate text-sm text-white">{card.name}</p>
              <p className="mt-1 truncate text-xs text-white/55">{card.type}</p>
            </div>
            {card.status === "ready" ? (
              <CheckCircle2 className="size-5 shrink-0 text-blue-400" />
            ) : (
              <CircleDashed className="size-5 shrink-0 text-violet-400" />
            )}
          </article>
        ))}
      </div>

      <button
        type="button"
        className="mt-3 flex items-center justify-center gap-2 rounded-xl border border-dashed border-violet-400/30 bg-violet-950/20 px-4 py-3 text-sm text-violet-200 transition hover:border-violet-300/50 hover:bg-violet-950/35"
      >
        <Plus className="size-4" strokeWidth={1.75} />
        Scan Next Card
      </button>
      <p className="mt-2 text-center text-xs text-white/45">
        Cards stay here until you save them to the database.
      </p>
    </GlassPanel>
  );
}