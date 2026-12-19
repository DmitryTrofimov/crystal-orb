import { CollectionTable } from "@/features/collection/components/collection-table";
import type { Collection } from "@/features/collection/types";

type CollectionViewProps = {
  collection: Collection;
};

export function CollectionView({ collection }: CollectionViewProps) {
  return <CollectionTable entries={collection.entries} />;
}
