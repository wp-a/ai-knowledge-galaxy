"use client";

import { ArrowLeft, ArrowRight, ArrowUpRight, GitCompare } from "lucide-react";
import { getDirectionalConnections, type NeighborResult } from "@/lib/graph/selectors";
import { localizedRelation, t } from "@/lib/i18n/dictionary";
import { localizedNode } from "@/lib/i18n/knowledge";
import { useGraphStore } from "@/stores/graphStore";
import { useLocaleStore } from "@/stores/localeStore";

type NeighborChipsProps = {
  nodeId?: string;
  neighbors: NeighborResult[];
};

export function NeighborChips({ nodeId, neighbors }: NeighborChipsProps) {
  const selectNode = useGraphStore((state) => state.selectNode);
  const hoverNode = useGraphStore((state) => state.hoverNode);
  const locale = useLocaleStore((state) => state.locale);
  const text = t(locale);

  const handleJump = (targetId: string) => {
    selectNode(targetId);
    if (typeof document !== "undefined") {
      const card = document.querySelector(`[data-node-card="${targetId}"]`);
      card?.scrollIntoView({ behavior: "smooth", block: "center" });
    }
  };

  if (nodeId) {
    const { upstream, downstream, peers } = getDirectionalConnections(nodeId);
    const groups = [
      {
        key: "upstream",
        title: text.upstreamPrerequisites,
        icon: <ArrowLeft className="h-3.5 w-3.5 text-[var(--prereq)]" />,
        labelClass: "text-[var(--prereq)]",
        items: upstream,
      },
      {
        key: "downstream",
        title: text.downstreamNext,
        icon: <ArrowRight className="h-3.5 w-3.5 text-[var(--next)]" />,
        labelClass: "text-[var(--next)]",
        items: downstream,
      },
      {
        key: "peers",
        title: text.peerRelated,
        icon: <GitCompare className="h-3.5 w-3.5 text-[var(--peer)]" />,
        labelClass: "text-[var(--peer)]",
        items: peers.slice(0, 5),
      },
    ].filter((g) => g.items.length > 0);

    if (groups.length > 0) {
      return (
        <div className="space-y-6">
          {groups.map((group) => (
            <div key={group.key} className="space-y-1">
              <div className="flex items-center gap-1.5 pb-1.5 text-micro font-medium text-[var(--muted-2)]">
                {group.icon}
                <span>{group.title}</span>
              </div>
              <div className="divide-y divide-[var(--line-subtle)] border-t border-[var(--line-subtle)]">
                {group.items.map(({ node, edge }) => {
                  const display = localizedNode(node, locale);
                  return (
                    <button
                      key={`${edge.id}-${node.id}`}
                      type="button"
                      onClick={() => handleJump(node.id)}
                      onPointerEnter={() => hoverNode(node.id)}
                      onPointerLeave={() => hoverNode(null)}
                      onFocus={() => hoverNode(node.id)}
                      onBlur={() => hoverNode(null)}
                      className="group flex w-full items-center justify-between gap-3 py-3 text-left transition hover:pl-1"
                    >
                      <div className="min-w-0 flex-1">
                        <div className="truncate text-[13.5px] font-medium text-[var(--text)] transition-colors group-hover:text-[var(--accent)]">
                          {display.title}
                        </div>
                        <div className="mt-0.5 truncate text-[12px] text-[var(--muted)]">{display.summary}</div>
                      </div>
                      <div className="flex shrink-0 items-center gap-2">
                        <span className={`text-[11px] font-medium ${group.labelClass}`}>
                          {localizedRelation(edge.relation, locale)}
                        </span>
                        <ArrowUpRight className="h-3.5 w-3.5 text-[var(--muted-2)] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[var(--text)]" />
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      );
    }
  }

  return (
    <div className="divide-y divide-[var(--line-subtle)] border-t border-[var(--line-subtle)]">
      {neighbors.slice(0, 7).map(({ node, edge }) => {
        const displayNode = localizedNode(node, locale);
        return (
          <button
            key={`${edge.id}-${node.id}`}
            type="button"
            onClick={() => handleJump(node.id)}
            onPointerEnter={() => hoverNode(node.id)}
            onPointerLeave={() => hoverNode(null)}
            onFocus={() => hoverNode(node.id)}
            onBlur={() => hoverNode(null)}
            className="group flex w-full items-center justify-between gap-3 py-3 text-left transition hover:pl-1"
          >
            <div className="min-w-0 flex-1">
              <div className="truncate text-[13.5px] font-medium text-[var(--text)] group-hover:text-[var(--accent)]">{displayNode.title}</div>
              <div className="mt-0.5 text-[11px] text-[var(--muted-2)]">{localizedRelation(edge.relation, locale)}</div>
            </div>
            <ArrowUpRight className="h-3.5 w-3.5 text-[var(--muted-2)] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true" />
          </button>
        );
      })}
    </div>
  );
}
