"use client";

import { ChevronLeft, ChevronRight } from "lucide-react";
import { useState, type ReactNode } from "react";

export const TABLE_PAGE_SIZE = 20;

type PageItem = number | "gap";

export function useTablePage(itemCount: number, resetKey: string) {
  const [page, setPage] = useState(1);
  const [seenKey, setSeenKey] = useState(resetKey);
  const pageCount = Math.max(1, Math.ceil(itemCount / TABLE_PAGE_SIZE));

  if (seenKey !== resetKey) {
    setSeenKey(resetKey);
    setPage(1);
  } else if (page > pageCount) {
    setPage(pageCount);
  }

  const currentPage = seenKey !== resetKey ? 1 : Math.min(page, pageCount);
  const start = (currentPage - 1) * TABLE_PAGE_SIZE;

  return {
    page: currentPage,
    pageCount,
    start,
    setPage,
  };
}

function pageItems(page: number, pageCount: number): PageItem[] {
  if (pageCount <= 7) {
    return Array.from({ length: pageCount }, (_, index) => index + 1);
  }

  const visible = new Set([1, pageCount, page - 1, page, page + 1]);
  const pages = [...visible].filter((value) => value >= 1 && value <= pageCount).sort((a, b) => a - b);
  const items: PageItem[] = [];

  for (const value of pages) {
    const previous = items[items.length - 1];
    if (typeof previous === "number" && value - previous > 1) {
      items.push("gap");
    }
    items.push(value);
  }

  return items;
}

type TablePaginationProps = {
  page: number;
  pageCount: number;
  onPageChange: (page: number) => void;
};

export function TablePagination({ page, pageCount, onPageChange }: TablePaginationProps) {
  if (pageCount <= 1) {
    return null;
  }

  const items = pageItems(page, pageCount);

  return (
    <div className="flex justify-center">
      <nav
        aria-label="Table pages"
        className="inline-flex w-fit overflow-hidden rounded-lg border border-violet-400/25"
      >
        {page > 1 ? (
          <PaginationButton label="Previous page" onClick={() => onPageChange(page - 1)}>
            <ChevronLeft className="size-4" strokeWidth={2.25} />
          </PaginationButton>
        ) : null}
        {items.map((item, index) =>
          item === "gap" ? (
            <span
              key={`gap-${index}`}
              className="inline-flex h-9 min-w-9 items-center justify-center border-l border-violet-400/25 bg-violet-950/45 px-2 text-sm text-violet-200/50"
            >
              ...
            </span>
          ) : (
            <PaginationButton
              key={item}
              current={item === page}
              label={`Page ${item}`}
              onClick={() => onPageChange(item)}
            >
              {item}
            </PaginationButton>
          ),
        )}
        {page < pageCount ? (
          <PaginationButton label="Next page" onClick={() => onPageChange(page + 1)}>
            <ChevronRight className="size-4" strokeWidth={2.25} />
          </PaginationButton>
        ) : null}
      </nav>
    </div>
  );
}

function PaginationButton({
  children,
  current = false,
  label,
  onClick,
}: {
  children: ReactNode;
  current?: boolean;
  label: string;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      aria-label={label}
      aria-current={current ? "page" : undefined}
      onClick={onClick}
      className={`inline-flex h-9 min-w-9 items-center justify-center border-l border-violet-400/25 px-2.5 text-sm font-medium tabular-nums transition first:border-l-0 focus-visible:z-10 focus-visible:outline focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-violet-300 ${
        current ? "bg-black/70 text-white" : "bg-violet-950/45 text-violet-100 hover:bg-violet-900/55"
      }`}
    >
      {children}
    </button>
  );
}
