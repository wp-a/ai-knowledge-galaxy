import type { PositionedNode } from "@/lib/graph/layout3d";

export type MiniMapPoint = {
  id: string;
  x: number;
  y: number;
  cluster: string;
};

export function projectToMiniMap(nodes: PositionedNode[], width: number, height: number): MiniMapPoint[] {
  const minX = Math.min(...nodes.map((node) => node.x));
  const maxX = Math.max(...nodes.map((node) => node.x));
  const minY = Math.min(...nodes.map((node) => node.y));
  const maxY = Math.max(...nodes.map((node) => node.y));
  const spanX = Math.max(1, maxX - minX);
  const spanY = Math.max(1, maxY - minY);
  const padding = 12;

  return nodes.map((node) => ({
    id: node.id,
    cluster: node.cluster,
    x: padding + ((node.x - minX) / spanX) * (width - padding * 2),
    y: padding + ((node.y - minY) / spanY) * (height - padding * 2),
  }));
}
