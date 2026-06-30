"use client";

import { Html } from "@react-three/drei";
import type { PositionedNode } from "@/lib/graph/layout3d";
import { localizedNode } from "@/lib/i18n/knowledge";
import { useGraphStore } from "@/stores/graphStore";
import { useLocaleStore } from "@/stores/localeStore";

type NodeLabelLayerProps = {
  nodes: PositionedNode[];
  visibleIds: Set<string>;
  selectedNodeId: string | null;
  hoveredNodeId: string | null;
};

export function NodeLabelLayer({ nodes, visibleIds, selectedNodeId, hoveredNodeId }: NodeLabelLayerProps) {
  const labelDensity = useGraphStore((state) => state.labelDensity);
  const locale = useLocaleStore((state) => state.locale);

  const labeledNodes = nodes.filter((node) => {
    if (!visibleIds.has(node.id)) {
      return false;
    }
    if (node.id === selectedNodeId || node.id === hoveredNodeId) {
      return true;
    }
    if (labelDensity === "dense") {
      return node.difficulty === "core" || node.difficulty === "starter";
    }
    if (labelDensity === "balanced") {
      return node.difficulty === "core";
    }
    return false;
  });

  return (
    <>
      {labeledNodes.map((node) => {
        const displayNode = localizedNode(node, locale);

        return (
          <Html key={node.id} position={[node.x, node.y + 1.8, node.z]} center distanceFactor={18} zIndexRange={[1, 0]}>
            <div
              data-testid={node.id === selectedNodeId ? "selected-node-label" : undefined}
              className="pointer-events-none min-w-max whitespace-nowrap rounded-[8px] border border-[var(--line)] bg-[rgba(3,6,11,0.62)] px-2 py-1 text-center text-[10px] font-medium text-[var(--text)] shadow-2xl backdrop-blur-md"
            >
              {displayNode.title}
            </div>
          </Html>
        );
      })}
    </>
  );
}
