"use client";

import { useMemo } from "react";
import { edges } from "@/content/ai-knowledge.edges";
import { nodes } from "@/content/ai-knowledge.nodes";
import { createLayout3d } from "@/lib/graph/layout3d";
import { projectToMiniMap } from "@/lib/graph/projection2d";
import { getLearningPath } from "@/lib/graph/selectors";
import { t } from "@/lib/i18n/dictionary";
import { localizedCluster, localizedNode } from "@/lib/i18n/knowledge";
import { colorForCluster } from "@/lib/scene/colors";
import { useGraphStore } from "@/stores/graphStore";
import { useLocaleStore } from "@/stores/localeStore";
import { useProgressStore } from "@/stores/progressStore";

function edgePairKey(a: string, b: string) {
  return a < b ? `${a}::${b}` : `${b}::${a}`;
}

export function MiniMap2D() {
  const selectedNodeId = useGraphStore((state) => state.selectedNodeId);
  const hoveredNodeId = useGraphStore((state) => state.hoveredNodeId);
  const activeClusters = useGraphStore((state) => state.activeClusters);
  const activeDifficulties = useGraphStore((state) => state.activeDifficulties);
  const progressFilter = useGraphStore((state) => state.progressFilter);
  const minEdgeWeight = useGraphStore((state) => state.minEdgeWeight);
  const viewMode = useGraphStore((state) => state.viewMode);
  const minimapOpen = useGraphStore((state) => state.minimapOpen);
  const selectNode = useGraphStore((state) => state.selectNode);
  const hoverNode = useGraphStore((state) => state.hoverNode);
  const locale = useLocaleStore((state) => state.locale);
  const bookmarkedNodeIds = useProgressStore((state) => state.bookmarkedNodeIds);
  const nodeStatus = useProgressStore((state) => state.nodeStatus);
  const text = t(locale);

  const positioned = useMemo(() => createLayout3d(nodes), []);
  const points = useMemo(() => projectToMiniMap(positioned, 260, 160), [positioned]);
  const pointMap = useMemo(() => new Map(points.map((point) => [point.id, point])), [points]);
  const nodeMap = useMemo(() => new Map(nodes.map((node) => [node.id, node])), []);

  const visiblePoints = useMemo(() => {
    const bookmarkedSet = new Set(bookmarkedNodeIds);
    return points.filter((point) => {
      const node = nodeMap.get(point.id);
      if (!node) return false;
      if (activeClusters.length > 0 && !activeClusters.includes(point.cluster)) return false;
      if (activeDifficulties.length > 0 && !activeDifficulties.includes(node.difficulty)) return false;
      if (progressFilter === "saved" && !bookmarkedSet.has(point.id)) return false;
      if ((progressFilter === "learning" || progressFilter === "done") && (nodeStatus[point.id] ?? "not-started") !== progressFilter) {
        return false;
      }
      return true;
    });
  }, [activeClusters, activeDifficulties, bookmarkedNodeIds, nodeMap, nodeStatus, points, progressFilter]);

  const visibleIdSet = useMemo(() => new Set(visiblePoints.map((point) => point.id)), [visiblePoints]);
  const pathNodes = useMemo(
    () => (selectedNodeId && viewMode === "path" ? getLearningPath(selectedNodeId) : []),
    [selectedNodeId, viewMode],
  );
  const pathIdSet = useMemo(() => new Set(pathNodes.map((node) => node.id)), [pathNodes]);
  const pathEdgePairs = useMemo(() => {
    const pairs = new Set<string>();
    for (let index = 0; index < pathNodes.length - 1; index += 1) {
      pairs.add(edgePairKey(pathNodes[index].id, pathNodes[index + 1].id));
    }
    return pairs;
  }, [pathNodes]);

  const visibleEdges = useMemo(() => {
    return edges.filter((edge) => {
      const inPath = pathEdgePairs.has(edgePairKey(edge.source, edge.target));
      if (inPath) return true;
      return edge.weight >= minEdgeWeight && visibleIdSet.has(edge.source) && visibleIdSet.has(edge.target);
    });
  }, [minEdgeWeight, pathEdgePairs, visibleIdSet]);

  if (!minimapOpen) {
    return null;
  }

  return (
    <div data-testid="mini-map" className="premium-panel-subtle w-[280px] p-2 shadow-2xl">
      <div className="text-micro mb-2 flex items-center justify-between text-[var(--muted)]">
        <span>{text.map}</span>
        <span>{text.nodes(visiblePoints.length)}</span>
      </div>
      <svg viewBox="0 0 260 160" role="img" aria-label={text.map} className="h-40 w-full rounded-[6px] bg-[rgba(3,6,11,0.82)]">
        {visibleEdges.map((edge) => {
          const source = pointMap.get(edge.source);
          const target = pointMap.get(edge.target);
          if (!source || !target) {
            return null;
          }
          const inPath = pathEdgePairs.has(edgePairKey(edge.source, edge.target));
          const isIncident = selectedNodeId === edge.source || selectedNodeId === edge.target;

          return (
            <line
              key={edge.id}
              x1={source.x}
              y1={source.y}
              x2={target.x}
              y2={target.y}
              stroke={inPath ? "#7dd3fc" : isIncident ? "rgba(226,234,245,0.42)" : "rgba(226,234,245,0.12)"}
              strokeWidth={inPath ? 1.4 : isIncident ? 0.9 : edge.weight > 0.85 ? 0.7 : 0.4}
            />
          );
        })}
        {visiblePoints.map((point) => {
          const rawNode = nodeMap.get(point.id);
          const display = rawNode ? localizedNode(rawNode, locale) : null;
          const label = `${display?.title ?? point.id} · ${localizedCluster(point.cluster, locale)}`;
          const isSelected = point.id === selectedNodeId;
          const isHovered = point.id === hoveredNodeId;
          const active = isSelected || isHovered;
          const inPath = pathIdSet.has(point.id);
          const isDone = (nodeStatus[point.id] ?? "not-started") === "done";

          return (
            <g
              key={point.id}
              role="button"
              tabIndex={0}
              aria-label={label}
              aria-current={isSelected ? "true" : undefined}
              className="cursor-pointer outline-none"
              onClick={() => selectNode(point.id)}
              onMouseEnter={() => hoverNode(point.id)}
              onMouseLeave={() => hoverNode(null)}
              onKeyDown={(event) => {
                if (event.key === "Enter" || event.key === " ") {
                  event.preventDefault();
                  selectNode(point.id);
                }
              }}
            >
              <title>{label}</title>
              <circle cx={point.x} cy={point.y} r={5.5} fill="transparent" />
              {isSelected && (
                <circle
                  cx={point.x}
                  cy={point.y}
                  r={6.2}
                  fill="none"
                  stroke="rgba(139,188,255,0.65)"
                  strokeWidth={0.9}
                />
              )}
              <circle
                cx={point.x}
                cy={point.y}
                r={active ? 3.8 : inPath ? 3.1 : 2.1}
                fill={active ? "#ffffff" : isDone ? "#34d399" : colorForCluster(point.cluster)}
                opacity={active || inPath ? 1 : 0.78}
              />
            </g>
          );
        })}
      </svg>
    </div>
  );
}
