import { violetPillClassName } from "@/components/ui/violet-pill";
import type { CardLegality, CardLegalityStatus } from "@/features/card-details/types";

const FORMAT_LABELS: Record<string, string> = {
  standard: "Standard",
  pioneer: "Pioneer",
  modern: "Modern",
  legacy: "Legacy",
  vintage: "Vintage",
  commander: "Commander",
  oathbreaker: "Oathbreaker",
  alchemy: "Alchemy",
  historic: "Historic",
  brawl: "Brawl",
  competitivebrawl: "Comp. Brawl",
  timeless: "Timeless",
  pauper: "Pauper",
  penny: "Penny",
  future: "Future",
  gladiator: "Gladiator",
  standardbrawl: "Standard Brawl",
  paupercommander: "Pauper Commander",
  duel: "Duel",
  oldschool: "Old School",
  premodern: "Premodern",
  predh: "PreDH",
  explorer: "Explorer",
  tlr: "TLR",
};

const STATUS_LABELS: Record<CardLegalityStatus, string> = {
  legal: "Legal",
  not_legal: "Not Legal",
  restricted: "Restricted",
  banned: "Banned",
};

const STATUS_CLASS: Record<CardLegalityStatus, string> = {
  legal: "text-violet-50",
  not_legal: "text-violet-200/40",
  restricted: "text-violet-200",
  banned: "text-white/80",
};

type CardLegalitiesProps = {
  legalities: CardLegality[];
};

function formatLabel(format: string): string {
  return FORMAT_LABELS[format] ?? format;
}

export function CardLegalities({ legalities }: CardLegalitiesProps) {
  if (legalities.length === 0) {
    return <p className="text-sm text-violet-200/70">-</p>;
  }

  const midpoint = Math.ceil(legalities.length / 2);
  const columns = [legalities.slice(0, midpoint), legalities.slice(midpoint)].filter(
    (column) => column.length > 0,
  );

  return (
    <div className="grid grid-cols-2 gap-x-6">
      {columns.map((column) => (
        <ul key={column[0].format} className="flex flex-col gap-2">
          {column.map((item) => (
            <li key={item.format} className="flex items-center gap-2 text-sm">
              <span
                className={`inline-flex w-28 justify-center ${violetPillClassName} ${STATUS_CLASS[item.status]}`}
              >
                {STATUS_LABELS[item.status]}
              </span>
              <span className="text-violet-200/45">-</span>
              <span className="text-violet-100">{formatLabel(item.format)}</span>
            </li>
          ))}
        </ul>
      ))}
    </div>
  );
}
