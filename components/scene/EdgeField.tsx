"use client";

import * as THREE from "three";
import { Line } from "@react-three/drei";
import type { PositionedNode } from "@/lib/graph/layout3d";
import type { KnowledgeEdge } from "@/lib/graph/schema";

type EdgeFieldProps = {
  nodes: PositionedNode[];
  edges: KnowledgeEdge[];
  selectedNodeId: string | null;
  hoveredNodeId: string | null;
  minEdgeWeight: number;
  pathIds: Set<string>;
};

export function EdgeField({ nodes, edges, selectedNodeId, hoveredNodeId, minEdgeWeight, pathIds }: EdgeFieldProps) {
  const byId = new Map(nodes.map((node) => [node.id, node]));

  return (
    <group>
      {edges
        .filter((edge) => edge.weight >= minEdgeWeight || pathIds.has(edge.source) || pathIds.has(edge.target))
        .map((edge) => {
          const source = byId.get(edge.source);
          const target = byId.get(edge.target);
          if (!source || !target) {
            return null;
          }
          const selected = selectedNodeId === edge.source || selectedNodeId === edge.target;
          const previewed = Boolean(
            selectedNodeId
            && hoveredNodeId
            && ((edge.source === selectedNodeId && edge.target === hoveredNodeId)
              || (edge.target === selectedNodeId && edge.source === hoveredNodeId)),
          );
          const inPath = pathIds.has(edge.source) && pathIds.has(edge.target);
          const points = [
            new THREE.Vector3(source.x, source.y, source.z),
            new THREE.Vector3(target.x, target.y, target.z),
          ];

          return (
            <Line
              key={edge.id}
              points={points}
              color={previewed ? "#b8d7ff" : inPath ? "#9ec6ff" : selected ? "#edf3fb" : "#273e61"}
              transparent
              opacity={previewed ? 0.92 : inPath ? 0.68 : selected ? 0.5 : 0.045}
              lineWidth={previewed ? 1.3 : inPath ? 1.02 : selected ? 0.74 : 0.18}
            />
          );
        })}
    </group>
  );
}
