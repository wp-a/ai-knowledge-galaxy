"use client";

import { ArrowUpRight, Bookmark } from "lucide-react";
import { useRef } from "react";
import type { LearningResource } from "@/lib/graph/schema";
import { gsap, shouldAnimate, uiMotion, useGSAP } from "@/lib/animation/gsap";
import { useProgressStore } from "@/stores/progressStore";
import { cn } from "@/lib/utils/cn";
import { localizedResourceType, t } from "@/lib/i18n/dictionary";
import { localizedResource } from "@/lib/i18n/knowledge";
import { useLocaleStore } from "@/stores/localeStore";

type ResourceListProps = {
  resources: LearningResource[];
  highlightedResourceId?: string | null;
  nodeTitle?: string;
};

const languageLabel = {
  en: {
    en: "EN",
    zh: "ZH",
    mixed: "MIXED",
  },
  zh: {
    en: "英文",
    zh: "中文",
    mixed: "中英",
  },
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
  const text = t(locale);
  const rootRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      if (!rootRef.current || !shouldAnimate()) {
        return;
      }

      const cards = rootRef.current.querySelectorAll("[data-resource-card]");

      if (!cards.length) {
        return;
      }

      gsap.fromTo(
        cards,
        { autoAlpha: 0, y: 12, scale: 0.985 },
        { autoAlpha: 1, y: 0, scale: 1, duration: uiMotion.enter, stagger: uiMotion.stagger, ease: uiMotion.ease },
      );
    },
    { scope: rootRef, dependencies: [highlightedResourceId, locale, resources], revertOnUpdate: true },
  );

  return (
    <div ref={rootRef} className="space-y-2">
      {resources.map((resource) => {
        const displayResource = localizedResource(resource, locale, nodeTitle);

        return (
          <article
            key={resource.id}
            data-resource-card
            className={cn(
              "rounded-[10px] border border-[var(--line)] bg-white/[0.02] p-3 transition duration-200 hover:border-[var(--line-strong)] hover:bg-white/[0.034]",
              highlightedResourceId === resource.id && "border-[var(--accent)]/42 bg-[var(--accent)]/7",
            )}
          >
            <div className="flex items-start justify-between gap-3">
              <div className="min-w-0">
                <a
                  className="group inline-flex items-center gap-1 text-sm font-medium text-[var(--text)] transition hover:text-[var(--accent)]"
                  href={displayResource.url}
                  target="_blank"
                  rel="noreferrer"
                >
                  {displayResource.title}
                  <ArrowUpRight className="h-3.5 w-3.5 transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </a>
              </div>
              <button
                type="button"
                aria-label={text.bookmark(displayResource.title)}
                aria-pressed={bookmarked.includes(resource.id)}
                className={cn("rounded-full text-[var(--muted)] transition hover:text-[var(--accent)]", bookmarked.includes(resource.id) && "text-[var(--accent)]")}
                onClick={() => toggle(resource.id)}
              >
                <Bookmark className="h-4 w-4" />
              </button>
            </div>
            <div className="mt-2 flex flex-wrap items-center gap-2 text-[10px] uppercase tracking-[0.12em] text-[var(--muted)]">
              <span className="rounded-full border border-[var(--line)] bg-white/[0.03] px-2 py-1">{displayResource.source}</span>
              <span className="rounded-full border border-[var(--line)] bg-white/[0.03] px-2 py-1">{localizedResourceType(resource.type, locale)}</span>
              <span className="rounded-full border border-[var(--line)] bg-white/[0.03] px-2 py-1">{languageLabel[locale][resource.language]}</span>
            </div>
            <p className="mt-2 text-xs leading-5 text-[var(--muted)]">{displayResource.why}</p>
            <a
              className="mt-2 inline-flex text-[10px] uppercase tracking-[0.16em] text-[var(--muted-2)] transition hover:text-[var(--accent)]"
              href={correctionUrl(resource, nodeTitle)}
              target="_blank"
              rel="noreferrer"
            >
              {text.reportResource}
            </a>
          </article>
        );
      })}
    </div>
  );
}
