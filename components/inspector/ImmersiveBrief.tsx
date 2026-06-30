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
      className="premium-panel pointer-events-auto absolute bottom-36 right-16 w-[min(390px,calc(100%-8rem))] p-4"
    >
      <div className="text-micro flex items-center gap-2 text-[var(--muted)]">
        <BookOpen className="h-3.5 w-3.5 text-[var(--accent)]" />
        <span>{displayNode.cluster}</span>
        <span className="h-1 w-1 bg-[var(--accent)]" />
        <span>{localizedDifficulty(node.difficulty, locale)}</span>
      </div>
      <h2 className="mt-2 text-2xl font-semibold leading-tight tracking-tight text-[var(--text)]">{displayNode.title}</h2>
      <p className="mt-2 line-clamp-2 text-sm leading-6 text-[var(--muted)]">{displayNode.summary}</p>

      <div className="mt-4 flex flex-wrap gap-2">
        {neighbors.slice(0, 4).map(({ node: neighbor, edge }) => {
          const displayNeighbor = localizedNode(neighbor, locale);

          return (
            <button
              key={`${edge.id}-${neighbor.id}`}
              type="button"
              className="inline-flex max-w-full items-center gap-1.5 rounded-full border border-[var(--line)] bg-white/[0.028] px-2.5 py-1.5 text-xs text-[var(--muted)] transition duration-200 hover:border-[var(--accent)]/45 hover:bg-[var(--accent-soft)] hover:text-[var(--text)]"
              onClick={() => selectNode(neighbor.id)}
            >
              <span className="truncate">{displayNeighbor.title}</span>
              <ArrowRight className="h-3 w-3 shrink-0 text-[var(--accent)]" />
            </button>
          );
        })}
      </div>

      <div className="mt-4 grid grid-cols-3 overflow-hidden rounded-[8px] border border-[var(--line)] bg-black/15 text-center">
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
