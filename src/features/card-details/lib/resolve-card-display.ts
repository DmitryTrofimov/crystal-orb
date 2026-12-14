import { singleDash } from "@/lib/text";

type IndexedFace = {
  face_index: number;
};

function isPlaneswalkerTypeLine(typeLine: string): boolean {
  return /\bplaneswalker\b/i.test(typeLine);
}

function nonEmpty(value: string | null | undefined): string | null {
  const trimmed = value?.trim();
  return trimmed ? trimmed : null;
}

function frontFace<T extends IndexedFace>(faces: T[]): T | undefined {
  return faces.find((face) => face.face_index === 0);
}

/**
 * Multi-face prints (adventure, transform, modal_dfc, flip, split, reversible_card, …):
 * prefer card_faces[0] when present, else fall back to the card row. Single-face prints use the card row only.
 */
function resolveFrontFaceField<T extends IndexedFace>(
  cardValue: string | null,
  faces: T[],
  faceValue: (face: T | undefined) => string | null | undefined
): string {
  const cardText = nonEmpty(cardValue) ?? "";
  if (faces.length <= 1) {
    return cardText;
  }

  return nonEmpty(faceValue(frontFace(faces))) ?? cardText;
}

function resolveFaceText<T extends IndexedFace>(
  cardValue: string | null,
  faces: T[],
  faceValue: (face: T | undefined) => string | null | undefined,
  normalize = false
): string {
  const text = resolveFrontFaceField(cardValue, faces, faceValue);
  return normalize ? singleDash(text) : text;
}

/** Scryfall puts crop on the card or on faces; prefer the card when both exist (e.g. adventure). */
export function resolveImageUrl(
  cardCrop: string | null,
  faces: (IndexedFace & { crop: string | null })[]
): string | null {
  return nonEmpty(cardCrop) ?? nonEmpty(frontFace(faces)?.crop ?? null);
}

export function resolveDisplayName(
  cardName: string,
  faces: (IndexedFace & { name: string })[]
): string {
  return resolveFaceText(cardName, faces, (face) => face?.name);
}

export function resolveDisplayManaCost(
  cardManaCost: string | null,
  faces: (IndexedFace & { mana_cost: string | null })[]
): string {
  return resolveFaceText(cardManaCost, faces, (face) => face?.mana_cost);
}

export function resolveDisplayTypeLine(
  cardTypeLine: string | null,
  faces: (IndexedFace & { type_line: string | null })[]
): string {
  return resolveFaceText(cardTypeLine, faces, (face) => face?.type_line, true);
}

export function resolveDisplayOracleText(
  cardOracleText: string | null,
  faces: (IndexedFace & { oracle_text: string | null })[]
): string {
  return resolveFaceText(cardOracleText, faces, (face) => face?.oracle_text, true);
}

export function resolveDisplayFlavorText(
  cardFlavorText: string | null,
  faces: (IndexedFace & { flavor_text: string | null })[]
): string {
  return resolveFaceText(cardFlavorText, faces, (face) => face?.flavor_text, true);
}

function formatPowerToughness(
  power: string | null | undefined,
  toughness: string | null | undefined
): string | null {
  const powerText = nonEmpty(power);
  const toughnessText = nonEmpty(toughness);

  if (powerText && toughnessText) {
    return `${powerText}/${toughnessText}`;
  }

  if (powerText) {
    return powerText;
  }

  if (toughnessText) {
    return toughnessText;
  }

  return null;
}

/** Planeswalker loyalty, creature P/T, or battle defense. */
export function formatFaceStat(
  typeLine: string,
  power: string | null | undefined,
  toughness: string | null | undefined,
  defense: string | null | undefined,
  loyalty: string | null | undefined
): string | null {
  if (isPlaneswalkerTypeLine(singleDash(typeLine.trim()))) {
    return nonEmpty(loyalty);
  }

  return formatPowerToughness(power, toughness) ?? nonEmpty(defense);
}

type StatFace = IndexedFace & {
  type_line: string | null;
  power: string | null;
  toughness: string | null;
  loyalty: string | null;
  defense: string | null;
};

/** Front-face stat: planeswalker loyalty, creature P/T, or battle defense. */
export function resolveDisplayStat(
  cardTypeLine: string | null,
  cardPower: string | null,
  cardToughness: string | null,
  cardLoyalty: string | null,
  cardDefense: string | null,
  faces: StatFace[]
): string | null {
  return formatFaceStat(
    resolveDisplayTypeLine(cardTypeLine, faces),
    nonEmpty(resolveFrontFaceField(cardPower, faces, (face) => face?.power)),
    nonEmpty(resolveFrontFaceField(cardToughness, faces, (face) => face?.toughness)),
    nonEmpty(resolveFrontFaceField(cardDefense, faces, (face) => face?.defense)),
    nonEmpty(resolveFrontFaceField(cardLoyalty, faces, (face) => face?.loyalty))
  );
}
