export type CollectionEntry = {
  cardId: string;
  name: string;
  collectorNumber: string;
  manaCost: string;
  quantity: number;
  price: string;
  setCode: string;
  rarity: string;
};

export type Collection = {
  entries: CollectionEntry[];
  totalCopies: number;
};
