"use client";

import { Search } from "lucide-react";
import {
  useEffect,
  useId,
  type KeyboardEvent as ReactKeyboardEvent,
} from "react";
import { useHeaderCardSearch } from "@/components/layout/use-header-card-search";
import { dropdownOptionActiveClassName, dropdownOptionClassName, dropdownPanelClassName } from "@/components/ui/dropdown-panel";
import { SetIcon } from "@/components/ui/set-icon";
import { VioletPill } from "@/components/ui/violet-pill";
import { loadSetIconMap } from "@/lib/scryfall/set-icons";
import {
  getScryfallSuggestionTags,
  type ScryfallCardSuggestion,
} from "@/lib/scryfall/search";

function openSuggestion(uri: string) {
  window.open(uri, "_blank", "noopener,noreferrer");
}

function selectSuggestion(
  suggestion: ScryfallCardSuggestion,
  dismiss: () => void,
) {
  openSuggestion(suggestion.scryfallUri);
  dismiss();
}

export function HeaderSearch() {
  const listId = useId();
  const {
    rootRef,
    query,
    showDropdown,
    loading,
    error,
    suggestions,
    activeIndex,
    setActiveIndex,
    updateQuery,
    dismiss,
    moveActiveIndex,
    selectActiveSuggestion,
  } = useHeaderCardSearch();

  useEffect(() => {
    void loadSetIconMap().catch(() => {
      // Set icons fall back to the Scryfall CDN URL.
    });
  }, []);

  function onInputKeyDown(event: ReactKeyboardEvent<HTMLInputElement>) {
    if (!showDropdown || suggestions.length === 0) {
      return;
    }

    if (event.key === "ArrowDown") {
      event.preventDefault();
      moveActiveIndex("down");
      return;
    }

    if (event.key === "ArrowUp") {
      event.preventDefault();
      moveActiveIndex("up");
      return;
    }

    if (event.key === "Enter" && activeIndex >= 0) {
      event.preventDefault();
      selectActiveSuggestion((suggestion) =>
        selectSuggestion(suggestion, dismiss),
      );
    }
  }

  return (
    <div
      ref={rootRef}
      className="relative w-44 max-w-[40vw] shrink-0 sm:w-64 sm:max-w-none md:w-72 lg:w-80"
    >
      <Search
        className="pointer-events-none absolute top-1/2 left-3 z-10 size-4 -translate-y-1/2 text-violet-200/50"
        strokeWidth={1.75}
      />
      <input
        type="search"
        value={query}
        placeholder="Search cards"
        aria-label="Search cards"
        aria-autocomplete="list"
        aria-controls={showDropdown ? listId : undefined}
        aria-expanded={showDropdown}
        role="combobox"
        onChange={(event) => updateQuery(event.target.value)}
        onKeyDown={onInputKeyDown}
        className="h-9 w-full rounded-xl border border-violet-400/25 bg-violet-950/35 pr-3 pl-9 text-violet-100 outline-none placeholder:text-violet-200/40 focus:border-violet-300/50"
      />
      {showDropdown ? (
        <ul
          id={listId}
          role="listbox"
          aria-label="Card search results"
          className={`absolute top-full right-0 z-30 mt-1 max-h-80 min-w-full w-max max-w-[min(44rem,calc(100vw-2rem))] overflow-x-auto overflow-y-auto ${dropdownPanelClassName}`}
        >
          {loading ? (
            <li className="px-3 py-2 text-violet-200/70">Searching…</li>
          ) : null}
          {!loading && error ? (
            <li className="px-3 py-2 text-violet-200/70">{error}</li>
          ) : null}
          {!loading && !error && suggestions.length === 0 ? (
            <li className="px-3 py-2 text-violet-200/70">No cards found</li>
          ) : null}
          {!loading && !error
            ? suggestions.map((suggestion, index) => {
                const isActive = index === activeIndex;
                return (
                  <li
                    key={`${suggestion.name}-${suggestion.setCode}-${suggestion.collectorNumber}`}
                  >
                    <button
                      type="button"
                      role="option"
                      aria-selected={isActive}
                      onMouseEnter={() => setActiveIndex(index)}
                      onClick={() => selectSuggestion(suggestion, dismiss)}
                      className={`grid w-full grid-cols-[minmax(0,1fr)_auto] items-center gap-3 px-3 py-2 text-left whitespace-nowrap ${dropdownOptionClassName} ${
                        isActive ? dropdownOptionActiveClassName : ""
                      }`}
                    >
                      <span className="flex min-w-0 items-center gap-2">
                        <span>
                          {suggestion.name} # {suggestion.collectorNumber}
                        </span>
                        {getScryfallSuggestionTags(suggestion).map((label) => (
                          <VioletPill
                            key={label}
                            className="shrink-0 font-normal text-violet-50"
                          >
                            {label}
                          </VioletPill>
                        ))}
                      </span>
                      <SetIcon code={suggestion.setCode} />
                    </button>
                  </li>
                );
              })
            : null}
        </ul>
      ) : null}
    </div>
  );
}
