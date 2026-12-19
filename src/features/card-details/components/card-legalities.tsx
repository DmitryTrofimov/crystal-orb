"use client";

import { useParams, usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { CardDivider } from "@/components/ui/card-divider";
import { violetPillClassName } from "@/components/ui/violet-pill";
import type { CardLegality, CardLegalityStatus } from "@/features/card-details/types";

const PRIMARY_FORMAT_KEYS = new Set(["standard", "modern", "commander", "brawl"]);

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

const STATUS_CLASS: Record<CardLegalityStatus, string> = {
  legal: "text-violet-50",
  not_legal: "text-violet-200/40",
  restricted: "text-violet-200",
  banned: "text-white/80",
};

const STATUS_ARIA_LABEL: Record<CardLegalityStatus, string> = {
  legal: "legal",
  not_legal: "not legal",
  restricted: "restricted",
  banned: "banned",
};

type CardLegalitiesProps = {
  legalities: CardLegality[];
};

function formatLabel(format: string): string {
  return FORMAT_LABELS[format] ?? format;
}

function LegalityPill({ item }: { item: CardLegality }) {
  const label = formatLabel(item.format);
  return (
    <li>
      <span
        className={`inline-flex ${violetPillClassName} ${STATUS_CLASS[item.status]}`}
        aria-label={`${label}, ${STATUS_ARIA_LABEL[item.status]}`}
      >
        {label}
      </span>
    </li>
  );
}

export function CardLegalities({ legalities }: CardLegalitiesProps) {
  const pathname = usePathname();
  const params = useParams();
  const setCode = typeof params.setCode === "string" ? params.setCode : "";
  const cardNumber = typeof params.cardNumber === "string" ? params.cardNumber : "";
  const [showAll, setShowAll] = useState(false);

  useEffect(() => {
    setShowAll(false);
  }, [pathname, setCode, cardNumber]);

  if (legalities.length === 0) {
    return <p className="text-sm text-violet-200/70">-</p>;
  }

  const primaryLegalities = legalities.filter((item) => PRIMARY_FORMAT_KEYS.has(item.format));
  const extraLegalities = legalities.filter((item) => !PRIMARY_FORMAT_KEYS.has(item.format));
  const hasExtra = extraLegalities.length > 0;

  return (
    <div>
      <ul className="flex w-full flex-wrap items-center gap-2 text-sm">
        {primaryLegalities.map((item) => (
          <LegalityPill key={item.format} item={item} />
        ))}
        {showAll
          ? extraLegalities.map((item) => <LegalityPill key={item.format} item={item} />)
          : null}
        {hasExtra ? (
          <li className="flex items-center">
            <button
              type="button"
              onClick={() => setShowAll((value) => !value)}
              className="text-sm text-violet-200/80 underline decoration-violet-400/40 underline-offset-2 transition hover:text-violet-100"
            >
              {showAll ? "Show Less" : "Show More"}
            </button>
          </li>
        ) : null}
      </ul>
      <CardDivider />
    </div>
  );
}