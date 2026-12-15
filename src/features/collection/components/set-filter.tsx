"use client";

import { ChevronDown } from "lucide-react";
import NextImage from "next/image";
import { useEffect, useId, useRef, useState } from "react";
import { getSetIconUrl } from "@/lib/scryfall/assets";

export type CollectionSetOption = {
  code: string;
  name: string;
};

const setIconClassName =
  "size-5 shrink-0 object-contain [filter:invert(55%)_sepia(60%)_saturate(600%)_hue-rotate(210deg)]";

function SetIcon({ code }: { code: string }) {
  return (
    <NextImage src={getSetIconUrl(code)} alt="" width={20} height={20} unoptimized className={setIconClassName} />
  );
}

type SetFilterProps = {
  sets: CollectionSetOption[];
  value: string;
  onChange: (code: string) => void;
};

export function SetFilter({ sets, value, onChange }: SetFilterProps) {
  const [open, setOpen] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);
  const listId = useId();
  const selected = sets.find((set) => set.code.toLowerCase() === value.toLowerCase());

  useEffect(() => {
    if (!open) {
      return;
    }

    function onPointerDown(event: MouseEvent) {
      if (!rootRef.current?.contains(event.target as Node)) {
        setOpen(false);
      }
    }

    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setOpen(false);
      }
    }

    document.addEventListener("mousedown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("mousedown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

  function choose(code: string) {
    onChange(code);
    setOpen(false);
  }

  return (
    <div ref={rootRef} className="relative">
      <button
        type="button"
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-controls={listId}
        onClick={() => setOpen((current) => !current)}
        className="inline-flex h-9 min-w-28 items-center gap-2 rounded-xl border border-violet-400/30 bg-violet-950/35 pr-8 pl-3 text-sm text-violet-100 transition hover:bg-violet-900/40"
      >
        {selected || value !== "" ? (
          <>
            <SetIcon code={selected?.code ?? value} />
            <span className="tracking-wide uppercase">{selected?.code ?? value}</span>
          </>
        ) : (
          <span className="text-violet-200/70">All sets</span>
        )}
        <ChevronDown className="pointer-events-none absolute top-1/2 right-2.5 size-4 -translate-y-1/2 text-violet-200/70" />
      </button>
      {open ? (
        <ul
          id={listId}
          role="listbox"
          aria-label="Set"
          className="absolute z-20 mt-1 max-h-72 w-max min-w-full overflow-auto rounded-xl border border-violet-400/30 bg-[#120a1c] py-1 shadow-[0_0_24px_rgba(168,85,247,0.18)]"
        >
          <li>
            <button
              type="button"
              role="option"
              aria-selected={selected === undefined}
              onClick={() => choose("")}
              className="flex w-full items-center px-3 py-2 text-left text-sm text-violet-100 hover:bg-violet-900/40"
            >
              All sets
            </button>
          </li>
          {sets.map((set) => {
            const isSelected = selected?.code.toLowerCase() === set.code.toLowerCase();
            return (
              <li key={set.code}>
                <button
                  type="button"
                  role="option"
                  aria-selected={isSelected}
                  onClick={() => choose(set.code)}
                  className={`flex w-full items-center gap-2 px-3 py-2 text-left text-sm whitespace-nowrap text-violet-100 hover:bg-violet-900/40 ${
                    isSelected ? "bg-violet-900/35" : ""
                  }`}
                >
                  <SetIcon code={set.code} />
                  <span>{set.name}</span>
                  <span className="text-violet-200/60">({set.code.toUpperCase()})</span>
                </button>
              </li>
            );
          })}
        </ul>
      ) : null}
    </div>
  );
}
