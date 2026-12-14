import { raritySegments } from "@/features/dashboard/data/dashboard-mock-data";

function getConicStops() {
  let current = 0;
  return raritySegments
    .map((segment) => {
      const start = current;
      current += segment.percent;
      return `${segment.color} ${start}% ${current}%`;
    })
    .join(", ");
}

export function RarityDonut() {
  const conicStops = getConicStops();

  return (
    <div className="relative mx-auto size-52 shrink-0">
      <div className="absolute inset-0 rounded-full bg-white/5" />
      <div
        className="absolute inset-0 rounded-full"
        style={{ background: `conic-gradient(from -90deg, ${conicStops})` }}
      />
      <div className="absolute inset-[22px] rounded-full bg-[#0b0b14]" />
      <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
        <span className="font-display text-2xl font-semibold text-white">
          4 728
        </span>
        <span className="text-sm text-white/60">Cards</span>
      </div>
    </div>
  );
}
