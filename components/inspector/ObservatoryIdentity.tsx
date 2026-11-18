"use client";

import { ArrowUpRight, BookOpen, Orbit, Sparkles } from "lucide-react";
import type { KnowledgeNode } from "@/lib/graph/schema";
import { t } from "@/lib/i18n/dictionary";
import { localizedNode } from "@/lib/i18n/knowledge";
import { cn } from "@/lib/utils/cn";
import { useGraphStore } from "@/stores/graphStore";
import { useLocaleStore } from "@/stores/localeStore";

type ObservatoryIdentityProps = {
  node: KnowledgeNode;
  featuredCount: number;
  relationCount: number;
  nextNode?: KnowledgeNode;
  compact?: boolean;
};

export function ObservatoryIdentity({ node, featuredCount, relationCount, nextNode, compact = false }: ObservatoryIdentityProps) {
  const locale = useLocaleStore((state) => state.locale);
  const selectNode = useGraphStore((state) => state.selectNode);
  const text = t(locale);
  const nextTitle = nextNode ? localizedNode(nextNode, locale).title : null;

  return (
    <div data-testid="observatory-identity-strip" className={cn("observatory-identity", compact && "observatory-identity--compact")}>
      <div className="observatory-metrics" aria-label={text.learningDetails}>
        <span><BookOpen aria-hidden="true" />{node.resources.length}</span>
        <span><Sparkles aria-hidden="true" />{text.featuredReadingCount(featuredCount)}</span>
        <span><Orbit aria-hidden="true" />{relationCount}</span>
      </div>
      {nextNode && (
        <button type="button" aria-label={text.exploreNext} className="observatory-next-action" onClick={() => selectNode(nextNode.id)}>
          <span>
            <small>{text.exploreNext}</small>
            <strong>{nextTitle}</strong>
          </span>
          <ArrowUpRight aria-hidden="true" />
        </button>
      )}
    </div>
  );
}
