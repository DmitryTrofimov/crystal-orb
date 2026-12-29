import { CollectionTable } from "@/features/collection/components/collection-table";
import type { CollectionEntry } from "@/features/collection/types";

type CollectionViewProps = {
  entries: CollectionEntry[];
};

export function CollectionView({ entries }: CollectionViewProps) {
  return <CollectionTable entries={entries} />;
}
