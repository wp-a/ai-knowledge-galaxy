"use client";

import { ArrowUpRight, BookOpen, Clock3 } from "lucide-react";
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
      <div className="observatory-empty" data-testid="featured-reading-empty">
        <BookOpen className="h-5 w-5 text-[var(--accent)]" aria-hidden="true" />
        <p>{text.noFeaturedReading}</p>
      </div>
    );
  }

  return (
    <div className="space-y-3">
      {featured.map((resource, index) => {
        const displayResource = localizedResource(resource, locale, nodeTitle);

        return (
          <article key={resource.id} className="featured-reading-card">
            <div className="featured-reading-kicker">
              <span>{String(index + 1).padStart(2, "0")}</span>
              <span>{displayResource.source}</span>
            </div>
            <div className="featured-reading-meta">
              <span>{localizedResourceType(resource.type, locale)}</span>
              {resource.estimatedMinutes && (
                <span className="inline-flex items-center gap-1">
                  <Clock3 className="h-3.5 w-3.5" aria-hidden="true" />
                  {text.minutes(resource.estimatedMinutes)}
                </span>
              )}
            </div>
            <a
              className="featured-reading-link"
              href={displayResource.url}
              target="_blank"
              rel="noreferrer"
              aria-label={displayResource.title}
            >
              <h3 className="featured-reading-title">{displayResource.title}</h3>
              <span className="featured-reading-action" aria-hidden="true">
                {text.readArticle}
                <ArrowUpRight className="h-4 w-4" />
              </span>
            </a>
            <p className="featured-reading-note">
              {displayResource.editorialNote ?? displayResource.why}
            </p>
          </article>
        );
      })}
    </div>
  );
}
