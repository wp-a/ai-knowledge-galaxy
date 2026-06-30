"use client";

import { ArrowRight, BookOpen } from "lucide-react";
import type { KnowledgeNode } from "@/lib/graph/schema";
import type { NeighborResult } from "@/lib/graph/selectors";
import { localizedDifficulty, t } from "@/lib/i18n/dictionary";
import { localizedNode } from "@/lib/i18n/knowledge";
import { useGraphStore } from "@/stores/graphStore";
import { useLocaleStore } from "@/stores/localeStore";

type ImmersiveBriefProps = {
  node: KnowledgeNode | null;
  neighbors: NeighborResult[];
};

export function ImmersiveBrief({ node, neighbors }: ImmersiveBriefProps) {
  const selectNode = useGraphStore((state) => state.selectNode);
  const locale = useLocaleStore((state) => state.locale);
  const text = t(locale);

  if (!node) {
    return null;
  }

  const displayNode = localizedNode(node, locale);

  return (
    <section
      data-testid="immersive-brief"
      className="premium-panel pointer-events-auto absolute bottom-28 left-3 right-3 max-h-[33dvh] overflow-y-auto p-3 sm:bottom-36 sm:left-auto sm:right-16 sm:max-h-none sm:w-[min(390px,calc(100%-8rem))] sm:overflow-visible sm:p-4"
    >
      <div className="text-micro flex items-center gap-2 text-[var(--muted)]">
        <BookOpen className="h-3.5 w-3.5 text-[var(--accent)]" />
        <span>{displayNode.cluster}</span>
        <span className="h-1 w-1 bg-[var(--accent)]" />
        <span>{localizedDifficulty(node.difficulty, locale)}</span>
      </div>
      <h2 className="mt-2 text-xl font-semibold leading-tight tracking-tight text-[var(--text)] sm:text-2xl">{displayNode.title}</h2>
      <p className="mt-2 line-clamp-1 text-sm leading-6 text-[var(--muted)] sm:line-clamp-2">{displayNode.summary}</p>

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

      <div className="mt-4 hidden grid-cols-3 overflow-hidden rounded-[8px] border border-[var(--line)] bg-black/15 text-center sm:grid">
        <BriefMetric label={text.learnNext} value={neighbors.length} />
        <BriefMetric label={text.resources} value={node.resources.length} />
        <BriefMetric label={text.outcomes} value={displayNode.outcomes.length} />
      </div>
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
