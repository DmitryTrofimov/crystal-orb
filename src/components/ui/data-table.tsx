"use client";

import { ChevronDown, ChevronUp } from "lucide-react";
import type { ReactNode } from "react";

export const tableSearchClassName =
  "h-9 w-56 rounded-xl border border-violet-400/30 bg-violet-950/35 px-3 text-sm text-violet-100 outline-none placeholder:text-violet-200/40 sm:w-72";

export const tableSearchFlexibleClassName =
  "h-9 w-full min-w-0 rounded-xl border border-violet-400/30 bg-violet-950/35 px-3 text-sm text-violet-100 outline-none placeholder:text-violet-200/40 lg:w-auto lg:flex-1";

export const tableSelectClassName =
  "h-9 appearance-none rounded-xl border border-violet-400/30 bg-violet-950/35 pr-8 pl-3 text-sm text-violet-100 outline-none";

export const tableButtonClassName =
  "inline-flex h-9 items-center justify-center rounded-xl border border-violet-400/30 bg-violet-950/35 px-4 text-sm font-medium text-violet-100 transition hover:bg-violet-900/40";

type DataTableProps = {
  toolbar: ReactNode;
  children: ReactNode;
  tableClassName?: string;
  pagination?: ReactNode;
  fitContent?: boolean;
};

export function DataTable({
  toolbar,
  children,
  tableClassName = "w-full min-w-[40rem] table-fixed",
  pagination,
  fitContent = false,
}: DataTableProps) {
  const table = (
    <div
      className={`overflow-x-auto rounded-2xl border border-violet-400/20 bg-black/35 shadow-[0_0_24px_rgba(168,85,247,0.12)] ${
        fitContent ? "max-w-full" : ""
      }`}
    >
      <table className={`border-collapse text-left text-sm ${tableClassName}`}>{children}</table>
    </div>
  );

  return (
    <div className={`flex flex-col gap-3 ${fitContent ? "mx-auto w-fit max-w-full" : ""}`}>
      <div className="flex min-w-0 flex-wrap items-center gap-3">{toolbar}</div>
      {table}
      {pagination}
    </div>
  );
}

type DataTableHeadProps = {
  children: ReactNode;
};

export function DataTableHead({ children }: DataTableHeadProps) {
  return (
    <thead>
      <tr className="border-b border-violet-400/20 text-xs tracking-wide text-violet-200/70">{children}</tr>
    </thead>
  );
}

type DataTableHeaderProps = {
  children: ReactNode;
};

export function DataTableHeader({ children }: DataTableHeaderProps) {
  return <th className="px-4 py-3 font-medium">{children}</th>;
}

type DataTableSortHeaderProps<Key extends string> = {
  label: string;
  sortKey: Key;
  activeKey: Key | null;
  sortDir: "asc" | "desc";
  onSort: (key: Key) => void;
  className?: string;
};

export function DataTableSortHeader<Key extends string>({
  label,
  sortKey,
  activeKey,
  sortDir,
  onSort,
  className = "",
}: DataTableSortHeaderProps<Key>) {
  const isActive = activeKey === sortKey;

  return (
    <th
      className={`px-4 py-3 font-medium ${className}`}
      aria-sort={isActive ? (sortDir === "asc" ? "ascending" : "descending") : "none"}
    >
      <button
        type="button"
        onClick={() => onSort(sortKey)}
        className="inline-flex items-center gap-1.5 text-left transition-colors hover:text-violet-100"
      >
        {label}
        <span className="inline-flex flex-col -space-y-1.5" aria-hidden>
          <ChevronUp
            className={`size-3.5 ${isActive && sortDir === "asc" ? "text-violet-100" : "text-violet-200/35"}`}
            strokeWidth={2.25}
          />
          <ChevronDown
            className={`size-3.5 ${isActive && sortDir === "desc" ? "text-violet-100" : "text-violet-200/35"}`}
            strokeWidth={2.25}
          />
        </span>
      </button>
    </th>
  );
}

type DataTableRowProps = {
  children: ReactNode;
};

export function DataTableRow({ children }: DataTableRowProps) {
  return <tr className="border-b border-white/10 last:border-b-0">{children}</tr>;
}

type DataTableCellProps = {
  children: ReactNode;
  className?: string;
};

export function DataTableCell({ children, className = "" }: DataTableCellProps) {
  return <td className={`px-4 py-3 text-white ${className}`}>{children}</td>;
}
