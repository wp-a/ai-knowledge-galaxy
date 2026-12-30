"use client";

import { Line } from "@react-three/drei";
import { useEffect, useMemo } from "react";
import * as THREE from "three";
import type { PositionedNode } from "@/lib/graph/layout3d";
import type { KnowledgeEdge } from "@/lib/graph/schema";

type EdgeFieldProps = {
  nodes: PositionedNode[];
  edges: KnowledgeEdge[];
  visibleIds: Set<string>;
  selectedNodeId: string | null;
  hoveredNodeId: string | null;
  minEdgeWeight: number;
  pathIds: Set<string>;
  orderedPathIds?: string[];
};

function edgePairKey(a: string, b: string) {
  return a < b ? `${a}::${b}` : `${b}::${a}`;
}

export function EdgeField({
  nodes,
  edges,
  visibleIds,
  selectedNodeId,
  hoveredNodeId,
  minEdgeWeight,
  pathIds,
  orderedPathIds = [],
}: EdgeFieldProps) {
  const byId = useMemo(() => new Map(nodes.map((node) => [node.id, node])), [nodes]);

  const consecutivePathPairs = useMemo(() => {
    const pairs = new Set<string>();
    for (let index = 0; index < orderedPathIds.length - 1; index += 1) {
      pairs.add(edgePairKey(orderedPathIds[index], orderedPathIds[index + 1]));
    }
    return pairs;
  }, [orderedPathIds]);

  const { ambientGeometry, highlightedEdges } = useMemo(() => {
    const ambientPositions: number[] = [];
    const highlighted: Array<{
      id: string;
      points: [[number, number, number], [number, number, number]];
      color: string;
      opacity: number;
      lineWidth: number;
    }> = [];

    for (const edge of edges) {
      const source = byId.get(edge.source);
      const target = byId.get(edge.target);
      if (!source || !target) {
        continue;
      }

      const endpointsVisible = visibleIds.has(edge.source) && visibleIds.has(edge.target);
      const isDirectPathStep = consecutivePathPairs.has(edgePairKey(edge.source, edge.target));
      const inPath = isDirectPathStep || (consecutivePathPairs.size === 0 && pathIds.has(edge.source) && pathIds.has(edge.target));

      if (!endpointsVisible && !inPath) {
        continue;
      }

      const previewed = Boolean(
        selectedNodeId &&
          hoveredNodeId &&
          ((edge.source === selectedNodeId && edge.target === hoveredNodeId) ||
            (edge.target === selectedNodeId && edge.source === hoveredNodeId)),
      );
      const selected = selectedNodeId === edge.source || selectedNodeId === edge.target;

      if (previewed || inPath || (selected && edge.weight >= Math.min(minEdgeWeight, 0.56))) {
        highlighted.push({
          id: edge.id,
          points: [
            [source.x, source.y, source.z],
            [target.x, target.y, target.z],
          ],
          color: previewed ? "#b8d7ff" : inPath ? "#7dd3fc" : "#edf3fb",
          opacity: previewed ? 0.94 : inPath ? 0.84 : 0.48,
          lineWidth: previewed ? 1.45 : inPath ? 1.35 : 0.78,
        });
        continue;
      }

      if (edge.weight >= minEdgeWeight) {
        ambientPositions.push(source.x, source.y, source.z, target.x, target.y, target.z);
      }
    }

    const geometry = new THREE.BufferGeometry();
    geometry.setAttribute("position", new THREE.Float32BufferAttribute(ambientPositions, 3));

    return {
      ambientGeometry: geometry,
      highlightedEdges: highlighted,
    };
  }, [byId, consecutivePathPairs, edges, hoveredNodeId, minEdgeWeight, pathIds, selectedNodeId, visibleIds]);

  useEffect(() => {
    return () => {
      ambientGeometry.dispose();
    };
  }, [ambientGeometry]);

  return (
    <group>
      <lineSegments geometry={ambientGeometry}>
        <lineBasicMaterial color="#2c476e" transparent opacity={0.14} depthWrite={false} />
      </lineSegments>
      {highlightedEdges.map((edge) => (
        <Line
          key={edge.id}
          points={edge.points}
          color={edge.color}
          transparent
          opacity={edge.opacity}
          lineWidth={edge.lineWidth}
        />
      ))}
    </group>
  );
}
