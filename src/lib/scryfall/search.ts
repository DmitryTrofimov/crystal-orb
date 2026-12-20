import { z } from "zod";
import { SCRYFALL_HEADERS } from "@/lib/scryfall/http";

const AUTOCOMPLETE_LIMIT = 20;

const autocompleteSchema = z.object({
  data: z.array(z.string()),
});

const cardSearchHitSchema = z.object({
  name: z.string(),
  collector_number: z.string(),
  set: z.string(),
  scryfall_uri: z.url(),
  frame_effects: z.array(z.string()).optional(),
  set_type: z.string().optional(),
});

const searchResponseSchema = z.object({
  data: z.array(cardSearchHitSchema),
  has_more: z.boolean(),
  next_page: z.url().optional(),
});

export type PromoStampTag = "Stamp" | "Planeswalker Stamp";

export type ScryfallCardSuggestion = {
  name: string;
  collectorNumber: string;
  setCode: string;
  scryfallUri: string;
  isShowcase: boolean;
  isExtendedArt: boolean;
  promoStampTag: PromoStampTag | null;
};

function normalizeCardWord(word: string): string {
  return word.toLowerCase().replaceAll(/[^a-z0-9]/g, "");
}

function cardNameWords(name: string): string[] {
  return name.split(/\s+/).map(normalizeCardWord).filter((word) => word.length > 0);
}

function matchesNameByQueryTokens(cardName: string, query: string): boolean {
  const tokens = query
    .trim()
    .split(/\s+/)
    .map(normalizeCardWord)
    .filter((token) => token.length > 0);
  if (tokens.length === 0) {
    return false;
  }

  const words = cardNameWords(cardName);
  return tokens.every((token) => words.some((word) => word.startsWith(token)));
}

function resolvePromoStampTag(
  setType: string | undefined,
  collectorNumber: string,
): PromoStampTag | null {
  if (setType !== "promo") {
    return null;
  }

  const number = collectorNumber.toLowerCase();
  if (number.includes("p")) {
    return "Planeswalker Stamp";
  }
  if (number.includes("s")) {
    return "Stamp";
  }

  return null;
}

function escapeExactName(name: string): string {
  return name.replaceAll("\\", "\\\\").replaceAll('"', '\\"');
}

function buildExactNamesQuery(names: string[]): string {
  return names.map((name) => `!"${escapeExactName(name)}"`).join(" or ");
}

async function fetchAutocompleteNames(query: string, signal: AbortSignal): Promise<string[]> {
  const url = new URL("https://api.scryfall.com/cards/autocomplete");
  url.searchParams.set("q", query);

  const response = await fetch(url, { signal, headers: SCRYFALL_HEADERS });
  if (!response.ok) {
    throw new Error(`Scryfall autocomplete failed (${response.status})`);
  }

  const parsed = autocompleteSchema.parse(await response.json());
  return parsed.data.filter((name) => matchesNameByQueryTokens(name, query)).slice(0, AUTOCOMPLETE_LIMIT);
}

function mapSearchHit(card: z.infer<typeof cardSearchHitSchema>): ScryfallCardSuggestion {
  const frameEffects = card.frame_effects ?? [];

  return {
    name: card.name,
    collectorNumber: card.collector_number,
    setCode: card.set,
    scryfallUri: card.scryfall_uri,
    isShowcase: frameEffects.includes("showcase"),
    isExtendedArt: frameEffects.includes("extendedart"),
    promoStampTag: resolvePromoStampTag(card.set_type, card.collector_number),
  };
}

export function getScryfallSuggestionTags(suggestion: ScryfallCardSuggestion): string[] {
  const tags: string[] = [];
  if (suggestion.isShowcase) {
    tags.push("Showcase");
  }
  if (suggestion.isExtendedArt) {
    tags.push("Extended");
  }
  if (suggestion.promoStampTag) {
    tags.push(suggestion.promoStampTag);
  }
  return tags;
}

async function fetchSearchPrintings(
  url: string,
  signal: AbortSignal,
): Promise<z.infer<typeof cardSearchHitSchema>[]> {
  const response = await fetch(url, { signal, headers: SCRYFALL_HEADERS });
  if (response.status === 404) {
    return [];
  }
  if (!response.ok) {
    throw new Error(`Scryfall search failed (${response.status})`);
  }

  const parsed = searchResponseSchema.parse(await response.json());
  const rows = [...parsed.data];
  if (parsed.has_more && parsed.next_page) {
    rows.push(...(await fetchSearchPrintings(parsed.next_page, signal)));
  }

  return rows;
}

async function fetchCardsForNames(
  names: string[],
  signal: AbortSignal,
): Promise<ScryfallCardSuggestion[]> {
  if (names.length === 0) {
    return [];
  }

  const url = new URL("https://api.scryfall.com/cards/search");
  url.searchParams.set("q", buildExactNamesQuery(names));
  url.searchParams.set("unique", "prints");
  url.searchParams.set("order", "set");

  const printings = await fetchSearchPrintings(url.toString(), signal);
  const byName = new Map<string, ScryfallCardSuggestion[]>();

  for (const card of printings) {
    const suggestion = mapSearchHit(card);
    const existing = byName.get(card.name);
    if (existing) {
      existing.push(suggestion);
    } else {
      byName.set(card.name, [suggestion]);
    }
  }

  return names.flatMap((name) => {
    const hits = byName.get(name) ?? [];
    return hits.toSorted((a, b) => a.setCode.localeCompare(b.setCode));
  });
}

export async function searchScryfallCards(
  query: string,
  signal: AbortSignal,
): Promise<ScryfallCardSuggestion[]> {
  const trimmed = query.trim();
  if (trimmed.length < 2) {
    return [];
  }

  const names = await fetchAutocompleteNames(trimmed, signal);
  return fetchCardsForNames(names, signal);
}