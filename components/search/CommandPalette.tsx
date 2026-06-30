"use client";

import { Search } from "lucide-react";
import { useMemo, useState } from "react";
import { searchKnowledge } from "@/lib/graph/search";
import { t } from "@/lib/i18n/dictionary";
import { cn } from "@/lib/utils/cn";
import { useGraphStore } from "@/stores/graphStore";
import { useLocaleStore } from "@/stores/localeStore";

export function CommandPalette() {
  const query = useGraphStore((state) => state.searchQuery);
  const setQuery = useGraphStore((state) => state.setSearchQuery);
  const selectNode = useGraphStore((state) => state.selectNode);
  const locale = useLocaleStore((state) => state.locale);
  const [open, setOpen] = useState(false);
  const text = t(locale);
  const results = useMemo(() => searchKnowledge(query, locale).slice(0, 7), [locale, query]);

  return (
    <div className="relative min-w-0 flex-1 sm:w-[min(520px,44vw)] sm:min-w-[260px] lg:flex-none lg:min-w-[320px]">
      <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[var(--muted)]" />
      <input
        value={query}
        onFocus={() => setOpen(true)}
        onChange={(event) => {
          setQuery(event.currentTarget.value);
          setOpen(true);
        }}
        onKeyDown={(event) => {
          if (event.key === "Escape") {
            setOpen(false);
          }
          if (event.key === "Enter" && results[0]) {
            selectNode(results[0].nodeId, results[0].resourceId ?? null);
            setOpen(false);
          }
        }}
        placeholder={text.searchPlaceholder}
        className="h-11 w-full border border-[var(--line)] bg-[rgba(1,3,11,0.42)] pl-10 pr-3 text-base text-[var(--text)] shadow-[0_0_34px_rgba(40,214,255,0.08)] outline-none backdrop-blur-xl transition duration-200 placeholder:text-[var(--muted-2)] focus:border-[var(--accent)]/65 focus:bg-[rgba(1,3,11,0.66)] focus:shadow-[0_0_42px_rgba(40,214,255,0.16)] sm:h-10 sm:text-sm"
      />
      {open && (
        <div
          aria-label={text.searchResults}
          className="premium-panel fixed left-3 right-3 top-[calc(env(safe-area-inset-top)+72px)] z-50 max-h-[48dvh] overflow-y-auto p-1 sm:absolute sm:left-0 sm:right-auto sm:top-12 sm:max-h-[340px] sm:w-full"
        >
          {results.map((result, index) => (
            <button
              key={`${result.kind}-${result.nodeId}-${result.resourceId ?? "node"}-${index}`}
              type="button"
              aria-label={result.title}
              className={cn("block w-full px-3 py-1.5 text-left transition duration-200 hover:bg-white/[0.06]", index === 0 && "bg-[var(--accent-soft)]")}
              onMouseDown={(event) => {
                event.preventDefault();
                selectNode(result.nodeId, result.resourceId ?? null);
                setOpen(false);
              }}
            >
              <div className="truncate text-sm font-medium text-[var(--text)]">{result.title}</div>
              <div className="mt-0.5 truncate text-xs text-[var(--muted)]">{result.subtitle}</div>
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
