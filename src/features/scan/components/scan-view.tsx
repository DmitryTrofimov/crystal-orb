"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { GlassPanel } from "@/components/ui/glass-panel";
import { PageHeader } from "@/components/layout/page-header";
import { CardDetailsPanel } from "@/features/scan/components/card-details-panel";
import { ScanQueuePanel } from "@/features/scan/components/scan-queue-panel";
import { fetchRandomCard } from "@/features/scan/lib/scryfall-client";
import type { ScryfallCard } from "@/lib/scryfall/types";

const emptyCard: ScryfallCard = {
  name: "",
  manaCost: "",
  typeLine: "",
  oracleText: "",
  rarity: "",
  setCode: "",
  setName: "",
  imageUrl: null,
};

export function ScanView() {
  const [isRandomLoading, setIsRandomLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [card, setCard] = useState<ScryfallCard>(emptyCard);
  const didLoadInitialRandomCard = useRef(false);

  const loadRandomCard = useCallback(async () => {
    try {
      setError(null);
      setIsRandomLoading(true);
      setCard(await fetchRandomCard());
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Random card lookup failed"
      );
    } finally {
      setIsRandomLoading(false);
    }
  }, []);

  useEffect(() => {
    if (didLoadInitialRandomCard.current) {
      return;
    }

    didLoadInitialRandomCard.current = true;
    void loadRandomCard();
  }, [loadRandomCard]);

  return (
    <>
      <PageHeader
        title="Scan"
        subtitle="Review scanned cards before adding them to the collection database."
      />
      <GlassPanel className="flex flex-1 flex-col gap-4 p-4 md:p-5">
        <div className="grid flex-1 gap-4 xl:grid-cols-[minmax(340px,1fr)_280px]">
          <CardDetailsPanel
            card={card}
            error={error}
            isRandomLoading={isRandomLoading}
            onRandom={loadRandomCard}
          />
          <ScanQueuePanel />
        </div>
      </GlassPanel>
    </>
  );
}