"use client";

import { Html } from "@react-three/drei";
import type { PositionedNode } from "@/lib/graph/layout3d";
import { localizedNode } from "@/lib/i18n/knowledge";
import { useGraphStore } from "@/stores/graphStore";
import { useLocaleStore } from "@/stores/localeStore";

type NodeLabelLayerProps = {
  nodes: PositionedNode[];
  visibleIds: Set<string>;
  pathIds: Set<string>;
  selectedNodeId: string | null;
  hoveredNodeId: string | null;
};

export function NodeLabelLayer({ nodes, visibleIds, pathIds, selectedNodeId, hoveredNodeId }: NodeLabelLayerProps) {
  const labelDensity = useGraphStore((state) => state.labelDensity);
  const locale = useLocaleStore((state) => state.locale);
  const showPathLabels = pathIds.size > 1;

  const labeledNodes = nodes.filter((node) => {
    const inPath = showPathLabels && pathIds.has(node.id);
    if (!visibleIds.has(node.id) && !inPath) {
      return false;
    }
    if (node.id === selectedNodeId || node.id === hoveredNodeId || inPath) {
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
        const isPrimary = node.id === selectedNodeId || node.id === hoveredNodeId;
        const isPathStep = showPathLabels && pathIds.has(node.id);

        return (
          <Html key={node.id} position={[node.x, node.y + 1.8, node.z]} center distanceFactor={18} zIndexRange={[1, 0]}>
            <div
              data-testid={node.id === selectedNodeId ? "selected-node-label" : undefined}
              className={`pointer-events-none min-w-max whitespace-nowrap rounded-[6px] border px-2 py-1 text-center text-[10px] font-medium backdrop-blur-md ${
                isPrimary
                  ? "border-[rgba(139,188,255,0.38)] bg-[rgba(5,10,19,0.92)] text-[var(--text)] shadow-[0_8px_28px_rgba(0,0,0,0.34)]"
                  : isPathStep
                    ? "border-[rgba(125,211,252,0.34)] bg-[rgba(6,15,28,0.88)] text-[#e0f2fe]"
                    : "border-[rgba(148,177,214,0.1)] bg-[rgba(3,6,11,0.56)] text-[var(--muted)]"
              }`}
            >
              {displayNode.title}
            </div>
          </Html>
        );
      })}
    </>
  );
}
