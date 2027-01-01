"use client";

import { BookMarked, GitBranch, ListTree, PanelLeft } from "lucide-react";
import { useMemo, useState } from "react";
import { nodes } from "@/content/ai-knowledge.nodes";
import { LanguageToggle } from "@/components/i18n/LanguageToggle";
import { LocaleHtmlSync } from "@/components/i18n/LocaleHtmlSync";
import { NodeInspector } from "@/components/inspector/NodeInspector";
import { ResourceLibraryView } from "@/components/library/ResourceLibraryView";
import { RoadmapCanvas } from "@/components/roadmap/RoadmapCanvas";
import { CommandPalette } from "@/components/search/CommandPalette";
import { ThemeHtmlSync } from "@/components/system/ThemeHtmlSync";
import { UrlStateSync } from "@/components/system/UrlStateSync";
import { ThemeToggle } from "@/components/ui/ThemeToggle";
import { getNeighbors, getNodeById } from "@/lib/graph/selectors";
import { t } from "@/lib/i18n/dictionary";
import { cn } from "@/lib/utils/cn";
import { useGraphStore } from "@/stores/graphStore";
import { useLocaleStore } from "@/stores/localeStore";

function AtlasMonogram() {
  return (
    <svg viewBox="0 0 20 20" fill="none" aria-hidden="true" className="h-4 w-4">
      <circle cx="10" cy="10" r="7.25" stroke="currentColor" strokeWidth="1.25" strokeOpacity="0.45" />
      <path d="M10 2.75V17.25M2.75 10H17.25" stroke="currentColor" strokeWidth="1.1" strokeOpacity="0.32" />
      <path d="M10 4.5L13.5 10L10 15.5L6.5 10L10 4.5Z" stroke="currentColor" strokeWidth="1.35" strokeLinejoin="round" />
      <circle cx="10" cy="10" r="1.5" fill="currentColor" />
    </svg>
  );
}

