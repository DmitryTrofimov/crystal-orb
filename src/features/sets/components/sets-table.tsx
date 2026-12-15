"use client";

import { ChevronDown, ChevronUp } from "lucide-react";
import Link from "next/link";
import { useState, type ReactNode } from "react";
import {
  DataTable,
  DataTableCell,
  DataTableHead,
  DataTableHeader,
  DataTableRow,
  tableButtonClassName,
  tableSearchClassName,
  tableSelectClassName,
} from "@/components/ui/data-table";
import { SetCode } from "@/components/ui/set-code";
import { TABLE_PAGE_SIZE, TablePagination, useTablePage } from "@/components/ui/table-pagination";
import type { CatalogSet } from "@/features/sets/types";
import { capitalize } from "@/lib/text";

type SortKey = keyof Pick<CatalogSet, "name" | "releasedAt">;
type SortDir = "asc" | "desc";

function FilterSelect({
  label,
  value,
  className = "",
  onChange,
  children,
}: {
  label: string;
  value: string | number;
  className?: string;
  onChange: (value: string) => void;
  children: ReactNode;
}) {
  return (
    <label className="flex items-center gap-2 text-sm text-violet-100">
      {label}
      <span className="relative">
        <select
          value={value}
          onChange={(event) => onChange(event.target.value)}
          className={`${tableSelectClassName} ${className}`}
        >
          {children}
        </select>
        <ChevronDown className="pointer-events-none absolute top-1/2 right-2.5 size-4 -translate-y-1/2 text-violet-200/70" />
      </span>
    </label>
  );
}

type SetsTableProps = {
  sets: CatalogSet[];
};

const RELEASE_MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"] as const;

function releaseYear(value: string | null): number | null {
  const match = /^(\d{4})/.exec(value ?? "");
  if (!match) {
    return null;
  }

  return Number(match[1]);
}

function formatReleaseDate(value: string | null): string {
  if (value === null) {
    return "-";
  }

  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(value);
  if (!match) {
    return value;
  }

  const month = RELEASE_MONTHS[Number(match[2]) - 1];
  const day = Number(match[3]);
  if (!month || day < 1 || day > 31) {
    return value;
  }

  return `${match[1]}, ${month} ${day}`;
}

function compareNullableText(a: string | null, b: string | null, sign: number): number {
  if (a === b) {
    return 0;
  }

  if (a === null) {
    return 1;
  }

  if (b === null) {
    return -1;
  }

  return sign * a.localeCompare(b);
}

function compareSets(a: CatalogSet, b: CatalogSet, key: SortKey, dir: SortDir): number {
  const sign = dir === "asc" ? 1 : -1;

  if (key === "releasedAt") {
    return compareNullableText(a.releasedAt, b.releasedAt, sign);
  }

  return sign * a[key].localeCompare(b[key]);
}

