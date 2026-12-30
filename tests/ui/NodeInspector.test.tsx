import { fireEvent, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { beforeEach, describe, expect, it } from "vitest";
import { ClusterRail } from "@/components/filters/ClusterRail";
import { ImmersiveBrief } from "@/components/inspector/ImmersiveBrief";
import { NodeInspector } from "@/components/inspector/NodeInspector";
import { MiniMap2D } from "@/components/minimap/MiniMap2D";
import { CommandPalette } from "@/components/search/CommandPalette";
import { UrlStateSync } from "@/components/system/UrlStateSync";
import { nodes } from "@/content/ai-knowledge.nodes";
import { useGraphStore } from "@/stores/graphStore";
import { useLocaleStore } from "@/stores/localeStore";
import { useProgressStore } from "@/stores/progressStore";

describe("NodeInspector and Observatory UI", () => {
  beforeEach(() => {
    useGraphStore.setState({
      activeClusters: [],
      activeDifficulties: [],
      progressFilter: "all",
      focusedCluster: null,
      highlightedResourceId: null,
      minimapOpen: false,
      searchQuery: "",
      selectedNodeId: "rag",
    });
    useLocaleStore.setState({ locale: "en" });
    useProgressStore.setState({
      bookmarkedNodeIds: [],
      bookmarkedResourceIds: [],
      nodeStatus: {},
    });
    window.history.replaceState(null, "", "/");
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

  it("switches between overview, featured reading, and learning path including keyboard arrows", async () => {
    const user = userEvent.setup();
    const opd = nodes.find((node) => node.id === "on-policy-distillation") ?? null;

    render(<NodeInspector node={opd} neighbors={[]} />);

    const overviewTab = screen.getByRole("tab", { name: "Overview" });
    expect(overviewTab).toHaveAttribute("aria-selected", "true");
    expect(screen.getByRole("tab", { name: "Featured reading" })).toHaveAttribute("aria-selected", "false");
    expect(screen.getByRole("tab", { name: "Learning path" })).toHaveAttribute("aria-selected", "false");

    overviewTab.focus();
    await user.keyboard("{ArrowRight}");

    expect(screen.getByRole("tab", { name: "Featured reading" })).toHaveAttribute("aria-selected", "true");
    expect(
      screen.getByRole("link", { name: "SFT, RL, and On-Policy Distillation Through a Distributional Lens" }),
    ).toHaveAttribute("href", "https://nrehiew.github.io/blog/sft_rl_opd/");

    await user.keyboard("{ArrowRight}");

    expect(screen.getByRole("tab", { name: "Learning path" })).toHaveAttribute("aria-selected", "true");
  });

  it("localizes featured editorial notes and resource explanations into Chinese", async () => {
    const user = userEvent.setup();
    useLocaleStore.setState({ locale: "zh" });
    const rag = nodes.find((node) => node.id === "rag") ?? null;

    render(<NodeInspector node={rag} neighbors={[]} />);

    expect(screen.getByText(/清晰梳理 RAG 数据流/)).toBeInTheDocument();

    await user.click(screen.getByRole("tab", { name: "精品文章" }));
    expect(screen.getByText(/完整绘制数据接入、切块索引/)).toBeInTheDocument();
  });

  it("shows a compact identity strip and a spatial next-step action", async () => {
    const user = userEvent.setup();
    const opd = nodes.find((node) => node.id === "on-policy-distillation") ?? null;

    render(
      <NodeInspector
        node={opd}
        neighbors={[
          {
            node: nodes.find((item) => item.id === "reinforcement-learning")!,
            edge: { id: "edge-rl-opd", source: "reinforcement-learning", target: "on-policy-distillation", relation: "contrasts" } as never,
          },
        ]}
      />,
    );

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

    render(
      <NodeInspector
        node={opd}
        neighbors={[
          {
            node: rl,
            edge: { id: "edge-rl-opd", source: "reinforcement-learning", target: "on-policy-distillation", relation: "contrasts" } as never,
          },
        ]}
      />,
    );

    await user.click(screen.getByRole("tab", { name: "Learning path" }));
    const relation = screen.getByRole("button", { name: /Reinforcement Learning/i });

    await user.hover(relation);
    expect(useGraphStore.getState().hoveredNodeId).toBe("reinforcement-learning");

    await user.unhover(relation);
    expect(useGraphStore.getState().hoveredNodeId).toBeNull();

    await user.click(relation);

    expect(useGraphStore.getState().selectedNodeId).toBe("reinforcement-learning");
  });

  it("keeps immersive reading details collapsed until the reader asks for them and exposes progress controls when expanded", async () => {
    const user = userEvent.setup();
    const rag = nodes.find((node) => node.id === "rag") ?? null;

    render(<ImmersiveBrief node={rag} neighbors={[]} />);

    expect(screen.getByTestId("immersive-brief")).toHaveAttribute("data-expanded", "false");
    expect(screen.queryByRole("tab", { name: "Overview" })).not.toBeInTheDocument();

    await user.click(screen.getByRole("button", { name: "Open learning details" }));

    expect(screen.getByTestId("immersive-brief")).toHaveAttribute("data-expanded", "true");
    expect(screen.getByRole("tab", { name: "Overview" })).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Save" })).toBeInTheDocument();
  });

  it("filters by cluster, difficulty, and learning progress in ClusterRail", async () => {
    const user = userEvent.setup();
    render(<ClusterRail />);

    await user.click(screen.getByRole("button", { name: "Frontier" }));
    expect(useGraphStore.getState().activeDifficulties).toEqual(["frontier"]);

    await user.click(screen.getByRole("button", { name: /Saved/i }));
    expect(useGraphStore.getState().progressFilter).toBe("saved");

    await user.click(screen.getByRole("button", { name: /Python and PyTorch/i }));
    expect(useGraphStore.getState().focusedCluster).toBe("Python and PyTorch");
    expect(useGraphStore.getState().activeClusters).toEqual(["Python and PyTorch"]);

    await user.click(screen.getByRole("button", { name: /All clusters/i }));
    expect(useGraphStore.getState().focusedCluster).toBeNull();
    expect(useGraphStore.getState().activeClusters).toEqual([]);
    expect(useGraphStore.getState().activeDifficulties).toEqual([]);
    expect(useGraphStore.getState().progressFilter).toBe("all");
    expect(useGraphStore.getState().selectedNodeId).toBeNull();
  });

  it("labels search result options by result title and supports slash focus shortcut", async () => {
    const user = userEvent.setup();
    render(<CommandPalette />);

    const input = screen.getByPlaceholderText("Search concepts, tools, courses");
    fireEvent.keyDown(document, { key: "/" });
    expect(input).toHaveFocus();

    await user.type(input, "rag");

    expect(screen.getByRole("option", { name: "RAG" })).toBeInTheDocument();
  });

  it("uses Chinese search copy when locale is Chinese", () => {
    useLocaleStore.setState({ locale: "zh" });

    render(<CommandPalette />);

    expect(screen.getByPlaceholderText("搜索概念、工具、课程")).toBeInTheDocument();
  });

  it("renders valid SVG group nodes without HTML button tags inside MiniMap2D", async () => {
    const user = userEvent.setup();
    useGraphStore.setState({ minimapOpen: true });

    const { container } = render(<MiniMap2D />);
    const svg = container.querySelector("svg");

    expect(svg).not.toBeNull();
    expect(svg?.querySelector("button")).toBeNull();
    expect(svg?.querySelectorAll("circle").length).toBeGreaterThan(nodes.length);

    await user.click(screen.getByRole("button", { name: /LoRA/i }));
    expect(useGraphStore.getState().selectedNodeId).toBe("lora");
  });

  it("hydrates node selection and locale from URL query parameters", () => {
    window.history.replaceState(null, "", "/?node=lora&lang=zh");

    render(<UrlStateSync />);

    expect(useGraphStore.getState().selectedNodeId).toBe("lora");
    expect(useLocaleStore.getState().locale).toBe("zh");
  });
});
