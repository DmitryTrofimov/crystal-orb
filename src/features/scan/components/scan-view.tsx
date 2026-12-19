import { GlassPanel } from "@/components/ui/glass-panel";
import { ScanQueuePanel } from "@/features/scan/components/scan-queue-panel";

export function ScanView() {
  return (
    <div className="grid flex-1 gap-4 xl:grid-cols-[minmax(340px,1fr)_280px]">
      <GlassPanel className="flex flex-col border-violet-500/20 p-4">
        <h2 className="font-display text-2xl font-semibold text-white">Scan Session</h2>
      </GlassPanel>
      <ScanQueuePanel />
    </div>
  );
}
