"use client";

import { Expand, Minimize2, PanelLeftOpen, PanelRightOpen, Route, Telescope } from "lucide-react";
import { useRef } from "react";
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
import { gsap, shouldAnimate, uiMotion, useGSAP } from "@/lib/animation/gsap";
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
  const shellRef = useRef<HTMLDivElement>(null);
  const selectedNode = selectedNodeId ? getNodeById(selectedNodeId) ?? null : null;
  const neighbors = selectedNodeId ? getNeighbors(selectedNodeId, neighborDepth) : [];
  const desktopColumns = cn(
    immersiveMode && "grid-cols-[0_minmax(0,1fr)_0]",
    !immersiveMode && leftPanelOpen && rightPanelOpen && "grid-cols-[282px_minmax(0,1fr)_420px] max-xl:grid-cols-[auto_minmax(0,1fr)_360px]",
    !immersiveMode && leftPanelOpen && !rightPanelOpen && "grid-cols-[auto_minmax(0,1fr)_44px]",
    !immersiveMode && !leftPanelOpen && rightPanelOpen && "grid-cols-[44px_minmax(0,1fr)_420px] max-xl:grid-cols-[44px_minmax(0,1fr)_360px]",
    !immersiveMode && !leftPanelOpen && !rightPanelOpen && "grid-cols-[44px_minmax(0,1fr)_44px]",
  );

  useGSAP(
    () => {
      if (!shellRef.current || !shouldAnimate()) {
        return;
      }

      const activePanels = shellRef.current.querySelectorAll("[data-shell-panel]");
      if (!activePanels.length) {
        return;
      }

      gsap.fromTo(
        activePanels,
        { autoAlpha: 0, x: -10 },
        { autoAlpha: 1, x: 0, duration: uiMotion.enter, stagger: 0.08, ease: uiMotion.ease },
      );
    },
    { scope: shellRef, dependencies: [immersiveMode, leftPanelOpen, rightPanelOpen], revertOnUpdate: true },
  );

  return (
    <main ref={shellRef} data-design="knowledge-observatory" className="relative min-h-[100dvh] overflow-hidden bg-[var(--bg)] text-[var(--text)]">
      <LocaleHtmlSync />
      <KnowledgeScene />
      <div data-testid="scene-vignette" className="pointer-events-none absolute inset-0 z-[1]">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_44%,transparent_0,transparent_56%,rgba(2,4,10,0.3)_82%,rgba(2,4,10,0.92)_100%)]" />
        <div className="absolute inset-x-0 top-0 h-28 bg-gradient-to-b from-[rgba(2,4,10,0.78)] to-transparent" />
        <div className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[rgba(2,4,10,0.9)] to-transparent" />
      </div>
      <div className={cn("pointer-events-none absolute inset-0 z-10 grid min-h-0 grid-rows-[64px_minmax(0,1fr)_auto] max-lg:grid-cols-1 max-lg:grid-rows-[64px_minmax(0,1fr)_auto]", desktopColumns)}>
        <header data-testid="cockpit-header" className="observatory-header pointer-events-auto col-span-full flex items-center gap-3 border-b border-[var(--line)] px-4 max-sm:px-3">
          <div className="flex w-[282px] shrink-0 items-center gap-2 max-lg:w-auto max-lg:min-w-0">
            <span className="grid h-9 w-9 place-items-center rounded-[8px] border border-[var(--line-strong)]/60 bg-[rgba(139,188,255,0.08)]">
              <Telescope className="h-4 w-4 text-[var(--accent)]" aria-hidden="true" />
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
            className="ml-auto hidden h-9 items-center gap-2 border border-[var(--line)] bg-white/[0.03] px-3 text-xs text-[var(--muted)] transition duration-200 hover:border-[var(--line-strong)] hover:bg-white/[0.05] hover:text-[var(--text)] lg:inline-flex"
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
              "hidden h-9 items-center gap-2 border border-[var(--line)] bg-white/[0.03] px-3 text-xs text-[var(--muted)] transition duration-200 hover:border-[var(--line-strong)] hover:bg-white/[0.05] hover:text-[var(--text)] lg:inline-flex",
              immersiveMode && "border-[var(--accent)]/38 bg-[var(--accent)]/9 text-[var(--text)]",
            )}
            onClick={toggleImmersiveMode}
          >
            {immersiveMode ? <Minimize2 className="h-4 w-4" /> : <Expand className="h-4 w-4" />}
            {immersiveMode ? text.exitImmersive : text.enterImmersive}
          </button>
        </header>

        {!immersiveMode && (
        <div data-shell-panel className="pointer-events-auto col-start-1 row-start-2 min-h-0 hidden xl:block">
          {leftPanelOpen ? (
            <ClusterRail onCollapse={() => setLeftPanelOpen(false)} />
          ) : (
            <CollapsedPanelHandle side="left" label={text.expandClusters} onClick={() => setLeftPanelOpen(true)} />
          )}
        </div>
        )}

        <div data-shell-panel className="pointer-events-none relative col-start-2 row-start-2 min-h-0 max-lg:col-start-1">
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
        <div data-shell-panel className="pointer-events-auto col-start-3 row-start-2 min-h-0 hidden xl:block">
          {rightPanelOpen ? (
            <NodeInspector node={selectedNode} neighbors={neighbors} onCollapse={() => setRightPanelOpen(false)} />
          ) : (
            <CollapsedPanelHandle side="right" label={text.expandInspector} onClick={() => setRightPanelOpen(true)} />
          )}
        </div>
        )}

        {!immersiveMode && (
          <div className="pointer-events-auto absolute left-3 right-3 top-[76px] z-20 hidden items-start justify-between gap-2 lg:flex xl:hidden">
            <div className="relative">
              <button
                type="button"
                aria-expanded={leftPanelOpen}
                aria-label={leftPanelOpen ? text.collapseClusters : text.expandClusters}
                className="observatory-quick-launch"
                onClick={() => setLeftPanelOpen(!leftPanelOpen)}
              >
                <PanelLeftOpen className="h-4 w-4" aria-hidden="true" />
                <span>{text.clusters}</span>
              </button>
              {leftPanelOpen && (
                <div className="absolute left-0 top-11 h-[min(620px,calc(100dvh-7rem))] w-[min(300px,42vw)]">
                  <ClusterRail onCollapse={() => setLeftPanelOpen(false)} />
                </div>
              )}
            </div>
            <button
              type="button"
              aria-expanded={rightPanelOpen}
              aria-label={rightPanelOpen ? text.collapseInspector : text.expandInspector}
              className="observatory-quick-launch"
              onClick={() => setRightPanelOpen(!rightPanelOpen)}
            >
              <PanelRightOpen className="h-4 w-4" aria-hidden="true" />
              <span>{text.learningDetails}</span>
            </button>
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
