import type { KnowledgeNode } from "@/lib/graph/schema";

export type PositionedNode = KnowledgeNode & {
  x: number;
  y: number;
  z: number;
};

const difficultyZ = {
  starter: -18,
  core: 0,
  advanced: 18,
  frontier: 34,
};

function hash(value: string) {
  let result = 0;
  for (let index = 0; index < value.length; index += 1) {
    result = (result * 31 + value.charCodeAt(index)) >>> 0;
  }
  return result;
}

export function createLayout3d(nodes: KnowledgeNode[]): PositionedNode[] {
  const clusters = Array.from(new Set(nodes.map((node) => node.cluster))).sort();
  const clusterAngle = new Map(clusters.map((cluster, index) => [cluster, (index / clusters.length) * Math.PI * 2]));
  const clusterCounts = new Map<string, number>();

  return nodes.map((node) => {
    if (typeof node.x === "number" && typeof node.y === "number" && typeof node.z === "number") {
      return node as PositionedNode;
    }

    const count = clusterCounts.get(node.cluster) ?? 0;
    clusterCounts.set(node.cluster, count + 1);
    const angle = clusterAngle.get(node.cluster) ?? 0;
    const local = count * 1.61803398875 + (hash(node.id) % 100) / 100;
    const radius = 34 + (hash(node.cluster) % 9);
    const localRadius = 5 + (count % 5) * 1.75;

    return {
      ...node,
      x: Math.cos(angle) * radius + Math.cos(local * Math.PI * 2) * localRadius,
      y: Math.sin(angle) * radius + Math.sin(local * Math.PI * 2) * localRadius,
      z: difficultyZ[node.difficulty] + ((hash(node.id) % 13) - 6) * 0.9,
    };
  });
}
