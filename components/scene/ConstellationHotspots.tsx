"use client";

import { Html } from "@react-three/drei";
import { Sparkle } from "lucide-react";
import { Vector3 } from "three";
import type { Camera, Object3D } from "three";
import type { PositionedNode } from "@/lib/graph/layout3d";
import { localizedNode } from "@/lib/i18n/knowledge";
import { colorForCluster } from "@/lib/scene/colors";
import { useGraphStore } from "@/stores/graphStore";
import { useLocaleStore } from "@/stores/localeStore";

const hotspotIds = ["machine-learning", "rag", "research-to-product"];
const hotspotOffsets: Record<string, [number, number, number]> = {
  "machine-learning": [-6.5, -2.5, 4],
  rag: [8, 4.2, 2],
  "research-to-product": [-18, 2, 3],
};
const projectedHotspot = new Vector3();
const cockpitSafeTop = 80;
const cockpitSafeBottom = 150;
const cockpitSafeSide = 150;

function calculateHotspotPosition(object: Object3D, camera: Camera, size: { width: number; height: number }) {
  projectedHotspot.setFromMatrixPosition(object.matrixWorld).project(camera);

  const halfWidth = size.width / 2;
  const halfHeight = size.height / 2;
  const x = projectedHotspot.x * halfWidth + halfWidth;
  const y = -projectedHotspot.y * halfHeight + halfHeight;

  return [
    Math.min(Math.max(x, cockpitSafeSide), size.width - cockpitSafeSide),
    Math.min(Math.max(y, cockpitSafeTop), Math.max(cockpitSafeTop, size.height - cockpitSafeBottom)),
  ];
}

type ConstellationHotspotsProps = {
  nodes: PositionedNode[];
  visibleIds: Set<string>;
  enabled: boolean;
};

export function ConstellationHotspots({ nodes, visibleIds, enabled }: ConstellationHotspotsProps) {
  const selectNode = useGraphStore((state) => state.selectNode);
  const selectedNodeId = useGraphStore((state) => state.selectedNodeId);
  const locale = useLocaleStore((state) => state.locale);

  if (!enabled) {
    return null;
  }

  return (
    <>
      {hotspotIds.map((id, index) => {
        const node = nodes.find((item) => item.id === id);

        if (!node || !visibleIds.has(node.id)) {
          return null;
        }

        const displayNode = localizedNode(node, locale);
        const active = node.id === selectedNodeId;
        const color = colorForCluster(node.cluster);
        const offset = hotspotOffsets[node.id] ?? [index % 2 === 0 ? 4.6 : -4.2, 5.2, 2];

        return (
          <Html
            key={node.id}
            position={[node.x + offset[0], node.y + offset[1], node.z + offset[2]]}
            calculatePosition={calculateHotspotPosition}
            distanceFactor={30}
            zIndexRange={[2, 0]}
          >
            <button
              type="button"
              data-testid="constellation-hotspot"
              aria-label={displayNode.title}
              className="group pointer-events-auto flex -translate-x-1/2 translate-y-0 flex-col items-center gap-2 text-center text-[var(--text)] transition duration-300 hover:-translate-y-1"
              onClick={() => selectNode(node.id)}
            >
              <span className="text-micro text-[rgba(205,226,255,0.72)]">{displayNode.cluster}</span>
              <span
                className="w-max max-w-[260px] whitespace-normal text-[22px] font-semibold uppercase leading-none tracking-[0.06em] drop-shadow-[0_0_18px_rgba(58,147,255,0.72)]"
                style={{ color: active ? "#ffffff" : "rgba(240,248,255,0.88)" }}
              >
                {displayNode.title}
              </span>
              <span
                className="grid h-10 w-10 place-items-center rounded-full border bg-black/25 shadow-[0_0_28px_rgba(69,156,255,0.44)] backdrop-blur-md transition duration-300 group-hover:scale-110"
                style={{ borderColor: active ? "#ffffff" : color, color }}
              >
                <Sparkle className="h-4 w-4" />
              </span>
            </button>
          </Html>
        );
      })}
    </>
  );
}