export function SetsTable({ sets }: SetsTableProps) {
  const [name, setName] = useState("");
  const [setType, setSetType] = useState("");
  const [yearFrom, setYearFrom] = useState<number | null>(null);
  const [yearTo, setYearTo] = useState<number | null>(null);
  const [sortKey, setSortKey] = useState<SortKey>("releasedAt");
  const [sortDir, setSortDir] = useState<SortDir>("desc");
  const setTypes = [...new Set(sets.map((set) => set.setType))].sort();
  const releaseYears = sets
    .map((set) => releaseYear(set.releasedAt))
    .filter((year): year is number => year !== null);
  const minYear = releaseYears.length === 0 ? null : Math.min(...releaseYears);
  const maxYear = releaseYears.length === 0 ? null : Math.max(...releaseYears);
  const activeYearFrom = yearFrom ?? minYear;
  const activeYearTo = yearTo ?? maxYear;
  const yearOptions =
    minYear === null || maxYear === null
      ? []
      : Array.from({ length: maxYear - minYear + 1 }, (_, index) => minYear + index);
  const nameQuery = name.trim().toLowerCase();
  const visibleSets = sets
    .filter((set) => {
      const matchesType = setType === "" || set.setType === setType;
      const matchesName =
        nameQuery === "" ||
        set.name.toLowerCase().includes(nameQuery) ||
        set.code.toLowerCase().includes(nameQuery);
      const year = releaseYear(set.releasedAt);
      const matchesYear =
        activeYearFrom === null ||
        activeYearTo === null ||
        (year !== null && year >= activeYearFrom && year <= activeYearTo);
      return matchesType && matchesName && matchesYear;
    })
    .toSorted((a, b) => compareSets(a, b, sortKey, sortDir));
  const paginationKey = `${nameQuery}|${setType}|${activeYearFrom ?? ""}|${activeYearTo ?? ""}|${sortKey}|${sortDir}`;
  const tablePage = useTablePage(visibleSets.length, paginationKey);
  const pageSets = visibleSets.slice(tablePage.start, tablePage.start + TABLE_PAGE_SIZE);

  function toggleSort(key: SortKey) {
    if (sortKey === key) {
      setSortDir((dir) => (dir === "asc" ? "desc" : "asc"));
      return;
    }

    setSortKey(key);
    setSortDir("asc");
  }

  function clearFilters() {
    setName("");
    setSetType("");
    setYearFrom(null);
    setYearTo(null);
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
      toolbar={
        <>
          <input
            type="search"
            value={name}
            placeholder="Search by name or code"
            onChange={(event) => setName(event.target.value)}
            className={tableSearchClassName}
          />
          {activeYearFrom !== null && activeYearTo !== null ? (
            <>
              <FilterSelect
                label="From"
                value={activeYearFrom}
                className="w-[5.5rem]"
                onChange={(value) => {
                  const next = Number(value);
                  setYearFrom(next);
                  if (next > activeYearTo) {
                    setYearTo(next);
                  }
                }}
              >
                {yearOptions
                  .filter((year) => year <= activeYearTo)
                  .map((year) => (
                    <option key={year} value={year}>
                      {year}
                    </option>
                  ))}
              </FilterSelect>
              <FilterSelect
                label="To"
                value={activeYearTo}
                className="w-[5.5rem]"
                onChange={(value) => {
                  const next = Number(value);
                  setYearTo(next);
                  if (next < activeYearFrom) {
                    setYearFrom(next);
                  }
                }}
              >
                {yearOptions
                  .filter((year) => year >= activeYearFrom)
                  .map((year) => (
                    <option key={year} value={year}>
                      {year}
                    </option>
                  ))}
              </FilterSelect>
            </>
          ) : null}
          <FilterSelect label="Type" value={setType} onChange={setSetType}>
            <option value="">All</option>
            {setTypes.map((type) => (
              <option key={type} value={type}>
                {capitalize(type)}
              </option>
            ))}
          </FilterSelect>
          <button type="button" onClick={clearFilters} className={tableButtonClassName}>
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
        <col className="w-32" />
        <col className="w-36" />
        <col className="w-32" />
        <col className="w-28" />
      </colgroup>
      <DataTableHead>
        {sortableHeader("Name", "name")}
        <DataTableHeader>Code</DataTableHeader>
        {sortableHeader("Release", "releasedAt")}
        <DataTableHeader>Set Type</DataTableHeader>
        <DataTableHeader>Card Count</DataTableHeader>
      </DataTableHead>
      <tbody>
        {pageSets.map((set) => (
          <DataTableRow key={set.id}>
            <DataTableCell>
              <Link
                href={`/collection?set=${encodeURIComponent(set.code.toLowerCase())}`}
                className="transition hover:text-violet-100"
              >
                {set.name}
              </Link>
            </DataTableCell>
            <DataTableCell className="whitespace-nowrap">
              <SetCode code={set.code} />
            </DataTableCell>
            <DataTableCell className="whitespace-nowrap">{formatReleaseDate(set.releasedAt)}</DataTableCell>
            <DataTableCell className="whitespace-nowrap">{capitalize(set.setType)}</DataTableCell>
            <DataTableCell className="whitespace-nowrap">{set.cardCount}</DataTableCell>
          </DataTableRow>
        ))}
      </tbody>
    </DataTable>
  );
}
