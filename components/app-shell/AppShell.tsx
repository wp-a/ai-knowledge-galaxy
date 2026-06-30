"use client";

import { Boxes, Expand, Minimize2, PanelLeftOpen, PanelRightOpen, Route } from "lucide-react";
import { nodes } from "@/content/ai-knowledge.nodes";
import { ClusterRail } from "@/components/filters/ClusterRail";
import { LanguageToggle } from "@/components/i18n/LanguageToggle";
import { ImmersiveBrief } from "@/components/inspector/ImmersiveBrief";
import { LocaleHtmlSync } from "@/components/i18n/LocaleHtmlSync";
import { NodeInspector } from "@/components/inspector/NodeInspector";
import { MiniMap2D } from "@/components/minimap/MiniMap2D";
import { KnowledgeScene } from "@/components/scene/KnowledgeScene";
import { SceneControls } from "@/components/scene/SceneControls";
import { CommandPalette } from "@/components/search/CommandPalette";
import { IconButton } from "@/components/ui/IconButton";
import { getNeighbors, getNodeById } from "@/lib/graph/selectors";
import { t } from "@/lib/i18n/dictionary";
import { cn } from "@/lib/utils/cn";
import { useGraphStore } from "@/stores/graphStore";
import { useLocaleStore } from "@/stores/localeStore";

