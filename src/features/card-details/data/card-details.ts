import { z } from "zod";
import {
  formatFaceStat,
  resolveDisplayFlavorText,
  resolveDisplayManaCost,
  resolveDisplayName,
  resolveDisplayOracleText,
  resolveDisplayStat,
  resolveDisplayTypeLine,
  resolveImageUrl,
} from "@/features/card-details/lib/resolve-card-display";
import type { CardDetail, CardFace } from "@/features/card-details/types";
import { createSupabaseServerClient } from "@/lib/supabase/server";
import { capitalize, singleDash } from "@/lib/text";

const cardFaceRowSchema = z.object({
  face_index: z.number().int(),
  name: z.string(),
  mana_cost: z.string().nullable(),
  type_line: z.string().nullable(),
  oracle_text: z.string().nullable(),
  flavor_text: z.string().nullable(),
  power: z.string().nullable(),
  toughness: z.string().nullable(),
  loyalty: z.string().nullable(),
  defense: z.string().nullable(),
  crop: z.string().nullable(),
});

const cardRowSchema = z.object({
  name: z.string(),
  collector_number: z.string(),
  mana_cost: z.string().nullable(),
  type_line: z.string().nullable(),
  oracle_text: z.string().nullable(),
  flavor_text: z.string().nullable(),
  power: z.string().nullable(),
  toughness: z.string().nullable(),
  loyalty: z.string().nullable(),
  defense: z.string().nullable(),
  rarity: z.string(),
  crop: z.string().nullable(),
  sets: z.object({
    code: z.string(),
  }),
  card_faces: z.array(cardFaceRowSchema),
});

function mapFaces(card: z.infer<typeof cardRowSchema>): CardFace[] {
  return card.card_faces
    .toSorted((a, b) => a.face_index - b.face_index)
    .map((face) => ({
      faceIndex: face.face_index,
      name: face.name,
      manaCost: face.mana_cost ?? "",
      typeLine: singleDash(face.type_line ?? ""),
      oracleText: singleDash(face.oracle_text ?? ""),
      flavorText: singleDash(face.flavor_text ?? ""),
      faceStat: formatFaceStat(
        face.type_line ?? "",
        face.power,
        face.toughness,
        face.defense,
        face.loyalty
      ),
    }));
}

export async function cardDetails(
  setCode: string,
  collectorNumber: string
): Promise<CardDetail | null> {
  const normalizedCode = setCode.trim().toLowerCase();
  const normalizedNumber = collectorNumber.trim();
  if (normalizedCode.length === 0 || normalizedNumber.length === 0) {
    return null;
  }

  const supabase = createSupabaseServerClient();
  const { data, error } = await supabase
    .from("cards")
    .select(
      `
        name,
        collector_number,
        mana_cost,
        type_line,
        oracle_text,
        flavor_text,
        power,
        toughness,
        loyalty,
        defense,
        rarity,
        crop,
        sets!inner(code),
        card_faces(face_index, name, mana_cost, type_line, oracle_text, flavor_text, power, toughness, loyalty, defense, crop)
      `
    )
    .eq("collector_number", normalizedNumber)
    .eq("lang", "en")
    .ilike("sets.code", normalizedCode)
    .maybeSingle();

  if (error) {
    throw new Error(`Failed to load card: ${error.message}`);
  }

  if (data === null) {
    return null;
  }

  const card = cardRowSchema.parse(data);
  const faces = mapFaces(card);

  return {
    name: card.name,
    displayName: resolveDisplayName(card.name, card.card_faces),
    collectorNumber: card.collector_number,
    rarity: capitalize(card.rarity),
    manaCost: resolveDisplayManaCost(card.mana_cost, card.card_faces),
    typeLine: resolveDisplayTypeLine(card.type_line, card.card_faces),
    oracleText: resolveDisplayOracleText(card.oracle_text, card.card_faces),
    flavorText: resolveDisplayFlavorText(card.flavor_text, card.card_faces),
    powerToughness: resolveDisplayStat(
      card.type_line,
      card.power,
      card.toughness,
      card.loyalty,
      card.defense,
      card.card_faces
    ),
    imageUrl: resolveImageUrl(card.crop, card.card_faces),
    faces,
  };
}
