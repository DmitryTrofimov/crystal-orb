import type { ScryfallLookupResponse } from "@/app/api/scryfall/lookup/route";
import { mapLookupToCard } from "@/lib/scryfall/map-card";
import type { ScryfallCard } from "@/lib/scryfall/types";

async function fetchRandomCardOnScryfall(): Promise<ScryfallLookupResponse> {
  const response = await fetch("/api/scryfall/lookup");
  const payload = (await response.json()) as ScryfallLookupResponse | { error?: string };

  if (!response.ok) {
    const message =
      "error" in payload && payload.error
        ? payload.error
        : "Random Scryfall lookup failed.";
    throw new Error(message);
  }

  return payload as ScryfallLookupResponse;
}

export async function fetchRandomCard(): Promise<ScryfallCard> {
  const lookup = await fetchRandomCardOnScryfall();
  return mapLookupToCard(lookup);
}