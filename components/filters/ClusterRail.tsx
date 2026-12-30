"use client";

import { PanelLeftClose } from "lucide-react";
import { useMemo, useRef } from "react";
import { nodes } from "@/content/ai-knowledge.nodes";
import { IconButton } from "@/components/ui/IconButton";
import { gsap, shouldAnimate, uiMotion, useGSAP } from "@/lib/animation/gsap";
import type { Difficulty } from "@/lib/graph/schema";
import { localizedDifficulty, t } from "@/lib/i18n/dictionary";
import { localizedCluster } from "@/lib/i18n/knowledge";
import { colorForCluster } from "@/lib/scene/colors";
import { cn } from "@/lib/utils/cn";
import { useGraphStore } from "@/stores/graphStore";
import { useLocaleStore } from "@/stores/localeStore";
import { useProgressStore } from "@/stores/progressStore";

const clusters = Array.from(new Set(nodes.map((node) => node.cluster)));
const counts = new Map(clusters.map((cluster) => [cluster, nodes.filter((node) => node.cluster === cluster).length]));
const clusterEntryNodes = new Map(clusters.map((cluster) => [cluster, nodes.find((node) => node.cluster === cluster)?.id]));
const difficultyLevels: Difficulty[] = ["starter", "core", "advanced", "frontier"];

type ClusterRailProps = {
  onCollapse?: () => void;
};

