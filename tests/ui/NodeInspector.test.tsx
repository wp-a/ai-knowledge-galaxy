import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { beforeEach, describe, expect, it } from "vitest";
import { CommandPalette } from "@/components/search/CommandPalette";
import { nodes } from "@/content/ai-knowledge.nodes";
import { ClusterRail } from "@/components/filters/ClusterRail";
import { NodeInspector } from "@/components/inspector/NodeInspector";
import { ImmersiveBrief } from "@/components/inspector/ImmersiveBrief";
import { useGraphStore } from "@/stores/graphStore";
import { useLocaleStore } from "@/stores/localeStore";

describe("NodeInspector", () => {
  beforeEach(() => {
    useGraphStore.setState({
      activeClusters: [],
      focusedCluster: null,
      highlightedResourceId: null,
      searchQuery: "",
      selectedNodeId: "rag",
    });
    useLocaleStore.setState({ locale: "en" });
  });

  it("renders selected node learning resources", () => {
    render(<NodeInspector node={nodes.find((node) => node.id === "rag") ?? null} neighbors={[]} />);

    expect(screen.getByRole("heading", { name: "RAG" })).toBeInTheDocument();
    expect(screen.getAllByRole("link").length).toBeGreaterThan(0);
    expect(screen.queryByText(/quality/i)).not.toBeInTheDocument();
    expect(screen.queryByText(/tier/i)).not.toBeInTheDocument();
    expect(screen.queryByText(/reviewed/i)).not.toBeInTheDocument();
    expect(screen.getAllByRole("link", { name: "Report" }).length).toBeGreaterThanOrEqual(3);
    expect(screen.getAllByRole("link", { name: "Report" })[0]).toHaveAttribute(
      "href",
      expect.stringContaining("github.com/wp-a/ai-knowledge-galaxy/issues/new"),
    );
    expect(screen.queryByRole("heading", { name: "Practice" })).not.toBeInTheDocument();
  });

  it("switches between overview, featured reading, and learning path", async () => {
    const user = userEvent.setup();
    const opd = nodes.find((node) => node.id === "on-policy-distillation") ?? null;

    render(<NodeInspector node={opd} neighbors={[]} />);

    expect(screen.getByRole("tab", { name: "Overview" })).toHaveAttribute("aria-selected", "true");
    expect(screen.getByRole("tab", { name: "Featured reading" })).toHaveAttribute("aria-selected", "false");
    expect(screen.getByRole("tab", { name: "Learning path" })).toHaveAttribute("aria-selected", "false");

    await user.click(screen.getByRole("tab", { name: "Featured reading" }));

    expect(screen.getByRole("tab", { name: "Featured reading" })).toHaveAttribute("aria-selected", "true");
    expect(
      screen.getByRole("link", { name: "SFT, RL, and On-Policy Distillation Through a Distributional Lens" }),
    ).toHaveAttribute("href", "https://nrehiew.github.io/blog/sft_rl_opd/");

    await user.click(screen.getByRole("tab", { name: "Learning path" }));

    expect(screen.getByRole("tab", { name: "Learning path" })).toHaveAttribute("aria-selected", "true");
  });

  it("shows a compact identity strip and a spatial next-step action", async () => {
    const user = userEvent.setup();
    const opd = nodes.find((node) => node.id === "on-policy-distillation") ?? null;

    render(<NodeInspector node={opd} neighbors={[{ node: nodes.find((item) => item.id === "reinforcement-learning")!, edge: { id: "edge-rl-opd", source: "reinforcement-learning", target: "on-policy-distillation", relation: "contrasts" } as never }]} />);

    expect(screen.getByTestId("observatory-identity-strip")).toBeInTheDocument();
    expect(screen.getByText("1 featured reading")).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Explore next" })).toBeInTheDocument();
    expect(screen.getByRole("tabpanel")).toHaveAttribute("data-direction", "idle");

    await user.click(screen.getByRole("tab", { name: "Featured reading" }));

    expect(screen.getByRole("tabpanel")).toHaveAttribute("data-direction", "forward");
  });

  it("uses relation controls as direct spatial navigation", async () => {
    const user = userEvent.setup();
    const opd = nodes.find((node) => node.id === "on-policy-distillation") ?? null;
    const rl = nodes.find((node) => node.id === "reinforcement-learning")!;

    render(<NodeInspector node={opd} neighbors={[{ node: rl, edge: { id: "edge-rl-opd", source: "reinforcement-learning", target: "on-policy-distillation", relation: "contrasts" } as never }]} />);

    await user.click(screen.getByRole("tab", { name: "Learning path" }));
    const relation = screen.getByRole("button", { name: /Reinforcement Learning/i });

    await user.hover(relation);
    expect(useGraphStore.getState().hoveredNodeId).toBe("reinforcement-learning");

    await user.unhover(relation);
    expect(useGraphStore.getState().hoveredNodeId).toBeNull();

    await user.click(relation);

    expect(useGraphStore.getState().selectedNodeId).toBe("reinforcement-learning");
  });

  it("keeps immersive reading details collapsed until the reader asks for them", async () => {
    const user = userEvent.setup();
    const rag = nodes.find((node) => node.id === "rag") ?? null;

    render(<ImmersiveBrief node={rag} neighbors={[]} />);

    expect(screen.getByTestId("immersive-brief")).toHaveAttribute("data-expanded", "false");
    expect(screen.queryByRole("tab", { name: "Overview" })).not.toBeInTheDocument();

    await user.click(screen.getByRole("button", { name: "Open learning details" }));

    expect(screen.getByTestId("immersive-brief")).toHaveAttribute("data-expanded", "true");
    expect(screen.getByRole("tab", { name: "Overview" })).toBeInTheDocument();
  });

  it("returns from a focused cluster to the full galaxy", async () => {
    const user = userEvent.setup();
    render(<ClusterRail />);

    await user.click(screen.getByRole("button", { name: /Python and PyTorch/i }));

    expect(useGraphStore.getState().focusedCluster).toBe("Python and PyTorch");
    expect(useGraphStore.getState().activeClusters).toEqual(["Python and PyTorch"]);
    expect(screen.getByRole("button", { name: /Python and PyTorch/i })).toHaveAttribute("aria-pressed", "true");

    await user.click(screen.getByRole("button", { name: /All clusters/i }));

    expect(useGraphStore.getState().focusedCluster).toBeNull();
    expect(useGraphStore.getState().activeClusters).toEqual([]);
    expect(useGraphStore.getState().selectedNodeId).toBeNull();
  });

  it("labels search result buttons by result title", async () => {
    const user = userEvent.setup();
    render(<CommandPalette />);

    await user.type(screen.getByPlaceholderText("Search concepts, tools, courses"), "rag");

    expect(screen.getByRole("button", { name: "RAG" })).toBeInTheDocument();
  });

  it("uses Chinese search copy when locale is Chinese", () => {
    useLocaleStore.setState({ locale: "zh" });

    render(<CommandPalette />);

    expect(screen.getByPlaceholderText("搜索概念、工具、课程")).toBeInTheDocument();
  });
});
