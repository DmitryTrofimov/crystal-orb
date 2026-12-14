import { Suspense } from "react";
import { SetsView } from "@/features/sets/components/sets-view";
import { setsList } from "@/features/sets/data/sets-list";

async function SetsContent() {
  const sets = await setsList();

  return <SetsView sets={sets} />;
}

export default function SetsPage() {
  return (
    <Suspense fallback={<p className="text-sm text-violet-200/70">Loading sets…</p>}>
      <SetsContent />
    </Suspense>
  );
}
