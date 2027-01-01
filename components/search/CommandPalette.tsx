"use client";

import { Search } from "lucide-react";
import { useEffect, useMemo, useRef, useState } from "react";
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
  const [selection, setSelection] = useState({ scope: "", index: 0 });
  const containerRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const text = t(locale);
  const results = useMemo(() => searchKnowledge(query, locale).slice(0, 8), [locale, query]);
  const hasQuery = query.trim().length > 0;
  const listboxId = "knowledge-search-results";
  const scope = `${locale}:${query}`;
  const activeIndex = selection.scope === scope && selection.index < results.length ? selection.index : 0;
  const updateActiveIndex = (nextIndex: number) => setSelection({ scope, index: nextIndex });

  useEffect(() => {
    const handlePointerDown = (event: PointerEvent) => {
      if (!containerRef.current?.contains(event.target as Node)) {
        setOpen(false);
      }
    };
    const handleGlobalKeyDown = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        inputRef.current?.focus();
        inputRef.current?.select();
        setOpen(true);
        return;
      }

      const target = event.target as HTMLElement | null;
      const isEditable =
        target instanceof HTMLInputElement ||
        target instanceof HTMLTextAreaElement ||
        target?.isContentEditable;

      if (!isEditable && event.key === "/" && !event.metaKey && !event.ctrlKey && !event.altKey) {
        event.preventDefault();
        inputRef.current?.focus();
        setOpen(true);
      }
    };

    document.addEventListener("pointerdown", handlePointerDown);
    document.addEventListener("keydown", handleGlobalKeyDown);
    return () => {
      document.removeEventListener("pointerdown", handlePointerDown);
      document.removeEventListener("keydown", handleGlobalKeyDown);
    };
  }, []);

  const commitResult = (nodeId: string, resourceId?: string) => {
    selectNode(nodeId, resourceId ?? null);
    setOpen(false);
    if (typeof document !== "undefined") {
      window.setTimeout(() => {
        const card = document.querySelector(`[data-node-card="${nodeId}"]`);
        card?.scrollIntoView({ behavior: "smooth", block: "center" });
      }, 40);
    }
  };

  return (
    <div ref={containerRef} className="relative min-w-0 w-full max-w-[380px]">
      <Search className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-[var(--muted-2)]" />
      <input
        ref={inputRef}
        role="combobox"
        aria-expanded={open}
        aria-controls={listboxId}
        aria-autocomplete="list"
        aria-activedescendant={open && results[activeIndex] ? `${listboxId}-${activeIndex}` : undefined}
        value={query}
        onFocus={() => setOpen(true)}
        onChange={(event) => {
          const nextQuery = event.currentTarget.value;
          setQuery(nextQuery);
          setOpen(nextQuery.length > 0);
        }}
        onKeyDown={(event) => {
          if (event.key === "Escape") {
            setOpen(false);
            return;
          }
          if (event.key === "ArrowDown") {
            event.preventDefault();
            if (results.length) updateActiveIndex((activeIndex + 1) % results.length);
            return;
          }
          if (event.key === "ArrowUp") {
            event.preventDefault();
            if (results.length) updateActiveIndex((activeIndex - 1 + results.length) % results.length);
            return;
          }
          if (event.key === "Enter" && results[activeIndex]) {
            const result = results[activeIndex];
            commitResult(result.nodeId, result.resourceId);
          }
        }}
        placeholder={text.searchPlaceholder}
        className="h-8 w-full rounded-lg bg-[var(--bg-subtle)] pl-8.5 pr-11 text-xs text-[var(--text)] outline-none transition placeholder:text-[var(--muted-2)] hover:bg-[var(--bg-muted)]/70 focus:bg-[var(--bg-elevated)] focus:shadow-[var(--shadow-card-hover)]"
      />
      {!open && !hasQuery && (
        <kbd
          aria-hidden="true"
          className="pointer-events-none absolute right-2 top-1/2 hidden -translate-y-1/2 rounded-[5px] bg-[var(--bg-elevated)] px-1.5 py-0.5 font-mono text-[10px] text-[var(--muted-2)] shadow-[var(--shadow-card)] sm:inline-flex"
        >
          ⌘K
        </kbd>
      )}

      {open && (
        <div
          id={listboxId}
          role="listbox"
          aria-label={text.searchResults}
          className="fixed left-3 right-3 top-14 z-50 max-h-[54dvh] overflow-y-auto rounded-xl bg-[var(--bg-elevated)] p-1.5 shadow-[var(--shadow-popover)] sm:absolute sm:left-0 sm:right-auto sm:top-10 sm:max-h-[380px] sm:w-full"
        >
          {results.length === 0 ? (
            <p className="px-3 py-3 text-xs text-[var(--muted)]">
              {locale === "zh" ? "没有匹配的知识点或资料" : "No matching concepts or resources"}
            </p>
          ) : (
            results.map((result, index) => (
              <button
                key={`${result.kind}-${result.nodeId}-${result.resourceId ?? "node"}-${index}`}
                type="button"
                id={`${listboxId}-${index}`}
                role="option"
                aria-selected={index === activeIndex}
                aria-label={result.title}
                onMouseEnter={() => updateActiveIndex(index)}
                onClick={() => commitResult(result.nodeId, result.resourceId)}
                className={cn(
                  "block w-full rounded-lg px-3 py-2 text-left transition",
                  index === activeIndex ? "bg-[var(--bg-subtle)]" : "hover:bg-[var(--bg-hover)]",
                )}
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="truncate text-xs font-medium text-[var(--text)]">{result.title}</span>
                  <span className="shrink-0 font-mono text-[9.5px] uppercase tracking-wider text-[var(--muted-2)]">
                    {result.kind}
                  </span>
                </div>
                <div className="mt-0.5 truncate text-[11px] text-[var(--muted)]">{result.subtitle}</div>
              </button>
            ))
          )}
        </div>
      )}
    </div>
  );
}
