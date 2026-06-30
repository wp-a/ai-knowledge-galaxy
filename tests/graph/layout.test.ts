import { describe, expect, it } from "vitest";
import { nodes } from "@/content/ai-knowledge.nodes";
import { createLayout3d } from "@/lib/graph/layout3d";
import { projectToMiniMap } from "@/lib/graph/projection2d";

describe("3d layout", () => {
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
});
