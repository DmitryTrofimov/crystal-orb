export type CardFace = {
  faceIndex: number;
  name: string;
  manaCost: string;
  typeLine: string;
  oracleText: string;
  flavorText: string;
  faceStat: string | null;
};

export type CardDetail = {
  name: string;
  displayName: string;
  collectorNumber: string;
  rarity: string;
  manaCost: string;
  typeLine: string;
  oracleText: string;
  flavorText: string;
  powerToughness: string | null;
  imageUrl: string | null;
  faces: CardFace[];
};
