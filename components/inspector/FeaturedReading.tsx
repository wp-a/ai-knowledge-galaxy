"use client";

import { ArrowUpRight, BookOpen } from "lucide-react";
import type { LearningResource } from "@/lib/graph/schema";
import { localizedResourceType, t } from "@/lib/i18n/dictionary";
import { localizedResource } from "@/lib/i18n/knowledge";
import { useLocaleStore } from "@/stores/localeStore";

type FeaturedReadingProps = {
  resources: LearningResource[];
  nodeTitle: string;
};

export function FeaturedReading({ resources, nodeTitle }: FeaturedReadingProps) {
  const locale = useLocaleStore((state) => state.locale);
  const text = t(locale);
  const featured = resources.filter((resource) => resource.featured);

  if (!featured.length) {
    return (
      <div
        data-testid="featured-reading-empty"
        className="grid min-h-[160px] place-items-center content-center gap-2 rounded-xl bg-[var(--bg-subtle)]/55 p-6 text-center text-xs text-[var(--muted)]"
      >
        <BookOpen className="h-5 w-5 text-[var(--muted-2)]" aria-hidden="true" />
        <p>{text.noFeaturedReading}</p>
      </div>
    );
  }

  return (
    <div className="space-y-5">
      {featured.map((resource) => {
        const displayResource = localizedResource(resource, locale, nodeTitle);

        return (
          <article
            key={resource.id}
            className="rounded-xl bg-[var(--bg-subtle)]/65 p-5 shadow-[var(--shadow-card)]"
          >
            <div className="flex flex-wrap items-center gap-2 text-[11px] text-[var(--muted-2)]">
              <span className="font-semibold text-[var(--accent)]">{displayResource.source}</span>
              <span className="opacity-35">·</span>
              <span>{localizedResourceType(resource.type, locale)}</span>
              {resource.estimatedMinutes && (
                <>
                  <span className="opacity-35">·</span>
                  <span className="font-mono tabular-nums">{text.minutes(resource.estimatedMinutes)}</span>
                </>
              )}
            </div>

            <a
              className="group mt-2.5 block"
              href={displayResource.url}
              target="_blank"
              rel="noreferrer"
              aria-label={displayResource.title}
            >
              <h3 className="font-editorial text-[19px] font-medium leading-[1.3] text-[var(--text)] transition group-hover:text-[var(--accent)]">
                {displayResource.title}
              </h3>
              <span className="mt-2 inline-flex items-center gap-1 text-xs font-medium text-[var(--accent)]">
                {text.readArticle}
                <ArrowUpRight className="h-3.5 w-3.5 transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </span>
            </a>

            <blockquote className="mt-4 border-l-2 border-[var(--accent)] pl-3.5 text-[13px] leading-[1.7] text-[var(--muted)]">
              {displayResource.editorialNote ?? displayResource.why}
            </blockquote>
          </article>
        );
      })}
    </div>
  );
}
