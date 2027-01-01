import { edges } from "@/content/ai-knowledge.edges";
import { nodes } from "@/content/ai-knowledge.nodes";
import type { KnowledgeEdge, KnowledgeNode } from "@/lib/graph/schema";

export type NeighborResult = {
  node: KnowledgeNode;
  edge: KnowledgeEdge;
};

const nodeById = new Map<string, KnowledgeNode>(nodes.map((node) => [node.id, node]));
const directNeighborsById = new Map<string, NeighborResult[]>();

for (const edge of edges) {
  const sourceNode = nodeById.get(edge.source);
  const targetNode = nodeById.get(edge.target);
  if (!sourceNode || !targetNode) {
    continue;
  }

  const sourceList = directNeighborsById.get(edge.source) ?? [];
  sourceList.push({ edge, node: targetNode });
  directNeighborsById.set(edge.source, sourceList);

  const targetList = directNeighborsById.get(edge.target) ?? [];
  targetList.push({ edge, node: sourceNode });
  directNeighborsById.set(edge.target, targetList);
}

for (const list of directNeighborsById.values()) {
  list.sort((a, b) => b.edge.weight - a.edge.weight);
}

export function getNodeById(id: string) {
  return nodeById.get(id);
}

export function getNeighbors(id: string, depth: 1 | 2 = 1): NeighborResult[] {
  const direct = directNeighborsById.get(id) ?? [];

  if (depth === 1) {
    return direct;
  }

  const seen = new Set([id, ...direct.map((item) => item.node.id)]);
  const expanded = [...direct];
  for (const item of direct.slice(0, 5)) {
    for (const second of directNeighborsById.get(item.node.id) ?? []) {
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
    .filter(({ edge }) => edge.relation === "extends" || edge.relation === "applies" || edge.relation === "tooling" || edge.relation === "evaluates")
    .map(({ node }) => node)
    .slice(0, 4);
}

export function getConceptPath(sourceId: string, targetId: string) {
  if (sourceId === targetId) {
    const single = getNodeById(sourceId);
    return single ? [single] : [];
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

const difficultyRank: Record<KnowledgeNode["difficulty"], number> = {
  starter: 0,
  core: 1,
  advanced: 2,
  frontier: 3,
};

export function getLearningPath(startId: string, targetId?: string) {
  if (targetId && targetId !== startId) {
    const exact = getConceptPath(startId, targetId);
    if (exact.length > 1) {
      return exact;
    }
  }

  const center = getNodeById(startId);
  if (!center) {
    return [];
  }

  const visited = new Set<string>([startId]);

  // Walk up to 2 upstream prerequisite/foundational steps
  const upstream: KnowledgeNode[] = [];
  let cursor = center;
  for (let step = 0; step < 2; step += 1) {
    const candidates = (directNeighborsById.get(cursor.id) ?? []).filter(({ node, edge }) => {
      if (visited.has(node.id)) return false;
      if (edge.relation === "prerequisite" && edge.target === cursor.id) return true;
      if ((edge.relation === "extends" || edge.relation === "applies") && edge.target === cursor.id) return true;
      return difficultyRank[node.difficulty] < difficultyRank[cursor.difficulty] && edge.weight >= 0.72;
    });
    const best = candidates[0]?.node;
    if (!best) break;
    visited.add(best.id);
    upstream.unshift(best);
    cursor = best;
  }

  // Walk up to 3 downstream extension/application/evaluation steps
  const downstream: KnowledgeNode[] = [];
  cursor = center;
  for (let step = 0; step < 3; step += 1) {
    const candidates = (directNeighborsById.get(cursor.id) ?? []).filter(({ node, edge }) => {
      if (visited.has(node.id)) return false;
      if (
        (edge.relation === "prerequisite" || edge.relation === "extends" || edge.relation === "applies" || edge.relation === "tooling" || edge.relation === "evaluates") &&
        edge.source === cursor.id
      ) {
        return true;
      }
      return difficultyRank[node.difficulty] >= difficultyRank[cursor.difficulty] && edge.weight >= 0.7;
    });
    const best = candidates[0]?.node;
    if (!best) break;
    visited.add(best.id);
    downstream.push(best);
    cursor = best;
  }

  const combined = [...upstream, center, ...downstream];
  if (combined.length > 1) {
    return combined;
  }

  return [center, ...getRecommendedNextNodes(startId).filter((node) => !visited.has(node.id))];
}

export type DirectionalRole = "upstream" | "downstream" | "peer";

export type DirectionalConnection = {
  node: KnowledgeNode;
  edge: KnowledgeEdge;
  role: DirectionalRole;
};

export function getDirectionalConnections(nodeId: string) {
  const center = getNodeById(nodeId);
  const direct = getNeighbors(nodeId, 1);
  const upstream: DirectionalConnection[] = [];
  const downstream: DirectionalConnection[] = [];
  const peers: DirectionalConnection[] = [];

  for (const { node, edge } of direct) {
    if (edge.relation === "contrasts" || edge.relation === "similar") {
      peers.push({ node, edge, role: "peer" });
      continue;
    }

    const isExplicitPrereq = center?.prerequisites.includes(node.id) ?? false;
    const isIncoming =
      isExplicitPrereq ||
      (edge.target === nodeId && (edge.relation === "prerequisite" || edge.relation === "applies" || edge.relation === "tooling")) ||
      (edge.source === nodeId && edge.relation === "prerequisite" && difficultyRank[node.difficulty] < difficultyRank[center?.difficulty ?? "core"]);

    if (isIncoming) {
      upstream.push({ node, edge, role: "upstream" });
    } else {
      downstream.push({ node, edge, role: "downstream" });
    }
  }

  return { upstream, downstream, peers };
}
