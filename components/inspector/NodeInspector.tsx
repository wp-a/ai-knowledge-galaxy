"use client";

import { Compass, PanelRightClose, Route } from "lucide-react";
import { useRef } from "react";
import type { KnowledgeNode } from "@/lib/graph/schema";
import type { NeighborResult } from "@/lib/graph/selectors";
import { gsap, shouldAnimate, uiMotion, useGSAP } from "@/lib/animation/gsap";
import { ResourceList } from "@/components/inspector/ResourceList";
import { NeighborChips } from "@/components/inspector/NeighborChips";
import { FeaturedReading } from "@/components/inspector/FeaturedReading";
import { ObservatoryTabs } from "@/components/inspector/ObservatoryTabs";
import { ObservatoryIdentity } from "@/components/inspector/ObservatoryIdentity";
import { ProgressButton } from "@/components/progress/ProgressButton";
import { IconButton } from "@/components/ui/IconButton";
import { localizedDifficulty, t } from "@/lib/i18n/dictionary";
import { localizedNode } from "@/lib/i18n/knowledge";
import { useGraphStore } from "@/stores/graphStore";
import { useLocaleStore } from "@/stores/localeStore";

type NodeInspectorProps = {
  node: KnowledgeNode | null;
  neighbors: NeighborResult[];
  onCollapse?: () => void;
};

export function NodeInspector({ node, neighbors, onCollapse }: NodeInspectorProps) {
  const highlightedResourceId = useGraphStore((state) => state.highlightedResourceId);
  const locale = useLocaleStore((state) => state.locale);
  const text = t(locale);
  const rootRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      if (!rootRef.current || !shouldAnimate()) {
        return;
      }

      gsap.fromTo(
        rootRef.current,
        { autoAlpha: 0, x: 18 },
        { autoAlpha: 1, x: 0, duration: uiMotion.enter, ease: uiMotion.ease },
      );
    },
    { scope: rootRef, dependencies: [node?.id, locale], revertOnUpdate: true },
  );

  if (!node) {
    return (
      <aside ref={rootRef} data-testid="node-inspector" className="premium-panel flex h-full min-h-0 flex-col border-r-0 border-t-0 border-b-0 p-5 text-[var(--muted)]">
        {onCollapse && (
          <div className="flex shrink-0 justify-end">
            <IconButton label={text.collapseInspector} icon={<PanelRightClose className="h-4 w-4" />} className="h-8 w-8" onClick={onCollapse} />
          </div>
        )}
        <div className="flex min-h-0 flex-1 flex-col justify-center">
          <Compass className="mb-4 h-8 w-8 text-[var(--accent)]" />
          <h2 className="text-lg font-semibold tracking-tight text-[var(--text)]">{text.selectKnowledgePoint}</h2>
          <p className="mt-2 text-sm leading-6 text-[var(--muted)]">{text.selectKnowledgeHint}</p>
        </div>
      </aside>
    );
  }

  const displayNode = localizedNode(node, locale);
  const featuredCount = node.resources.filter((resource) => resource.featured).length;

  return (
    <aside ref={rootRef} data-testid="node-inspector" className="premium-panel flex h-full min-h-0 flex-col overflow-hidden border-r-0 border-t-0 border-b-0 p-0">
      <div data-testid="inspector-hero" className="observatory-inspector-hero relative shrink-0 p-5">
        <div className="relative flex flex-wrap items-start justify-between gap-3">
          <div className="min-w-0">
            <div className="text-micro flex flex-wrap items-center gap-2 text-[var(--muted)]">
              <span>{displayNode.cluster}</span>
              <span aria-hidden="true">/</span>
              <span>{localizedDifficulty(node.difficulty, locale)}</span>
            </div>
            <h1 className="mt-2 text-[clamp(1.75rem,2.2vw,2.25rem)] font-semibold leading-[1.05] tracking-tight text-[var(--text)]">{displayNode.title}</h1>
          </div>
          <div className="flex items-center gap-2">
            <ProgressButton nodeId={node.id} />
            {onCollapse && <IconButton label={text.collapseInspector} icon={<PanelRightClose className="h-4 w-4" />} className="h-8 w-8" onClick={onCollapse} />}
          </div>
        </div>

        <p className="relative mt-4 max-w-[62ch] text-sm leading-6 text-[var(--muted)]">{displayNode.summary}</p>
        <ObservatoryIdentity
          node={node}
          featuredCount={featuredCount}
          relationCount={neighbors.length}
          nextNode={neighbors[0]?.node}
        />
      </div>

      <ObservatoryTabs
        className="min-h-0 flex-1"
        overview={(
          <div className="space-y-6">
            <section className="observatory-section">
              <h2>{text.whyItMatters}</h2>
              <p>{displayNode.whyItMatters}</p>
            </section>
            <section className="observatory-section">
              <h2>{text.outcomes}</h2>
              <ul className="observatory-outcomes">
                {displayNode.outcomes.map((outcome) => <li key={outcome}>{outcome}</li>)}
              </ul>
            </section>
            <section className="observatory-section">
              <h2>{text.resources}</h2>
              <ResourceList resources={node.resources} highlightedResourceId={highlightedResourceId} nodeTitle={displayNode.title} />
            </section>
          </div>
        )}
        reading={<FeaturedReading resources={node.resources} nodeTitle={displayNode.title} />}
        path={(
          <div className="space-y-6">
            <section className="observatory-section">
              <h2 className="flex items-center gap-2"><Route className="h-4 w-4 text-[var(--accent)]" aria-hidden="true" />{text.learnNext}</h2>
              <NeighborChips neighbors={neighbors} />
            </section>
            <section className="observatory-section">
              <h2>{text.practice}</h2>
              <p>{displayNode.practice}</p>
            </section>
          </div>
        )}
      />
    </aside>
  );
}
