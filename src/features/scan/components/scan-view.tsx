import { PageHeader } from "@/components/layout/page-header";
import { GlassPanel } from "@/components/ui/glass-panel";
import { ScanQueuePanel } from "@/features/scan/components/scan-queue-panel";

export function ScanView() {
  return (
    <>
      <PageHeader
        title="Scan"
        subtitle="Review scanned cards before adding them to the collection database."
      />
      <div className="grid flex-1 gap-4 xl:grid-cols-[minmax(340px,1fr)_280px]">
        <GlassPanel className="flex flex-col border-violet-500/20 p-4">
          <h2 className="font-display text-2xl font-semibold text-white">Scan Session</h2>
        </GlassPanel>
        <ScanQueuePanel />
      </div>
    </>
  );
}
