"use client";

import { ArrowUpRight, Bookmark } from "lucide-react";
import { useState } from "react";
import { classifyResourceCategory, type LibraryCategory } from "@/lib/graph/library";
import type { LearningResource } from "@/lib/graph/schema";
import { localizedResourceType, t } from "@/lib/i18n/dictionary";
import { localizedResource } from "@/lib/i18n/knowledge";
import { cn } from "@/lib/utils/cn";
import { useLocaleStore } from "@/stores/localeStore";
import { useProgressStore } from "@/stores/progressStore";

type ResourceListProps = {
  resources: LearningResource[];
  highlightedResourceId?: string | null;
  nodeTitle?: string;
};

const languageLabel = {
  en: { en: "EN", zh: "ZH", mixed: "MIXED" },
  zh: { en: "英文", zh: "中文", mixed: "中英" },
} as const;

const issueBaseUrl = "https://github.com/wp-a/ai-knowledge-galaxy/issues/new";

function correctionUrl(resource: LearningResource, nodeTitle?: string) {
  const title = `[Content]: ${nodeTitle ?? "Knowledge node"} - ${resource.title}`;
  const body = [
    `Node: ${nodeTitle ?? "Unknown"}`,
    `Resource: ${resource.title}`,
    `URL: ${resource.url}`,
    "",
    "What is wrong?",
    "",
    "Suggested fix:",
  ].join("\n");

  return `${issueBaseUrl}?labels=content,needs-review&template=content-correction.yml&title=${encodeURIComponent(title)}&body=${encodeURIComponent(body)}`;
}

export function ResourceList({ resources, highlightedResourceId, nodeTitle }: ResourceListProps) {
  const bookmarked = useProgressStore((state) => state.bookmarkedResourceIds);
  const toggle = useProgressStore((state) => state.toggleResourceBookmark);
  const locale = useLocaleStore((state) => state.locale);
  const [filterScope, setFilterScope] = useState<{ scope: string; category: LibraryCategory }>({
    scope: "",
    category: "all",
  });
  const text = t(locale);

  const scopeKey = `${nodeTitle ?? ""}:${resources.length}`;
  const activeCategory: LibraryCategory = filterScope.scope === scopeKey ? filterScope.category : "all";

  const counts = {
    paper: 0,
    blog: 0,
    course: 0,
    docs: 0,
  };
  for (const r of resources) {
    counts[classifyResourceCategory(r.type)] += 1;
  }
  const presentCategories = (["paper", "blog", "course", "docs"] as const).filter((c) => counts[c] > 0);
  const showFilterStrip = resources.length >= 4 && presentCategories.length >= 2;

  const visibleResources =
    activeCategory === "all"
      ? resources
      : resources.filter((resource) => classifyResourceCategory(resource.type) === activeCategory);

  const categoryLabels: Record<LibraryCategory, string> = {
    all: text.libraryAll,
    paper: text.libraryPapers,
    blog: text.libraryBlogs,
    course: text.libraryCourses,
    docs: text.libraryDocs,
  };

  return (
    <div className="space-y-2.5">
      {showFilterStrip && (
        <div className="flex flex-wrap items-center gap-1" role="group" aria-label={text.resources}>
          {(["all", ...presentCategories] as LibraryCategory[]).map((cat) => {
            const active = activeCategory === cat;
            const count = cat === "all" ? resources.length : counts[cat];
            return (
              <button
                key={cat}
                type="button"
                aria-pressed={active}
                onClick={() => setFilterScope({ scope: scopeKey, category: cat })}
                className={cn(
                  "rounded-full px-2.5 py-1 text-[11px] font-medium transition",
                  active
                    ? "bg-[var(--ink-bg)] text-[var(--ink-fg)]"
                    : "bg-[var(--bg-subtle)] text-[var(--muted)] hover:text-[var(--text)]",
                )}
              >
                {categoryLabels[cat]} <span className="font-mono text-[10px] opacity-75">{count}</span>
              </button>
            );
          })}
        </div>
      )}

      <div className="divide-y divide-[var(--line-subtle)] border-t border-[var(--line-subtle)]">
        {visibleResources.map((resource) => {
          const displayResource = localizedResource(resource, locale, nodeTitle);
          const isBookmarked = bookmarked.includes(resource.id);

          return (
            <article
              key={resource.id}
              data-resource-card
              className={cn(
                "group py-3.5 transition",
                highlightedResourceId === resource.id && "rounded-lg bg-[var(--accent-soft)] px-3",
              )}
            >
              <div className="flex items-start justify-between gap-3">
                <a
                  className="group/link inline-flex items-start gap-1 text-[13.5px] font-medium leading-snug text-[var(--text)] transition hover:text-[var(--accent)]"
                  href={displayResource.url}
                  target="_blank"
                  rel="noreferrer"
                >
                  <span>{displayResource.title}</span>
                  <ArrowUpRight className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[var(--muted-2)] transition group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5 group-hover/link:text-[var(--accent)]" />
                </a>
                <button
                  type="button"
                  aria-label={text.bookmark(displayResource.title)}
                  aria-pressed={isBookmarked}
                  onClick={() => toggle(resource.id)}
                  className={cn(
                    "grid h-6.5 w-6.5 shrink-0 place-items-center rounded-md text-[var(--muted-2)] transition hover:bg-[var(--bg-hover)] hover:text-[var(--accent)]",
                    isBookmarked && "text-[var(--accent)]",
                  )}
                >
                  <Bookmark className={cn("h-3.5 w-3.5", isBookmarked && "fill-current")} />
                </button>
              </div>

              <div className="mt-1.5 flex flex-wrap items-center gap-x-2 gap-y-0.5 text-[11px] text-[var(--muted-2)]">
                <span className={cn("font-mono font-semibold", resource.qualityTier === "S" ? "text-emerald-700 dark:text-emerald-400" : "text-[var(--muted)]")}>
                  {text.tierBadge(resource.qualityTier)}
                </span>
                <span className="opacity-35">·</span>
                <span className="font-medium text-[var(--text)]">{resource.venue ?? displayResource.source}</span>
                {resource.authors && (
                  <>
                    <span className="opacity-35">·</span>
                    <span className="max-w-[180px] truncate">{resource.authors}</span>
                  </>
                )}
                {resource.year && (
                  <>
                    <span className="opacity-35">·</span>
                    <span className="font-mono tabular-nums">{resource.year}</span>
                  </>
                )}
                <span className="opacity-35">·</span>
                <span>{localizedResourceType(resource.type, locale)}</span>
                <span className="opacity-35">·</span>
                <span>{languageLabel[locale][resource.language]}</span>
                {resource.estimatedMinutes && (
                  <>
                    <span className="opacity-35">·</span>
                    <span className="font-mono tabular-nums">{text.minutes(resource.estimatedMinutes)}</span>
                  </>
                )}
              </div>

              <p className="mt-2 text-[12.5px] leading-[1.64] text-[var(--muted)]">{displayResource.why}</p>

              <div className="mt-1.5 flex justify-end">
                <a
                  className="text-[10.5px] text-[var(--muted-2)] opacity-60 transition hover:text-[var(--text)] hover:underline group-hover:opacity-100"
                  href={correctionUrl(resource, nodeTitle)}
                  target="_blank"
                  rel="noreferrer"
                >
                  {text.reportResource}
                </a>
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
}
