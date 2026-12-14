import { PageHeader } from "@/components/layout/page-header";
import { SetsTable } from "@/features/sets/components/sets-table";
import type { CatalogSet } from "@/features/sets/types";

type SetsViewProps = {
  sets: CatalogSet[];
};

export function SetsView({ sets }: SetsViewProps) {
  return (
    <>
      <PageHeader title="Sets" subtitle={`${sets.length} releases`} />
      <SetsTable sets={sets} />
    </>
  );
}
