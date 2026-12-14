export type CollectionEntry = {
  cardId: string;
  name: string;
  collectorNumber: string;
  manaCost: string;
  colors: string[];
  quantity: number;
  usd: number | null;
  usdFoil: number | null;
  eur: number | null;
  eurFoil: number | null;
  setCode: string;
  setName: string;
  rarity: string;
};

export type Collection = {
  entries: CollectionEntry[];
  totalCopies: number;
};
