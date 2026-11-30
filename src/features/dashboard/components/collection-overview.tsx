import { GlassPanel } from "@/components/ui/glass-panel";
import { RarityDonut } from "@/features/dashboard/components/rarity-donut";
import { raritySegments } from "@/features/dashboard/data/dashboard-mock-data";

export function CollectionOverview() {
  return (
    <GlassPanel className="flex h-full flex-col p-5 md:p-6">
      <h2 className="text-base font-medium text-white">Collection Overview</h2>
      <div className="mt-6 flex flex-1 flex-col items-center gap-6 sm:flex-row sm:items-center sm:justify-between">
        <RarityDonut />
        <ul className="w-full space-y-3 sm:max-w-[11rem]">
          {raritySegments.map((item) => (
            <li key={item.name} className="flex items-center justify-between gap-3 text-sm">
              <span className="flex items-center gap-2 text-white/70">
                <span
                  className="size-2.5 shrink-0 rounded-full"
                  style={{ backgroundColor: item.color }}
                />
                {item.name}
              </span>
              <span className="font-medium text-white/90">{item.percent}%</span>
            </li>
          ))}
        </ul>
      </div>
    </GlassPanel>
  );
}
