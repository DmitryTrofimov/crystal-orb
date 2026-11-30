import type { ScryfallLookupResponse } from "@/app/api/scryfall/lookup/route";
import type { ScryfallCard } from "@/lib/scryfall/types";

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null;
}

function getSetCode(raw: unknown): string {
  if (!isRecord(raw)) {
    return "";
  }
  const setCode = raw.set;
  return typeof setCode === "string" ? setCode : "";
}

function getSetName(raw: unknown): string {
  if (!isRecord(raw)) {
    return "";
  }
  const setName = raw.set_name;
  return typeof setName === "string" ? setName : "";
}

function getRarity(raw: unknown): string {
  if (!isRecord(raw)) {
    return "";
  }
  const rarity = raw.rarity;
  return typeof rarity === "string" ? rarity : "";
}

function getCardImageUrl(raw: unknown): string | null {
  if (!isRecord(raw)) {
    return null;
  }

  const imageUris = raw.image_uris;
  if (isRecord(imageUris) && typeof imageUris.crop === "string") {
    return imageUris.crop;
  }

  const cardFaces = raw.card_faces;
  if (!Array.isArray(cardFaces)) {
    return null;
  }

  for (const face of cardFaces) {
    if (!isRecord(face)) {
      continue;
    }
    const faceImageUris = face.image_uris;
    if (isRecord(faceImageUris) && typeof faceImageUris.crop === "string") {
      return faceImageUris.crop;
    }
  }

  return null;
}

export function mapLookupToCard(lookup: ScryfallLookupResponse): ScryfallCard {
  return {
    name: lookup.name,
    manaCost: lookup.mana_cost,
    typeLine: lookup.type_line,
    oracleText: lookup.oracle_text,
    rarity: getRarity(lookup.raw),
    setCode: getSetCode(lookup.raw),
    setName: getSetName(lookup.raw),
    imageUrl: getCardImageUrl(lookup.raw),
  };
}