export function AppShell() {
  const selectedNodeId = useGraphStore((state) => state.selectedNodeId);
  const neighborDepth = useGraphStore((state) => state.neighborDepth);
  const setViewMode = useGraphStore((state) => state.setViewMode);
  const viewMode = useGraphStore((state) => state.viewMode);
  const leftPanelOpen = useGraphStore((state) => state.leftPanelOpen);
  const rightPanelOpen = useGraphStore((state) => state.rightPanelOpen);
  const immersiveMode = useGraphStore((state) => state.immersiveMode);
  const setLeftPanelOpen = useGraphStore((state) => state.setLeftPanelOpen);
  const setRightPanelOpen = useGraphStore((state) => state.setRightPanelOpen);
  const toggleImmersiveMode = useGraphStore((state) => state.toggleImmersiveMode);
  const locale = useLocaleStore((state) => state.locale);
  const text = t(locale);
  const selectedNode = selectedNodeId ? getNodeById(selectedNodeId) ?? null : null;
  const neighbors = selectedNodeId ? getNeighbors(selectedNodeId, neighborDepth) : [];
  const desktopColumns = cn(
    immersiveMode && "grid-cols-[0_minmax(0,1fr)_0]",
    !immersiveMode && leftPanelOpen && rightPanelOpen && "grid-cols-[auto_minmax(0,1fr)_390px] max-xl:grid-cols-[auto_minmax(0,1fr)_350px]",
    !immersiveMode && leftPanelOpen && !rightPanelOpen && "grid-cols-[auto_minmax(0,1fr)_44px]",
    !immersiveMode && !leftPanelOpen && rightPanelOpen && "grid-cols-[44px_minmax(0,1fr)_390px] max-xl:grid-cols-[44px_minmax(0,1fr)_350px]",
    !immersiveMode && !leftPanelOpen && !rightPanelOpen && "grid-cols-[44px_minmax(0,1fr)_44px]",
  );

  return (
    <main data-design="premium-cockpit" className="relative min-h-[100dvh] overflow-hidden bg-[var(--bg)] text-[var(--text)]">
      <LocaleHtmlSync />
      <KnowledgeScene />
      <div data-testid="scene-vignette" className="pointer-events-none absolute inset-0 z-[1]">
        <div className="hairline-grid absolute inset-0 opacity-32" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_52%_46%,transparent_0,transparent_50%,rgba(1,3,11,0.34)_80%,rgba(1,3,11,0.88)_100%)]" />
        <div className="absolute inset-x-0 top-0 h-28 bg-gradient-to-b from-[rgba(1,3,11,0.72)] to-transparent" />
        <div className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[rgba(1,3,11,0.9)] to-transparent" />
      </div>
      <div className={cn("pointer-events-none absolute inset-0 z-10 grid min-h-0 grid-rows-[64px_minmax(0,1fr)_auto] max-lg:grid-cols-1 max-lg:grid-rows-[64px_minmax(0,1fr)_auto]", desktopColumns)}>
        <header data-testid="cockpit-header" className="pointer-events-auto col-span-full flex items-center gap-3 border-b border-[var(--line)]/70 bg-[rgba(1,3,11,0.28)] px-4 backdrop-blur-2xl max-sm:px-3">
          <div className="flex w-64 shrink-0 items-center gap-2 max-lg:w-auto max-lg:min-w-0">
            <span className="grid h-9 w-9 place-items-center border border-[var(--line-strong)]/60 bg-[rgba(113,200,255,0.08)] shadow-[0_0_24px_rgba(113,200,255,0.08)]">
              <Boxes className="h-4 w-4 text-[var(--accent)]" />
            </span>
            <div className="max-sm:hidden">
              <div className="text-sm font-semibold leading-4 tracking-tight">{text.brand}</div>
              <div className="text-[10px] uppercase tracking-[0.22em] text-[var(--muted)]">{text.learningPoints(nodes.length)}</div>
            </div>
          </div>
          <CommandPalette />
          <LanguageToggle />
          <button
            type="button"
            className="ml-auto hidden h-9 items-center gap-2 border border-[var(--line)] bg-white/[0.03] px-3 text-xs text-[var(--muted)] transition duration-200 hover:border-[var(--line-strong)] hover:bg-white/[0.055] hover:text-[var(--text)] sm:inline-flex"
            onClick={() => setViewMode(viewMode === "path" ? "universe" : "path")}
          >
            <Route className="h-4 w-4" />
            {viewMode === "path" ? text.universe : text.path}
          </button>
          <button
            type="button"
            aria-label={immersiveMode ? text.exitImmersive : text.enterImmersive}
            aria-pressed={immersiveMode}
            className={cn(
              "hidden h-9 items-center gap-2 border border-[var(--line)] bg-white/[0.03] px-3 text-xs text-[var(--muted)] transition duration-200 hover:border-[var(--line-strong)] hover:bg-white/[0.055] hover:text-[var(--text)] sm:inline-flex",
              immersiveMode && "border-[var(--accent)]/45 bg-[var(--accent)]/10 text-[var(--text)]",
            )}
            onClick={toggleImmersiveMode}
          >
            {immersiveMode ? <Minimize2 className="h-4 w-4" /> : <Expand className="h-4 w-4" />}
            {immersiveMode ? text.exitImmersive : text.enterImmersive}
          </button>
        </header>

        {!immersiveMode && (
        <div className="pointer-events-auto col-start-1 row-start-2 min-h-0 max-xl:hidden">
          {leftPanelOpen ? (
            <ClusterRail onCollapse={() => setLeftPanelOpen(false)} />
          ) : (
            <CollapsedPanelHandle side="left" label={text.expandClusters} onClick={() => setLeftPanelOpen(true)} />
          )}
        </div>
        )}

        <div className="pointer-events-none relative col-start-2 row-start-2 min-h-0 max-lg:col-start-1">
          <div className="pointer-events-auto absolute bottom-44 left-4 max-sm:hidden">
            <MiniMap2D />
          </div>
          {immersiveMode && <ImmersiveBrief node={selectedNode} neighbors={neighbors} />}
          <div
            className={cn(
              "pointer-events-auto absolute bottom-4 left-1/2 -translate-x-1/2 max-lg:left-4 max-lg:right-4 max-lg:translate-x-0",
              immersiveMode ? "w-auto max-lg:w-auto" : "w-[min(780px,calc(100%-2rem))] max-lg:w-auto",
            )}
          >
            <SceneControls />
          </div>
        </div>

        {!immersiveMode && (
        <div className="pointer-events-auto col-start-3 row-start-2 min-h-0 max-xl:hidden">
          {rightPanelOpen ? (
            <NodeInspector node={selectedNode} neighbors={neighbors} onCollapse={() => setRightPanelOpen(false)} />
          ) : (
            <CollapsedPanelHandle side="right" label={text.expandInspector} onClick={() => setRightPanelOpen(true)} />
          )}
        </div>
        )}

        {rightPanelOpen && !immersiveMode && (
          <div className="pointer-events-auto col-span-full hidden min-h-0 max-xl:block">
            <div className="max-h-[52dvh] min-h-0 overflow-y-auto border-t border-[var(--line)] bg-[var(--panel)]/95">
              <NodeInspector node={selectedNode} neighbors={neighbors} />
            </div>
          </div>
        )}
      </div>
    </main>
  );
}

type CollapsedPanelHandleProps = {
  side: "left" | "right";
  label: string;
  onClick: () => void;
};

function CollapsedPanelHandle({ side, label, onClick }: CollapsedPanelHandleProps) {
  return (
    <div
      className={cn(
        "flex h-full w-11 items-start justify-center bg-[rgba(7,11,21,0.56)] p-1.5 pt-3 backdrop-blur-2xl",
        side === "left" ? "border-r border-[var(--line)]" : "border-l border-[var(--line)]",
      )}
    >
      <IconButton
        label={label}
        icon={side === "left" ? <PanelLeftOpen className="h-4 w-4" /> : <PanelRightOpen className="h-4 w-4" />}
        onClick={onClick}
      />
    </div>
  );
}