export function AppShell() {
  const selectedNodeId = useGraphStore((state) => state.selectedNodeId);
  const selectNode = useGraphStore((state) => state.selectNode);
  const canvasMode = useGraphStore((state) => state.canvasMode);
  const setCanvasMode = useGraphStore((state) => state.setCanvasMode);
  const locale = useLocaleStore((state) => state.locale);
  // "auto": show architectural sidebar in Explore Mode; smoothly tuck it in Study Mode on <1480px so Roadmap + Editorial Handbook share a golden-ratio 2-pane studio!
  const [sidebarMode, setSidebarMode] = useState<"auto" | "open" | "closed">("auto");
  const text = t(locale);

  const selectedNode = selectedNodeId ? getNodeById(selectedNodeId) ?? null : null;
  const neighbors = useMemo(
    () => (selectedNodeId ? getNeighbors(selectedNodeId, 1) : []),
    [selectedNodeId],
  );

  const isSidebarEffectivelyHidden = sidebarMode === "closed" || (sidebarMode === "auto" && Boolean(selectedNode));

  const toggleSidebar = () => {
    setSidebarMode((prev) => {
      if (prev === "open") return "closed";
      if (prev === "closed") return "open";
      return selectedNode ? "open" : "closed";
    });
  };

  return (
    <main
      data-design="skill-tree-roadmap"
      className="flex h-[100dvh] w-full flex-col overflow-hidden bg-[var(--bg)] text-[var(--text)]"
    >
      <LocaleHtmlSync />
      <ThemeHtmlSync />
      <UrlStateSync />

      {/* Minimalist Architectural Top Header (Linear × Vercel Geist) */}
      <header
        data-testid="cockpit-header"
        className="surface-glass z-30 flex h-[52px] shrink-0 items-center justify-between gap-3 border-b border-[var(--line)] px-4 max-sm:px-3"
      >
        <div className="flex shrink-0 items-center gap-2">
          {canvasMode !== "library" && (
            <button
              type="button"
              aria-label={isSidebarEffectivelyHidden ? "Expand navigation sidebar" : "Collapse navigation sidebar"}
              title={isSidebarEffectivelyHidden ? (locale === "zh" ? "展开目录导航" : "Show navigation") : (locale === "zh" ? "收起目录导航" : "Hide navigation")}
              onClick={toggleSidebar}
              className={cn(
                "hidden h-7.5 w-7.5 place-items-center rounded-lg text-[var(--muted)] transition hover:bg-[var(--bg-hover)] hover:text-[var(--text)] active:scale-[0.96] lg:grid",
                !isSidebarEffectivelyHidden && "text-[var(--text)]",
              )}
            >
              <PanelLeft className="h-4 w-4 stroke-[1.75]" />
            </button>
          )}

          <div className="flex items-center gap-2.5 pl-0.5">
            <span className="grid h-7 w-7 place-items-center rounded-[8px] bg-[var(--ink-bg)] text-[var(--ink-fg)] shadow-xs">
              <AtlasMonogram />
            </span>
            <div className="max-sm:hidden">
              <div className="flex items-baseline gap-2">
                <span className="text-[13.5px] font-semibold tracking-[-0.02em] text-[var(--text)]">{text.brand}</span>
                <span className="font-mono text-[11px] tabular-nums text-[var(--muted-2)]">
                  {nodes.length}
                </span>
              </div>
            </div>
          </div>
        </div>

        <div className="flex min-w-0 flex-1 justify-center px-2">
          <CommandPalette />
        </div>

        <div className="flex shrink-0 items-center gap-1.5">
          {/* Frameless Segmented Canvas Mode Switcher */}
          <div
            role="group"
            aria-label="Canvas mode"
            className="hidden h-8 items-center rounded-lg bg-[var(--bg-subtle)] p-0.5 md:inline-flex"
          >
            <button
              type="button"
              aria-pressed={canvasMode === "roadmap"}
              onClick={() => setCanvasMode("roadmap")}
              className={cn(
                "inline-flex h-7 items-center gap-1.5 rounded-[6px] px-2.5 text-xs font-medium transition",
                canvasMode === "roadmap"
                  ? "bg-[var(--bg-elevated)] font-semibold text-[var(--text)] shadow-[var(--shadow-card)]"
                  : "text-[var(--muted)] hover:text-[var(--text)]",
              )}
            >
              <GitBranch className="h-3.5 w-3.5 stroke-[1.8]" />
              <span>{text.roadmapView}</span>
            </button>
            <button
              type="button"
              aria-pressed={canvasMode === "atlas"}
              onClick={() => setCanvasMode("atlas")}
              className={cn(
                "inline-flex h-7 items-center gap-1.5 rounded-[6px] px-2.5 text-xs font-medium transition",
                canvasMode === "atlas"
                  ? "bg-[var(--bg-elevated)] font-semibold text-[var(--text)] shadow-[var(--shadow-card)]"
                  : "text-[var(--muted)] hover:text-[var(--text)]",
              )}
            >
              <ListTree className="h-3.5 w-3.5 stroke-[1.8]" />
              <span>{text.atlasView}</span>
            </button>
            <button
              type="button"
              data-testid="mode-library-button"
              aria-pressed={canvasMode === "library"}
              onClick={() => setCanvasMode("library")}
              className={cn(
                "inline-flex h-7 items-center gap-1.5 rounded-[6px] px-2.5 text-xs font-medium transition",
                canvasMode === "library"
                  ? "bg-[var(--bg-elevated)] font-semibold text-[var(--text)] shadow-[var(--shadow-card)]"
                  : "text-[var(--muted)] hover:text-[var(--text)]",
              )}
            >
              <BookMarked className="h-3.5 w-3.5 stroke-[1.8]" />
              <span>{text.libraryView}</span>
            </button>
          </div>

          <span className="mx-0.5 hidden h-4 w-px bg-[var(--line)] md:block" aria-hidden="true" />
          <ThemeToggle />
          <LanguageToggle />
        </div>
      </header>

      {/* Main Content Workspace + Golden-Ratio Editorial Reading Handbook */}
      <div className="relative flex min-h-0 flex-1 overflow-hidden">
        {canvasMode === "library" ? (
          <ResourceLibraryView />
        ) : (
          <RoadmapCanvas sidebarMode={sidebarMode} hasSelectedNode={Boolean(selectedNode)} />
        )}

        {selectedNode && (
          <>
            <button
              type="button"
              aria-label={text.closeDrawer}
              onClick={() => selectNode(null)}
              className="fixed inset-0 top-[52px] z-30 bg-black/20 backdrop-blur-[1.5px] lg:hidden"
            />
            <div className="animate-drawer-in fixed bottom-0 right-0 top-[52px] z-40 w-[min(510px,100vw)] border-l border-[var(--line)] bg-[var(--bg-elevated)] shadow-[var(--shadow-drawer)] lg:static lg:top-auto lg:z-20 lg:w-[490px] lg:shrink-0 lg:shadow-none xl:w-[520px]">
              <NodeInspector
                node={selectedNode}
                neighbors={neighbors}
                onClose={() => selectNode(null)}
              />
            </div>
          </>
        )}
      </div>
    </main>
  );
}
