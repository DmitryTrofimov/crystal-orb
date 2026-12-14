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
      <GlassPanel className="flex flex-1 flex-col gap-4 p-4 md:p-5">
        <div className="grid flex-1 gap-4 xl:grid-cols-[minmax(340px,1fr)_280px]">
          <GlassPanel className="flex flex-col border-violet-500/20 p-4">
            <h2 className="font-display text-2xl font-semibold text-white">Scan Session</h2>
          </GlassPanel>
          <ScanQueuePanel />
        </div>
      </GlassPanel>
    </>
  );
}
