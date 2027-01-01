import { fireEvent, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { beforeEach, describe, expect, it } from "vitest";
import { AppShell } from "@/components/app-shell/AppShell";
import { NodeInspector } from "@/components/inspector/NodeInspector";
import { CommandPalette } from "@/components/search/CommandPalette";
import { UrlStateSync } from "@/components/system/UrlStateSync";
import { nodes } from "@/content/ai-knowledge.nodes";
import { useGraphStore } from "@/stores/graphStore";
import { useLocaleStore } from "@/stores/localeStore";
import { useProgressStore } from "@/stores/progressStore";
import { useThemeStore } from "@/stores/themeStore";

describe("Skill-Tree Roadmap and Reading Drawer UI", () => {
  beforeEach(() => {
    useGraphStore.setState({
      activeClusters: [],
      activeDifficulties: [],
      activeTrackId: "all",
      canvasMode: "roadmap",
      focusedCluster: null,
      highlightedResourceId: null,
      progressFilter: "all",
      searchQuery: "",
      selectedNodeId: null,
      zoomLevel: 1,
    });
    useLocaleStore.setState({ locale: "en" });
    useThemeStore.setState({ theme: "light" });
    useProgressStore.setState({
      bookmarkedNodeIds: [],
      bookmarkedResourceIds: [],
      nodeStatus: {},
    });
    window.history.replaceState(null, "", "/");
  });

  it("renders selected node learning resources and practice in the reading drawer", () => {
    render(<NodeInspector node={nodes.find((node) => node.id === "rag") ?? null} neighbors={[]} />);

    expect(screen.getByRole("heading", { name: "RAG" })).toBeInTheDocument();
    expect(screen.getByText(/Hands-on practice/i)).toBeInTheDocument();
    expect(screen.getAllByRole("link").length).toBeGreaterThan(0);
    expect(screen.getAllByRole("link", { name: /Report issue/i })[0]).toHaveAttribute(
      "href",
      expect.stringContaining("github.com/wp-a/ai-knowledge-galaxy/issues/new"),
    );
  });

  it("switches between overview, featured reading, and skill connections including keyboard arrows", async () => {
    const user = userEvent.setup();
    const opd = nodes.find((node) => node.id === "on-policy-distillation") ?? null;

    render(<NodeInspector node={opd} neighbors={[]} />);

    const overviewTab = screen.getByRole("tab", { name: "Overview" });
    expect(overviewTab).toHaveAttribute("aria-selected", "true");

    overviewTab.focus();
    await user.keyboard("{ArrowRight}");

    expect(screen.getByRole("tab", { name: "Featured reading" })).toHaveAttribute("aria-selected", "true");
    expect(
      screen.getByRole("link", { name: "SFT, RL, and On-Policy Distillation Through a Distributional Lens" }),
    ).toHaveAttribute("href", "https://nrehiew.github.io/blog/sft_rl_opd/");

    await user.keyboard("{ArrowRight}");
    expect(screen.getByRole("tab", { name: "Skill connections" })).toHaveAttribute("aria-selected", "true");
  });

  it("localizes featured editorial notes and resource explanations into Chinese", async () => {
    const user = userEvent.setup();
    useLocaleStore.setState({ locale: "zh" });
    const rag = nodes.find((node) => node.id === "rag") ?? null;

    render(<NodeInspector node={rag} neighbors={[]} />);

    expect(screen.getByText(/清晰梳理 RAG 数据流/)).toBeInTheDocument();

    await user.click(screen.getByRole("tab", { name: "精选长文" }));
    expect(screen.getByText(/完整绘制数据接入、切块索引/)).toBeInTheDocument();
  });

  it("groups connected concepts into directional prerequisites and downstream unlocks", async () => {
    const user = userEvent.setup();
    const rag = nodes.find((node) => node.id === "rag") ?? null;

    render(<NodeInspector node={rag} neighbors={[]} />);

    await user.click(screen.getByRole("tab", { name: "Skill connections" }));
    expect(screen.getByText("Prerequisites & Foundations")).toBeInTheDocument();
    expect(screen.getByText("Unlocks & Extensions")).toBeInTheDocument();

    await user.click(screen.getByRole("button", { name: /RAG Evaluation/i }));
    expect(useGraphStore.getState().selectedNodeId).toBe("rag-evaluation");
  });

  it("switches career tracks, toggles light/dark theme, and checks off concepts on the roadmap", async () => {
    const user = userEvent.setup();
    render(<AppShell />);

    expect(screen.getByText("Complete AI Engineering Architecture")).toBeInTheDocument();

    // Switch to AI Agents career track
    await user.click(screen.getByTestId("track-pill-agent-arch"));
    expect(screen.getByText("AI Agent, MCP & Context Engineering Roadmap")).toBeInTheDocument();

    // Quick mastery check directly on a concept card
    await user.click(screen.getByRole("button", { name: "Toggle mastered status for Tool Use" }));
    expect(useProgressStore.getState().nodeStatus["tool-use"]).toBe("done");
    expect(screen.getByText("1 of 22 steps completed")).toBeInTheDocument();

    // Toggle theme from light to dark
    await user.click(screen.getByTestId("theme-toggle"));
    expect(useThemeStore.getState().theme).toBe("dark");
  });

  it("labels search result options by result title and supports slash focus shortcut", async () => {
    const user = userEvent.setup();
    render(<CommandPalette />);

    const input = screen.getByPlaceholderText(/Search concepts, tools/i);
    fireEvent.keyDown(document, { key: "/" });
    expect(input).toHaveFocus();

    await user.type(input, "rag");
    expect(screen.getByRole("option", { name: "RAG" })).toBeInTheDocument();
  });

  it("renders deep mechanics, tradeoffs, and production pitfalls for frontier concepts in English and Chinese", () => {
    const mcp = nodes.find((node) => node.id === "model-context-protocol") ?? null;
    const { unmount } = render(<NodeInspector node={mcp} neighbors={[]} />);

    expect(screen.getByRole("heading", { name: "Model Context Protocol (MCP)" })).toBeInTheDocument();
    expect(screen.getByTestId("inspector-mechanics")).toBeInTheDocument();
    expect(screen.getByTestId("inspector-tradeoffs")).toBeInTheDocument();
    expect(screen.getByTestId("inspector-pitfalls")).toBeInTheDocument();
    expect(screen.getByText("Core mechanics")).toBeInTheDocument();
    expect(screen.getByText("Engineering tradeoffs & selection")).toBeInTheDocument();
    expect(screen.getByText("Production pitfalls & anti-patterns")).toBeInTheDocument();
    unmount();

    useLocaleStore.setState({ locale: "zh" });
    render(<NodeInspector node={mcp} neighbors={[]} />);
    expect(screen.getByRole("heading", { name: "模型上下文协议 (MCP)" })).toBeInTheDocument();
    expect(screen.getByText("底层机制拆解")).toBeInTheDocument();
    expect(screen.getByText("工程选型与路线权衡")).toBeInTheDocument();
    expect(screen.getByText("生产踩坑与常见误区")).toBeInTheDocument();
  });

  it("switches to the Curated Library view, filters papers/blogs/courses, and opens connected concept handbooks", async () => {
    const user = userEvent.setup();
    render(<AppShell />);

    await user.click(screen.getByTestId("mode-library-button"));
    expect(screen.getByTestId("resource-library-view")).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: "Curated AI Research, Blogs & Course Library" })).toBeInTheDocument();

    // Filter to Papers tab and verify paper results render
    await user.click(screen.getByTestId("library-tab-paper"));
    expect(screen.getAllByTestId("library-resource-item").length).toBeGreaterThan(10);

    // Filter to Blogs tab
    await user.click(screen.getByTestId("library-tab-blog"));
    expect(screen.getAllByTestId("library-resource-item").length).toBeGreaterThan(10);

    // Filter to Courses tab
    await user.click(screen.getByTestId("library-tab-course"));
    expect(screen.getAllByTestId("library-resource-item").length).toBeGreaterThan(10);
  });

  it("hydrates node selection and locale from URL query parameters", () => {
    window.history.replaceState(null, "", "/?node=lora&lang=zh");

    render(<UrlStateSync />);

    expect(useGraphStore.getState().selectedNodeId).toBe("lora");
    expect(useLocaleStore.getState().locale).toBe("zh");
  });
});
