import { describe, expect, it } from "vitest";
import { nodes } from "@/content/ai-knowledge.nodes";
import { getDirectionalConnections, getLearningPath } from "@/lib/graph/selectors";
import { ARCHITECTURAL_STAGES, getStageForCluster, LEARNING_TRACKS } from "@/lib/graph/tracks";

describe("architectural stages, career tracks, and directional lineage", () => {
  it("maps every knowledge cluster and all 106 nodes into the 7 architectural stages without orphans", () => {
    const coveredClusters = new Set(ARCHITECTURAL_STAGES.flatMap((stage) => stage.clusters));
    const allNodeClusters = new Set(nodes.map((node) => node.cluster));

    for (const cluster of allNodeClusters) {
      expect(coveredClusters.has(cluster), `Cluster ${cluster} should belong to an architectural stage`).toBe(true);
      expect(getStageForCluster(cluster).clusters).toContain(cluster);
    }

    const totalAssigned = ARCHITECTURAL_STAGES.reduce(
      (sum, stage) => sum + nodes.filter((node) => stage.clusters.includes(node.cluster)).length,
      0,
    );
    expect(totalAssigned).toBe(nodes.length);
  });

  it("validates that every career learning track references existing knowledge node ids", () => {
    const validIds = new Set(nodes.map((node) => node.id));

    for (const track of LEARNING_TRACKS) {
      if (track.id === "all") continue;
      const trackNodeIds = track.phases.flatMap((phase) => phase.nodeIds);
      expect(trackNodeIds.length).toBeGreaterThanOrEqual(12);
      for (const id of trackNodeIds) {
        expect(validIds.has(id), `Track ${track.id} references unknown node ${id}`).toBe(true);
      }
    }
  });

  it("separates upstream prerequisites from downstream extensions for core concepts", () => {
    const ragConnections = getDirectionalConnections("rag");

    expect(ragConnections.upstream.map((item) => item.node.id)).toContain("retrieval");
    expect(ragConnections.downstream.map((item) => item.node.id)).toContain("rag-evaluation");
  });

  it("builds a multi-step learning path for RAG", () => {
    const ragPath = getLearningPath("rag");

    expect(ragPath.length).toBeGreaterThanOrEqual(3);
    expect(ragPath.map((node) => node.id)).toContain("rag");
  });
});
