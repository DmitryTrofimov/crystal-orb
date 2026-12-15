"use client";

import { ChevronDown, ChevronUp } from "lucide-react";
import Link from "next/link";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { useEffect, useState } from "react";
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
import { TABLE_PAGE_SIZE, TablePagination, useTablePage } from "@/components/ui/table-pagination";
import { cardDetailsPath } from "@/features/card-details/lib/card-details-path";
import { SetFilter } from "@/features/collection/components/set-filter";
import type { CollectionEntry } from "@/features/collection/types";

type CollectionTableProps = {
  entries: CollectionEntry[];
};

type SortKey = "collectorNumber" | "rarity" | "quantity";
type SortDir = "asc" | "desc";

const RARITY_RANK: Record<string, number> = {
  common: 0,
  uncommon: 1,
  rare: 2,
  mythic: 3,
  special: 4,
  bonus: 5,
};

const RARITY_OPTIONS = ["Common", "Uncommon", "Rare", "Mythic"];

const COLOR_FILTERS = [
  { code: "W", label: "White" },
  { code: "U", label: "Blue" },
  { code: "B", label: "Black" },
  { code: "R", label: "Red" },
  { code: "G", label: "Green" },
] as const;

function toggleSelection(values: string[], value: string): string[] {
  return values.includes(value) ? values.filter((item) => item !== value) : [...values, value];
}

function matchesColors(cardColors: string[], selected: string[]): boolean {
  if (selected.length === 0) {
    return true;
  }

  const colors = new Set(cardColors.map((color) => color.toUpperCase()));
  return selected.some((color) => colors.has(color));
}

function formatAmount(value: number | null, euro: boolean): string {
  if (value === null) {
    return "-";
  }

  const amount = value.toFixed(2);
  return euro ? `€ ${amount}` : `$ ${amount}`;
}

function formatPrice(card: CollectionEntry, euro: boolean): string {
  const regular = euro ? card.eur : card.usd;
  const foil = euro ? card.eurFoil : card.usdFoil;
  if (regular === null && foil === null) {
    return "-";
  }

  return `${formatAmount(regular, euro)} / ${formatAmount(foil, euro)}`;
}

function compareCards(a: CollectionEntry, b: CollectionEntry, key: SortKey, dir: SortDir): number {
  const sign = dir === "asc" ? 1 : -1;

  if (key === "collectorNumber") {
    return sign * a.collectorNumber.localeCompare(b.collectorNumber, undefined, { numeric: true });
  }

  if (key === "rarity") {
    const rankA = RARITY_RANK[a.rarity.toLowerCase()] ?? Number.POSITIVE_INFINITY;
    const rankB = RARITY_RANK[b.rarity.toLowerCase()] ?? Number.POSITIVE_INFINITY;
    if (rankA !== rankB) {
      return sign * (rankA - rankB);
    }

    return sign * a.rarity.localeCompare(b.rarity);
  }

  return sign * (a.quantity - b.quantity);
}

