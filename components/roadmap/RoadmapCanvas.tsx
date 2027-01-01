"use client";

import { ArrowUpRight, Bookmark, Check, Circle, Filter, Minus, Plus, RotateCcw, X } from "lucide-react";
import { useCallback, useMemo, useRef, useState } from "react";
import { BezierConnectionsLayer } from "@/components/roadmap/BezierConnectionsLayer";
import { ConceptCard } from "@/components/roadmap/ConceptCard";
import { edges } from "@/content/ai-knowledge.edges";
import { nodes } from "@/content/ai-knowledge.nodes";
import type { Difficulty, KnowledgeNode } from "@/lib/graph/schema";
import { getDirectionalConnections, getNodeById, type DirectionalRole } from "@/lib/graph/selectors";
import { ARCHITECTURAL_STAGES, getTrackById, LEARNING_TRACKS } from "@/lib/graph/tracks";
import { localizedDifficulty, localizedRelation, t } from "@/lib/i18n/dictionary";
import { localizedCluster, localizedNode } from "@/lib/i18n/knowledge";
import { cn } from "@/lib/utils/cn";
import { useGraphStore } from "@/stores/graphStore";
import { useLocaleStore } from "@/stores/localeStore";
import { useProgressStore } from "@/stores/progressStore";

const difficultyOrder: Record<Difficulty, number> = {
  starter: 0,
  core: 1,
  advanced: 2,
  frontier: 3,
};

const difficultyLevels: Difficulty[] = ["starter", "core", "advanced", "frontier"];

type RoadmapCanvasProps = {
  sidebarMode?: "auto" | "open" | "closed";
  hasSelectedNode?: boolean;
};

