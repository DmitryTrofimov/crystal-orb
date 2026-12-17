import { PageTitle } from "@/components/layout/page-title";
import { CollectionTable } from "@/features/collection/components/collection-table";
import type { Collection } from "@/features/collection/types";

type CollectionViewProps = {
  collection: Collection;
};

export function CollectionView({ collection }: CollectionViewProps) {
  return (
    <>
      <PageTitle
        title="Collection"
        subtitle={`${collection.totalCopies} cards · ${collection.entries.length} unique`}
      />
      <CollectionTable entries={collection.entries} />
    </>
  );
}
