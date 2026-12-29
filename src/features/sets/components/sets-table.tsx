"use client";

import { ChevronDown } from "lucide-react";
import Link from "next/link";
import { useState, type ReactNode } from "react";
import {
  DataTable,
  DataTableCell,
  DataTableHead,
  DataTableHeader,
  DataTableRow,
  DataTableSortHeader,
  tableButtonClassName,
  tableSearchFlexibleClassName,
  tableSelectClassName,
} from "@/components/ui/data-table";
import { SetCode } from "@/components/ui/set-code";
import { TABLE_PAGE_SIZE, TablePagination, useTablePage } from "@/components/ui/table-pagination";
import type { CatalogSet } from "@/features/sets/types";
import { formatSnakeLabel } from "@/lib/text";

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
const SET_NAME_MAX_LENGTH = 55;
const SET_NAME_COLUMN_CLASS = "min-w-[calc(55ch+2rem)]";

function truncateSetName(name: string): string {
  return name.length <= SET_NAME_MAX_LENGTH ? name : name.slice(0, SET_NAME_MAX_LENGTH);
}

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

  return (
    <DataTable
      toolbar={
        <>
          <input
            type="search"
            value={name}
            placeholder="Search by name or code"
            onChange={(event) => setName(event.target.value)}
            className={tableSearchFlexibleClassName}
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
                {formatSnakeLabel(type)}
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
      tableClassName="w-max min-w-0 table-auto"
      fitContent
    >
      <colgroup>
        <col />
        <col className="w-32" />
        <col className="w-36" />
        <col className="w-32" />
        <col className="w-28" />
      </colgroup>
      <DataTableHead>
        <DataTableSortHeader
          label="Name"
          sortKey="name"
          activeKey={sortKey}
          sortDir={sortDir}
          onSort={toggleSort}
          className={SET_NAME_COLUMN_CLASS}
        />
        <DataTableHeader>Code</DataTableHeader>
        <DataTableSortHeader
          label="Release"
          sortKey="releasedAt"
          activeKey={sortKey}
          sortDir={sortDir}
          onSort={toggleSort}
        />
        <DataTableHeader>Set Type</DataTableHeader>
        <DataTableHeader>Card Count</DataTableHeader>
      </DataTableHead>
      <tbody>
        {pageSets.map((set) => (
          <DataTableRow key={set.id}>
            <DataTableCell className={`whitespace-nowrap ${SET_NAME_COLUMN_CLASS}`}>
              <Link
                href={`/collection?set=${encodeURIComponent(set.code.toLowerCase())}`}
                className="transition hover:text-violet-100"
                title={set.name}
              >
                {truncateSetName(set.name)}
              </Link>
            </DataTableCell>
            <DataTableCell className="whitespace-nowrap">
              <SetCode code={set.code} />
            </DataTableCell>
            <DataTableCell className="whitespace-nowrap">{formatReleaseDate(set.releasedAt)}</DataTableCell>
            <DataTableCell className="whitespace-nowrap">{formatSnakeLabel(set.setType)}</DataTableCell>
            <DataTableCell className="whitespace-nowrap">{set.cardCount}</DataTableCell>
          </DataTableRow>
        ))}
      </tbody>
    </DataTable>
  );
}
