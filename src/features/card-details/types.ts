export type FaceStatDisplay = {
  label: "Loyalty" | "Defense" | null;
  value: string;
};

export type CardFace = {
  faceIndex: number;
  name: string;
  manaCost: string;
  typeLine: string;
  oracleText: string;
  flavorText: string;
  faceStat: FaceStatDisplay | null;
  imageUrl: string | null;
};

export type CardLegalityStatus = "legal" | "not_legal" | "restricted" | "banned";

export type CardLegality = {
  format: string;
  status: CardLegalityStatus;
};

export type RelatedCardPart = {
  relatedCardId: string;
  component: string;
  name: string;
  typeLine: string;
  href: string | null;
};

export type CardDetail = {
  name: string;
  displayName: string;
  collectorNumber: string;
  rarity: string;
  lang: string;
  finishes: string;
  manaCost: string;
  typeLine: string;
  oracleText: string;
  flavorText: string;
  faceStat: FaceStatDisplay | null;
  imageUrl: string | null;
  artist: string;
  setCode: string;
  setName: string;
  faces: CardFace[];
  legalities: CardLegality[];
  relatedParts: RelatedCardPart[];
};
