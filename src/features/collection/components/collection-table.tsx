"use client";

import Link from "next/link";
import { useState } from "react";
import {
  DataTable,
  DataTableCell,
  DataTableHead,
  DataTableHeader,
  DataTableRow,
  tableButtonClassName,
  tableSearchClassName,
} from "@/components/ui/data-table";
import { ManaCost } from "@/components/ui/mana-cost";
import { SetCode } from "@/components/ui/set-code";
import { cardDetailsPath } from "@/features/card-details/lib/card-details-path";
import type { CollectionEntry } from "@/features/collection/types";

type CollectionTableProps = {
  entries: CollectionEntry[];
};

export function CollectionTable({ entries }: CollectionTableProps) {
  const [name, setName] = useState("");
  const query = name.trim().toLowerCase();
  const visibleCards = entries.filter((card) => {
    if (query === "") {
      return true;
    }

    return card.name.toLowerCase().includes(query);
  });

  return (
    <DataTable
      tableClassName="min-w-[62rem]"
      toolbar={
        <>
          <input
            type="search"
            value={name}
            placeholder="Search by name"
            onChange={(event) => setName(event.target.value)}
            className={tableSearchClassName}
          />
          <button type="button" onClick={() => setName("")} className={tableButtonClassName}>
            Clear
          </button>
        </>
      }
    >
      <colgroup>
        <col />
        <col className="w-24" />
        <col className="w-32" />
        <col className="w-16" />
        <col className="w-24" />
        <col className="w-72" />
        <col className="w-28" />
      </colgroup>
      <DataTableHead>
        <DataTableHeader>Card Name</DataTableHeader>
        <DataTableHeader>Number</DataTableHeader>
        <DataTableHeader>Set</DataTableHeader>
        <DataTableHeader>Qty</DataTableHeader>
        <DataTableHeader>Price</DataTableHeader>
        <DataTableHeader>Mana Cost</DataTableHeader>
        <DataTableHeader>Rarity</DataTableHeader>
      </DataTableHead>
      <tbody>
        {visibleCards.map((card) => (
          <DataTableRow key={card.cardId}>
            <DataTableCell>
              <Link
                href={cardDetailsPath(card.setCode, card.collectorNumber)}
                className="transition hover:text-violet-100"
              >
                {card.name}
              </Link>
            </DataTableCell>
            <DataTableCell className="whitespace-nowrap tabular-nums">
              {card.collectorNumber}
            </DataTableCell>
            <DataTableCell className="whitespace-nowrap">
              <SetCode code={card.setCode} />
            </DataTableCell>
            <DataTableCell className="whitespace-nowrap">{card.quantity}</DataTableCell>
            <DataTableCell className="whitespace-nowrap tabular-nums">{card.price}</DataTableCell>
            <DataTableCell className="whitespace-nowrap">
              <ManaCost manaCost={card.manaCost} className="" />
            </DataTableCell>
            <DataTableCell className="whitespace-nowrap">{card.rarity}</DataTableCell>
          </DataTableRow>
        ))}
      </tbody>
    </DataTable>
  );
}
