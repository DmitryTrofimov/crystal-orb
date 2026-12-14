import { Suspense } from "react";
import { CollectionView } from "@/features/collection/components/collection-view";
import { collectionList } from "@/features/collection/data/collection-list";

async function CollectionContent() {
  const collection = await collectionList();

  return <CollectionView collection={collection} />;
}

export default function CollectionPage() {
  return (
    <Suspense fallback={<p className="text-sm text-violet-200/70">Loading collection…</p>}>
      <CollectionContent />
    </Suspense>
  );
}
