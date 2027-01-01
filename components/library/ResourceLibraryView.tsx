"use client";

import { ArrowUpRight, Bookmark, Search, X } from "lucide-react";
import { useMemo, useState } from "react";
import { getLibraryCatalog, getLibraryStats, type LibraryCategory } from "@/lib/graph/library";
import { getNodeById } from "@/lib/graph/selectors";
import { ARCHITECTURAL_STAGES } from "@/lib/graph/tracks";
import { localizedResourceType, t } from "@/lib/i18n/dictionary";
import { localizedNode, localizedResource } from "@/lib/i18n/knowledge";
import { cn } from "@/lib/utils/cn";
import { useGraphStore } from "@/stores/graphStore";
import { useLocaleStore } from "@/stores/localeStore";
import { useProgressStore } from "@/stores/progressStore";

const PAGE_SIZE = 48;

export function ResourceLibraryView() {
  const locale = useLocaleStore((state) => state.locale);
  const selectNode = useGraphStore((state) => state.selectNode);
  const selectedNodeId = useGraphStore((state) => state.selectedNodeId);
  const bookmarkedResourceIds = useProgressStore((state) => state.bookmarkedResourceIds);
  const toggleResourceBookmark = useProgressStore((state) => state.toggleResourceBookmark);
  const text = t(locale);

  const [category, setCategory] = useState<LibraryCategory>("all");
  const [query, setQuery] = useState("");
  const [stageFilter, setStageFilter] = useState<string>("all");
  const [featuredOnly, setFeaturedOnly] = useState(false);
  const [tierSOnly, setTierSOnly] = useState(false);
  const [savedOnly, setSavedOnly] = useState(false);
  const [sortBy, setSortBy] = useState<"curated" | "newest">("curated");
  const [visibleLimit, setVisibleLimit] = useState(PAGE_SIZE);

  const catalog = useMemo(() => getLibraryCatalog(), []);
  const stats = useMemo(() => getLibraryStats(), []);
  const bookmarkedSet = useMemo(() => new Set(bookmarkedResourceIds), [bookmarkedResourceIds]);

  const filteredItems = useMemo(() => {
    const q = query.trim().toLowerCase();

    const list = catalog.filter((item) => {
      if (category !== "all" && item.category !== category) return false;
      if (stageFilter !== "all" && !item.stageIds.includes(stageFilter)) return false;
      if (featuredOnly && !item.resource.featured) return false;
      if (tierSOnly && item.resource.qualityTier !== "S") return false;
      if (savedOnly && !bookmarkedSet.has(item.resource.id)) return false;

      if (q) {
        const displayRes = localizedResource(item.resource, locale);
        const nodeTitles = item.nodeIds
          .map((id) => {
            const n = getNodeById(id);
            return n ? `${n.title} ${localizedNode(n, locale).title}` : "";
          })
          .join(" ");
        const haystack = [
          item.resource.title,
          item.resource.source,
          item.resource.authors ?? "",
          item.resource.venue ?? "",
          item.resource.year ? String(item.resource.year) : "",
          displayRes.why,
          displayRes.editorialNote ?? "",
          nodeTitles,
        ]
          .join(" ")
          .toLowerCase();
        if (!haystack.includes(q)) return false;
      }

      return true;
    });

    if (sortBy === "newest") {
      return [...list].sort((a, b) => {
        const yearDiff = (b.resource.year ?? 0) - (a.resource.year ?? 0);
        if (yearDiff !== 0) return yearDiff;
        return b.resource.qualityScore - a.resource.qualityScore;
      });
    }

    return list;
  }, [bookmarkedSet, catalog, category, featuredOnly, locale, query, savedOnly, sortBy, stageFilter, tierSOnly]);

  const visibleItems = filteredItems.slice(0, visibleLimit);
  const remaining = Math.max(0, filteredItems.length - visibleItems.length);

  const categoryTabs: Array<{ id: LibraryCategory; label: string; count: number; dotClass: string }> = [
    { id: "all", label: text.libraryAll, count: stats.total, dotClass: "bg-[var(--text)]" },
    { id: "paper", label: text.libraryPapers, count: stats.paper, dotClass: "tone-dot-indigo" },
    { id: "blog", label: text.libraryBlogs, count: stats.blog, dotClass: "tone-dot-rose" },
    { id: "course", label: text.libraryCourses, count: stats.course, dotClass: "tone-dot-emerald" },
    { id: "docs", label: text.libraryDocs, count: stats.docs, dotClass: "tone-dot-teal" },
  ];

  const resetFilters = () => {
    setCategory("all");
    setQuery("");
    setStageFilter("all");
    setFeaturedOnly(false);
    setTierSOnly(false);
    setSavedOnly(false);
    setVisibleLimit(PAGE_SIZE);
  };

  const hasActiveFilters =
    category !== "all" || query.trim().length > 0 || stageFilter !== "all" || featuredOnly || tierSOnly || savedOnly;

  return (
    <div data-testid="resource-library-view" className="relative flex min-h-0 min-w-0 flex-1 flex-col bg-[var(--bg)]">
      {/* Category Underline Sub-Navigation */}
      <nav
        aria-label={text.libraryView}
        className="surface-glass no-scrollbar flex h-10.5 shrink-0 items-center gap-1 overflow-x-auto border-b border-[var(--line)] px-6 max-sm:px-3.5"
      >
        {categoryTabs.map((tab) => {
          const active = category === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              data-testid={`library-tab-${tab.id}`}
              aria-pressed={active}
              onClick={() => {
                setCategory(tab.id);
                setVisibleLimit(PAGE_SIZE);
              }}
              className={cn(
                "relative inline-flex h-full shrink-0 items-center gap-1.5 px-2.5 text-[12.5px] whitespace-nowrap transition-colors",
                active ? "font-semibold text-[var(--text)]" : "font-medium text-[var(--muted)] hover:text-[var(--text)]",
              )}
            >
              <span aria-hidden="true" className={cn("h-1.5 w-1.5 rounded-full", tab.dotClass, active ? "opacity-100" : "opacity-45")} />
              <span>{tab.label}</span>
              <span className="font-mono text-[10.5px] tabular-nums text-[var(--muted-2)]">{tab.count}</span>
              {active && <span aria-hidden="true" className="absolute inset-x-2 bottom-0 h-[1.5px] rounded-full bg-[var(--text)]" />}
            </button>
          );
        })}
      </nav>

      {/* Scrollable Editorial Publication Catalog */}
      <div className="roadmap-dot-canvas min-h-0 flex-1 overflow-y-auto">
        <div className="mx-auto max-w-[1060px] px-7 pb-24 pt-7 max-sm:px-4 max-sm:pt-5">
          {/* Editorial Masthead */}
          <header className="mb-6 border-b border-[var(--line)] pb-6">
            <div className="flex flex-wrap items-center gap-2 font-mono text-[11px] uppercase tracking-wider text-[var(--muted-2)]">
              <span className="font-semibold text-[var(--text)]">{stats.paper} {locale === "zh" ? "篇论文" : "Papers"}</span>
              <span className="opacity-35">·</span>
              <span>{stats.blog} {locale === "zh" ? "篇深度博客" : "Blogs"}</span>
              <span className="opacity-35">·</span>
              <span>{stats.course} {locale === "zh" ? "门课程与教材" : "Courses & Books"}</span>
              <span className="opacity-35">·</span>
              <span>{stats.docs} {locale === "zh" ? "篇文档与实战" : "Docs"}</span>
            </div>

            <h1 className="font-editorial mt-2.5 text-[26px] font-medium leading-[1.18] tracking-[-0.02em] text-[var(--text)] sm:text-[31px]">
              {text.libraryTitle}
            </h1>
            <p className="mt-2 max-w-2xl text-[13.5px] leading-[1.68] text-[var(--muted)]">
              {text.librarySubtitle}
            </p>
          </header>

          {/* Compact Filter & Search Controls */}
          <div className="mb-6 space-y-3">
            <div className="flex flex-wrap items-center gap-2.5">
              <div className="relative min-w-[220px] flex-1">
                <Search className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-[var(--muted-2)]" />
                <input
                  type="text"
                  value={query}
                  onChange={(event) => {
                    setQuery(event.currentTarget.value);
                    setVisibleLimit(PAGE_SIZE);
                  }}
                  placeholder={text.librarySearchPlaceholder}
                  className="h-8.5 w-full rounded-lg bg-[var(--bg-elevated)] pl-8.5 pr-8 text-xs text-[var(--text)] shadow-[var(--shadow-card)] outline-none transition placeholder:text-[var(--muted-2)] focus:shadow-[var(--shadow-card-hover)]"
                />
                {query && (
                  <button
                    type="button"
                    aria-label="Clear search"
                    onClick={() => setQuery("")}
                    className="absolute right-2 top-1/2 -translate-y-1/2 rounded p-0.5 text-[var(--muted-2)] hover:text-[var(--text)]"
                  >
                    <X className="h-3.5 w-3.5" />
                  </button>
                )}
              </div>

              <div className="flex flex-wrap items-center gap-1.5">
                <button
                  type="button"
                  aria-pressed={featuredOnly}
                  onClick={() => {
                    setFeaturedOnly((v) => !v);
                    setVisibleLimit(PAGE_SIZE);
                  }}
                  className={cn(
                    "h-8 rounded-full px-3 text-xs font-medium transition",
                    featuredOnly
                      ? "bg-[var(--ink-bg)] text-[var(--ink-fg)]"
                      : "bg-[var(--bg-subtle)] text-[var(--muted)] hover:text-[var(--text)]",
                  )}
                >
                  {text.libraryFeaturedOnly}
                </button>
                <button
                  type="button"
                  aria-pressed={tierSOnly}
                  onClick={() => {
                    setTierSOnly((v) => !v);
                    setVisibleLimit(PAGE_SIZE);
                  }}
                  className={cn(
                    "h-8 rounded-full px-3 text-xs font-medium transition",
                    tierSOnly
                      ? "bg-[var(--ink-bg)] text-[var(--ink-fg)]"
                      : "bg-[var(--bg-subtle)] text-[var(--muted)] hover:text-[var(--text)]",
                  )}
                >
                  {text.libraryTierSOnly}
                </button>
                <button
                  type="button"
                  aria-pressed={savedOnly}
                  onClick={() => {
                    setSavedOnly((v) => !v);
                    setVisibleLimit(PAGE_SIZE);
                  }}
                  className={cn(
                    "h-8 rounded-full px-3 text-xs font-medium transition",
                    savedOnly
                      ? "bg-[var(--ink-bg)] text-[var(--ink-fg)]"
                      : "bg-[var(--bg-subtle)] text-[var(--muted)] hover:text-[var(--text)]",
                  )}
                >
                  {text.librarySavedOnly}
                </button>

                <div className="inline-flex h-8 items-center rounded-full bg-[var(--bg-subtle)] p-0.5">
                  <button
                    type="button"
                    aria-pressed={sortBy === "curated"}
                    onClick={() => setSortBy("curated")}
                    className={cn(
                      "h-7 rounded-full px-2.5 text-[11.5px] font-medium transition",
                      sortBy === "curated"
                        ? "bg-[var(--bg-elevated)] text-[var(--text)] shadow-[var(--shadow-card)]"
                        : "text-[var(--muted)] hover:text-[var(--text)]",
                    )}
                  >
                    {text.librarySortCurated}
                  </button>
                  <button
                    type="button"
                    aria-pressed={sortBy === "newest"}
                    onClick={() => setSortBy("newest")}
                    className={cn(
                      "h-7 rounded-full px-2.5 text-[11.5px] font-medium transition",
                      sortBy === "newest"
                        ? "bg-[var(--bg-elevated)] text-[var(--text)] shadow-[var(--shadow-card)]"
                        : "text-[var(--muted)] hover:text-[var(--text)]",
                    )}
                  >
                    {text.librarySortNewest}
                  </button>
                </div>
              </div>
            </div>

            {/* Layer Filter Strip */}
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="no-scrollbar flex items-center gap-1 overflow-x-auto">
                <button
                  type="button"
                  aria-pressed={stageFilter === "all"}
                  onClick={() => {
                    setStageFilter("all");
                    setVisibleLimit(PAGE_SIZE);
                  }}
                  className={cn(
                    "shrink-0 rounded-md px-2 py-1 text-[11.5px] font-medium transition",
                    stageFilter === "all"
                      ? "bg-[var(--bg-elevated)] text-[var(--text)] shadow-[var(--shadow-card)]"
                      : "text-[var(--muted)] hover:text-[var(--text)]",
                  )}
                >
                  {text.libraryAllLayers}
                </button>
                {ARCHITECTURAL_STAGES.map((stage) => {
                  const active = stageFilter === stage.id;
                  return (
                    <button
                      key={stage.id}
                      type="button"
                      aria-pressed={active}
                      onClick={() => {
                        setStageFilter(active ? "all" : stage.id);
                        setVisibleLimit(PAGE_SIZE);
                      }}
                      className={cn(
                        "inline-flex shrink-0 items-center gap-1.5 rounded-md px-2 py-1 text-[11.5px] font-medium transition",
                        active
                          ? "bg-[var(--bg-elevated)] text-[var(--text)] shadow-[var(--shadow-card)]"
                          : "text-[var(--muted)] hover:text-[var(--text)]",
                      )}
                    >
                      <span className="font-mono text-[10px] text-[var(--muted-2)]">L{stage.number}</span>
                      <span className="max-w-[140px] truncate">{stage.title[locale]}</span>
                    </button>
                  );
                })}
              </div>

              <div className="flex items-center gap-3 text-[11.5px] text-[var(--muted-2)]">
                <span className="font-mono tabular-nums">{text.libraryCount(filteredItems.length, stats.total)}</span>
                {hasActiveFilters && (
                  <button
                    type="button"
                    onClick={resetFilters}
                    className="font-medium text-[var(--accent)] hover:underline"
                  >
                    {text.resetFilters}
                  </button>
                )}
              </div>
            </div>
          </div>

          {/* Publication Rows */}
          {visibleItems.length === 0 ? (
            <div className="surface-card grid place-items-center gap-2 py-16 text-center">
              <p className="text-sm font-medium text-[var(--text)]">{text.libraryEmpty}</p>
              <button
                type="button"
                onClick={resetFilters}
                className="mt-1 rounded-full bg-[var(--ink-bg)] px-4 py-1.5 text-xs font-medium text-[var(--ink-fg)]"
              >
                {text.resetFilters}
              </button>
            </div>
          ) : (
            <div className="divide-y divide-[var(--line)] border-t border-[var(--line)]">
              {visibleItems.map((item) => {
                const { resource } = item;
                const primaryNode = getNodeById(item.nodeIds[0]);
                const displayRes = localizedResource(resource, locale, primaryNode ? localizedNode(primaryNode, locale).title : undefined);
                const isBookmarked = bookmarkedSet.has(resource.id);

                return (
                  <article
                    key={resource.url}
                    data-testid="library-resource-item"
                    className="group py-5 transition"
                  >
                    <div className="flex items-start justify-between gap-4">
                      <div className="min-w-0 flex-1">
                        {/* Editorial Metadata Eyebrow */}
                        <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 text-[11px] text-[var(--muted-2)]">
                          <span className={cn("font-mono font-semibold", resource.qualityTier === "S" ? "text-emerald-700 dark:text-emerald-400" : "text-[var(--muted)]")}>
                            {text.tierBadge(resource.qualityTier)}
                          </span>
                          <span className="opacity-35">·</span>
                          <span className="font-medium text-[var(--text)]">{localizedResourceType(resource.type, locale)}</span>
                          <span className="opacity-35">·</span>
                          <span>{resource.venue ?? resource.source}</span>
                          {resource.authors && (
                            <>
                              <span className="opacity-35">·</span>
                              <span className="truncate max-w-[260px]">{resource.authors}</span>
                            </>
                          )}
                          {resource.year && (
                            <>
                              <span className="opacity-35">·</span>
                              <span className="font-mono tabular-nums">{resource.year}</span>
                            </>
                          )}
                          {resource.estimatedMinutes && (
                            <>
                              <span className="opacity-35">·</span>
                              <span className="font-mono tabular-nums">{text.minutes(resource.estimatedMinutes)}</span>
                            </>
                          )}
                          {resource.featured && (
                            <>
                              <span className="opacity-35">·</span>
                              <span className="font-medium text-[var(--accent)]">{text.featuredBadge}</span>
                            </>
                          )}
                        </div>

                        {/* Title + Outbound Link */}
                        <a
                          href={resource.url}
                          target="_blank"
                          rel="noreferrer"
                          className="group/link mt-1.5 inline-flex items-start gap-1.5 text-[16px] font-semibold leading-[1.35] tracking-[-0.015em] text-[var(--text)] transition hover:text-[var(--accent)]"
                        >
                          <span>{resource.title}</span>
                          <ArrowUpRight className="mt-0.5 h-4 w-4 shrink-0 text-[var(--muted-2)] transition group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5 group-hover/link:text-[var(--accent)]" />
                        </a>

                        {/* Concise Rationale */}
                        <p className="mt-1.5 max-w-3xl text-[13px] leading-[1.68] text-[var(--muted)]">
                          {displayRes.why}
                        </p>

                        {/* Editorial Takeaway Quote (when featured) */}
                        {displayRes.editorialNote && displayRes.editorialNote !== displayRes.why && (
                          <blockquote className="mt-2.5 max-w-3xl border-l-2 border-[var(--accent)] pl-3 text-[12.5px] leading-[1.65] text-[var(--text)]/90">
                            {displayRes.editorialNote}
                          </blockquote>
                        )}

                        {/* Connected Knowledge Graph Concepts */}
                        <div className="mt-3 flex flex-wrap items-center gap-1.5">
                          {item.nodeIds.map((nodeId) => {
                            const node = getNodeById(nodeId);
                            if (!node) return null;
                            const label = localizedNode(node, locale).title;
                            const isSelected = selectedNodeId === nodeId;
                            return (
                              <button
                                key={nodeId}
                                type="button"
                                onClick={() => selectNode(nodeId, resource.id)}
                                className={cn(
                                  "rounded-md px-2 py-0.5 text-[11px] font-medium transition active:scale-[0.97]",
                                  isSelected
                                    ? "bg-[var(--ink-bg)] text-[var(--ink-fg)]"
                                    : "bg-[var(--bg-subtle)] text-[var(--muted)] hover:bg-[var(--bg-muted)] hover:text-[var(--text)]",
                                )}
                              >
                                {label}
                              </button>
                            );
                          })}
                        </div>
                      </div>

                      <button
                        type="button"
                        aria-label={text.bookmark(resource.title)}
                        aria-pressed={isBookmarked}
                        onClick={() => toggleResourceBookmark(resource.id)}
                        className={cn(
                          "mt-1 grid h-8 w-8 shrink-0 place-items-center rounded-lg text-[var(--muted-2)] transition hover:bg-[var(--bg-hover)] hover:text-[var(--accent)] active:scale-95",
                          isBookmarked && "text-[var(--accent)]",
                        )}
                      >
                        <Bookmark className={cn("h-4 w-4", isBookmarked && "fill-current")} />
                      </button>
                    </div>
                  </article>
                );
              })}
            </div>
          )}

          {remaining > 0 && (
            <div className="mt-6 flex justify-center">
              <button
                type="button"
                onClick={() => setVisibleLimit((prev) => prev + PAGE_SIZE)}
                className="rounded-full bg-[var(--bg-elevated)] px-5 py-2 text-xs font-medium text-[var(--text)] shadow-[var(--shadow-card)] transition hover:shadow-[var(--shadow-card-hover)] active:scale-[0.98]"
              >
                {text.libraryShowMore(remaining)}
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
