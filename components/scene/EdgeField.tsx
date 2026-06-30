"use client";

import * as THREE from "three";
import { Line } from "@react-three/drei";
import type { PositionedNode } from "@/lib/graph/layout3d";
import type { KnowledgeEdge } from "@/lib/graph/schema";

type EdgeFieldProps = {
  nodes: PositionedNode[];
  edges: KnowledgeEdge[];
  selectedNodeId: string | null;
  minEdgeWeight: number;
  pathIds: Set<string>;
};

export function EdgeField({ nodes, edges, selectedNodeId, minEdgeWeight, pathIds }: EdgeFieldProps) {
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
          const inPath = pathIds.has(edge.source) && pathIds.has(edge.target);
          const points = [
            new THREE.Vector3(source.x, source.y, source.z),
            new THREE.Vector3(target.x, target.y, target.z),
          ];

          return (
            <Line
              key={edge.id}
              points={points}
              color={inPath ? "#71c8ff" : selected ? "#dbe9ff" : "#2d4368"}
              transparent
              opacity={inPath ? 0.78 : selected ? 0.5 : 0.12}
              lineWidth={inPath ? 1.18 : selected ? 0.82 : 0.3}
            />
          );
        })}
    </group>
  );
}
