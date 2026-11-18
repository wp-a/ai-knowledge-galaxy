"use client";

import { useMemo } from "react";
import { edges } from "@/content/ai-knowledge.edges";
import { nodes } from "@/content/ai-knowledge.nodes";
import { createLayout3d } from "@/lib/graph/layout3d";
import { projectToMiniMap } from "@/lib/graph/projection2d";
import { t } from "@/lib/i18n/dictionary";
import { colorForCluster } from "@/lib/scene/colors";
import { useGraphStore } from "@/stores/graphStore";
import { useLocaleStore } from "@/stores/localeStore";

export function MiniMap2D() {
  const selectedNodeId = useGraphStore((state) => state.selectedNodeId);
  const hoveredNodeId = useGraphStore((state) => state.hoveredNodeId);
  const activeClusters = useGraphStore((state) => state.activeClusters);
  const minimapOpen = useGraphStore((state) => state.minimapOpen);
  const selectNode = useGraphStore((state) => state.selectNode);
  const locale = useLocaleStore((state) => state.locale);
  const text = t(locale);

  const positioned = useMemo(() => createLayout3d(nodes), []);
  const points = useMemo(() => projectToMiniMap(positioned, 260, 160), [positioned]);
  const pointMap = useMemo(() => new Map(points.map((point) => [point.id, point])), [points]);
  const nodeMap = useMemo(() => new Map(nodes.map((node) => [node.id, node])), []);
  const visiblePoints = activeClusters.length > 0 ? points.filter((point) => activeClusters.includes(point.cluster)) : points;

  if (!minimapOpen) {
    return null;
  }

  return (
    <div data-testid="mini-map" className="premium-panel-subtle w-[280px] p-2 shadow-2xl">
      <div className="text-micro mb-2 flex items-center justify-between text-[var(--muted)]">
        <span>{text.map}</span>
        <span>{text.nodes(visiblePoints.length)}</span>
      </div>
      <svg viewBox="0 0 260 160" className="h-40 w-full bg-[rgba(3,6,11,0.78)]">
        {edges.slice(0, 130).map((edge) => {
          const source = pointMap.get(edge.source);
          const target = pointMap.get(edge.target);
          if (!source || !target) {
            return null;
          }
          return (
            <line
              key={edge.id}
              x1={source.x}
              y1={source.y}
              x2={target.x}
              y2={target.y}
              stroke="rgba(226,234,245,.12)"
              strokeWidth={edge.weight > 0.85 ? 0.8 : 0.4}
            />
          );
        })}
        {visiblePoints.map((point) => {
          const active = point.id === selectedNodeId || point.id === hoveredNodeId;
          return (
            <button
              key={point.id}
              type="button"
              aria-label={`${nodeMap.get(point.id)?.title ?? point.id} · ${point.cluster}`}
              aria-current={point.id === selectedNodeId ? "true" : undefined}
              onClick={() => selectNode(point.id)}
            >
              <circle
                cx={point.x}
                cy={point.y}
                r={active ? 4 : 2}
                fill={active ? "var(--accent)" : colorForCluster(point.cluster)}
                opacity={active ? 1 : 0.68}
              />
            </button>
          );
        })}
      </svg>
    </div>
  );
}
