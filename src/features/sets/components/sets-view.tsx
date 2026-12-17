import { PageTitle } from "@/components/layout/page-title";
import { SetsTable } from "@/features/sets/components/sets-table";
import type { CatalogSet } from "@/features/sets/types";

type SetsViewProps = {
  sets: CatalogSet[];
};

export function SetsView({ sets }: SetsViewProps) {
  return (
    <>
      <PageTitle title="Sets" subtitle={`${sets.length} releases`} />
      <SetsTable sets={sets} />
    </>
  );
}
