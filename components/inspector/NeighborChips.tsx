"use client";

import type { NeighborResult } from "@/lib/graph/selectors";
import { localizedRelation } from "@/lib/i18n/dictionary";
import { localizedNode } from "@/lib/i18n/knowledge";
import { useGraphStore } from "@/stores/graphStore";
import { useLocaleStore } from "@/stores/localeStore";

type NeighborChipsProps = {
  neighbors: NeighborResult[];
};

export function NeighborChips({ neighbors }: NeighborChipsProps) {
  const selectNode = useGraphStore((state) => state.selectNode);
  const locale = useLocaleStore((state) => state.locale);

  return (
    <div className="flex flex-wrap gap-2">
      {neighbors.slice(0, 9).map(({ node, edge }) => {
        const displayNode = localizedNode(node, locale);

        return (
          <button
            key={`${edge.id}-${node.id}`}
            type="button"
            className="rounded-full border border-[var(--line)] bg-white/[0.028] px-2.5 py-1 text-xs text-[var(--muted)] transition duration-200 hover:border-[var(--accent)]/45 hover:bg-[var(--accent-soft)] hover:text-[var(--text)]"
            onClick={() => selectNode(node.id)}
          >
            {displayNode.title}
            <span className="ml-1 text-[10px] text-[var(--accent)]">{localizedRelation(edge.relation, locale)}</span>
          </button>
        );
      })}
    </div>
  );
}