export function CollectionTable({ entries }: CollectionTableProps) {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const setFromUrl = searchParams.get("set") ?? "";
  const [name, setName] = useState("");
  const [setCode, setSetCode] = useState(setFromUrl);

  useEffect(() => {
    setSetCode(setFromUrl);
  }, [setFromUrl]);
  const [colors, setColors] = useState<string[]>([]);
  const [rarities, setRarities] = useState<string[]>([]);
  const [showEuro, setShowEuro] = useState(false);
  const [sortKey, setSortKey] = useState<SortKey | null>(null);
  const [sortDir, setSortDir] = useState<SortDir>("asc");
  const query = name.trim().toLowerCase();
  const extraRarities = [...new Set(entries.map((card) => card.rarity))]
    .filter((rarity) => !RARITY_OPTIONS.includes(rarity) && rarity !== "Special" && rarity !== "Bonus")
    .sort((a, b) => a.localeCompare(b));
  const rarityOptions = [...RARITY_OPTIONS, ...extraRarities];
  const setOptions = [
    ...new Map(
      entries.map((card) => [card.setCode.toLowerCase(), { code: card.setCode, name: card.setName }]),
    ).values(),
  ].sort((a, b) => a.name.localeCompare(b.name));
  const visibleCards = entries
    .filter((card) => {
      const matchesName = query === "" || card.name.toLowerCase().includes(query);
      const matchesSet = setCode === "" || card.setCode.toLowerCase() === setCode.toLowerCase();
      const matchesRarity = rarities.length === 0 || rarities.includes(card.rarity);
      return matchesName && matchesSet && matchesColors(card.colors, colors) && matchesRarity;
    })
    .toSorted((a, b) => (sortKey === null ? 0 : compareCards(a, b, sortKey, sortDir)));
  const paginationKey = `${query}|${setCode}|${colors.join(",")}|${rarities.join(",")}|${sortKey ?? ""}|${sortDir}`;
  const tablePage = useTablePage(visibleCards.length, paginationKey);
  const pageCards = visibleCards.slice(tablePage.start, tablePage.start + TABLE_PAGE_SIZE);

  function applySetCode(code: string) {
    setSetCode(code);
    const params = new URLSearchParams(searchParams.toString());
    if (code === "") {
      params.delete("set");
    } else {
      params.set("set", code.toLowerCase());
    }

    const query = params.toString();
    router.replace(query === "" ? pathname : `${pathname}?${query}`, { scroll: false });
  }

  function toggleSort(key: SortKey) {
    if (sortKey === key) {
      setSortDir((dir) => (dir === "asc" ? "desc" : "asc"));
      return;
    }

    setSortKey(key);
    setSortDir("asc");
  }

  function sortChevrons(key: SortKey) {
    const active = sortKey === key;

    return (
      <span className="inline-flex flex-col -space-y-1.5" aria-hidden>
        <ChevronUp
          className={`size-3.5 ${active && sortDir === "asc" ? "text-violet-100" : "text-violet-200/35"}`}
          strokeWidth={2.25}
        />
        <ChevronDown
          className={`size-3.5 ${active && sortDir === "desc" ? "text-violet-100" : "text-violet-200/35"}`}
          strokeWidth={2.25}
        />
      </span>
    );
  }

  function sortableHeader(label: string, key: SortKey) {
    const isActive = sortKey === key;

    return (
      <th
        className="px-4 py-3 font-medium"
        aria-sort={isActive ? (sortDir === "asc" ? "ascending" : "descending") : "none"}
      >
        <button
          type="button"
          onClick={() => toggleSort(key)}
          className="inline-flex items-center gap-1.5 text-left transition-colors hover:text-violet-100"
        >
          {label}
          {sortChevrons(key)}
        </button>
      </th>
    );
  }

  return (
    <DataTable
      tableClassName="min-w-[68rem]"
      toolbar={
        <>
          <input
            type="search"
            value={name}
            placeholder="Search by name"
            onChange={(event) => setName(event.target.value)}
            className={tableSearchClassName}
          />
          <SetFilter sets={setOptions} value={setCode} onChange={applySetCode} />
          <span className={`text-sm font-medium ${showEuro ? "text-violet-200/40" : "text-violet-100"}`}>$</span>
          <button
            type="button"
            role="switch"
            aria-checked={showEuro}
            aria-label="Show prices in euro"
            onClick={() => setShowEuro((value) => !value)}
            className={`relative h-5 w-9 rounded-full border border-violet-400/30 transition ${
              showEuro ? "bg-violet-500/80" : "bg-black/40"
            }`}
          >
            <span
              className={`absolute top-0.5 size-3.5 rounded-full bg-violet-100 transition ${
                showEuro ? "left-4" : "left-0.5"
              }`}
            />
          </button>
          <span className={`text-sm font-medium ${showEuro ? "text-violet-100" : "text-violet-200/40"}`}>€</span>
          <span className="text-sm text-violet-200/70">Colors</span>
          {COLOR_FILTERS.map((color) => (
            <label key={color.code} className="inline-flex items-center gap-1 text-sm text-violet-100">
              <input
                type="checkbox"
                checked={colors.includes(color.code)}
                aria-label={color.label}
                onChange={() => setColors((current) => toggleSelection(current, color.code))}
                className="size-4 accent-violet-400"
              />
              <ManaCost manaCost={`{${color.code}}`} className="" />
            </label>
          ))}
          <span className="text-sm text-violet-200/70">Rarity</span>
          {rarityOptions.map((rarity) => (
            <label key={rarity} className="inline-flex items-center gap-1.5 text-sm text-violet-100">
              <input
                type="checkbox"
                checked={rarities.includes(rarity)}
                onChange={() => setRarities((current) => toggleSelection(current, rarity))}
                className="size-4 accent-violet-400"
              />
              {rarity}
            </label>
          ))}
          <button
            type="button"
            onClick={() => {
              setName("");
              applySetCode("");
              setColors([]);
              setRarities([]);
            }}
            className={tableButtonClassName}
          >
            Clear
          </button>
        </>
      }
      pagination={
        <TablePagination page={tablePage.page} pageCount={tablePage.pageCount} onPageChange={tablePage.setPage} />
      }
    >
      <colgroup>
        <col />
        <col className="w-24" />
        <col className="w-72" />
        <col className="w-28" />
        <col className="w-32" />
        <col className="w-16" />
        <col className="w-44" />
      </colgroup>
      <DataTableHead>
        <DataTableHeader>Card Name</DataTableHeader>
        {sortableHeader("Number", "collectorNumber")}
        <DataTableHeader>Mana Cost</DataTableHeader>
        {sortableHeader("Rarity", "rarity")}
        <DataTableHeader>Set</DataTableHeader>
        {sortableHeader("Qty", "quantity")}
        <DataTableHeader>Price</DataTableHeader>
      </DataTableHead>
      <tbody>
        {pageCards.map((card) => (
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
              <ManaCost manaCost={card.manaCost} className="" />
            </DataTableCell>
            <DataTableCell className="whitespace-nowrap">{card.rarity}</DataTableCell>
            <DataTableCell className="whitespace-nowrap">
              <SetCode code={card.setCode} />
            </DataTableCell>
            <DataTableCell className="whitespace-nowrap">{card.quantity}</DataTableCell>
            <DataTableCell className="whitespace-nowrap tabular-nums">{formatPrice(card, showEuro)}</DataTableCell>
          </DataTableRow>
        ))}
      </tbody>
    </DataTable>
  );
}
