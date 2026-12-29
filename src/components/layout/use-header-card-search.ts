"use client";

import { useEffect, useRef, useState } from "react";
import {
  searchScryfallCards,
  type ScryfallCardSuggestion,
} from "@/lib/scryfall/search";

const DEBOUNCE_MS = 250;
const HEADER_SEARCH_MIN_QUERY_LENGTH = 2;

export function useHeaderCardSearch() {
  const rootRef = useRef<HTMLDivElement>(null);
  const [query, setQuery] = useState("");
  const [dismissed, setDismissed] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [suggestions, setSuggestions] = useState<ScryfallCardSuggestion[]>([]);
  const [activeIndex, setActiveIndex] = useState(-1);

  const trimmedQuery = query.trim();
  const showDropdown =
    !dismissed && trimmedQuery.length >= HEADER_SEARCH_MIN_QUERY_LENGTH;

  useEffect(() => {
    if (trimmedQuery.length < HEADER_SEARCH_MIN_QUERY_LENGTH) {
      return;
    }

    const controller = new AbortController();
    const timeoutId = window.setTimeout(() => {
      void searchScryfallCards(trimmedQuery, controller.signal)
        .then((results) => {
          if (controller.signal.aborted) {
            return;
          }
          setSuggestions(results);
          setActiveIndex(results.length > 0 ? 0 : -1);
          setError(null);
        })
        .catch((err: unknown) => {
          if (controller.signal.aborted) {
            return;
          }
          setSuggestions([]);
          setActiveIndex(-1);
          setError(err instanceof Error ? err.message : "Search failed");
        })
        .finally(() => {
          if (!controller.signal.aborted) {
            setLoading(false);
          }
        });
    }, DEBOUNCE_MS);

    return () => {
      window.clearTimeout(timeoutId);
      controller.abort();
    };
  }, [trimmedQuery]);

  useEffect(() => {
    function onPointerDown(event: MouseEvent) {
      if (!rootRef.current?.contains(event.target as Node)) {
        setDismissed(true);
      }
    }

    function onKeyDown(event: globalThis.KeyboardEvent) {
      if (event.key === "Escape") {
        setDismissed(true);
      }
    }

    document.addEventListener("mousedown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("mousedown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, []);

  function updateQuery(value: string) {
    setQuery(value);
    setDismissed(false);
    const trimmed = value.trim();
    if (trimmed.length < HEADER_SEARCH_MIN_QUERY_LENGTH) {
      setSuggestions([]);
      setError(null);
      setLoading(false);
      setActiveIndex(-1);
      return;
    }

    setLoading(true);
    setError(null);
  }

  function dismiss() {
    setDismissed(true);
  }

  function moveActiveIndex(direction: "down" | "up") {
    setActiveIndex((index) => {
      if (suggestions.length === 0) {
        return -1;
      }
      if (direction === "down") {
        return (index + 1) % suggestions.length;
      }
      return index <= 0 ? suggestions.length - 1 : index - 1;
    });
  }

  function selectActiveSuggestion(
    onSelect: (suggestion: ScryfallCardSuggestion) => void,
  ) {
    const selected = activeIndex >= 0 ? suggestions[activeIndex] : undefined;
    if (selected) {
      onSelect(selected);
    }
  }

  return {
    rootRef,
    query,
    trimmedQuery,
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
  };
}
