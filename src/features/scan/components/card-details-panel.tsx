import { Loader2, Save, ScanLine, Sparkles } from "lucide-react";
import { GlassPanel } from "@/components/ui/glass-panel";
import { ManaCost } from "@/features/scan/components/mana-cost";
import { getManaSymbolUrl } from "@/lib/scryfall/assets";
import type { ScryfallCard } from "@/lib/scryfall/types";

type CardDetailsPanelProps = {
  card: ScryfallCard;
  error: string | null;
  isRandomLoading: boolean;
  onRandom: () => void;
};

const oracleSymbolPattern = /(\{[^}]+\})/g;
const rarityColors: Record<string, string> = {
  common: "#4d8cff",
  uncommon: "#c0c0c0",
  rare: "#eab308",
  mythic: "#f97316",
};

function RarityDot({ rarity }: { rarity: string }) {
  if (!rarity) {
    return null;
  }

  const color = rarityColors[rarity.toLowerCase()] ?? "#a855f7";

  return (
    <span
      aria-label={`${rarity} rarity`}
      className="size-2.5 shrink-0 rounded-full"
      style={{ backgroundColor: color }}
      title={rarity}
    />
  );
}

function formatRarity(rarity: string): string {
  if (!rarity) {
    return "";
  }

  return rarity.charAt(0).toUpperCase() + rarity.slice(1);
}

function OracleText({ text }: { text: string }) {
  if (!text) {
    return null;
  }

  return (
    <p className="mt-3 text-sm leading-relaxed whitespace-pre-wrap text-white/80">
      {text.split(oracleSymbolPattern).map((part, index) => {
        const symbolMatch = part.match(/^\{([^}]+)\}$/);
        if (!symbolMatch) {
          return part;
        }

        return (
          <img
            key={`${part}-${index}`}
            src={getManaSymbolUrl(symbolMatch[1])}
            alt={part}
            title={part}
            className="mx-0.5 inline h-4 w-4 align-[-0.125em]"
          />
        );
      })}
    </p>
  );
}

export function CardDetailsPanel({
  card,
  error,
  isRandomLoading,
  onRandom,
}: CardDetailsPanelProps) {
  const hasName = card.name.trim().length > 0;
  const hasTypeLine = card.typeLine.trim().length > 0;
  const releaseName = card.setName || (card.setCode ? card.setCode.toUpperCase() : "");
  const typeAndRelease = hasTypeLine
    ? [card.typeLine, releaseName].filter(Boolean).join(" / ")
    : "";
  const hasOracleText = card.oracleText.trim().length > 0;

  return (
    <GlassPanel className="flex flex-col border-violet-500/20 p-4">
      <div className="flex items-center justify-between gap-3">
        <h2 className="font-display text-2xl text-white">Card Details</h2>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={onRandom}
            disabled={isRandomLoading}
            className="inline-flex min-w-[102px] items-center justify-center gap-2 whitespace-nowrap rounded-lg border border-violet-400/30 bg-violet-950/35 px-3 py-1.5 text-xs text-violet-100 transition hover:bg-violet-900/40 disabled:cursor-not-allowed disabled:opacity-60"
          >
            {isRandomLoading ? (
              <Loader2 className="size-3.5 animate-spin" />
            ) : (
              <Sparkles className="size-3.5" />
            )}
            Random
          </button>
          <button
            type="button"
            className="inline-flex min-w-[102px] items-center justify-center gap-2 whitespace-nowrap rounded-lg border border-violet-400/30 bg-violet-950/35 px-3 py-1.5 text-xs text-violet-100"
          >
            <ScanLine className="size-3.5" />
            Scan
          </button>
        </div>
      </div>

      {error ? (
        <p className="mt-2 text-center text-xs text-rose-200/80">{error}</p>
      ) : null}

      <div className="mt-4 flex gap-4">
        <div className="flex w-[265px] shrink-0 flex-col gap-3">
          <div className="flex h-[370px] w-full items-center justify-center overflow-hidden rounded-lg border border-violet-400/20 bg-black/35">
            {card.imageUrl ? (
              <img
                src={card.imageUrl}
                alt={card.name || "Scanned MTG card"}
                width={250}
                height={350}
                className="h-[350px] w-[250px] bg-black/35 object-cover"
              />
            ) : null}
          </div>
          <button
            type="button"
            className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-violet-400/30 bg-violet-950/35 px-4 py-2.5 text-sm font-medium text-violet-100 transition hover:bg-violet-900/40"
          >
            <Save className="size-4" />
            Add to Queue
          </button>
        </div>
        <div className="flex flex-1 flex-col gap-3">
          <div>
            {hasName ? (
              <>
                <div className="flex flex-wrap items-center gap-2">
                  <RarityDot rarity={card.rarity} />
                  <p className="font-display text-xl font-semibold text-white">
                    {card.name}
                  </p>
                  <ManaCost manaCost={card.manaCost} className="mt-0" />
                </div>
                <div className="mt-2 h-px w-full bg-gradient-to-r from-transparent via-violet-400/50 to-transparent" />
              </>
            ) : null}
            {hasTypeLine ? (
              <>
                <p className="mt-1 text-sm text-white/90">{typeAndRelease}</p>
                <div className="mt-2 h-px w-full bg-gradient-to-r from-transparent via-violet-400/50 to-transparent" />
              </>
            ) : null}
            {hasOracleText ? (
              <>
                <OracleText text={card.oracleText} />
                <div className="mt-3 h-px w-full bg-gradient-to-r from-transparent via-violet-400/50 to-transparent" />
                <p className="mt-3 text-sm text-white/90">
                  {formatRarity(card.rarity)}
                </p>
                <div className="mt-3 h-px w-full bg-gradient-to-r from-transparent via-violet-400/50 to-transparent" />
              </>
            ) : null}
          </div>
        </div>
      </div>
    </GlassPanel>
  );
}