"use client";

import { ArrowRight, BookOpen, ChevronDown, ChevronUp, Route } from "lucide-react";
import { useState } from "react";
import type { KnowledgeNode } from "@/lib/graph/schema";
import type { NeighborResult } from "@/lib/graph/selectors";
import { ResourceList } from "@/components/inspector/ResourceList";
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
  const selectNode = useGraphStore((state) => state.selectNode);
  const highlightedResourceId = useGraphStore((state) => state.highlightedResourceId);
  const locale = useLocaleStore((state) => state.locale);
  const text = t(locale);
  const [expandedNodeId, setExpandedNodeId] = useState<string | null>(null);

  if (!node) {
    return null;
  }

  const displayNode = localizedNode(node, locale);
  const expanded = expandedNodeId === node.id;

  return (
    <section
      data-testid="immersive-brief"
      data-expanded={expanded ? "true" : "false"}
      className={cn(
        "premium-panel pointer-events-auto absolute bottom-28 left-3 right-3 overflow-hidden p-3 transition-[max-height] duration-300 ease-out sm:bottom-36 sm:left-auto sm:right-16 sm:max-h-none sm:w-[min(390px,calc(100%-8rem))] sm:overflow-visible sm:p-4",
        expanded ? "max-h-[63dvh]" : "max-h-[33dvh]",
      )}
    >
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0">
          <span className="text-micro flex items-center gap-2 text-[var(--muted)]">
            <BookOpen className="h-3.5 w-3.5 text-[var(--accent)]" />
            <span>{displayNode.cluster}</span>
            <span className="h-1 w-1 bg-[var(--accent)]" />
            <span>{localizedDifficulty(node.difficulty, locale)}</span>
          </span>
          <h2 className="mt-2 text-xl font-semibold leading-tight tracking-tight text-[var(--text)] sm:text-2xl">{displayNode.title}</h2>
        </div>
        <button
          type="button"
          aria-expanded={expanded}
          aria-label={expanded ? text.closeLearningPanel : text.openLearningPanel}
          className="mt-1 inline-flex h-11 shrink-0 items-center gap-1.5 rounded-[8px] border border-[var(--line)] bg-white/[0.03] px-2 text-[10px] uppercase tracking-[0.12em] text-[var(--muted)] transition duration-200 hover:border-[var(--accent)]/45 hover:bg-[var(--accent-soft)] hover:text-[var(--text)] sm:hidden"
          onClick={() => setExpandedNodeId((value) => (value === node.id ? null : node.id))}
        >
          <span>{text.learningDetails}</span>
          {expanded ? <ChevronDown className="h-4 w-4" /> : <ChevronUp className="h-4 w-4" />}
        </button>
      </div>

      <p className={cn("mt-2 text-sm leading-6 text-[var(--muted)]", expanded ? "line-clamp-none" : "line-clamp-2 sm:line-clamp-2")}>{displayNode.summary}</p>

      <div className="mt-3 flex gap-2 overflow-x-auto pb-1 sm:mt-4 sm:flex-wrap sm:overflow-visible sm:pb-0">
        {neighbors.slice(0, 4).map(({ node: neighbor, edge }) => {
          const displayNeighbor = localizedNode(neighbor, locale);

          return (
            <button
              key={`${edge.id}-${neighbor.id}`}
              type="button"
              className="inline-flex max-w-[220px] shrink-0 items-center gap-1.5 rounded-full border border-[var(--line)] bg-white/[0.028] px-2.5 py-2 text-xs text-[var(--muted)] transition duration-200 hover:border-[var(--accent)]/45 hover:bg-[var(--accent-soft)] hover:text-[var(--text)] sm:max-w-full sm:py-1.5"
              onClick={() => selectNode(neighbor.id)}
            >
              <span className="truncate">{displayNeighbor.title}</span>
              <ArrowRight className="h-3 w-3 shrink-0 text-[var(--accent)]" />
            </button>
          );
        })}
      </div>

      <div data-testid="mobile-learning-details" className={cn("mt-3 min-h-0 space-y-3 overflow-y-auto pr-1 sm:hidden", expanded ? "block max-h-[36dvh]" : "hidden")}>
        <BriefSection title={text.whyItMatters} icon={<BookOpen className="h-4 w-4 text-[var(--accent)]" />}>
          <p className="text-sm leading-6 text-[var(--muted)]">{displayNode.whyItMatters}</p>
        </BriefSection>

        <BriefSection title={text.learnNext} icon={<Route className="h-4 w-4 text-[var(--accent)]" />}>
          <div className="flex flex-wrap gap-2">
            {neighbors.slice(0, 8).map(({ node: neighbor, edge }) => {
              const displayNeighbor = localizedNode(neighbor, locale);

              return (
                <button
                  key={`expanded-${edge.id}-${neighbor.id}`}
                  type="button"
                  className="rounded-full border border-[var(--line)] bg-white/[0.028] px-2.5 py-2 text-xs text-[var(--muted)] transition duration-200 hover:border-[var(--accent)]/45 hover:bg-[var(--accent-soft)] hover:text-[var(--text)]"
                  onClick={() => selectNode(neighbor.id)}
                >
                  {displayNeighbor.title}
                </button>
              );
            })}
          </div>
        </BriefSection>

        <BriefSection title={text.outcomes}>
          <ul className="space-y-1.5 text-sm leading-5 text-[var(--muted)]">
            {displayNode.outcomes.slice(0, 3).map((outcome) => (
              <li key={outcome} className="flex gap-2">
                <span className="mt-2 h-1 w-1 shrink-0 bg-[var(--accent)]" />
                <span>{outcome}</span>
              </li>
            ))}
          </ul>
        </BriefSection>

        <BriefSection title={text.resources}>
          <ResourceList resources={node.resources.slice(0, 2)} highlightedResourceId={highlightedResourceId} nodeTitle={displayNode.title} />
        </BriefSection>
      </div>

      <div className="mt-4 hidden grid-cols-3 overflow-hidden rounded-[8px] border border-[var(--line)] bg-black/15 text-center sm:grid">
        <BriefMetric label={text.learnNext} value={neighbors.length} />
        <BriefMetric label={text.resources} value={node.resources.length} />
        <BriefMetric label={text.outcomes} value={displayNode.outcomes.length} />
      </div>
    </section>
  );
}

type BriefSectionProps = {
  title: string;
  icon?: React.ReactNode;
  children: React.ReactNode;
};

function BriefSection({ title, icon, children }: BriefSectionProps) {
  return (
    <section className="premium-panel-subtle p-3">
      <h3 className="mb-2 flex items-center gap-2 text-[11px] font-medium uppercase tracking-[0.16em] text-[var(--text)]">
        {icon}
        {title}
      </h3>
      {children}
    </section>
  );
}

type BriefMetricProps = {
  label: string;
  value: number;
};

function BriefMetric({ label, value }: BriefMetricProps) {
  return (
    <div className="border-r border-[var(--line)] px-2 py-2 last:border-r-0">
      <div className="text-sm font-semibold leading-none text-[var(--text)] tabular-nums">{value}</div>
      <div className="text-micro mt-1 text-[var(--muted-2)]">{label}</div>
    </div>
  );
}
