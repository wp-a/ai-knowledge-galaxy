import { describe, expect, it } from "vitest";
import { nodes } from "@/content/ai-knowledge.nodes";
import { createLayout3d } from "@/lib/graph/layout3d";
import { projectToMiniMap } from "@/lib/graph/projection2d";
import { getLearningPath } from "@/lib/graph/selectors";
import { colorForCluster } from "@/lib/scene/colors";

describe("3d layout, palette, and paths", () => {
  it("creates stable 3d coordinates for every node", () => {
    const first = createLayout3d(nodes);
    const second = createLayout3d(nodes);

    expect(first).toHaveLength(nodes.length);
    expect(first[0]).toEqual(second[0]);
    expect(first.every((node) => Number.isFinite(node.x) && Number.isFinite(node.y) && Number.isFinite(node.z))).toBe(true);
  });

  it("projects coordinates into minimap bounds", () => {
    const projected = projectToMiniMap(createLayout3d(nodes), 240, 160);

    expect(projected).toHaveLength(nodes.length);
    expect(projected.every((point) => point.x >= 0 && point.x <= 240 && point.y >= 0 && point.y <= 160)).toBe(true);
  });

  it("assigns distinct colors across all 17 clusters", () => {
    const clusters = Array.from(new Set(nodes.map((node) => node.cluster)));
    const colors = new Set(clusters.map((cluster) => colorForCluster(cluster)));

    expect(colors.size).toBe(clusters.length);
  });

  it("builds a multi-step learning path even for the default RAG node", () => {
    const ragPath = getLearningPath("rag");

    expect(ragPath.length).toBeGreaterThanOrEqual(3);
    expect(ragPath.map((node) => node.id)).toContain("rag");
  });
});
