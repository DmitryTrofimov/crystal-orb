import { z } from "zod";
import { resolveDisplayManaCost } from "@/features/card-details/lib/resolve-card-display";
import type { Collection, CollectionEntry } from "@/features/collection/types";
import { createSupabaseServerClient } from "@/lib/supabase/server";
import { capitalize } from "@/lib/text";

const copyRowSchema = z.object({
  card_id: z.uuid(),
  cards: z.object({
    name: z.string(),
    collector_number: z.string(),
    mana_cost: z.string().nullable(),
    rarity: z.string(),
    sets: z.object({
      code: z.string(),
    }),
    card_faces: z.array(
      z.object({
        face_index: z.number().int(),
        mana_cost: z.string().nullable(),
      })
    ),
    card_prices: z
      .object({
        usd: z.coerce.number().nullable(),
      })
      .nullable(),
  }),
});

function formatUsd(value: number | null | undefined): string {
  if (value === null || value === undefined) {
    return "-";
  }

  return `$ ${value.toFixed(2)}`;
}

export async function collectionList(): Promise<Collection> {
  const supabase = createSupabaseServerClient();
  const { data, error } = await supabase
    .from("collection_cards")
    .select(
      "card_id, cards(name, collector_number, mana_cost, rarity, sets(code), card_faces(face_index, mana_cost), card_prices(usd))"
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

    entries.set(copy.card_id, {
      cardId: copy.card_id,
      name: copy.cards.name,
      collectorNumber: copy.cards.collector_number,
      manaCost: resolveDisplayManaCost(copy.cards.mana_cost, copy.cards.card_faces),
      quantity: 1,
      price: formatUsd(copy.cards.card_prices?.usd),
      setCode: copy.cards.sets.code,
      rarity: capitalize(copy.cards.rarity),
    });
  }

  return {
    entries: [...entries.values()].sort((a, b) => a.name.localeCompare(b.name)),
    totalCopies: copies.length,
  };
}
