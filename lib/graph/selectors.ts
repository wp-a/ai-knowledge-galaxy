import { edges } from "@/content/ai-knowledge.edges";
import { nodes } from "@/content/ai-knowledge.nodes";
import type { KnowledgeEdge, KnowledgeNode } from "@/lib/graph/schema";

export type NeighborResult = {
  node: KnowledgeNode;
  edge: KnowledgeEdge;
};

export function getNodeById(id: string) {
  return nodes.find((node) => node.id === id);
}

export function getNeighbors(id: string, depth: 1 | 2 = 1): NeighborResult[] {
  const direct = edges
    .filter((edge) => edge.source === id || edge.target === id)
    .map((edge) => ({
      edge,
      node: getNodeById(edge.source === id ? edge.target : edge.source),
    }))
    .filter((item): item is NeighborResult => Boolean(item.node))
    .sort((a, b) => b.edge.weight - a.edge.weight);

  if (depth === 1) {
    return direct;
  }

  const seen = new Set([id, ...direct.map((item) => item.node.id)]);
  const expanded = [...direct];
  for (const item of direct.slice(0, 5)) {
    for (const second of getNeighbors(item.node.id, 1)) {
      if (!seen.has(second.node.id)) {
        seen.add(second.node.id);
        expanded.push(second);
      }
    }
  }
  return expanded;
}

export function getStrongEdges(minWeight: number) {
  return edges.filter((edge) => edge.weight >= minWeight);
}

export function getRecommendedNextNodes(id: string) {
  return getNeighbors(id, 1)
    .filter(({ edge }) => edge.relation === "extends" || edge.relation === "applies" || edge.relation === "tooling")
    .map(({ node }) => node)
    .slice(0, 4);
}

export function getConceptPath(sourceId: string, targetId: string) {
  if (sourceId === targetId) {
    return [getNodeById(sourceId)].filter(Boolean) as KnowledgeNode[];
  }

  const queue: string[][] = [[sourceId]];
  const seen = new Set([sourceId]);

  while (queue.length > 0) {
    const path = queue.shift() ?? [];
    const last = path[path.length - 1];
    for (const neighbor of getNeighbors(last, 1)) {
      if (seen.has(neighbor.node.id)) {
        continue;
      }
      const nextPath = [...path, neighbor.node.id];
      if (neighbor.node.id === targetId) {
        return nextPath.map((nodeId) => getNodeById(nodeId)).filter(Boolean) as KnowledgeNode[];
      }
      seen.add(neighbor.node.id);
      queue.push(nextPath);
    }
  }

  return [];
}

export function getLearningPath(startId: string, targetId = "rag") {
  const exact = getConceptPath(startId, targetId);
  if (exact.length > 0) {
    return exact;
  }
  return [getNodeById(startId), ...getRecommendedNextNodes(startId)].filter(Boolean) as KnowledgeNode[];
}