export function ClusterRail({ onCollapse }: ClusterRailProps) {
  const railRef = useRef<HTMLElement>(null);
  const activeClusters = useGraphStore((state) => state.activeClusters);
  const activeDifficulties = useGraphStore((state) => state.activeDifficulties);
  const progressFilter = useGraphStore((state) => state.progressFilter);
  const focusedCluster = useGraphStore((state) => state.focusedCluster);
  const clearFocus = useGraphStore((state) => state.clearFocus);
  const focusCluster = useGraphStore((state) => state.focusCluster);
  const toggleDifficulty = useGraphStore((state) => state.toggleDifficulty);
  const setProgressFilter = useGraphStore((state) => state.setProgressFilter);
  const locale = useLocaleStore((state) => state.locale);
  const nodeStatus = useProgressStore((state) => state.nodeStatus);
  const bookmarkedNodeIds = useProgressStore((state) => state.bookmarkedNodeIds);
  const text = t(locale);

  const doneCount = useMemo(
    () => Object.values(nodeStatus).filter((status) => status === "done").length,
    [nodeStatus],
  );
  const learningCount = useMemo(
    () => Object.values(nodeStatus).filter((status) => status === "learning").length,
    [nodeStatus],
  );
  const filtering = activeClusters.length > 0 || activeDifficulties.length > 0 || progressFilter !== "all";

  useGSAP(
    () => {
      if (!railRef.current || !shouldAnimate()) {
        return;
      }

      const items = railRef.current.querySelectorAll("[data-cluster-row]");
      gsap.fromTo(
        items,
        { autoAlpha: 0, x: -12 },
        { autoAlpha: 1, x: 0, duration: uiMotion.enter, stagger: uiMotion.stagger, ease: uiMotion.ease },
      );
    },
    { scope: railRef, dependencies: [focusedCluster, locale], revertOnUpdate: true },
  );

  return (
    <aside
      ref={railRef}
      data-testid="cluster-rail"
      className="premium-panel flex h-full min-h-0 w-full flex-col border-l-0 border-t-0 border-b-0 p-4 xl:w-[282px]"
    >
      <div className="mb-2.5 flex shrink-0 items-center gap-2">
        <h2 className="text-micro flex-1 font-medium text-[var(--muted)]">{text.clusters}</h2>
        <span className="text-[11px] font-mono text-[var(--muted-2)]">{text.completedSummary(doneCount, nodes.length)}</span>
        {onCollapse && <IconButton label={text.collapseClusters} icon={<PanelLeftClose className="h-4 w-4" />} className="h-8 w-8" onClick={onCollapse} />}
      </div>

      <div className="mb-2.5 shrink-0 space-y-1.5">
        <div className="flex flex-wrap gap-1" role="group" aria-label={text.difficultyFilter}>
          {difficultyLevels.map((difficulty) => {
            const pressed = activeDifficulties.includes(difficulty);
            return (
              <button
                key={difficulty}
                type="button"
                aria-pressed={pressed}
                onClick={() => toggleDifficulty(difficulty)}
                className={cn(
                  "rounded-[5px] border px-2 py-1 text-[10px] font-medium transition",
                  pressed
                    ? "border-[var(--accent)]/50 bg-[var(--accent-soft)] text-[var(--text)]"
                    : "border-[var(--line)] bg-white/[0.02] text-[var(--muted)] hover:border-[var(--line-strong)] hover:text-[var(--text)]",
                )}
              >
                {localizedDifficulty(difficulty, locale)}
              </button>
            );
          })}
        </div>
        <div className="flex flex-wrap gap-1" role="group" aria-label={text.progressFilterLabel}>
          {([
            { id: "saved" as const, label: `${text.savedFilter}${bookmarkedNodeIds.length ? ` (${bookmarkedNodeIds.length})` : ""}` },
            { id: "learning" as const, label: `${text.learning}${learningCount ? ` (${learningCount})` : ""}` },
            { id: "done" as const, label: `${text.done}${doneCount ? ` (${doneCount})` : ""}` },
          ]).map((filter) => {
            const pressed = progressFilter === filter.id;
            return (
              <button
                key={filter.id}
                type="button"
                aria-pressed={pressed}
                onClick={() => setProgressFilter(filter.id)}
                className={cn(
                  "rounded-[5px] border px-2 py-1 text-[10px] font-medium transition",
                  pressed
                    ? "border-[var(--accent)]/50 bg-[var(--accent-soft)] text-[var(--text)]"
                    : "border-[var(--line)] bg-white/[0.02] text-[var(--muted)] hover:border-[var(--line-strong)] hover:text-[var(--text)]",
                )}
              >
                {filter.label}
              </button>
            );
          })}
        </div>
      </div>

      <button
        type="button"
        aria-pressed={!filtering}
        className={cn(
          "mb-2.5 flex w-full shrink-0 items-center justify-between gap-3 rounded-[8px] border px-3 py-2.5 text-left text-xs transition duration-200 hover:border-[var(--line-strong)] hover:bg-white/[0.04] hover:text-[var(--text)] active:scale-[0.99]",
          !filtering ? "border-[var(--line-strong)] bg-[var(--accent-soft)] text-[var(--text)]" : "border-[var(--line)] text-[var(--muted)]",
        )}
        onClick={clearFocus}
      >
        <span className="min-w-0">
          <span className="block truncate">{text.allClusters}</span>
          <span className="text-[10px] uppercase tracking-[0.16em] text-[var(--muted-2)]">{text.allClustersHint}</span>
        </span>
        <span>{nodes.length}</span>
      </button>

      <div data-testid="cluster-scroll" className="-mr-1 min-h-0 flex-1 space-y-1 overflow-y-auto overscroll-contain pr-1">
        {clusters.map((cluster) => {
          const active = activeClusters.length === 0 || activeClusters.includes(cluster);
          const focused = focusedCluster === cluster;
          const entryNodeId = clusterEntryNodes.get(cluster);
          return (
            <button
              key={cluster}
              type="button"
              data-cluster-row
              aria-pressed={focused}
              className={cn(
                "flex w-full items-center justify-between gap-3 rounded-[6px] border border-transparent px-3 py-2.5 text-left text-xs text-[var(--muted)] transition duration-200 hover:bg-white/[0.035] hover:text-[var(--text)] active:scale-[0.99]",
                !filtering && "text-[var(--text)]",
                activeClusters.length > 0 && active && "border-[var(--line-strong)] bg-[var(--accent-soft)] text-[var(--text)]",
                focused && "shadow-[inset_0_0_0_1px_rgba(139,188,255,0.22)]",
                activeClusters.length > 0 && !active && "opacity-52",
              )}
              onClick={() => {
                if (entryNodeId) {
                  focusCluster(cluster, entryNodeId);
                }
              }}
            >
              <span className="flex min-w-0 items-center gap-2">
                <span className="h-2.5 w-2.5 shrink-0 rounded-[2px]" style={{ background: colorForCluster(cluster) }} />
                <span className="min-w-0">
                  <span className="block truncate">{localizedCluster(cluster, locale)}</span>
                  {focused && <span className="text-[10px] uppercase tracking-[0.16em] text-[var(--accent)]">{locale === "zh" ? "已聚焦" : "Focused"}</span>}
                </span>
              </span>
              <span>{counts.get(cluster)}</span>
            </button>
          );
        })}
      </div>
    </aside>
  );
}
