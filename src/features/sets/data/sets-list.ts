import { z } from "zod";
import { createSupabaseServerClient } from "@/lib/supabase/server";
import type { CatalogSet } from "@/features/sets/types";
import { singleDash } from "@/lib/text";

const setRowSchema = z.object({
  id: z.uuid(),
  name: z.string(),
  code: z.string(),
  released_at: z.string().nullable(),
  card_count: z.number().int(),
  set_type: z.string(),
});

export async function setsList(): Promise<CatalogSet[]> {
  const supabase = createSupabaseServerClient();
  const { data, error } = await supabase
    .from("sets")
    .select("id, name, code, released_at, card_count, set_type")
    .order("released_at", { ascending: false });

  if (error) {
    throw new Error(`Failed to load sets: ${error.message}`);
  }

  return z.array(setRowSchema).parse(data).map((set) => ({
    id: set.id,
    name: singleDash(set.name),
    code: set.code,
    releasedAt: set.released_at,
    cardCount: set.card_count,
    setType: set.set_type,
  }));
}
