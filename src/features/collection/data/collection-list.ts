import { z } from "zod";
import { resolveDisplayManaCost } from "@/features/card-details/lib/resolve-card-display";
import type { Collection, CollectionEntry } from "@/features/collection/types";
import { createSupabaseServerClient } from "@/lib/supabase/server";
import { parseManaCostSymbols } from "@/lib/scryfall/assets";
import { capitalize } from "@/lib/text";

const CARD_COLORS = new Set(["W", "U", "B", "R", "G"]);

const copyRowSchema = z.object({
  card_id: z.uuid(),
  cards: z.object({
    name: z.string(),
    collector_number: z.string(),
    mana_cost: z.string().nullable(),
    colors: z.array(z.string()),
    rarity: z.string(),
    sets: z.object({
      code: z.string(),
      name: z.string(),
    }),
    card_faces: z.array(
      z.object({
        face_index: z.number().int(),
        mana_cost: z.string().nullable(),
        colors: z.array(z.string()),
      })
    ),
    card_prices: z
      .object({
        usd: z.coerce.number().nullable(),
        usd_foil: z.coerce.number().nullable(),
        eur: z.coerce.number().nullable(),
        eur_foil: z.coerce.number().nullable(),
      })
      .nullable(),
  }),
});

function priceOrNull(value: number | null | undefined): number | null {
  return value ?? null;
}

function normalizeColors(values: string[]): string[] {
  return values.map((color) => color.toUpperCase()).filter((color) => CARD_COLORS.has(color));
}

function colorsFromManaCost(manaCost: string): string[] {
  const colors = new Set<string>();
  for (const symbol of parseManaCostSymbols(manaCost)) {
    for (const part of symbol.toUpperCase().split("/")) {
      if (CARD_COLORS.has(part)) {
        colors.add(part);
      }
    }
  }

  return [...colors];
}

function resolveCardColors(cardColors: string[], faceColors: string[][], manaCost: string): string[] {
  const stored = [...new Set(normalizeColors([...cardColors, ...faceColors.flat()]))];
  if (stored.length > 0) {
    return stored;
  }

  return colorsFromManaCost(manaCost);
}

export async function collectionList(): Promise<Collection> {
  const supabase = createSupabaseServerClient();
  const { data, error } = await supabase
    .from("collection_cards")
    .select(
      "card_id, cards(name, collector_number, mana_cost, colors, rarity, sets(code, name), card_faces(face_index, mana_cost, colors), card_prices(usd, usd_foil, eur, eur_foil))"
    );

  if (error) {
    throw new Error(`Failed to load collection: ${error.message}`);
  }

  const copies = z.array(copyRowSchema).parse(data);
  const entries = new Map<string, CollectionEntry>();

  for (const copy of copies) {
    const existing = entries.get(copy.card_id);
    if (existing) {
      existing.quantity += 1;
      continue;
    }

    const manaCost = resolveDisplayManaCost(copy.cards.mana_cost, copy.cards.card_faces);
    entries.set(copy.card_id, {
      cardId: copy.card_id,
      name: copy.cards.name,
      collectorNumber: copy.cards.collector_number,
      manaCost,
      colors: resolveCardColors(
        copy.cards.colors,
        copy.cards.card_faces.map((face) => face.colors),
        manaCost,
      ),
      quantity: 1,
      usd: priceOrNull(copy.cards.card_prices?.usd),
      usdFoil: priceOrNull(copy.cards.card_prices?.usd_foil),
      eur: priceOrNull(copy.cards.card_prices?.eur),
      eurFoil: priceOrNull(copy.cards.card_prices?.eur_foil),
      setCode: copy.cards.sets.code,
      setName: copy.cards.sets.name,
      rarity: capitalize(copy.cards.rarity),
    });
  }

  return {
    entries: [...entries.values()].sort((a, b) => a.name.localeCompare(b.name)),
    totalCopies: copies.length,
  };
}
