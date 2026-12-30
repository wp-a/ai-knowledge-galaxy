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

const clusterOrbitOrder = [
  "AI Foundations",
  "Math for ML",
  "Python and PyTorch",
  "Deep Learning",
  "Transformer and LLM Basics",
  "Prompt Engineering",
  "Embeddings and Vector Search",
  "RAG",
  "AI Agents",
  "Evaluation",
  "Safety and Security",
  "Fine-tuning and Alignment",
  "Reinforcement Learning",
  "LLM Inference and Serving",
  "MLOps and AI Systems",
  "Multimodal AI",
  "Research Reading",
];

const layoutCache = new WeakMap<KnowledgeNode[], PositionedNode[]>();

function hash(value: string) {
  let result = 0;
  for (let index = 0; index < value.length; index += 1) {
    result = (result * 31 + value.charCodeAt(index)) >>> 0;
  }
  return result;
}

export function createLayout3d(nodes: KnowledgeNode[]): PositionedNode[] {
  const cached = layoutCache.get(nodes);
  if (cached) {
    return cached;
  }

  const orderIndex = new Map(clusterOrbitOrder.map((name, index) => [name, index]));
  const clusters = Array.from(new Set(nodes.map((node) => node.cluster))).sort((left, right) => {
    const leftOrder = orderIndex.get(left);
    const rightOrder = orderIndex.get(right);
    if (leftOrder !== undefined && rightOrder !== undefined) {
      return leftOrder - rightOrder;
    }
    if (leftOrder !== undefined) return -1;
    if (rightOrder !== undefined) return 1;
    return left.localeCompare(right);
  });

  const ragIndex = Math.max(0, clusters.indexOf("RAG"));
  const targetRagAngle = 4.45;
  const angleOffset = targetRagAngle - (ragIndex / Math.max(1, clusters.length)) * Math.PI * 2;
  const clusterAngle = new Map(
    clusters.map((cluster, index) => [cluster, (index / Math.max(1, clusters.length)) * Math.PI * 2 + angleOffset]),
  );
  const clusterTotals = new Map<string, number>();
  for (const node of nodes) {
    clusterTotals.set(node.cluster, (clusterTotals.get(node.cluster) ?? 0) + 1);
  }

  const clusterCounts = new Map<string, number>();
  const pinnedIds = new Set<string>();

  const positioned = nodes.map((node) => {
    if (typeof node.x === "number" && typeof node.y === "number" && typeof node.z === "number") {
      pinnedIds.add(node.id);
      return { ...node, x: node.x, y: node.y, z: node.z };
    }

    const count = clusterCounts.get(node.cluster) ?? 0;
    const total = clusterTotals.get(node.cluster) ?? 1;
    clusterCounts.set(node.cluster, count + 1);

    const angle = clusterAngle.get(node.cluster) ?? 0;
    const goldenAngle = count * 2.399963229728653 + ((hash(node.id) % 100) / 100) * 0.35;
    const ringBand = (hash(node.cluster) % 3) * 4.5;
    const radius = 33 + ringBand;
    const spreadScale = Math.sqrt((count + 0.6) / Math.max(1, total));
    const localRadius = 4.2 + spreadScale * (5.5 + Math.min(total, 14) * 0.42);

    return {
      ...node,
      x: Math.cos(angle) * radius + Math.cos(goldenAngle) * localRadius,
      y: Math.sin(angle) * radius + Math.sin(goldenAngle) * localRadius,
      z: difficultyZ[node.difficulty] + ((hash(node.id) % 13) - 6) * 0.95,
    };
  });

  // Deterministic minimum-distance relaxation so nearby labels and spheres never stack
  const minDistance = 4.6;
  for (let step = 0; step < 6; step += 1) {
    for (let i = 0; i < positioned.length; i += 1) {
      for (let j = i + 1; j < positioned.length; j += 1) {
        const a = positioned[i];
        const b = positioned[j];
        const dx = b.x - a.x;
        const dy = b.y - a.y;
        const dz = (b.z - a.z) * 0.7;
        const distSq = dx * dx + dy * dy + dz * dz;
        if (distSq > 0.0001 && distSq < minDistance * minDistance) {
          const dist = Math.sqrt(distSq);
          const push = ((minDistance - dist) / dist) * 0.5;
          if (!pinnedIds.has(a.id)) {
            a.x -= dx * push;
            a.y -= dy * push;
          }
          if (!pinnedIds.has(b.id)) {
            b.x += dx * push;
            b.y += dy * push;
          }
        }
      }
    }
  }

  layoutCache.set(nodes, positioned);
  return positioned;
}
