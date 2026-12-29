import { Suspense } from "react";
import { CollectionView } from "@/features/collection/components/collection-view";
import { collectionList } from "@/features/collection/data/collection-list";

async function CollectionContent() {
  const entries = await collectionList();

  return <CollectionView entries={entries} />;
}

export default function CollectionPage() {
  return (
    <Suspense fallback={<p className="text-sm text-violet-200/70">Loading collection…</p>}>
      <CollectionContent />
    </Suspense>
  );
}