export function RoadmapCanvas({ sidebarMode = "auto", hasSelectedNode = false }: RoadmapCanvasProps) {
  const selectedNodeId = useGraphStore((state) => state.selectedNodeId);
  const hoveredNodeId = useGraphStore((state) => state.hoveredNodeId);
  const activeTrackId = useGraphStore((state) => state.activeTrackId);
  const canvasMode = useGraphStore((state) => state.canvasMode);
  const activeClusters = useGraphStore((state) => state.activeClusters);
  const focusedCluster = useGraphStore((state) => state.focusedCluster);
  const activeDifficulties = useGraphStore((state) => state.activeDifficulties);
  const progressFilter = useGraphStore((state) => state.progressFilter);
  const zoomLevel = useGraphStore((state) => state.zoomLevel);

  const selectNode = useGraphStore((state) => state.selectNode);
  const hoverNode = useGraphStore((state) => state.hoverNode);
  const clearFocus = useGraphStore((state) => state.clearFocus);
  const setActiveTrackId = useGraphStore((state) => state.setActiveTrackId);
  const focusCluster = useGraphStore((state) => state.focusCluster);
  const toggleDifficulty = useGraphStore((state) => state.toggleDifficulty);
  const setProgressFilter = useGraphStore((state) => state.setProgressFilter);
  const setZoomLevel = useGraphStore((state) => state.setZoomLevel);

  const locale = useLocaleStore((state) => state.locale);
  const nodeStatus = useProgressStore((state) => state.nodeStatus);
  const bookmarkedNodeIds = useProgressStore((state) => state.bookmarkedNodeIds);
  const setNodeStatus = useProgressStore((state) => state.setNodeStatus);
  const [mobileFilterOpen, setMobileFilterOpen] = useState(false);

  const text = t(locale);
  const activeTrack = getTrackById(activeTrackId);
  const canvasInnerRef = useRef<HTMLDivElement>(null);
  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const cardMapRef = useRef<Map<string, HTMLElement>>(new Map());

  const registerCardRef = useCallback((nodeId: string, element: HTMLElement | null) => {
    if (element) {
      cardMapRef.current.set(nodeId, element);
    } else {
      cardMapRef.current.delete(nodeId);
    }
  }, []);

  const bookmarkedSet = useMemo(() => new Set(bookmarkedNodeIds), [bookmarkedNodeIds]);
  const doneCount = useMemo(
    () => nodes.filter((node) => nodeStatus[node.id] === "done").length,
    [nodeStatus],
  );
  const learningCount = useMemo(
    () => nodes.filter((node) => nodeStatus[node.id] === "learning").length,
    [nodeStatus],
  );

  const passesFilters = useCallback(
    (node: KnowledgeNode) => {
      if (activeClusters.length > 0 && !activeClusters.includes(node.cluster)) return false;
      if (activeDifficulties.length > 0 && !activeDifficulties.includes(node.difficulty)) return false;
      if (progressFilter === "saved" && !bookmarkedSet.has(node.id)) return false;
      if ((progressFilter === "learning" || progressFilter === "done") && (nodeStatus[node.id] ?? "not-started") !== progressFilter) {
        return false;
      }
      return true;
    },
    [activeClusters, activeDifficulties, bookmarkedSet, nodeStatus, progressFilter],
  );

  const filteredNodes = useMemo(() => nodes.filter(passesFilters), [passesFilters]);
  const hasFilters = activeClusters.length > 0 || activeDifficulties.length > 0 || progressFilter !== "all";

  const focusNodeId = hoveredNodeId ?? selectedNodeId;
  const connectionLookup = useMemo(() => {
    const map = new Map<string, { role: DirectionalRole; label: string }>();
    if (!focusNodeId) return map;

    const { upstream, downstream, peers } = getDirectionalConnections(focusNodeId);
    for (const item of upstream) {
      map.set(item.node.id, { role: "upstream", label: localizedRelation(item.edge.relation, locale) });
    }
    for (const item of downstream) {
      map.set(item.node.id, { role: "downstream", label: localizedRelation(item.edge.relation, locale) });
    }
    for (const item of peers) {
      if (item.edge.relation === "similar") continue;
      map.set(item.node.id, { role: "peer", label: localizedRelation(item.edge.relation, locale) });
    }
    return map;
  }, [focusNodeId, locale]);

  const trackOrderedIds = useMemo(() => {
    if (activeTrackId === "all") return null;
    return activeTrack.phases.flatMap((phase) => phase.nodeIds);
  }, [activeTrack.phases, activeTrackId]);

  const trackDoneCount = useMemo(() => {
    if (!trackOrderedIds) return 0;
    return trackOrderedIds.filter((id) => nodeStatus[id] === "done").length;
  }, [nodeStatus, trackOrderedIds]);

  const scrollToSection = (sectionId: string) => {
    const el = document.getElementById(sectionId);
    el?.scrollIntoView({ behavior: "smooth", block: "start" });
    setMobileFilterOpen(false);
  };

  const layoutDepsKey = `${activeTrackId}:${canvasMode}:${filteredNodes.length}:${zoomLevel}:${locale}:${Boolean(selectedNodeId)}:${sidebarMode}`;

  // Determine desktop visibility of architectural sidebar:
  // In "auto" mode, show on lg+ when exploring; when reading a node, auto-tuck below 1480px so the Roadmap + Editorial Book get a generous golden-ratio 2-pane studio!
  const desktopSidebarVisibility =
    sidebarMode === "closed"
      ? "hidden"
      : sidebarMode === "open"
        ? "hidden lg:block"
        : hasSelectedNode
          ? "hidden min-[1480px]:block"
          : "hidden lg:block";

  const sidebarContent = (
    <div className="flex h-full flex-col gap-5 overflow-y-auto px-4 pb-16 pt-4">
      {/* Minimalist Architectural Mastery Line — No Heavy Box */}
      <div>
        <div className="flex items-baseline justify-between">
          <span className="text-xs font-medium text-[var(--text)]">{text.completedSummary(doneCount, nodes.length)}</span>
          <span className="font-mono text-[11px] tabular-nums text-[var(--muted-2)]">
            {Math.round((doneCount / nodes.length) * 100)}%
          </span>
        </div>
        <div className="mt-2 h-[3px] w-full overflow-hidden rounded-full bg-[var(--bg-muted)]">
          <div
            className="h-full rounded-full bg-[var(--ink-bg)] transition-all duration-300"
            style={{ width: `${Math.max(doneCount > 0 ? 4 : 0, (doneCount / nodes.length) * 100)}%` }}
          />
        </div>
      </div>

      {/* Frameless Ghost Facet Controls */}
      <div className="space-y-3 border-t border-[var(--line-subtle)] pt-4">
        <div>
          <div className="mb-1.5 flex items-center justify-between">
            <span className="text-micro font-medium text-[var(--muted-2)]">{text.difficultyFilter}</span>
            {hasFilters && (
              <button
                type="button"
                onClick={clearFocus}
                className="text-[11px] font-medium text-[var(--accent)] hover:underline"
              >
                {text.resetFilters}
              </button>
            )}
          </div>
          <div className="grid grid-cols-4 gap-0.5 rounded-lg bg-[var(--bg-subtle)] p-0.5" role="group" aria-label={text.difficultyFilter}>
            {difficultyLevels.map((difficulty) => {
              const pressed = activeDifficulties.includes(difficulty);
              return (
                <button
                  key={difficulty}
                  type="button"
                  aria-pressed={pressed}
                  onClick={() => toggleDifficulty(difficulty)}
                  className={cn(
                    "h-6.5 rounded-[6px] text-center text-[11px] font-medium transition",
                    pressed
                      ? "bg-[var(--ink-bg)] text-[var(--ink-fg)]"
                      : "text-[var(--muted)] hover:text-[var(--text)]",
                  )}
                >
                  {localizedDifficulty(difficulty, locale)}
                </button>
              );
            })}
          </div>
        </div>

        <div>
          <span className="text-micro font-medium text-[var(--muted-2)]">{text.progressFilterLabel}</span>
          <div className="mt-1.5 grid grid-cols-3 gap-0.5 rounded-lg bg-[var(--bg-subtle)] p-0.5" role="group" aria-label={text.progressFilterLabel}>
            {([
              { id: "saved" as const, label: `${text.savedFilter}${bookmarkedNodeIds.length ? ` ${bookmarkedNodeIds.length}` : ""}` },
              { id: "learning" as const, label: `${text.learning}${learningCount ? ` ${learningCount}` : ""}` },
              { id: "done" as const, label: `${text.done}${doneCount ? ` ${doneCount}` : ""}` },
            ]).map((filter) => {
              const pressed = progressFilter === filter.id;
              return (
                <button
                  key={filter.id}
                  type="button"
                  aria-pressed={pressed}
                  onClick={() => setProgressFilter(filter.id)}
                  className={cn(
                    "h-6.5 truncate rounded-[6px] px-1 text-center text-[11px] font-medium transition",
                    pressed
                      ? "bg-[var(--ink-bg)] text-[var(--ink-fg)]"
                      : "text-[var(--muted)] hover:text-[var(--text)]",
                  )}
                >
                  {filter.label}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Whisper-Quiet Architectural Table of Contents */}
      <div className="min-h-0 flex-1 space-y-2.5 border-t border-[var(--line-subtle)] pt-4">
        <div className="flex items-center justify-between">
          <span className="text-micro font-medium text-[var(--muted-2)]">{text.stagesLabel}</span>
          <button
            type="button"
            aria-pressed={!hasFilters && activeTrackId === "all"}
            onClick={() => {
              setActiveTrackId("all");
              clearFocus();
            }}
            className="text-[11px] font-medium text-[var(--muted)] transition hover:text-[var(--text)]"
          >
            {text.allClusters}
          </button>
        </div>

        <div data-testid="cluster-scroll" className="space-y-3.5 pr-0.5">
          {ARCHITECTURAL_STAGES.map((stage) => {
            const stageNodes = nodes.filter((node) => stage.clusters.includes(node.cluster));
            const stageDone = stageNodes.filter((node) => nodeStatus[node.id] === "done").length;

            return (
              <div key={stage.id} className="space-y-1">
                <button
                  type="button"
                  onClick={() => {
                    if (activeTrackId !== "all") setActiveTrackId("all");
                    window.setTimeout(() => scrollToSection(stage.id), 30);
                  }}
                  className="group flex w-full items-center justify-between rounded-md px-1.5 py-1 text-left text-[12px] font-medium text-[var(--text)] transition hover:bg-[var(--bg-hover)]"
                >
                  <span className="flex min-w-0 items-center gap-2">
                    <span className="font-mono text-[10.5px] tabular-nums text-[var(--muted-2)]">
                      {stage.number}
                    </span>
                    <span className="truncate">{stage.title[locale]}</span>
                  </span>
                  <span className="shrink-0 font-mono text-[10px] tabular-nums text-[var(--muted-2)]">
                    {stageDone}/{stageNodes.length}
                  </span>
                </button>

                <div className="ml-2.5 space-y-0.5 border-l border-[var(--line)] pl-3">
                  {stage.clusters.map((cluster) => {
                    const count = nodes.filter((node) => node.cluster === cluster).length;
                    const focused = focusedCluster === cluster;
                    const entryId = nodes.find((node) => node.cluster === cluster)?.id;
                    return (
                      <button
                        key={cluster}
                        type="button"
                        aria-pressed={focused}
                        onClick={() => focusCluster(cluster, entryId)}
                        className={cn(
                          "flex w-full items-center justify-between rounded-md px-2 py-1 text-left text-[11.5px] transition",
                          focused
                            ? "bg-[var(--bg-subtle)] font-semibold text-[var(--text)]"
                            : "text-[var(--muted)] hover:bg-[var(--bg-hover)] hover:text-[var(--text)]",
                        )}
                      >
                        <span className="truncate">{localizedCluster(cluster, locale)}</span>
                        <span className="font-mono text-[10px] tabular-nums text-[var(--muted-2)]">{count}</span>
                      </button>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );

  return (
    <div className="flex h-full min-h-0 flex-1 overflow-hidden">
      {/* Desktop Left Architectural Navigator — Seamlessly Integrated into Canvas Surface */}
      <aside
        data-testid="cluster-rail"
        className={cn(
          "h-full w-[228px] shrink-0 border-r border-[var(--line)] bg-[var(--bg)]",
          desktopSidebarVisibility,
        )}
      >
        {sidebarContent}
      </aside>

      {/* Mobile / Narrow-Pane Slide-Over Filter Drawer */}
      {mobileFilterOpen && (
        <div className="fixed inset-0 z-50 flex lg:hidden">
          <button
            type="button"
            aria-label={text.closeDrawer}
            className="fixed inset-0 bg-black/30 backdrop-blur-[1.5px]"
            onClick={() => setMobileFilterOpen(false)}
          />
          <aside className="relative z-10 flex h-full w-[min(280px,84vw)] flex-col border-r border-[var(--line)] bg-[var(--bg)] shadow-2xl">
            <div className="flex items-center justify-between border-b border-[var(--line)] px-4 py-3">
              <span className="text-xs font-semibold">{text.stagesLabel}</span>
              <button
                type="button"
                aria-label={text.closeDrawer}
                onClick={() => setMobileFilterOpen(false)}
                className="grid h-7 w-7 place-items-center rounded-md text-[var(--muted)] hover:bg-[var(--bg-hover)] hover:text-[var(--text)]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <div className="min-h-0 flex-1">{sidebarContent}</div>
          </aside>
        </div>
      )}

      {/* Main Interactive Roadmap / Directory Workspace */}
      <div className="@container/canvas relative flex min-h-0 min-w-0 flex-1 flex-col">
        {/* Vercel / Linear Editorial Underline Track Ribbon — Zero Pill Clutter */}
        <nav
          data-testid="track-selector-bar"
          aria-label={text.tracksLabel}
          className="surface-glass no-scrollbar flex h-10.5 shrink-0 items-center gap-1 overflow-x-auto border-b border-[var(--line)] px-6 max-sm:px-3.5"
        >
          {LEARNING_TRACKS.map((track) => {
            const active = activeTrackId === track.id;
            return (
              <button
                key={track.id}
                type="button"
                data-testid={`track-pill-${track.id}`}
                aria-pressed={active}
                onClick={() => setActiveTrackId(track.id)}
                className={cn(
                  "relative inline-flex h-full shrink-0 items-center gap-1.5 px-2.5 text-[12.5px] whitespace-nowrap transition-colors",
                  active
                    ? "font-semibold text-[var(--text)]"
                    : "font-medium text-[var(--muted)] hover:text-[var(--text)]",
                )}
              >
                <span
                  aria-hidden="true"
                  className={cn("h-1.5 w-1.5 rounded-full transition-opacity", `tone-dot-${track.tone}`, active ? "opacity-100" : "opacity-55")}
                />
                {track.shortTitle[locale]}
                {active && (
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-2 bottom-0 h-[1.5px] rounded-full bg-[var(--text)]"
                  />
                )}
              </button>
            );
          })}
        </nav>

        {/* Scrollable Warm Architectural Paper Canvas */}
        <div
          ref={scrollContainerRef}
          data-testid="roadmap-canvas"
          onClick={(event) => {
            if (event.target === event.currentTarget) {
              selectNode(null);
            }
          }}
          className="roadmap-dot-canvas relative min-h-0 flex-1 overflow-y-auto overflow-x-hidden"
        >
          <div
            ref={canvasInnerRef}
            style={canvasMode === "roadmap" && zoomLevel !== 1 ? { zoom: zoomLevel } : undefined}
            className="relative mx-auto max-w-[1260px] px-7 pb-28 pt-7 max-sm:px-4 max-sm:pt-5"
          >
            {/* Dynamic Measured SVG Bezier Flowchart Layer */}
            {canvasMode === "roadmap" && (
              <BezierConnectionsLayer
                rootRef={canvasInnerRef}
                cardMapRef={cardMapRef}
                focusNodeId={focusNodeId}
                trackOrderedIds={trackOrderedIds}
                layoutDepsKey={layoutDepsKey}
              />
            )}

            {/* Editorial Masthead — Frameless Magazine Typography Directly on Paper */}
            <header className="relative z-[6] mb-9 border-b border-[var(--line)] pb-6">
              <div className="flex flex-wrap items-end justify-between gap-6">
                <div className="min-w-[260px] flex-1">
                  <div className="flex flex-wrap items-center gap-2.5 font-mono text-[11px] uppercase tracking-wider text-[var(--muted-2)]">
                    <span className="inline-flex items-center gap-1.5 font-semibold text-[var(--text)]">
                      <span className={cn("h-1.5 w-1.5 rounded-full", `tone-dot-${activeTrack.tone}`)} aria-hidden="true" />
                      {activeTrack.shortTitle[locale]}
                    </span>
                    <span className="opacity-35">/</span>
                    {trackOrderedIds ? (
                      <span className="tabular-nums text-[var(--muted)]">
                        {text.trackProgress(trackDoneCount, trackOrderedIds.length)}
                      </span>
                    ) : (
                      <span className="tabular-nums">
                        {locale === "zh"
                          ? `7 大架构层 · ${nodes.length} 篇深度精读 · ${edges.length} 条脉络`
                          : `07 Layers · ${nodes.length} Deep Guides · ${edges.length} Links`}
                      </span>
                    )}
                  </div>

                  <h1 className="font-editorial mt-2.5 text-[26px] font-medium leading-[1.18] tracking-[-0.02em] text-[var(--text)] sm:text-[31px]">
                    {activeTrack.title[locale]}
                  </h1>
                  <p className="mt-2 max-w-2xl text-[13.5px] leading-[1.68] text-[var(--muted)]">
                    {activeTrack.description[locale]}
                  </p>
                </div>

                {canvasMode === "roadmap" && (
                  <div className="flex flex-col items-start gap-1 text-[11px] text-[var(--muted-2)] lg:items-end">
                    <div className="flex flex-wrap items-center gap-4 font-medium text-[var(--muted)]">
                      <span className="inline-flex items-center gap-1.5">
                        <span className="h-[2px] w-3.5 rounded-full bg-[var(--prereq)]" />
                        {text.connectionLegendPrereq}
                      </span>
                      <span className="inline-flex items-center gap-1.5">
                        <span className="h-[2px] w-3.5 rounded-full bg-[var(--next)]" />
                        {text.connectionLegendNext}
                      </span>
                      <span className="inline-flex items-center gap-1.5">
                        <span className="h-0 w-3.5 border-t-[1.5px] border-dashed border-[var(--peer)]" />
                        {text.connectionLegendContrast}
                      </span>
                    </div>
                    <span className="text-[11px] text-[var(--muted-2)]">{text.clickCardHint}</span>
                  </div>
                )}
              </div>
            </header>

            {/* VIEW 1A: Focused Career Track Step-by-Step Skill-Tree — Clean Chapter Cadence */}
            {canvasMode === "roadmap" && activeTrackId !== "all" && (
              <div className="relative space-y-10">
                {(() => {
                  let runningStep = 0;
                  return activeTrack.phases.map((phase, phaseIndex) => {
                    const phaseNodes = phase.nodeIds
                      .map((id) => getNodeById(id))
                      .filter((item): item is KnowledgeNode => Boolean(item))
                      .filter(passesFilters);

                    return (
                      <section key={phase.id} className="space-y-4">
                        <div className="relative z-[6] flex items-baseline justify-between gap-3 border-b border-[var(--line-subtle)] pb-2.5">
                          <div className="flex items-baseline gap-3">
                            <span className="font-editorial italic text-[20px] leading-none text-[var(--muted-2)]">
                              0{phaseIndex + 1}
                            </span>
                            <h2 className="text-[15px] font-semibold tracking-[-0.015em] text-[var(--text)]">
                              {phase.title[locale]}
                            </h2>
                          </div>
                          <span className="font-mono text-[11px] tabular-nums text-[var(--muted-2)]">
                            {phaseNodes.length} {locale === "zh" ? "步" : "steps"}
                          </span>
                        </div>

                        <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-[repeat(auto-fill,minmax(256px,1fr))]">
                          {phaseNodes.map((node) => {
                            runningStep += 1;
                            const isSelected = selectedNodeId === node.id;
                            const conn = connectionLookup.get(node.id);
                            const dimmed = Boolean(hoveredNodeId && hoveredNodeId !== node.id && !conn);

                            return (
                              <ConceptCard
                                key={node.id}
                                node={node}
                                stepIndex={runningStep}
                                selected={isSelected}
                                dimmed={dimmed}
                                connectionRole={conn?.role ?? null}
                                relationLabel={conn?.label ?? null}
                                onSelect={selectNode}
                                onHover={hoverNode}
                                registerRef={registerCardRef}
                              />
                            );
                          })}
                        </div>
                      </section>
                    );
                  });
                })()}
              </div>
            )}

            {/* VIEW 1B: Full 7-Stage Architectural Atlas — Editorial Chapter Sections Directly on Paper */}
            {canvasMode === "roadmap" && activeTrackId === "all" && (
              <>
                {filteredNodes.length === 0 ? (
                  <div className="surface-card grid place-items-center gap-2 py-16 text-center">
                    <p className="text-sm font-semibold text-[var(--text)]">{text.emptyFilterTitle}</p>
                    <p className="text-xs text-[var(--muted)]">{text.emptyFilterHint}</p>
                    <button
                      type="button"
                      onClick={clearFocus}
                      className="mt-2 rounded-full bg-[var(--ink-bg)] px-4 py-1.5 text-xs font-medium text-[var(--ink-fg)]"
                    >
                      {text.resetFilters}
                    </button>
                  </div>
                ) : (
                  <div className="relative space-y-12">
                    {ARCHITECTURAL_STAGES.map((stage) => {
                      const stageClusters = stage.clusters
                        .map((cluster) => ({
                          cluster,
                          items: filteredNodes
                            .filter((node) => node.cluster === cluster)
                            .sort((a, b) => difficultyOrder[a.difficulty] - difficultyOrder[b.difficulty]),
                        }))
                        .filter((group) => group.items.length > 0);

                      if (stageClusters.length === 0) return null;
                      const totalInStage = stageClusters.reduce((acc, g) => acc + g.items.length, 0);

                      return (
                        <section key={stage.id} id={stage.id} className="scroll-mt-6 space-y-6">
                          {/* Chapter Header */}
                          <div className="relative z-[6] flex flex-wrap items-end justify-between gap-3 border-b border-[var(--line)] pb-3.5">
                            <div className="flex items-baseline gap-3.5">
                              <span className="font-editorial italic text-[28px] leading-none text-[var(--muted-2)]">
                                {stage.number}
                              </span>
                              <div>
                                <div className="flex items-center gap-2">
                                  <span className={cn("h-1.5 w-1.5 rounded-full", `tone-dot-${stage.tone}`)} aria-hidden="true" />
                                  <h2 className="font-editorial text-[20px] font-medium tracking-[-0.015em] text-[var(--text)]">
                                    {stage.title[locale]}
                                  </h2>
                                </div>
                                <p className="mt-0.5 text-[12.5px] text-[var(--muted)]">{stage.subtitle[locale]}</p>
                              </div>
                            </div>
                            <span className="font-mono text-[11px] tabular-nums text-[var(--muted-2)]">
                              {text.learningPoints(totalInStage)}
                            </span>
                          </div>

                          {/* Domain Sub-Groups Flowing Cleanly Without Heavy Nested Wrapper Boxes */}
                          <div className="space-y-6">
                            {stageClusters.map(({ cluster, items }) => (
                              <div key={cluster} className="space-y-3">
                                <div className="relative z-[6] flex items-center justify-between">
                                  <button
                                    type="button"
                                    onClick={() => focusCluster(cluster, items[0]?.id)}
                                    className="inline-flex items-center gap-2 text-[12px] font-semibold tracking-tight text-[var(--muted)] transition hover:text-[var(--text)]"
                                  >
                                    <span>{localizedCluster(cluster, locale)}</span>
                                    <span className="font-mono text-[10.5px] font-normal tabular-nums text-[var(--muted-2)]">
                                      {items.length}
                                    </span>
                                  </button>
                                </div>

                                <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-[repeat(auto-fill,minmax(256px,1fr))]">
                                  {items.map((node) => {
                                    const isSelected = selectedNodeId === node.id;
                                    const conn = connectionLookup.get(node.id);
                                    const dimmed = Boolean(hoveredNodeId && hoveredNodeId !== node.id && !conn);

                                    return (
                                      <ConceptCard
                                        key={node.id}
                                        node={node}
                                        selected={isSelected}
                                        dimmed={dimmed}
                                        connectionRole={conn?.role ?? null}
                                        relationLabel={conn?.label ?? null}
                                        onSelect={selectNode}
                                        onHover={hoverNode}
                                        registerRef={registerCardRef}
                                      />
                                    );
                                  })}
                                </div>
                              </div>
                            ))}
                          </div>
                        </section>
                      );
                    })}
                  </div>
                )}
              </>
            )}

            {/* VIEW 2: High-Density Structured Directory / Matrix View */}
            {canvasMode === "atlas" && (
              <div data-testid="atlas-directory-view" className="relative z-10 space-y-8">
                {ARCHITECTURAL_STAGES.map((stage) => {
                  const stageItems = (trackOrderedIds
                    ? trackOrderedIds.map((id) => getNodeById(id)).filter((n): n is KnowledgeNode => Boolean(n))
                    : nodes
                  )
                    .filter((node) => stage.clusters.includes(node.cluster))
                    .filter(passesFilters);

                  if (stageItems.length === 0) return null;

                  return (
                    <section key={stage.id} className="space-y-2">
                      <div className="flex items-baseline justify-between border-b border-[var(--line)] pb-2">
                        <div className="flex items-baseline gap-2.5">
                          <span className="font-editorial italic text-lg text-[var(--muted-2)]">{stage.number}</span>
                          <h2 className="font-editorial text-[17px] font-medium text-[var(--text)]">{stage.title[locale]}</h2>
                        </div>
                        <span className="font-mono text-[11px] tabular-nums text-[var(--muted-2)]">{stageItems.length}</span>
                      </div>

                      <div className="divide-y divide-[var(--line-subtle)]">
                        {stageItems.map((node) => {
                          const display = localizedNode(node, locale);
                          const status = nodeStatus[node.id] ?? "not-started";
                          const bookmarked = bookmarkedSet.has(node.id);
                          const featured = node.resources.find((r) => r.featured);

                          return (
                            <div
                              key={node.id}
                              className={cn(
                                "group flex items-center gap-3 rounded-lg px-2.5 py-2.5 text-xs transition hover:bg-[var(--bg-elevated)]",
                                selectedNodeId === node.id && "bg-[var(--bg-elevated)] shadow-[var(--shadow-card)]",
                              )}
                            >
                              <button
                                type="button"
                                aria-label={text.toggleQuickDone(display.title)}
                                onClick={() => setNodeStatus(node.id, status === "done" ? "not-started" : "done")}
                                className={cn(
                                  "grid h-4.5 w-4.5 shrink-0 place-items-center rounded-full border transition",
                                  status === "done"
                                    ? "border-emerald-600 bg-emerald-600 text-white"
                                    : "border-[var(--line-strong)] text-transparent hover:border-emerald-600",
                                )}
                              >
                                {status === "done" ? <Check className="h-2.5 w-2.5 stroke-[2.8]" /> : <Circle className="h-2.5 w-2.5" />}
                              </button>

                              <button
                                type="button"
                                onClick={() => selectNode(node.id)}
                                className="flex min-w-0 flex-1 flex-wrap items-center gap-x-3 gap-y-1 text-left"
                              >
                                <span className="font-medium text-[var(--text)]">{display.title}</span>
                                {locale === "zh" && display.title.toLowerCase() !== node.title.toLowerCase() && (
                                  <span className="font-mono text-[11px] text-[var(--muted-2)]">{node.title}</span>
                                )}
                                <span className="text-[11px] text-[var(--muted-2)]">{display.cluster}</span>
                                <span className="min-w-0 flex-1 truncate text-[var(--muted)] max-md:hidden">
                                  {display.summary}
                                </span>
                              </button>

                              <div className="flex shrink-0 items-center gap-2.5">
                                {bookmarked && <Bookmark className="h-3.5 w-3.5 fill-[var(--accent)] text-[var(--accent)]" />}
                                {featured && (
                                  <a
                                    href={featured.url}
                                    target="_blank"
                                    rel="noreferrer"
                                    className="hidden items-center gap-0.5 text-[11px] font-medium text-[var(--accent)] hover:underline sm:inline-flex"
                                  >
                                    {text.featuredBadge}
                                    <ArrowUpRight className="h-3 w-3" />
                                  </a>
                                )}
                                <span className="font-mono text-[10.5px] text-[var(--muted-2)]">
                                  {localizedDifficulty(node.difficulty, locale)}
                                </span>
                              </div>
                            </div>
                          );
                        })}
                      </div>
                    </section>
                  );
                })}
              </div>
            )}
          </div>
        </div>

        {/* Minimalist Floating Zoom / Filter Pill */}
        <div
          data-testid="control-dock"
          className="surface-glass pointer-events-auto absolute bottom-4 right-5 z-20 inline-flex items-center gap-0.5 rounded-full p-1 shadow-[var(--shadow-popover)]"
        >
          <button
            type="button"
            onClick={() => setMobileFilterOpen(true)}
            className="inline-flex h-7 items-center gap-1.5 rounded-full px-2.5 text-xs font-medium text-[var(--muted)] hover:bg-[var(--bg-hover)] hover:text-[var(--text)] lg:hidden"
          >
            <Filter className="h-3.5 w-3.5" />
            <span>{text.stagesLabel}</span>
            {hasFilters && <span className="h-1.5 w-1.5 rounded-full bg-[var(--accent)]" />}
          </button>

          {canvasMode === "roadmap" && (
            <>
              <button
                type="button"
                aria-label={text.zoomOut}
                title={text.zoomOut}
                onClick={() => setZoomLevel(zoomLevel - 0.1)}
                className="grid h-7 w-7 place-items-center rounded-full text-[var(--muted)] hover:bg-[var(--bg-hover)] hover:text-[var(--text)]"
              >
                <Minus className="h-3.5 w-3.5" />
              </button>
              <button
                type="button"
                aria-label={text.zoomReset}
                title={text.zoomReset}
                onClick={() => setZoomLevel(1)}
                className="h-7 min-w-10 rounded-full px-1 font-mono text-[11px] font-medium tabular-nums text-[var(--muted)] hover:bg-[var(--bg-hover)] hover:text-[var(--text)]"
              >
                {Math.round(zoomLevel * 100)}%
              </button>
              <button
                type="button"
                aria-label={text.zoomIn}
                title={text.zoomIn}
                onClick={() => setZoomLevel(zoomLevel + 0.1)}
                className="grid h-7 w-7 place-items-center rounded-full text-[var(--muted)] hover:bg-[var(--bg-hover)] hover:text-[var(--text)]"
              >
                <Plus className="h-3.5 w-3.5" />
              </button>
            </>
          )}

          {(hasFilters || selectedNodeId) && (
            <button
              type="button"
              aria-label={text.resetFilters}
              title={text.resetFilters}
              onClick={clearFocus}
              className="grid h-7 w-7 place-items-center rounded-full text-[var(--muted)] hover:bg-[var(--bg-hover)] hover:text-[var(--text)]"
            >
              <RotateCcw className="h-3.5 w-3.5" />
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
