import { Camera, LayoutGrid, Sparkles } from "lucide-react";
import { GlassPanel } from "@/components/ui/glass-panel";
import { recentActivity } from "@/features/dashboard/data/dashboard-mock-data";

const activityIcons = {
  camera: Camera,
  deck: LayoutGrid,
  sparkles: Sparkles,
};

export function RecentActivity() {
  return (
    <GlassPanel className="flex h-full flex-col p-5 md:p-6">
      <h2 className="text-base font-medium text-white">Recent Activity</h2>
      <ul className="mt-5 space-y-5">
        {recentActivity.map((item) => {
          const Icon = activityIcons[item.icon];
          return (
            <li key={item.id} className="flex gap-3">
              <div
                className="flex size-9 shrink-0 items-center justify-center rounded-lg border border-white/10 bg-white/5"
                style={{ color: item.accent }}
              >
                <Icon className="size-4" strokeWidth={1.75} />
              </div>
              <div className="min-w-0 flex-1 border-l border-white/10 pl-3">
                <p className="text-sm text-white/85">{item.title}</p>
                <p className="mt-0.5 text-xs text-white/45">{item.time}</p>
              </div>
            </li>
          );
        })}
      </ul>
    </GlassPanel>
  );
}
