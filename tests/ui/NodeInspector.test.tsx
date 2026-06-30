import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { beforeEach, describe, expect, it } from "vitest";
import { CommandPalette } from "@/components/search/CommandPalette";
import { nodes } from "@/content/ai-knowledge.nodes";
import { ClusterRail } from "@/components/filters/ClusterRail";
import { NodeInspector } from "@/components/inspector/NodeInspector";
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
