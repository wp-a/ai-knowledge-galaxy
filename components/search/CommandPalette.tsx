"use client";

import { Search } from "lucide-react";
import { useEffect, useMemo, useRef, useState } from "react";
import { gsap, shouldAnimate, uiMotion, useGSAP } from "@/lib/animation/gsap";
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
  const panelRef = useRef<HTMLDivElement>(null);
  const text = t(locale);
  const results = useMemo(() => searchKnowledge(query, locale).slice(0, 7), [locale, query]);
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

  useGSAP(
    () => {
      if (!panelRef.current || !open || !shouldAnimate()) {
        return;
      }

      const buttons = panelRef.current.querySelectorAll("button");

      gsap.fromTo(
        panelRef.current,
        { autoAlpha: 0, y: -10, scale: 0.985 },
        { autoAlpha: 1, y: 0, scale: 1, duration: uiMotion.enter, ease: uiMotion.ease },
      );

      if (!buttons.length) {
        return;
      }

      gsap.fromTo(
        buttons,
        { autoAlpha: 0, y: -6 },
        { autoAlpha: 1, y: 0, duration: uiMotion.enter, stagger: uiMotion.stagger, ease: uiMotion.easeSoft, clearProps: "transform,opacity,visibility" },
      );
    },
    { scope: containerRef, dependencies: [open, locale], revertOnUpdate: true },
  );

  return (
    <div ref={containerRef} className="relative min-w-0 flex-1 sm:w-[min(520px,44vw)] sm:min-w-[260px] lg:flex-none lg:min-w-[320px]">
      <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[var(--muted)]" />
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
          if (event.key === "Enter" && hasQuery && results[activeIndex]) {
            const result = results[activeIndex];
            selectNode(result.nodeId, result.resourceId ?? null);
            setOpen(false);
          }
        }}
        placeholder={text.searchPlaceholder}
        className="h-11 w-full rounded-[8px] border border-[var(--line)] bg-[rgba(1,3,11,0.5)] pl-10 pr-12 text-base text-[var(--text)] outline-none backdrop-blur-xl transition duration-200 placeholder:text-[var(--muted-2)] focus:border-[var(--accent)]/55 focus:bg-[rgba(1,3,11,0.72)] sm:h-10 sm:text-sm"
      />
      {!open && !hasQuery && (
        <kbd
          aria-hidden="true"
          className="pointer-events-none absolute right-2.5 top-1/2 hidden -translate-y-1/2 rounded border border-[var(--line)] bg-white/[0.03] px-1.5 py-0.5 font-mono text-[10px] text-[var(--muted-2)] sm:inline-flex"
        >
          ⌘K
        </kbd>
      )}
      {open && (
        <div
          ref={panelRef}
          id={listboxId}
          role="listbox"
          aria-label={text.searchResults}
          className="premium-panel fixed left-3 right-3 top-[calc(env(safe-area-inset-top)+72px)] z-50 max-h-[48dvh] overflow-y-auto p-1 sm:absolute sm:left-0 sm:right-auto sm:top-12 sm:max-h-[340px] sm:w-full"
        >
          {!hasQuery ? (
            <p className="px-3 py-3 text-xs leading-5 text-[var(--muted)]">{text.searchPlaceholder}</p>
          ) : results.length === 0 ? (
            <p className="px-3 py-3 text-xs leading-5 text-[var(--muted)]">{locale === "zh" ? "没有匹配的知识点" : "No matching knowledge points"}</p>
          ) : (
            results.map((result, index) => (
              <button
                key={`${result.kind}-${result.nodeId}-${result.resourceId ?? "node"}-${index}`}
                type="button"
                id={`${listboxId}-${index}`}
                role="option"
                aria-selected={index === activeIndex}
                aria-label={result.title}
                className={cn("block w-full rounded-[6px] px-3 py-2 text-left transition duration-200 hover:bg-white/[0.05]", index === activeIndex && "bg-[var(--accent-soft)]")}
                onMouseEnter={() => updateActiveIndex(index)}
                onClick={() => {
                  selectNode(result.nodeId, result.resourceId ?? null);
                  setOpen(false);
                }}
              >
                <div className="truncate text-sm font-medium text-[var(--text)]">{result.title}</div>
                <div className="mt-0.5 truncate text-xs text-[var(--muted)]">{result.subtitle}</div>
              </button>
            ))
          )}
        </div>
      )}
    </div>
  );
}
