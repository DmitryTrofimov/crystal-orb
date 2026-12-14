import { Layers, LayoutGrid, Sparkles } from "lucide-react";
import { GlassPanel } from "@/components/ui/glass-panel";
import { stats } from "@/features/dashboard/data/dashboard-mock-data";

const accentStyles = {
  blue: {
    border: "border-blue-400/25",
    glow: "shadow-[0_0_24px_rgba(77,140,255,0.12)]",
    icon: "text-blue-400 bg-blue-500/15",
    Icon: Layers,
  },
  purple: {
    border: "border-violet-400/25",
    glow: "shadow-[0_0_24px_rgba(168,85,247,0.12)]",
    icon: "text-violet-400 bg-violet-500/15",
    Icon: Sparkles,
  },
  gold: {
    border: "border-amber-400/25",
    glow: "shadow-[0_0_24px_rgba(234,179,8,0.12)]",
    icon: "text-amber-400 bg-amber-500/15",
    Icon: LayoutGrid,
  },
  teal: {
    border: "border-teal-400/25",
    glow: "shadow-[0_0_24px_rgba(45,212,191,0.12)]",
    icon: "text-teal-400 bg-teal-500/15",
    Icon: Sparkles,
  },
};

export function StatCards() {
  return (
    <div className="grid grid-cols-2 gap-3 xl:grid-cols-4">
      {stats.map((stat) => {
        const style = accentStyles[stat.accent];
        const Icon = style.Icon;
        return (
          <GlassPanel
            key={stat.label}
            className={`p-4 ${style.border} ${style.glow}`}
          >
            <div className="flex items-start justify-between gap-2">
              <div>
                <p className="text-xs text-white/50">{stat.label}</p>
                <p className="mt-1 font-display text-2xl font-semibold text-white">
                  {stat.value}
                </p>
              </div>
              <div
                className={`flex size-9 items-center justify-center rounded-lg ${style.icon}`}
              >
                <Icon className="size-4" strokeWidth={1.75} />
              </div>
            </div>
          </GlassPanel>
        );
      })}
    </div>
  );
}
