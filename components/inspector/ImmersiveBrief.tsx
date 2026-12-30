"use client";

import { ChevronDown, ChevronUp, Route } from "lucide-react";
import { useRef, useState } from "react";
import { FeaturedReading } from "@/components/inspector/FeaturedReading";
import { NeighborChips } from "@/components/inspector/NeighborChips";
import { ObservatoryTabs } from "@/components/inspector/ObservatoryTabs";
import { ObservatoryIdentity } from "@/components/inspector/ObservatoryIdentity";
import { ResourceList } from "@/components/inspector/ResourceList";
import { ProgressButton } from "@/components/progress/ProgressButton";
import type { KnowledgeNode } from "@/lib/graph/schema";
import type { NeighborResult } from "@/lib/graph/selectors";
import { gsap, shouldAnimate, uiMotion, useGSAP } from "@/lib/animation/gsap";
import { localizedDifficulty, t } from "@/lib/i18n/dictionary";
import { localizedNode } from "@/lib/i18n/knowledge";
import { cn } from "@/lib/utils/cn";
import { useGraphStore } from "@/stores/graphStore";
import { useLocaleStore } from "@/stores/localeStore";

type ImmersiveBriefProps = {
  node: KnowledgeNode | null;
  neighbors: NeighborResult[];
};

export function ImmersiveBrief({ node, neighbors }: ImmersiveBriefProps) {
  const highlightedResourceId = useGraphStore((state) => state.highlightedResourceId);
  const locale = useLocaleStore((state) => state.locale);
  const text = t(locale);
  const briefRef = useRef<HTMLElement>(null);
  const [expandedNodeId, setExpandedNodeId] = useState<string | null>(null);
  const nodeId = node?.id ?? null;

  useGSAP(
    () => {
      if (!briefRef.current || !nodeId || !shouldAnimate()) return;
      gsap.fromTo(
        briefRef.current,
        { autoAlpha: 0, y: 18, scale: 0.992 },
        { autoAlpha: 1, y: 0, scale: 1, duration: uiMotion.enter, ease: uiMotion.ease },
      );
    },
    { scope: briefRef, dependencies: [nodeId, locale], revertOnUpdate: true },
  );

  if (!node) return null;

  const displayNode = localizedNode(node, locale);
  const expanded = expandedNodeId === node.id;
  const featuredCount = node.resources.filter((resource) => resource.featured).length;

  return (
    <section
      ref={briefRef}
      data-testid="immersive-brief"
      data-expanded={expanded ? "true" : "false"}
      className={cn(
        "observatory-sheet pointer-events-auto absolute bottom-28 left-3 right-3 flex max-h-[34dvh] flex-col overflow-hidden lg:bottom-auto lg:left-auto lg:right-6 lg:top-20 lg:max-h-[248px] lg:w-[min(332px,34vw)]",
        expanded && "max-h-[64dvh] lg:max-h-[min(520px,calc(100dvh-11rem))]",
      )}
    >
      <div className="sheet-handle lg:hidden" aria-hidden="true" />
      <div className="shrink-0 px-4 pb-3 pt-3 lg:px-5 lg:pb-4 lg:pt-5">
        <div className="flex items-start justify-between gap-3">
          <div className="min-w-0">
            <div className="flex items-center gap-2 text-xs text-[var(--muted)]">
              <span>{displayNode.cluster}</span>
              <span aria-hidden="true">/</span>
              <span>{localizedDifficulty(node.difficulty, locale)}</span>
            </div>
            <h2 className="mt-2 text-[clamp(1.35rem,4vw,1.85rem)] font-semibold leading-tight text-[var(--text)] lg:text-[1.7rem]">{displayNode.title}</h2>
          </div>
          <button
            type="button"
            aria-expanded={expanded}
            aria-label={expanded ? text.closeLearningPanel : text.openLearningPanel}
            className="sheet-expand-button"
            onClick={() => setExpandedNodeId((value) => (value === node.id ? null : node.id))}
          >
            <span>{text.learningDetails}</span>
            {expanded ? <ChevronDown className="h-4 w-4" aria-hidden="true" /> : <ChevronUp className="h-4 w-4" aria-hidden="true" />}
          </button>
        </div>
        <p className={cn("mt-3 text-sm leading-6 text-[var(--muted)]", expanded ? "line-clamp-none" : "line-clamp-2")}>{displayNode.summary}</p>
        <ObservatoryIdentity
          compact
          node={node}
          featuredCount={featuredCount}
          relationCount={neighbors.length}
          nextNode={neighbors[0]?.node}
        />
      </div>

      {expanded && <div className="min-h-0 flex-1 touch-pan-y overflow-y-auto overscroll-contain" data-testid="mobile-learning-details">
        <ProgressButton nodeId={node.id} compact />
        <ObservatoryTabs
          compact
          overview={(
            <div className="space-y-5">
              <section className="observatory-section">
                <h3>{text.whyItMatters}</h3>
                <p>{displayNode.whyItMatters}</p>
              </section>
              <section className="observatory-section">
                <h3>{text.outcomes}</h3>
                <ul className="observatory-outcomes">
                  {displayNode.outcomes.map((outcome) => <li key={outcome}>{outcome}</li>)}
                </ul>
              </section>
              <section className="observatory-section">
                <h3>{text.resources}</h3>
                <ResourceList resources={node.resources.slice(0, 3)} highlightedResourceId={highlightedResourceId} nodeTitle={displayNode.title} />
              </section>
            </div>
          )}
          reading={<FeaturedReading resources={node.resources} nodeTitle={displayNode.title} />}
          path={(
            <div className="space-y-5">
              <section className="observatory-section">
                <h3 className="flex items-center gap-2"><Route className="h-4 w-4 text-[var(--accent)]" aria-hidden="true" />{text.learnNext}</h3>
                <NeighborChips neighbors={neighbors} />
              </section>
              <section className="observatory-section">
                <h3>{text.practice}</h3>
                <p>{displayNode.practice}</p>
              </section>
            </div>
          )}
        />
      </div>}
    </section>
  );
}
