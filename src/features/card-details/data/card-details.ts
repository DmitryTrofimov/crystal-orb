import { z } from "zod";
import {
  formatFaceStatDisplay,
  resolveDisplayArtist,
  resolveDisplayFlavorText,
  resolveDisplayManaCost,
  resolveDisplayName,
  resolveDisplayOracleText,
  resolveFaceStatDisplay,
  resolveDisplayTypeLine,
  faceCropUrl,
  resolveImageUrl,
} from "@/features/card-details/lib/card-display";
import type { CardDetail, CardFace, CardLegality } from "@/features/card-details/types";
import { createSupabaseServerClient } from "@/lib/supabase/server";
import { capitalize, formatCardLanguage, singleDash } from "@/lib/text";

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
  artist: z.string().nullable(),
});

const FORMAT_ORDER = [
  "standard",
  "pioneer",
  "modern",
  "legacy",
  "vintage",
  "commander",
  "oathbreaker",
  "alchemy",
  "historic",
  "brawl",
  "competitivebrawl",
  "timeless",
  "pauper",
  "penny",
] as const;

const legalityStatusSchema = z.enum(["legal", "not_legal", "restricted", "banned"]);

const legalityRowSchema = z.object({
  format: z.string(),
  status: legalityStatusSchema,
});

const cardRowSchema = z.object({
  oracle_id: z.uuid(),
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
  lang: z.string(),
  finishes: z.array(z.string()),
  crop: z.string().nullable(),
  artist: z.string().nullable(),
  sets: z.object({
    code: z.string(),
    name: z.string(),
  }),
  card_faces: z.array(cardFaceRowSchema),
});

function mapLegalities(rows: z.infer<typeof legalityRowSchema>[]): CardLegality[] {
  const byFormat = new Map(rows.map((row) => [row.format, row.status]));

  return FORMAT_ORDER.flatMap((format) => {
    const status = byFormat.get(format);
    return status ? [{ format, status }] : [];
  });
}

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
      faceStat: formatFaceStatDisplay(
        face.type_line ?? "",
        face.power,
        face.toughness,
        face.defense,
        face.loyalty
      ),
      imageUrl: faceCropUrl(face.crop),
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
        oracle_id,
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
        lang,
        finishes,
        crop,
        artist,
        sets!inner(code, name),
        card_faces(face_index, name, mana_cost, type_line, oracle_text, flavor_text, power, toughness, loyalty, defense, crop, artist)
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
  const { data: legalityData, error: legalityError } = await supabase
    .from("card_legalities")
    .select("format, status")
    .eq("oracle_id", card.oracle_id);

  if (legalityError) {
    throw new Error(`Failed to load card legalities: ${legalityError.message}`);
  }

  const legalities = mapLegalities(z.array(legalityRowSchema).parse(legalityData ?? []));

  return {
    name: card.name,
    displayName: resolveDisplayName(card.name, card.card_faces),
    collectorNumber: card.collector_number,
    rarity: capitalize(card.rarity),
    lang: formatCardLanguage(card.lang),
    finishes:
      card.finishes.length > 0 ? card.finishes.map((finish) => capitalize(finish)).join("/") : "-",
    manaCost: resolveDisplayManaCost(card.mana_cost, card.card_faces),
    typeLine: resolveDisplayTypeLine(card.type_line, card.card_faces),
    oracleText: resolveDisplayOracleText(card.oracle_text, card.card_faces),
    flavorText: resolveDisplayFlavorText(card.flavor_text, card.card_faces),
    faceStat: resolveFaceStatDisplay(
      card.type_line,
      card.power,
      card.toughness,
      card.loyalty,
      card.defense,
      card.card_faces
    ),
    imageUrl: resolveImageUrl(card.crop, card.card_faces),
    artist: resolveDisplayArtist(card.artist, card.card_faces),
    setCode: card.sets.code,
    setName: card.sets.name,
    faces,
    legalities,
  };
}
