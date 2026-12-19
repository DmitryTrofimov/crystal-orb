import { SetsTable } from "@/features/sets/components/sets-table";
import type { CatalogSet } from "@/features/sets/types";

type SetsViewProps = {
  sets: CatalogSet[];
};

export function SetsView({ sets }: SetsViewProps) {
  return <SetsTable sets={sets} />;
}
